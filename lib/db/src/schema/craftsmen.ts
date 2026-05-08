import { pgTable, text, serial, boolean, timestamp, doublePrecision, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const craftsmenTable = pgTable(
  "craftsmen",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    job: text("job").notNull(),
    city: text("city").notNull(),
    phone: text("phone").notNull(),
    verified: boolean("verified").notNull().default(false),
    pending: boolean("pending").notNull().default(false),
    lat: doublePrecision("lat"),
    lng: doublePrecision("lng"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
  },
  (table) => [
    index("idx_craftsmen_city").on(table.city),
    index("idx_craftsmen_job").on(table.job),
    index("idx_craftsmen_verified").on(table.verified),
    index("idx_craftsmen_pending").on(table.pending),
    index("idx_craftsmen_city_job").on(table.city, table.job),
  ]
);

export const insertCraftsmanSchema = createInsertSchema(craftsmenTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertCraftsman = z.infer<typeof insertCraftsmanSchema>;
export type Craftsman = typeof craftsmenTable.$inferSelect;
