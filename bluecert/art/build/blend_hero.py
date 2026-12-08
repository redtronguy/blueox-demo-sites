"""Make the hero artwork blend into the certificate paper.

The source images sit on their own tan parchment with a dark vignette, which
reads as a separate photo pasted on the page. This script:
  1. estimates the parchment colour across the image (a smooth surface fitted
     to the paper showing in the margins, so the vignette is captured),
  2. turns pixels that match that parchment white, and divides everything
     else by the page's paper colour so multiply gives the original colour back,
  3. feathers the outer edges to white.
The page then draws the result with `mix-blend-mode: multiply`, so white
vanishes and the page's own paper and guilloche show through around the art.

Usage: python3 blend_hero.py SRC OUT [inner_ellipse_rx inner_ellipse_ry]
"""
import sys
import numpy as np
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
rx = float(sys.argv[3]) if len(sys.argv) > 3 else 0.36   # half-width of the emblem, as a fraction of width
ry = float(sys.argv[4]) if len(sys.argv) > 4 else 0.46

im = np.asarray(Image.open(src).convert("RGB")).astype(np.float64)
h, w, _ = im.shape
yy, xx = np.mgrid[0:h, 0:w]
u, v = xx / (w - 1) * 2 - 1, yy / (h - 1) * 2 - 1   # -1..1

def smooth_(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)

# 1. paper samples: grid cells outside the emblem ellipse, bright percentile per cell
cell = max(8, min(w, h) // 48)
pts, vals = [], []
for y0 in range(0, h - cell + 1, cell):
    for x0 in range(0, w - cell + 1, cell):
        cu = (x0 + cell / 2) / (w - 1) * 2 - 1
        cv = (y0 + cell / 2) / (h - 1) * 2 - 1
        if (cu / (rx * 2)) ** 2 + (cv / (ry * 2)) ** 2 < 1:
            continue
        blk = im[y0:y0 + cell, x0:x0 + cell].reshape(-1, 3)
        lum = blk.mean(1)
        sel = blk[lum >= np.percentile(lum, 70)]   # skip sketch lines
        pts.append((cu, cv)); vals.append(sel.mean(0))
pts, vals = np.array(pts), np.array(vals)

def basis(a, b):
    return np.stack([np.ones_like(a), a, b, a * a, a * b, b * b, a * a * b * b], -1)

A = basis(pts[:, 0], pts[:, 1])
coef, *_ = np.linalg.lstsq(A, vals, rcond=None)
paper = basis(u, v) @ coef
paper = np.clip(paper, 60, 255)

# 2. parchment -> white; artwork keeps its colour once multiplied onto the page paper
PAGE = np.array([248.0, 239.0, 219.0])            # the plate's paper (#f8efdb), see .eplate
dist = np.sqrt(((im - paper) ** 2).sum(-1))
lighter = (im.mean(-1) > paper.mean(-1))          # paper highlights count as paper
paperness = 1 - smooth_(14, 52, dist)
paperness = np.where(lighter, np.maximum(paperness, 1 - smooth_(30, 90, dist)), paperness)
# inside the emblem only near-exact parchment goes, so light colours (gloves, shirt) keep their tint
inside = 1 - smooth_(0.85, 1.0, np.sqrt((u / (rx * 2)) ** 2 + (v / (ry * 2)) ** 2))
paperness = paperness * (1 - inside) + (1 - smooth_(6, 22, dist)) * inside
art = np.clip(im / PAGE * 255.0, 0, 255)
flat = art + (255 - art) * paperness[..., None]

# 3. feather the edges to white (rounded-rectangle falloff)
def smooth(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)
edge = np.minimum.reduce([xx, w - 1 - xx, yy, h - 1 - yy]) / min(w, h)
wgt = smooth(0.0, 0.16, edge)
flat = 255 - (255 - flat) * wgt[..., None]

Image.fromarray(flat.round().astype(np.uint8)).save(out, quality=88, method=6)
print(out, f"{len(pts)} paper samples")
