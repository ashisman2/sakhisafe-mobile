# SakhiSafe — Final Delivery Guide

## What SakhiSafe is

SakhiSafe is a privacy-first women’s safety application designed for a controlled smart-city pilot. It gives a woman a calm, discreet place to prepare a safety request, manage trusted contacts, call a locally configured emergency number, set a time-limited location-sharing preference, and understand whether a request has actually been confirmed.

The product is intentionally honest: it does **not** claim automatic rescue, guaranteed police attendance, continuous monitoring, complete anonymity, or confirmed delivery until approved operational systems have actually acknowledged the request.

## What is included in the mobile app

| Capability | Current behaviour |
|---|---|
| **Deliberate SOS** | A press-and-hold control reduces accidental activation and creates a local safety-session state. |
| **Active-session view** | Shows elapsed time, local request status, emergency-call action, and a deliberate “I am safe” closure action. |
| **Trusted contacts** | Lets the user add, remove, and review contacts stored locally in the review build. |
| **Location consent** | Requests foreground location only during SOS activation. A denied or unavailable location is shown honestly. |
| **Privacy settings** | Stores the local emergency number, a 5/15/30-minute sharing preference, and neutral-notification preference. |
| **Pilot push registration** | Adds explicit, signed-in, physical-device opt-in for neutral SakhiSafe pilot alerts. The app prepares an Expo token only when the EAS project configuration is present. |
| **Accessibility** | Uses large targets, screen-reader labels for SOS, readable status copy, and a one-handed mobile layout. |
| **Public website** | Provides a responsive web landing page with the SakhiSafe mission, privacy model, pilot pathway, and careful non-claims; native app navigation remains unchanged. |

## What is included in the backend foundation

The Node/Express service exposes authenticated tRPC foundations for encrypted Expo token registration, creation and closure of pseudonymous safety incidents, storage of opaque, short-lived location capsules, and a guarded self-test delivery path. The MySQL/Drizzle model includes users, device registrations, incidents, alerts, location capsules, and audit events.

The backend stores **no raw map location in the incident record**. A location capsule is stored as opaque ciphertext with an expiry and revocation timestamp. Expo provider tokens are AES-256-GCM encrypted at rest, while push envelopes contain only neutral copy plus opaque references. This prepares the product for a future approved end-to-end encryption and recipient-routing flow without pretending that it is already live.

## What is deliberately not activated yet

| Item | Why it remains a controlled next gate |
|---|---|
| **Real push delivery** | Native registration, encrypted token storage, neutral dispatch payloads, and audit foundations are included. Apple Push Notification service and Firebase Cloud Messaging credentials, an EAS project identifier, a protected encryption key, two-device tests, and pilot activation must still be completed. |
| **Volunteer or coordinator response** | Requires verified responders, training, supervision, safeguarding procedures, and a complaint/suspension process. |
| **Police referral** | Requires the district and police department to approve the exact referral packet, risk thresholds, operator ownership, coverage hours, and fallback method. |
| **Emergency-service claims** | The product must not promise dispatch or attendance until an official service accepts and acknowledges the referral. |
| **Store release** | Android AAB/APK and iOS IPA files require the owner’s Google Play and Apple Developer signing accounts plus physical-device testing. |

## Contents of the final folder

| Folder | What it contains |
|---|---|
| `mobile-app/` | Full Expo React Native frontend, Express/tRPC backend, Drizzle schema and migrations, tests, icons, and release configuration. |
| `android-release/` | Android upload handoff, source pointer, and release-readiness notes. |
| `ios-release/` | Apple upload handoff, source pointer, and release-readiness notes. |
| `presentations/` | Separate district-administration, police, and technical deck projects. |
| `scripts/` | Separate speaker scripts for district administration, police, and technical staff. |
| `briefs/` | The smart-city pilot proposal, police technical briefing, and dispatcher SOP structure. |
| `mobile-app/PUSH_NOTIFICATION_CONFIGURATION.md` | APNs/FCM/EAS activation instructions, current safeguards, and physical-device test sequence. |
| `mobile-app/WEBSITE_PUBLISHING_GUIDE.md` | Public-site content, verification, and web publication handoff. |

## Final handoff path

1. Use the saved project checkpoint to build the application through the platform’s Publish workflow.
2. Use the Android checklist to create a signed AAB for Google Play and the iOS checklist to create an Apple-signed IPA for App Store Connect.
3. Complete the government operating protocol, privacy/safeguarding review, APNs/FCM/EAS activation, and physical-device testing before enabling real responders, live push delivery, or police referral.

> **Recommended meeting statement:** “SakhiSafe is ready for controlled pilot validation. The mobile experience, privacy controls, backend foundation, and governance materials are prepared. Live cross-platform dispatch, police integration, signing, and public release remain controlled approval gates.”
