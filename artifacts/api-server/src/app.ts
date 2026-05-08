import express, { type Express } from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";
import { sanitizeBody } from "./middleware/sanitize";

const app: Express = express();

// Trust Replit's reverse proxy so req.ip is the real client IP
app.set("trust proxy", 1);

// ── Security headers ──────────────────────────────────────────────────────────
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);

// ── Gzip/Brotli compression ───────────────────────────────────────────────────
app.use(compression({ threshold: 1024 })); // skip tiny responses

// ── Global rate limit: 100 req/min per IP ─────────────────────────────────────
app.use(
  rateLimit({
    windowMs: 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many requests. Limit: 100/min per IP." },
    skip: (req) => req.path === "/api/health" || req.path === "/api/healthz",
  })
);

// ── Request logging with response time ───────────────────────────────────────
app.use(
  pinoHttp({
    logger,
    customSuccessMessage: (req, res) => `${req.method} ${req.url?.split("?")[0]} ${res.statusCode}`,
    customErrorMessage: (req, res, err) => `${req.method} ${req.url?.split("?")[0]} ${res.statusCode} — ${err.message}`,
    serializers: {
      req(req) {
        return { id: req.id, method: req.method, url: req.url?.split("?")[0] };
      },
      res(res) {
        return { statusCode: res.statusCode };
      },
    },
  })
);

app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

// ── Input sanitization ────────────────────────────────────────────────────────
app.use(sanitizeBody);

app.use("/api", router);

export default app;
