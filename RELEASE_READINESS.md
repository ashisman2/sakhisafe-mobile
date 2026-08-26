# SakhiSafe Release Readiness

## Current status

The SakhiSafe project is a validated **production-oriented pilot review build**. TypeScript, lint, and the available unit-test suite pass. The Expo project is configured for portrait iPhone and Android builds, the brand name is set, the app icon assets are present, location permission copy is configured, and the core local-first SOS, trusted-contact, privacy, emergency-number, and opt-in pilot push-registration flows are implemented.

This status does not mean the app is ready for live emergency use or that signed store binaries have been created. The current app does not confirm delivery to volunteers, police, or emergency services. It must not be marketed as guaranteeing rescue, instant police attendance, continuous monitoring, or complete anonymity.

## Required before store submission

| Area | Required action | Owner |
|---|---|---|
| Android release | Configure the final application ID, version code, signing key, Play App Signing, privacy policy URL, Data safety form, content rating, screenshots, and signed AAB. | App owner / release manager |
| iPhone release | Configure the final bundle identifier, Apple Developer signing, App Store Connect record, privacy nutrition labels, permission disclosures, screenshots, and signed IPA. | App owner / release manager |
| Emergency operations | Approve the local police/emergency referral protocol, coverage window, escalation thresholds, fallback route, and responder accountability. | District and police partners |
| Data protection | Complete jurisdiction-specific privacy, retention, safeguarding, threat-model, and incident-response review. | Privacy and safeguarding leads |
| Cross-platform alerts | Configure EAS project identity, APNs credentials, FCM V1 credentials, server-only push-token encryption, controlled activation, acknowledgement states, deduplication, expiry, and outage behaviour. The current code has native opt-in, encrypted token-at-rest, neutral payload, and audit foundations but delivery remains disabled. | Technical team / account owner |
| Device validation | Test on representative physical iPhone and Android devices, including lock state, permissions, reboot, network loss, notification delay, and emergency-call behaviour. | QA and operational team |

## Correct upload path

Use the platform’s Publish workflow from a saved checkpoint to generate the release artifacts. Android and iPhone require separate signing credentials and store records. Do not upload an unsigned development build. Do not place real emergency-service credentials in the client app.

## Recommended tomorrow-facing statement

“SakhiSafe is ready for controlled pilot validation. The visible mobile experience and safety controls are in place. Live cross-platform dispatch, police integration, jurisdiction approvals, store signing, and physical-device release testing are the next controlled gates before public emergency use.”
