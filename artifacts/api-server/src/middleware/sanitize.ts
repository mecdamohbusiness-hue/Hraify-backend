import { type Request, type Response, type NextFunction } from "express";

const MAX_LENGTHS: Record<string, number> = {
  name: 100,
  job: 100,
  city: 100,
  phone: 20,
  review: 1000,
  caption: 200,
  videoUrl: 500,
  password: 200,
};

function cleanString(value: unknown, key: string): string {
  if (typeof value !== "string") return "";
  const trimmed = value
    .trim()
    .replace(/<[^>]*>/g, "")       // strip HTML tags
    .replace(/[<>"'`]/g, "")       // strip remaining dangerous chars
    .replace(/javascript:/gi, "")  // kill JS URIs
    .replace(/on\w+\s*=/gi, "");   // kill event handlers
  const max = MAX_LENGTHS[key] ?? 500;
  return trimmed.slice(0, max);
}

export function sanitizeBody(req: Request, _res: Response, next: NextFunction) {
  if (req.body && typeof req.body === "object") {
    for (const key of Object.keys(req.body)) {
      if (typeof req.body[key] === "string") {
        req.body[key] = cleanString(req.body[key], key);
      }
    }
  }
  next();
}
