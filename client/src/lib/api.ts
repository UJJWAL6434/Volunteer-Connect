import type { Volunteer, InsertVolunteer, Disaster, InsertDisaster, Alert, Task } from "@shared/schema";

const API_BASE = "/api";

// Volunteers
export async function createVolunteer(data: InsertVolunteer): Promise<Volunteer> {
  const res = await fetch(`${API_BASE}/volunteers`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getAllVolunteers(): Promise<Volunteer[]> {
  const res = await fetch(`${API_BASE}/volunteers`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getVolunteerById(id: number): Promise<Volunteer> {
  const res = await fetch(`${API_BASE}/volunteers/${id}`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function verifyVolunteer(id: number): Promise<Volunteer> {
  const res = await fetch(`${API_BASE}/volunteers/${id}/verify`, {
    method: "PATCH",
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Disasters
export async function createDisaster(data: InsertDisaster): Promise<Disaster> {
  const res = await fetch(`${API_BASE}/disasters`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getAllDisasters(): Promise<Disaster[]> {
  const res = await fetch(`${API_BASE}/disasters`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Alerts
export async function broadcastAlert(disasterId: number, message: string): Promise<{ success: boolean; alertsSent: number; volunteers: any[] }> {
  const res = await fetch(`${API_BASE}/alerts/broadcast`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ disasterId, message }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getVolunteerAlerts(volunteerId: number): Promise<Alert[]> {
  const res = await fetch(`${API_BASE}/volunteers/${volunteerId}/alerts`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function markAlertAsRead(alertId: number): Promise<Alert> {
  const res = await fetch(`${API_BASE}/alerts/${alertId}/read`, {
    method: "PATCH",
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Tasks
export async function createTask(data: any): Promise<Task> {
  const res = await fetch(`${API_BASE}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getVolunteerTasks(volunteerId: number): Promise<Task[]> {
  const res = await fetch(`${API_BASE}/volunteers/${volunteerId}/tasks`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function updateTaskStatus(taskId: number, status: string): Promise<Task> {
  const res = await fetch(`${API_BASE}/tasks/${taskId}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
