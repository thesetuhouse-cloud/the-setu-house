import { sqliteTable, text, integer, index } from "drizzle-orm/sqlite-core";

export const enquiries = sqliteTable("enquiries", {
  id: text("id").primaryKey(),
  createdAt: integer("created_at").notNull(),
  name: text("name").notNull(),
  email: text("work_email").notNull(),
  phone: text("phone").notNull(),
  company: text("company").notNull(),
  role: text("designation").notNull(),
  service: text("interest").notNull(),
  message: text("requirements").notNull(),
  method: text("contact_method").notNull(),
}, table => [
  index("enquiries_created").on(table.createdAt),
  index("enquiries_sender").on(table.email, table.createdAt),
]);
