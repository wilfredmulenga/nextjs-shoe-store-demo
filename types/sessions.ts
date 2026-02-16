import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const sessions = sqliteTable("sessions", {
  session_id: text("session_id").primaryKey(),
  cart: text("cart"),
  created_at: integer("created_at"),
  updated_at: integer("updated_at"),
});
