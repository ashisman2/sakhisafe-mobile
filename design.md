# SafeHer Connect Mobile Interface Design

## Product direction

SafeHer Connect is a privacy-first, one-handed safety companion for women who may need to request help discreetly. The interface should feel calm, direct, and trustworthy rather than alarming. It should follow mainstream iOS Human Interface Guidelines while remaining natural on Android: large touch targets, clear hierarchy, predictable navigation, strong contrast, safe-area handling, visible feedback, and no unnecessary motion.

The pilot build is a **local-first experience**. It stores user-selected trusted contacts and safety preferences on the device for the prototype, with explicit messaging that real emergency delivery and police coordination require an approved backend and local operating protocol. The app must never claim guaranteed rescue, instant police attendance, continuous monitoring, complete anonymity, or confirmed delivery unless a real service has acknowledged the action.

## Screen list

| Screen | Primary content and functionality |
|---|---|
| **Home / SOS** | Calm greeting, current protection status, one large SOS action, local emergency-number action, trusted-contact readiness, and a concise privacy reminder. The SOS action requires deliberate press-and-hold to reduce accidental activation. |
| **SOS active** | High-contrast active-session state, elapsed time, sending/acknowledgement status, stop-sharing action, emergency-call action, and a simple “I am safe” closure path. Show only the minimum necessary information. |
| **Trusted contacts** | List of locally stored contacts with name, relationship, preferred contact method, and enabled/disabled status. Add, edit, remove, and test-readiness actions. No public profile or open volunteer directory. |
| **Add trusted contact** | Short form for display name, relationship, phone/email placeholder, and sharing preference. Explain that contacts are chosen by the user and should be people who will not increase risk. |
| **Safety settings** | Emergency-number configuration, neutral notification preference, location-sharing duration, contact-sharing defaults, discreet exit, and privacy explanation. Settings should be understandable without technical terminology. |
| **Help and safety guidance** | What the service can and cannot do, when to use the local emergency number, how the pilot handles location, and how to report misuse or a safeguarding concern. |
| **About / pilot status** | Pilot boundary, participating-service placeholder, operating-window placeholder, privacy commitment, and version/readiness status. Avoid fabricated agency names, coverage, or response-time promises. |

## Primary navigation

Use a simple iOS-style tab bar with **Home**, **Trusted Contacts**, and **Settings**. Keep the SOS action visually dominant on Home, not as a persistent tab item that competes with the primary screen. Present SOS active as a focused full-screen state that preserves access to the local emergency number.

## Key user flows

### First-use setup

1. User opens SafeHer Connect and sees a concise explanation of the privacy model and service limitations.
2. User chooses an optional display name for the device-local experience and sets a local emergency number.
3. User adds at least one trusted contact or chooses “Set up later.”
4. User selects a default location-sharing duration and notification style.
5. User completes a safe test mode that explains exactly what a real SOS would do in the approved pilot.

### Activate SOS

1. User opens Home and presses and holds the SOS control for a deliberate confirmation interval.
2. The app provides haptic and visual confirmation and moves to SOS active.
3. The app records a local incident state and requests location only after the user’s configured consent path.
4. The app shows “Preparing request,” then “Request not confirmed” in the local prototype unless a real backend acknowledgement exists.
5. The user can call the local emergency number, stop location sharing, or close the session when safe.

### Manage trusted contacts

1. User opens Trusted Contacts and taps Add.
2. User enters a display name, relationship, and contact route.
3. The app explains what will be shared, for how long, and that the contact should be safe to involve.
4. User saves the contact locally and sees it in the readiness list.
5. User can disable or remove the contact without exposing historical incident content.

### Configure privacy

1. User opens Settings.
2. User chooses a neutral notification style, location duration, and default sharing policy.
3. The app explains that expiry limits new access but cannot erase information already viewed or copied by an authorised recipient.
4. User can use a discreet exit action that returns to a neutral screen and clears local transient SOS display state where safe.

### Close an active SOS

1. User taps I am safe.
2. The app asks for deliberate confirmation.
3. Location updates stop locally and the incident becomes closed in the local prototype.
4. The app distinguishes “closed locally” from any official emergency or police record that may have already been created.

## Interaction and accessibility standards

All primary controls should use a minimum 44-point touch target. The SOS button should not rely on colour alone: pair red or coral with the label “Hold for SOS” and a clear activation state. Use Dynamic Type-friendly text sizing, VoiceOver/TalkBack labels, accessible roles, sufficient contrast, and concise error messages. Haptic feedback should confirm intentional actions but never be the only confirmation.

Avoid decorative animations during an emergency. Use subtle press feedback and clear static state changes. Never hide the local emergency number behind a settings screen. Do not use alarming sounds by default because a discreet action may be safer for some users.

## Brand colours

| Token | Hex | Use |
|---|---|---|
| **Midnight ink** | `#17212B` | Primary text and high-contrast headings |
| **Safe teal** | `#167D82` | Trust, navigation, active non-emergency actions |
| **Warm coral** | `#D95D56` | SOS action and urgent emphasis; never the sole status indicator |
| **Soft sand** | `#FFF8F2` | Warm, calming app background |
| **Surface white** | `#FFFFFF` | Content surfaces and form fields |
| **Muted slate** | `#64727D` | Secondary copy and explanations |
| **Success green** | `#2E8B67` | Confirmed local completion or safe closure |
| **Warning amber** | `#B7791F` | Unconfirmed, stale, or attention-needed states |

The visual language should be warm and civic rather than emergency-room red. Use midnight ink for legibility, teal for calm confidence, coral sparingly for the SOS action, and sand to make the experience feel approachable.

## Safety boundaries in the UI

The prototype should visibly distinguish local readiness from real operational coverage. Use labels such as “Ready on this device,” “Request not confirmed,” and “Emergency number available.” Do not show a fake nearby-volunteer count, fake police-station distance, invented delivery time, fabricated map location, or simulated responder acceptance as if it were real.

The first implementation should prioritise working flows, honest feedback, and accessible content. Backend delivery, encrypted recipient envelopes, police referral, and background location should be integrated only after the local experience and the city’s operating protocol are approved.
