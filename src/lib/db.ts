import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

const sqlite = new Database("devlog.db");
export const db = drizzle(sqlite);

export const entries = sqliteTable("entries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  content: text("content").notNull(),
  tags: text("tags"), // JSON array as text
  mood: text("mood"), // "productive" | "stuck" | "learning" | "shipping"
  createdAt: text("created_at").notNull().default("CURRENT_TIMESTAMP"),
  updatedAt: text("updated_at"),
});

export const links = sqliteTable("links", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  entryId: integer("entry_id").references(() => entries.id),
  type: text("type").notNull(), // "commit" | "pr" | "issue"
  url: text("url").notNull(),
  title: text("title"),
});
