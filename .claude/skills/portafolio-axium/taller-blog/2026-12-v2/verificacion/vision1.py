#!/usr/bin/env python3
"""Single-image check with macOS Vision: readable text (OCR) and faces (rectangles + landmarks).
Usage: python3 vision1.py img1 [img2 ...]   -> one line per image; exit 1 if any text or face."""
import os, sys
sys.path.insert(0, os.path.expanduser("~/.claude/skills/creator/herramientas/imagen"))
from comun import ocr, vision  # noqa
import Vision  # noqa

bad = 0
for p in sys.argv[1:]:
    t = [x for x in ocr(p) if x["conf"] >= 0.3]
    r1 = Vision.VNDetectFaceRectanglesRequest.alloc().init()
    vision(p, r1)
    faces = [(round(o.boundingBox().size.width, 3), round(float(o.confidence()), 2)) for o in (r1.results() or [])]
    print(f"{os.path.basename(p)}: texto={len(t)} {[ (x['texto'], round(x['conf'],2)) for x in t][:8]} caras={len(faces)} {faces}")
    bad |= bool(t or faces)
sys.exit(1 if bad else 0)
