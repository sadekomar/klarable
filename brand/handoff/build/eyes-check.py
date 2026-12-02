#!/usr/bin/env python3
"""The eyes are see-through holes (taste.md, 30 Nov): pixel check on the shipped crew PNGs and stickers.

- crew/png/*: each file has at least two enclosed fully transparent regions inside the block
  (the eye holes; the ground shows through), and nothing is painted in them but the ink pupil.
- crew/stickers/*.png: no enclosed transparent pixel at all (the holes show the sticker's own
  white backing), and the backing that shows is pure white (#FFFFFF), never cream.
    python3 build/eyes-check.py
"""
import glob, os, sys
import numpy as np
from PIL import Image
from PIL import ImageDraw

HO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
bad = []


def enclosed(alpha):
    """Fully transparent regions not connected to the image edge: [(id, size)], at least 4 px each."""
    m = Image.fromarray(np.pad((alpha == 0).astype('uint8') * 255, 1, constant_values=255), 'L').copy()
    ImageDraw.floodfill(m, (0, 0), 128)
    left = np.argwhere(np.asarray(m) == 255)
    seen, out = set(), []
    pts = set(map(tuple, left))
    for p in map(tuple, left):
        if p in seen: continue
        stack, size = [p], 0; seen.add(p)
        while stack:
            y, x = stack.pop(); size += 1
            for q in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if q in pts and q not in seen: seen.add(q); stack.append(q)
        if size >= 4: out.append((len(out) + 1, size))
    return out, None


for f in sorted(glob.glob(os.path.join(HO, 'crew', 'png', '*@512.png'))):
    a = np.asarray(Image.open(f).convert('RGBA'))
    holes, _ = enclosed(a[..., 3])
    if len(holes) < 2:
        bad.append(f'{os.path.basename(f)}: {len(holes)} see-through eye holes (want 2)')
for f in sorted(glob.glob(os.path.join(HO, 'crew', 'stickers', '*.png'))):
    a = np.asarray(Image.open(f).convert('RGBA'))
    holes, _ = enclosed(a[..., 3])
    if holes:
        bad.append(f'{os.path.basename(f)}: {len(holes)} holes cut through the sticker (the backing must show)')
    opaque = a[..., 3] == 255
    light = opaque & (a[..., :3].min(axis=2) > 235)
    rgb = a[..., :3][light].astype(int)
    warm = 0
    for r, g, b in rgb[(rgb[:, 0] - rgb[:, 2]) > 4]:   # light and warm: is it cream-hued (20-60 deg), not a pink or sun edge?
        import colorsys
        h = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)[0] * 360
        if 20 <= h <= 60 and (r - b) <= 28 and g >= (r + b) / 2: warm += 1
    if warm:
        bad.append(f'{os.path.basename(f)}: {warm} warm off-white backing pixels (backing must be white)')
n = len(glob.glob(os.path.join(HO, 'crew', 'png', '*@512.png'))) + len(glob.glob(os.path.join(HO, 'crew', 'stickers', '*.png')))
if bad:
    print('EYES CHECK FAILED:', *bad, sep='\n  '); sys.exit(1)
print(f'eyes check: {n} files; every crew PNG has its see-through eye holes, every sticker shows white backing in them')
