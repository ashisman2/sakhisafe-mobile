# SakhiSafe Backend API Reference

## Architecture

SakhiSafe uses an Express server with a tRPC API at `/api/trpc`, authenticated request context, OAuth/session support, Drizzle ORM, MySQL tables, and storage proxy infrastructure. Product API procedures require an authenticated user and scope incident access to that user.

## Product procedures

| Procedure | Access | Input | Purpose |
|---|---|---|---|
| `devices.register` | Authenticated | `deviceId`, `platform`, `expoPushToken` | Validates an Expo push token, encrypts it at rest, and registers a pseudonymous iOS or Android pilot device. Live delivery remains separately disabled by default. |
| `safety.createIncident` | Authenticated | `riskLevel`, `durationSeconds` | Creates a pseudonymous incident with a bounded expiry and `unconfirmed` status. |
| `safety.listMine` | Authenticated | None | Lists incidents owned by the signed-in user. |
| `safety.closeIncident` | Authenticated | `incidentId` | Closes an owned incident, revokes queued alerts, revokes capsule access, and adds an audit event. |
| `safety.issueLocationCapsule` | Authenticated | `incidentId`, `recipientScope`, `ciphertext`, `expiresAt` | Stores opaque encrypted location material only when expiry stays inside the owner’s active safety session. |
| `safety.listMyCapsules` | Authenticated | `incidentId` | Lists capsule metadata for an incident owned by the signed-in user. |
| `safety.dispatchMyPilotPushTest` | Authenticated | `incidentId` | Sends a neutral payload only to the caller’s own registered pilot devices. It records queued/failed attempts and does not create a public responder or police alert. |

## Existing infrastructure endpoints

| Endpoint | Purpose |
|---|---|
| `GET /api/health` | Basic service health response. |
| `/api/oauth/callback` and `/api/oauth/mobile` | Web and native OAuth completion. |
| `GET /api/auth/me`, `POST /api/auth/logout`, `POST /api/auth/session` | Session and identity utilities. |
| `GET /manus-storage/*` | Validated redirect to a signed stored-asset URL. |

## Security boundaries

The API foundation does not expose a public endpoint for raw location, automatic police dispatch, arbitrary volunteer discovery, or unrestricted incident lookup. Expo push tokens are validated and AES-256-GCM encrypted at rest with a server-only key; notification envelopes contain only neutral copy and opaque references. Pseudonymous public IDs are separate from database account identifiers. Closure revokes queued delivery records and capsule access, but it cannot erase information already viewed by an authorised recipient or written into an official record.
