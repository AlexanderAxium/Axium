#!/usr/bin/env python3
"""Contact sheet: rows of 5 cells at the real card width (390 px). Usage: hoja.py out.jpg title  label=path ..."""
import sys
from PIL import Image, ImageDraw, ImageFont
out, title, items = sys.argv[1], sys.argv[2], [a.split("=", 1) for a in sys.argv[3:]]
CW, CH, G, LBL, TOP = 390, 292, 14, 22, 34
cols = 5
rows = []
row = []
for lab, p in items:
    if lab == "|":
        rows.append(row); row = []; continue
    row.append((lab, p))
    if len(row) == cols:
        rows.append(row); row = []
if row: rows.append(row)
W = G + cols * (CW + G); H = TOP + len(rows) * (CH + LBL + G)
sheet = Image.new("RGB", (W, H), (245, 244, 240))
d = ImageDraw.Draw(sheet)
try:
    f = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 13); ft = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 15)
except Exception:
    f = ft = ImageFont.load_default()
d.text((G, 10), title, fill=(30, 30, 30), font=ft)
for r, rw in enumerate(rows):
    for c, (lab, p) in enumerate(rw):
        x = G + c * (CW + G); y = TOP + r * (CH + LBL + G)
        im = Image.open(p).convert("RGB"); im = im.resize((CW, CH), Image.LANCZOS)
        sheet.paste(im, (x, y)); d.text((x, y + CH + 4), lab, fill=(60, 60, 60), font=f)
sheet.save(out, quality=88)
