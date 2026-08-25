import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import * as Location from "expo-location";
import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Linking,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";

const STORAGE_KEY = "safeher.local.settings.v1";
const DEFAULT_EMERGENCY_NUMBER = "112";

type Contact = { id: string; name: string; relationship: string; route: string };
type Settings = {
  emergencyNumber: string;
  locationDuration: string;
  neutralNotifications: boolean;
  contacts: Contact[];
};

const DEFAULT_SETTINGS: Settings = {
  emergencyNumber: DEFAULT_EMERGENCY_NUMBER,
  locationDuration: "15 minutes",
  neutralNotifications: true,
  contacts: [],
};

export default function HomeScreen() {
  const colors = useColors();
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);
  const [sosActive, setSosActive] = useState(false);
  const [sosStatus, setSosStatus] = useState("Ready on this device");
  const [elapsed, setElapsed] = useState(0);
  const [contactModal, setContactModal] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactRelationship, setContactRelationship] = useState("");
  const [contactRoute, setContactRoute] = useState("");
  const [settingsModal, setSettingsModal] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
      if (raw) {
        try {
          setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(raw) });
        } catch {
          setSettings(DEFAULT_SETTINGS);
        }
      }
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings, loaded]);

  useEffect(() => {
    if (!sosActive) return;
    const timer = setInterval(() => setElapsed((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, [sosActive]);

  const statusTone = useMemo(() => {
    if (sosActive) return colors.error;
    return colors.success;
  }, [colors.error, colors.success, sosActive]);

  const updateSettings = (patch: Partial<Settings>) =>
    setSettings((current) => ({ ...current, ...patch }));

  const activateSos = async () => {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    setSosActive(true);
    setElapsed(0);
    setSosStatus("Preparing request");

    if (Platform.OS !== "web") {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.status === "granted") {
        try {
          await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        } catch {
          setSosStatus("Request prepared; location unavailable");
          return;
        }
      } else {
        setSosStatus("Request prepared; location not shared");
        return;
      }
    }

    setSosStatus("Request not confirmed — use the emergency number if danger is immediate");
  };

  const closeSos = () => {
    Alert.alert("Close safety session?", "Location sharing will stop on this device.", [
      { text: "Keep active", style: "cancel" },
      {
        text: "I am safe",
        style: "destructive",
        onPress: () => {
          setSosActive(false);
          setSosStatus("Closed locally — no delivery confirmation");
          setElapsed(0);
        },
      },
    ]);
  };

  const callEmergency = async () => {
    const number = settings.emergencyNumber.replace(/[^0-9+]/g, "");
    if (!number) return;
    await Linking.openURL(`tel:${number}`);
  };

  const saveContact = () => {
    if (!contactName.trim() || !contactRoute.trim()) {
      Alert.alert("Add the essentials", "Enter a name and phone or email route.");
      return;
    }
    const contact: Contact = {
      id: `${Date.now()}`,
      name: contactName.trim(),
      relationship: contactRelationship.trim() || "Trusted contact",
      route: contactRoute.trim(),
    };
    updateSettings({ contacts: [...settings.contacts, contact] });
    setContactName("");
    setContactRelationship("");
    setContactRoute("");
    setContactModal(false);
  };

  const formatElapsed = `${String(Math.floor(elapsed / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`;

  return (
    <ScreenContainer className="px-5 pt-3" edges={["top", "left", "right", "bottom"]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <View>
            <Text style={[styles.eyebrow, { color: colors.primary }]}>SAFEHER CONNECT</Text>
            <Text style={[styles.title, { color: colors.foreground }]}>Your safety, on your terms.</Text>
          </View>
          <View style={[styles.statusDot, { backgroundColor: statusTone }]} />
        </View>

        <View style={[styles.statusBanner, { backgroundColor: sosActive ? "#FFF0EE" : "#EAF6F1" }]}>
          <View style={[styles.statusPill, { backgroundColor: statusTone }]} />
          <View style={styles.statusCopy}>
            <Text style={[styles.statusTitle, { color: colors.foreground }]}>{sosActive ? "Safety session active" : "Ready on this device"}</Text>
            <Text style={[styles.statusSubtitle, { color: colors.muted }]}>{sosActive ? `${formatElapsed} · ${sosStatus}` : "Private, deliberate, and designed for calm action."}</Text>
          </View>
        </View>

        {!sosActive ? (
          <View style={styles.sosSection}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Hold for SOS"
              accessibilityHint="Press and hold to start a safety session"
              onLongPress={activateSos}
              delayLongPress={700}
              style={({ pressed }) => [styles.sosButton, { backgroundColor: colors.error }, pressed && styles.pressed]}
            >
              <Text style={styles.sosLabel}>SOS</Text>
              <Text style={styles.sosHint}>Hold to request help</Text>
            </Pressable>
            <Text style={[styles.helperText, { color: colors.muted }]}>A deliberate hold prevents accidental activation.</Text>
          </View>
        ) : (
          <View style={[styles.activePanel, { backgroundColor: colors.surface, borderColor: colors.error }]}>
            <Text style={[styles.activeLabel, { color: colors.error }]}>ACTIVE SAFETY SESSION</Text>
            <Text style={[styles.activeTitle, { color: colors.foreground }]}>Stay with this screen only if it is safe.</Text>
            <Text style={[styles.activeBody, { color: colors.muted }]}>{sosStatus}</Text>
            <View style={styles.activeActions}>
              <Pressable onPress={callEmergency} style={({ pressed }) => [styles.primaryAction, { backgroundColor: colors.error }, pressed && styles.pressed]}>
                <Text style={styles.primaryActionText}>Call {settings.emergencyNumber}</Text>
              </Pressable>
              <Pressable onPress={closeSos} style={({ pressed }) => [styles.secondaryAction, { borderColor: colors.border }, pressed && styles.pressed]}>
                <Text style={[styles.secondaryActionText, { color: colors.foreground }]}>I am safe</Text>
              </Pressable>
            </View>
          </View>
        )}

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Your safety circle</Text>
          <Text style={[styles.sectionMeta, { color: colors.muted }]}>{settings.contacts.length} saved</Text>
        </View>
        <View style={[styles.contactPanel, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {settings.contacts.length === 0 ? (
            <Text style={[styles.emptyText, { color: colors.muted }]}>Add someone you trust. Contacts are stored on this device in this pilot build.</Text>
          ) : (
            settings.contacts.slice(0, 3).map((contact) => (
              <View style={styles.contactRow} key={contact.id}>
                <View style={[styles.avatar, { backgroundColor: "#E4F1F0" }]}><Text style={[styles.avatarText, { color: colors.primary }]}>{contact.name.charAt(0).toUpperCase()}</Text></View>
                <View style={styles.contactInfo}><Text style={[styles.contactName, { color: colors.foreground }]}>{contact.name}</Text><Text style={[styles.contactMeta, { color: colors.muted }]}>{contact.relationship} · {contact.route}</Text></View>
              </View>
            ))
          )}
          <Pressable onPress={() => setContactModal(true)} style={({ pressed }) => [styles.addContactButton, { borderTopColor: colors.border }, pressed && styles.pressed]}>
            <Text style={[styles.addContactText, { color: colors.primary }]}>+ Add trusted contact</Text>
          </Pressable>
        </View>

        <View style={styles.quickGrid}>
          <Pressable onPress={callEmergency} style={({ pressed }) => [styles.quickAction, { backgroundColor: colors.surface, borderColor: colors.border }, pressed && styles.pressed]}>
            <Text style={[styles.quickKicker, { color: colors.error }]}>IMMEDIATE DANGER</Text>
            <Text style={[styles.quickTitle, { color: colors.foreground }]}>Call {settings.emergencyNumber}</Text>
            <Text style={[styles.quickBody, { color: colors.muted }]}>Use your local emergency service for urgent danger.</Text>
          </Pressable>
          <Pressable onPress={() => setSettingsModal(true)} style={({ pressed }) => [styles.quickAction, { backgroundColor: colors.surface, borderColor: colors.border }, pressed && styles.pressed]}>
            <Text style={[styles.quickKicker, { color: colors.primary }]}>PRIVACY</Text>
            <Text style={[styles.quickTitle, { color: colors.foreground }]}>Review settings</Text>
            <Text style={[styles.quickBody, { color: colors.muted }]}>Location sharing: {settings.locationDuration}.</Text>
          </Pressable>
        </View>

        <View style={[styles.notice, { backgroundColor: "#F3EEE9" }]}>
          <Text style={[styles.noticeTitle, { color: colors.foreground }]}>Know what is confirmed</Text>
          <Text style={[styles.noticeBody, { color: colors.muted }]}>This review build records a local safety session. It does not yet confirm delivery to a volunteer, police department, or emergency service.</Text>
        </View>
      </ScrollView>

      <Modal visible={contactModal} animationType="slide" transparent onRequestClose={() => setContactModal(false)}>
        <View style={styles.modalBackdrop}><View style={[styles.modalCard, { backgroundColor: colors.background }]}>
          <Text style={[styles.modalTitle, { color: colors.foreground }]}>Add trusted contact</Text>
          <Text style={[styles.modalBody, { color: colors.muted }]}>Choose someone safe to involve. They should understand that an SOS may share a time-limited request.</Text>
          <TextInput placeholder="Name" placeholderTextColor={colors.muted} value={contactName} onChangeText={setContactName} style={[styles.input, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.surface }]} />
          <TextInput placeholder="Relationship" placeholderTextColor={colors.muted} value={contactRelationship} onChangeText={setContactRelationship} style={[styles.input, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.surface }]} />
          <TextInput placeholder="Phone or email" placeholderTextColor={colors.muted} value={contactRoute} onChangeText={setContactRoute} keyboardType="email-address" style={[styles.input, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.surface }]} />
          <View style={styles.modalActions}><Pressable onPress={() => setContactModal(false)} style={styles.modalCancel}><Text style={[styles.modalCancelText, { color: colors.muted }]}>Cancel</Text></Pressable><Pressable onPress={saveContact} style={[styles.modalSave, { backgroundColor: colors.primary }]}><Text style={styles.modalSaveText}>Save contact</Text></Pressable></View>
        </View></View>
      </Modal>

      <Modal visible={settingsModal} animationType="slide" transparent onRequestClose={() => setSettingsModal(false)}>
        <View style={styles.modalBackdrop}><View style={[styles.modalCard, { backgroundColor: colors.background }]}>
          <Text style={[styles.modalTitle, { color: colors.foreground }]}>Safety settings</Text>
          <Text style={[styles.modalBody, { color: colors.muted }]}>These settings are saved locally in this pilot build. Do not use them as proof that an alert has been delivered.</Text>
          <Text style={[styles.fieldLabel, { color: colors.foreground }]}>Local emergency number</Text>
          <TextInput value={settings.emergencyNumber} onChangeText={(value) => updateSettings({ emergencyNumber: value })} keyboardType="phone-pad" style={[styles.input, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.surface }]} />
          <Text style={[styles.fieldLabel, { color: colors.foreground }]}>Location-sharing window</Text>
          <View style={styles.choiceRow}>{["5 minutes", "15 minutes", "30 minutes"].map((choice) => <Pressable key={choice} onPress={() => updateSettings({ locationDuration: choice })} style={[styles.choice, { borderColor: settings.locationDuration === choice ? colors.primary : colors.border, backgroundColor: settings.locationDuration === choice ? "#E4F1F0" : colors.surface }]}><Text style={[styles.choiceText, { color: settings.locationDuration === choice ? colors.primary : colors.foreground }]}>{choice}</Text></Pressable>)}</View>
          <Text style={[styles.privacyNote, { color: colors.muted }]}>Expiry limits new access; it cannot erase information already viewed or copied by an authorised recipient.</Text>
          <Pressable onPress={() => setSettingsModal(false)} style={[styles.modalSave, { backgroundColor: colors.primary }]}><Text style={styles.modalSaveText}>Done</Text></Pressable>
        </View></View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 28, gap: 18 },
  topRow: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", paddingTop: 8 },
  eyebrow: { fontSize: 12, fontWeight: "800", letterSpacing: 1.8 },
  title: { fontSize: 30, lineHeight: 36, fontWeight: "800", letterSpacing: -0.8, marginTop: 7, maxWidth: 290 },
  statusDot: { width: 11, height: 11, borderRadius: 6, marginTop: 6 },
  statusBanner: { flexDirection: "row", alignItems: "center", borderRadius: 14, padding: 14 },
  statusPill: { width: 8, height: 8, borderRadius: 4, marginRight: 10 },
  statusCopy: { flex: 1 },
  statusTitle: { fontSize: 14, fontWeight: "800" },
  statusSubtitle: { fontSize: 12, lineHeight: 17, marginTop: 2 },
  sosSection: { alignItems: "center", paddingTop: 10, paddingBottom: 5 },
  sosButton: { width: 212, height: 212, borderRadius: 106, alignItems: "center", justifyContent: "center", shadowColor: "#9F3E39", shadowOpacity: 0.18, shadowRadius: 18, shadowOffset: { width: 0, height: 9 }, elevation: 4 },
  sosLabel: { color: "#FFFFFF", fontSize: 54, fontWeight: "900", letterSpacing: 2 },
  sosHint: { color: "#FFFFFF", fontSize: 13, fontWeight: "700", marginTop: 3 },
  helperText: { fontSize: 12, textAlign: "center", marginTop: 12 },
  activePanel: { borderWidth: 1.5, borderRadius: 18, padding: 18, gap: 10 },
  activeLabel: { fontSize: 12, fontWeight: "900", letterSpacing: 1.2 },
  activeTitle: { fontSize: 23, lineHeight: 28, fontWeight: "800" },
  activeBody: { fontSize: 14, lineHeight: 20 },
  activeActions: { gap: 10, marginTop: 6 },
  primaryAction: { minHeight: 50, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  primaryActionText: { color: "#FFFFFF", fontSize: 15, fontWeight: "800" },
  secondaryAction: { minHeight: 50, borderRadius: 12, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  secondaryActionText: { fontSize: 15, fontWeight: "800" },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", marginTop: 5 },
  sectionTitle: { fontSize: 18, fontWeight: "800" },
  sectionMeta: { fontSize: 12, fontWeight: "700" },
  contactPanel: { borderWidth: 1, borderRadius: 15, overflow: "hidden" },
  emptyText: { fontSize: 13, lineHeight: 19, padding: 15 },
  contactRow: { flexDirection: "row", alignItems: "center", padding: 13, gap: 11 },
  avatar: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  avatarText: { fontSize: 15, fontWeight: "900" },
  contactInfo: { flex: 1 },
  contactName: { fontSize: 14, fontWeight: "800" },
  contactMeta: { fontSize: 12, marginTop: 2 },
  addContactButton: { borderTopWidth: 1, minHeight: 48, justifyContent: "center", paddingHorizontal: 15 },
  addContactText: { fontSize: 14, fontWeight: "800" },
  quickGrid: { flexDirection: "row", gap: 10 },
  quickAction: { flex: 1, borderWidth: 1, borderRadius: 15, padding: 13, minHeight: 135 },
  quickKicker: { fontSize: 10, fontWeight: "900", letterSpacing: 0.8 },
  quickTitle: { fontSize: 16, fontWeight: "800", marginTop: 12 },
  quickBody: { fontSize: 12, lineHeight: 17, marginTop: 5 },
  notice: { padding: 15, borderRadius: 15, marginTop: 2 },
  noticeTitle: { fontSize: 14, fontWeight: "800" },
  noticeBody: { fontSize: 12, lineHeight: 18, marginTop: 4 },
  pressed: { opacity: 0.75, transform: [{ scale: 0.98 }] },
  modalBackdrop: { flex: 1, backgroundColor: "rgba(23,33,43,0.42)", justifyContent: "flex-end" },
  modalCard: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 22, gap: 12 },
  modalTitle: { fontSize: 24, lineHeight: 29, fontWeight: "800" },
  modalBody: { fontSize: 13, lineHeight: 19, marginBottom: 2 },
  fieldLabel: { fontSize: 13, fontWeight: "800", marginTop: 3 },
  input: { minHeight: 50, borderWidth: 1, borderRadius: 11, paddingHorizontal: 13, fontSize: 15 },
  modalActions: { flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: 18, marginTop: 5 },
  modalCancel: { paddingVertical: 13, paddingHorizontal: 6 },
  modalCancelText: { fontSize: 15, fontWeight: "700" },
  modalSave: { minHeight: 48, borderRadius: 11, alignItems: "center", justifyContent: "center", paddingHorizontal: 18 },
  modalSaveText: { color: "#FFFFFF", fontSize: 15, fontWeight: "800" },
  choiceRow: { flexDirection: "row", gap: 7 },
  choice: { flex: 1, borderWidth: 1, borderRadius: 10, paddingVertical: 11, alignItems: "center" },
  choiceText: { fontSize: 12, fontWeight: "800" },
  privacyNote: { fontSize: 12, lineHeight: 18, marginTop: 5, marginBottom: 4 },
});
