import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertVolunteerSchema, insertDisasterSchema, insertAlertSchema, insertTaskSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Volunteers Routes
  app.post("/api/volunteers", async (req, res) => {
    try {
      const data = insertVolunteerSchema.parse(req.body);
      const volunteer = await storage.createVolunteer(data);
      res.json(volunteer);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: fromZodError(error).message });
      }
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/volunteers", async (req, res) => {
    try {
      const volunteers = await storage.getAllVolunteers();
      res.json(volunteers);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/volunteers/:id", async (req, res) => {
    try {
      const volunteer = await storage.getVolunteerById(parseInt(req.params.id));
      if (!volunteer) {
        return res.status(404).json({ error: "Volunteer not found" });
      }
      res.json(volunteer);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/volunteers/:id/verify", async (req, res) => {
    try {
      const volunteer = await storage.verifyVolunteer(parseInt(req.params.id));
      if (!volunteer) {
        return res.status(404).json({ error: "Volunteer not found" });
      }
      res.json(volunteer);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Disasters Routes
  app.post("/api/disasters", async (req, res) => {
    try {
      const data = insertDisasterSchema.parse(req.body);
      const disaster = await storage.createDisaster(data);
      res.json(disaster);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: fromZodError(error).message });
      }
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/disasters", async (req, res) => {
    try {
      const disasters = await storage.getAllDisasters();
      res.json(disasters);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Alerts Routes
  app.post("/api/alerts/broadcast", async (req, res) => {
    try {
      const { disasterId, message } = req.body;
      
      if (!disasterId || !message) {
        return res.status(400).json({ error: "disasterId and message are required" });
      }

      const disaster = await storage.getDisasterById(parseInt(disasterId));
      if (!disaster) {
        return res.status(404).json({ error: "Disaster not found" });
      }

      // Find volunteers within 50km radius
      const nearbyVolunteers = await storage.getVolunteersNearLocation(
        disaster.latitude, 
        disaster.longitude, 
        50
      );

      // Create alerts for each nearby volunteer
      const alerts = await Promise.all(
        nearbyVolunteers.filter(v => v.verified).map(volunteer =>
          storage.createAlert({
            volunteerId: volunteer.id,
            disasterId: disaster.id,
            title: `Emergency Alert: ${disaster.type}`,
            message: message,
            severity: 'critical'
          })
        )
      );

      res.json({ 
        success: true, 
        alertsSent: alerts.length,
        volunteers: nearbyVolunteers.map(v => ({ id: v.id, name: v.name }))
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/volunteers/:id/alerts", async (req, res) => {
    try {
      const alerts = await storage.getAlertsByVolunteer(parseInt(req.params.id));
      res.json(alerts);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/alerts/:id/read", async (req, res) => {
    try {
      const alert = await storage.markAlertAsRead(parseInt(req.params.id));
      if (!alert) {
        return res.status(404).json({ error: "Alert not found" });
      }
      res.json(alert);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Tasks Routes
  app.post("/api/tasks", async (req, res) => {
    try {
      const data = insertTaskSchema.parse(req.body);
      const task = await storage.createTask(data);
      res.json(task);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: fromZodError(error).message });
      }
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/volunteers/:id/tasks", async (req, res) => {
    try {
      const tasks = await storage.getTasksByVolunteer(parseInt(req.params.id));
      res.json(tasks);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/tasks/:id/status", async (req, res) => {
    try {
      const { status } = req.body;
      if (!status) {
        return res.status(400).json({ error: "status is required" });
      }
      const task = await storage.updateTaskStatus(parseInt(req.params.id), status);
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.json(task);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  return httpServer;
}
