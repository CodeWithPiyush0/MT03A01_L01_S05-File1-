"""The sweet box's front wall made lower (user 2026-12-15: "add the front part of box just reduce the height of it", with
their picture: the gold rim, one row of dots, the rounded foot).

python tools/short_front.py

box3_front.webp: its band has three rows of dots (centres at y 671, 737, 803 of 900; 66 apart). The rows from midway after the
1st (704) to as far after the 3rd (836) are taken out - the rim, the 1st row and the rounded foot stay, 132 px (66 box px)
lower. The piece below the cut is stretched across a little (about its middle) so the front's leaning sides run on without a
step, and the two pieces are blended over 16 rows at the join (plain pink there). box2_ribbon.webp: the same rows out of its
band down the front (straight - no stretch), so the wrapped box's ribbon still ends at its foot. Both stay 2080 x 900.
Writes assets/game/box6_front.webp and box6_ribbon.webp.
"""
import os
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
G = os.path.join(ROOT, "assets", "game")
YA, YB, W = 704, 836, 8      # the cut: rows YA..YB go; the join blended over YA-W..YA+W
CX = 1040.5                  # the box's middle (its sides at 22 / 2059)


def load(name):
    im = np.array(Image.open(os.path.join(G, name)).convert("RGBA")).astype(np.float64)
    im[..., :3] *= im[..., 3:4] / 255.0                         # premultiplied, for the resampling
    return im


def save(im, name):
    a = im[..., 3:4]
    rgb = np.where(a > 0, im[..., :3] * 255.0 / np.maximum(a, 1e-6), 0)
    out = np.concatenate([np.clip(rgb, 0, 255), np.clip(a, 0, 255)], axis=2).round().astype(np.uint8)
    Image.fromarray(out, "RGBA").save(os.path.join(G, name), "WEBP", quality=90, method=6)


def edges(im, y):
    xs = np.where(im[y, :, 3] > 128)[0]
    return xs.min(), xs.max()


def stretch(rows, k):
    """each row widened k times about CX (linear resampling)"""
    w = rows.shape[1]; x = np.arange(w, dtype=np.float64); src = CX + (x - CX) / k
    out = np.empty_like(rows)
    for y in range(rows.shape[0]):
        for c in range(4):
            out[y, :, c] = np.interp(src, x, rows[y, :, c], left=0, right=0)
    return out


def shorten(im, k):
    h = im.shape[0]
    low = im[YB - W:]                                          # from W rows above YB to the bottom
    if k != 1:
        low = stretch(low, k)
    out = np.zeros_like(im)
    out[:YA - W] = im[:YA - W]
    t = (np.arange(2 * W) + .5) / (2 * W)
    out[YA - W:YA + W] = im[YA - W:YA + W] * (1 - t)[:, None, None] + low[:2 * W] * t[:, None, None]
    n = low.shape[0] - 2 * W
    out[YA + W:YA + W + n] = low[2 * W:]
    assert YA + W + n == h - (YB - YA)
    return out


front = load("box3_front.webp")
(ua, ub), (la, lb) = edges(front, YA), edges(front, YB)
k = (ub - ua) / (lb - la)
save(shorten(front, k), "box6_front.webp")
save(shorten(load("box2_ribbon.webp"), 1), "box6_ribbon.webp")
print(f"front: sides at the cut {ua}-{ub} (above) / {la}-{lb} (below) -> the lower piece x{k:.4f}; foot {(860 - (YB - YA)) / 2:.0f} box px")
