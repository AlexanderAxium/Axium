"""Brand background + composite for the close-up laptop cover. No AI: everything is drawn.

Usage:
  python fondo_marca.py <laptop_rgba.png> <mark_rgba.png> <out.jpg> <bg_hex> <accent_hex>
         [--pattern holes|court|waves|dots|grid|diamonds|bars] [--mark-h 0.80] [--mark-x 0.25] [--mark-y -0.08]

After the reference Alexander chose (Corsearch card, 2026-12-13): dark field, a brand pattern lit at
its edges on the left, the brand mark huge and cropped behind the device, a few dashed guide lines.
Only the mark's alpha is used: it is recoloured with the accent. The pattern says what the brand does
(holes = padel racket, court = tennis court, waves = sound, bars = charts...).
"""

import argparse

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

ap = argparse.ArgumentParser()
ap.add_argument("laptop")
ap.add_argument("mark")
ap.add_argument("out")
ap.add_argument("bg")
ap.add_argument("acc")
ap.add_argument("--pattern", default="holes")
ap.add_argument("--mark-h", type=float, default=0.80)
ap.add_argument("--mark-x", type=float, default=0.25)
ap.add_argument("--mark-y", type=float, default=-0.08)
ap.add_argument("--mark-top", type=float, default=0.86, help="mark brightness at its top")
ap.add_argument("--width", type=float, default=1.0, help="canvas width / height; 1.5 = 3:2. The laptop keeps its place on the right and the field grows to the left")
A = ap.parse_args()
S = 2400
W = int(S * A.width)
OFF = W - S  # pixels added on the left


def rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))


bg, acc = np.array(rgb(A.bg), float), np.array(rgb(A.acc), float)
yy, xx = np.mgrid[0:S, 0:W].astype(float) / S
xx -= OFF / S  # square coordinates: the laptop area keeps 0..1, the extension is negative

# 1. field: brand colour, darker towards the corners and the bottom
d = np.sqrt((xx - 0.62) ** 2 * 1.1 + (yy - 0.38) ** 2)
shade = np.clip(1.05 - d * 1.05, 0.18, 1.0)[..., None]
img = Image.fromarray(np.clip(bg * shade * 0.9, 0, 255).astype(np.uint8))

# 2. pattern: dark shapes (fill) + accent-lit edges (rims), visible on the left and fading right
fill = Image.new("L", (W, S), 0)
rims = Image.new("L", (W, S), 0)
fd, rd = ImageDraw.Draw(fill), ImageDraw.Draw(rims)
P = A.pattern
if P in ("holes", "dots"):
    step, rad = (74, 25) if P == "holes" else (58, 7)
    for j, y in enumerate(range(-step, S + step, int(step * 0.866))):
        off = step / 2 if j % 2 else 0
        for x in np.arange(-step + off, W + step, step):
            fd.ellipse((x - rad, y - rad, x + rad, y + rad), fill=255)
            if P == "holes":
                rd.arc((x - rad, y - rad, x + rad, y + rad), start=250, end=40, fill=255, width=4)
            else:
                rd.ellipse((x - rad, y - rad, x + rad, y + rad), fill=110)
elif P == "court":  # tennis court lines in plan view, repeated
    for x0 in range(-600, W, 1100):
        for y0 in range(-300, S, 1500):
            w, h = 900, 1300
            for box in ((x0, y0, x0 + w, y0 + h), (x0 + 110, y0, x0 + w - 110, y0 + h)):
                rd.rectangle(box, outline=255, width=6)
            rd.line((x0 + 110, y0 + 340, x0 + w - 110, y0 + 340), fill=255, width=6)
            rd.line((x0 + 110, y0 + h - 340, x0 + w - 110, y0 + h - 340), fill=255, width=6)
            rd.line((x0 + w / 2, y0 + 340, x0 + w / 2, y0 + h - 340), fill=255, width=6)
            rd.line((x0 - 40, y0 + h / 2, x0 + w + 40, y0 + h / 2), fill=255, width=10)
elif P == "waves":  # concentric sound rings coming from the lower left
    for r in range(120, 3200, 64):
        rd.ellipse((-0.15 * S - r, 1.05 * S - r, -0.15 * S + r, 1.05 * S + r), outline=255, width=5)  # anchored to the canvas edge
elif P == "grid":
    for v in range(0, W, 96):
        rd.line((v, 0, v, S), fill=150, width=2)
        rd.line((0, v, W, v), fill=150, width=2)
    for v in range(0, W, 96 * 4):
        for u in range(0, S, 96 * 4):
            rd.rectangle((v - 5, u - 5, v + 5, u + 5), fill=255)
elif P == "diamonds":
    step = 150
    for j, y in enumerate(range(-step, S + step, step // 2)):
        off = step / 2 if j % 2 else 0
        for x in np.arange(-step + off, W + step, step):
            h = 46
            rd.polygon([(x, y - h), (x + h, y), (x, y + h), (x - h, y)], outline=255, width=4)
elif P == "bars":  # rising bar chart, like an occupancy report
    x, rng = 40, np.random.default_rng(3)
    while x < W:
        h = int(S * (0.15 + 0.55 * rng.random()))
        rd.rectangle((x, S - h, x + 70, S), outline=255, width=5)
        x += 118
fade = np.clip(1.15 - xx * 1.9, 0, 1) * np.clip(0.25 + yy * 1.1, 0, 1)
fade_img = Image.fromarray((fade * 255).astype(np.uint8))
fill = ImageChops.multiply(fill, fade_img)
rims = ImageChops.multiply(rims.filter(ImageFilter.GaussianBlur(1.2)), fade_img)
img = Image.composite(Image.new("RGB", (W, S), tuple(int(c * 0.18) for c in bg)), img, fill.point(lambda v: int(v * 0.75)))
img = Image.composite(Image.new("RGB", (W, S), tuple(int(c) for c in acc)), img, rims.point(lambda v: int(v * 0.32)))

# 3. the brand mark: huge, cropped, gradient-shaded, slightly out of focus, with glow
icon = Image.open(A.mark).convert("RGBA")
H = int(S * A.mark_h)
icon = icon.resize((max(1, int(icon.width * H / icon.height)), H), Image.LANCZOS)
a = icon.split()[3]
gy = np.linspace(A.mark_top, 0.2, H)[:, None] * np.ones((1, icon.width))
gx = np.linspace(0.75, 1.0, icon.width)[None, :]
mark = Image.fromarray(np.clip((gy * gx)[..., None] * acc, 0, 255).astype(np.uint8)).convert("RGBA")
mark.putalpha(a)
layer = Image.new("RGBA", (W, S), (0, 0, 0, 0))
layer.paste(mark, (OFF + int(S * A.mark_x), int(S * A.mark_y)), mark)
glow = layer.filter(ImageFilter.GaussianBlur(90))
glow.putalpha(glow.split()[3].point(lambda v: int(v * 0.55)))
base = img.convert("RGBA")
base.alpha_composite(glow)
base.alpha_composite(layer.filter(ImageFilter.GaussianBlur(5)))

# 4. dashed guide lines
dl = ImageDraw.Draw(base)
for x in [OFF + int(S * f) for f in (0.22, 0.86)] + ([int(OFF * 0.45)] if OFF else []):
    for y in range(0, S, 46):
        dl.line((x, y, x, y + 22), fill=(255, 255, 255, 30), width=3)
for x in range(0, W, 46):
    dl.line((x, int(S * 0.27), x + 22, int(S * 0.27)), fill=(255, 255, 255, 26), width=3)

# 5. laptop with a soft contact shadow
lap = Image.open(A.laptop).convert("RGBA")
if abs(lap.width / lap.height - W / S) < 0.01:  # rendered for this frame: fills it
    lap, at = lap.resize((W, S), Image.LANCZOS), 0
else:  # square close-up: keeps its place on the right
    lap, at = lap.resize((S, S), Image.LANCZOS), OFF
sh = lap.split()[3].filter(ImageFilter.GaussianBlur(60)).point(lambda v: int(v * 0.65))
base.paste(Image.new("RGBA", lap.size, (0, 0, 0, 255)), (at - 40, 50), sh)
base.alpha_composite(lap, dest=(at, 0))

# 6. vignette and fine grain
cx = np.mgrid[0:S, 0:W][1].astype(float) / W
v = np.clip(1.0 - (np.sqrt((cx - 0.5) ** 2 * A.width**2 + (yy - 0.5) ** 2) - 0.45 * A.width**0.5) * 0.9, 0.55, 1.0)[..., None]
arr = np.array(base.convert("RGB"), float) * v
arr += np.random.default_rng(7).normal(0, 3.2, arr.shape[:2])[..., None]
out = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
out.save(A.out, quality=88, subsampling=0)
print("saved", A.out, out.size)
