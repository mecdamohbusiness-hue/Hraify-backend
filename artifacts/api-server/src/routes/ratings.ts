import { Router } from "express";
import { db, ratingsTable, contactsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router = Router();

router.get("/craftsmen/:id/ratings", async (req, res) => {
  const id = parseInt(req.params.id);
  const reviews = await db
    .select()
    .from(ratingsTable)
    .where(and(eq(ratingsTable.craftsmanId, id), eq(ratingsTable.hidden, false)))
    .orderBy(ratingsTable.createdAt);
  res.json(reviews);
});

router.post("/craftsmen/:id/ratings", async (req, res) => {
  const id = parseInt(req.params.id);
  const { customerId, stars, review } = req.body as { customerId?: string; stars?: number; review?: string };

  if (!customerId || !stars) {
    res.status(400).json({ error: "customerId and stars are required" });
    return;
  }
  if (Number(stars) < 1 || Number(stars) > 5) {
    res.status(400).json({ error: "Stars must be 1-5" });
    return;
  }

  // Enforce: must have contacted via app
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

// POST /api/craftsmen/:id/ratings/:reviewId/report
router.post("/craftsmen/:id/ratings/:reviewId/report", async (req, res) => {
  const reviewId = parseInt(req.params.reviewId);
  const { customerId } = req.body as { customerId?: string };

  if (!customerId) {
    res.status(400).json({ error: "customerId is required" });
    return;
  }

  const [existing] = await db
    .select()
    .from(ratingsTable)
    .where(eq(ratingsTable.id, reviewId))
    .limit(1);

  if (!existing) { res.status(404).json({ error: "Review not found" }); return; }
  if (existing.customerId === customerId) {
    res.status(400).json({ error: "Cannot report your own review" });
    return;
  }

  const newCount = (existing.reportCount ?? 0) + 1;
  const shouldHide = newCount >= 3;

  const [updated] = await db
    .update(ratingsTable)
    .set({ reportCount: newCount, hidden: shouldHide })
    .where(eq(ratingsTable.id, reviewId))
    .returning();

  res.json({ reported: true, hidden: updated.hidden });
});

export default router;
