#!/bin/bash
# The whole cover series: one Blender render per site (real capture on the screen), then the brand background.
# Usage: estudio3d/serie.sh [key ...]   (run from taller-mockups/2026-12)
set -e
CAM="-2.05,-3.95,0.75,21"
PY=~/.venvs/rembg/bin/python
# key | dark field | accent | pattern
# key | dark field | accent | pattern | overrides (placement tuned by eye; later flags win)
SERIE="ca|#0a1f3d|#c8f031|court|--mark-y 0.03 --mark-x 0.50
vav|#2a1638|#b48ad8|dots|--mark-h 0.34 --mark-x 0.64 --mark-y 0.0 --mark-top 1.0
tla|#2e1216|#e79aa0|dots|--mark-h 0.36 --mark-x 0.30 --mark-y 0.02 --mark-top 1.0
vai|#1b1240|#8b6cf6|waves|
apvc|#0f1d3d|#8a7cf5|waves|--mark-y 0.02
qin|#10144a|#ff5a66|grid|--mark-h 0.38 --mark-x 0.52 --mark-y -0.01
rumi|#0b2347|#27b6e8|diamonds|
ghi|#1c2530|#b4c6da|bars|--mark-top 1.0
lumio|#141846|#7b5cf5|dots|--mark-y 0.0"
mkdir -p estudio3d/out/serie
echo "$SERIE" | while IFS='|' read -r k bgc acc pat extra; do
  if [ $# -gt 0 ] && [[ ! " $* " == *" $k "* ]]; then continue; fi
  lap="estudio3d/out/serie/$k-laptop.png"
  [ -f "$lap" ] || blender -b -P estudio3d/laptop_cerca.py -- "$PWD/sitios/$k-pc.png" "$PWD/$lap" "$acc" 160 2400 "$CAM" >/dev/null 2>&1
  # mark box: right-aligned to x=1.12, top at y=-0.08, at most 0.62 wide and 0.80 tall
  read -r mh mx < <($PY -c "
from PIL import Image; w,h=Image.open('marcas/$k.png').size
s=min(0.62/(w/h),0.80); print(round(s,3), round(1.12-s*w/h,3))")
  $PY estudio3d/fondo_marca.py "$lap" "marcas/$k.png" "estudio3d/out/serie/$k-portada.jpg" "$bgc" "$acc" --pattern "$pat" --mark-h "$mh" --mark-x "$mx" --mark-y -0.08 $extra
done
