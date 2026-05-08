import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { craftsmenTable } from "./craftsmen";

export const adminLogsTable = pgTable("admin_logs", {
  id: serial("id").primaryKey(),
  adminIp: text("admin_ip").notNull(),
  action: text("action").notNull(),
  craftsmanId: integer("craftsman_id").references(() => craftsmenTable.id, { onDelete: "set null" }),
  details: text("details"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type AdminLog = typeof adminLogsTable.$inferSelect;
