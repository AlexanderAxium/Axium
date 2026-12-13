#!/usr/bin/env python3
"""source.png -> finales/portada-<slug>.jpg at 1600x1200, JPEG 82 progressive. Usage: finalizar.py source slug"""
import os, sys
from PIL import Image
src, slug = sys.argv[1], sys.argv[2]
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
im = Image.open(src).convert("RGB").resize((1600, 1200), Image.LANCZOS)
out = os.path.join(here, "finales", f"portada-{slug}.jpg")
im.save(out, quality=82, progressive=True, optimize=True)
print(out, os.path.getsize(out) // 1024, "KB")
