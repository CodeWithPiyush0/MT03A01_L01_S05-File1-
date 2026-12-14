# Recolour the inner walls of the vertical ten-pack green (lead review 2026-12-14):
# the tray's green should read in the tens channel the way the hundred's blue walls do.
import sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi
src, out, prev = sys.argv[1], sys.argv[2], sys.argv[3]
im = Image.open(src).convert('RGBA'); a = np.array(im).astype(np.float32)
rgb = a[..., :3] / 255.0; A = a[..., 3]
mx = rgb.max(-1); mn = rgb.min(-1); V = mx; S = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
d = np.maximum(mx - mn, 1e-6)
H = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
cand = (A > 200) & (H > 18) & (H < 46) & (S > 0.72) & (V < 0.74)
lab, n = ndi.label(cand)
sizes = ndi.sum(cand, lab, range(1, n + 1))
order = np.argsort(sizes)[::-1]
print('components', n, 'top sizes', [int(sizes[i]) for i in order[:8]])
keep = np.zeros_like(cand)
for i in order:
    if sizes[i] < 20000: break
    keep |= lab == (i + 1)
# soft mask: grow 1px into anti-aliased edge pixels that are warm & not bright
grow = ndi.binary_dilation(keep, iterations=2) & (A > 120) & (H > 15) & (H < 50) & (V < 0.86) & (S > 0.5)
m = ndi.gaussian_filter((keep | grow).astype(np.float32), 0.8)
m = np.clip(m * 1.4, 0, 1)
# green from the pack's own front face: hue ~92, keep the shading (value) of the wall
Hn = 92.0; Sn = np.clip(S * 0.88, 0, 1); Vn = np.clip(V * 0.84 + 0.03, 0, 1)
h6 = Hn / 60.0; i = int(h6) % 6; f = h6 - int(h6)
p = Vn * (1 - Sn); q = Vn * (1 - Sn * f); t = Vn * (1 - Sn * (1 - f))
nr, ng, nb = [(Vn, t, p), (q, Vn, p), (p, Vn, t), (p, q, Vn), (t, p, Vn), (Vn, p, q)][i]
new = np.stack([nr, ng, nb], -1)
mix = rgb * (1 - m[..., None]) + new * m[..., None]
o = a.copy(); o[..., :3] = np.clip(mix * 255 + .5, 0, 255)
Image.fromarray(o.astype(np.uint8), 'RGBA').save(out)
# preview: full-res top/bottom crops + display-size views on the box's cream
bg = Image.new('RGBA', im.size, (236, 222, 196, 255)); bg.alpha_composite(Image.fromarray(o.astype(np.uint8), 'RGBA')); bg = bg.convert('RGB')
bb = (159, 28, 562, 2145); crop = bg.crop(bb)
t = bg.crop((150, 20, 570, 440)); bo = bg.crop((150, 1740, 570, 2160))
small1 = crop.resize((88, 600), Image.LANCZOS).resize((20 * 3, 134 * 3), Image.LANCZOS)
c = Image.new('RGB', (1000, 440), (80, 80, 80)); c.paste(t, (0, 0)); c.paste(bo, (430, 0)); c.paste(small1, (880, 10)); c.save(prev)
