import { bigint, index, integer, pgTable, text } from "drizzle-orm/pg-core";

export const enquiries = pgTable("enquiries", {
  id: text("id").primaryKey(),
  createdAt: bigint("created_at", { mode: "number" }).notNull(),
  name: text("name").notNull(),
  email: text("work_email").notNull(),
  phone: text("phone").notNull(),
  company: text("company").notNull(),
  role: text("designation").notNull(),
  service: text("interest").notNull(),
  message: text("requirements").notNull(),
  method: text("contact_method").notNull(),
}, (table) => [
  index("enquiries_created").on(table.createdAt),
  index("enquiries_sender").on(table.email, table.createdAt),
]);

export const adminLoginAttempts = pgTable("admin_login_attempts", {
  ipHash: text("ip_hash").primaryKey(),
  windowStart: bigint("window_start", { mode: "number" }).notNull(),
  attempts: integer("attempts").notNull(),
});
