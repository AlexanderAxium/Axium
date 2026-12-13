#!/usr/bin/env python3
"""Mount the REAL Dialo conversation on a chroma-green phone screen of a generated night scene.

Usage: /usr/bin/python3 montar.py scene.png conversation.png out.png [--brillo 0.9] [--menta 0.55]

1. Finds the screen: largest connected component of chroma-green pixels.
2. Measures its four corners (extreme points of the hull) and its ratio (height / width).
3. Fits the conversation to that ratio WITHOUT stretching: rows are inserted or removed only in the
   empty band between the last bubble and the input box (plain background color).
4. Warps it with a perspective transform, composites it through the (feathered) screen mask, so the
   notch and the rounded corners of the bezel stay as the model drew them.
5. Despills the bezel edge and turns the saturated chroma glow on the counter into a softer mint glow,
   the color a light chat screen with green bubbles would cast in a dark room.
6. Adds the scene's grain to the screen so it does not look pasted.
Prints the ratio and corners (record them in the notes).
"""
import argparse

import cv2
import numpy as np
from PIL import Image

p = argparse.ArgumentParser()
p.add_argument("escena")
p.add_argument("conversacion")
p.add_argument("salida")
p.add_argument("--brillo", type=float, default=0.9, help="screen brightness factor (night scene: under 1)")
p.add_argument("--menta", type=float, default=0.75, help="how much of the green glow is kept as mint")
p.add_argument("--hueco", type=int, nargs=2, default=[1110, 1320], help="empty band (y0 y1) of the conversation")
a = p.parse_args()

esc = np.array(Image.open(a.escena).convert("RGB")).astype(np.float32)
H, W, _ = esc.shape
r, g, b = esc[..., 0], esc[..., 1], esc[..., 2]

# 1. screen = largest chroma component
verde = ((g > 140) & (g > r + 70) & (g > b + 70)).astype(np.uint8)
n, lab, stats, _ = cv2.connectedComponentsWithStats(verde, 8)
k = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
pant = (lab == k).astype(np.uint8)
pant = cv2.morphologyEx(pant, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
# fill holes (glare spots) inside the screen
cnts, _ = cv2.findContours(pant, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
cnt = max(cnts, key=cv2.contourArea)
lleno = np.zeros_like(pant)
cv2.drawContours(lleno, [cnt], -1, 1, -1)

# 2. corners: extreme points of the hull along the diagonals
hull = cv2.convexHull(cnt).reshape(-1, 2).astype(np.float32)
s, d = hull.sum(1), hull[:, 0] - hull[:, 1]
tl, br = hull[np.argmin(s)], hull[np.argmax(s)]
tr, bl = hull[np.argmax(d)], hull[np.argmin(d)]
quad = np.array([tl, tr, br, bl], np.float32)
c = quad.mean(0)
quad = c + (quad - c) * 1.04          # rounded corners: push out a little, the mask clips the overflow
ancho = (np.linalg.norm(tr - tl) + np.linalg.norm(br - bl)) / 2
alto = (np.linalg.norm(bl - tl) + np.linalg.norm(br - tr)) / 2
ratio = alto / ancho
print(f"pantalla: {ancho:.0f}x{alto:.0f} px, ratio {ratio:.3f}, area {int(lleno.sum())} px")
print("esquinas tl tr br bl:", [tuple(int(v) for v in q) for q in (tl, tr, br, bl)])

# 3. fit the conversation to the ratio by changing only the empty band
conv = np.array(Image.open(a.conversacion).convert("RGB"))
ch, cw, _ = conv.shape
objetivo = int(round(cw * ratio))
y0, y1 = a.hueco
if objetivo > ch:
    fila = conv[y0 + 5:y0 + 6]                        # one background row
    extra = np.repeat(fila, objetivo - ch, axis=0)
    conv = np.concatenate([conv[:y0], extra, conv[y0:]], 0)
elif objetivo < ch:
    quitar = min(ch - objetivo, y1 - y0 - 10)
    conv = np.concatenate([conv[:y0], conv[y0 + quitar:]], 0)
    if conv.shape[0] > objetivo:                      # band too short: crop the bottom margin of the header instead
        conv = conv[conv.shape[0] - objetivo:]
print(f"conversacion {cw}x{ch} -> {conv.shape[1]}x{conv.shape[0]} (sin estirar)")
conv = np.array(Image.fromarray(conv).resize((conv.shape[1] * 2, conv.shape[0] * 2), Image.LANCZOS)).astype(np.float32)
conv *= a.brillo

# 4. warp and composite
src = np.array([[0, 0], [conv.shape[1], 0], [conv.shape[1], conv.shape[0]], [0, conv.shape[0]]], np.float32)
M = cv2.getPerspectiveTransform(src, quad)
war = cv2.warpPerspective(conv, M, (W, H), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE)
war = cv2.GaussianBlur(war, (0, 0), 0.7)              # match the softness of the render
alfa = cv2.dilate(lleno, np.ones((5, 5), np.uint8)).astype(np.float32)
alfa = cv2.GaussianBlur(alfa, (0, 0), 1.2)[..., None]
out = esc * (1 - alfa) + war * alfa

# 5a. despill the bezel ring
anillo = (cv2.dilate(lleno, np.ones((31, 31), np.uint8)) > 0) & (alfa[..., 0] < 0.98)
R, G, B = out[..., 0], out[..., 1], out[..., 2]
G[anillo] = np.minimum(G[anillo], (R[anillo] + B[anillo]) / 2 + 10)
# 5b. the chroma glow outside the screen becomes a softer mint glow
fuera = alfa[..., 0] < 0.5
exceso = np.clip(G - np.maximum(R, B), 0, None) * fuera
base_g = G - exceso
menta = np.array([0.42, 1.0, 0.62], np.float32) * a.menta
out[..., 0] = R + exceso * menta[0]
out[..., 1] = base_g + exceso * menta[1]
out[..., 2] = B + exceso * menta[2]

# 6. grain on the screen, measured from a flat dark area of the scene
gris = cv2.cvtColor(esc.astype(np.uint8), cv2.COLOR_RGB2GRAY).astype(np.float32)
ruido = gris - cv2.GaussianBlur(gris, (0, 0), 2)
sigma = float(np.clip(np.median(np.abs(ruido)) * 1.4826, 1.8, 6.0))
rng = np.random.default_rng(7)
grano = cv2.GaussianBlur(rng.normal(0, sigma, (H, W)).astype(np.float32), (0, 0), 0.6)[..., None]
out = out + grano * alfa
print(f"grano sigma {sigma:.2f}")

Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(a.salida)
np.save(a.salida.replace(".png", "-mascara.npy"), lleno)
print("ok", a.salida)
