#!/usr/bin/env python3
"""Build handoff/logo/ and handoff/app-icons/.

    python3 build/logo.py

Symbol: the Coursed K (concepts/R13-mark). Wordmark: R15 "Section" in the R17 bold weight, same
construction (concepts/R17-bold/svg/wordmark-bold-130{,-16,-24}.svg: stems 130, bars 108, made by the
R15 generator with heavier parameters); only invisible production fixes here (structure, number
cleanup, currentColor, viewBox), checked pixel for pixel against the R17 file. Product lockups: the
wordmark plus a descriptor in stock IBM Plex Sans SemiBold, outlined (social/fonts/IBMPlexSans-SemiBold.ttf).
Colourways: ink, and white (on an ink field only). App icons: the R13 tiles recoloured, cream to white. Every logo SVG is outlined (no <text>),
fill="currentColor", viewBox only, no ids, no background rect.
"""
import json, os, re, shutil, sys, cairosvg

HERE = os.path.dirname(os.path.abspath(__file__))
HO = os.path.dirname(HERE)
BRAND = os.path.dirname(HO)
MARK = os.path.join(BRAND, 'concepts', 'R13-mark')
WM = os.path.join(BRAND, 'concepts', 'R17-bold', 'svg')
OUT = os.path.join(HO, 'logo')
INK, WHITE = '#1D2B45', '#FFFFFF'
CREAM_OLD = (0xF8, 0xF2, 0xE8)   # the R13 tiles were drawn on cream; recoloured to white below


def clean(src, title, color, note):
    s = open(src).read()
    m = re.search(r'<svg[^>]*>', s); root = m.group(0)
    vb = re.search(r'viewBox="([^"]+)"', root).group(1)
    vb = ' '.join(f'{float(x):g}' for x in vb.split())
    body = s[m.end():s.rindex('</svg>')]
    body = re.sub(r'<!--.*?-->', '', body, flags=re.S)
    body = re.sub(r'<title>.*?</title>', '', body, flags=re.S)
    body = re.sub(r'<rect[^>]*/>', '', body)
    body = re.sub(r'\sid="[^"]*"', '', body)
    body = re.sub(r'fill="#[0-9A-Fa-f]{6}"', 'fill="currentColor"', body)
    assert '<text' not in body and 'href' not in body and '#' not in body.replace('currentColor', ''), src
    extra = ' shape-rendering="geometricPrecision"' if 'geometricPrecision' in root else ''
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" color="{color}"{extra} role="img" '
            f'aria-label="{title}"><title>{title}</title><!-- {note} -->{body.strip()}</svg>\n')


def write(name, text):
    p = os.path.join(OUT, name); os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w').write(text); return p


def png(svgp, outp, width):
    os.makedirs(os.path.dirname(outp), exist_ok=True)
    cairosvg.svg2png(url=svgp, write_to=outp, output_width=width)


if os.path.isdir(OUT):
    for f in os.listdir(OUT):
        if f not in ('README.md', 'do-dont.png', 'clear-space.png'):
            p = os.path.join(OUT, f); shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)

SV = os.path.join(MARK, 'svg')
forms = [  # (out name, source, title, note): the Coursed K cuts.
    ('klarable-symbol', os.path.join(SV, 'symbol-master.svg'), 'Klarable', 'Coursed K, display master: 64 px and up. Box 240, cap 0.72.'),
    ('klarable-symbol-small', os.path.join(SV, 'symbol-small.svg'), 'Klarable', 'Coursed K, small cut: 33-63 px.'),
    ('klarable-symbol-32', os.path.join(SV, 'symbol-32.svg'), 'Klarable', 'Coursed K, hinted for exactly 32 px (25-32 px).'),
    ('klarable-symbol-24', os.path.join(SV, 'symbol-24.svg'), 'Klarable', 'Coursed K, hinted for exactly 24 px (17-24 px).'),
    ('klarable-symbol-16', os.path.join(SV, 'symbol-16.svg'), 'Klarable', 'Coursed K, hinted for exactly 16 px.'),
]

made = []
for name, src, title, note in forms:
    for cw, col in [('', INK), ('-white', WHITE)]:
        made.append(write(f'{name}{cw}.svg', clean(src, title, col, note + (' Colourway: white, on ink only.' if cw else ' Colourway: ink.'))))

# PNG exports (transparent) of the large forms
for name in ['klarable-symbol']:
    for cw in ['', '-white']:
        for w in (256, 512, 1024):
            base = os.path.basename(name)
            png(os.path.join(OUT, f'{name}{cw}.svg'), os.path.join(OUT, 'png', f'{base}{cw}@{w}.png'), w)

# app icons: the Next.js file set from R13-mark (ICO only, no SVG favicon), recoloured: every cream pixel
# becomes white. The tiles are two-colour (ink and cream, antialiased between), so each pixel is remapped by
# its position on the ink-cream line: geometry and hinting untouched.
import numpy as np
from PIL import Image


def recolour(path_in, path_out):
    im = Image.open(path_in).convert('RGBA'); a = np.asarray(im).astype(float)
    ink = np.array([0x1D, 0x2B, 0x45], float); cr = np.array(CREAM_OLD, float); wh = np.array([255, 255, 255], float)
    v = cr - ink; t = np.clip(((a[..., :3] - ink) @ v) / (v @ v), 0, 1)[..., None]
    a[..., :3] = ink + t * (wh - ink)
    out = Image.fromarray(np.round(a).astype('uint8'), 'RGBA')
    if path_in.endswith('.png') and Image.open(path_in).mode == 'RGB': out = out.convert('RGB')
    out.save(path_out); return out


AI = os.path.join(HO, 'app-icons')
readme = open(os.path.join(AI, 'README.md')).read() if os.path.isfile(os.path.join(AI, 'README.md')) else None
if os.path.isdir(AI): shutil.rmtree(AI)
FN = os.path.join(MARK, 'favicon', 'next')
os.makedirs(os.path.join(AI, 'next', 'app')); os.makedirs(os.path.join(AI, 'next', 'public')); os.makedirs(os.path.join(AI, 'source'))
recolour(os.path.join(FN, 'app', 'apple-icon.png'), os.path.join(AI, 'next', 'app', 'apple-icon.png'))
for n in ('icon-192.png', 'icon-512.png'):
    recolour(os.path.join(FN, 'public', n), os.path.join(AI, 'next', 'public', n))
man = open(os.path.join(FN, 'app', 'manifest.ts')).read().replace('#F8F2E8', WHITE).replace('Cream tile', 'White tile')
assert 'F8F2E8' not in man
open(os.path.join(AI, 'next', 'app', 'manifest.ts'), 'w').write(man)
svg_icon = open(os.path.join(SV, 'symbol-app-icon-cream.svg')).read().replace('#F8F2E8', WHITE).replace('cream ground', 'white ground')
open(os.path.join(AI, 'source', 'app-icon.svg'), 'w').write(svg_icon)
recolour(os.path.join(SV, 'symbol-app-icon-cream-1024.png'), os.path.join(AI, 'source', 'app-icon-1024.png'))
frames = [recolour(os.path.join(MARK, 'favicon', f'favicon-{n}.png'), os.path.join(AI, 'source', f'favicon-{n}.png')) for n in (16, 32, 48)]
frames[2].save(os.path.join(AI, 'next', 'app', 'favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)], append_images=frames[:2])
ico = Image.open(os.path.join(AI, 'next', 'app', 'favicon.ico'))
for f, n in zip(frames, (16, 32, 48)):   # each ICO frame is its own pixel cut, not a resample of the 48
    ico.size = (n, n); assert np.array_equal(np.asarray(ico.convert('RGBA')), np.asarray(f)), n
if readme: open(os.path.join(AI, 'README.md'), 'w').write(readme)
print(len(made), 'logo SVGs,', 'PNGs and app-icons written')


# ---------------------------------------------------------------- wordmark (R15 Section, as drawn)
import io
import numpy as np
import pathops
from PIL import Image
from fontTools.svgLib.path import parse_path
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont



def fmt(v):
    v = round(v, 2)
    return '0' if v == 0 else f'{v:g}'


def clean_d(d):
    """Production clean-up of one glyph, geometry untouched: numbers to at most 2 decimals with no
    trailing zeros or '-0', single spaces, no stray whitespace. Contour order and direction kept as drawn."""
    d = re.sub(r'-?\d+(?:\.\d+)?(?:e-?\d+)?', lambda m: fmt(float(m.group(0))), d)
    d = re.sub(r'\s+', ' ', d).strip()
    return re.sub(r'\s*([MLHVCSQTAZmlhvcsqtaz])\s*', r'\1', d)


def outline_d(d):
    """Glyph outlines from the font: same number clean-up."""
    return clean_d(d)


def bounds(ds):
    b = None
    for d in ds:
        p = pathops.Path(); parse_path(d, p.getPen()); x = p.bounds
        b = x if b is None else (min(b[0], x[0]), min(b[1], x[1]), max(b[2], x[2]), max(b[3], x[3]))
    return b


def svg_doc(vb, ds, color, note, title='Klarable'):
    body = ''.join(f'<path d="{d}"/>' for d in ds)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" color="{color}" fill="currentColor" role="img" '
            f'aria-label="{title}"><title>{title}</title><!-- {note} -->{body}</svg>\n')


def raster(svg_text, h, w=None):
    kw = {'output_height': h} if w is None else {'output_width': w, 'output_height': h}
    return np.asarray(Image.open(io.BytesIO(cairosvg.svg2png(bytestring=svg_text.encode(), **kw))).convert('RGBA'))[..., 3].astype(int)


wordmarks = {}   # name -> (viewBox, [d])
for name, src, grid, note in [
    ('klarable-wordmark', 'wordmark-bold-130.svg', None, 'Klarable wordmark (Section, R17 bold), display master: 25 px ascender and up.'),
    ('klarable-wordmark-24', 'wordmark-bold-130-24.svg', 24, 'Klarable wordmark (Section, R17 bold), 24 px cut: drawn on a 24 px grid, for 20-24 px ascender.'),
    ('klarable-wordmark-16', 'wordmark-bold-130-16.svg', 16, 'Klarable wordmark (Section, R17 bold), 16 px cut: drawn on a 16 px grid, for 16-19 px ascender.'),
]:
    s = open(os.path.join(WM, src)).read()
    orig_ds = re.findall(r'\sd="([^"]+)"', s)
    ds = [clean_d(d) for d in orig_ds]
    x0, y0, x1, y1 = bounds(ds)
    assert (round(x0, 2), round(y0, 2)) == (0, -730), (name, x0, y0)
    if grid:
        # keep the pixel grid: box = whole pixels, origin on the K's first pixel
        u = 730 / grid; wpx = int(-(-x1 // u)); vb = f'0 -730 {fmt(wpx * u)} 730'
    else:
        vb = f'0 -730 {fmt(x1)} {fmt(y1 + 730)}'   # exact ink box (the e overshoots the baseline by 10)
    # invisible-change proof: the cleaned drawing rasterises like the R17 file
    ovb = re.search(r'viewBox="([^"]+)"', s).group(1)
    for hpx in (16, 24, 48, 200):
        a = raster(svg_doc(ovb, orig_ds, '#000', ''), hpx); b = raster(svg_doc(ovb, ds, "#000", ""), hpx)
        assert a.shape == b.shape and np.abs(a - b).max() <= 2, (name, hpx, np.abs(a - b).max())
    wordmarks[name] = (vb, ds)
    for cw, col in [('', INK), ('-white', WHITE)]:
        made.append(write(f'{name}{cw}.svg', svg_doc(vb, ds, col, note + (' Colourway: white, on ink only.' if cw else ' Colourway: ink.'))))

# ---------------------------------------------------------------- product lockups (wordmark + Plex Sans Medium)
import uharfbuzz as hb
FONT = os.path.join(HO, 'social', 'fonts', 'IBMPlexSans-SemiBold.ttf')
ttf = TTFont(FONT); gs = ttf.getGlyphSet(); order = ttf.getGlyphOrder()
blob = hb.Blob.from_file_path(FONT); hbf = hb.Font(hb.Face(blob))
# Optical tuning (units of the wordmark, ascender 730):
#  - size: Plex ascender 740 and x-height 520 -> 0.985 puts the descriptor's ascenders at 729 and x-height
#    at 512, on the wordmark's 730 and 510; Plex caps (698 -> 688) sit just under the K (700): subordinate.
#  - SemiBold stems (~112 -> 110) stay lighter than the bold wordmark's 130 (the same 0.85 step Medium
#    had under the R15 weight's 100): the wordmark leads, the descriptor no longer looks thin beside it.
#  - tracking -6 per glyph, to the wordmark's texture (its letter gaps are ~110 units).
#  - gap from the e's ink: 290 to a straight first letter (F), 255 to a round one (C, O), i.e. one optical word space.
DESC_SCALE, DESC_TRACK = 0.985, -6
GAP = {'straight': 300, 'round': 265}
PRODUCTS = [('field', 'Field', 'straight'), ('crm', 'CRM', 'round'), ('office', 'Office', 'round')]


def outline(text, x0, scale, track):
    buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties(); hb.shape(hbf, buf, {'kern': True, 'liga': True})
    ds, x = [], 0
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        pen = SVGPathPen(gs, ntos=fmt)
        gs[order[info.codepoint]].draw(TransformPen(pen, (scale, 0, 0, -scale, x0 + (x + pos.x_offset) * scale, 0)))
        if pen.getCommands(): ds.append(pen.getCommands())
        x += pos.x_advance + track
    return ds


mvb, mds = wordmarks['klarable-wordmark']
e_right = bounds(mds)[2]
for key, word, side in PRODUCTS:
    probe = outline(word, 0, DESC_SCALE, DESC_TRACK)
    lsb = bounds(probe)[0]
    dds = [outline_d(d) for d in outline(word, e_right + GAP[side] - lsb, DESC_SCALE, DESC_TRACK)]
    allds = mds + dds
    x0, y0, x1, y1 = bounds(allds)
    vb = f'0 -730 {fmt(x1)} {fmt(y1 + 730)}'
    title = f'Klarable {word}'
    note = f'Product lockup: Klarable wordmark + "{word}" in IBM Plex Sans SemiBold (outlined), shared baseline. 25 px ascender and up.'
    for cw, col in [('', INK), ('-white', WHITE)]:
        made.append(write(f'product/klarable-{key}{cw}.svg', svg_doc(vb, allds, col, note + (' Colourway: white, on ink only.' if cw else ' Colourway: ink.'), title)))
    wordmarks[f'klarable-{key}'] = (vb, allds)

# PNGs at @1x / @2x (transparent). Master and lockups at 32 px ascender, pixel cuts at their own size.
for name, asc in [('klarable-wordmark', 32), ('klarable-wordmark-24', 24), ('klarable-wordmark-16', 16), ('product/klarable-field', 32),
                  ('product/klarable-crm', 32), ('product/klarable-office', 32)]:
    vb = [float(v) for v in wordmarks[name.split('/')[-1]][0].split()]
    for cw in ['', '-white']:
        for k in (1, 2):
            h = round(asc * k * vb[3] / 730)
            w = round(h * vb[2] / vb[3])
            outp = os.path.join(OUT, 'png', f'{os.path.basename(name)}{cw}@{k}x.png')
            cairosvg.svg2png(url=os.path.join(OUT, f'{name}{cw}.svg'), write_to=outp, output_width=w, output_height=h)
print('wordmark, 24 and 16 px cuts, 3 product lockups, PNGs written')


# ---------------------------------------------------------------- logo/Logo.tsx (inline React, currentColor)
def inner(name):
    s = open(os.path.join(OUT, name + '.svg')).read()
    vb = re.search(r'viewBox="([^"]+)"', s).group(1)
    body = re.sub(r'<title>.*?</title>|<!--.*?-->', '', s[s.index('>') + 1:s.rindex('</svg>')], flags=re.S)
    body = body.replace('fill="currentColor"', '').replace('shape-rendering', 'shapeRendering')
    return vb, re.sub(r'<path\s+', '<path ', body.strip())


def entries(keys):
    return ',\n'.join(f'  "{k.split("/")[-1]}": {{ viewBox: "{vb}", body: {json.dumps(b)} }}' for k in keys for vb, b in [inner(k)])


sym = entries(['klarable-symbol', 'klarable-symbol-small', 'klarable-symbol-32', 'klarable-symbol-24', 'klarable-symbol-16'])
wmk = entries(['klarable-wordmark', 'klarable-wordmark-24', 'klarable-wordmark-16', 'product/klarable-field', 'product/klarable-crm', 'product/klarable-office'])
tsx = f'''// Klarable logo components for Next.js 16 / React 19. Generated by brand/handoff/build/logo.py; do not edit.
// A brand component for any React app. All marks are outlined artwork filled with currentColor:
// set the colour with a token class (text-text for ink; text-on-action for white on an ink field).
// One mark per surface: the Wordmark is the default logo; LogoSymbol only on icon-like surfaces. Never side by side.
import type {{ SVGProps }} from "react";

const SYMBOLS = {{
{sym}
}} as const;

const WORDMARKS = {{
{wmk}
}} as const;

type Base = Omit<SVGProps<SVGSVGElement>, "viewBox" | "children" | "dangerouslySetInnerHTML" | "width" | "height">;

function Mark({{ m, width, height, title, ...rest }}: Base & {{ m: {{ viewBox: string; body: string }}; width: number; height: number; title: string }}) {{
  return (
    <svg viewBox={{m.viewBox}} width={{width}} height={{height}} fill="currentColor" role="img" aria-label={{title}}
      dangerouslySetInnerHTML={{{{ __html: `<title>${{title}}</title>` + m.body }}}} {{...rest}} />
  );
}}

function box(viewBox: string, ascender: number) {{
  const [, , w, h] = viewBox.split(" ").map(Number);
  const height = (ascender * h) / 730; // 730 units = the ascender (top of the l to the baseline)
  return {{ width: Math.round(((height * w) / h) * 100) / 100, height: Math.round(height * 100) / 100 }};
}}

/** The Klarable wordmark: the default logo.
 *  `ascender` in px = height of the l, top to baseline; 16 minimum. Picks the cut drawn for the size:
 *  16-19 the 16 px cut, 20-24 the 24 px cut (each crispest at exactly its size), 25 and up the display master.
 *  Clear space: the x-height (0.7 x ascender) on every side; logo/README.md. */
export function Wordmark({{ ascender = 28, title = "Klarable", ...rest }}: Base & {{ ascender?: number; title?: string }}) {{
  const m = ascender < 20 ? WORDMARKS["klarable-wordmark-16"] : ascender <= 24 ? WORDMARKS["klarable-wordmark-24"] : WORDMARKS["klarable-wordmark"];
  return <Mark m={{m}} title={{title}} {{...box(m.viewBox, ascender)}} {{...rest}} />;
}}

/** A pre-made product lockup: wordmark + descriptor, one artwork. Never assemble one from the Wordmark and typed text.
 *  Klarable Field is the named product; CRM and Office wait until Omar names them (copy/approved-copy.md).
 *  `ascender` in px, 25 minimum. */
export function ProductLockup({{ product, ascender = 28, ...rest }}: Base & {{ product: "field" | "crm" | "office"; ascender?: number }}) {{
  const m = WORDMARKS[`klarable-${{product}}`];
  const title = {{ field: "Klarable Field", crm: "Klarable CRM", office: "Klarable Office" }}[product];
  return <Mark m={{m}} title={{title}} {{...box(m.viewBox, Math.max(25, ascender))}} {{...rest}} />;
}}

/** The Coursed K alone: app icon, favicon, avatar, signage. Never beside the wordmark, never decoration.
 *  `size` in px, 16 minimum. Picks the cut drawn for that size: 16, 24 and 32 are pixel-hinted
 *  (render them at exactly that size); 33-63 the small cut; 64 and up the master. */
export function LogoSymbol({{ size = 64, title = "Klarable", ...rest }}: Base & {{ size?: number; title?: string }}) {{
  const m = size <= 16 ? SYMBOLS["klarable-symbol-16"] : size <= 24 ? SYMBOLS["klarable-symbol-24"] : size <= 32 ? SYMBOLS["klarable-symbol-32"]
    : size < 64 ? SYMBOLS["klarable-symbol-small"] : SYMBOLS["klarable-symbol"];
  return <Mark m={{m}} title={{title}} width={{size}} height={{size}} {{...rest}} />;
}}
'''
open(os.path.join(OUT, 'Logo.tsx'), 'w').write(tsx)
print('Logo.tsx written')


# ---------------------------------------------------------------- social avatar: the symbol on a white tile
# LinkedIn and X: square upload, shown square or cropped to a circle. The app-icon master (white tile,
# ink K at cap 0.62) keeps the K's corners inside the circle (furthest ink at 0.39 of the side from the centre).
SOC = os.path.join(HO, 'social'); os.makedirs(SOC, exist_ok=True)
for w in (400, 800):
    cairosvg.svg2png(url=os.path.join(HO, 'app-icons', 'source', 'app-icon.svg'), write_to=os.path.join(SOC, f'avatar-{w}.png'), output_width=w, output_height=w)
a = np.asarray(Image.open(os.path.join(SOC, 'avatar-800.png')).convert('RGB')).astype(int)
ink = np.argwhere(np.abs(a - np.array([0x1D, 0x2B, 0x45])).sum(axis=2) < 60)
far = (np.sqrt(((ink - 399.5) ** 2).sum(axis=1)).max()) / 800
assert far < 0.46, far
print(f'avatar-400/800.png written; furthest ink {far:.3f} of the side from the centre (circle crop safe < 0.5)')
