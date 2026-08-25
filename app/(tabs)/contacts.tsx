import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";

type Contact = { id: string; name: string; relationship: string; route: string };
type Settings = { contacts: Contact[] };
const STORAGE_KEY = "sakhisafe.local.settings.v1";

export default function ContactsScreen() {
  const colors = useColors();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [name, setName] = useState("");
  const [route, setRoute] = useState("");

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
      if (!raw) return;
      try { setContacts((JSON.parse(raw) as Settings).contacts ?? []); } catch { setContacts([]); }
    });
  }, []);

  const save = async (next: Contact[]) => {
    setContacts(next);
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    const current = raw ? JSON.parse(raw) : {};
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ ...current, contacts: next }));
  };

  const add = async () => {
    if (!name.trim() || !route.trim()) {
      Alert.alert("Add the essentials", "Enter a name and phone or email route.");
      return;
    }
    await save([...contacts, { id: `${Date.now()}`, name: name.trim(), relationship: "Trusted contact", route: route.trim() }]);
    setName(""); setRoute("");
  };

  return (
    <ScreenContainer className="px-5 pt-3" edges={["top", "left", "right", "bottom"]}>
      <Text style={[styles.eyebrow, { color: colors.primary }]}>SAFETY CIRCLE</Text>
      <Text style={[styles.title, { color: colors.foreground }]}>Trusted contacts</Text>
      <Text style={[styles.subtitle, { color: colors.muted }]}>Choose people who are safe to involve. In this pilot build, contacts stay on this device.</Text>
      <View style={[styles.form, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <TextInput value={name} onChangeText={setName} placeholder="Name" placeholderTextColor={colors.muted} style={[styles.input, { color: colors.foreground, borderColor: colors.border }]} />
        <TextInput value={route} onChangeText={setRoute} placeholder="Phone or email" placeholderTextColor={colors.muted} style={[styles.input, { color: colors.foreground, borderColor: colors.border }]} />
        <Pressable onPress={add} style={({ pressed }) => [styles.button, { backgroundColor: colors.primary }, pressed && styles.pressed]}><Text style={styles.buttonText}>Add contact</Text></Pressable>
      </View>
      <View style={styles.list}>
        {contacts.length === 0 ? <Text style={[styles.empty, { color: colors.muted }]}>No contacts yet. Add one person who understands how they can support you.</Text> : contacts.map((contact) => <View key={contact.id} style={[styles.row, { borderBottomColor: colors.border }]}><View style={[styles.avatar, { backgroundColor: "#E4F1F0" }]}><Text style={[styles.avatarText, { color: colors.primary }]}>{contact.name.charAt(0).toUpperCase()}</Text></View><View style={styles.info}><Text style={[styles.name, { color: colors.foreground }]}>{contact.name}</Text><Text style={[styles.meta, { color: colors.muted }]}>{contact.route}</Text></View><Pressable onPress={() => save(contacts.filter((item) => item.id !== contact.id))} accessibilityLabel={`Remove ${contact.name}`}><Text style={[styles.remove, { color: colors.error }]}>Remove</Text></Pressable></View>)}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  eyebrow: { fontSize: 12, fontWeight: "900", letterSpacing: 1.7, paddingTop: 8 },
  title: { fontSize: 31, lineHeight: 38, fontWeight: "900", marginTop: 7 },
  subtitle: { fontSize: 14, lineHeight: 20, marginTop: 10, marginBottom: 20 },
  form: { borderWidth: 1, borderRadius: 16, padding: 14, gap: 10 },
  input: { minHeight: 50, borderWidth: 1, borderRadius: 11, paddingHorizontal: 13, fontSize: 15 },
  button: { minHeight: 50, borderRadius: 11, justifyContent: "center", alignItems: "center" },
  buttonText: { color: "#FFFFFF", fontWeight: "900", fontSize: 15 },
  list: { marginTop: 20 },
  empty: { fontSize: 14, lineHeight: 21 },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 14, borderBottomWidth: 1, gap: 12 },
  avatar: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  avatarText: { fontSize: 16, fontWeight: "900" },
  info: { flex: 1 },
  name: { fontSize: 15, fontWeight: "800" },
  meta: { fontSize: 13, marginTop: 3 },
  remove: { fontSize: 12, fontWeight: "800" },
  pressed: { opacity: 0.75, transform: [{ scale: 0.98 }] },
});
