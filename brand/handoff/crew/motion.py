#!/usr/bin/env python3
"""Bring the shipped crew motion (motion/*.html) onto the canonical crew, then re-capture
the GIFs.

    python3 brand/handoff/crew/motion.py

The timing and choreography stay exactly as shipped (R7/R10 motion engine). What changes:
  - body outline: crew.py's (the wall's unit outline, 0.20 H / 0.08 H circular corners)
  - flat opaque fills from tokens: stone-400 body, three stone-500 flecks, no lip, no foot band,
    no gradient, no K stamp, no ground shadow (R14: the crew is the wall's unit)
  - the bed is the wall's mortar: stone-500, 0.10 H, flush, no groove
  - the eyes are HOLES (taste.md, 30 Nov evening): the engine's own option-14 cores (timing and lids
    are tied to them) are cut out of the body with a mask that follows every lid, blink and cheek;
    nothing is drawn in them but the ink pupil, so the ground shows through
  - every palette colour is a token
  - v1.2, the R14 wall: the laid units beside the crew are wall units (0.06 / 0.03 corners at display
    size), laid in mortar (0.10 H joints, perpends filled with the stone-500 bed, one continuous bed),
    and they stay still: only the crew bounces (the wall never cheers)
Idempotent: run it again after crew.py or tokens.json change.
Needs node + Playwright (/opt/node-tools) and ffmpeg.
"""
import json, os, re, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import crew as C  # noqa: E402

MD = os.path.join(HERE, 'motion')
S = 100  # the engine draws at REF 100


def scaled_body():
    """The crew outline at the engine's REF scale (drawn directly: arc flags must not be scaled)."""
    return C.unit_d(-C.W / 2 * S, -S, C.W * S, S, C.R_TOP, C.R_BOT)


PAL = {"ground": C.WHITE, "line": C.tok('color.stone.300'), "shadow": C.WHITE,
       "bed": C.BED, "joint": C.BED, "dust": C.tok('color.stone.300'), "brand": C.SKY, "ink": C.INK,
       "sun": C.SUN, "coral": C.CORAL, "hero": C.CONC, "laid": C.tok('color.stone.300'),
       "fleck": C.FLECK,
       "confetti": [C.SKY, C.SUN, C.CORAL, C.INK, C.SKY, C.SUN, C.CORAL]}
FLECKS = [[round(x * S, 2), round(y * S, 2), round(r * S, 2)] for x, y, r in C.FLECKS]

BODY_DRAW = ('    s += `<mask id="${id}h" maskUnits="userSpaceOnUse" x="-200" y="-260" width="400" height="400">'
             '<rect x="-200" y="-260" width="400" height="400" fill="#fff"/>'
             '${o.face ? EYE.holes.map((e, i) => `<path d="${e.d}" fill="#000"/><path id="${id}U${i}" fill="#fff"/>'
             '<ellipse id="${id}C${i}" fill="#fff"/>`).join("") : ""}</mask>'
             '<g mask="url(#${id}h)"><path d="${o.face === false ? WALLBODY : BODY}" fill="${c.mid}"/>'
             '${FLECKS.map(f => `<circle cx="${f[0]}" cy="${f[1]}" r="${f[2]}" fill="${PAL.fleck}"/>`).join("")}</g>'
             '`; // R14 canonical crew: flat, three flecks, the eyes are holes\n')
# the eyes are holes (taste.md, 30 Nov evening): the body is masked by each eye's open part (core minus
# lid minus cheek), so the ground shows through; the eye group keeps only the ink pupil.
CORE_RECT = '<rect x="${e.cx - e.w / 2 - 2}" y="${e.yt - 2}" width="${e.w + 4}" height="${e.h + 4}" fill="${PAL.brand}"/>'
BIND = "this.el = { g: $(''), s: $('s'), u: [$('u0'), $('u1')], c: [$('c0'), $('c1')], p: [$('p0'), $('p1')], sh: $('sh') };"
PAIR = (BIND + "\n    // holes: every lid and cheek also cuts the body's mask (U, C), so the hole follows the expression"
        "\n    const pair = (a, b) => a && ({ setAttribute: (k, v) => { a.setAttribute(k, v); if (b) b.setAttribute(k, v); } });"
        "\n    this.el.u = [pair(this.el.u[0], $('U0')), pair(this.el.u[1], $('U1'))];"
        "\n    this.el.c = [pair(this.el.c[0], $('C0')), pair(this.el.c[1], $('C1'))];")
MORTAR = 'M-95 0H95V10H-95Z'   # the wall's bed, 0.10 H, flush under the block


def patch(html):
    html = re.sub(r'const PAL = \{.*?\};', 'const PAL = ' + json.dumps(PAL) + ';', html, count=1)
    html = re.sub(r'const BODY = ".*?";', f'const BODY = "{scaled_body()}";', html, count=1)
    wall_body = C.unit_d(-C.W / 2 * S, -S, C.W * S, S, C.WALL_TOP, C.WALL_BOT)
    if 'const WALLBODY' not in html:
        html = html.replace('const BODY =', f'const WALLBODY = "{wall_body}";\nconst BODY =', 1)
    html = re.sub(r'"JOINT": [0-9.]+', '"JOINT": 10', html, count=1)
    html = re.sub(r'lift: Math\.max\(0, ring\(t - L2 - \.03 - i \* \.05, 7, 3\.2, 7\)\)', 'lift: 0', html)
    PERP = ("`<rect x=\"${XC - (2 * (GEO.W + GEO.JOINT) + GEO.W / 2) * k}\" y=\"${YB - GEO.REF * k}\" "
            "width=\"${2 * (GEO.W + GEO.JOINT) * k}\" height=\"${(GEO.REF + 10) * k}\" fill=\"${PAL.bed}\"/>` + ")
    if 'R14 perpends' not in html:
        html = re.sub(r"\+(\s*)prev\.map\(b => b\.svg\(\)\)\.join\(''\)", lambda m: "+" + m.group(1) + "/* R14 perpends */ " + PERP + "prev.map(b => b.svg()).join('')", html, count=1)
    if 'const FLECKS' not in html:
        html = html.replace('const VIEW =', f'const FLECKS = {json.dumps(FLECKS)};\nconst VIEW =', 1)
    else:
        html = re.sub(r'const FLECKS = .*?;', f'const FLECKS = {json.dumps(FLECKS)};', html, count=1)
    html = re.sub(r'\n    s \+= `<linearGradient id="\$\{id\}g".*?\n', '\n', html)
    html = re.sub(r'\n    s \+= `<path d="\$\{BODY\}" fill="url\(#\$\{id\}g\)"/>`;\n', '\n' + BODY_DRAW, html)
    html = re.sub(r'\n    s \+= `<clipPath id="\$\{id\}k">.*?// R12 canonical crew.*?\n', '\n' + BODY_DRAW, html)
    html = re.sub(r'\n    s \+= `<path d="\$\{BODY\}" fill="\$\{c\.mid\}"/>.*?// R14 canonical crew.*?\n', lambda m: '\n' + BODY_DRAW, html)
    html = re.sub(r'\n    s \+= `<mask id="\$\{id\}h".*?// R14 canonical crew.*?\n', lambda m: '\n' + BODY_DRAW, html)
    html = html.replace(CORE_RECT, '')
    if 'const pair = ' not in html:
        html = html.replace(BIND, PAIR, 1)
    html = re.sub(r'"mortar": "[^"]*"', f'"mortar": "{MORTAR}"', html, count=1)
    html = re.sub(r'"joint": "[^"]*"', '"joint": "M0 0Z"', html, count=1)
    if 'fill="${PAL.shadow}" fill-opacity="0"' not in html:   # no ground shadow: the wall has none
        html = html.replace('fill="${PAL.shadow}"/>', 'fill="${PAL.shadow}" fill-opacity="0"/>')
    html = html.replace('mark: true, bed: true', 'mark: false, bed: true')
    html = html.replace("font-family: Inter, 'Helvetica Neue', Arial, sans-serif", "font-family: 'IBM Plex Sans', sans-serif")
    html = html.replace('font: 13px Inter, sans-serif', "font: 13px 'IBM Plex Sans', sans-serif")
    if 'type/fonts.css' not in html:
        html = html.replace('<style>', '<link rel="stylesheet" href="../../type/fonts.css">\n<style>', 1)
    html = html.replace('border: 1px solid #D9CFBF', f'border: 1px solid {C.tok("color.stone.300")}')
    html = html.replace("mix(hx, '#ffffff', k)", f"mix(hx, '{C.SURFACE}', k)")
    # v1.3: white, not cream. The page ground, the replay button edge and the shade mix move to white and grey.
    html = re.sub(r'--ground: #[0-9A-Fa-f]{6};', f'--ground: {C.WHITE};', html)
    html = re.sub(r'border: 1px solid #[0-9A-Fa-f]{6};', f'border: 1px solid {C.tok("color.stone.300")};', html)
    html = re.sub(r"mix\(hx, '#(?:FFFDF9|F8F2E8)', k\)", f"mix(hx, '{C.SURFACE}', k)", html)
    for old in ('#F8F2E8', '#FFFDF9', '#E4DACB', '#CDC2B3', '#AEA394', '#F1E8DA'):
        assert old.lower() not in html.lower(), ('cream or warm stone left in the crew motion page', old)
    return html


CAPTURE = r"""
import { createRequire } from 'node:module';
const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright');
import path from 'node:path';
const [file, out] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 800, height: 500 }, deviceScaleFactor: 1 });
await p.addInitScript(() => { window.__capture = true; });
await p.goto('file://' + file);
await p.addStyleTag({ content: '#replay{display:none} body{display:block;margin:0} svg{width:800px}' });
await p.evaluate(() => document.fonts.ready);
const DUR = await p.evaluate(() => STAGE.DUR);
let i = 0;
const shot = async t => { await p.evaluate(t => window.render(t), t);
  await p.screenshot({ path: path.join(out, `f${String(i++).padStart(4, '0')}.png`), clip: { x: 0, y: 0, width: 800, height: 500 } }); };
for (let f = 0; f < Math.round(25 * DUR); f++) await shot(f / 25);
for (let f = 0; f < 10; f++) await shot(DUR);
await b.close();
console.log(i + ' frames');
"""


def gif(html_path, gif_path):
    td = tempfile.mkdtemp(prefix='kl-motion-', dir=os.environ.get('TMPDIR'))
    js = os.path.join(td, 'cap.mjs'); open(js, 'w').write(CAPTURE)
    fr = os.path.join(td, 'f'); os.makedirs(fr)
    subprocess.run(['node', js, html_path, fr], check=True)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-framerate', '25', '-i', os.path.join(fr, 'f%04d.png'),
                    '-vf', 'split[a][b];[a]palettegen=max_colors=96:stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle',
                    gif_path], check=True)
    keep = os.path.join(td, 'f', 'f%04d.png')
    return td, keep


if __name__ == '__main__':
    for name in ('crew-idle', 'crew-sent-celebrate'):
        h = os.path.join(MD, name + '.html')
        src = open(h).read()
        open(h, 'w').write(patch(src))
        td, _ = gif(h, os.path.join(MD, name + '.gif'))
        print(name, 'frames in', td)
