import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { craftsmenTable } from "./craftsmen";

export const contactsTable = pgTable("contacts", {
  id: serial("id").primaryKey(),
  craftsmanId: integer("craftsman_id")
    .notNull()
    .references(() => craftsmenTable.id, { onDelete: "cascade" }),
  customerId: text("customer_id").notNull(),
  contactType: text("contact_type", { enum: ["call", "whatsapp"] }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Contact = typeof contactsTable.$inferSelect;
