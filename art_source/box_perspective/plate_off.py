# Lead review 2026-12-14: remove the white number plate from the box front and continue the polka dots.
import sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi
src, out, prev = sys.argv[1:4]
im = Image.open(src).convert('RGBA'); a = np.array(im).astype(np.float32)
rgb = a[..., :3]; A = a[..., 3]
H, W = A.shape
dots = (A > 200) & (rgb[..., 1] > 130)            # dot cores + plate + gold rim
dots = ndi.binary_dilation(dots, iterations=7)     # include their soft edges/shadows
X0, X1, Y0, Y1 = 745, 1337, 644, 850               # plate, its shadow and the two row-B dots beside it
clean = (~dots) & (A > 250)
clean[:, X0 - 4:X1 + 4] = False
base = np.zeros((H, W, 3), np.float32)
xs = np.arange(W, dtype=np.float32)
res = []
for y in range(Y0 - 30, min(H, Y1 + 12)):
    m = clean[y]
    if m.sum() < 200: continue
    for c in range(3):
        p = np.polyfit(xs[m], rgb[y, m, c], 2)
        base[y, :, c] = np.polyval(p, xs)
        res.append(np.std(rgb[y, m, c] - base[y, m, c]))
print('residual std', float(np.mean(res)))
# vertical smoothing of the model so rows are consistent
base[Y0 - 20:Y1 + 6] = ndi.gaussian_filter1d(base[Y0 - 20:Y1 + 6], 1.0, axis=0)
o = rgb.copy()
# feathered fill of the erase box
w = np.zeros((H, W), np.float32); w[Y0:Y1, X0:X1] = 1
w = ndi.gaussian_filter(w, 2.0); w[Y0 + 3:Y1 - 3, X0 + 3:X1 - 3] = 1
# keep original wherever the face itself ends (alpha edge / rim), i.e. only fill on the pink face
face = (A > 250)
o = np.where((w[..., None] > 0) & face[..., None], o * (1 - w[..., None]) + base * w[..., None], o)
# stamp dots: delta of a clean source dot over its own base model
rows = {'A': (671.5, 559.0), 'B': (737.5, 486.5), 'C': (803.0, 560.5)}
new = {'A': [876.4, 1039.75, 1203.1], 'B': [794.5, 958.0, 1121.6, 1285.0], 'C': [876.4, 1039.75, 1203.1]}
R = 30
for k, (cy, sx) in rows.items():
    iy, ix = int(round(cy)), int(round(sx))
    src_patch = rgb[iy - R:iy + R, ix - R:ix + R] - base[iy - R:iy + R, ix - R:ix + R]
    yy, xx = np.mgrid[-R:R, -R:R]
    fall = np.clip((R - np.hypot(yy, xx)) / 6.0, 0, 1)[..., None]   # soft circular window
    for nx in new[k]:
        jx = int(round(nx))
        sl = (slice(iy - R, iy + R), slice(jx - R, jx + R))
        o[sl] = o[sl] + src_patch * fall
o = np.clip(o, 0, 255)
res_im = a.copy(); res_im[..., :3] = o
Image.fromarray(res_im.astype(np.uint8), 'RGBA').save(out)
pv = Image.new('RGBA', im.size, (90, 90, 90, 255)); pv.alpha_composite(Image.fromarray(res_im.astype(np.uint8), 'RGBA'))
pv.convert('RGB').crop((0, 560, 2080, 900)).resize((1040, 170)).save(prev)
Image.open(out).convert('RGBA')
pv2 = Image.new('RGBA', im.size, (90, 90, 90, 255)); pv2.alpha_composite(Image.fromarray(res_im.astype(np.uint8), 'RGBA'))
pv2.convert('RGB').crop((560, 600, 1520, 880)).save(prev.replace('.png', '_zoom.png'))
