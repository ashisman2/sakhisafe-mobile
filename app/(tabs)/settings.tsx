import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { useAuth } from "@/hooks/use-auth";
import { useColors } from "@/hooks/use-colors";
import { preparePushRegistration } from "@/lib/push-notifications";
import { trpc } from "@/lib/trpc";

const STORAGE_KEY = "sakhisafe.local.settings.v1";

type Settings = { emergencyNumber?: string; locationDuration?: string; neutralNotifications?: boolean };

export default function SettingsScreen() {
  const colors = useColors();
  const { isAuthenticated } = useAuth();
  const registerDevice = trpc.devices.register.useMutation();
  const [settings, setSettings] = useState<Settings>({ emergencyNumber: "112", locationDuration: "15 minutes", neutralNotifications: true });
  const [pushStatus, setPushStatus] = useState("Not enabled");

  useEffect(() => { AsyncStorage.getItem(STORAGE_KEY).then((raw) => { if (!raw) return; try { setSettings({ emergencyNumber: "112", locationDuration: "15 minutes", neutralNotifications: true, ...JSON.parse(raw) }); } catch {} }); }, []);

  const save = async (patch: Settings) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    const current = raw ? JSON.parse(raw) : {};
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ ...current, ...next }));
  };

  const enablePilotPush = async () => {
    if (!isAuthenticated) {
      Alert.alert("Pilot account required", "Secure pilot alerts can only be enabled after signing in with an approved SakhiSafe account. This review build will not register a device anonymously.");
      return;
    }
    setPushStatus("Preparing this device…");
    const result = await preparePushRegistration();
    if (result.status !== "ready") {
      setPushStatus("Not enabled");
      Alert.alert("Push alerts not enabled", result.reason);
      return;
    }
    try {
      const registration = await registerDevice.mutateAsync(result);
      setPushStatus(registration.liveDeliveryEnabled ? "Registered for pilot alerts" : "Registered; delivery activation pending");
      Alert.alert("Device registered", registration.liveDeliveryEnabled ? "This device is registered for approved pilot alerts. Provider acceptance is not a recipient acknowledgement." : "This device is registered securely, but live alerts remain disabled until APNs, FCM, and pilot activation are complete.");
    } catch {
      setPushStatus("Not enabled");
      Alert.alert("Registration unavailable", "Secure push registration could not be completed. The app will not claim that alerts are live.");
    }
  };

  return (
    <ScreenContainer className="px-5 pt-3" edges={["top", "left", "right", "bottom"]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={[styles.eyebrow, { color: colors.primary }]}>CONTROL CENTRE</Text>
      <Text style={[styles.title, { color: colors.foreground }]}>Privacy & settings</Text>
      <Text style={[styles.subtitle, { color: colors.muted }]}>Keep your choices understandable and reversible. This review build stores these preferences locally.</Text>
      <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Emergency number</Text>
        <Text style={[styles.sectionBody, { color: colors.muted }]}>Use the number approved for your location. This does not automatically notify the police.</Text>
        <TextInput value={settings.emergencyNumber} onChangeText={(value) => save({ emergencyNumber: value })} keyboardType="phone-pad" style={[styles.input, { color: colors.foreground, borderColor: colors.border }]} />
      </View>
      <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Location-sharing window</Text>
        <Text style={[styles.sectionBody, { color: colors.muted }]}>If a real pilot backend is connected, location should stop after this window unless you choose otherwise.</Text>
        <View style={styles.choiceRow}>{["5 minutes", "15 minutes", "30 minutes"].map((choice) => <Pressable key={choice} onPress={() => save({ locationDuration: choice })} style={[styles.choice, { borderColor: settings.locationDuration === choice ? colors.primary : colors.border, backgroundColor: settings.locationDuration === choice ? "#E4F1F0" : colors.surface }]}><Text style={[styles.choiceText, { color: settings.locationDuration === choice ? colors.primary : colors.foreground }]}>{choice}</Text></Pressable>)}</View>
      </View>
      <View style={[styles.settingRow, { borderBottomColor: colors.border }]}><View style={styles.rowCopy}><Text style={[styles.sectionTitle, { color: colors.foreground }]}>Neutral notifications</Text><Text style={[styles.sectionBody, { color: colors.muted }]}>Avoid revealing safety information on the lock screen.</Text></View><Switch value={settings.neutralNotifications} onValueChange={(value) => save({ neutralNotifications: value })} trackColor={{ false: colors.border, true: colors.primary }} /></View>
      <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border, marginTop: 14 }]}>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Pilot push alerts</Text>
        <Text style={[styles.sectionBody, { color: colors.muted }]}>Opt in only on a physical device after signing in to an approved pilot account. Alerts use neutral lock-screen content and do not confirm an emergency response.</Text>
        <Text style={[styles.pushStatus, { color: colors.muted }]}>{pushStatus}</Text>
        <Pressable accessibilityRole="button" accessibilityLabel="Enable SakhiSafe pilot push alerts" disabled={registerDevice.isPending} onPress={enablePilotPush} style={({ pressed }) => [styles.pushButton, { backgroundColor: colors.primary }, (pressed || registerDevice.isPending) && styles.pressed]}><Text style={styles.pushButtonText}>{registerDevice.isPending ? "Registering…" : "Enable pilot alerts"}</Text></Pressable>
      </View>
      <Pressable onPress={() => Alert.alert("About this build", "SakhiSafe is a pilot-ready review build. It does not yet confirm delivery to volunteers, police, or emergency services.")} style={({ pressed }) => [styles.about, { borderColor: colors.border }, pressed && styles.pressed]}><Text style={[styles.aboutText, { color: colors.primary }]}>About SakhiSafe</Text></Pressable>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 24 },
  eyebrow: { fontSize: 12, fontWeight: "900", letterSpacing: 1.7, paddingTop: 8 },
  title: { fontSize: 31, lineHeight: 38, fontWeight: "900", marginTop: 7 },
  subtitle: { fontSize: 14, lineHeight: 20, marginTop: 10, marginBottom: 20 },
  section: { borderWidth: 1, borderRadius: 16, padding: 15, marginBottom: 13 },
  sectionTitle: { fontSize: 15, fontWeight: "800" },
  sectionBody: { fontSize: 13, lineHeight: 19, marginTop: 5 },
  input: { minHeight: 50, borderWidth: 1, borderRadius: 11, paddingHorizontal: 13, fontSize: 15, marginTop: 12 },
  choiceRow: { flexDirection: "row", gap: 7, marginTop: 13 },
  choice: { flex: 1, borderWidth: 1, borderRadius: 10, paddingVertical: 11, alignItems: "center" },
  choiceText: { fontSize: 12, fontWeight: "800" },
  settingRow: { flexDirection: "row", alignItems: "center", paddingVertical: 15, borderBottomWidth: 1, gap: 12 },
  rowCopy: { flex: 1 },
  about: { minHeight: 50, borderWidth: 1, borderRadius: 11, alignItems: "center", justifyContent: "center", marginTop: 18 },
  aboutText: { fontSize: 14, fontWeight: "800" },
  pushStatus: { fontSize: 12, fontWeight: "700", marginTop: 12 },
  pushButton: { minHeight: 48, borderRadius: 11, alignItems: "center", justifyContent: "center", marginTop: 12 },
  pushButtonText: { color: "#FFFFFF", fontSize: 14, fontWeight: "900" },
  pressed: { opacity: 0.75, transform: [{ scale: 0.98 }] },
});
