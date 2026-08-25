import { describe, expect, it } from "vitest";
import { closeSession, expireIfNeeded, markUnconfirmed, startLocalSession } from "../lib/safety-state";

describe("local safety session", () => {
  it("starts in preparing and expires after its window", () => {
    const session = startLocalSession(1_000, 15_000);
    expect(session.status).toBe("preparing");
    expect(expireIfNeeded(session, 16_000).status).toBe("expired");
  });

  it("records unconfirmed location state without claiming delivery", () => {
    const session = startLocalSession(1_000, 15_000);
    const next = markUnconfirmed(session, true);
    expect(next.status).toBe("unconfirmed");
    expect(next.locationShared).toBe(true);
  });

  it("stops local sharing when the user closes the session", () => {
    const session = markUnconfirmed(startLocalSession(1_000, 15_000), true);
    const closed = closeSession(session);
    expect(closed.status).toBe("closed");
    expect(closed.locationShared).toBe(false);
  });
});
