#!/usr/bin/env python3
"""Build handoff/logo/ and handoff/app-icons/.

    python3 build/logo.py

Symbol: the Coursed K (concepts/R13-mark). Wordmark: R15 "Section" exactly as drawn
(concepts/R15-wordmark-A/svg/wordmark-F2-section{,-small}.svg); only invisible production
fixes here (structure, number cleanup, currentColor, viewBox), checked pixel for pixel against
the R15 file. Product lockups: the wordmark plus a descriptor in stock IBM Plex Sans Medium,
outlined (social/fonts/IBMPlexSans-Medium.ttf). Every logo SVG is outlined (no <text>),
fill="currentColor", viewBox only, no ids, no background rect.
"""
import json, os, re, shutil, sys, cairosvg

HERE = os.path.dirname(os.path.abspath(__file__))
HO = os.path.dirname(HERE)
BRAND = os.path.dirname(HO)
MARK = os.path.join(BRAND, 'concepts', 'R13-mark')
WM = os.path.join(BRAND, 'concepts', 'R15-wordmark-A', 'svg')
OUT = os.path.join(HO, 'logo')
INK, CREAM = '#1D2B45', '#F8F2E8'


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
    for cw, col in [('', INK), ('-cream', CREAM)]:
        made.append(write(f'{name}{cw}.svg', clean(src, title, col, note + (' Colourway: cream, on ink only.' if cw else ' Colourway: ink.'))))

# PNG exports (transparent) of the large forms
for name in ['klarable-symbol']:
    for cw in ['', '-cream']:
        for w in (256, 512, 1024):
            base = os.path.basename(name)
            png(os.path.join(OUT, f'{name}{cw}.svg'), os.path.join(OUT, 'png', f'{base}{cw}@{w}.png'), w)

# app icons: the Next.js file set, as shipped by R13-mark (ICO only, no SVG favicon)
AI = os.path.join(HO, 'app-icons')
readme = open(os.path.join(AI, 'README.md')).read() if os.path.isfile(os.path.join(AI, 'README.md')) else None
if os.path.isdir(AI): shutil.rmtree(AI)
shutil.copytree(os.path.join(MARK, 'favicon', 'next'), os.path.join(AI, 'next'))
os.makedirs(os.path.join(AI, 'source'))
shutil.copy(os.path.join(SV, 'symbol-app-icon-cream.svg'), os.path.join(AI, 'source', 'app-icon.svg'))
shutil.copy(os.path.join(SV, 'symbol-app-icon-cream-1024.png'), os.path.join(AI, 'source', 'app-icon-1024.png'))
for n in ('favicon-16.png', 'favicon-32.png', 'favicon-48.png'):
    shutil.copy(os.path.join(MARK, 'favicon', n), os.path.join(AI, 'source', n))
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

SMALL_PX = 730 / 16          # the small cut's pixel: 45.625 units (R15 notes: 16 px grid)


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
for name, src, note in [
    ('klarable-wordmark', 'wordmark-F2-section.svg', 'Klarable wordmark (R15 Section), display master: 25 px ascender and up.'),
    ('klarable-wordmark-small', 'wordmark-F2-section-small.svg', 'Klarable wordmark (R15 Section), small cut: drawn on a 16 px grid, for 16-24 px ascender.'),
]:
    s = open(os.path.join(WM, src)).read()
    orig_ds = re.findall(r'\sd="([^"]+)"', s)
    ds = [clean_d(d) for d in orig_ds]
    x0, y0, x1, y1 = bounds(ds)
    assert (round(x0, 2), round(y0, 2)) == (0, -730), (name, x0, y0)
    if name.endswith('small'):
        # keep the 16 px grid: box = whole pixels (85 x 16 at 16 px), origin on the K's first pixel
        wpx = int(-(-x1 // SMALL_PX)); vb = f'0 -730 {wpx * SMALL_PX!r} 730'
    else:
        vb = f'0 -730 {fmt(x1)} {fmt(y1 + 730)}'   # exact ink box (the e overshoots the baseline by 10)
    # invisible-change proof: the cleaned drawing rasterises like the R15 file
    ovb = re.search(r'viewBox="([^"]+)"', s).group(1)
    for hpx in (16, 24, 48, 200):
        a = raster(svg_doc(ovb, orig_ds, '#000', ''), hpx); b = raster(svg_doc(ovb, ds, "#000", ""), hpx)
        assert a.shape == b.shape and np.abs(a - b).max() <= 2, (name, hpx, np.abs(a - b).max())
    wordmarks[name] = (vb, ds)
    for cw, col in [('', INK), ('-cream', CREAM)]:
        made.append(write(f'{name}{cw}.svg', svg_doc(vb, ds, col, note + (' Colourway: cream, on ink only.' if cw else ' Colourway: ink.'))))

# ---------------------------------------------------------------- product lockups (wordmark + Plex Sans Medium)
import uharfbuzz as hb
FONT = os.path.join(HO, 'social', 'fonts', 'IBMPlexSans-Medium.ttf')
ttf = TTFont(FONT); gs = ttf.getGlyphSet(); order = ttf.getGlyphOrder()
blob = hb.Blob.from_file_path(FONT); hbf = hb.Font(hb.Face(blob))
# Optical tuning (units of the wordmark, ascender 730):
#  - size: Plex ascender 740 and x-height 520 -> 0.985 puts the descriptor's ascenders at 729 and x-height
#    at 512, on the wordmark's 730 and 510; Plex caps (698 -> 688) sit just under the K (700): subordinate.
#  - Medium stems (~90 -> 88) stay lighter than the wordmark's 100: the wordmark leads.
#  - tracking -10 per glyph, to the wordmark's tighter texture (its letter gaps are ~100 units).
#  - gap from the e's ink: 290 to a straight first letter (F), 255 to a round one (C, O), i.e. one optical word space.
DESC_SCALE, DESC_TRACK = 0.985, -10
GAP = {'straight': 290, 'round': 255}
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
    note = f'Product lockup: Klarable wordmark + "{word}" in IBM Plex Sans Medium (outlined), shared baseline. 25 px ascender and up.'
    for cw, col in [('', INK), ('-cream', CREAM)]:
        made.append(write(f'product/klarable-{key}{cw}.svg', svg_doc(vb, allds, col, note + (' Colourway: cream, on ink only.' if cw else ' Colourway: ink.'), title)))
    wordmarks[f'klarable-{key}'] = (vb, allds)

# PNGs at @1x / @2x (transparent). Master and lockups at 32 px ascender, small cut at 16 px.
for name, asc in [('klarable-wordmark', 32), ('klarable-wordmark-small', 16), ('product/klarable-field', 32),
                  ('product/klarable-crm', 32), ('product/klarable-office', 32)]:
    vb = [float(v) for v in wordmarks[name.split('/')[-1]][0].split()]
    for cw in ['', '-cream']:
        for k in (1, 2):
            h = round(asc * k * vb[3] / 730)
            w = round(h * vb[2] / vb[3])
            outp = os.path.join(OUT, 'png', f'{os.path.basename(name)}{cw}@{k}x.png')
            cairosvg.svg2png(url=os.path.join(OUT, f'{name}{cw}.svg'), write_to=outp, output_width=w, output_height=h)
print('wordmark, small cut, 3 product lockups, PNGs written')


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
wmk = entries(['klarable-wordmark', 'klarable-wordmark-small', 'product/klarable-field', 'product/klarable-crm', 'product/klarable-office'])
tsx = f'''// Klarable logo components for Next.js 16 / React 19. Generated by brand/handoff/build/logo.py; do not edit.
// Copy to apps/website/src/components/brand/Logo.tsx. All marks are outlined artwork filled with currentColor:
// set the colour with a token class (text-text for ink; text-on-action for cream on an ink field).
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

/** The Klarable wordmark: the default logo (header, footer, documents, OG images).
 *  `ascender` in px = height of the l, top to baseline; 16 minimum. Picks the cut drawn for the size:
 *  16-24 the small cut (drawn on a 16 px grid: crispest at exactly 16), 25 and up the display master.
 *  Clear space: the x-height (0.7 x ascender) on every side; logo/README.md. */
export function Wordmark({{ ascender = 28, title = "Klarable", ...rest }}: Base & {{ ascender?: number; title?: string }}) {{
  const m = ascender <= 24 ? WORDMARKS["klarable-wordmark-small"] : WORDMARKS["klarable-wordmark"];
  return <Mark m={{m}} title={{title}} {{...box(m.viewBox, ascender)}} {{...rest}} />;
}}

/** A pre-made product lockup: wordmark + descriptor, one artwork. Never assemble one from the Wordmark and typed text.
 *  Only "field" may appear on the website for now (copy/approved-copy.md: CRM and Office are not named on the site yet).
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


# ---------------------------------------------------------------- social avatar: the symbol on a cream tile
# LinkedIn and X: square upload, shown square or cropped to a circle. The app-icon master (cream tile,
# ink K at cap 0.62) keeps the K's corners inside the circle (furthest ink at 0.39 of the side from the centre).
SOC = os.path.join(HO, 'social'); os.makedirs(SOC, exist_ok=True)
for w in (400, 800):
    cairosvg.svg2png(url=os.path.join(HO, 'app-icons', 'source', 'app-icon.svg'), write_to=os.path.join(SOC, f'avatar-{w}.png'), output_width=w, output_height=w)
a = np.asarray(Image.open(os.path.join(SOC, 'avatar-800.png')).convert('RGB')).astype(int)
ink = np.argwhere(np.abs(a - np.array([0x1D, 0x2B, 0x45])).sum(axis=2) < 60)
far = (np.sqrt(((ink - 399.5) ** 2).sum(axis=1)).max()) / 800
assert far < 0.46, far
print(f'avatar-400/800.png written; furthest ink {far:.3f} of the side from the centre (circle crop safe < 0.5)')
