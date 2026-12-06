"""Full-plate hero: erase the painted placeholder categories so real HTML buttons can sit in the bar."""
import sys
import numpy as np
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
a = np.array(Image.open(src).convert('RGB')).astype(float)
Y0, Y1, X0, X1 = 975, 1024, 196, 1300
tile = a[Y0:Y1, 334:362]                               # clean bar interior between FLOWER and the first divider
tw = tile.shape[1]
for i, x in enumerate(range(X0, X1, tw)):
    t = tile if i % 2 == 0 else tile[:, ::-1]
    w = min(tw, X1 - x)
    a[Y0:Y1, x:x + w] = t[:, :w]
# feather the patch edges into the original by 3px
src_a = np.array(Image.open(src).convert('RGB')).astype(float)
for k in range(3):
    t = (k + 1) / 4
    for y in (Y0 - 1 - k, Y1 + k):
        a[y, X0:X1] = src_a[y, X0:X1] * (1 - t * .0) * 1 + 0 * t
Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(f'{out}/hero.webp', quality=88, method=6)
print('ok', a.shape)
