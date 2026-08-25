# SakhiSafe Product Requirements Document (PRD)

| Field | Value |
|---|---|
| Product | SakhiSafe |
| Product type | Privacy-first women’s safety mobile service and controlled-pilot coordination foundation |
| Platforms | iPhone and Android, delivered through Expo/React Native |
| Current version | Review build / pilot foundation |
| Primary users | People seeking a private emergency-assistance experience; approved pilot operators and technical administrators in future phases |
| Product owner | To be designated by the operating partner |
| Document status | Delivery baseline; live-service requirements remain gated by partner approval and external credentials |

## 1. Product vision

SakhiSafe enables a person to initiate a deliberate safety session from a mobile device while controlling identity and location disclosure. The product will evolve into a governed, cross-platform coordination service only after the operator has established lawful authority, safeguarding procedures, vetted recipient roles, delivery credentials, and measurable response standards.

The product must remain free to the user and must not monetise personal identity, location, distress, or incident data. It must never represent a local device action as a confirmed police, emergency-service, trusted-contact, or volunteer response.

## 2. Goals and non-goals

| Goals | Non-goals |
|---|---|
| Give users a clear in-app SOS activation path. | Replace police, ambulance, helpline, medical, legal, or safeguarding services. |
| Let users prepare trusted contacts and safety preferences privately. | Run an anonymous, public, or unvetted crowd-responder network. |
| Request location only with clear, active-session consent. | Track people continuously or retain raw location unnecessarily. |
| Establish a server/data model for pseudonymous incidents, devices, opaque capsules, and audit events. | Claim live encrypted end-to-end delivery before it is implemented and independently reviewed. |
| Support an approved future iPhone-to-Android and Android-to-iPhone alert channel. | Claim that current review-build SOS reaches another device or a control room. |

## 3. Personas and stakeholders

| Persona | Need | Key control |
|---|---|---|
| Person seeking help | Discreet, understandable, low-friction initiation and honest status. | Controls SOS initiation and location permission. |
| Trusted contact | Support pathway selected by the user. | May only receive an alert after explicit product implementation and consent. |
| Pilot coordinator | Oversees approved responder roles and service quality. | Receives access only under partner policy. |
| Police liaison / dispatcher | Acts under a documented referral protocol. | Requires formal authority, training, audit access, and escalation criteria. |
| Technical/data-protection lead | Operates the platform and verifies controls. | Maintains access controls, audit review, retention, and incident response. |
| Women’s-support organisation | Advises on survivor-sensitive design and pilot evaluation. | Participates in governance and feedback. |

## 4. Current release requirements

### FR-01 — Launch and local configuration

The mobile application shall open to a branded SakhiSafe home screen and provide locally persisted trusted contacts, an emergency number, a preferred session duration, and privacy preferences. The app shall use the local namespace `sakhisafe.local.settings.v1`.

**Acceptance criteria:** A user can add and remove trusted contacts, change the local emergency number, update safety preferences, close and reopen the app, and see the local configuration restored.

### FR-02 — Deliberate SOS initiation

The app shall require a press-and-hold action before beginning a local safety session. The interaction shall provide visible and haptic feedback where supported. The user shall be able to close the session.

**Acceptance criteria:** The deterministic safety-state tests cover start, unconfirmed state, expiry, and closure. A brief tap must not count as a completed SOS activation.

### FR-03 — Honest delivery status

The app shall clearly state that the current review build does not confirm delivery to volunteers, police, trusted contacts, or emergency services. No screen may display a fabricated recipient, delivery, acknowledgement, or response status.

**Acceptance criteria:** The active SOS screen contains an explicit local/unconfirmed status statement.

### FR-04 — Consent-first foreground location

During an active safety session, the app may request foreground location permission and attempt to retrieve the current device position only when the user has granted permission.

**Acceptance criteria:** The app must not request location on launch. Denial must not prevent access to local SOS or emergency-call functionality. The current position must not be advertised as remotely delivered.

### FR-05 — Emergency call action

The app shall offer a device dial action for the locally configured emergency number.

**Acceptance criteria:** Selecting the action opens the platform telephone path; the app must not claim that a call completed successfully.

### FR-06 — Accessibility and user feedback

Primary SOS controls shall have appropriate accessibility labels, large touch targets, readable colour contrast, and screen-reader-compatible labels. Feedback must be clear and not rely on colour alone.

## 5. Future controlled-pilot requirements

| Requirement ID | Requirement | Gate before implementation or activation |
|---|---|---|
| FR-07 | Register each permitted device with an authenticated, platform-specific delivery token. | Approved identity model, account design, APNs/FCM credentials, privacy review. |
| FR-08 | Create a pseudonymous safety incident on the shared server. | Frontend/backend integration, abuse controls, retention policy, penetration and privacy testing. |
| FR-09 | Route an alert across iPhone and Android using one platform-independent alert schema. | APNs/FCM delivery implementation, retry policy, duplicate suppression, audit logging. |
| FR-10 | Deliver a time-limited opaque location capsule only to authorised recipients. | Cryptographic design review, key management, expiry/revocation service, mobile integration. |
| FR-11 | Provide acknowledgement and escalation states. | Dispatcher SOP, service-level expectations, staffing model, training, user copy review. |
| FR-12 | Refer an approved incident to a police or official control-room workflow. | Written memorandum/protocol, legal basis, data-sharing agreement, pilot governance approval. |
| FR-13 | Provide a trusted-contact message or fallback route. | Explicit consent, jurisdiction review, approved message template, delivery testing. |

## 6. Privacy, security, and safeguarding requirements

SakhiSafe shall adopt a data-minimisation approach aligned with privacy-risk management principles.[1] The primary incident record shall not store raw location coordinates. The future data model shall use pseudonymous incident identifiers, opaque location capsules, access/audit events, and role-based access. Security architecture proposals—including device-bound keys, short-lived location capsules, HPKE/OHTTP/Signal-compatible patterns, and end-to-end encryption—are design directions only until implemented, tested, and independently reviewed.

The product shall have no open responder discovery, no public map of active incidents, no paid access to user data, no behavioural advertising based on distress data, and no claim of emergency coverage where an approved operating service does not exist. Any operator must maintain abuse reporting, account compromise response, access review, retention limits, and a survivor-sensitive complaint pathway.

## 7. Technical baseline

| Layer | Delivered baseline | Notes |
|---|---|---|
| Mobile client | Expo SDK 54, React Native, TypeScript, Expo Router, NativeWind | iOS and Android source is shared; native store builds still require owner credentials. |
| Local state | AsyncStorage and pure safety-state functions | Current experience is local-first. |
| Device capabilities | Haptics, foreground location request, Linking telephone action | Platform permission/user settings govern availability. |
| Backend | Node/Express, tRPC, MySQL-compatible Drizzle model | API foundation is present but not connected to the mobile SOS action. |
| Data entities | Device registrations, safety incidents, safety alerts, opaque location capsules, audit events | Foundation for future controlled delivery; no raw location in the main incident table. |
| Testing | Vitest safety-state and branding coverage; TypeScript and lint checks | Physical-device tests and real delivery tests remain required. |

## 8. Metrics and evaluation

The pilot must use reviewed metrics that do not imply safety or prevention outcomes without evidence. Suggested indicators include activation comprehension, accidental-activation rate, permission comprehension, time to acknowledgement only after a staffed service exists, protocol adherence, unresolved/declined alerts, access-log review findings, user-reported understanding of limitations, and safeguarding incidents. Any collection of feedback or sensitive safety data requires a documented lawful basis and participant information.

## 9. Release gates

The application is not upload-ready as a live safety service until the following gates are complete: physical iPhone and Android testing; accessibility testing; secure code and privacy review; production backend hosting/monitoring; APNs and FCM configuration; partner-approved responder policy; data-sharing/retention policy; incident response and safeguarding process; Apple Developer and Google Play owner accounts; signing credentials; store privacy disclosures; final store metadata; and jurisdiction-specific legal review.

## 10. Traceability

The mobile implementation, server API reference, database migration, release-readiness checklist, final delivery guide, speaker scripts, decks, pilot proposal, police technical briefing, dispatcher SOP, and literature rationale are included in the final SakhiSafe folder. They must be read together: technical readiness does not authorise live operational use.

## References

[1] [National Institute of Standards and Technology, *Privacy Framework*](https://www.nist.gov/privacy-framework)

[2] [Eisenhut, K. et al., *Mobile applications addressing violence against women: a systematic review*, BMJ Global Health, 2020](https://pubmed.ncbi.nlm.nih.gov/32399255/)

[3] [UN Women, *Creating safe and empowering public spaces with women and girls*](https://www.unwomen.org/en/what-we-do/ending-violence-against-women/creating-safe-public-spaces)
