#!/usr/bin/env python3
"""Faces and generated text in single images (macOS Vision, no downloads).

Usage: /usr/bin/python3 verificar.py img1.png [img2.png ...] [--pantalla img.png:mask.npy ...]

Per image:
  caras   VNDetectFaceRectanglesRequest on the full image and on 4 overlapping tiles at 2x (small faces).
  texto   VNRecognizeTextRequest (accurate, no language correction) on the full image and on 6 tiles at 2x.
          Text whose box falls inside a mounted screen (--pantalla) is the REAL Dialo conversation composed in code:
          it is listed apart and does not count as generated text.
Exit code 0 only if every image has 0 faces and 0 generated text.
"""
import os
import sys

import numpy as np
from PIL import Image

sys.path.insert(0, os.path.expanduser("~/.claude/skills/creator/herramientas/imagen"))
from comun import ocr, tmp_png, vision  # noqa: E402


def caras(ruta):
    import Vision
    r = Vision.VNDetectFaceRectanglesRequest.alloc().init()
    vision(ruta, r)
    return [(float(o.confidence()), o.boundingBox()) for o in (r.results() or [])]


def tiles(im, nx, ny, esc=2):
    W, H = im.size
    tw, th = W // nx, H // ny
    for j in range(ny):
        for i in range(nx):
            x0, y0 = max(0, i * tw - tw // 6), max(0, j * th - th // 6)
            x1, y1 = min(W, (i + 1) * tw + tw // 6), min(H, (j + 1) * th + th // 6)
            t = im.crop((x0, y0, x1, y1)).resize(((x1 - x0) * esc, (y1 - y0) * esc), Image.LANCZOS)
            yield (x0, y0, x1, y1), t


args = sys.argv[1:]
pantallas = {}
if "--pantalla" in args:
    k = args.index("--pantalla")
    for par in args[k + 1:]:
        img, m = par.rsplit(":", 1)
        pantallas[os.path.abspath(img)] = np.load(m)
    args = args[:k]

fallos = 0
for ruta in args:
    im = Image.open(ruta).convert("RGB")
    W, H = im.size
    mask = pantallas.get(os.path.abspath(ruta))
    nc = len(caras(ruta))
    for _, t in tiles(im, 2, 2):
        nc += len(caras(tmp_png(t)))
    gen, real = [], []
    lecturas = [((0, 0, W, H), x) for x in ocr(ruta)]
    for (x0, y0, x1, y1), t in tiles(im, 3, 2):
        lecturas += [((x0, y0, x1, y1), x) for x in ocr(tmp_png(t))]
    for (x0, y0, x1, y1), x in lecturas:
        if x["conf"] < 0.3 or len(x["texto"].strip()) < 2:
            continue
        cx = x0 + (x["caja"][0] + x["caja"][2]) / 2 * (x1 - x0)
        cy = y0 + (x["caja"][1] + x["caja"][3]) / 2 * (y1 - y0)
        if mask is not None and mask[min(H - 1, int(cy)), min(W - 1, int(cx))]:
            real.append(x["texto"])
        else:
            gen.append((x["texto"], x["conf"], int(cx), int(cy)))
    ok = nc == 0 and not gen
    fallos += 0 if ok else 1
    print(f"{'OK ' if ok else 'MAL'} {os.path.basename(ruta)}: caras {nc} · texto generado {len(gen)}"
          + (f" · texto real en pantalla {len(real)}" if mask is not None else ""))
    for g in gen:
        print("     texto:", g)
sys.exit(1 if fallos else 0)
