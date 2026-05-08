import { type Request, type Response, type NextFunction } from "express";

const ADMIN_PASSWORD = process.env["ADMIN_PASSWORD"] ?? "hrafi-admin-2024";

export function verifyAdminPassword(password: string): boolean {
  return password === ADMIN_PASSWORD;
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const token = req.headers["x-admin-token"] as string | undefined;
  if (!token || token !== ADMIN_PASSWORD) {
    res.status(401).json({ error: "Admin authentication required" });
    return;
  }
  next();
}
