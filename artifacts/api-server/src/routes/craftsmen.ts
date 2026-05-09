import { Router } from "express";
import { db, craftsmenTable, ratingsTable, contactsTable, adminLogsTable } from "@workspace/db";
import { eq, or, ilike, and, getTableColumns, sql, count, isNotNull } from "drizzle-orm";
import rateLimit from "express-rate-limit";
import { requireAdmin } from "../middleware/adminAuth";
import { cache, SEARCH_TTL_MS } from "../lib/cache";
import { randomUUID } from "crypto";

const router = Router();

const VALID_STATUSES = ["available", "busy", "offline"] as const;
type CraftsmanStatus = typeof VALID_STATUSES[number];

// ── Per-route rate limiters ───────────────────────────────────────────────────

const registrationLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many registrations from this IP. Try again tomorrow." },
  keyGenerator: (req) => req.ip ?? "unknown",
});

const contactInfoLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many contact requests. Please slow down." },
});

const statusLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many status updates." },
});

// ── Helpers ───────────────────────────────────────────────────────────────────

function roundGps(val: number): number {
  return Math.round(val * 100) / 100;
}

function publicCols() {
  const { phone, ownerToken, ...rest } = getTableColumns(craftsmenTable);
  void phone; void ownerToken;
  return rest;
}

function parsePagination(query: Record<string, unknown>) {
  const page = Math.max(1, parseInt(String(query.page ?? "1")));
  const limit = Math.min(50, Math.max(1, parseInt(String(query.limit ?? "20"))));
  const offset = (page - 1) * limit;
  return { page, limit, offset };
}

// حساب المسافة بالكيلومتر باستخدام معادلة Haversine — مباشرة فـ SQL
function haversineSql(lat: number, lng: number) {
  return sql<number>`
    6371 * 2 * ASIN(SQRT(
      POWER(SIN((${craftsmenTable.lat} - ${lat}) * PI() / 180 / 2), 2) +
      COS(${lat} * PI() / 180) * COS(${craftsmenTable.lat} * PI() / 180) *
      POWER(SIN((${craftsmenTable.lng} - ${lng}) * PI() / 180 / 2), 2)
    ))
  `;
}

// ── GET /api/craftsmen ────────────────────────────────────────────────────────

router.get("/craftsmen", async (req, res) => {
  const { search, city, profession, availableOnly, nearLat, nearLng, nearbyKm } = req.query as {
    search?: string;
    city?: string;
    profession?: string;
    availableOnly?: string;
    nearLat?: string;
    nearLng?: string;
    nearbyKm?: string;
  };
  const { page, limit, offset } = parsePagination(req.query as Record<string, unknown>);
  const onlyAvailable = availableOnly === "true";

  // كنشيكو إذا كاين فلتر القريبين
  const lat = nearLat ? parseFloat(nearLat) : null;
  const lng = nearLng ? parseFloat(nearLng) : null;
  const km = nearbyKm ? parseFloat(nearbyKm) : 15;
  const useNearby = lat !== null && lng !== null && !isNaN(lat) && !isNaN(lng) && km > 0;

  const cacheKey = `craftsmen:${search ?? ""}:${city ?? ""}:${profession ?? ""}:${onlyAvailable}:${useNearby ? `${lat},${lng},${km}` : ""}:${page}:${limit}`;
  const cached = cache.get<object>(cacheKey);
  if (cached) {
    res.setHeader("X-Cache", "HIT");
    res.json(cached);
    return;
  }

  const conditions: ReturnType<typeof eq>[] = [];

  if (search) {
    conditions.push(
      or(
        ilike(craftsmenTable.name, `%${search}%`),
        ilike(craftsmenTable.job, `%${search}%`)
      ) as ReturnType<typeof eq>
    );
  }
  if (city) {
    conditions.push(eq(craftsmenTable.city, city) as ReturnType<typeof eq>);
  }
  // فلتر المهنة — كنقارنو مع حقل job
  if (profession) {
    conditions.push(ilike(craftsmenTable.job, `%${profession}%`) as ReturnType<typeof eq>);
  }
  if (onlyAvailable) {
    conditions.push(eq(craftsmenTable.status, "available") as ReturnType<typeof eq>);
  }
  // فلتر القريبين — خاصهم يكون عندهم إحداثيات وداخل النطاق المطلوب
  if (useNearby) {
    conditions.push(isNotNull(craftsmenTable.lat) as ReturnType<typeof eq>);
    conditions.push(isNotNull(craftsmenTable.lng) as ReturnType<typeof eq>);
    conditions.push(
      sql`${haversineSql(lat!, lng!)} <= ${km}` as unknown as ReturnType<typeof eq>
    );
  }

  const whereClause = conditions.length ? and(...conditions) : undefined;
  const cols = publicCols();

  const [dataRows, countRows] = await Promise.all([
    db
      .select({
        ...cols,
        avgRating: sql<number | null>`AVG(CASE WHEN ${ratingsTable.hidden} = false THEN ${ratingsTable.stars} END)`,
        reviewCount: sql<number>`COUNT(CASE WHEN ${ratingsTable.hidden} = false THEN 1 END)`,
      })
      .from(craftsmenTable)
      .leftJoin(ratingsTable, eq(ratingsTable.craftsmanId, craftsmenTable.id))
      .where(whereClause)
      .groupBy(craftsmenTable.id)
      .limit(limit)
      .offset(offset),

    db
      .select({ total: count() })
      .from(craftsmenTable)
      .where(whereClause),
  ]);

  const total = Number(countRows[0]?.total ?? 0);
  const response = {
    data: dataRows,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };

  cache.set(cacheKey, response, SEARCH_TTL_MS);
  res.setHeader("X-Cache", "MISS");
  res.json(response);
});

// ── POST /api/craftsmen ───────────────────────────────────────────────────────

router.post("/craftsmen", registrationLimiter, async (req, res) => {
  const { name, job, city, phone, lat, lng } = req.body as Record<string, unknown>;

  if (!name || !job || !city || !phone) {
    res.status(400).json({ error: "All fields are required" });
    return;
  }
  if (lat == null || lng == null) {
    res.status(400).json({ error: "GPS location is required" });
    return;
  }

  const ownerToken = randomUUID();

  const [craftsman] = await db
    .insert(craftsmenTable)
    .values({
      name: String(name), job: String(job), city: String(city), phone: String(phone),
      lat: roundGps(Number(lat)), lng: roundGps(Number(lng)),
      verified: false, pending: false, status: "available", ownerToken,
    })
    .returning();

  cache.invalidatePrefix("craftsmen:");
  // كنرجعو ownerToken مرة واحدة — المستخدم خاصه يحفظه
  res.status(201).json({ ...craftsman, ownerToken });
});

// ── PATCH /api/craftsmen/:id/status ──────────────────────────────────────────

router.patch("/craftsmen/:id/status", statusLimiter, async (req, res) => {
  const id = parseInt(req.params.id);
  const { ownerToken, status } = req.body as { ownerToken?: string; status?: string };

  if (!ownerToken || !status) {
    res.status(400).json({ error: "ownerToken and status are required" });
    return;
  }
  if (!(VALID_STATUSES as readonly string[]).includes(status)) {
    res.status(400).json({ error: `status must be one of: ${VALID_STATUSES.join(", ")}` });
    return;
  }

  const [row] = await db
    .select({ ownerToken: craftsmenTable.ownerToken })
    .from(craftsmenTable)
    .where(eq(craftsmenTable.id, id))
    .limit(1);

  if (!row) { res.status(404).json({ error: "Craftsman not found" }); return; }
  if (!row.ownerToken || row.ownerToken !== ownerToken) {
    res.status(403).json({ error: "Invalid token" });
    return;
  }

  await db
    .update(craftsmenTable)
    .set({ status: status as CraftsmanStatus })
    .where(eq(craftsmenTable.id, id));

  cache.invalidatePrefix("craftsmen:");
  res.json({ status });
});

// ── POST /api/craftsmen/:id/contact-info ─────────────────────────────────────

router.post("/craftsmen/:id/contact-info", contactInfoLimiter, async (req, res) => {
  const id = parseInt(req.params.id);
  const { customerId, contactType } = req.body as { customerId?: string; contactType?: string };

  if (!customerId || !contactType) {
    res.status(400).json({ error: "customerId and contactType are required" });
    return;
  }

  const [craftsman] = await db
    .select({ phone: craftsmenTable.phone })
    .from(craftsmenTable)
    .where(eq(craftsmenTable.id, id))
    .limit(1);

  if (!craftsman) { res.status(404).json({ error: "Craftsman not found" }); return; }

  db.insert(contactsTable)
    .values({ craftsmanId: id, customerId, contactType: contactType as "call" | "whatsapp" })
    .catch(() => {});

  res.json({ phone: craftsman.phone });
});

// ── POST /api/craftsmen/:id/contacts (rating-gate check) ─────────────────────

router.post("/craftsmen/:id/contacts", async (req, res) => {
  const id = parseInt(req.params.id);
  const { customerId, contactType } = req.body as { customerId?: string; contactType?: string };
  if (!customerId || !contactType) { res.status(400).json({ error: "Missing fields" }); return; }
  const [contact] = await db
    .insert(contactsTable)
    .values({ craftsmanId: id, customerId, contactType: contactType as "call" | "whatsapp" })
    .returning();
  res.status(201).json(contact);
});

router.get("/craftsmen/:id/contacts/check", async (req, res) => {
  const id = parseInt(req.params.id);
  const { customerId } = req.query as { customerId?: string };
  if (!customerId) { res.json({ hasContacted: false }); return; }
  const [contact] = await db
    .select()
    .from(contactsTable)
    .where(and(eq(contactsTable.craftsmanId, id), eq(contactsTable.customerId, customerId)))
    .limit(1);
  res.json({ hasContacted: !!contact });
});

// ── Verify request ────────────────────────────────────────────────────────────

router.post("/craftsmen/:id/verify-request", async (req, res) => {
  const id = parseInt(req.params.id);
  const [craftsman] = await db
    .update(craftsmenTable)
    .set({ pending: true })
    .where(eq(craftsmenTable.id, id))
    .returning();
  if (!craftsman) { res.status(404).json({ error: "Craftsman not found" }); return; }
  res.json(craftsman);
});

// ── Admin routes ──────────────────────────────────────────────────────────────

router.get("/craftsmen/pending", requireAdmin, async (req, res) => {
  const results = await db
    .select()
    .from(craftsmenTable)
    .where(eq(craftsmenTable.pending, true));
  res.json(results);
});

router.post("/craftsmen/:id/approve", requireAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  const [craftsman] = await db
    .update(craftsmenTable)
    .set({ verified: true, pending: false })
    .where(eq(craftsmenTable.id, id))
    .returning();
  if (!craftsman) { res.status(404).json({ error: "Craftsman not found" }); return; }

  await db.insert(adminLogsTable).values({
    adminIp: req.ip ?? "unknown",
    action: "approve",
    craftsmanId: id,
    details: `Approved craftsman: ${craftsman.name}`,
  });

  cache.invalidatePrefix("craftsmen:");
  res.json(craftsman);
});

router.post("/craftsmen/:id/reject", requireAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  const [craftsman] = await db
    .update(craftsmenTable)
    .set({ pending: false })
    .where(eq(craftsmenTable.id, id))
    .returning();
  if (!craftsman) { res.status(404).json({ error: "Craftsman not found" }); return; }

  await db.insert(adminLogsTable).values({
    adminIp: req.ip ?? "unknown",
    action: "reject",
    craftsmanId: id,
    details: `Rejected craftsman: ${craftsman.name}`,
  });

  cache.invalidatePrefix("craftsmen:");
  res.json(craftsman);
});

export default router;
