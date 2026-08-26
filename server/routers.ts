import { randomBytes, randomUUID } from "crypto";
import { z } from "zod";
import { COOKIE_NAME } from "../shared/const.js";
import * as db from "./db";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { decryptPushToken, dispatchPrivateSafetyPush, encryptPushToken, isExpoPushToken, isPushDeliveryEnabled, isPushTokenStorageReady } from "./push";

const incidentId = z.string().uuid();

function createPublicIncidentId() {
  return `shc_${randomBytes(9).toString("base64url")}`;
}

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      ctx.res.clearCookie(COOKIE_NAME, { ...getSessionCookieOptions(ctx.req), maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  devices: router({
    register: protectedProcedure
      .input(
        z.object({
          deviceId: z.string().min(8).max(128),
          platform: z.enum(["ios", "android"]),
          expoPushToken: z.string().min(16).max(2_000),
        }),
      )
      .mutation(async ({ ctx, input }) => {
        if (!isPushTokenStorageReady()) throw new Error("Secure push-token storage is not configured. Registration remains disabled.");
        if (!isExpoPushToken(input.expoPushToken)) throw new Error("Only Expo push tokens are accepted by the SakhiSafe cross-platform delivery gateway.");
        await db.registerDevice({ userId: ctx.user.id, deviceId: input.deviceId, platform: input.platform, tokenCiphertext: encryptPushToken(input.expoPushToken) });
        await db.createAuditEvent({ actorUserId: ctx.user.id, action: "device.push_registered", metadata: JSON.stringify({ platform: input.platform, provider: "expo" }) });
        return { success: true, liveDeliveryEnabled: isPushDeliveryEnabled() } as const;
      }),
  }),

  safety: router({
    createIncident: protectedProcedure
      .input(
        z.object({
          riskLevel: z.enum(["green", "amber", "red"]),
          durationSeconds: z.number().int().min(60).max(1_800),
        }),
      )
      .mutation(async ({ ctx, input }) => {
        const id = randomUUID();
        const expiresAt = new Date(Date.now() + input.durationSeconds * 1_000);
        await db.createIncident({
          id,
          publicId: createPublicIncidentId(),
          userId: ctx.user.id,
          riskLevel: input.riskLevel,
          expiresAt,
        });
        return { id, expiresAt, status: "unconfirmed" as const };
      }),

    listMine: protectedProcedure.query(({ ctx }) => db.listIncidentsForUser(ctx.user.id)),

    closeIncident: protectedProcedure
      .input(z.object({ incidentId }))
      .mutation(async ({ ctx, input }) => {
        const incident = await db.getOwnedIncident(input.incidentId, ctx.user.id);
        if (!incident) throw new Error("Safety session not found");
        await db.closeIncident(input.incidentId, ctx.user.id);
        return { success: true } as const;
      }),

    issueLocationCapsule: protectedProcedure
      .input(
        z.object({
          incidentId,
          recipientScope: z.enum(["trusted_contact", "coordinator", "police"]),
          ciphertext: z.string().min(24).max(100_000),
          expiresAt: z.coerce.date(),
        }),
      )
      .mutation(async ({ ctx, input }) => {
        const incident = await db.getOwnedIncident(input.incidentId, ctx.user.id);
        if (!incident) throw new Error("Safety session not found");
        if (input.expiresAt > incident.expiresAt || input.expiresAt <= new Date()) {
          throw new Error("Capsule expiry must be within the active safety session");
        }
        const id = randomUUID();
        await db.createLocationCapsule({ id, actorUserId: ctx.user.id, ...input });
        return { id, expiresAt: input.expiresAt };
      }),

    listMyCapsules: protectedProcedure
      .input(z.object({ incidentId }))
      .query(({ ctx, input }) => db.listCapsulesForOwnedIncident(input.incidentId, ctx.user.id)),

    dispatchMyPilotPushTest: protectedProcedure
      .input(z.object({ incidentId }))
      .mutation(async ({ ctx, input }) => {
        const incident = await db.getOwnedIncident(input.incidentId, ctx.user.id);
        if (!incident || incident.status === "closed" || incident.status === "revoked" || incident.status === "expired") throw new Error("An active SakhiSafe safety session is required for a push test.");
        const devices = await db.listActivePushDevicesForUser(ctx.user.id);
        if (devices.length === 0) return { status: "no-registered-device" as const, queued: 0, failed: 0 };

        let queued = 0;
        let failed = 0;
        for (const device of devices) {
          const alertId = randomUUID();
          await db.createSafetyAlert({ id: alertId, incidentId: incident.id, recipientUserId: ctx.user.id, channel: "push" });
          try {
            const result = await dispatchPrivateSafetyPush({ expoPushToken: decryptPushToken(device.tokenCiphertext!), alertId, incidentPublicId: incident.publicId });
            if (result.status === "accepted") {
              queued += 1;
              await db.createAuditEvent({ incidentId: incident.id, actorUserId: ctx.user.id, action: "push.provider_accepted", metadata: JSON.stringify({ platform: device.platform, provider: "expo", ticketIssued: Boolean(result.ticketId) }) });
            } else {
              failed += 1;
              await db.updateSafetyAlertStatus(alertId, "failed");
              await db.createAuditEvent({ incidentId: incident.id, actorUserId: ctx.user.id, action: result.status === "not-enabled" ? "push.not_enabled" : "push.failed", metadata: JSON.stringify({ platform: device.platform, provider: "expo" }) });
            }
          } catch {
            failed += 1;
            await db.updateSafetyAlertStatus(alertId, "failed");
            await db.createAuditEvent({ incidentId: incident.id, actorUserId: ctx.user.id, action: "push.failed", metadata: JSON.stringify({ platform: device.platform, provider: "expo" }) });
          }
        }
        return { status: isPushDeliveryEnabled() ? ("queued" as const) : ("not-enabled" as const), queued, failed };
      }),
  }),
});

export type AppRouter = typeof appRouter;
