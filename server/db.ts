import { and, desc, eq, isNotNull } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  deviceRegistrations,
  InsertUser,
  locationCapsules,
  safetyAlerts,
  safetyAuditEvents,
  safetyIncidents,
  users,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

/** Lazily create the database client so local tooling can run without a database. */
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const db = await getDb();
  if (!db) return;

  const values: InsertUser = { openId: user.openId };
  const updateSet: Record<string, unknown> = {};
  for (const field of ["name", "email", "loginMethod"] as const) {
    if (user[field] !== undefined) {
      values[field] = user[field] ?? null;
      updateSet[field] = user[field] ?? null;
    }
  }
  values.lastSignedIn = user.lastSignedIn ?? new Date();
  updateSet.lastSignedIn = values.lastSignedIn;
  values.role = user.role ?? (user.openId === ENV.ownerOpenId ? "admin" : "user");
  updateSet.role = values.role;
  await db.insert(users).values(values).onDuplicateKeyUpdate({ set: updateSet });
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result[0];
}

export async function registerDevice(input: {
  userId: number;
  deviceId: string;
  platform: "ios" | "android";
  tokenCiphertext?: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db
    .insert(deviceRegistrations)
    .values({ ...input, status: "active" })
    .onDuplicateKeyUpdate({
      set: {
        userId: input.userId,
        platform: input.platform,
        tokenCiphertext: input.tokenCiphertext ?? null,
        status: "active",
        updatedAt: new Date(),
      },
  });
}

export async function listActivePushDevicesForUser(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(deviceRegistrations).where(and(eq(deviceRegistrations.userId, userId), eq(deviceRegistrations.status, "active"), isNotNull(deviceRegistrations.tokenCiphertext)));
}

export async function createSafetyAlert(input: { id: string; incidentId: string; recipientUserId: number; channel: "push" }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(safetyAlerts).values({ ...input, status: "queued" });
}

export async function updateSafetyAlertStatus(alertId: string, status: "queued" | "failed") {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(safetyAlerts).set({ status, updatedAt: new Date() }).where(eq(safetyAlerts.id, alertId));
}

export async function createIncident(input: {
  id: string;
  publicId: string;
  userId: number;
  riskLevel: "green" | "amber" | "red";
  expiresAt: Date;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(safetyIncidents).values({ ...input, status: "unconfirmed" });
  await createAuditEvent({ incidentId: input.id, actorUserId: input.userId, action: "incident.created" });
  return input.id;
}

export async function listIncidentsForUser(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(safetyIncidents).where(eq(safetyIncidents.userId, userId)).orderBy(desc(safetyIncidents.createdAt));
}

export async function getOwnedIncident(incidentId: string, userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(safetyIncidents)
    .where(and(eq(safetyIncidents.id, incidentId), eq(safetyIncidents.userId, userId)))
    .limit(1);
  return result[0];
}

export async function closeIncident(incidentId: string, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db
    .update(safetyIncidents)
    .set({ status: "closed", closedAt: new Date(), updatedAt: new Date() })
    .where(and(eq(safetyIncidents.id, incidentId), eq(safetyIncidents.userId, userId)));
  await db
    .update(safetyAlerts)
    .set({ status: "revoked", updatedAt: new Date() })
    .where(eq(safetyAlerts.incidentId, incidentId));
  await db
    .update(locationCapsules)
    .set({ revokedAt: new Date() })
    .where(eq(locationCapsules.incidentId, incidentId));
  await createAuditEvent({ incidentId, actorUserId: userId, action: "incident.closed" });
}

export async function createLocationCapsule(input: {
  id: string;
  incidentId: string;
  recipientScope: "trusted_contact" | "coordinator" | "police";
  ciphertext: string;
  expiresAt: Date;
  actorUserId: number;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(locationCapsules).values({
    id: input.id,
    incidentId: input.incidentId,
    recipientScope: input.recipientScope,
    ciphertext: input.ciphertext,
    expiresAt: input.expiresAt,
  });
  await createAuditEvent({ incidentId: input.incidentId, actorUserId: input.actorUserId, action: "capsule.issued" });
  return input.id;
}

export async function listCapsulesForOwnedIncident(incidentId: string, userId: number) {
  const incident = await getOwnedIncident(incidentId, userId);
  if (!incident) return [];
  const db = await getDb();
  if (!db) return [];
  return db.select().from(locationCapsules).where(eq(locationCapsules.incidentId, incidentId));
}

export async function createAuditEvent(input: { incidentId?: string; actorUserId?: number; action: string; metadata?: string }) {
  const db = await getDb();
  if (!db) return;
  await db.insert(safetyAuditEvents).values({
    incidentId: input.incidentId ?? null,
    actorUserId: input.actorUserId ?? null,
    action: input.action,
    metadata: input.metadata ?? null,
  });
}
