import { randomBytes, randomUUID } from "crypto";
import { z } from "zod";
import { COOKIE_NAME } from "../shared/const.js";
import * as db from "./db";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";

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
          tokenCiphertext: z.string().min(16).max(20_000).optional(),
        }),
      )
      .mutation(async ({ ctx, input }) => {
        await db.registerDevice({ userId: ctx.user.id, ...input });
        return { success: true } as const;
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
  }),
});

export type AppRouter = typeof appRouter;
