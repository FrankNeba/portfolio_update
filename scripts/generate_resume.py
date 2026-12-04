import json
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
)
from reportlab.lib import colors

with open("src/data/profile.json") as f:
    profile = json.load(f)
with open("src/data/experience.json") as f:
    experience = json.load(f)
with open("src/data/projects.json") as f:
    projects = json.load(f)
with open("src/data/skills.json") as f:
    skills = json.load(f)
with open("src/data/socials.json") as f:
    socials = {s["name"]: s for s in json.load(f)}

BLACK = colors.HexColor("#14171A")
GREY = colors.HexColor("#4B5157")
ACCENT = colors.HexColor("#2F6FED")

styles = getSampleStyleSheet()

name_style = ParagraphStyle(
    "Name", parent=styles["Normal"], fontName="Helvetica-Bold",
    fontSize=22, textColor=BLACK, spaceAfter=2, leading=26,
)
role_style = ParagraphStyle(
    "Role", parent=styles["Normal"], fontName="Helvetica",
    fontSize=12, textColor=ACCENT, spaceAfter=6,
)
contact_style = ParagraphStyle(
    "Contact", parent=styles["Normal"], fontName="Helvetica",
    fontSize=9.5, textColor=GREY, spaceAfter=0,
)
section_style = ParagraphStyle(
    "Section", parent=styles["Normal"], fontName="Helvetica-Bold",
    fontSize=11.5, textColor=BLACK, spaceBefore=14, spaceAfter=6,
)
body_style = ParagraphStyle(
    "Body", parent=styles["Normal"], fontName="Helvetica",
    fontSize=9.7, textColor=BLACK, leading=13.5, spaceAfter=4,
)
meta_style = ParagraphStyle(
    "Meta", parent=styles["Normal"], fontName="Helvetica-Oblique",
    fontSize=9, textColor=GREY, spaceAfter=3,
)
bullet_style = ParagraphStyle(
    "Bullet", parent=body_style, leftIndent=12, bulletIndent=0, spaceAfter=2,
)

doc = SimpleDocTemplate(
    "public/resume/ngwa-frank-resume.pdf",
    pagesize=letter,
    leftMargin=0.65 * inch,
    rightMargin=0.65 * inch,
    topMargin=0.55 * inch,
    bottomMargin=0.55 * inch,
    title=f"{profile['name']} — Resume",
    author=profile["name"],
)

story = []

story.append(Paragraph(profile["name"], name_style))
story.append(Paragraph(profile["role"], role_style))

contact_bits = [
    profile["email"],
    profile["location"],
    socials.get("LinkedIn", {}).get("url", "").replace("https://", ""),
    socials.get("GitHub", {}).get("url", "").replace("https://", ""),
]
story.append(Paragraph("  |  ".join([b for b in contact_bits if b]), contact_style))
story.append(Spacer(1, 8))
story.append(HRFlowable(width="100%", thickness=1, color=BLACK, spaceAfter=6))

story.append(Paragraph("Summary", section_style))
story.append(Paragraph(profile["summary"], body_style))

story.append(Paragraph("Experience", section_style))
for item in experience:
    header = f"<b>{item['role']}</b> &middot; {item['org']}"
    story.append(Paragraph(header, body_style))
    story.append(Paragraph(f"{item['period']} &middot; {item['type']}", meta_style))
    for h in item["highlights"]:
        story.append(Paragraph(f"&bull;  {h}", bullet_style))
    story.append(Spacer(1, 5))

story.append(Paragraph("Selected Projects", section_style))
for p in projects:
    if not p.get("featured"):
        continue
    header = f"<b>{p['name']}</b> &middot; {p['role']} &middot; {p['period']}"
    story.append(Paragraph(header, body_style))
    story.append(Paragraph(p["summary"], body_style))
    story.append(Paragraph(", ".join(p["tech"]), meta_style))
    story.append(Spacer(1, 5))

story.append(Paragraph("Skills", section_style))
skills_rows = [[Paragraph(f"<b>{g['category']}</b>", body_style),
                Paragraph(", ".join(g["items"]), body_style)] for g in skills]
table = Table(skills_rows, colWidths=[1.5 * inch, 5.1 * inch])
table.setStyle(TableStyle([
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("TOPPADDING", (0, 0), (-1, -1), 2),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
]))
story.append(table)

doc.build(story)
print("Resume generated.")
