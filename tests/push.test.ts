import { beforeEach, describe, expect, it, vi } from "vitest";

beforeEach(() => {
  process.env.SAKHISAFE_PUSH_TOKEN_ENCRYPTION_KEY = "test-only-sakhisafe-push-token-encryption-key-123456789";
  process.env.SAKHISAFE_PUSH_DELIVERY_ENABLED = "false";
  vi.resetModules();
});

describe("SakhiSafe push foundation", () => {
  it("accepts Expo token formats and rejects arbitrary values", async () => {
    const push = await import("../server/push");
    expect(push.isExpoPushToken("ExponentPushToken[example-token]")).toBe(true);
    expect(push.isExpoPushToken("ExpoPushToken[example-token]")).toBe(true);
    expect(push.isExpoPushToken("raw-apns-or-fcm-token")).toBe(false);
  });

  it("encrypts provider tokens at rest without returning plaintext", async () => {
    const push = await import("../server/push");
    const token = "ExponentPushToken[private-device-token]";
    const envelope = push.encryptPushToken(token);
    expect(envelope).not.toContain(token);
    expect(push.decryptPushToken(envelope)).toBe(token);
  });

  it("does not attempt network delivery while live push is disabled", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const push = await import("../server/push");
    const result = await push.dispatchPrivateSafetyPush({ expoPushToken: "ExponentPushToken[private-device-token]", alertId: "test-alert", incidentPublicId: "test-incident" });
    expect(result.status).toBe("not-enabled");
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });
});
