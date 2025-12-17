import { pgTable, text, serial, boolean, timestamp, integer, doublePrecision } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Volunteers Table
export const volunteers = pgTable("volunteers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  phone: text("phone").notNull(),
  skills: text("skills").array().notNull(),
  latitude: doublePrecision("latitude").notNull(),
  longitude: doublePrecision("longitude").notNull(),
  verified: boolean("verified").default(false).notNull(),
  status: text("status").default('idle').notNull(), // idle, assigned, busy
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertVolunteerSchema = createInsertSchema(volunteers).omit({
  id: true,
  verified: true,
  status: true,
  createdAt: true,
});

export type InsertVolunteer = z.infer<typeof insertVolunteerSchema>;
export type Volunteer = typeof volunteers.$inferSelect;

// Disasters Table
export const disasters = pgTable("disasters", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(), // Flood, Fire, Earthquake, etc.
  latitude: doublePrecision("latitude").notNull(),
  longitude: doublePrecision("longitude").notNull(),
  radius: integer("radius").notNull(), // in meters
  severity: text("severity").notNull(), // low, medium, high, critical
  status: text("status").default('active').notNull(), // active, contained, resolved
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertDisasterSchema = createInsertSchema(disasters).omit({
  id: true,
  status: true,
  createdAt: true,
});

export type InsertDisaster = z.infer<typeof insertDisasterSchema>;
export type Disaster = typeof disasters.$inferSelect;

// Alerts Table
export const alerts = pgTable("alerts", {
  id: serial("id").primaryKey(),
  volunteerId: integer("volunteer_id").references(() => volunteers.id).notNull(),
  disasterId: integer("disaster_id").references(() => disasters.id).notNull(),
  title: text("title").notNull(),
  message: text("message").notNull(),
  severity: text("severity").notNull(), // info, warning, critical
  read: boolean("read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertAlertSchema = createInsertSchema(alerts).omit({
  id: true,
  read: true,
  createdAt: true,
});

export type InsertAlert = z.infer<typeof insertAlertSchema>;
export type Alert = typeof alerts.$inferSelect;

// Tasks Table
export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  volunteerId: integer("volunteer_id").references(() => volunteers.id).notNull(),
  disasterId: integer("disaster_id").references(() => disasters.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  location: text("location"),
  latitude: doublePrecision("latitude"),
  longitude: doublePrecision("longitude"),
  priority: text("priority").notNull(), // low, medium, high, critical
  status: text("status").default('pending').notNull(), // pending, ongoing, completed
  createdAt: timestamp("created_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
});

export const insertTaskSchema = createInsertSchema(tasks).omit({
  id: true,
  status: true,
  createdAt: true,
  completedAt: true,
});

export type InsertTask = z.infer<typeof insertTaskSchema>;
export type Task = typeof tasks.$inferSelect;
