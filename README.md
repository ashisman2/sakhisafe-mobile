# SakhiSafe

SakhiSafe is a privacy-first iPhone and Android safety application foundation for a **controlled pilot**. It provides a deliberate in-app SOS interaction, local trusted-contact preparation, consent-first foreground location capture, an emergency-call action, opt-in push-registration foundations, and an Express/tRPC/Drizzle backend model for future governed delivery.

> **Important safety boundary:** this repository is not a live emergency-dispatch service. The current review build does not guarantee rescue, police attendance, volunteer response, continuous monitoring, or confirmed delivery. Do not use it as a substitute for local emergency services.

## What is included

- Expo SDK 54 / React Native / TypeScript mobile client for iPhone and Android
- Local-first SOS, trusted contacts, emergency number, privacy settings, and accessibility labels
- Node/Express/tRPC backend with Drizzle/MySQL schema for pseudonymous incidents, device registrations, alerts, opaque location capsules, and audit events
- AES-256-GCM encryption for server-side push-token storage
- Responsive public website at the web root
- PRD, literature rationale, API reference, release guidance, stakeholder decks, speaker scripts, and editable handoff materials
- Deterministic tests for core SOS state, branding, and push-foundation behavior

## Current implementation status

The local mobile experience is implemented and the backend is a controlled foundation. The mobile SOS action is deliberately in-app and requires a press-and-hold. It does not currently send a distress event to nearby volunteers, police, or trusted contacts. Live APNs/FCM delivery, recipient acknowledgement, police referral, recipient-specific end-to-end location encryption, responder onboarding, and production operations remain gated by credentials, security review, safeguarding procedures, partner authorization, and physical-device testing.

See [`REQUIREMENTS_COVERAGE_REVIEW.md`](./REQUIREMENTS_COVERAGE_REVIEW.md) for a requirement-by-requirement audit.

## Run locally

Prerequisites: Node.js 20+, pnpm 9+, and an Expo-compatible development environment.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

The development command runs the Expo web preview and the backend together. The mobile app can also be opened with the standard Expo iOS/Android workflows after native credentials and a compatible device/build are configured.

The environment template contains names only, never real credentials. Configure OAuth, database, EAS, APNs, FCM, and server encryption values through a protected environment or secret manager. Keep `.env.local` out of version control.

Useful checks:

```bash
pnpm check
pnpm lint
pnpm test
pnpm build
```

## Android test APK only

The repository includes an EAS `preview` profile that produces an installable Android APK through internal distribution. This is for controlled testing only; it is **not** a Google Play Store submission. Follow [`ANDROID_APK_TEST_BUILD.md`](./ANDROID_APK_TEST_BUILD.md) to build the APK with the owner’s authenticated EAS account and upload it as a pre-release GitHub asset.

## Public-reuse guidance

This repository is intentionally public and contains no signing keys, provider credentials, private tokens, production database values, or user records. Before deploying a fork:

1. Replace the placeholder OAuth and backend configuration with your own services.
2. Create a separate EAS project and configure iOS/Android signing in your own accounts.
3. Review the privacy, safeguarding, retention, threat-model, and emergency-service requirements for your jurisdiction.
4. Keep live push delivery disabled until APNs/FCM credentials, recipient authorization, audit controls, and physical-device tests are complete.
5. Do not advertise the app as an emergency service or expose distress locations to an open or unvetted responder network.

## Documentation map

- [`SAKHISAFE_PRD.md`](./SAKHISAFE_PRD.md) — current and future product requirements
- [`SAKHISAFE_LITERATURE_AND_CONCEPT_RATIONALE.md`](./SAKHISAFE_LITERATURE_AND_CONCEPT_RATIONALE.md) — evidence-informed product rationale and operating model
- [`REQUIREMENTS_COVERAGE_REVIEW.md`](./REQUIREMENTS_COVERAGE_REVIEW.md) — implementation coverage audit
- [`BACKEND_API_REFERENCE.md`](./BACKEND_API_REFERENCE.md) — procedures and security boundaries
- [`RELEASE_READINESS.md`](./RELEASE_READINESS.md) — store and pilot release gates
- [`PUSH_NOTIFICATION_CONFIGURATION.md`](./PUSH_NOTIFICATION_CONFIGURATION.md) — guarded push activation checklist
- [`HANDOFF_INDEX.md`](./HANDOFF_INDEX.md) — delivery-package contents

## License

Released under the MIT License. See [`LICENSE`](./LICENSE). The license does not remove the need for local legal, privacy, safeguarding, platform-policy, or emergency-service review.
