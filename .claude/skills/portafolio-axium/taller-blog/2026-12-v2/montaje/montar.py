#!/usr/bin/env python3
"""Mount a REAL screen capture onto the flat chroma-green phone screen of a generated scene.

Usage: python3 montar.py scene.png capture.png out.png [--brillo 0.9] [--desenfoque 0.6] [--tinte 0,0,0]

- Finds the largest green region (#00FF00 key), fits a quadrilateral to its straight edges
  (the corners of a phone are rounded: the quad comes from fitted lines, not extreme points).
- Warps the capture in perspective, filling the width and cropping from the bottom (the top of a
  chat is what identifies it), never stretching it.
- Uses the key itself as the alpha (keeps the rounded corners and any finger in front),
  removes green spill around it and adds a faint glass reflection.
"""
import argparse

import cv2
import numpy as np


def green_key(f):
    b, g, r = f[..., 0], f[..., 1], f[..., 2]
    return np.clip((g - np.maximum(r, b) - 25) / 40, 0, 1)


def fit_quad(mask):
    cnt, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    c0 = max(cnt, key=cv2.contourArea)
    c = c0.reshape(-1, 2).astype(np.float32)
    # 1) rough corners from the convex hull (the phone may lean: a bounding box would mix sides)
    hull = cv2.convexHull(c0)
    eps = 0.02 * cv2.arcLength(hull, True)
    q = cv2.approxPolyDP(hull, eps, True).reshape(-1, 2).astype(np.float32)
    while len(q) > 4:
        eps *= 1.3
        q = cv2.approxPolyDP(hull, eps, True).reshape(-1, 2).astype(np.float32)
    s, d = q.sum(1), q[:, 0] - q[:, 1]
    tl, br, tr, bl = q[np.argmin(s)], q[np.argmax(s)], q[np.argmax(d)], q[np.argmin(d)]

    # 2) contour points near the central 70% of each rough side
    def side(p0, p1):
        v = p1 - p0
        L = np.linalg.norm(v)
        u = v / L
        t = (c - p0) @ u
        dist = np.abs((c - p0) @ np.array([-u[1], u[0]]))
        return c[(t > 0.15 * L) & (t < 0.85 * L) & (dist < 0.04 * L + 6)]

    top, bot, lef, rig = side(tl, tr), side(bl, br), side(tl, bl), side(tr, br)

    def line(pts, vertical):
        if vertical:  # x = a*y + b
            a, b = np.polyfit(pts[:, 1], pts[:, 0], 1)
            return ("v", a, b)
        a, b = np.polyfit(pts[:, 0], pts[:, 1], 1)  # y = a*x + b
        return ("h", a, b)

    def inter(h_, v_):
        _, ah, bh = h_
        _, av, bv = v_
        # y = ah*x + bh ; x = av*y + bv
        yy = (ah * bv + bh) / (1 - ah * av)
        return [av * yy + bv, yy]

    T, B, L, R = line(top, False), line(bot, False), line(lef, True), line(rig, True)
    return np.float32([inter(T, L), inter(T, R), inter(B, R), inter(B, L)])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("scene")
    ap.add_argument("capture")
    ap.add_argument("out")
    ap.add_argument("--brillo", type=float, default=0.9)
    ap.add_argument("--desenfoque", type=float, default=0.6)
    ap.add_argument("--tinte", default="0,0,0", help="B,G,R added to the screen to match ambient light")
    ap.add_argument("--anillo", type=int, default=61, help="despill ring size in px around the screen")
    ap.add_argument("--abajo", type=int, default=0, help="extend the despill this many px BELOW the screen (reflection on the counter)")
    ap.add_argument("--expandir", type=float, default=0.01, help="grow the quad so no green rim is left")
    a = ap.parse_args()

    S = cv2.imread(a.scene)
    h, w = S.shape[:2]
    f = S.astype(np.float32)
    key = green_key(f)
    m = (key > 0.5).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(m)
    i = 1 + np.argmax(st[1:, 4])
    m = (lab == i).astype(np.uint8)
    Q = fit_quad(m)
    ctr = Q.mean(0)
    Q = ctr + (Q - ctr) * (1 + a.expandir)
    qw = (np.linalg.norm(Q[1] - Q[0]) + np.linalg.norm(Q[2] - Q[3])) / 2
    qh = (np.linalg.norm(Q[3] - Q[0]) + np.linalg.norm(Q[2] - Q[1])) / 2

    C = cv2.imread(a.capture)
    ch, cw = C.shape[:2]
    need_h = int(round(cw * qh / qw))
    if need_h <= ch:
        C = C[:need_h]
    else:  # capture too short for the screen: pad the TOP with its first row (status-bar area under the notch)
        C = np.vstack([np.repeat(C[:1], need_h - ch, 0), C])
    ch, cw = C.shape[:2]
    M = cv2.getPerspectiveTransform(np.float32([[0, 0], [cw, 0], [cw, ch], [0, ch]]), Q)
    W = cv2.warpPerspective(C, M, (w, h), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    tint = np.array([float(v) for v in a.tinte.split(",")], np.float32)
    W = W * a.brillo + tint
    if a.desenfoque > 0:
        W = cv2.GaussianBlur(W, (0, 0), a.desenfoque)

    filled = m.copy()
    ff = np.zeros((h + 2, w + 2), np.uint8)
    inv = (1 - filled).astype(np.uint8)
    cv2.floodFill(inv, ff, (0, 0), 0)
    filled = np.maximum(filled, inv)
    core = cv2.erode(filled, np.ones((9, 9)))
    A = np.maximum(cv2.GaussianBlur(key, (0, 0), 0.8), cv2.GaussianBlur(core.astype(np.float32), (0, 0), 1.5))
    A = np.where(cv2.dilate(m, np.ones((7, 7))) > 0, A, 0)[..., None]

    # despill green around the screen (bezel, stand, fingers)
    ring = cv2.dilate(m, np.ones((a.anillo, a.anillo))) > 0
    if a.abajo > 0:  # reflection of the green on the counter: a band under the screen, as wide as the ring
        k = np.ones((a.abajo, a.anillo), np.uint8)
        ring |= cv2.dilate(m, k, anchor=(a.anillo // 2, a.abajo - 1)) > 0
    f2 = f.copy()
    lim = (f[..., 0] + f[..., 2]) / 2 + 8
    f2[..., 1] = np.where(ring, np.minimum(f[..., 1], lim), f[..., 1])
    # the removed green excess comes back as neutral light: the real screen is light, so is its reflection
    exceso = (f[..., 1] - f2[..., 1])[..., None]
    f2 = f2 + exceso * 0.45
    out = f2 * (1 - A) + W * A
    # faint diagonal glass reflection
    yy, xx = np.mgrid[0:h, 0:w]
    d = ((xx - Q[0][0]) / qw + (yy - Q[0][1]) / qh) / 2
    out = out + (255 - out) * (np.clip(1 - d / 0.6, 0, 1) ** 2 * 0.06)[..., None] * (A > 0.5)
    cv2.imwrite(a.out, np.clip(out, 0, 255).astype(np.uint8))
    print("quad", np.round(Q).astype(int).tolist(), "screen px", int(qw), "x", int(qh))


if __name__ == "__main__":
    main()
