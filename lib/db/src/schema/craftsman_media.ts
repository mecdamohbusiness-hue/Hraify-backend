import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { craftsmenTable } from "./craftsmen";

export const craftsmanMediaTable = pgTable("craftsman_media", {
  id: serial("id").primaryKey(),
  craftsmanId: integer("craftsman_id")
    .notNull()
    .references(() => craftsmenTable.id, { onDelete: "cascade" }),
  type: text("type", { enum: ["photo", "video"] }).notNull(),
  objectPath: text("object_path"),
  videoUrl: text("video_url"),
  caption: text("caption"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type CraftsmanMedia = typeof craftsmanMediaTable.$inferSelect;
