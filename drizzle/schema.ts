import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/** Core account record created by the OAuth flow. */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

/** A device can register an opaque notification-token ciphertext for a future approved push provider. */
export const deviceRegistrations = mysqlTable("device_registrations", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  deviceId: varchar("deviceId", { length: 128 }).notNull().unique(),
  platform: mysqlEnum("platform", ["ios", "android"]).notNull(),
  tokenCiphertext: text("tokenCiphertext"),
  status: mysqlEnum("status", ["active", "revoked"]).default("active").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

/** An incident contains no name, address, or raw location; it is referenced through a pseudonymous public ID. */
export const safetyIncidents = mysqlTable("safety_incidents", {
  id: varchar("id", { length: 36 }).primaryKey(),
  publicId: varchar("publicId", { length: 40 }).notNull().unique(),
  userId: int("userId").notNull(),
  status: mysqlEnum("status", ["draft", "unconfirmed", "acknowledged", "closed", "expired", "revoked"]).default("draft").notNull(),
  riskLevel: mysqlEnum("riskLevel", ["green", "amber", "red"]).notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  closedAt: timestamp("closedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

/** A delivery record tracks a recipient/channel state without retaining the payload itself. */
export const safetyAlerts = mysqlTable("safety_alerts", {
  id: varchar("id", { length: 36 }).primaryKey(),
  incidentId: varchar("incidentId", { length: 36 }).notNull(),
  recipientUserId: int("recipientUserId"),
  channel: mysqlEnum("channel", ["in_app", "push", "police_referral"]).notNull(),
  status: mysqlEnum("status", ["queued", "delivered", "acknowledged", "failed", "revoked"]).default("queued").notNull(),
  acknowledgedAt: timestamp("acknowledgedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

/** The server stores only an opaque ciphertext and expiry; decryption belongs to an approved recipient flow. */
export const locationCapsules = mysqlTable("location_capsules", {
  id: varchar("id", { length: 36 }).primaryKey(),
  incidentId: varchar("incidentId", { length: 36 }).notNull(),
  recipientScope: mysqlEnum("recipientScope", ["trusted_contact", "coordinator", "police"]).notNull(),
  ciphertext: text("ciphertext").notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  revokedAt: timestamp("revokedAt"),
  accessedAt: timestamp("accessedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

/** Append-only audit trail for accountable operations and future safeguarding review. */
export const safetyAuditEvents = mysqlTable("safety_audit_events", {
  id: int("id").autoincrement().primaryKey(),
  incidentId: varchar("incidentId", { length: 36 }),
  actorUserId: int("actorUserId"),
  action: varchar("action", { length: 96 }).notNull(),
  metadata: text("metadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type SafetyIncident = typeof safetyIncidents.$inferSelect;
export type DeviceRegistration = typeof deviceRegistrations.$inferSelect;
