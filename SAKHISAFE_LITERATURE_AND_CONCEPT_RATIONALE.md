# SakhiSafe: Literature, Concept Rationale, and Product Gist

**Document purpose.** This document explains the problem SakhiSafe addresses, the evidence-informed ideas behind its design, and the operating principles required for a responsible controlled pilot. It is not legal, clinical, policing, or safeguarding advice; it is a product rationale for municipal, police, technical, and civil-society review.

## Executive summary

SakhiSafe is a privacy-preserving mobile safety service concept for iPhone and Android. It provides a deliberate in-app SOS experience, local trusted-contact preparation, consent-first foreground location capture, an emergency call action, and an honest distinction between **local device state** and a confirmed external response. Its next operating stage is a controlled city pilot in which authorised partners—not an open public network—can govern referrals, escalation, safeguarding, and audit.

The proposition responds to a real public-health and rights challenge, but it deliberately avoids a technologically inflated promise. A safety app cannot guarantee rescue, replace emergency services, or safely broadcast a person’s location to unvetted nearby individuals. Instead, SakhiSafe treats technology as one component of a multidisciplinary safety pathway: a user-controlled initiation mechanism, a minimum-data coordination foundation, and a governed channel for future approved responders.

## 1. The problem context

The World Health Organization characterises violence against women, particularly intimate-partner and sexual violence, as a major public-health and gender-equality issue as well as a human-rights violation. Its 2023 estimates indicate that around one in three women globally have experienced physical and/or sexual intimate-partner violence or non-partner sexual violence in their lifetime.[1] This context establishes why a safety product must be designed for dignity, accessibility, and continuity with health, justice, and community services rather than as a standalone technical intervention.

Public-space safety is also a partnership challenge. UN Women’s Safe Cities and Safe Public Spaces work describes comprehensive approaches developed, implemented, and evaluated with leading women’s organisations, local and national governments, UN agencies, and other partners.[2] That is the relevant precedent for SakhiSafe: a locally governed pilot with explicit roles, safeguards, feedback loops, and accountability.

## 2. What the literature implies for a safety application

Eisenhut and colleagues’ systematic review of 171 mobile applications addressing violence against women identified five broad application functions: emergency, avoidance, education, reporting/evidence building, and support. Emergency applications were the most common category. The authors concluded that many products favoured one-time emergency or avoidance solutions over preventative approaches and called for further research addressing data security, personal safety, and efficacy.[3]

This evidence does not prove that a mobile SOS product will improve safety. Rather, it gives three important design directions. First, emergency activation needs to be a **deliberate and understandable interaction**, not an accidental broadcast. Second, the product needs supporting features and governance rather than a one-button-only theory of change. Third, data security and the possibility of technology-facilitated abuse must be treated as core safety requirements, not optional engineering work.

The NIST Privacy Framework offers a complementary management lens: privacy risk should be identified and managed as part of creating innovative products and services that protect individuals’ privacy.[4] SakhiSafe applies that idea through purpose limitation, consent, pseudonymous incident design, short-lived location capsules as a target architecture, role-based access, and an auditable operational model.

## 3. SakhiSafe product gist

> **SakhiSafe is a controlled, privacy-first safety coordination foundation—not a public location-broadcast network and not a substitute for emergency services.**

The core journey is intentionally simple. A person opens SakhiSafe, activates SOS through a press-and-hold action, sees a local active-session state, can attempt to grant foreground location permission, and can place a call to the locally configured emergency number. Trusted contacts and preferences are stored locally in the current review build. The screen explicitly states that it does **not** yet confirm delivery to volunteers, police, trusted contacts, or emergency services.

| Design element | Product reason | Current implementation status |
|---|---|---|
| Press-and-hold SOS | Reduces accidental activation and gives a clear intentional action. | Implemented locally. |
| Trusted contacts | Lets a user prepare a private support circle without a public directory. | Implemented locally; no messages are yet sent. |
| Foreground location permission | Keeps location collection consent-first and limited to an active safety session. | Permission and current-location attempt implemented; no remote delivery. |
| Emergency dial action | Provides an immediate user-controlled path to the configured emergency number. | Implemented through the device dial action. |
| Pseudonymous incidents and opaque capsules | Provides a future-ready foundation for minimum-data, short-lived coordination. | Server/data model foundation exists; not wired to the mobile SOS flow. |
| Controlled responder model | Avoids exposing a distress event to unknown or unvetted people nearby. | Requires partner authorisation, training, and operational deployment. |

## 4. Privacy and safety principles

SakhiSafe is designed around the following principles. They are product requirements, not marketing claims.

| Principle | Practical interpretation |
|---|---|
| **Minimum necessary data** | Do not store raw location in the primary incident record; do not collect more identity or location data than the operational purpose requires. |
| **Pseudonymity by default** | A responder workflow should use an incident reference and only disclose identity or precise location when the user consents and a valid, authorised need exists. |
| **Consent and control** | Location sharing must be understandable, time-bounded, revocable where technically feasible, and never silently widened to a public audience. |
| **No false assurance** | The app must distinguish a local SOS state from a sent, received, acknowledged, or escalated status. |
| **Vetted access** | No open map, public user search, or uncontrolled nearby-volunteer broadcast. Any future recipient must be formally authorised, trained, and auditable. |
| **Safeguarding by design** | Pilot partners require escalation routes, survivor-sensitive communication, complaint handling, and an incident-review process. |
| **Free user service and no data monetisation** | The product model must prohibit sale of personal safety, location, or incident data and make this policy transparent. |

## 5. Intended operating model

The proposed pilot is a city or district partnership, not an app-only launch. It would convene the municipal administration, an approved police liaison or control-room representative, women’s-support organisations, a technical/data-protection lead, and a safeguarding lead. The group would define approved scenarios, recipient eligibility, hours of coverage, response boundaries, data-retention rules, escalation rules, and public communications.

The future flow should be conservative: the user activates SOS; the mobile client prepares an approved minimum-data event; the shared server routes only to authorised recipients; the recipient acknowledges or declines; and each access is auditable. Police referral occurs only under a signed protocol, within the jurisdiction’s legal and operational framework. A user-facing status remains honest when any stage is incomplete.

## 6. Boundaries and non-claims

The review build is **not** a live emergency-dispatch system. It does not currently provide background or lock-screen SOS activation, live APNs/FCM recipient dispatch, trusted-contact messaging, police referral, live responder maps, encrypted end-to-end mobile payloads, SMS/voice fallback, or a verified responder network. It does include an opt-in, authenticated device-registration foundation for future approved pilot alerts; provider delivery remains disabled by default. These capabilities are planned only where safety review, platform capability, credentials, legal basis, user consent, and partner governance are in place.

Lock-screen activation must be handled carefully: iOS and Android restrict arbitrary lock-screen and background behaviour, and product claims must follow final platform capabilities and store policy. The current app implements an in-app emergency activation flow only.

## 7. Conceptual success criteria for a pilot

The pilot should evaluate more than downloads. It should measure whether participants understand the app’s boundaries, whether activation is intentional, whether consent flows are comprehensible, whether authorised staff follow the SOP, whether data access is traceable, and whether safeguarding pathways operate as designed. Outcome evaluation must be designed with an ethics, safety, and privacy review; no metric should imply that an app alone prevents violence.

## References

[1] [World Health Organization, *Violence against women*](https://www.who.int/news-room/fact-sheets/detail/violence-against-women)

[2] [UN Women, *Creating safe and empowering public spaces with women and girls*](https://www.unwomen.org/en/what-we-do/ending-violence-against-women/creating-safe-public-spaces)

[3] [Eisenhut, K. et al., *Mobile applications addressing violence against women: a systematic review*, BMJ Global Health, 2020](https://pubmed.ncbi.nlm.nih.gov/32399255/)

[4] [National Institute of Standards and Technology, *Privacy Framework*](https://www.nist.gov/privacy-framework)
