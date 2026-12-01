#!/usr/bin/env python3
"""The eyes are holes: readability on six grounds, and the sticker die-cut test. Writes
crew/grounds-test.png.

    python3 brand/handoff/crew/grounds.py      (after build.py)

Grounds: cream (stone-100), Sky (sky-400), deep (sky-700), ink (ink-900), a busy real photo
(concepts/R13-photo/graded), the R13 masonry wall. Each column shows the crew as drawn at
120, 48 and 28 px, then the crew under the rule (on the cream plate where the ground needs it).
The last band is the sticker test: holes cut through the sticker (A) against holes that show
the sticker's own backing (B, shipped).
"""
import base64, io, os, subprocess, sys, tempfile

import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import crew as C  # noqa: E402
import build as B  # noqa: E402
import sheet as S  # noqa: E402

BRAND = S.BRAND
PHOTO = os.path.join(BRAND, 'concepts', 'R13-photo', 'graded', 'r13-02-cairo-red-brick-blocks.jpg')
PHOTO2 = os.path.join(BRAND, 'concepts', 'R13-photo', 'graded', 'r13-13-rebar-tying-iraq.jpg')
fm = C.fm
CW, CH = 222, 168     # one cell


def b64(path_or_img, fmt='JPEG'):
    if isinstance(path_or_img, str):
        im = Image.open(path_or_img).convert('RGB')
        im.thumbnail((1400, 1400))
    else:
        im = path_or_img
    buf = io.BytesIO(); im.save(buf, fmt, quality=88)
    return f'data:image/{fmt.lower()};base64,' + base64.b64encode(buf.getvalue()).decode()


def wall_bg(w, h, uh=40, seed=0):
    """The R13 wall at h 40 (corners 0.06 / 0.03, stone-500 bed 0.10 h, two batch faces)."""
    j = 0.10 * uh; uw = C.W * uh; step = uw + j
    o = [f'<rect width="{w}" height="{h}" fill="{C.BED}"/>']
    r = 0
    y = -uh * 0.35
    while y < h:
        x = -(step / 2 if r % 2 else 0) - 14
        k = 0
        while x < w:
            f = (C.STONE if (k + r + seed) % 3 else S.STONE3)
            o.append(f'<path fill="{f}" d="{C.unit_d(x, y, uw, uh, C.WALL_TOP, C.WALL_BOT)}"/>')
            x += step; k += 1
        y += uh + j; r += 1
    return f'<svg class="bg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{"".join(o)}</svg>'


GROUNDS = [   # key, label, css background, needs the plate
    ('cream', 'Cream · stone-100', C.CREAM, False),
    ('sky', 'Sky · sky-400', C.SKY, False),
    ('deep', 'Deep · sky-700', C.DEEP, True),
    ('ink', 'Ink · ink-900', C.INK, True),
    ('photo', 'Busy photo', None, True),
    ('wall', 'Masonry wall', None, True),
]
VERDICT = {
    'cream': ('Reads', 'Holes show cream; ink pupils on cream. The home ground.'),
    'sky': ('Reads', 'Holes show Sky; ink on Sky is strong. Fine for Sky fields.'),
    'deep': ('Pupils lost', 'Ink pupils in deep holes go dark on dark. Use the plate.'),
    'ink': ('Pupils lost', 'Ink pupils vanish into ink holes. Use the plate.'),
    'photo': ('Pupils lost', 'The photo breaks the hole; the face turns to noise. Use the plate.'),
    'wall': ('Unclear', 'Stone on stone: the body melts into the wall. Use the plate.'),
}


def ground_style(key, pos='50% 50%'):
    g = dict((k, c) for k, _, c, _ in GROUNDS)[key]
    if key == 'photo':
        src = PHOTO if pos != 'alt' else PHOTO2
        return f"background:url('{PHOTOS[src]}') center/cover"
    if key == 'wall':
        return f'background:{C.BED}'
    if key == 'cream':
        return f'background:{g};box-shadow:inset 0 0 0 1px {S.STONE3}'
    return f'background:{g}'


def cell(key, body, pos='50% 50%', note=''):
    bg = wall_bg(CW, CH, seed=len(body) % 3) if key == 'wall' else ''
    return (f'<div class="cell" style="{ground_style(key, pos)}">{bg}'
            f'<svg class="fg" viewBox="0 0 {CW} {CH}" width="{CW}" height="{CH}">{body}</svg>{note}</div>')


def crew_at(H, ex='neutral', x=CW / 2, y=None, plate=False, detail=None):
    y = y if y is not None else CH / 2 + H / 2
    o = []
    if plate:
        o.append(C.plate(x, y, H))
    o.append(C.bed(x, y, H))
    o.append(C.block(x, y, H, C.expr(ex), detail=(H >= 40) if detail is None else detail))
    return ''.join(o)


def rows_for(key, need):
    c = []
    c.append(cell(key, crew_at(64, 'neutral', y=CH / 2 + 34)))
    trio = (crew_at(32, 'pleased', x=40, y=CH / 2 + 16, detail=False) + crew_at(32, 'focused', x=CW / 2, y=CH / 2 + 16, detail=False)
            + crew_at(32, 'asleep', x=CW - 40, y=CH / 2 + 16, detail=False))
    c.append(cell(key, trio, pos='alt'))
    c.append(cell(key, crew_at(28, 'neutral', x=CW / 2 - 50) + crew_at(18, 'pleased', x=CW / 2 + 40)))
    if need:
        c.append(cell(key, crew_at(64, 'pleased', y=CH / 2 + 34, plate=True)))
    else:
        c.append(cell(key, crew_at(64, 'pleased', y=CH / 2 + 34)))
    return c


# ---------------------------------------------------------------- sticker A / B
def sticker_variants():
    boxes = {k: B.sticker_box(k) for k in C.STICKER_FILES}
    inner = 512 - 2 * (B.MARGIN + B.KEYLINE); k = min(inner / max(b[2], b[3]) for b in boxes.values())

    def art(kind, solid):
        x, y, w, h = boxes[kind]
        tx = 256 - (x + w / 2) * k; ty = 256 - (y + h / 2) * k - 2
        orig = C._op
        if solid:   # the same art with the holes left uncut
            C._op = lambda a, b, op: a if op == 'DIFFERENCE' and a is C.BODY_PP else orig(a, b, op)
        try:
            C.reset_ids('kl-t-'); a = C.sticker_art(kind)
        finally:
            C._op = orig
        with tempfile.TemporaryDirectory() as td:
            p = os.path.join(td, 'a.svg')
            open(p, 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">'
                               f'<g transform="translate({tx} {ty}) scale({k})">{a}</g></svg>')
            B.png(p, os.path.join(td, 'a.png'), 512)
            return np.array(Image.open(os.path.join(td, 'a.png')).convert('RGBA'))
    out = {}
    for kind in ('onit', 'sent', 'off'):
        b = np.array(Image.open(os.path.join(HERE, 'stickers', C.STICKER_FILES[kind] + '.png')).convert('RGBA'))
        a_solid, a_cut = art(kind, True), art(kind, False)
        hole = (a_solid[..., 3] > 0) & (a_cut[..., 3] < 255)
        a = b.copy()
        a[..., 3] = np.where(hole, (a[..., 3] * (a_cut[..., 3] / 255.0)).astype(np.uint8), a[..., 3])
        out[kind] = (b64(Image.fromarray(a), 'PNG'), b64(Image.fromarray(b), 'PNG'))
    return out


PHOTOS = {}


def html():
    PHOTOS[PHOTO] = b64(PHOTO); PHOTOS[PHOTO2] = b64(PHOTO2)
    C.reset_ids('kl-grounds-')
    cols = []
    for key, label, _, need in GROUNDS:
        v, why = VERDICT[key]
        cls = 'ok' if v == 'Reads' else 'no'
        cs = rows_for(key, need)
        cols.append(f'<div class="col"><h3>{label}</h3>{"".join(cs[:3])}'
                    f'<div class="v {cls}"><b>{v}</b>{why}</div>'
                    f'<div class="rule">{"Rule: cream plate" if need else "Rule: as is"}</div>{cs[3]}</div>')
    st = sticker_variants()
    chat = f'background:{S.STONE2}'
    ph = f"background:url('{PHOTOS[PHOTO]}') center 70%/cover"
    def strip(i, bg):
        return ''.join(f'<img src="{st[k][i]}" width="150" height="150" alt="">' for k in st)
    stick = (f'<div class="sab"><div><h3>A · holes cut through the sticker</h3>'
             f'<div class="sg" style="{chat}">{strip(0, chat)}</div><div class="sg" style="{ph}">{strip(0, ph)}</div>'
             f'<p class="cap">The pupil has nothing to sit on: it floats in a void. On the chat ground the eyes '
             f'turn the same beige as the chat and go flat; on a photo they fill with noise and lose their shape.</p></div>'
             f'<div><h3>B · holes show the sticker’s own backing (shipped)</h3>'
             f'<div class="sg" style="{chat}">{strip(1, chat)}</div><div class="sg" style="{ph}">{strip(1, ph)}</div>'
             f'<p class="cap">The holes go through the block, not the sticker: the white vinyl is what sits '
             f'behind it, so it is what shows through, and the printed pupil sits on it. Same read on every ground. '
             f'This is how a real die-cut sticker of a hollow block would look.</p></div></div>')
    return f'''<!doctype html><html><head><meta charset="utf-8"><style>
{S.fonts()}
* {{ box-sizing: border-box; }}
body {{ margin: 0; background: {C.CREAM}; color: {C.INK}; font-family: 'Klarable Sans Text'; width: 1600px;
  -webkit-font-smoothing: antialiased; }}
.wrap {{ padding: 56px 64px 56px; }}
.eyebrow {{ font-family: 'IBM Plex Mono'; font-size: 12px; color: {S.TEXT2}; letter-spacing: .04em; margin-bottom: 16px; }}
h1 {{ font-family: 'Klarable Sans Display'; font-size: 56px; font-weight: 600; letter-spacing: -0.04em; line-height: .96; margin: 0 0 14px; }}
p.lead {{ font-size: 19px; color: {S.TEXT2}; margin: 0 0 32px; max-width: 1180px; line-height: 1.45; }}
p.lead b {{ color: {C.INK}; font-weight: 600; }}
.grid {{ display: flex; gap: 14px; }}
.col {{ flex: 0 0 {CW}px; display: flex; flex-direction: column; gap: 8px; }}
h3 {{ font-size: 13px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: {S.TEXT2}; margin: 0 0 4px; }}
.cell {{ position: relative; width: {CW}px; height: {CH}px; border-radius: 10px; overflow: hidden; }}
.cell svg {{ position: absolute; left: 0; top: 0; display: block; }}
.v {{ font-size: 13.5px; line-height: 1.4; color: {S.TEXT2}; min-height: 76px; padding-top: 4px; }}
.v b {{ display: block; font-size: 15px; margin-bottom: 2px; }}
.v.ok b {{ color: {C.INK}; }} .v.no b {{ color: {C.CORAL}; }}
.rule {{ font-size: 12px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: {C.INK};
  border-top: 1px solid {S.STONE3}; padding-top: 10px; }}
.rows {{ display: flex; flex-direction: column; gap: 8px; padding-top: 25px; font-size: 12px; color: {S.TEXT2};
  font-family: 'IBM Plex Mono'; flex: 0 0 76px; }}
.rows div {{ height: {CH}px; display: flex; align-items: center; }}
.box {{ background: {C.SURFACE}; border: 1px solid {S.STONE3}; border-radius: 16px; padding: 24px 28px; margin-top: 28px; }}
.box h2 {{ font-size: 12px; font-weight: 600; letter-spacing: .07em; text-transform: uppercase; color: {S.TEXT2}; margin: 0 0 14px; }}
.box ul {{ margin: 0; padding-left: 20px; font-size: 16px; line-height: 1.6; }}
.sab {{ display: flex; gap: 28px; }} .sab > div {{ flex: 1; }}
.sg {{ display: flex; justify-content: space-around; padding: 10px; border-radius: 10px; margin-bottom: 8px; }}
.cap {{ font-size: 14px; color: {S.TEXT2}; line-height: 1.5; margin: 6px 0 0; }}
</style></head><body><div class="wrap">
<div class="eyebrow">KLARABLE · CREW · THE EYES ARE HOLES · GROUNDS TEST · 30 NOV 2026</div>
<h1>The eyes are holes</h1>
<p class="lead">The option-14 eye shapes are cut out of the block, like a concrete block’s cores. Nothing is drawn in them:
whatever is behind the block shows through, and the plain ink pupil sits in the hole. Rows: 64 px, 32 px
(pleased, focused, asleep), 28 and 18 px. <b>Rule: on cream and Sky the crew stands as it is. On deep, ink, photos and
walls it sits on a cream plate</b> (crew.py <code>plate()</code>), so the holes show cream and the pupils always read.</p>
<div class="grid">{''.join(cols)}</div>
<div class="box"><h2>The rule</h2><ul>
<li>The eyes are holes. Never fill them with a colour, in any file, at any size.</li>
<li>Cream (stone-100) and Sky are the crew’s grounds. Stone-200 and white surfaces work the same as cream.</li>
<li>On deep, ink, any photo or a drawn wall behind it, put the crew on the cream plate: a course-cornered cream tile, 0.42 H of cream round the block and its bed.</li>
<li>On a wall, lay the crew on the top course (behind it is the page), never in front of the wall face.</li>
<li>Stickers keep their white backing behind the holes (B below). The holes are cut through the block, not the sticker.</li>
</ul></div>
<div class="box"><h2>Stickers · test both, ship B</h2>{stick}</div>
</div></body></html>'''


if __name__ == '__main__':
    with tempfile.TemporaryDirectory(dir=os.environ.get('TMPDIR')) as td:
        src = os.path.join(td, 'g.html'); open(src, 'w').write(html())
        js = os.path.join(td, 'r.mjs'); open(js, 'w').write(S.RENDER)
        subprocess.run(['node', js, src, os.path.join(HERE, 'grounds-test.png')], check=True)
    print('grounds-test.png')
