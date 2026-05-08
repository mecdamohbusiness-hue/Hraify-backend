import { pgTable, text, serial, integer, boolean, timestamp, unique } from "drizzle-orm/pg-core";
import { craftsmenTable } from "./craftsmen";

export const ratingsTable = pgTable(
  "ratings",
  {
    id: serial("id").primaryKey(),
    craftsmanId: integer("craftsman_id")
      .notNull()
      .references(() => craftsmenTable.id, { onDelete: "cascade" }),
    customerId: text("customer_id").notNull(),
    stars: integer("stars").notNull(),
    review: text("review"),
    reportCount: integer("report_count").notNull().default(0),
    hidden: boolean("hidden").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [unique("one_rating_per_customer").on(table.craftsmanId, table.customerId)]
);

export type Rating = typeof ratingsTable.$inferSelect;
