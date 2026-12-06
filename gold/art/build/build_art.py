"""Build reusable plate assets from the engraved artwork."""
import sys
import numpy as np
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
art = Image.open(src).convert('RGB')
A = np.array(art).astype(float)
W, H = art.size
S = 128          # corner slice
BAND = 66        # frame band depth (outer blue + engraved border)

def blue_alpha(px):
    r, g, b = px[..., 0], px[..., 1], px[..., 2]
    blue = (b > r + 40) & (b > 170) & (g > 150)
    return np.where(blue, 0.0, 1.0)

def rgba(arr, alpha):
    a = np.dstack([arr, np.clip(alpha, 0, 1) * 255]).astype(np.uint8)
    return Image.fromarray(a, 'RGBA')

# ---------- frame 9-slice source ----------
def corner(x0, y0, flipx=False):
    c = A[y0:y0 + S, x0:x0 + S].copy()
    if flipx:
        c = c[:, ::-1]
    yy, xx = np.mgrid[0:S, 0:S]
    d = np.hypot(xx - 30, yy - 30)
    radial = np.clip((128 - d) / 30, 0, 1)           # fade the lace beyond the scroll
    band = ((xx < BAND) | (yy < BAND)).astype(float)
    inner = np.clip((S - 1 - yy) / 22, 0, 1) * np.clip((S - 1 - xx) / 22, 0, 1)   # fully clear at the slice edges
    alpha = np.maximum(radial * inner, band) * blue_alpha(c)
    return c, alpha

top = A[0:S, 285:317].copy()
ty = np.mgrid[0:S, 0:32][0]
topa = np.where(ty < BAND, 1.0, 0.0) * blue_alpha(top)
left = A[655:687, 0:S].copy()
lx = np.mgrid[0:32, 0:S][1]
lefta = np.where(lx < BAND, 1.0, 0.0) * blue_alpha(left)

def seam(c, a):
    # near the slice edges, fade the corner into the plain edge strips so the joins don't show
    yy, xx = np.mgrid[0:S, 0:S]
    J0 = 92
    wy = np.clip((yy - J0) / (S - J0), 0, 1)          # 0 at J0, 1 at slice bottom
    wx = np.clip((xx - J0) / (S - J0), 0, 1)
    lstrip = np.tile(left[:1], (S, 1, 1))[:, :S]      # one row of the left edge, repeated down
    lstrip_a = np.tile(lefta[:1], (S, 1))
    tstrip = np.tile(top[:, :1], (1, S, 1))
    tstrip_a = np.tile(topa[:, :1], (1, S))
    m = (xx < BAND) & (wy > 0)
    c[m] = c[m] * (1 - wy[m, None]) + lstrip[m] * wy[m, None]; a[m] = a[m] * (1 - wy[m]) + lstrip_a[m] * wy[m]
    m = (yy < BAND) & (wx > 0)
    c[m] = c[m] * (1 - wx[m, None]) + tstrip[m] * wx[m, None]; a[m] = a[m] * (1 - wx[m]) + tstrip_a[m] * wx[m]
    return c, a

tl, tla = seam(*corner(0, 0))
tr, tra = corner(W - S, 0, flipx=True)               # mirror so the seam fix applies the same way
tr, tra = seam(tr, tra)
tr, tra = tr[:, ::-1], tra[:, ::-1]

F = 2 * S + 32
frame = np.zeros((F, F, 3)); fa = np.zeros((F, F))
def put(arr, a, x, y):
    h, w = a.shape
    frame[y:y + h, x:x + w] = arr; fa[y:y + h, x:x + w] = a
put(tl, tla, 0, 0)
put(tr, tra, S + 32, 0)
put(tl[::-1], tla[::-1], 0, S + 32)
put(tr[::-1], tra[::-1], S + 32, S + 32)
put(top, topa, S, 0)
put(top[::-1], topa[::-1], S, S + 32)
put(left, lefta, 0, S)
put(left[:, ::-1], lefta[:, ::-1], S + 32, S)
rgba(frame, fa).save(f'{out}/frame.png', optimize=True)

# ---------- plaque 3-slice (ink kept, paper made transparent) ----------
PAPER = np.array([247, 232, 205.0])
def inked(x0, x1, y0=910, y1=975, box=None):
    c = A[y0:y1, x0:x1].copy()
    d = np.linalg.norm(c - PAPER, axis=2)
    alpha = np.clip((d - 34) / 55, 0, 1)
    if box:
        bx0, bx1, by0, by1 = box
        yy, xx = np.mgrid[y0:y1, x0:x1]
        inside = (xx >= bx0) & (xx <= bx1) & (yy >= by0) & (yy <= by1)
        alpha = np.where(inside, 1.0, alpha)
    return rgba(c, alpha)
BOX = (583, 908, 916, 966)
inked(435, 600, box=BOX).save(f'{out}/plaque-l.png', optimize=True)
inked(722, 732, box=BOX).save(f'{out}/plaque-m.png', optimize=True)
inked(898, 1056, box=BOX).save(f'{out}/plaque-r.png', optimize=True)

# ---------- bell ----------
inked(205, 300, 762, 880).save(f'{out}/bell.png', optimize=True)

