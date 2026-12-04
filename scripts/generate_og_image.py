from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
INK = (11, 13, 16)
PAPER = (247, 245, 240)
ACCENT = (91, 143, 255)
GREY = (162, 168, 174)

img = Image.new("RGB", (W, H), INK)
draw = ImageDraw.Draw(img)


def load_font(paths, size):
    for p in paths:
        try:
            return ImageFont.truetype(p, size)
        except Exception:
            continue
    return ImageFont.load_default()


bold_paths = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
]
reg_paths = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
]

font_name = load_font(bold_paths, 64)
font_role = load_font(reg_paths, 30)
font_tagline = load_font(reg_paths, 26)
font_mono = load_font(reg_paths, 22)
font_badge = load_font(bold_paths, 28)

margin = 90

# Badge box top-left
draw.rounded_rectangle([margin, 80, margin + 84, 164], radius=14, outline=ACCENT, width=3)
bbox = draw.textbbox((0, 0), "NF", font=font_badge)
bw, bh = bbox[2] - bbox[0], bbox[3] - bbox[1]
draw.text((margin + 42 - bw / 2, 122 - bh / 2 - bbox[1]), "NF", font=font_badge, fill=ACCENT)

# Name
draw.text((margin, 210), "Ngwa Frank", font=font_name, fill=PAPER)

# Role
draw.text((margin, 300), "Full-Stack Software Engineer", font=font_role, fill=ACCENT)

# Tagline (wrapped)
tagline = "Building the software layer under African marketplaces, classrooms and hiring platforms."
words = tagline.split(" ")
lines = []
current = ""
max_width = W - margin * 2
for w in words:
    trial = (current + " " + w).strip()
    tb = draw.textbbox((0, 0), trial, font=font_tagline)
    if tb[2] - tb[0] > max_width:
        lines.append(current)
        current = w
    else:
        current = trial
if current:
    lines.append(current)

y = 360
for line in lines:
    draw.text((margin, y), line, font=font_tagline, fill=GREY)
    y += 38

# Bottom row
draw.line([margin, H - 110, W - margin, H - 110], fill=(60, 64, 70), width=1)
draw.text((margin, H - 90), "ngwafrank.com", font=font_mono, fill=GREY)
draw.text((W - margin - 260, H - 90), "Web · Mobile · ML · DevOps", font=font_mono, fill=GREY)

img.save("public/og-image.png")
print("OG image generated.")
