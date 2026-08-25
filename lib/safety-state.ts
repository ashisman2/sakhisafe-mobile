export type SafetyStatus = "ready" | "preparing" | "unconfirmed" | "active" | "closed" | "expired";

export type SafetySession = {
  status: SafetyStatus;
  startedAt: number;
  expiresAt: number;
  locationShared: boolean;
};

export function startLocalSession(now: number, durationMs: number): SafetySession {
  if (!Number.isFinite(now) || !Number.isFinite(durationMs) || durationMs <= 0) {
    throw new Error("Invalid session window");
  }
  return { status: "preparing", startedAt: now, expiresAt: now + durationMs, locationShared: false };
}

export function markUnconfirmed(session: SafetySession, locationShared: boolean): SafetySession {
  if (session.status !== "preparing") throw new Error("Session is not preparing");
  return { ...session, status: "unconfirmed", locationShared };
}

export function closeSession(session: SafetySession): SafetySession {
  if (session.status === "closed" || session.status === "expired") return session;
  return { ...session, status: "closed", locationShared: false };
}

export function expireIfNeeded(session: SafetySession, now: number): SafetySession {
  if (now >= session.expiresAt && session.status !== "closed" && session.status !== "expired") {
    return { ...session, status: "expired", locationShared: false };
  }
  return session;
}
