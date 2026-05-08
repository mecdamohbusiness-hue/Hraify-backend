import { Router } from "express";
import { db, craftsmenTable, ratingsTable } from "@workspace/db";
import { eq, or, ilike, and, getTableColumns, sql } from "drizzle-orm";

const router = Router();

// Helper: craftsmen with avg rating
async function fetchCraftsmen(conditions: ReturnType<typeof and>[] = []) {
  const cols = getTableColumns(craftsmenTable);
  const query = db
    .select({
      ...cols,
      avgRating: sql<number | null>`AVG(${ratingsTable.stars})`,
      reviewCount: sql<number>`COUNT(${ratingsTable.id})`,
    })
    .from(craftsmenTable)
    .leftJoin(ratingsTable, eq(ratingsTable.craftsmanId, craftsmenTable.id))
    .groupBy(craftsmenTable.id);

  return conditions.length
    ? query.where(and(...conditions))
    : query;
}

router.get("/craftsmen", async (req, res) => {
  const { search, city } = req.query as { search?: string; city?: string };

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

  const cols = getTableColumns(craftsmenTable);
  const baseQuery = db
    .select({
      ...cols,
      avgRating: sql<number | null>`AVG(${ratingsTable.stars})`,
      reviewCount: sql<number>`COUNT(${ratingsTable.id})`,
    })
    .from(craftsmenTable)
    .leftJoin(ratingsTable, eq(ratingsTable.craftsmanId, craftsmenTable.id))
    .groupBy(craftsmenTable.id);

  const results = conditions.length
    ? await baseQuery.where(and(...conditions))
    : await baseQuery;

  res.json(results);
});

router.post("/craftsmen", async (req, res) => {
  const { name, job, city, phone, lat, lng } = req.body;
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
      name, job, city, phone,
      lat: Number(lat), lng: Number(lng),
      verified: false, pending: false,
    })
    .returning();
  res.status(201).json(craftsman);
});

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

router.get("/craftsmen/pending", async (req, res) => {
  const results = await db
    .select()
    .from(craftsmenTable)
    .where(eq(craftsmenTable.pending, true));
  res.json(results);
});

router.post("/craftsmen/:id/approve", async (req, res) => {
  const id = parseInt(req.params.id);
  const [craftsman] = await db
    .update(craftsmenTable)
    .set({ verified: true, pending: false })
    .where(eq(craftsmenTable.id, id))
    .returning();
  if (!craftsman) { res.status(404).json({ error: "Craftsman not found" }); return; }
  res.json(craftsman);
});

router.post("/craftsmen/:id/reject", async (req, res) => {
  const id = parseInt(req.params.id);
  const [craftsman] = await db
    .update(craftsmenTable)
    .set({ pending: false })
    .where(eq(craftsmenTable.id, id))
    .returning();
  if (!craftsman) { res.status(404).json({ error: "Craftsman not found" }); return; }
  res.json(craftsman);
});

router.post("/craftsmen/:id/contacts", async (req, res) => {
  const { contactsTable } = await import("@workspace/db");
  const id = parseInt(req.params.id);
  const { customerId, contactType } = req.body;
  if (!customerId || !contactType) { res.status(400).json({ error: "Missing fields" }); return; }
  const [contact] = await db
    .insert(contactsTable)
    .values({ craftsmanId: id, customerId, contactType })
    .returning();
  res.status(201).json(contact);
});

router.get("/craftsmen/:id/contacts/check", async (req, res) => {
  const { contactsTable } = await import("@workspace/db");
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

export default router;
