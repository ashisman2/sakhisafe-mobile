from pathlib import Path

from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "SAKHISAFE_FINAL_HANDOFF.docx"


def shade(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), fill)
    tc_pr.append(shd)


def set_cell_text(cell, text, bold=False):
    cell.text = ""
    run = cell.paragraphs[0].add_run(text)
    run.bold = bold
    run.font.size = Pt(9)


def add_table(document, headers, rows):
    table = document.add_table(rows=1, cols=len(headers))
    table.style = "Table Grid"
    header = table.rows[0].cells
    for index, value in enumerate(headers):
        set_cell_text(header[index], value, bold=True)
        shade(header[index], "0F766E")
        for run in header[index].paragraphs[0].runs:
            run.font.color.rgb = RGBColor(255, 255, 255)
    for row in rows:
        cells = table.add_row().cells
        for index, value in enumerate(row):
            set_cell_text(cells[index], value)
    document.add_paragraph()
    return table


def add_heading(document, text, level=1):
    paragraph = document.add_heading(text, level=level)
    paragraph.paragraph_format.space_before = Pt(8)
    paragraph.paragraph_format.space_after = Pt(4)
    return paragraph


def add_body(document, text, bold_lead=None):
    paragraph = document.add_paragraph()
    paragraph.paragraph_format.space_after = Pt(6)
    if bold_lead:
        lead = paragraph.add_run(bold_lead)
        lead.bold = True
    paragraph.add_run(text)
    return paragraph


def add_bullet(document, text):
    paragraph = document.add_paragraph(style="List Bullet")
    paragraph.paragraph_format.space_after = Pt(2)
    paragraph.add_run(text)
    return paragraph


document = Document()
section = document.sections[0]
section.top_margin = Inches(0.65)
section.bottom_margin = Inches(0.65)
section.left_margin = Inches(0.7)
section.right_margin = Inches(0.7)

styles = document.styles
styles["Normal"].font.name = "Aptos"
styles["Normal"]._element.rPr.rFonts.set(qn("w:eastAsia"), "Aptos")
styles["Normal"].font.size = Pt(10.5)
for style_name in ("Title", "Heading 1", "Heading 2"):
    styles[style_name].font.name = "Aptos Display"
    styles[style_name]._element.rPr.rFonts.set(qn("w:eastAsia"), "Aptos Display")
styles["Heading 1"].font.color.rgb = RGBColor(15, 118, 110)
styles["Heading 2"].font.color.rgb = RGBColor(194, 65, 12)

header = section.header.paragraphs[0]
header.text = "SAKHISAFE  |  FINAL HANDOFF"
header.alignment = WD_ALIGN_PARAGRAPH.RIGHT
header.runs[0].font.size = Pt(8)
header.runs[0].font.color.rgb = RGBColor(15, 118, 110)

footer = section.footer.paragraphs[0]
footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
footer.add_run("SakhiSafe — controlled-pilot review material; not a live emergency-dispatch commitment.")
footer.runs[0].font.size = Pt(8)
footer.runs[0].font.color.rgb = RGBColor(100, 100, 100)

title = document.add_paragraph()
title.alignment = WD_ALIGN_PARAGRAPH.CENTER
title_run = title.add_run("SakhiSafe\nFinal Delivery & Handoff Document")
title_run.bold = True
title_run.font.size = Pt(24)
title_run.font.color.rgb = RGBColor(15, 118, 110)

subtitle = document.add_paragraph()
subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
subtitle_run = subtitle.add_run("Mobile product, backend foundation, operational material, and release-path summary")
subtitle_run.italic = True
subtitle_run.font.size = Pt(11)

document.add_paragraph()
add_table(
    document,
    ["Document field", "Value"],
    [
        ("Product", "SakhiSafe"),
        ("Platforms", "iPhone and Android source through Expo / React Native"),
        ("Current status", "Review build and controlled-pilot foundation"),
        ("Purpose", "Meeting, partner review, technical handoff, and release preparation"),
        ("Important boundary", "The current build does not confirm live delivery to police, volunteers, trusted contacts, or emergency services."),
    ],
)

add_heading(document, "1. Executive handoff summary")
add_body(
    document,
    "The delivered SakhiSafe package combines a branded cross-platform mobile application, a future-ready server and database foundation, privacy and pilot documentation, three audience-specific slide decks, three speaker scripts, and Android/iOS release handoff material. The product is deliberately honest about its present scope: it supports a local in-app SOS session, local trusted-contact setup, consent-first foreground location attempt, and device emergency dial action, but does not yet operate as a live emergency dispatch or cross-platform alert delivery service.",
)
add_body(
    document,
    "The next stage is a governed pilot, not an uncontrolled public launch. It requires signed operating roles, trained recipients, safeguarding procedures, lawful data handling, production push credentials, physical-device testing, and final store-owner steps.",
)

add_heading(document, "2. Delivered product capabilities")
add_table(
    document,
    ["Capability", "Delivered behaviour", "Boundary"],
    [
        ("In-app SOS", "A press-and-hold action starts a local safety session with visual and haptic feedback.", "No external alert is claimed or fabricated."),
        ("Trusted contacts", "Users can add and remove private local contacts.", "The review build does not send them a message."),
        ("Location", "The app requests foreground location permission only in an active safety session and can attempt a current position.", "No position is remotely delivered in the current mobile flow."),
        ("Emergency call", "The app opens a device telephone action for the locally configured emergency number.", "The app cannot confirm a call was answered or completed."),
        ("Server foundation", "tRPC procedures and Drizzle entities cover device registrations, pseudonymous incidents, opaque capsules, and audit events.", "The API foundation is not yet connected to the mobile SOS flow or push providers."),
        ("Branding and accessibility", "SakhiSafe app identity, generated icon assets, accessible labels, large touch targets, and status language are included.", "Physical-device accessibility validation remains required."),
    ],
)

add_heading(document, "3. Research-informed product rationale")
add_body(
    document,
    "WHO identifies violence against women as a major public-health and gender-equality issue that requires a multisectoral response. UN Women’s Safe Cities work supports locally developed, comprehensive approaches with governments, women’s organisations, and other partners. A systematic review of mobile applications addressing violence against women found emergency apps common but called for stronger attention to data security, personal safety, efficacy, and prevention. SakhiSafe therefore uses a controlled-pilot model, a minimum-data approach, and clear non-claims rather than an unvetted public alert network.",
)
add_table(
    document,
    ["Evidence-informed idea", "SakhiSafe design response"],
    [
        ("Multisectoral response", "Municipal, police liaison, women’s-support, safeguarding, and technical roles are required before live referral."),
        ("Avoid false assurance", "The UI distinguishes local SOS status from sent, received, acknowledged, and escalated states."),
        ("Privacy risk management", "Pseudonymous incidents, opaque location capsule design, audit events, consent-first location, and no data monetisation."),
        ("Prevention and support", "The product is documented with pilot governance, dispatcher SOP, communication limits, and evaluation considerations—not only an emergency button."),
    ],
)

add_heading(document, "4. Included folder contents")
add_table(
    document,
    ["Folder / file", "What it contains"],
    [
        ("mobile-app/", "Expo React Native source, Node/tRPC backend, Drizzle schema/migration, tests, configuration, and technical documentation."),
        ("android-release/", "Android release-readiness material and upload handoff notes."),
        ("ios-release/", "iOS release-readiness material and upload handoff notes."),
        ("presentations/", "District-administration, police-department, and technical-staff deck source folders."),
        ("scripts/", "Separate and combined speaker scripts for all three audiences."),
        ("briefs/", "Smart-city pilot proposal, police technical briefing, and dispatcher ephemeral-location SOP structure."),
        ("SAKHISAFE_LITERATURE_AND_CONCEPT_RATIONALE.md", "Research-informed literature, ideas, product gist, principles, and references."),
        ("SAKHISAFE_PRD.md", "Functional, privacy, technical, pilot, and release requirements."),
    ],
)

add_heading(document, "5. Technical architecture snapshot")
add_body(document, "The mobile client uses Expo SDK 54, React Native, TypeScript, Expo Router, AsyncStorage, Expo Haptics, Expo Location, and React Native Linking. The backend foundation uses Node/Express, tRPC, Drizzle ORM, and a MySQL-compatible schema. The data model includes device registrations, safety incidents, safety alerts, opaque location capsules, and safety audit events; raw location is intentionally not stored in the primary incident record.")
add_body(document, "The architecture is prepared for a future cross-platform alert channel in which a shared incident schema can route from an iPhone to an Android recipient or vice versa. Actual delivery requires APNs, Firebase Cloud Messaging, secure device registration, recipient consent, retries, duplicate prevention, audit logging, and testing. None of those delivery functions should be represented as active until implemented and validated.")

add_heading(document, "6. Required external approvals and release gates")
add_table(
    document,
    ["Gate", "Why it is required", "Owner"],
    [
        ("Apple Developer / Google Play accounts and signing", "Signed IPA and AAB/APK artifacts cannot be legitimately created or submitted without the account owner’s credentials and store workflow.", "Product owner / organisation"),
        ("Physical-device testing", "Validates permissions, haptics, telephone action, accessibility, background behaviour, and store-specific device conditions.", "Product owner and test participants"),
        ("APNs / FCM credentials", "Required for future iPhone-to-Android and Android-to-iPhone push delivery.", "Technical owner"),
        ("Police / control-room protocol", "Required before any official referral, acknowledgement, or emergency-service claim.", "Authorised government / police partner"),
        ("Safeguarding and privacy review", "Required because the product concerns distress, identity, location, and possible abuse contexts.", "Operating partner and independent reviewers"),
        ("Store disclosures", "Location, notification, data-safety, privacy, emergency-claim, and account disclosures must match the final implementation.", "Product owner / legal and compliance support"),
    ],
)

add_heading(document, "7. Recommended meeting message")
quote = document.add_paragraph()
quote.paragraph_format.left_indent = Inches(0.25)
quote.paragraph_format.right_indent = Inches(0.25)
quote_run = quote.add_run("SakhiSafe is ready for controlled pilot validation. The mobile experience, privacy-aware backend foundation, governance materials, and meeting decks are complete. Live cross-platform delivery, police integration, and store submission remain intentionally controlled approval gates—not unverified product claims.")
quote_run.italic = True
quote_run.font.color.rgb = RGBColor(15, 118, 110)

add_heading(document, "8. Next recommended actions")
for item in [
    "Approve a small pilot governance group that includes municipal, police liaison, women’s-support, safeguarding, privacy, and technical representatives.",
    "Use the district, police, and technical decks to agree scope, response boundaries, ownership, and a written dispatcher/referral SOP.",
    "Complete threat modelling, privacy impact assessment, accessibility review, and physical iPhone/Android tests before enabling any external delivery.",
    "Configure production APNs and FCM only after the recipient model, user consent, and operational ownership are approved.",
    "Use the Android and iOS handoff checklists before store submission; do not submit until the final implementation and disclosures align.",
]:
    add_bullet(document, item)

add_heading(document, "9. Reference sources")
for reference in [
    "[1] World Health Organization. Violence against women. https://www.who.int/news-room/fact-sheets/detail/violence-against-women",
    "[2] UN Women. Creating safe and empowering public spaces with women and girls. https://www.unwomen.org/en/what-we-do/ending-violence-against-women/creating-safe-public-spaces",
    "[3] Eisenhut, K. et al. Mobile applications addressing violence against women: a systematic review. BMJ Global Health, 2020. https://pubmed.ncbi.nlm.nih.gov/32399255/",
    "[4] National Institute of Standards and Technology. Privacy Framework. https://www.nist.gov/privacy-framework",
]:
    add_body(document, reference)

document.save(OUTPUT)
print(OUTPUT)
