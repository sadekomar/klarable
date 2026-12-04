"""R13 photo pipeline (R12 grade.py; only ALLOWED widened to every CC BY / BY-SA version): Klarable grade + course crops + contact sheet.

Usage:  python3 -I grade.py [originals_dir] [graded_dir] [--sheet-only]
Reads originals/credits.csv (file,source_url,author,licence,licence_url,subject,fx,fy[,box]).
Optional box = x0 y0 x1 y1 (fractions, space-separated): a clean-up crop applied before grading
(cuts out date stamps, logos, watermarks). The original file is never changed.
Only rows whose file exists and whose licence is in ALLOWED are processed.
Originals are never modified. For each photo it writes, in graded/:
  <name>.jpg        full frame, graded (site uses this with CSS course radius)
  <name>-3x2.jpg    hero crop    <name>-4x5.jpg  mobile crop    <name>-4x3.jpg  card crop
and graded/contact-sheet.png: original vs grade, plus the 3:2 crop as a course plate on cream.
The grade is the R10 recipe (concepts/R10-world/build/assets.py, grade()), unchanged.
"""
import csv, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
SHEET_ONLY = '--sheet-only' in sys.argv          # v1.2: redraw contact-sheet.png only (Plex labels, R14 unit corners)
ARGS = [a for a in sys.argv[1:] if not a.startswith('--')]
SRC = ARGS[0] if len(ARGS) > 0 else os.path.join(HERE, 'originals')
OUT = ARGS[1] if len(ARGS) > 1 else os.path.join(HERE, 'graded')
ALLOWED = {'CC0', 'PDM', 'CC BY 2.0', 'CC BY 3.0', 'CC BY 3.0 DE', 'CC BY 4.0',
           'CC BY-SA 2.0', 'CC BY-SA 3.0', 'CC BY-SA 4.0',
           'Unsplash License', 'Pexels License', 'Pixabay Content License', 'Commissioned (release on file)'}

def hexrgb(h): h = h.lstrip('#'); return np.array([int(h[i:i+2], 16) for i in (0, 2, 4)], float) / 255
def lerp(a, b, t): return a + (b - a) * t
INK, CREAM = hexrgb('#1D2B45'), hexrgb('#F8F2E8')

def grade(a):
    """Klarable grade (R10, verbatim): black point = ink, white point = cream, sat 0.85,
    mids warmed, blue sky pulled toward Warm Sky, gentle S."""
    L = (a @ np.array([0.2126, 0.7152, 0.0722]))[..., None]
    a = L + (a - L) * 0.85
    blue = np.clip((a[..., 2:3] - a[..., 0:1]) * 7, 0, 1) * np.clip((L - 0.45) * 3, 0, 1)
    skyc = lerp(hexrgb('#5FA2DA'), CREAM, 0.22) * np.clip(L / 0.78, 0.8, 1.15)
    a = np.clip(a * np.array([1.04, 1.0, 0.95]), 0, 1)
    a = lerp(a, skyc, blue * 0.9)
    a = a * a * (3 - 2 * a) * 0.30 + a * 0.70
    return np.clip(INK * (1 - a) + CREAM * a, 0, 1)

def to_img(a): return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))

def crop(img, ratio, fx=0.5, fy=0.5):
    w, h = img.size
    if w / h > ratio: cw, ch = round(h * ratio), h
    else: cw, ch = w, round(w / ratio)
    x = min(max(round(fx * w - cw / 2), 0), w - cw)
    y = min(max(round(fy * h - ch / 2), 0), h - ch)
    return img.crop((x, y, x + cw, y + ch))

def course_mask(w, h):
    """A wall unit's corners (device/wall.js cornersFor): 0.06 h top, 0.03 h foot at h >= 32, else 0.20 / 0.08."""
    s = 4; m = Image.new('L', (w * s, h * s), 0); d = ImageDraw.Draw(m)
    ft, fb = (0.06, 0.03) if h >= 32 else (0.20, 0.08)
    rt, rb = ft * h * s, fb * h * s
    d.rounded_rectangle((0, 0, w * s - 1, h * s - 1), radius=rt, fill=255, corners=(True, True, False, False))
    d.rectangle((0, h * s * 0.5, w * s, h * s), fill=0)
    d.rounded_rectangle((0, h * s * 0.5 - 1, w * s - 1, h * s - 1), radius=rb, fill=255, corners=(False, False, True, True))
    return m.resize((w, h), Image.LANCZOS)

PLEX = os.path.join(HERE, '..', 'social', 'fonts', 'IBMPlexSans-Medium.ttf')   # stock IBM Plex Sans only

def font(sz):
    return ImageFont.truetype(PLEX, sz)

def latin(t):
    """Plex Sans (Latin) labels only: text in another script points to CREDITS.md instead of drawing tofu."""
    import re
    rtl = r'\u0590-\u08FF\uFB1D-\uFEFF'
    if not re.search(f'[{rtl}]', t): return t
    t = re.sub(f'[{rtl}][{rtl}\\s.()+-]*', '', t).strip(' ·,"')
    return t or 'name in CREDITS.md'

def load_graded(name):
    return Image.open(os.path.join(OUT, name + '.jpg')).convert('RGB')

def main():
    rows = list(csv.DictReader(open(os.path.join(SRC, 'credits.csv'), newline='')))
    os.makedirs(OUT, exist_ok=True)
    done = []
    for r in rows:
        p = os.path.join(SRC, r['file'])
        if not os.path.exists(p): print('missing', r['file']); continue
        if r['licence'].strip() not in ALLOWED: print('skip licence', r['file'], r['licence']); continue
        img = ImageOps.exif_transpose(Image.open(p)).convert('RGB')
        if (r.get('box') or '').strip():
            x0, y0, x1, y1 = map(float, r['box'].split()); W0, H0 = img.size
            img = img.crop((round(x0 * W0), round(y0 * H0), round(x1 * W0), round(y1 * H0)))
        name = os.path.splitext(r['file'])[0]
        fx, fy = float(r.get('fx') or 0.5), float(r.get('fy') or 0.5)
        if SHEET_ONLY:   # redraw the contact sheet from the shipped graded files; grade nothing
            g = load_graded(name)
        else:
            g = to_img(grade(np.asarray(img, float) / 255))
            g.save(os.path.join(OUT, name + '.jpg'), quality=90)
            for tag, ratio in [('3x2', 3 / 2), ('4x5', 4 / 5), ('4x3', 4 / 3)]:
                crop(g, ratio, fx, fy).save(os.path.join(OUT, f'{name}-{tag}.jpg'), quality=90)
        done.append((name, img, g, r, fx, fy))
    if not done: print('no photos graded'); return
    # contact sheet: one row per photo: original | graded | 3:2 course plate on cream
    TW, TH, PAD, LAB = 420, 280, 32, 54
    W = PAD + 3 * (TW + PAD); H = PAD + len(done) * (TH + LAB + PAD) + 40
    sheet = Image.new('RGB', (W, H), tuple((CREAM * 255).astype(int))); d = ImageDraw.Draw(sheet)
    f, fs = font(16), font(13)
    for i, (name, img, g, r, fx, fy) in enumerate(done):
        y = PAD + i * (TH + LAB + PAD)
        for j, (im, lab) in enumerate([(img, 'as shot'), (g, 'Klarable grade')]):
            t = ImageOps.contain(im, (TW, TH)); sheet.paste(t, (PAD + j * (TW + PAD), y))
            d.text((PAD + j * (TW + PAD), y + TH + 8), lab, fill=(29, 43, 69), font=fs)
        plate = crop(g, 3 / 2, fx, fy).resize((TW, TH), Image.LANCZOS)
        sheet.paste(plate, (PAD + 2 * (TW + PAD), y), course_mask(TW, TH))
        d.text((PAD + 2 * (TW + PAD), y + TH + 8), f'{name} · 3:2 course plate', fill=(29, 43, 69), font=fs)
        d.text((PAD, y + TH + 28), f"{latin(r['author'])} · {r['licence']} · {latin(r['subject'])}"[:150], fill=(80, 90, 110), font=fs)
    sheet.save(os.path.join(OUT, 'contact-sheet.png'))
    print('graded', len(done))

if __name__ == '__main__':
    main()
