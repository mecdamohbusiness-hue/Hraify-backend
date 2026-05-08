import { Router } from "express";
import { db, craftsmanMediaTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/craftsmen/:id/media", async (req, res) => {
  const id = parseInt(req.params.id);
  const media = await db
    .select()
    .from(craftsmanMediaTable)
    .where(eq(craftsmanMediaTable.craftsmanId, id));
  res.json(media);
});

router.post("/craftsmen/:id/media/photo", async (req, res) => {
  const id = parseInt(req.params.id);
  const { objectPath, caption } = req.body;
  if (!objectPath) {
    res.status(400).json({ error: "objectPath is required" });
    return;
  }
  const [item] = await db
    .insert(craftsmanMediaTable)
    .values({ craftsmanId: id, type: "photo", objectPath, caption: caption || null })
    .returning();
  res.status(201).json(item);
});

router.post("/craftsmen/:id/media/video", async (req, res) => {
  const id = parseInt(req.params.id);
  const { videoUrl, caption } = req.body;
  if (!videoUrl) {
    res.status(400).json({ error: "videoUrl is required" });
    return;
  }
  const [item] = await db
    .insert(craftsmanMediaTable)
    .values({ craftsmanId: id, type: "video", videoUrl, caption: caption || null })
    .returning();
  res.status(201).json(item);
});

router.delete("/craftsmen/:craftsmanId/media/:mediaId", async (req, res) => {
  const mediaId = parseInt(req.params.mediaId);
  await db.delete(craftsmanMediaTable).where(eq(craftsmanMediaTable.id, mediaId));
  res.status(204).send();
});

export default router;
