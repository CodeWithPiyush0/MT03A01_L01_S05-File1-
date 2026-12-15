"""The sweet box laid out again (user 2026-12-15, their picture of the box): the hundreds in 2 bays (a box of 100 in each,
stacked up to 3 high: 6 at most), the tens in 9 wider channels, the ones in 9 cups in one column - made from Codex's own art.

python tools/box_layout.py [preview.png]

1. assets/game/box7_back.webp - box4_back with its two gold dividers moved as in the picture: the hundreds | tens one 65 px
   (32.5 box px) to the left, the tens | ones one 100 px (50 box px) to the right. Each row is re-sampled piecewise: a
   divider and its rounded corners move whole (PR px each side of it), the floors between them are squeezed / stretched.
2. assets/game/box7_insert.webp - Codex's insert (art_source/sweet_insert/box5_insert.png), re-shaped to fit:
   - the hundreds: its outer two bays (the middle one dropped), each wider, as deep as the tray (the shelf behind them gone:
     the rows under the bays' top rim stretched down);
   - the tens: its 9 full-depth channels, wider (each row stretched to the new floor);
   - the ones: its tray with the cups taken out (each row filled across them), narrower; 9 of its cups, a little smaller,
     in one column down the middle.
The numbers the game needs (the trays' edges, the cups) are printed for app.js (HTO_SWEETS: FL, the ones' cups).
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
G = ROOT / "assets" / "game"
SRC_BACK, SRC_INS = G / "box4_back.webp", ROOT / "art_source" / "sweet_insert" / "box5_insert.png"
DH, DT = -65, 100            # the dividers' moves (image px; the box art is 2x the box's own px)
PR = 50                      # a divider moved whole: its middle +- PR
M = 5                        # margin carried past a tray's edge


def load(p):
    im = np.array(Image.open(p).convert("RGBA")).astype(np.float64)
    im[..., :3] *= im[..., 3:4] / 255.0                       # premultiplied
    return im


def save(P, p):
    a = P[..., 3:4]
    rgb = np.where(a > 0, P[..., :3] * 255.0 / np.maximum(a, 1e-6), 0)
    out = np.concatenate([np.clip(rgb, 0, 255), np.clip(a, 0, 255)], axis=2).round().astype(np.uint8)
    Image.fromarray(out, "RGBA").save(p, "WEBP", quality=90, method=6)


def remap(row, sx, tx):
    """row (W, 4); the piecewise-linear map source x sx -> target x tx (both increasing); the target row and where it is set"""
    W = row.shape[0]
    xs = np.interp(np.arange(W, dtype=np.float64), tx, sx, left=np.nan, right=np.nan)
    ok = ~np.isnan(xs)
    res = np.zeros((W, 4))
    for c in range(4):
        res[ok, c] = np.interp(xs[ok], np.arange(W), row[:, c])
    return res, ok


def row_at(img, ys):
    y0 = int(np.floor(ys)); f = ys - y0; y1 = min(y0 + 1, img.shape[0] - 1)
    return img[y0] * (1 - f) + img[y1] * f


# ---- 1. the back: the dividers moved ----
B = load(SRC_BACK)
W = B.shape[1]
ch = lambda y: 1122 + 0.0125 * (y - 200)       # the hundreds | tens divider's middle (measured on box4_back)
ct = lambda y: 1663 + 0.0825 * (y - 200)       # the tens | ones divider's middle
rw = lambda y: 1885 + 0.2375 * (y - 200)       # the right wall's inner edge
NB = B.copy()
for y in range(176, 656):                      # the top gold bar's middle (y 176) to the front rim (y 655): rows even along x there
    sx = [0, 500, ch(y) - PR, ch(y) + PR, ct(y) - PR, ct(y) + PR, rw(y) - 25, W - 1]
    tx = [0, 500, ch(y) - PR + DH, ch(y) + PR + DH, ct(y) - PR + DT, ct(y) + PR + DT, rw(y) - 25, W - 1]
    NB[y], _ = remap(B[y], sx, tx)
save(NB, G / "box7_back.webp")

# ---- 2. the insert ----
I = load(SRC_INS)
A = I[..., 3]
H_R, T_R, O_R = (60, 1125), (1125, 1680), (1680, 2000)
Y0, Y1 = 246, 606


def edges_raw(y, x0, x1):
    xs = np.where(A[int(y), x0:x1] > 128)[0]
    return (xs.min() + x0, xs.max() + x0) if len(xs) else None


FIT = {}
for rng in (H_R, T_R, O_R):                    # each tray's sides are straight lines (fitted clear of the rounded corners)
    ys = [y for y in range(262, 592) if edges_raw(y, *rng)]
    FIT[rng] = (np.polyfit(ys, [edges_raw(y, *rng)[0] for y in ys], 1), np.polyfit(ys, [edges_raw(y, *rng)[1] for y in ys], 1))
ed = lambda rng, y: (np.polyval(FIT[rng][0], y), np.polyval(FIT[rng][1], y))
has = lambda rng, y: edges_raw(min(max(y, Y0), Y1 - 1), *rng) is not None
NEW = {"h": lambda y: (ed(H_R, y)[0], ed(H_R, y)[1] + DH),      # the new trays' edges at row y
       "t": lambda y: (ed(T_R, y)[0] + DH, ed(T_R, y)[1] + DT),
       "o": lambda y: (ed(O_R, y)[0] + DT, ed(O_R, y)[1])}
NI = np.zeros_like(I)


def put(y, vals, ok, x0, x1):
    seg = slice(x0, x1); NI[y, seg][ok[seg]] = vals[seg][ok[seg]]


# the hundreds: rows under the bays' top rim stretched (the shelf gone); the outer two bays, each from the tray's edge to a ridge
def h_src_y(y):
    if y < 266: return y                                   # the tray's top rim
    if y < 315: return 370 + (y - 266)                     # the bays' top rim and inner shadow, as drawn
    if y < 582: return 419 + (y - 315) * (582 - 419) / (582 - 315)   # the bays' floor, deeper
    return y                                               # their lit front and the tray's front rim


c1 = lambda ys: 456 - 0.107 * (ys - 420)       # the ridges between Codex's 3 bays (their middles)
c2 = lambda ys: 777 - 0.014 * (ys - 420)
for y in range(Y0, Y1):
    ys = h_src_y(y)
    if not has(H_R, round(ys)):
        continue
    row = row_at(I, ys); Ls, Rs = ed(H_R, ys); Lt, Rt = NEW["h"](y)
    if y < 266:
        E = 46
        vals, ok = remap(row, [Ls - M, Ls + E, Rs - E, Rs + M], [Lt - M, Lt + E, Rt - E, Rt + M])
    else:
        E, m = 30, (Lt + Rt) / 2
        vL, oL = remap(row, [Ls - M, Ls + E, c1(ys) - E, c1(ys)], [Lt - M, Lt + E, m - E, m])
        vR, oR = remap(row, [c2(ys), c2(ys) + E, Rs - E, Rs + M], [m, m + E, Rt - E, Rt + M])
        left = np.arange(W) < m
        vals = np.where(left[:, None], vL, vR); ok = np.where(left, oL, oR)
    put(y, vals, ok, 0, 1058)

# the tens: each row stretched to the new floor
for y in range(Y0, Y1):
    if not has(T_R, y):
        continue
    Ls, Rs = ed(T_R, y); Lt, Rt = NEW["t"](y)
    vals, ok = remap(I[y], [Ls - M, Rs + M], [Lt - M, Rt + M])
    put(y, vals, ok, 1058, 1781)

# the ones: the cups taken out (each row filled straight across them), the tray made narrower, 9 cups in one column
CUPS = [(1747, 285), (1844, 285), (1756.5, 352.5), (1857.5, 352.5), (1765.5, 422), (1870.5, 422),
        (1774, 491), (1884, 491), (1784, 560), (1897.5, 560)]          # Codex's 10 cups (their middles)
yy, xx = np.mgrid[0:I.shape[0], 0:W]
hole = np.zeros(A.shape, bool)
for cx, cy in CUPS:
    hole |= ((xx - cx) / 43.0) ** 2 + ((yy - cy) / 26.0) ** 2 <= 1
CL = I.copy()
for y in range(Y0, Y1):
    xs = np.arange(O_R[0], O_R[1]); hx = xs[hole[y, O_R[0]:O_R[1]]]
    if not len(hx):
        continue
    good = xs[(~hole[y, O_R[0]:O_R[1]]) & (A[y, O_R[0]:O_R[1]] > 250)]
    for c in range(4):
        CL[y, hx, c] = np.interp(hx, good, I[y, good, c])
# the paper's fine grain put back on the filled places (the grain of the plain tray next to them)
rng_ = np.random.default_rng(7)
flat = CL[300:330, 1700:1740, :3]
grain = flat - flat.mean(axis=(0, 1))
for y, x in zip(*np.nonzero(hole[:, O_R[0]:O_R[1]])):
    x += O_R[0]
    if A[y, x] > 250:
        CL[y, x, :3] += grain[rng_.integers(0, grain.shape[0]), rng_.integers(0, grain.shape[1])] * .8
for y in range(Y0, Y1):
    if not has(O_R, y):
        continue
    Ls, Rs = ed(O_R, y); Lt, Rt = NEW["o"](y); E = 18
    vals, ok = remap(CL[y], [Ls - M, Ls + E, Rs - E, Rs + M], [Lt - M, Lt + E, Rt - E, Rt + M])
    put(y, vals, ok, 1781, W)
# one of Codex's cups (the middle left one), a little smaller, feathered into the tray at each new place
CX, CY, HW, HH = 1765.5, 422, 50, 32
patch = I[int(CY - HH):int(CY + HH), int(CX - HW):int(CX + HW)]
SX, SY = .86, .8
pw, ph = round(patch.shape[1] * SX), round(patch.shape[0] * SY)
pim = Image.fromarray(np.clip(patch, 0, 255).round().astype(np.uint8), "RGBA").resize((pw, ph), Image.LANCZOS)
pat = np.array(pim).astype(np.float64)
py, px = np.mgrid[0:ph, 0:pw]
d = np.sqrt(((px - (pw - 1) / 2) / (39 * SX)) ** 2 + ((py - (ph - 1) / 2) / (23 * SY)) ** 2)
mask = np.clip((1.22 - d) / .22, 0, 1)                      # 1 inside the cup and its rim, feathered out to the plain tray
CUP_Y = [286 + i * 35.5 for i in range(9)]
for cy in CUP_Y:
    L, R = NEW["o"](cy); cx = (L + R) / 2
    x0, y0 = round(cx - pw / 2), round(cy - ph / 2)
    reg = NI[y0:y0 + ph, x0:x0 + pw]
    k = (mask * (reg[..., 3] > 250))[..., None]
    reg[..., :3] = reg[..., :3] * (1 - k) + pat[..., :3] * k
save(NI, G / "box7_insert.webp")

# ---- what the game needs (compartment px: box px = image px / 2; the compartments' left 52 / 575 / 860, top 110) ----
CL_ = {"h": 52, "t": 575, "o": 860}
for k in "hto":
    (a0, b0), (a1, b1) = NEW[k](246), NEW[k](604)
    print(k, "back", [round(a0 / 2 - CL_[k], 1), round(b0 / 2 - CL_[k], 1)], "front", [round(a1 / 2 - CL_[k], 1), round(b1 / 2 - CL_[k], 1)])
print("ones cups y (compartment px):", [round(c / 2 - 110, 2) for c in CUP_Y])

if len(sys.argv) > 1:                                       # a preview: the box's back, the insert, its front, on the dark room
    bg = Image.new("RGBA", (W, I.shape[0]), (40, 30, 60, 255))
    for f in ("box7_back", "box7_insert", "box6_front"):
        bg.alpha_composite(Image.open(G / (f + ".webp")).convert("RGBA"))
    bg.convert("RGB").save(sys.argv[1])
