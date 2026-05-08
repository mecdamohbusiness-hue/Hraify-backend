import { Router } from "express";
import { db, adminLogsTable } from "@workspace/db";
import { verifyAdminPassword } from "../middleware/adminAuth";

const router = Router();

router.post("/admin/verify", (req, res) => {
  const { password } = req.body as { password?: string };
  if (!password || !verifyAdminPassword(password)) {
    res.status(401).json({ ok: false, error: "Invalid password" });
    return;
  }
  res.json({ ok: true });
});

router.get("/admin/logs", async (req, res) => {
  const { password } = req.query as { password?: string };
  if (!password || !verifyAdminPassword(password)) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const logs = await db
    .select()
    .from(adminLogsTable)
    .orderBy(adminLogsTable.createdAt);
  res.json(logs);
});

export default router;
