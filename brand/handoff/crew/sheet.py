#!/usr/bin/env python3
"""The crew master sheet (v1.3): anatomy, the crew laid on the R14 wall (device/wall.js), the real
corner values, palette, states, members, stickers. Writes crew/sheet.png.

    python3 brand/handoff/crew/sheet.py      (after build.py)

Type: stock IBM Plex Sans + Plex Mono (handoff/type/fonts); the render fails on any other font.
Colours: tokens only (crew.py reads them from tokens/tokens.json).
"""
import base64, json, os, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import crew as C  # noqa: E402

BRAND = os.path.normpath(os.path.join(HERE, '..', '..'))
WALL_JS = os.path.join(BRAND, 'handoff', 'device', 'wall.js')
MONO = os.path.join(BRAND, 'handoff', 'type', 'fonts')
STONE2 = C.tok('color.stone.200'); STONE3 = C.tok('color.stone.300'); STONE5 = C.tok('color.stone.500')
STONE6 = C.tok('color.stone.600'); TEXT2 = C.tok('color.ink.600'); TEXT3 = C.tok('color.ink.500')
fm = C.fm


WALL_HEX = {'stone-300': STONE3, 'stone-400': C.STONE, 'stone-500': STONE5, 'stone-600': STONE6, 'sky-400': C.SKY,
            'coral-500': C.CORAL}


def r14(fn, o):
    """A wall from the shipped engine (device/wall.js, R14): fn is 'wall' or 'countWall'. Returns the
    geometry and an SVG in token hex. Exactly one Sky unit when there is a today (the engine throws)."""
    js = (f"import * as W from {json.dumps(WALL_JS)}; const w = W.{fn}({json.dumps(o)}); const hex = {json.dumps(WALL_HEX)};"
          "console.log(JSON.stringify({W: w.W, H: w.H, h: w.h, j: w.j, uw: w.uw, step: w.step, line: w.line,"
          "svg: W.toSvg(w, { colour: (t) => hex[t] })}));")
    out = subprocess.run(['node', '--input-type=module', '-e', js], check=True, capture_output=True, text=True).stdout
    return json.loads(out.strip().splitlines()[-1])


def r14_inner(w):
    s = w['svg']
    return s[s.index('>') + 1:s.rindex('</svg>')]


def svg(body, box, H, w_px):
    x, y, w, h = box
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{fm(x*H)} {fm(y*H)} {fm(w*H)} {fm(h*H)}" '
            f'style="width:{w_px}px;height:auto;display:block;overflow:visible">{body}</svg>')


def lab(x, y, t, a='start', size=13, col=None, mono=False, weight=500):
    fam = "'IBM Plex Mono'" if mono else "'IBM Plex Sans'"
    return (f'<text x="{fm(x)}" y="{fm(y)}" font-family="{fam}" font-size="{size}" font-weight="{weight}" '
            f'fill="{col or TEXT2}" text-anchor="{a}">{t}</text>')


def anatomy():
    """The master at 240 px, measured."""
    H = 240; o = [C.bed(0, 0, H), C.block(0, 0, H)]
    labA = lambda *a, **k: lab(*a, **dict(k, size=k.get('size', 15)))
    d = TEXT2; hw = C.W / 2 * H
    ln = lambda x1, y1, x2, y2: o.append(f'<line x1="{fm(x1)}" y1="{fm(y1)}" x2="{fm(x2)}" y2="{fm(y2)}" stroke="{d}" stroke-width="1.2"/>')
    ln(-hw, -H - 28, hw, -H - 28); ln(-hw, -H - 34, -hw, -H - 22); ln(hw, -H - 34, hw, -H - 22)
    o.append(labA(0, -H - 38, '1.90 H', 'middle', mono=True))
    ln(hw + 24, -H, hw + 24, 0); ln(hw + 18, -H, hw + 30, -H); ln(hw + 18, 0, hw + 30, 0)
    o.append(labA(hw + 36, -H / 2 + 4, 'H', mono=True))
    o.append(f'<circle cx="{fm(-hw + 0.20*H)}" cy="{fm(-H + 0.20*H)}" r="{fm(0.20*H)}" fill="none" stroke="{C.DEEP}" stroke-width="1.2" stroke-dasharray="3 3"/>')
    o.append(labA(-hw - 14, -H + 14, 'top corners 0.20 H', 'end'))
    o.append(f'<circle cx="{fm(-hw + 0.08*H)}" cy="{fm(-0.08*H)}" r="{fm(0.08*H)}" fill="none" stroke="{C.DEEP}" stroke-width="1.2" stroke-dasharray="3 3"/>')
    o.append(labA(-hw - 14, -6, 'foot corners 0.08 H', 'end'))
    o.append(labA(-hw - 14, 0.10 * H + 2, 'bed 0.10 H, stone-500, flush', 'end'))
    ex = hw + 70; ey = -H * 0.80
    for i, t in enumerate(['Eyes: holes, option 14 shape', 'cut through the body: no fill,',
                           'the ground behind shows through', 'tall arches 0.38 × 0.54 H, gap 0.10 H',
                           'flat upper lid at 0.18', 'hole corners 0.04 top, 0.084 foot',
                           'ink pupil 55% of the hole, centred,', 'plain round, no highlight']):
        o.append(labA(ex, ey + i * 23, t, weight=600 if i == 0 else 500, col=C.INK if i == 0 else d))
    o.append(labA(ex, ey + 8 * 23 + 12, 'Three fixed flecks, stone-500,', col=d))
    o.append(labA(ex, ey + 9 * 23 + 12, 'only at 40 px and up.', col=d))
    return svg(''.join(o), (-1.95, -1.25, 4.35, 1.45), H, 960)


def wall_with_crew():
    """A count wall from device/wall.js (R14) at h 64: 11 days, 4 per course, whole units, toothed ends,
    running bond, continuous mortar beds 0.10 h, the last unit laid in the top course is the one Sky unit,
    the mason's line runs on to the end. The crew is laid on the top course at the same h."""
    w = r14('countWall', {'days': 11, 'perCourse': 4, 'h': 64})
    h, j, uw, step, Wend = w['h'], w['j'], w['uw'], w['step'], w['W']
    top_y = lambda r: -(r + 1) * (h + j)      # r counted from the bottom
    o = [f'<g transform="translate(0 {fm(top_y(2))})">{r14_inner(w)}</g>']
    y = top_y(2); lx = 3 * step + j
    # the crew, laid in running bond on today's course, on its own bed: the same unit, same h
    cx = step / 2 + step + uw / 2; base = y - j
    o.append(C.bed(cx, base, h)); o.append(C.block(cx, base, h, C.expr('pleased')))
    def vdim(x, y1, y2, t):
        o.append(f'<path d="M{fm(x)} {fm(y1)}V{fm(y2)}M{fm(x-4)} {fm(y1)}H{fm(x+4)}M{fm(x-4)} {fm(y2)}H{fm(x+4)}" stroke="{TEXT3}" stroke-width="1"/>')
        o.append(lab(x - 8, (y1 + y2) / 2 + 4, t, 'end', size=12, mono=True, col=TEXT3))
    vdim(-14, base - h, base, 'h')
    vdim(-14, top_y(1), top_y(1) + h, 'h')
    o.append(lab(cx - uw / 2, base - h - 12, 'crew 1.90 × 1.00 h', 'start', size=12, mono=True, col=TEXT3))
    o.append(lab(lx + 6, y - 8, "mason's line", 'start', size=12, mono=True, col=TEXT3))
    o.append(lab(0, 30, 'count wall (device/wall.js): whole units, toothed ends, today is the one Sky unit', size=12, mono=True, col=TEXT3))
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 {fm(top_y(2) - 2*h - 40)} {fm(Wend + 80)} {fm(3*(h+j) + 2*h + 84)}" '
            f'style="width:{fm(Wend + 80)}px;display:block;overflow:visible">{"".join(o)}</svg>')


def outlines():
    """The two outlines laid over each other at display size, and at 24 px where they are one."""
    H = 150; o = []
    w = C.W * H
    o.append(f'<path fill="{STONE3}" d="{C.unit_d(-w/2, -H, w, H, C.WALL_TOP, C.WALL_BOT)}"/>')
    o.append(f'<path fill="none" stroke="{C.INK}" stroke-width="1.6" stroke-dasharray="5 4" d="{C.unit_d(-w/2, -H, w, H, C.R_TOP, C.R_BOT)}"/>')
    o.append(f'<rect x="{fm(-w/2)}" y="0" width="{fm(w)}" height="{fm(0.10*H)}" fill="{STONE5}"/>')
    o.append(lab(0, -H / 2 - 6, 'wall unit, h 32 and up', 'middle', size=13, col=C.INK, weight=600))
    o.append(lab(0, -H / 2 + 14, 'filled: 0.06 h top, 0.03 h foot', 'middle', size=12))
    o.append(lab(0, -H / 2 + 32, 'dashed: the crew, 0.20 / 0.08', 'middle', size=12))
    x2 = w / 2 + 70; s = 24; ws = C.W * s
    o.append(f'<path fill="{STONE3}" d="{C.unit_d(x2, -s, ws, s, 0.20, 0.08)}"/>')
    o.append(f'<rect x="{fm(x2)}" y="0" width="{fm(ws)}" height="2.4" fill="{STONE5}"/>')
    o.append(C.bed(x2 + ws + 18 + ws / 2, 0, s) + C.block(x2 + ws + 18 + ws / 2, 0, s, detail=False))
    o.append(lab(x2, 26, 'h 24: the wall unit', size=12))
    o.append(lab(x2, 42, 'and the crew share', size=12))
    o.append(lab(x2, 58, 'one outline', size=12))
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{fm(-w/2 - 4)} {fm(-H - 8)} {fm(w + 70 + 2*ws + 18 + 70)} {fm(H + 76)}" '
            f'style="width:{fm(w + 70 + 2*ws + 18 + 70)}px;display:block;overflow:visible">{"".join(o)}</svg>')


def chips():
    rows = [('stone-400', C.CONC, 'body (the wall’s second face)'), ('stone-500', C.BED, 'bed and three flecks (the wall’s mortar)'),
            ('crew-pupil · ink-900', C.PUPIL, 'pupils'),
            ('eyes · no colour', None, 'holes: the ground behind shows through')]
    hole = (f'repeating-conic-gradient({STONE3} 0 25%, {C.SURFACE} 0 50%) 0 0/10px 10px')
    return ''.join(f'<div class="chip"><i style="background:{h or hole}"></i><b>{n} <code>{h or "none"}</code></b><em>{d}</em></div>'
                   for n, h, d in rows)


def pose_cell(ex, extra, label, sub):
    return (f'<div class="cell">{svg(C.pose(ex, extra, H=100), C.STAGE, 100, 176)}'
            f'<b>{label}</b><span>{sub}</span></div>')


def member_cell(m, job):
    body, _ = C.MEMBERS[m]
    return (f'<div class="cell">{svg(C.pose("neutral", None, H=100, body=body), (-1.0, -1.08, 2.0, 1.3), 100, 132)}'
            f'<b>{m.title()}</b><span>{job}</span></div>')


def sticker_cell(k):
    f = os.path.join(HERE, 'stickers', C.STICKER_FILES[k] + '.png')
    b = base64.b64encode(open(f, 'rb').read()).decode()
    return f'<div class="stk"><img src="data:image/png;base64,{b}" width="92" height="92" alt=""></div>'


def fonts():
    return (f"@font-face{{font-family:'IBM Plex Sans';font-weight:100 700;src:url('file://{MONO}/ibm-plex-sans-var-latin.woff2') format('woff2')}}\n"
            f"@font-face{{font-family:'IBM Plex Mono';font-weight:400;src:url('file://{MONO}/ibm-plex-mono-400.woff2') format('woff2')}}\n"
            f"@font-face{{font-family:'IBM Plex Mono';font-weight:500;src:url('file://{MONO}/ibm-plex-mono-500.woff2') format('woff2')}}\n")


def html():
    C.reset_ids('kl-sheet-')
    states = [('neutral', None, 'neutral', 'At rest, looking at you'), ('focused', None, 'focused', 'Eyes on the work'),
              ('thinking', None, 'thinking', 'Weighing it'), ('pleased', None, 'pleased', 'Cheeks up'),
              ('done', 'burst', 'sent', 'The one big moment'), ('drowsy', None, 'drowsy', 'Site closed'),
              ('asleep', 'zzz', 'offline', 'Off the clock')]
    jobs = {'closer': 'Finishes the report', 'counter': 'Counts what comes in', 'planner': 'Plans the week',
            'chaser': 'Chases sign-offs'}
    return f'''<!doctype html><html><head><meta charset="utf-8"><style>
{fonts()}
* {{ box-sizing: border-box; }}
body {{ margin: 0; background: {C.WHITE}; color: {C.INK}; font-family: 'IBM Plex Sans'; width: 1600px;
  -webkit-font-smoothing: antialiased; font-variant-numeric: lining-nums tabular-nums; }}
.wrap {{ padding: 64px 72px 64px; }}
.eyebrow {{ font-family: 'IBM Plex Mono'; font-size: 12px; color: {TEXT2}; letter-spacing: .04em; margin-bottom: 18px; }}
h1 {{ font-family: 'IBM Plex Sans'; font-size: 64px; font-weight: 600; letter-spacing: -0.025em; line-height: 1.02; margin: 0 0 14px; }}
h2 {{ font-size: 12px; font-weight: 600; letter-spacing: .07em; text-transform: uppercase; color: {TEXT2}; margin: 0 0 20px; }}
p.lead {{ font-size: 20px; color: {TEXT2}; margin: 0 0 40px; max-width: 1080px; line-height: 1.45; text-wrap: pretty; }}
p.lead b {{ color: {C.INK}; font-weight: 600; }}
.row {{ display: flex; gap: 28px; align-items: stretch; }}
.card {{ background: {C.SURFACE}; border: 1px solid {STONE3}; border-radius: 16px; padding: 28px 32px; }}
.chips {{ display: grid; gap: 12px; }}
.chip {{ display: grid; grid-template-columns: 28px 1fr; column-gap: 12px; align-items: center; font-size: 14px; }}
.chip i {{ grid-row: span 2; width: 28px; height: 28px; border-radius: 5px 5px 2px 2px; display: block; box-shadow: inset 0 0 0 1px rgba(29,43,69,.08); }}
.chip b {{ font-weight: 600; }} .chip code {{ font-family: 'IBM Plex Mono'; font-weight: 400; font-size: 12px; color: {TEXT2}; margin-left: 6px; }}
.chip em {{ font-style: normal; font-size: 13px; color: {TEXT2}; }}
.cells {{ display: flex; gap: 14px; justify-content: space-between; }}
.cell {{ display: flex; flex-direction: column; align-items: center; gap: 3px; }}
.cell b {{ font-weight: 600; font-size: 16px; margin-top: 8px; }}
.cell span {{ font-size: 13px; color: {TEXT2}; }}
.stk {{ background: {STONE2}; border-radius: 12px; padding: 4px; }}
.note {{ font-size: 15px; color: {TEXT2}; line-height: 1.5; margin: 16px 0 0; text-wrap: pretty; }}
table {{ border-collapse: collapse; font-size: 14px; width: 100%; }}
td {{ padding: 9px 0; border-top: 1px solid {STONE3}; vertical-align: top; }}
td:first-child {{ color: {TEXT2}; width: 38%; padding-right: 14px; }}
td.m {{ font-family: 'IBM Plex Mono'; font-size: 13px; }}
section {{ margin-top: 28px; }}
</style></head><body><div class="wrap">
<div class="eyebrow">KLARABLE · CREW MASTER SHEET · BRAND KIT V1.3 · 2 DEC 2026</div>
<h1>The crew block</h1>
<p class="lead">The crew is the wall’s own unit with a pair of eyes: 1.90 by 1.00, the same stone-400 face, on the same
stone-500 bed. Every pose, member and sticker is generated from <b>crew/crew.py</b>. The master was corrected by hand at 240 px
in R14: the silhouette, the eye shapes and the pupils. <b>The eyes are holes</b>, cut through the block like a concrete
block’s cores: no colour in them, whatever is behind shows through (grounds and the white-plate rule: grounds-test.png).</p>
<div class="row">
  <div class="card" style="flex:1"><h2>Anatomy · master, 240 px</h2>{anatomy()}</div>
  <div class="card" style="flex:0 0 400px"><h2>Palette · tokens only</h2><div class="chips">{chips()}</div>
  <p class="note">Flat, opaque fills. No lip, foot band, gradient, gloss, outline or shadow. No highlight in the pupil.
  The eyes carry no colour and have no token: whatever is behind the block shows through. On deep, ink
  and walls the crew sits on the white plate.</p></div>
</div>
<section class="card"><h2>Same block as the wall · the R14 wall, h 64</h2>
  <div class="row" style="gap:44px;align-items:flex-start">
    <div style="flex:0 0 auto">{wall_with_crew()}</div>
    <div style="flex:0 0 auto;padding-top:6px">{outlines()}</div>
  </div>
  <div class="row" style="gap:44px;margin-top:8px">
    <div style="flex:1"><table>
      <tr><td>Ratio</td><td class="m">1.90 : 1, both (walls trim 1.89–1.97 to end on whole units)</td></tr>
      <tr><td>Face</td><td class="m">stone-400, both (walls mix in stone-300)</td></tr>
      <tr><td>Bed</td><td class="m">stone-500, 0.10 h, min 1.5 px, flush, both</td></tr>
    </table></div>
    <div style="flex:1"><table>
      <tr><td>Wall corners, h 32 and up</td><td class="m">0.06 h top · 0.03 h foot</td></tr>
      <tr><td>Wall corners, h &lt; 32</td><td class="m">0.20 h top · 0.08 h foot</td></tr>
      <tr><td>Crew corners, every size</td><td class="m">0.20 H top · 0.08 H foot</td></tr>
    </table></div>
  </div>
  <p class="note">Only the arris differs: at display size the wall is masonry and sharpens, and the crew keeps the softer
  0.20 top because it is a character. On a wall it is laid like the next block, in running bond, at the wall’s h.
  Today stays one Sky unit; the crew is never Sky.</p>
</section>
<section class="row">
  <div class="card" style="flex:1"><h2>States · one stage, so the block never changes size</h2>
  <div class="cells">{''.join(pose_cell(*s) for s in states[:4])}</div>
  <div class="cells" style="justify-content:flex-start;gap:58px;margin-top:20px">{''.join(pose_cell(*s) for s in states[4:])}</div></div>
</section>
<section class="row">
  <div class="card" style="flex:0 0 640px"><h2>Members · same face, own colour</h2>
  <div class="cells">{''.join(member_cell(m, j) for m, j in jobs.items())}</div></div>
  <div class="card" style="flex:1"><h2>Stickers · 512 px, one scale, always on a bed</h2>
  <div class="cells">{''.join(sticker_cell(k) for k in C.STICKER_FILES)}</div></div>
</section>
</div></body></html>'''


RENDER = r"""
import { createRequire } from 'node:module';
const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright');
const [src, out] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
await p.goto('file://' + src);
await p.evaluate(() => document.fonts.ready);
const bad = await p.evaluate(() => [...document.fonts].filter(f => f.status === 'error').map(f => f.family));
if (bad.length) throw new Error('fonts failed: ' + bad);
await p.screenshot({ path: out, fullPage: true });
// font check: every glyph on the page must be set in IBM Plex Sans or Plex Mono
const cdp = await p.context().newCDPSession(p); await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: 'body, body *' });
const fonts = {};
for (const id of nodeIds) { try { for (const f of (await cdp.send('CSS.getPlatformFontsForNode', { nodeId: id })).fonts) fonts[f.familyName] = (fonts[f.familyName] ?? 0) + f.glyphCount; } catch {} }
const off = Object.keys(fonts).filter(f => !['IBM Plex Sans', 'IBM Plex Mono'].includes(f.replace(/ (Regular|Medium|SemiBold)$/, '')));
console.log(out.split('/').pop(), JSON.stringify(fonts), off.length ? 'OFF-FONT ' + off : 'fonts ok');
await b.close();
if (off.length) process.exit(1);
"""

if __name__ == '__main__':
    with tempfile.TemporaryDirectory(dir=os.environ.get('TMPDIR')) as td:
        src = os.path.join(td, 'sheet.html'); open(src, 'w').write(html())
        js = os.path.join(td, 'r.mjs'); open(js, 'w').write(RENDER)
        subprocess.run(['node', js, src, os.path.join(HERE, 'sheet.png')], check=True)
    print('sheet.png')
