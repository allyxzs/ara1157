#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real diary UI: dark plum background, magenta accent,
vertical pill columns (height = mood), sleep rings, orange symptom
dots, milestone stars and average stat cards.
Deterministic: fixed fictional demo values, no randomness.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (23, 10, 20)
PANEL = (46, 16, 40)
LINE = (91, 33, 73)
MAG = (232, 121, 249)
MAG2 = (192, 38, 211)
DEEP = (134, 25, 143)
TRACK = (42, 15, 34)
TEXT = (253, 244, 255)
MUTED = (216, 167, 204)
ORANGE = (251, 146, 60)
YELLOW = (250, 204, 21)

# (date, mood, sleep_h, has_symptoms, milestone) — same as the demo.
DAYS = [
    ("12-04", 4, 10.5, False, False), ("12-05", 5, 11, False, True),
    ("12-06", 4, 10, True, False), ("12-07", 3, 9, True, False),
    ("12-08", 2, 8.5, True, False), ("12-09", 3, 9.5, True, False),
    ("12-10", 4, 10, False, False), ("12-11", 4, 10.5, False, False),
    ("12-12", 5, 11, False, True), ("12-13", 5, 10.5, False, False),
    ("12-14", 4, 10, False, False), ("12-15", 5, 11.5, False, False),
    ("12-16", 4, 10, True, False), ("12-17", 5, 11, False, True),
]
STATS = [("4.07/5", "Average mood"), ("10.21h", "Average sleep"),
         ("4.07/5", "Average appetite"), ("5/14", "Days with symptoms"),
         ("Improving", "Trend (2nd vs 1st)")]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def draw_frame(w=1280, h=800, grow=1.0, highlight=-1):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([w - 520, -260, w + 160, 300], fill=(74, 16, 66, 90))
    d.ellipse([-260, 320, 320, 780], fill=(46, 10, 42, 80))
    # pill mark
    for i, ph in enumerate([38, 64, 48, 76]):
        x = 48 + i * 20
        d.rounded_rectangle([x, 118 - ph, x + 15, 118], radius=7, fill=MAG2)
        d.rounded_rectangle([x, 118 - ph, x + 15, 118 - ph + 16], radius=7, fill=MAG)
    d.text((140, 42), "ARA 1157 · Children's Diary", font=font(40, True), fill=TEXT)
    d.text((142, 92), "Mood, sleep, appetite, symptoms and milestones — one pill per day",
           font=font(19), fill=MUTED)
    # language pills
    x = w - 250
    d.rounded_rectangle([x, 44, x + 202, 88], radius=22, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        bx = x + 6 + i * 64
        if i == 0:
            d.rounded_rectangle([bx, 50, bx + 58, 82], radius=16, fill=MAG)
            d.text((bx + 15, 56), lab, font=font(17, True), fill=(59, 7, 100))
        else:
            d.text((bx + 15, 56), lab, font=font(17, True), fill=MUTED)
    # stat cards
    cw = (w - 96 - 4 * 14) // 5
    for i, (v, k) in enumerate(STATS):
        x = 48 + i * (cw + 14)
        d.rounded_rectangle([x, 140, x + cw, 232], radius=18, fill=PANEL, outline=LINE, width=2)
        d.text((x + 16, 156), v, font=font(30, True), fill=MAG)
        d.text((x + 16, 198), k, font=font(14), fill=MUTED)
    # hero panel with pill columns
    d.rounded_rectangle([48, 258, w - 48, 700], radius=20, fill=PANEL, outline=LINE, width=2)
    d.text((72, 278), "One pill per day", font=font(21, True), fill=TEXT)
    d.text((72, 308), "pill height = mood (1-5) · ring = sleep hours · orange dot = symptoms · star = milestone",
           font=font(15), fill=MUTED)
    top, bottom = 388, 622
    slot = (w - 96 - 48) / len(DAYS)
    for i, (date, mood, sleep, sym, mile) in enumerate(DAYS):
        cx = 72 + slot * i + slot / 2
        pw = 36
        if i == highlight:
            d.rounded_rectangle([cx - slot / 2 + 4, 340, cx + slot / 2 - 4, 688],
                                radius=16, outline=MAG, width=2)
        d.rounded_rectangle([cx - pw / 2, top, cx + pw / 2, bottom], radius=pw // 2, fill=TRACK)
        fh = (bottom - top) * (mood / 5) * grow
        if fh > 4:
            # vertical magenta gradient clipped to the rounded pill
            grad = Image.new("RGB", (pw, int(fh) + 2))
            gd = ImageDraw.Draw(grad)
            for yy in range(grad.height):
                gd.line([0, yy, pw, yy],
                        fill=lerp((240, 171, 252), DEEP, yy / max(grad.height - 1, 1)))
            mask = Image.new("L", grad.size, 0)
            ImageDraw.Draw(mask).rounded_rectangle(
                [0, 0, pw - 1, grad.height - 1], radius=pw // 2, fill=255)
            img.paste(grad, (int(cx - pw / 2), int(bottom - fh)), mask)
            d = ImageDraw.Draw(img, "RGBA")
        ry = bottom - (min(sleep, 14) / 14) * (bottom - top) * grow
        d.ellipse([cx - 8, ry - 8, cx + 8, ry + 8], fill=BG, outline=TEXT, width=3)
        if sym:
            d.ellipse([cx - 6, top - 26, cx + 6, top - 14], fill=ORANGE)
        d.text((cx - 6, top - 52), str(mood), font=font(17, True), fill=TEXT)
        d.text((cx - 20, bottom + 12), date, font=font(14), fill=MUTED)
        if mile:
            d.text((cx - 8, bottom + 36), "★", font=font(18), fill=YELLOW)
    d.text((48, 722), "Local only on 127.0.0.1 · fictional demo · does not replace a pediatrician",
           font=font(16), fill=MUTED)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame().save(ASSETS / "print.png")
    frames = []
    for i in range(10):  # pills grow
        frames.append(draw_frame(grow=(i + 1) / 10))
    for i in range(len(DAYS)):  # highlight walks the days
        frames.append(draw_frame(highlight=i))
    frames += [draw_frame()] * 4
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=140, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif",
          f"({len(frames)} frames)")


if __name__ == "__main__":
    main()
