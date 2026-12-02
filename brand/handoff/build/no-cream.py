#!/usr/bin/env python3
"""No cream in any shipped render (v1.3: white, not cream). Scans every PNG, GIF (every frame), JPEG
and MP4 (every 10th frame) in the brand kit and brand/system/mascot-role, and counts pixels within
RGB distance 8 (1 for the two near-whites) of the old cream family, warm pixels only: ground #F8F2E8, ground-2 #F1E8DA, surface #FFFDF9,
stone-50 #FCF9F3, line #E4DACB, and the old warm stones #CDC2B3, #AEA394, #8E8478.
Counts only pixels inside a cream-family area (3 x 3 all cream-family), so the antialiased edges of sun
or coral shapes on white don't count; fails if any file has more than 25 (a cream ground, plate, band or
wall is thousands).
    python3 build/no-cream.py
"""
import glob, os, subprocess, sys, tempfile
import numpy as np
from PIL import Image, ImageSequence

HO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BRAND = os.path.dirname(HO)
OLD = np.array([[0xF8, 0xF2, 0xE8], [0xF1, 0xE8, 0xDA], [0xFF, 0xFD, 0xF9], [0xFC, 0xF9, 0xF3], [0xE4, 0xDA, 0xCB],
                [0xCD, 0xC2, 0xB3], [0xAE, 0xA3, 0x94], [0x8E, 0x84, 0x78]], float)
LIMIT = 25


TOL = np.array([8, 8, 1, 1, 8, 8, 8, 8])   # the two near-whites only on an exact match (video noise grazes white)


def count(rgb):
    """Cream-family pixels whose 3 x 3 neighbourhood is all cream-family: a ground, plate, band or wall,
    not the one-pixel antialiased edge of a sun or coral shape on white."""
    h, w, _ = rgb.shape
    px = rgb.reshape(-1, 3).astype(float)
    r, g, b = px[:, 0], px[:, 1], px[:, 2]
    warm = (r - b >= 5) & (g > b) & (r >= g)          # warm only: neutral greys, white, cool tints, pinks can't be cream
    m = np.zeros(len(px), bool)
    if warm.any():
        d = np.sqrt(((px[warm][:, None, :] - OLD[None]) ** 2).sum(2))
        m[warm] = (d <= TOL[None]).any(1)
    m = m.reshape(h, w)
    core = m.copy()
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            core &= np.roll(np.roll(m, dy, 0), dx, 1)
    return int(core.sum())


def frames(path):
    ext = path.rsplit('.', 1)[-1].lower()
    if ext == 'mp4':
        with tempfile.TemporaryDirectory() as td:
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', path, '-vf', "select='not(mod(n,10))'", '-vsync', 'vfr',
                            os.path.join(td, 'f%04d.png')], check=True)
            for f in sorted(os.listdir(td)):
                yield np.asarray(Image.open(os.path.join(td, f)).convert('RGB'))
        return
    im = Image.open(path)
    for fr in ImageSequence.Iterator(im):
        rgba = np.asarray(fr.convert('RGBA')).copy()
        rgba[rgba[..., 3] <= 200, :3] = 255          # transparent: not part of the render
        yield rgba[..., :3]


files = [p for pat in ('**/*.png', '**/*.gif', '**/*.jpg', '**/*.jpeg', '**/*.mp4')
         for p in glob.glob(os.path.join(HO, pat), recursive=True)]
files += glob.glob(os.path.join(BRAND, 'system', 'mascot-role', '*.png'))
bad, worst = [], (0, '')
for f in sorted(files):
    n = max((count(fr) for fr in frames(f)), default=0)
    worst = max(worst, (n, os.path.relpath(f, BRAND)))
    if n > LIMIT: bad.append(f'{os.path.relpath(f, BRAND)}: {n} cream-family pixels')
if bad:
    print('CREAM FOUND:', *bad, sep='\n  '); sys.exit(1)
print(f'no cream: {len(files)} renders scanned; most cream-family pixels in one file: {worst[0]} ({worst[1]})')
