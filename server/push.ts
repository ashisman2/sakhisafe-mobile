import { createCipheriv, createDecipheriv, createHash, randomBytes } from "crypto";

import { ENV } from "./_core/env";

const EXPO_PUSH_SEND_URL = "https://exp.host/--/api/v2/push/send";
const TOKEN_FORMAT_VERSION = "v1";

export type ExpoPushDispatchResult =
  | { status: "not-enabled"; reason: string }
  | { status: "accepted"; ticketId?: string }
  | { status: "failed"; reason: string };

function deriveEncryptionKey(secret: string): Buffer {
  if (secret.trim().length < 32) throw new Error("SakhiSafe push-token encryption is not configured with a sufficient secret.");
  return createHash("sha256").update(secret, "utf8").digest();
}

export function isPushTokenStorageReady() {
  try { deriveEncryptionKey(ENV.pushTokenEncryptionKey); return true; } catch { return false; }
}

export function isPushDeliveryEnabled() {
  return ENV.pushDeliveryEnabled && isPushTokenStorageReady();
}

export function isExpoPushToken(value: string): boolean {
  return /^(ExponentPushToken|ExpoPushToken)\[[^\]]+\]$/.test(value);
}

/** Encrypts a provider token at rest. This is server-side protection, not end-to-end encryption. */
export function encryptPushToken(token: string): string {
  const key = deriveEncryptionKey(ENV.pushTokenEncryptionKey);
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const ciphertext = Buffer.concat([cipher.update(token, "utf8"), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return [TOKEN_FORMAT_VERSION, iv.toString("base64url"), authTag.toString("base64url"), ciphertext.toString("base64url")].join(".");
}

export function decryptPushToken(envelope: string): string {
  const [version, ivEncoded, tagEncoded, ciphertextEncoded] = envelope.split(".");
  if (version !== TOKEN_FORMAT_VERSION || !ivEncoded || !tagEncoded || !ciphertextEncoded) throw new Error("Invalid SakhiSafe push-token envelope.");
  const decipher = createDecipheriv("aes-256-gcm", deriveEncryptionKey(ENV.pushTokenEncryptionKey), Buffer.from(ivEncoded, "base64url"));
  decipher.setAuthTag(Buffer.from(tagEncoded, "base64url"));
  return Buffer.concat([decipher.update(Buffer.from(ciphertextEncoded, "base64url")), decipher.final()]).toString("utf8");
}

/** Sends a minimal neutral payload through Expo, which routes to APNs and FCM after owner credentials are configured. */
export async function dispatchPrivateSafetyPush(input: { expoPushToken: string; alertId: string; incidentPublicId: string }): Promise<ExpoPushDispatchResult> {
  if (!isPushDeliveryEnabled()) return { status: "not-enabled", reason: "Live push delivery remains disabled until provider credentials and activation are complete." };
  if (!isExpoPushToken(input.expoPushToken)) return { status: "failed", reason: "Registered token is not a valid Expo push token." };
  try {
    const response = await fetch(EXPO_PUSH_SEND_URL, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        to: input.expoPushToken,
        title: "SakhiSafe update",
        body: "Open SakhiSafe to view a private safety update.",
        sound: null,
        priority: "high",
        channelId: "sakhisafe-safety",
        data: { alertId: input.alertId, incidentRef: input.incidentPublicId, url: "/" },
      }),
    });
    if (!response.ok) return { status: "failed", reason: `Push provider returned HTTP ${response.status}.` };
    const body = (await response.json()) as { data?: Array<{ status?: string; id?: string; message?: string }> };
    const ticket = body.data?.[0];
    return ticket?.status === "ok" ? { status: "accepted", ticketId: ticket.id } : { status: "failed", reason: ticket?.message ?? "Push provider did not accept the notification." };
  } catch {
    return { status: "failed", reason: "Push provider request failed before acceptance." };
  }
}
