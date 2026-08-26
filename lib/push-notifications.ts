import AsyncStorage from "@react-native-async-storage/async-storage";
import Constants from "expo-constants";
import * as Crypto from "expo-crypto";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

const DEVICE_ID_KEY = "sakhisafe.push.device-id.v1";
export const SAKHISAFE_SAFETY_CHANNEL_ID = "sakhisafe-safety";

export type PushRegistrationResult =
  | { status: "ready"; deviceId: string; expoPushToken: string; platform: "ios" | "android" }
  | { status: "unsupported" | "physical-device-required" | "permission-denied" | "project-id-missing" | "token-unavailable"; reason: string };

function getEasProjectId(): string | undefined {
  const expoExtra = Constants.expoConfig?.extra as { eas?: { projectId?: unknown } } | undefined;
  const projectId = expoExtra?.eas?.projectId ?? Constants.easConfig?.projectId;
  return typeof projectId === "string" && projectId.trim().length > 0 ? projectId : undefined;
}

export async function getOrCreatePushDeviceId(): Promise<string> {
  const existing = await AsyncStorage.getItem(DEVICE_ID_KEY);
  if (existing) return existing;
  const deviceId = Crypto.randomUUID();
  await AsyncStorage.setItem(DEVICE_ID_KEY, deviceId);
  return deviceId;
}

async function configureAndroidSafetyChannel() {
  if (Platform.OS !== "android") return;
  await Notifications.setNotificationChannelAsync(SAKHISAFE_SAFETY_CHANNEL_ID, {
    name: "SakhiSafe safety updates",
    description: "Private updates from an approved SakhiSafe pilot service.",
    importance: Notifications.AndroidImportance.HIGH,
    vibrationPattern: [0, 180, 90, 180],
    lightColor: "#0F766E",
  });
}

/** Prepares a token only after an explicit user opt-in on a physical mobile device. */
export async function preparePushRegistration(): Promise<PushRegistrationResult> {
  if (Platform.OS === "web") {
    return { status: "unsupported", reason: "Push registration is available only in the native iPhone and Android apps." };
  }
  if (!Device.isDevice) {
    return { status: "physical-device-required", reason: "Push registration requires a physical iPhone or Android device." };
  }

  await configureAndroidSafetyChannel();
  const currentPermissions = await Notifications.getPermissionsAsync();
  let status = currentPermissions.status;
  if (status !== "granted") status = (await Notifications.requestPermissionsAsync()).status;
  if (status !== "granted") {
    return { status: "permission-denied", reason: "Notifications remain disabled. You can change this in device settings later." };
  }

  const projectId = getEasProjectId();
  if (!projectId) {
    return { status: "project-id-missing", reason: "The SakhiSafe EAS project ID has not been configured yet." };
  }

  try {
    const expoPushToken = (await Notifications.getExpoPushTokenAsync({ projectId })).data;
    const deviceId = await getOrCreatePushDeviceId();
    return { status: "ready", deviceId, expoPushToken, platform: Platform.OS === "ios" ? "ios" : "android" };
  } catch {
    return { status: "token-unavailable", reason: "A push token could not be obtained. Check the native build, credentials, and network connection." };
  }
}
