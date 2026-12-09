"""pv_flat_b.webp -> pv_flat_r.webp: the hundreds flat with its outline's corners rounded (a disk opening), a rim
drawn along the new edge in the flat's own dark blue, scaled to 552 wide. usage: round_flat.py <src> <out> <radius px at source> [<top radius>]
<top radius> (user 2026-12-09: "edge are sharp in the top section"): the two TOP corners - the slab's square top-right and its
45-degree cut at the top-left, which the hull's rounding hardly touches - cut to a quarter circle of this radius as well.
This build: round_flat.py assets/pv_flat_b.webp assets/pv_flat_r.webp 70 70"""
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
src, out, R = sys.argv[1], sys.argv[2], int(sys.argv[3])
RT = int(sys.argv[4]) if len(sys.argv) > 4 else 0
im = Image.open(src).convert("RGBA"); A = np.asarray(im).astype(float)
a = A[..., 3] / 255
m = a > .5
# the slab's outline is convex: its hull, rounded by a disk of radius R (erode, then grow back) - only the corners change,
# the thin top face and the seams inside stay as drawn
from scipy.spatial import ConvexHull
from PIL import ImageDraw
pts = np.argwhere(m)[:, ::-1]; h = ConvexHull(pts)
hull = Image.new("L", (m.shape[1], m.shape[0]), 0); ImageDraw.Draw(hull).polygon([tuple(map(float, pts[i])) for i in h.vertices], fill=1)
hull = np.asarray(hull).astype(bool)
core = ndimage.distance_transform_edt(hull) > R
mo = ndimage.distance_transform_edt(~core) <= R
if RT:   # the top corners: a quarter circle of radius RT in from the outline's top and its left / right side
    ys, xs = np.nonzero(mo); y0, x0, x1 = ys.min(), xs.min(), xs.max()
    yy, xx = np.mgrid[0:mo.shape[0], 0:mo.shape[1]]
    for cx in (x0 + RT, x1 - RT):
        side = (xx < cx) if cx == x0 + RT else (xx > cx)
        mo &= ~(side & (yy < y0 + RT) & ((xx - cx) ** 2 + (yy - (y0 + RT)) ** 2 > RT ** 2))
dist = ndimage.distance_transform_edt(mo)                     # px inside the new edge
aa = np.clip(dist / 1.5, 0, 1)                                 # a soft 1.5 px edge
na = np.minimum(a, np.where(mo, aa, 0))
# the rim: a band along the new edge in a dark blue of the flat's own; the old near-black rim lightened to it
band = np.clip(1 - (dist - 2) / 9, 0, 1) * (dist > 0) * (a > .5)
lum = A[..., 0] * .3 + A[..., 1] * .59 + A[..., 2] * .11
dark = np.clip((90 - lum) / 60, 0, 1) * (dist < 40)
rim = np.array([22, 70, 175.])
w = np.maximum(band * .85, dark * .7)[..., None]
rgb = A[..., :3] * (1 - w) + rim * w
o = Image.fromarray(np.dstack([rgb, na * 255]).clip(0, 255).astype("uint8"), "RGBA")
o = o.resize((552, round(o.height * 552 / o.width)), Image.LANCZOS)
o.save(out, quality=92, method=6); print(out, o.size)
