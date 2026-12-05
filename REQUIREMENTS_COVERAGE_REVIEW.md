# SakhiSafe Requirements Coverage Review

**Review date:** 2026-12-05  
**Scope:** `SAKHISAFE_PRD.md`, `SAKHISAFE_LITERATURE_AND_CONCEPT_RATIONALE.md`, current mobile/backend source, tests, and release notes.

## Executive finding

The PRD and literature document accurately describe SakhiSafe as a **controlled-pilot foundation**, not a live emergency-dispatch product. The documents do not make a false claim that the current build reaches police, volunteers, or trusted contacts. Current-release requirements FR-01, FR-03, FR-05, and the main portions of FR-04 and FR-06 are implemented. FR-02 is implemented in the user interface and pure state tests, but the screen does not yet use the pure session-expiry function. Future controlled-pilot requirements FR-07 through FR-13 are correctly documented as gated or incomplete; they are not fully functional end-to-end features.

## Current-release requirements

| Requirement | Coverage | Evidence and remaining work |
|---|---|---|
| FR-01 — branded launch and local configuration | **Covered** | `app/(tabs)/index.tsx`, `contacts.tsx`, and `settings.tsx` use `sakhisafe.local.settings.v1`; contacts, emergency number, duration, and neutral-notification preference persist locally. Physical-device persistence testing remains open. |
| FR-02 — deliberate SOS initiation | **Partial** | The SOS control uses `onLongPress` with a 700 ms threshold, haptic feedback, and close action. `tests/safety-state.test.ts` covers preparing, unconfirmed, expiry, and closure. The screen currently uses a simple boolean/timer and does not wire `expireIfNeeded` into automatic UI expiry; integrate the shared state machine before treating expiry as fully implemented. |
| FR-03 — honest delivery status | **Covered** | The home and settings screens explicitly state that the review build does not confirm delivery to volunteers, police, trusted contacts, or emergency services. Backend push tests also keep delivery disabled by default. |
| FR-04 — consent-first foreground location | **Mostly covered** | Location permission is requested only after SOS activation, denial does not block local SOS or the call action, and no location is sent by the current screen. The current implementation retrieves a position once but does not create or transmit a server incident or location capsule; that boundary is correctly stated in the PRD. |
| FR-05 — emergency call action | **Covered** | The app sanitizes the configured number and opens the platform `tel:` action without claiming call completion. Physical-device behavior still requires testing. |
| FR-06 — accessibility and feedback | **Partial** | The primary SOS control has role, label, hint, large target, haptic feedback, and text status. Some secondary controls lack explicit labels and full screen-reader/contrast testing has not been completed; perform iPhone and Android accessibility review before store submission. |

## Future controlled-pilot requirements

| Requirement | Coverage | Current state |
|---|---|---|
| FR-07 — authenticated device registration | **Foundation / partial** | `devices.register` validates platform and Expo token, encrypts the token at rest, and requires authentication. EAS project identity, physical devices, provider credentials, and production account governance remain external gates. |
| FR-08 — pseudonymous server incident | **Backend-only** | `safety.createIncident` creates a bounded, pseudonymous incident, but the mobile SOS screen does not call it. Wire it only after auth, abuse controls, retention, privacy testing, and consent copy are approved. |
| FR-09 — cross-platform alert routing | **Not covered end-to-end** | The schema and guarded pilot push test provide a foundation, but there is no authorized recipient fan-out or iPhone-to-Android/Android-to-iPhone operational route. |
| FR-10 — recipient-specific opaque location capsule | **Backend storage foundation only** | The server accepts opaque ciphertext with bounded expiry and revocation metadata. Mobile key management, recipient authorization, cryptographic protocol review, decryption, expiry enforcement, and independent testing remain incomplete. |
| FR-11 — acknowledgement and escalation | **Schema foundation only** | Alert statuses include queued/delivered/acknowledged/failed/revoked, but recipient UI, acknowledgement procedures, escalation timers, staffing, and SOP integration are not implemented. |
| FR-12 — police/control-room referral | **Not covered** | No live police endpoint or referral workflow exists. A signed protocol, lawful basis, data-sharing agreement, training, and partner approval are required. |
| FR-13 — trusted-contact or fallback route | **Local preparation only** | Trusted contacts can be saved locally, but no message, push, SMS, or voice fallback is sent. Consent, template approval, jurisdiction review, and delivery testing are required. |

## Privacy and evidence assessment

The documents are aligned with the code on the most important safety boundary: no open responder directory, no public incident map, no raw location column in the primary incident table, no claim of guaranteed rescue, and no live push delivery when the feature flag is disabled. Push tokens are encrypted server-side with an environment-provided key, and push payloads are neutral.

The literature rationale supports deliberate activation, supporting governance, privacy risk management, and survivor-sensitive operating design. It is appropriately careful not to claim efficacy. Before a real pilot, add local survivor/community co-design evidence, an accessibility evaluation, a technology-facilitated-abuse threat model, and an ethics/safeguarding review; these are implementation and governance evidence gaps rather than reasons to inflate the current product claims.

## Recommended next actions

1. Connect the visible SOS screen to the shared safety-state machine and automatic expiry behavior.
2. Complete secondary-control accessibility labels and physical iPhone/Android testing.
3. Add an explicit integration test plan for client-to-server incident creation and consent boundaries.
4. Design and independently review the recipient authorization, key-management, capsule expiry/revocation, and acknowledgement protocol before enabling any live dispatch.
5. Keep FR-07 through FR-13 labelled as gated until an approved pilot proves the complete operational path.
