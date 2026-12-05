import glob
import json
import os
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
BG = (12, 14, 18)          # --paper dark (#0c0e12)
CARD = (19, 22, 28)        # --paper-raised dark (#13161c)
INK = (240, 238, 233)      # --ink dark (#f0eee9)
INK_SOFT = (156, 163, 175) # --ink-soft dark (#9ca3af)
ACCENT = (224, 90, 122)    # --accent dark (#e05a7a)
BORDER = (44, 48, 56)


def load_font(paths, size):
    for p in paths:
        try:
            return ImageFont.truetype(p, size)
        except Exception:
            continue
    return ImageFont.load_default()


BOLD_PATHS = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
]
REG_PATHS = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
]
MONO_PATHS = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
]


def wrap_text(draw, text, font, max_width, max_lines=3):
    words = text.split(" ")
    lines = []
    current = ""
    for w in words:
        trial = (current + " " + w).strip()
        tb = draw.textbbox((0, 0), trial, font=font)
        if tb[2] - tb[0] > max_width:
            if current:
                lines.append(current)
            current = w
            if len(lines) == max_lines:
                break
        else:
            current = trial
    if current and len(lines) < max_lines:
        lines.append(current)
    if len(lines) == max_lines and len(" ".join(lines)) < len(text):
        lines[-1] = lines[-1].rstrip(".,;:") + "..."
    return lines


def generate_site_og():
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)

    font_name = load_font(BOLD_PATHS, 62)
    font_role = load_font(REG_PATHS, 30)
    font_tagline = load_font(REG_PATHS, 25)
    font_mono = load_font(MONO_PATHS, 21)
    font_badge = load_font(BOLD_PATHS, 28)

    margin = 88

    # Top accent bar
    draw.rectangle([0, 0, W, 6], fill=ACCENT)

    # Monogram badge
    draw.rounded_rectangle(
        [margin, 74, margin + 82, 156],
        radius=14,
        fill=CARD,
        outline=ACCENT,
        width=3,
    )
    bbox = draw.textbbox((0, 0), "NF", font=font_badge)
    bw, bh = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text(
        (margin + 41 - bw / 2, 115 - bh / 2 - bbox[1]),
        "NF",
        font=font_badge,
        fill=ACCENT,
    )

    draw.text((margin, 198), "Ngwa Frank Neba", font=font_name, fill=INK)
    draw.text((margin, 282), "Full Stack Developer & AI Engineer", font=font_role, fill=ACCENT)

    tagline = "I build practical web, mobile, and AI systems for education, commerce, and engineering teams."
    y = 348
    for line in wrap_text(draw, tagline, font_tagline, W - margin * 2, max_lines=3):
        draw.text((margin, y), line, font=font_tagline, fill=INK_SOFT)
        y += 38

    draw.line([margin, H - 108, W - margin, H - 108], fill=BORDER, width=1)
    draw.text((margin, H - 82), "ngwafrank.com", font=font_mono, fill=INK_SOFT)
    right_label = "Backend · Full Stack · AI · DevOps"
    rb = draw.textbbox((0, 0), right_label, font=font_mono)
    draw.text((W - margin - (rb[2] - rb[0]), H - 82), right_label, font=font_mono, fill=INK_SOFT)

    img.save("public/og-image.png")
    print("Generated public/og-image.png")


def generate_blog_og(post):
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)

    font_title = load_font(BOLD_PATHS, 46)
    font_excerpt = load_font(REG_PATHS, 23)
    font_mono = load_font(MONO_PATHS, 20)
    font_tag = load_font(MONO_PATHS, 18)
    font_badge = load_font(BOLD_PATHS, 20)

    margin = 84

    # Top accent bar
    draw.rectangle([0, 0, W, 6], fill=ACCENT)

    # Header row: NF badge + Author
    draw.rounded_rectangle(
        [margin, 58, margin + 52, 110],
        radius=10,
        fill=CARD,
        outline=ACCENT,
        width=2,
    )
    bbox = draw.textbbox((0, 0), "NF", font=font_badge)
    bw, bh = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text(
        (margin + 26 - bw / 2, 84 - bh / 2 - bbox[1]),
        "NF",
        font=font_badge,
        fill=ACCENT,
    )
    draw.text((margin + 70, 72), f"{post['author']}  ·  Blog", font=font_mono, fill=INK_SOFT)

    # Tags
    tx = margin
    for tag in post.get("tags", [])[:4]:
        tb = draw.textbbox((0, 0), tag, font=font_tag)
        tw = tb[2] - tb[0] + 24
        draw.rounded_rectangle([tx, 140, tx + tw, 174], radius=6, fill=CARD, outline=BORDER, width=1)
        draw.text((tx + 12, 147), tag, font=font_tag, fill=ACCENT)
        tx += tw + 12

    # Title
    y = 204
    for line in wrap_text(draw, post["title"], font_title, W - margin * 2, max_lines=3):
        draw.text((margin, y), line, font=font_title, fill=INK)
        y += 58

    # Excerpt
    y += 16
    for line in wrap_text(draw, post["excerpt"], font_excerpt, W - margin * 2, max_lines=2):
        draw.text((margin, y), line, font=font_excerpt, fill=INK_SOFT)
        y += 34

    # Footer
    draw.line([margin, H - 98, W - margin, H - 98], fill=BORDER, width=1)
    draw.text((margin, H - 72), f"ngwafrank.com/blog/{post['slug']}", font=font_mono, fill=INK_SOFT)
    date_label = post.get("date", "")
    db = draw.textbbox((0, 0), date_label, font=font_mono)
    draw.text((W - margin - (db[2] - db[0]), H - 72), date_label, font=font_mono, fill=INK_SOFT)

    out_dir = "public/og/blog"
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, f"{post['slug']}.png")
    img.save(out_path)
    print(f"Generated {out_path}")


if __name__ == "__main__":
    generate_site_og()
    for path in sorted(glob.glob("src/data/blog-posts/*.json")):
        with open(path, "r", encoding="utf-8") as f:
            generate_blog_og(json.load(f))
