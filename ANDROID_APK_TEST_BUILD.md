# SakhiSafe Android test APK

This project is configured for an **Android APK test build only**. It is not a Google Play Store submission and must not be uploaded as a Play Store AAB.

## Build profile

`eas.json` contains a `preview` profile with:

- Internal distribution
- Android `apk` output
- No Play Store publication step

The APK is intended for controlled testing on physical Android devices. It is not a production emergency-service release.

## Owner-controlled build step

Native Android release artifacts require the project owner’s Expo/EAS account and signing configuration. From the Expo/EAS dashboard, choose the SakhiSafe project, select **Build → Android**, choose the `preview` profile, and request an **APK** build. Do not choose a Play Store/AAB submission workflow.

If the project has not yet been linked to the owner’s EAS account, create or link a separate EAS project and set its ID through the protected `EXPO_PUBLIC_EAS_PROJECT_ID` environment value. Do not commit the ID together with credentials, and never commit an EAS token, keystore, JSON credential, `.p8`, `.jks`, or `.pem` file.

The equivalent command for the owner’s own authenticated workstation is:

```bash
eas build --platform android --profile preview
```

## GitHub Actions automation

The repository includes `.github/workflows/android-apk.yml`. It runs on every branch push, tag push, or manual workflow dispatch. It builds the `preview` profile, uploads the APK as a 30-day workflow artifact, and—when the trigger is a tag—creates a GitHub **pre-release** with the APK attached. It never runs a Google Play submission command.

Before enabling the workflow, configure these repository settings:

- **Actions secret:** `EXPO_TOKEN`, created from the owner’s Expo/EAS account.
- **Actions variable:** `EXPO_PUBLIC_EAS_PROJECT_ID`, containing the owner’s EAS project ID.
- EAS Android credentials or a managed EAS Android keystore for the project.

The workflow deliberately contains no tokens, keystores, signing files, or provider credentials. Do not put those values in YAML, source code, or GitHub variables.

The current Sandbox does not run native release builds; the Dashboard or the owner’s authenticated build workstation must perform this step.

## Put the APK on GitHub

After EAS reports a successful build:

1. Download the generated `.apk`.
2. Install it on a test Android device using the device’s package installer or `adb install`.
3. Test SOS hold timing, location permission denial/grant, emergency dial action, local persistence, notification opt-in, and offline/network-loss behavior.
4. Create a GitHub Release in [`ashisman2/sakhisafe-mobile`](https://github.com/ashisman2/sakhisafe-mobile), for example `android-test-v1.0.0`.
5. Upload the APK as a release asset and label it `SakhiSafe-android-test.apk`.
6. Keep the release marked as a pre-release/test build. Do not publish it to Google Play.

## Testing limitations

The current app is a pilot review build. The APK does not guarantee rescue, police attendance, volunteer response, continuous monitoring, or confirmed delivery. Live recipient dispatch remains disabled until the approved provider credentials, security review, safeguarding process, operating protocol, and physical-device validation are complete.
