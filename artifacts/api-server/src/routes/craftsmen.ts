import { Router } from "express";
import { db, craftsmenTable } from "@workspace/db";
import { eq, or, ilike } from "drizzle-orm";

const router = Router();

router.get("/craftsmen", async (req, res) => {
  const { search, city } = req.query as { search?: string; city?: string };

  let query = db.select().from(craftsmenTable);
  const conditions = [];

  if (search) {
    conditions.push(
      or(
        ilike(craftsmenTable.name, `%${search}%`),
        ilike(craftsmenTable.job, `%${search}%`)
      )
    );
  }
  if (city) {
    conditions.push(eq(craftsmenTable.city, city));
  }

  const { and } = await import("drizzle-orm");
  const results = conditions.length
    ? await db.select().from(craftsmenTable).where(and(...conditions))
    : await db.select().from(craftsmenTable);

  const sorted = results.sort((a, b) => Number(b.verified) - Number(a.verified));
  res.json(sorted);
});

router.post("/craftsmen", async (req, res) => {
  const { name, job, city, phone } = req.body;
  if (!name || !job || !city || !phone) {
    res.status(400).json({ error: "All fields are required" });
    return;
  }
  const [craftsman] = await db
    .insert(craftsmenTable)
    .values({ name, job, city, phone, verified: false, pending: false })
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
  if (!craftsman) {
    res.status(404).json({ error: "Craftsman not found" });
    return;
  }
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
  if (!craftsman) {
    res.status(404).json({ error: "Craftsman not found" });
    return;
  }
  res.json(craftsman);
});

router.post("/craftsmen/:id/reject", async (req, res) => {
  const id = parseInt(req.params.id);
  const [craftsman] = await db
    .update(craftsmenTable)
    .set({ pending: false })
    .where(eq(craftsmenTable.id, id))
    .returning();
  if (!craftsman) {
    res.status(404).json({ error: "Craftsman not found" });
    return;
  }
  res.json(craftsman);
});

export default router;
