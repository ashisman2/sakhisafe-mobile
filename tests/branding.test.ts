import appConfig from "../app.config";
import { describe, expect, it } from "vitest";

describe("SakhiSafe branding", () => {
  it("uses SakhiSafe as the app display name", () => {
    expect(appConfig.name).toBe("SakhiSafe");
  });
});
