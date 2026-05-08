import { Router } from "express";
import { db, craftsmenTable, ratingsTable, contactsTable, adminLogsTable } from "@workspace/db";
import { eq, or, ilike, and, getTableColumns, sql, count } from "drizzle-orm";
import rateLimit from "express-rate-limit";
import { requireAdmin } from "../middleware/adminAuth";
import { cache, SEARCH_TTL_MS } from "../lib/cache";

const router = Router();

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

// ── Helpers ───────────────────────────────────────────────────────────────────

function roundGps(val: number): number {
  return Math.round(val * 100) / 100;
}

function publicCols() {
  const { phone, ...rest } = getTableColumns(craftsmenTable);
  void phone;
  return rest;
}

function parsePagination(query: Record<string, unknown>) {
  const page = Math.max(1, parseInt(String(query.page ?? "1")));
  const limit = Math.min(50, Math.max(1, parseInt(String(query.limit ?? "20"))));
  const offset = (page - 1) * limit;
  return { page, limit, offset };
}

// ── GET /api/craftsmen ────────────────────────────────────────────────────────

router.get("/craftsmen", async (req, res) => {
  const { search, city } = req.query as { search?: string; city?: string };
  const { page, limit, offset } = parsePagination(req.query as Record<string, unknown>);

  const cacheKey = `craftsmen:${search ?? ""}:${city ?? ""}:${page}:${limit}`;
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

  const [craftsman] = await db
    .insert(craftsmenTable)
    .values({
      name: String(name), job: String(job), city: String(city), phone: String(phone),
      lat: roundGps(Number(lat)), lng: roundGps(Number(lng)),
      verified: false, pending: false,
    })
    .returning();

  cache.invalidatePrefix("craftsmen:");
  res.status(201).json(craftsman);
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
