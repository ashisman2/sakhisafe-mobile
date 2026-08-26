import appConfig from "../app.config";
import { describe, expect, it } from "vitest";

describe("SakhiSafe branding", () => {
  it("uses SakhiSafe as the app display name", () => {
    expect(appConfig.name).toBe("SakhiSafe");
  });

  it("includes the native notification plugin for the final iPhone and Android apps", () => {
    const notificationPlugin = (appConfig.plugins ?? []).find((plugin) => Array.isArray(plugin) && plugin[0] === "expo-notifications");
    expect(notificationPlugin).toEqual(["expo-notifications", expect.objectContaining({ defaultChannel: "sakhisafe-safety", enableBackgroundRemoteNotifications: false })]);
    expect(appConfig.android?.permissions).toContain("POST_NOTIFICATIONS");
  });
});
