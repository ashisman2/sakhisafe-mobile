# SakhiSafe Push Notification Configuration

## Delivery pattern

SakhiSafe uses the **Expo Push Service** as a single application-server gateway. A user opt-in registers an Expo push token on a physical iPhone or Android device; the SakhiSafe server encrypts that token before database storage; and the server sends a deliberately minimal notification envelope to Expo only when live delivery is explicitly enabled. Expo routes the message through **APNs** for iOS and **FCM** for Android. This creates one compatible path for iPhone-to-Android and Android-to-iPhone delivery without embedding provider keys in the application source.

> A provider acceptance is only a queued delivery attempt. It is **not** confirmation that a recipient has read the alert, travelled to the person, or that an emergency service has accepted a referral.

## What has been integrated

| Layer | SakhiSafe implementation | Safety boundary |
|---|---|---|
| iPhone and Android apps | `expo-notifications` native plugin, Android safety channel, explicit permission request, physical-device check, and safe notification-tap routing. | The app does not request a token on web or simulator/emulator builds. |
| User interface | A signed-in pilot user may explicitly choose **Enable pilot alerts** in Settings. | The interface preserves the existing honest limitation message and never states that police or volunteers were notified. |
| Token handling | The app obtains an Expo push token only after permission and an EAS project identifier are available. | Tokens are not logged or displayed in the UI. |
| Server storage | Tokens are AES-256-GCM encrypted at rest using a server-only configuration value. | This protects provider tokens at rest; it is not end-to-end encryption of a safety incident. |
| Server dispatch | The backend emits a neutral title/body and opaque alert/incident references only. | Live sends are disabled unless both the encryption key and a deliberate activation flag are present. |
| Audit trail | Registration and attempted provider dispatch states create minimum-data audit events. | Provider acceptance remains `queued`; failure is not treated as delivery. |

## Owner-controlled activation steps

| Step | Owner action | Result |
|---|---|---|
| 1 | Create or select the SakhiSafe EAS project for bundle/package ID `com.app.sakhisafe`. Add its non-secret project identifier as `EXPO_PUBLIC_EAS_PROJECT_ID` during the build configuration. | Physical development/release builds can request an Expo push token. |
| 2 | In Apple Developer, enable Push Notifications for the bundle ID and create an APNs authentication key. Add it through the EAS credentials workflow. | Expo can route iOS pushes through APNs. |
| 3 | In Firebase/Google Cloud, register Android package `com.app.sakhisafe`, enable FCM V1, and add the service-account credential through the EAS credentials workflow. | Expo can route Android pushes through FCM. |
| 4 | Add a unique server-only value for `SAKHISAFE_PUSH_TOKEN_ENCRYPTION_KEY` with at least 32 characters. Do not place it in source control or the archive. | Device-token registration becomes available. |
| 5 | After a written pilot approval and two-device test, set `SAKHISAFE_PUSH_DELIVERY_ENABLED=true` in the protected production environment. | The server may submit the neutral test payload to Expo. |
| 6 | Test one signed-in physical iPhone and one signed-in physical Android device in both directions, then review provider receipts and audit records. | The pilot may consider controlled delivery activation. |

## Verification sequence

1. Build native development builds; remote pushes are not available in Android Expo Go from SDK 53 onward, and physical devices are required for remote notification testing. [1]
2. On each device, sign in to an approved pilot account and choose **Enable pilot alerts**. Deny permission once to confirm the interface gives a reversible, truthful result.
3. Confirm only a neutral lock-screen message is visible. The full safety record must remain behind the authenticated app session.
4. Run the guarded self-test procedure against an active owned incident. Confirm an accepted provider ticket is recorded as queued, not delivered or acknowledged.
5. Disable the server flag and repeat; the backend must not make a network delivery request. This condition is covered by deterministic unit testing.

## References

[1] [Expo, *Notifications*](https://docs.expo.dev/versions/latest/sdk/notifications/)

[2] [Expo, *Expo push notifications setup*](https://docs.expo.dev/push-notifications/push-notifications-setup/)

[3] [Firebase, *Firebase Cloud Messaging*](https://firebase.google.com/docs/cloud-messaging)

[4] [Apple Developer Documentation, *Establishing a token-based connection to APNs*](https://developer.apple.com/documentation/usernotifications/establishing-a-token-based-connection-to-apns)
