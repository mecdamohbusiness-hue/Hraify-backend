import { Router } from "express";
import { db, ratingsTable, contactsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router = Router();

router.get("/craftsmen/:id/ratings", async (req, res) => {
  const id = parseInt(req.params.id);
  const reviews = await db
    .select()
    .from(ratingsTable)
    .where(eq(ratingsTable.craftsmanId, id))
    .orderBy(ratingsTable.createdAt);
  res.json(reviews);
});

router.post("/craftsmen/:id/ratings", async (req, res) => {
  const id = parseInt(req.params.id);
  const { customerId, stars, review } = req.body;

  if (!customerId || !stars) {
    res.status(400).json({ error: "customerId and stars are required" });
    return;
  }
  if (stars < 1 || stars > 5) {
    res.status(400).json({ error: "Stars must be 1-5" });
    return;
  }

  // Enforce: only customers who contacted via app can rate
  const [contact] = await db
    .select()
    .from(contactsTable)
    .where(and(eq(contactsTable.craftsmanId, id), eq(contactsTable.customerId, customerId)))
    .limit(1);

  if (!contact) {
    res.status(403).json({ error: "Must contact craftsman before rating" });
    return;
  }

  const [rating] = await db
    .insert(ratingsTable)
    .values({ craftsmanId: id, customerId, stars: Number(stars), review: review || null })
    .onConflictDoNothing()
    .returning();

  if (!rating) {
    res.status(409).json({ error: "Already rated this craftsman" });
    return;
  }

  res.status(201).json(rating);
});

export default router;
