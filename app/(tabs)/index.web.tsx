import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRef } from "react";
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, useWindowDimensions, View } from "react-native";

const TEAL = "#0F766E";
const INK = "#102A2C";
const SAND = "#F7F2EA";
const CORAL = "#E96A5B";
const MIST = "#E5F0EE";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

function Mark({ inverse = false }: { inverse?: boolean }) {
  return (
    <View style={styles.markWrap}>
      <View style={[styles.mark, { backgroundColor: inverse ? "#FFFFFF" : TEAL }]}>
        <MaterialCommunityIcons name="shield-check-outline" size={21} color={inverse ? TEAL : "#FFFFFF"} />
      </View>
      <Text style={[styles.brand, { color: inverse ? "#FFFFFF" : INK }]}>Sakhi<Text style={{ color: inverse ? "#BDE8E1" : TEAL }}>Safe</Text></Text>
    </View>
  );
}

function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return <Text style={[styles.eyebrow, { color: light ? "#BDE8E1" : TEAL }]}>{children.toUpperCase()}</Text>;
}

function Pill({ icon, children }: { icon: IconName; children: string }) {
  return (
    <View style={styles.pill}>
      <MaterialCommunityIcons name={icon} color={TEAL} size={15} />
      <Text style={styles.pillText}>{children}</Text>
    </View>
  );
}

function TrustCard({ number, icon, title, body }: { number: string; icon: IconName; title: string; body: string }) {
  return (
    <View style={styles.trustCard}>
      <View style={styles.trustTop}><Text style={styles.trustNumber}>{number}</Text><MaterialCommunityIcons name={icon} size={25} color={TEAL} /></View>
      <Text style={styles.trustTitle}>{title}</Text>
      <Text style={styles.trustBody}>{body}</Text>
    </View>
  );
}

export default function SakhiSafePublicWebsite() {
  const scrollRef = useRef<ScrollView>(null);
  const { width } = useWindowDimensions();
  const desktop = width >= 900;
  const goTo = (y: number) => scrollRef.current?.scrollTo({ y, animated: true });

  return (
    <View style={styles.page}>
      <StatusBar barStyle="dark-content" />
      <ScrollView ref={scrollRef} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.navShell}>
          <View style={[styles.nav, { maxWidth: desktop ? 1180 : undefined }]}>
            <Mark />
            {desktop ? <View style={styles.navLinks}>
              <Pressable onPress={() => goTo(760)}><Text style={styles.navLink}>Why SakhiSafe</Text></Pressable>
              <Pressable onPress={() => goTo(1530)}><Text style={styles.navLink}>Privacy model</Text></Pressable>
              <Pressable onPress={() => goTo(2400)}><Text style={styles.navLink}>Pilot pathway</Text></Pressable>
            </View> : null}
            <Pressable accessibilityRole="button" accessibilityLabel="Explore SakhiSafe pilot pathway" onPress={() => goTo(2400)} style={({ pressed }) => [styles.navCta, pressed && styles.pressed]}>
              <Text style={styles.navCtaText}>Explore pilot</Text>
              <MaterialCommunityIcons name="arrow-up-right" size={16} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>

        <View style={[styles.hero, { paddingHorizontal: desktop ? 48 : 22 }]}>
          <View style={[styles.heroInner, { maxWidth: desktop ? 1180 : undefined, flexDirection: desktop ? "row" : "column" }]}>
            <View style={[styles.heroCopy, { width: desktop ? "56%" : "100%" }]}>
              <View style={styles.kicker}><View style={styles.kickerDot} /><Text style={styles.kickerText}>DESIGNED FOR CONTROLLED PILOTS</Text></View>
              <Text style={[styles.heroTitle, { fontSize: desktop ? 68 : 46, lineHeight: desktop ? 73 : 51 }]}>Safety support that protects <Text style={{ color: TEAL }}>dignity</Text> first.</Text>
              <Text style={styles.heroBody}>SakhiSafe is a privacy-aware safety companion for women. It is built around deliberate action, clear consent, and accountable local partnerships — not public surveillance or false promises.</Text>
              <View style={styles.heroActions}>
                <Pressable accessibilityRole="button" onPress={() => goTo(760)} style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}><Text style={styles.primaryButtonText}>See the approach</Text><MaterialCommunityIcons name="arrow-down" size={18} color="#FFFFFF" /></Pressable>
                <Pressable accessibilityRole="button" onPress={() => goTo(1530)} style={({ pressed }) => [styles.textButton, pressed && styles.pressed]}><MaterialCommunityIcons name="shield-check-outline" size={19} color={TEAL} /><Text style={styles.textButtonText}>Our privacy model</Text></Pressable>
              </View>
              <View style={styles.pillRow}><Pill icon="eye-off-outline">Identity-minimising</Pill><Pill icon="map-marker-outline">Consent-led location</Pill></View>
            </View>

            <View style={[styles.heroVisual, { width: desktop ? "40%" : "100%", marginTop: desktop ? 0 : 42 }]}>
              <View style={styles.orbitOne} /><View style={styles.orbitTwo} />
              <View style={styles.phone}>
                <View style={styles.phoneNotch} />
                <View style={styles.phoneHeader}><View><Text style={styles.phoneHello}>Good evening</Text><Text style={styles.phoneName}>You are in control</Text></View><View style={styles.avatar}><MaterialCommunityIcons name="heart-pulse" size={17} color={TEAL} /></View></View>
                <View style={styles.safePanel}><Text style={styles.safePanelOverline}>SAFETY CHECK-IN</Text><Text style={styles.safePanelTitle}>Ready when{`\n`}you need it.</Text><View style={styles.safePanelLine} /></View>
                <View style={styles.sosRing}><View style={styles.sosButton}><Text style={styles.sosText}>SOS</Text><Text style={styles.sosSubtext}>HOLD TO START</Text></View></View>
                <View style={styles.phoneFooter}><View><Text style={styles.phoneFooterTitle}>Your privacy</Text><Text style={styles.phoneFooterBody}>You choose what to share.</Text></View><MaterialCommunityIcons name="chevron-right" size={21} color={TEAL} /></View>
              </View>
              <View style={styles.floatCard}><View style={styles.floatIcon}><MaterialCommunityIcons name="lock-outline" size={17} color="#FFFFFF" /></View><View><Text style={styles.floatTitle}>Private by design</Text><Text style={styles.floatBody}>Minimum data. Clear control.</Text></View></View>
            </View>
          </View>
        </View>

        <View style={styles.statementBand}><Text style={styles.statementBandText}>A safety tool should create <Text style={{ color: CORAL }}>clarity</Text>, not uncertainty.</Text><Text style={styles.statementBandDetail}>SakhiSafe makes every state visible: local request, provider queue, recipient acknowledgement, or an honest absence of confirmation.</Text></View>

        <View style={[styles.section, styles.warmSection, { paddingHorizontal: desktop ? 48 : 22 }]}>
          <View style={[styles.contentMax, { maxWidth: desktop ? 1180 : undefined }]}>
            <View style={[styles.twoCol, { flexDirection: desktop ? "row" : "column" }]}>
              <View style={[styles.sectionIntro, { width: desktop ? "43%" : "100%" }]}><Eyebrow>Why SakhiSafe</Eyebrow><Text style={styles.sectionTitle}>A calm path through a stressful moment.</Text><Text style={styles.sectionBody}>The experience is intentionally simple: a deliberate in-app SOS control, consent-first location attempt, trusted-contact preparation, and a direct emergency-call action. The app never converts uncertainty into a promise.</Text></View>
              <View style={[styles.storyPanel, { width: desktop ? "49%" : "100%", marginTop: desktop ? 0 : 30 }]}>
                <View style={styles.storyStep}><Text style={styles.storyNumber}>01</Text><View style={styles.storyLine} /><View><Text style={styles.storyTitle}>Deliberate activation</Text><Text style={styles.storyBody}>A press-and-hold interaction reduces accidental starts and gives the user a visible local safety session.</Text></View></View>
                <View style={styles.storyStep}><Text style={styles.storyNumber}>02</Text><View style={styles.storyLine} /><View><Text style={styles.storyTitle}>Consent, not constant tracking</Text><Text style={styles.storyBody}>Foreground location is requested only when a safety session begins, and sharing is designed to be time-bounded.</Text></View></View>
                <View style={styles.storyStep}><Text style={styles.storyNumber}>03</Text><View style={[styles.storyLine, { backgroundColor: "transparent" }]} /><View><Text style={styles.storyTitle}>Truthful status</Text><Text style={styles.storyBody}>The interface distinguishes what is local, queued, acknowledged, or not confirmed — particularly important in a safety context.</Text></View></View>
              </View>
            </View>
          </View>
        </View>

        <View style={[styles.section, { paddingHorizontal: desktop ? 48 : 22 }]}>
          <View style={[styles.contentMax, { maxWidth: desktop ? 1180 : undefined }]}>
            <View style={styles.centerIntro}><Eyebrow>Privacy model</Eyebrow><Text style={styles.sectionTitle}>Built to reduce exposure, not expand it.</Text><Text style={[styles.sectionBody, { textAlign: "center", maxWidth: 620, alignSelf: "center" }]}>SakhiSafe is designed for a minimum-data pilot model. It avoids public responder discovery, does not monetise personal data, and keeps operational delivery behind accountable partnerships.</Text></View>
            <View style={[styles.trustGrid, { flexDirection: desktop ? "row" : "column" }]}>
              <TrustCard number="01" icon="account-eye-outline" title="Pseudonymous by default" body="Public incident references are kept separate from account identity. The product direction prioritises minimum necessary information." />
              <TrustCard number="02" icon="map-marker-radius-outline" title="Location with a boundary" body="Location is consent-led, purpose-limited, and intended to expire or be revoked when the safety session closes." />
              <TrustCard number="03" icon="shield-lock-outline" title="Controlled delivery" body="Push readiness uses encrypted provider-token storage, neutral payloads, and audited pilot controls — not an open public network." />
            </View>
          </View>
        </View>

        <View style={[styles.darkSection, { paddingHorizontal: desktop ? 48 : 22 }]}>
          <View style={[styles.contentMax, { maxWidth: desktop ? 1180 : undefined, flexDirection: desktop ? "row" : "column" }]}>
            <View style={[styles.darkCopy, { width: desktop ? "48%" : "100%" }]}><Eyebrow light>Pilot pathway</Eyebrow><Text style={styles.darkTitle}>Technology needs a human operating model.</Text><Text style={styles.darkBody}>SakhiSafe is designed to be piloted with district administration, police liaison, women’s-support organisations, safeguarding leads, and technical teams. Roles, escalation boundaries, and data protection must be agreed before live delivery is enabled.</Text><Pressable accessibilityRole="button" onPress={() => goTo(0)} style={({ pressed }) => [styles.lightButton, pressed && styles.pressed]}><Text style={styles.lightButtonText}>Return to top</Text><MaterialCommunityIcons name="arrow-up" size={18} color={INK} /></Pressable></View>
            <View style={[styles.pilotCards, { width: desktop ? "43%" : "100%", marginTop: desktop ? 0 : 36 }]}>
              <View style={styles.pilotCard}><View style={styles.pilotIcon}><MaterialCommunityIcons name="city-variant-outline" size={24} color="#BDE8E1" /></View><View><Text style={styles.pilotTitle}>District administration</Text><Text style={styles.pilotBody}>Defines pilot area, public-interest oversight, and evaluation.</Text></View></View>
              <View style={styles.pilotCard}><View style={styles.pilotIcon}><MaterialCommunityIcons name="shield-account-outline" size={24} color="#BDE8E1" /></View><View><Text style={styles.pilotTitle}>Police & control room</Text><Text style={styles.pilotBody}>Approves escalation boundaries, referrals, and ownership.</Text></View></View>
              <View style={styles.pilotCard}><View style={styles.pilotIcon}><MaterialCommunityIcons name="laptop-account" size={24} color="#BDE8E1" /></View><View><Text style={styles.pilotTitle}>Technical & safeguarding teams</Text><Text style={styles.pilotBody}>Verify privacy, accessibility, resilience, and accountable operation.</Text></View></View>
            </View>
          </View>
        </View>

        <View style={[styles.finalSection, { paddingHorizontal: desktop ? 48 : 22 }]}>
          <View style={[styles.contentMax, styles.finalInner, { maxWidth: desktop ? 980 : undefined }]}><Mark /><Text style={styles.finalTitle}>A safer city starts with a more respectful system.</Text><Text style={[styles.sectionBody, { textAlign: "center", maxWidth: 650 }]}>SakhiSafe provides the product, pilot, technical, privacy, and governance materials needed to begin an informed conversation — without overstating what technology can guarantee.</Text><View style={styles.finalDivider} /><Text style={styles.finalNote}>CONTROLLED PILOT MATERIAL · PRIVACY-FIRST · NO DATA MONETISATION</Text></View>
        </View>

        <View style={styles.footer}><Mark inverse /><Text style={styles.footerText}>SakhiSafe · Designed for a governed safety pilot, not an unverified emergency-service claim.</Text></View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#FFFFFF" }, scrollContent: { backgroundColor: "#FFFFFF" }, navShell: { backgroundColor: "#FFFFFF", borderBottomWidth: 1, borderBottomColor: "#EDF0EF" }, nav: { width: "100%", alignSelf: "center", minHeight: 76, paddingHorizontal: 22, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }, markWrap: { flexDirection: "row", alignItems: "center", gap: 9 }, mark: { width: 35, height: 35, borderRadius: 12, alignItems: "center", justifyContent: "center" }, brand: { fontSize: 20, fontWeight: "900", letterSpacing: -0.7 }, navLinks: { flexDirection: "row", gap: 30, alignItems: "center", marginLeft: "auto", marginRight: 26 }, navLink: { color: "#456062", fontSize: 14, fontWeight: "700" }, navCta: { backgroundColor: TEAL, paddingHorizontal: 14, height: 40, borderRadius: 20, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6 }, navCtaText: { color: "#FFFFFF", fontSize: 13, fontWeight: "800" }, hero: { backgroundColor: SAND, paddingTop: 72, paddingBottom: 82, overflow: "hidden" }, heroInner: { width: "100%", alignSelf: "center", justifyContent: "space-between", alignItems: "center" }, heroCopy: { maxWidth: 650 }, kicker: { alignSelf: "flex-start", flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#E7EAE2", borderRadius: 20, paddingHorizontal: 11, paddingVertical: 7 }, kickerDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: CORAL }, kickerText: { fontSize: 10, letterSpacing: 1.05, fontWeight: "900", color: INK }, heroTitle: { color: INK, fontWeight: "900", letterSpacing: -2.3, marginTop: 19 }, heroBody: { fontSize: 17, lineHeight: 27, color: "#456062", marginTop: 22, maxWidth: 570 }, heroActions: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 20, marginTop: 28 }, primaryButton: { minHeight: 50, borderRadius: 25, paddingHorizontal: 21, backgroundColor: TEAL, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 9 }, primaryButtonText: { color: "#FFFFFF", fontSize: 15, fontWeight: "900" }, textButton: { flexDirection: "row", alignItems: "center", gap: 8, minHeight: 48 }, textButtonText: { color: TEAL, fontSize: 14, fontWeight: "900" }, pillRow: { flexDirection: "row", gap: 9, flexWrap: "wrap", marginTop: 29 }, pill: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "#FFFFFF", paddingHorizontal: 11, paddingVertical: 8, borderRadius: 18 }, pillText: { color: INK, fontWeight: "800", fontSize: 11 }, heroVisual: { alignItems: "center", justifyContent: "center", minHeight: 490, position: "relative" }, orbitOne: { position: "absolute", width: 380, height: 380, borderRadius: 190, borderWidth: 1, borderColor: "#BED8D2" }, orbitTwo: { position: "absolute", width: 470, height: 470, borderRadius: 235, borderWidth: 1, borderColor: "#DAE6E1" }, phone: { width: 266, minHeight: 475, borderRadius: 38, padding: 13, backgroundColor: "#FFFFFF", borderWidth: 7, borderColor: INK, shadowColor: "#16383A", shadowOpacity: 0.22, shadowRadius: 26, shadowOffset: { width: 0, height: 18 }, elevation: 10 }, phoneNotch: { alignSelf: "center", width: 92, height: 18, backgroundColor: INK, borderBottomLeftRadius: 14, borderBottomRightRadius: 14, marginTop: -13 }, phoneHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 21, paddingHorizontal: 4 }, phoneHello: { color: "#6A7C7E", fontSize: 10, fontWeight: "700" }, phoneName: { color: INK, fontSize: 15, fontWeight: "900", marginTop: 2 }, avatar: { height: 35, width: 35, borderRadius: 18, backgroundColor: MIST, alignItems: "center", justifyContent: "center" }, safePanel: { marginTop: 19, padding: 15, borderRadius: 18, backgroundColor: "#E5F0EE" }, safePanelOverline: { fontSize: 9, fontWeight: "900", letterSpacing: 1.1, color: TEAL }, safePanelTitle: { fontSize: 20, lineHeight: 24, fontWeight: "900", color: INK, marginTop: 7 }, safePanelLine: { height: 4, width: 48, borderRadius: 4, backgroundColor: CORAL, marginTop: 13 }, sosRing: { width: 132, height: 132, borderRadius: 66, backgroundColor: "#FCEAE7", borderWidth: 1, borderColor: "#F6C9C2", alignSelf: "center", alignItems: "center", justifyContent: "center", marginVertical: 16 }, sosButton: { width: 93, height: 93, borderRadius: 47, backgroundColor: CORAL, alignItems: "center", justifyContent: "center", shadowColor: CORAL, shadowOpacity: 0.26, shadowRadius: 10, shadowOffset: { width: 0, height: 6 } }, sosText: { color: "#FFFFFF", fontSize: 23, fontWeight: "900", letterSpacing: 0.8 }, sosSubtext: { color: "#FFFFFF", fontSize: 7, fontWeight: "900", letterSpacing: 0.7, marginTop: 1 }, phoneFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 12, backgroundColor: "#F8F8F5", borderRadius: 15 }, phoneFooterTitle: { fontSize: 11, color: INK, fontWeight: "900" }, phoneFooterBody: { fontSize: 9, color: "#6A7C7E", marginTop: 2 }, floatCard: { position: "absolute", right: -2, bottom: 20, minWidth: 210, padding: 12, backgroundColor: "#FFFFFF", borderRadius: 15, flexDirection: "row", alignItems: "center", gap: 10, shadowColor: "#16383A", shadowOpacity: 0.12, shadowRadius: 14, shadowOffset: { width: 0, height: 8 }, elevation: 5 }, floatIcon: { width: 34, height: 34, borderRadius: 17, backgroundColor: TEAL, alignItems: "center", justifyContent: "center" }, floatTitle: { color: INK, fontWeight: "900", fontSize: 12 }, floatBody: { color: "#6A7C7E", fontSize: 10, marginTop: 2 }, statementBand: { paddingHorizontal: 26, paddingVertical: 45, backgroundColor: "#FFFFFF", alignItems: "center" }, statementBandText: { color: INK, textAlign: "center", fontSize: 27, lineHeight: 34, fontWeight: "900", letterSpacing: -0.7, maxWidth: 680 }, statementBandDetail: { color: "#607174", textAlign: "center", fontSize: 14, lineHeight: 21, marginTop: 14, maxWidth: 560 }, section: { paddingVertical: 78 }, warmSection: { backgroundColor: "#F8F5EF" }, contentMax: { width: "100%", alignSelf: "center" }, twoCol: { justifyContent: "space-between" }, sectionIntro: {}, eyebrow: { fontSize: 11, fontWeight: "900", letterSpacing: 1.55 }, sectionTitle: { color: INK, fontSize: 38, lineHeight: 44, letterSpacing: -1.25, fontWeight: "900", marginTop: 12 }, sectionBody: { color: "#607174", fontSize: 15, lineHeight: 24, marginTop: 15 }, storyPanel: { borderTopWidth: 1, borderTopColor: "#D8DFD9" }, storyStep: { flexDirection: "row", paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: "#D8DFD9", gap: 13 }, storyNumber: { color: CORAL, fontSize: 13, fontWeight: "900", width: 25 }, storyLine: { height: "100%", width: 1, backgroundColor: "#B8C5BF" }, storyTitle: { color: INK, fontSize: 17, fontWeight: "900" }, storyBody: { color: "#607174", fontSize: 13, lineHeight: 20, marginTop: 6, flexShrink: 1 }, centerIntro: { alignItems: "center" }, trustGrid: { gap: 15, marginTop: 38 }, trustCard: { flex: 1, padding: 21, backgroundColor: "#FFFFFF", borderRadius: 18, borderWidth: 1, borderColor: "#E5EBE8", minHeight: 220 }, trustTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, trustNumber: { color: CORAL, fontSize: 12, fontWeight: "900", letterSpacing: 1 }, trustTitle: { color: INK, fontSize: 18, fontWeight: "900", marginTop: 32 }, trustBody: { color: "#607174", fontSize: 13, lineHeight: 20, marginTop: 9 }, darkSection: { backgroundColor: INK, paddingVertical: 78 }, darkCopy: {}, darkTitle: { color: "#FFFFFF", fontSize: 39, lineHeight: 45, letterSpacing: -1.2, fontWeight: "900", marginTop: 13 }, darkBody: { color: "#C4D5D2", fontSize: 15, lineHeight: 24, marginTop: 17, maxWidth: 510 }, lightButton: { minHeight: 48, alignSelf: "flex-start", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingHorizontal: 19, borderRadius: 24, backgroundColor: "#FFFFFF", marginTop: 26 }, lightButtonText: { color: INK, fontSize: 14, fontWeight: "900" }, pilotCards: { gap: 10 }, pilotCard: { minHeight: 101, padding: 16, backgroundColor: "#173B3E", borderRadius: 16, flexDirection: "row", alignItems: "center", gap: 14 }, pilotIcon: { width: 43, height: 43, borderRadius: 22, backgroundColor: "#245155", alignItems: "center", justifyContent: "center" }, pilotTitle: { color: "#FFFFFF", fontSize: 15, fontWeight: "900" }, pilotBody: { color: "#B5CDCA", fontSize: 12, lineHeight: 18, marginTop: 4, flexShrink: 1 }, finalSection: { paddingVertical: 76, backgroundColor: MIST }, finalInner: { alignSelf: "center", alignItems: "center" }, finalTitle: { color: INK, textAlign: "center", fontSize: 39, lineHeight: 45, letterSpacing: -1.2, fontWeight: "900", marginTop: 21 }, finalDivider: { width: 52, height: 3, backgroundColor: CORAL, marginTop: 27, borderRadius: 2 }, finalNote: { color: TEAL, fontSize: 10, fontWeight: "900", letterSpacing: 1.2, textAlign: "center", marginTop: 20 }, footer: { paddingHorizontal: 24, paddingVertical: 30, backgroundColor: INK, alignItems: "center", gap: 13 }, footerText: { color: "#B5CDCA", textAlign: "center", fontSize: 12, lineHeight: 18, maxWidth: 540 }, pressed: { opacity: 0.82, transform: [{ scale: 0.98 }] },
});
