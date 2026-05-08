import { Router, type IRouter } from "express";
import { pool } from "@workspace/db";
import { cache } from "../lib/cache";

const router: IRouter = Router();

const startTime = Date.now();

async function dbPing(): Promise<{ ok: boolean; latencyMs: number }> {
  const t0 = Date.now();
  try {
    const client = await pool.connect();
    await client.query("SELECT 1");
    client.release();
    return { ok: true, latencyMs: Date.now() - t0 };
  } catch {
    return { ok: false, latencyMs: Date.now() - t0 };
  }
}

// /api/health  — detailed, used by load balancers + monitoring
router.get("/health", async (_req, res) => {
  const db = await dbPing();
  const uptimeSeconds = Math.floor((Date.now() - startTime) / 1000);
  const poolStats = {
    total: pool.totalCount,
    idle: pool.idleCount,
    waiting: pool.waitingCount,
  };

  const status = db.ok ? "ok" : "degraded";

  res.status(db.ok ? 200 : 503).json({
    status,
    uptime: uptimeSeconds,
    db: { ...db, pool: poolStats },
    cache: cache.stats(),
    timestamp: new Date().toISOString(),
  });
});

// /api/healthz — legacy alias (kept for backward compatibility)
router.get("/healthz", (_req, res) => {
  res.json({ status: "ok" });
});

export default router;
