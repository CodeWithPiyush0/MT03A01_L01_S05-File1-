"""The sweet box's insert, re-shaped from Codex's picture (art_source/sweet_insert/box5_insert.png, 2080 x 900).

python tools/insert_tens_shelf.py <codex insert.png> <out.png> [split_y]

1. the hundreds: its shelf at the back made shallower and its 3 bays deeper - the rows above the old split (384) squeezed
   into Y0..split, the rows below it stretched into split..Y1, each row fitted to the tray's own edges at its new height
   (user 2026-12-10: "make the hundred and tens compartment little bigger as the box added is bigger than compartment");
2. the tens as the hundreds (SME 2026-12-10, their picture of the box): the hundreds' shelf copied across row by row (its
   rounded ends kept, the middle fitted), and the 9 channels shortened in front of it, starting at the same split.
split_y: the first row under the shelf (the bays' / channels' top rim) - 384 in Codex's picture; default 316.
"""
import sys
import numpy as np
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
YS = int(sys.argv[3]) if len(sys.argv) > 3 else 316
S_OLD = 384                  # the split in Codex's picture
Y0, Y1 = 247, 605            # the insert's rows
CS = 256                     # the channels' first row in Codex's picture (under the tray's rim)
H_RANGE, T_RANGE = (60, 1125), (1125, 1680)
M, E = 5, 46                 # margin carried past an edge; the rounded ends kept as they are (3-slice)

im = np.array(Image.open(src).convert("RGBA")).astype(np.float64)
P = im.copy(); P[..., :3] *= P[..., 3:4] / 255.0              # premultiplied
A = im[..., 3]


def edges_raw(y, x0, x1):
    xs = np.where(A[int(y), x0:x1] > 128)[0]
    return (xs.min() + x0, xs.max() + x0) if len(xs) else None


# each tray's sides are straight lines: fitted once (rows clear of the rounded corners), so a row never jumps a pixel
FIT = {}
for rng in (H_RANGE, T_RANGE):
    ys = [y for y in range(262, 592) if edges_raw(y, *rng)]
    L = np.polyfit(ys, [edges_raw(y, *rng)[0] for y in ys], 1); R = np.polyfit(ys, [edges_raw(y, *rng)[1] for y in ys], 1)
    FIT[rng] = (L, R)


def edges(y, x0, x1):
    """the tray's left and right edge at row y (None outside the tray)"""
    if not edges_raw(min(max(y, Y0), Y1 - 1), x0, x1):
        return None
    L, R = FIT[(x0, x1)]
    return (np.polyval(L, y), np.polyval(R, y))


def resample(row, sx, tx, W):
    """row (W, 4); the piecewise-linear map sx -> tx (both increasing); the row's values at the target pixels"""
    xt = np.arange(W, dtype=np.float64)
    xs = np.interp(xt, tx, sx, left=-1e9, right=-1e9)
    ok = xs > -1e8
    res = np.zeros((W, 4))
    for c in range(4):
        res[ok, c] = np.interp(xs[ok], np.arange(row.shape[0]), row[:, c])
    return res, ok


def row_at(img, ys):
    y0 = int(np.floor(ys)); f = ys - y0; y1 = min(y0 + 1, img.shape[0] - 1)
    return img[y0] * (1 - f) + img[y1] * f


def src_y(y):
    """the source row for target row y: the shelf squeezed above the split, the bays stretched below it"""
    if y < YS:
        return Y0 + (y - Y0) * (S_OLD - Y0) / (YS - Y0)
    return S_OLD + (y - YS) * (Y1 - S_OLD) / (Y1 - YS)


def put(dst, y, vals, ok, rng):
    seg = slice(*rng); dst[y, seg][ok[seg]] = vals[seg][ok[seg]]


new = P.copy()
W = P.shape[1]
# 1. the hundreds
new[Y0 - 2:Y1 + 2, H_RANGE[0]:H_RANGE[1]] = 0
for y in range(Y0, Y1):
    ys = src_y(y); s = edges(min(round(ys), Y1 - 3), *H_RANGE); t = edges(min(y, Y1 - 3), *H_RANGE)
    if not s or not t:
        continue
    vals, ok = resample(row_at(P, ys), [s[0] - M, s[1] + M], [t[0] - M, t[1] + M], W)
    put(new, y, vals, ok, H_RANGE)
H = new.copy()               # the new hundreds - the tens' shelf is copied from it
# 2. the tens: the shelf from the (new) hundreds, 3-slice per row
new[Y0 - 2:Y1 + 2, T_RANGE[0]:T_RANGE[1]] = 0
first = next(y for y in range(Y0, Y1) if edges(y, *T_RANGE))
for y in range(Y0, YS):
    h = edges(y, *H_RANGE)
    t = edges(max(y, first + 3), *T_RANGE)
    if not h or not t:
        continue
    vals, ok = resample(H[y], [h[0] - M, h[0] + E, h[1] - E, h[1] + M], [t[0] - M, t[0] + E, t[1] - E, t[1] + M], W)
    put(new, y, vals, ok, T_RANGE)
# ... and the channels: Codex's rows CS..Y1 squeezed into YS..Y1, each row fitted to the tray's edges at its new height
for y in range(YS, Y1):
    ys = CS + (y - YS) * (Y1 - CS) / (Y1 - YS)
    s = edges(min(round(ys), Y1 - 3), *T_RANGE); t = edges(min(y, Y1 - 3), *T_RANGE)
    if not s or not t:
        continue
    vals, ok = resample(row_at(P, ys), [s[0] - M, s[1] + M], [t[0] - M, t[1] + M], W)
    put(new, y, vals, ok, T_RANGE)

a = new[..., 3:4]
rgb = np.where(a > 0, new[..., :3] * 255.0 / np.maximum(a, 1e-6), 0)
Image.fromarray(np.concatenate([np.clip(rgb, 0, 255), np.clip(a, 0, 255)], axis=2).astype(np.uint8), "RGBA").save(out)
print("saved", out, "split", YS)
