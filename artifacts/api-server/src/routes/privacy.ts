import { Router } from "express";
import { db, ratingsTable, contactsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

// DELETE /api/my-data — GDPR right to erasure
router.delete("/my-data", async (req, res) => {
  const { customerId } = req.body as { customerId?: string };
  if (!customerId || typeof customerId !== "string" || customerId.length > 100) {
    res.status(400).json({ error: "customerId is required" });
    return;
  }

  const [deletedRatings, deletedContacts] = await Promise.all([
    db.delete(ratingsTable).where(eq(ratingsTable.customerId, customerId)).returning(),
    db.delete(contactsTable).where(eq(contactsTable.customerId, customerId)).returning(),
  ]);

  req.log.info({ customerId, deletedRatings: deletedRatings.length, deletedContacts: deletedContacts.length }, "User data deleted");

  res.json({
    deleted: {
      ratings: deletedRatings.length,
      contacts: deletedContacts.length,
    },
    message: "All your data has been permanently deleted.",
  });
});

export default router;
