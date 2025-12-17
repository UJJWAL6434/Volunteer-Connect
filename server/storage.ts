import { drizzle } from "drizzle-orm/node-postgres";
import pkg from "pg";
const { Pool } = pkg;
import { eq, and, sql } from "drizzle-orm";
import * as schema from "@shared/schema";
import type { 
  Volunteer, 
  InsertVolunteer, 
  Disaster, 
  InsertDisaster,
  Alert,
  InsertAlert,
  Task,
  InsertTask
} from "@shared/schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const db = drizzle(pool, { schema });

export interface IStorage {
  // Volunteers
  createVolunteer(volunteer: InsertVolunteer): Promise<Volunteer>;
  getAllVolunteers(): Promise<Volunteer[]>;
  getVolunteerById(id: number): Promise<Volunteer | undefined>;
  getVolunteerByEmail(email: string): Promise<Volunteer | undefined>;
  verifyVolunteer(id: number): Promise<Volunteer | undefined>;
  
  // Disasters
  createDisaster(disaster: InsertDisaster): Promise<Disaster>;
  getAllDisasters(): Promise<Disaster[]>;
  getDisasterById(id: number): Promise<Disaster | undefined>;
  
  // Alerts
  createAlert(alert: InsertAlert): Promise<Alert>;
  getAlertsByVolunteer(volunteerId: number): Promise<Alert[]>;
  markAlertAsRead(id: number): Promise<Alert | undefined>;
  
  // Tasks
  createTask(task: InsertTask): Promise<Task>;
  getTasksByVolunteer(volunteerId: number): Promise<Task[]>;
  updateTaskStatus(id: number, status: string): Promise<Task | undefined>;
  
  // Location-based queries
  getVolunteersNearLocation(lat: number, lng: number, radiusKm: number): Promise<Volunteer[]>;
}

export class DatabaseStorage implements IStorage {
  // Volunteers
  async createVolunteer(insertVolunteer: InsertVolunteer): Promise<Volunteer> {
    const [volunteer] = await db.insert(schema.volunteers).values(insertVolunteer).returning();
    return volunteer;
  }

  async getAllVolunteers(): Promise<Volunteer[]> {
    return await db.select().from(schema.volunteers);
  }

  async getVolunteerById(id: number): Promise<Volunteer | undefined> {
    const [volunteer] = await db.select().from(schema.volunteers).where(eq(schema.volunteers.id, id));
    return volunteer;
  }

  async getVolunteerByEmail(email: string): Promise<Volunteer | undefined> {
    const [volunteer] = await db.select().from(schema.volunteers).where(eq(schema.volunteers.email, email));
    return volunteer;
  }

  async verifyVolunteer(id: number): Promise<Volunteer | undefined> {
    const [volunteer] = await db
      .update(schema.volunteers)
      .set({ verified: true })
      .where(eq(schema.volunteers.id, id))
      .returning();
    return volunteer;
  }

  // Disasters
  async createDisaster(insertDisaster: InsertDisaster): Promise<Disaster> {
    const [disaster] = await db.insert(schema.disasters).values(insertDisaster).returning();
    return disaster;
  }

  async getAllDisasters(): Promise<Disaster[]> {
    return await db.select().from(schema.disasters);
  }

  async getDisasterById(id: number): Promise<Disaster | undefined> {
    const [disaster] = await db.select().from(schema.disasters).where(eq(schema.disasters.id, id));
    return disaster;
  }

  // Alerts
  async createAlert(insertAlert: InsertAlert): Promise<Alert> {
    const [alert] = await db.insert(schema.alerts).values(insertAlert).returning();
    return alert;
  }

  async getAlertsByVolunteer(volunteerId: number): Promise<Alert[]> {
    return await db.select().from(schema.alerts).where(eq(schema.alerts.volunteerId, volunteerId));
  }

  async markAlertAsRead(id: number): Promise<Alert | undefined> {
    const [alert] = await db
      .update(schema.alerts)
      .set({ read: true })
      .where(eq(schema.alerts.id, id))
      .returning();
    return alert;
  }

  // Tasks
  async createTask(insertTask: InsertTask): Promise<Task> {
    const [task] = await db.insert(schema.tasks).values(insertTask).returning();
    return task;
  }

  async getTasksByVolunteer(volunteerId: number): Promise<Task[]> {
    return await db.select().from(schema.tasks).where(eq(schema.tasks.volunteerId, volunteerId));
  }

  async updateTaskStatus(id: number, status: string): Promise<Task | undefined> {
    const [task] = await db
      .update(schema.tasks)
      .set({ 
        status,
        completedAt: status === 'completed' ? new Date() : undefined
      })
      .where(eq(schema.tasks.id, id))
      .returning();
    return task;
  }

  // Location-based queries using Haversine formula
  async getVolunteersNearLocation(lat: number, lng: number, radiusKm: number): Promise<Volunteer[]> {
    // Haversine formula in SQL to calculate distance
    const volunteers = await db.select().from(schema.volunteers).where(
      sql`(
        6371 * acos(
          cos(radians(${lat})) * 
          cos(radians(${schema.volunteers.latitude})) * 
          cos(radians(${schema.volunteers.longitude}) - radians(${lng})) + 
          sin(radians(${lat})) * 
          sin(radians(${schema.volunteers.latitude}))
        )
      ) <= ${radiusKm}`
    );
    return volunteers;
  }
}

export const storage = new DatabaseStorage();
