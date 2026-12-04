# 08 · Production tooling: building a world-class brand and character system in code

How to draw, outline, animate, render in 3D, typeset and document a brand from
a Linux container with no Figma and no Illustrator. Almost everything below was
**run in this container on 2026-11-29**. "Verified" means I ran it and looked at
the output image. "Inference" means I did not test it here.

Working scripts and outputs are in `/tmp/claude-0/brandtools/` (scratch space,
which can be cleared; the snippets below are the parts to keep).

**Caveat on sources:** the shared web-search budget ran out before this topic
started, and rive.app and cdn.jsdelivr.net are blocked by this session's
network. The font licence facts come from the npm registry (`npm view`), and the
tool facts come from running the tools. Licences for Thmanyah, Kawkab Mono and
29LT are **not verified** (see section 5).

---

## 0. The stack in one table

| Job | Use | Status here |
|---|---|---|
| Geometric primitives (squircle, blob, smooth corners) | Hand-written SVG path generators (cubic Béziers) | Verified |
| Boolean ops (unite/subtract) | `paper` + `paper-jsdom` in Node | Verified |
| Rounding the sharp joins a boolean leaves | Flatten, offset out then in (pyclipper), `paper` `simplify()` | Verified |
| Font glyph to editable outline, Latin | `opentype.js` 2.0 (`charToGlyph`, `getPath`) | Verified, with one bug (below) |
| Font glyph to outline, Arabic or any shaped script | `uharfbuzz` (shaping) + `fontTools` `SVGPathPen` | Verified |
| Outline `<text>` in an SVG | `inkscape --export-text-to-path` (apt, 1.2.2) | Verified |
| Raster sketch to vector | `potrace` (apt, 1.16) | Verified |
| SVG to PNG | `@resvg/resvg-js`, `sharp`, `cairosvg`, Inkscape, Chromium | All verified |
| Review sheets (sizes, light/dark) | Playwright + Chromium at DPR 1 and 2 | Verified |
| 2D character motion | CSS keyframes + a little JS; frames captured with Playwright, encoded with ffmpeg | Verified |
| Lottie | Write the JSON yourself in code; render with `lottie-web` | Verified |
| Rive | Runtime only (`@rive-app/canvas`, MIT); you cannot realistically author `.riv` without the editor | Inference |
| 3D "squishy" stills, fast | three.js `MeshPhysicalMaterial` + `RoomEnvironment` in headless Chromium (SwiftShader) | Verified, ~3 s per frame |
| 3D, top quality | Blender 4.0.2 from apt, Cycles on CPU, scripted with `bpy` | Verified, ~40 s per 800×800 frame |
| Fonts | Google Fonts CSS2 API (returns TTF to curl) or `@fontsource/*` from npm | Verified |
| Brand guidelines | One HTML file with tokens, `@page` CSS, Playwright `page.pdf()` | Verified (fonts embed and subset) |

Install line used:

```bash
npm i opentype.js @resvg/resvg-js sharp paper paper-jsdom svgpath three lottie-web
pip install fonttools uharfbuzz cairosvg skia-pathops pyclipper
apt-get install -y inkscape potrace fontforge blender ffmpeg   # all present in Ubuntu 24.04 (noble)
```

Playwright 1.63 and its Chromium are already installed globally
(`/opt/node-tools/node_modules/playwright`, browser in `/opt/pw-browsers`). I
symlinked it into the scratch project's `node_modules`.

---

## 1. Drawing quality vector shapes in code

The difference between amateur and agency-quality vector work is mostly
**curvature continuity** (no visible "kinks" where a straight line meets an
arc), **a small set of reused radii and stroke widths**, and **optical
correction** (round shapes slightly larger than square ones, overshoot on
curves). Code is good at the first two; the third you do by eye on contact
sheets (section 2).

### 1.1 Rules for paths

- Write every curve as a cubic Bézier (`C`). Avoid `A` (arc) commands for brand
  shapes: arcs meet straight edges with continuous tangent but a jump in
  curvature, which reads as "CSS border-radius", not "designed".
- Put nodes at extremes (top, bottom, left, right of each bowl), with handles
  horizontal or vertical there. This is the type-design rule, and it keeps
  shapes editable and keeps rendering hinting clean.
- Round coordinates to 2 decimals on output; snap node positions to a grid (for
  example a 4-unit grid on a 400-unit artboard) for the mark, so edges land on
  whole pixels at 16/32/64 px.
- Define a tiny vocabulary: e.g. corner radius = 24% of the shape's short side,
  stroke = 8% of mark height, terminals always round or always flat. Put these
  in one constants object that every generator reads.

### 1.2 Generators (verified, output in `out/shapes.png`)

```js
const f = n => +n.toFixed(2);

// Superellipse |x/a|^n + |y/b|^n = 1. n=2 circle, n≈4 iOS-icon-like squircle, n≈5 boxier.
function superellipse(cx, cy, a, b, n = 4, steps = 128) {
  const pts = [];
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t);
    pts.push([cx + a * Math.sign(c) * Math.abs(c) ** (2 / n),
              cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)]);
  }
  return 'M' + pts.map(p => p.map(f).join(' ')).join('L') + 'Z';
}

// Smooth-corner rectangle with one cubic per corner (light, editable, no sampling).
// k = 0.5523 gives a circular corner; 0.64–0.72 gives the softer "squircle" corner.
function smoothRect(x, y, w, h, r, k = 0.68) {
  const c = r * (1 - k);
  return `M${x+r} ${y}H${x+w-r}C${x+w-c} ${y} ${x+w} ${y+c} ${x+w} ${y+r}`
       + `V${y+h-r}C${x+w} ${y+h-c} ${x+w-c} ${y+h} ${x+w-r} ${y+h}`
       + `H${x+r}C${x+c} ${y+h} ${x} ${y+h-c} ${x} ${y+h-r}`
       + `V${y+r}C${x} ${y+c} ${x+c} ${y} ${x+r} ${y}Z`;
}

// Smooth closed blob: seeded radial noise, Catmull-Rom converted to cubic Béziers.
function blob(cx, cy, r, n = 7, wobble = 0.18, seed = 3) {
  let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const P = Array.from({ length: n }, (_, i) => {
    const a = i / n * 2 * Math.PI, rr = r * (1 + (rnd() - .5) * 2 * wobble);
    return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
  });
  let d = `M${P[0].map(f).join(' ')}`;
  for (let i = 0; i < n; i++) {
    const p0 = P[(i-1+n)%n], p1 = P[i], p2 = P[(i+1)%n], p3 = P[(i+2)%n], t = 1/6;
    d += `C${f(p1[0]+(p2[0]-p0[0])*t)} ${f(p1[1]+(p2[1]-p0[1])*t)} `
       + `${f(p2[0]-(p3[0]-p1[0])*t)} ${f(p2[1]-(p3[1]-p1[1])*t)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + 'Z';
}
```

Notes:
- The sampled superellipse is fine for exploring; for final art, use
  `smoothRect` (8 nodes) or fit the sampled one with `paper`'s `simplify()`, so
  the delivered SVG has few nodes.
- Seeded randomness matters: a blob you like must be reproducible. Log the seed
  with every exploration.

### 1.3 Booleans and fillets (verified, `out/fillet.png`)

`paper` runs headless in Node through `paper-jsdom`. `unite`, `subtract`,
`intersect` and `exclude` work on `pathData` strings directly:

```js
import paper from 'paper-jsdom';
paper.setup(new paper.Size(400, 400));
const body = new paper.Path(smoothRect(60, 90, 280, 250, 90));
let ch = body.unite(new paper.Path.Circle([110, 95], 38))
             .unite(new paper.Path.Circle([290, 95], 38));
ch = ch.subtract(new paper.Path(smoothRect(160, 250, 80, 30, 15)));
const d = ch.pathData;                     // drop straight into <path d>
```

A boolean union leaves **sharp inner corners** where an ear meets a head. That
is the single most "made by a programmer" look. Fix it with a morphological
close: flatten, offset outward by r, offset inward by r (round joins), then refit
Béziers:

```js
u.flatten(0.2);                                            // paper: curves -> polyline
// pyclipper (Python) or js-angusj-clipper (npm, MIT): offset +18 then -18, JT_ROUND
const f = new paper.Path({ segments: closedPolygon, closed: true });
f.simplify(0.05);                                          // polyline -> smooth cubics
```

Verified pitfall: `simplify(0.4)` on this shape **visibly distorted one ear**;
`simplify(0.05)` after `flatten(0.2)` was clean (98 points to 47 segments). Always
look at the result image, and keep the tolerance small. For convex corners, the
same trick in reverse (in, then out) rounds them.

Other path tools worth knowing (all MIT, checked on npm): `svgpath` (transform,
scale, round, convert to absolute), `svg-path-commander` (same plus
reverse and bbox), `flubber` (shape morphing between two paths, good for mouth
shapes), `skia-pathops` (Python; Skia's robust booleans and overlap removal, the
one fontmake uses).

### 1.4 Inkscape and potrace (verified)

- `apt-get install inkscape` gives **1.2.2**. Headless works (it prints a
  harmless GTK warning). Useful commands:
  - `inkscape in.svg --export-text-to-path --export-plain-svg --export-filename=out.svg`
    turns `<text>` into `<path>`, using fonts installed in `~/.local/share/fonts`
    (run `fc-cache -f` after copying). Verified: 8 paths, 0 `<text>` left.
  - `inkscape in.svg --export-type=png -w 1600` renders.
  - `--actions="select-all;object-to-path;export-filename:o.svg;export-plain-svg;export-do"`
    runs a sequence of menu actions; path effects and Path > Union are reachable
    the same way (`path-union`, `path-simplify`). Run `inkscape --action-list`
    to see them.
- `potrace` 1.16: `potrace sketch.bmp -s -o out.svg --turdsize 10 --alphamax 1.0 --opttolerance 0.2`.
  Use it when someone draws a character on paper or an iPad and you want a clean
  vector to refine. Threshold the image with Pillow first. Verified: a rendered
  PNG came back as a 9-curve SVG.
- `fontforge` (apt, 2023 build) has a Python API for real glyph editing and
  font building, if Klarable ever wants a custom font rather than a wordmark.

---

## 2. Custom wordmark: font glyphs to editable outlines

The professional process for a wordmark: pick a base typeface, outline it, then
**redraw**: adjust spacing pair by pair, cut or extend terminals, unify stroke
contrast, maybe draw one signature letter (the K). Code gets you to an outlined,
per-letter, editable SVG in seconds; the redrawing is node edits on that SVG.

### 2.1 Latin with opentype.js (verified, `out/wordmark.png`)

```js
import opentype from 'opentype.js';
import fs from 'node:fs';
const font = opentype.parse(fs.readFileSync('fonts/bricolage-700.ttf').buffer);
const size = 200, track = -4;                       // px tracking adjustment
// NOTE: font.stringToGlyphs() threw "lookupType: 6 - substFormat: 2 is not yet supported"
// on Bricolage Grotesque in opentype.js 2.0.0, so map characters directly.
const glyphs = [...'klarable'].map(c => font.charToGlyph(c));
let x = 0; const parts = [];
glyphs.forEach((g, i) => {
  const p = g.getPath(x, 0, size);                  // baseline at y=0
  parts.push(`<path id="${g.name}-${i}" d="${p.toPathData(2)}"/>`);
  x += g.advanceWidth * size / font.unitsPerEm + track;
  if (glyphs[i + 1]) x += font.getKerningValue(g, glyphs[i + 1]) * size / font.unitsPerEm;
});
```

Each letter is its own `<path id>`, so you can recolour, move or replace one
letter (I coloured the `k` to prove it). Store the advance positions too, so a
redrawn letter can be dropped back in.

### 2.2 Arabic (and correct kerning everywhere): HarfBuzz + fontTools (verified)

opentype.js does not shape Arabic reliably (it threw on the first font I tried).
Use HarfBuzz, the shaping engine browsers use, from Python:

```python
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

def shape_to_svg(fontpath, text, size=200):
    face = hb.Face(hb.Blob.from_file_path(fontpath)); font = hb.Font(face)
    buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties()  # sets RTL + arab script
    hb.shape(font, buf, {"kern": True, "liga": True})
    tt = TTFont(fontpath); gs = tt.getGlyphSet(); order = tt.getGlyphOrder()
    s = size / tt["head"].unitsPerEm; x = 0; paths = []
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        name = order[info.codepoint]                 # after shaping, codepoint = glyph id
        pen = SVGPathPen(gs)
        gs[name].draw(TransformPen(pen, (s, 0, 0, -s, (x + pos.x_offset) * s, -pos.y_offset * s)))
        if pen.getCommands(): paths.append(f'<path data-glyph="{name}" d="{pen.getCommands()}"/>')
        x += pos.x_advance
    return paths, x * s
```

Verified on `كلارابل` in IBM Plex Sans Arabic Bold and Readex Pro Bold: correct
joining forms and the lam-alef ligature. Two notes:
- HarfBuzz returns glyphs in visual order already, so you draw left to right.
- Compute the viewBox from the outline's bounding box, not from `hhea`
  ascent/descent: the Readex dot under ب was clipped when I used `hhea`.

For a bilingual lockup, outline both scripts with this one function, then align
the Arabic to the Latin by eye on x-height vs. the Arabic "tooth" height, and
match stroke weight optically (Arabic usually needs one weight step lighter or
heavier than the Latin to look equal; check on the contact sheet).

### 2.3 Editing the outlines

- Small edits (cut a terminal, shorten an ascender, straighten a spur): load the
  path into `paper`, find segments by position (`path.segments.filter(s => s.point.y < -140)`),
  move them, export `pathData`. Keep the edit script in git so the change can be
  replayed onto a new weight.
- Big edits (new K): draw the K in code from the same stem width the font uses
  (measure it: `glyph.getBoundingBox()` of `l` gives the stem), then
  `unite` the parts with `paper` and fillet as in 1.3.
- Remove overlaps before delivery: `skia-pathops` `union` or Inkscape
  `path-union`. Final SVGs should have one `<path>` per colour.

---

## 3. Rendering and review

### 3.1 SVG to PNG (all verified on the same SVG)

| Renderer | Speed (1600 px) | Notes |
|---|---|---|
| `@resvg/resvg-js` | not timed separately; used for every render here | Exact, no browser, the default for batch renders. `new Resvg(svg, {fitTo:{mode:'width', value:1200}, background:'#fff'}).render().asPng()` |
| `sharp` | 0.13 s | Uses librsvg. `sharp('a.svg', {density: 144}).png()` |
| `cairosvg` | 0.31 s | Python; fine |
| Inkscape | 0.25 s | Best when you also need text-to-path or actions |
| Chromium (Playwright) | slowest | The only one that matches what browsers show: CSS, web fonts, filters, animation. Use it for anything with `<text>` or CSS |

Rule: outlines go through resvg; anything with live text or CSS goes through
Chromium.

### 3.2 The contact sheet (verified, `out/contact-sheet.png`)

The review tool that catches most mistakes: the mark and the wordmark at
16, 24, 32, 48, 64, 128, 256 px, on light and dark, side by side.

```js
import { chromium } from 'playwright';
const sizes = [16, 24, 32, 48, 64, 128, 256];
const row = (svg, bg, fg) => `<div class="row" style="background:${bg};color:${fg}">${
  sizes.map(s => `<figure><div style="height:${s}px">${svg}</div><figcaption>${s}px</figcaption></figure>`).join('')}</div>`;
const html = `<style>body{margin:0;font:12px system-ui}
 .row{display:flex;align-items:flex-end;gap:32px;padding:32px;width:max-content}
 figure{margin:0;text-align:center} svg{height:100%;width:auto;display:block;fill:currentColor}</style>
 ${row(mark,'#F4F1EA','#111')}${row(mark,'#111','#F4F1EA')}`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1800, height: 400 }, deviceScaleFactor: 2 });
await p.setContent(html); await p.screenshot({ path: 'sheet.png', fullPage: true });
// And the honest favicon check: 16 px at DPR 1
```

Lessons from the run: use `width:max-content` on rows (my first sheet clipped
the 256 px wordmark); and render the 16 px favicon at **DPR 1**, because that is
what a browser tab shows. Extend the sheet with: the mark on brand colours, on a
photo, in a phone app-icon mask (squircle), next to competitor marks at the
same size, and in Arabic and English lockups.

Use `fill="currentColor"` in all brand SVGs so one file serves light and dark.

---

## 4. Character motion

### 4.1 What is realistic

- **CSS/SVG + a little JS: yes, and it is the best prototyping tool.** Blink,
  idle breathing, squash and stretch, look-at-cursor, reactions on hover all
  work with transforms on SVG groups. It ships to any web page with no runtime.
- **Lottie: yes.** Lottie is plain JSON, so it can be generated in code. Fine
  for simple rigs (transforms on shape groups, path morphs). It gets painful for
  rich character animation, where After Effects + Bodymovin is the normal tool.
- **Rive: runtime yes, authoring no** (inference; rive.app was not reachable to
  check). The runtimes are MIT on npm (`@rive-app/canvas` 2.55.1), but `.riv`
  is a binary format made by the Rive editor, with state machines, bones and
  meshes set up there. Family-style characters with eyes that follow, react and
  have states are exactly what Rive is for, so plan: **prototype in CSS/SVG
  here, then a motion designer builds the production rig in the Rive editor**
  from the same SVG parts.
- **GSAP** (3.15.1, now free under its "standard no-charge" licence, not MIT)
  and **Motion** (`motion` 14.x, MIT) are good for sequencing and springs in a
  web page; not needed for prototypes.
- SMIL (`<animate>` in SVG) works in browsers and survives in standalone SVG
  files (emails can't run it reliably, though). Use it only when a single
  self-contained animated SVG file is the deliverable.

### 4.2 The idle character (verified, `char.html`, `out/char.gif`, `out/char.mp4`)

```html
<style>
  .body{transform-box:fill-box;transform-origin:50% 100%;            /* squash from the feet */
        animation:breathe 3.2s cubic-bezier(.45,0,.55,1) infinite}
  @keyframes breathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.025,.975)}} /* ~volume-preserving */
  .eye{transform-box:fill-box;transform-origin:center;animation:blink 4s infinite}
  @keyframes blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}       /* 160 ms blink */
  .pupils{transition:transform .25s cubic-bezier(.2,.8,.2,1)}
  @media (prefers-reduced-motion:reduce){.body,.eye{animation:none}}
</style>
<svg viewBox="0 0 400 360">
  <g class="body">
    <rect x="60" y="80" width="280" height="260" rx="96" fill="#1DB954"/>
    <g class="pupils">
      <g class="eye"><ellipse cx="150" cy="190" rx="16" ry="20"/></g>
      <g class="eye"><ellipse cx="250" cy="190" rx="16" ry="20"/></g>
    </g>
  </g>
</svg>
<script>
  const svg = document.querySelector('svg'), pupils = document.querySelector('.pupils');
  addEventListener('pointermove', e => {               // look-at: clamp to 12 px of travel
    const r = svg.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width/2), dy = e.clientY - (r.top + r.height/2);
    const d = Math.hypot(dx, dy) || 1, m = Math.min(12, d / 20);
    pupils.style.transform = `translate(${dx/d*m}px, ${dy/d*m}px)`;
  });
</script>
```

Craft notes: blinks should vary (randomise the interval between 2 and 6 s in JS
and sometimes double-blink); the breathe should be tiny (2–3%); the eyes should
lead a head turn by a few frames; squash and stretch should keep volume
(`sx = 1/sqrt(sy)`).

### 4.3 Turning any web animation into frames, GIF and MP4 (verified)

Real-time screen recording is jittery in a container. Instead **pause every CSS
animation and seek it** frame by frame:

```js
for (let i = 0; i < fps * secs; i++) {
  await page.evaluate(t => document.getAnimations()
      .filter(a => a instanceof CSSAnimation)        // leave CSS transitions alone
      .forEach(a => { a.pause(); a.currentTime = t; }), i * 1000 / fps);
  await page.screenshot({ path: `frames/f${String(i).padStart(4,'0')}.png` });
}
```
```bash
ffmpeg -framerate 25 -i frames/f%04d.png -vf "split[a][b];[a]palettegen[p];[b][p]paletteuse" char.gif
ffmpeg -framerate 25 -i frames/f%04d.png -pix_fmt yuv420p char.mp4
```

Verified pitfall: without the `CSSAnimation` filter, the look-at
`transition` was also paused at time 0 and the eyes snapped back to centre.
100 frames at 480×420 took a few seconds; the GIF was 238 KB, the MP4 18 KB.

### 4.4 Lottie authored in code (verified, `out/klara-idle.json`, 2.5 KB)

```js
const st = v => ({ a: 0, k: v });                                   // static value
const ease3 = { i: { x: [.45,.45,.45], y: [1,1,1] }, o: { x: [.55,.55,.55], y: [0,0,0] } };
const anim = kfs => ({ a: 1, k: kfs.map(([t, s]) => ({ t, s, ...ease3 })) });
const tr = (o = {}) => ({ ty: 'tr', p: st([0,0]), a: st([0,0]), s: st([100,100]), r: st(0), o: st(100), ...o });
const fill = rgb => ({ ty: 'fl', c: st([...rgb, 1]), o: st(100), r: 1 });
const layer = (nm, shapes, ks) => ({ ty: 4, nm, ip: 0, op: 120, st: 0, sr: 1, ao: 0, bm: 0,
  ks: { o: st(100), r: st(0), p: st([200,200,0]), a: st([0,0,0]), s: st([100,100,100]), ...ks }, shapes });
const eye = x => ({ ty: 'gr', it: [ { ty: 'el', p: st([0,0]), s: st([32,40]), d: 1 }, fill([.07,.07,.07]),
  tr({ p: st([x,-10]), s: anim([[0,[100,100]],[108,[100,100]],[112,[100,8]],[116,[100,100]]]) }) ] });
const lottie = { v: '5.7.4', fr: 30, ip: 0, op: 120, w: 400, h: 400, ddd: 0, assets: [], layers: [
  layer('face', [eye(-50), eye(50)], { p: st([200,210,0]) }),          // first layer draws on top
  layer('body', [{ ty: 'gr', it: [ { ty: 'rc', p: st([0,-130]), s: st([280,260]), r: st(96), d: 1 },
      fill([.11,.73,.33]), tr() ] }],
    { p: st([200,340,0]), s: anim([[0,[100,100,100]],[60,[102.5,97.5,100]],[120,[100,100,100]]]) }) ] };
```

Render with `lottie-web` in Chromium and step with
`anim.goToAndStop(frame, true)` for stills. Verified: frames 0, 60 and 112 show
rest, squash and closed eyes. Gotcha I hit: the face layer does not follow the
body's squash unless you set `parent` on the face layer to the body layer's
`ind`. Colours are 0–1 floats, layers are drawn top-first, and shape groups
must end with a `tr`. `@lottiefiles/dotlottie-web` (MIT) plays `.lottie`
bundles; `puppeteer-lottie` renders Lottie to GIF/MP4.

---

## 5. 3D "squishy" renders (Family/Aave style)

### 5.1 three.js in headless Chromium (verified, `out/three.png`, ~3 s total)

WebGL works in headless Chromium through SwiftShader
(`chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })`).
three 0.187.0. Serve the modules with `page.route()` (ES modules do not load
from `file://`).

```js
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.toneMapping = THREE.NeutralToneMapping;      // ACES washed #1DB954 out to pastel
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#EDE7DC');
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.55;                    // soft studio reflections without glare
const vinyl = c => new THREE.MeshPhysicalMaterial({
  color: c, roughness: 0.45, clearcoat: 0.6, clearcoatRoughness: 0.35,
  sheen: 0.15, sheenRoughness: 0.6 });                // soft-touch toy plastic
const body = new THREE.Mesh(new RoundedBoxGeometry(2.2, 2.0, 1.6, 10, 0.7), vinyl('#1DB954'));
const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.18 }));
// squash and stretch, volume-preserving
const sy = 1 + 0.04 * Math.sin(t * 2 * Math.PI / 3); body.scale.set(1/Math.sqrt(sy), sy, 1/Math.sqrt(sy));
```

Verified finding: with `ACESFilmicToneMapping` and full environment intensity
the brand green rendered as pale mint. `NeutralToneMapping` (made by Khronos
for accurate product colour) with `environmentIntensity` 0.55 kept the hue.
Check every brand colour this way: render a swatch sphere and compare its
diffuse-lit area to the hex.

Good for: interactive 3D on a future website, fast iteration on proportions,
turntables. Weaker than Cycles at the soft contact shadows and subsurface glow
that make Family-style renders look physical. For React later:
`@react-three/fiber` 9.x (MIT) with `@react-three/drei`'s `Environment`,
`ContactShadows` and `MeshTransmissionMaterial`.

### 5.2 Blender headless (verified: apt has Blender 4.0.2)

`apt-get install blender` works on this image (Ubuntu noble, 4.0.2). Cycles on
4 CPU cores rendered an 800×800 frame at 128–256 samples in **38–48 s**.
`blender -b -P clay.py -- out.png`. The core of the script:

```python
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = 128
sc.cycles.use_denoising = False          # Ubuntu's build: "Build without OpenImageDenoiser"
sc.render.film_transparent = True        # composite onto the exact brand background in Pillow
bpy.ops.mesh.primitive_cube_add(size=2, location=(0, 0, 1)); body = bpy.context.object
bev = body.modifiers.new("bev", "BEVEL"); bev.width = 0.45; bev.segments = 3     # keeps flat faces
sub = body.modifiers.new("sub", "SUBSURF"); sub.levels = sub.render_levels = 3   # inflated-toy silhouette
bpy.ops.object.shade_smooth()
b = mat.node_tree.nodes["Principled BSDF"]          # Blender 4.x socket names:
b.inputs["Roughness"].default_value = 0.42; b.inputs["Coat Weight"].default_value = 0.5
b.inputs["Sheen Weight"].default_value = 0.2; b.inputs["Subsurface Weight"].default_value = 0.08
floor.is_shadow_catcher = True                      # only the soft shadow is rendered
# two big AREA lights (size 5–6 m) = soft shadows; key at ~45° above, fill opposite
```

What I learned in three iterations (images in `out/blender*.png`):
1. Subdivision alone on a cube gives an egg. **Bevel first, then subdivide**, to
   get the squircle "pillow" body.
2. A grey world showed as a grey backdrop. Use `film_transparent` + a shadow
   catcher, then composite on the brand background, so the background hex is
   exact.
3. Colour management: AgX (Blender 4's default) desaturated the green;
   "Standard" with the same lights over-brightened it to neon. Set the view
   transform once, then tune light power until a flat swatch matches the hex.
   Brand colours need a 3D-specific value in the guidelines.
4. No denoiser in the Ubuntu build. Either raise samples (256 was clean
   enough), or get the official Blender tarball (which bundles OpenImageDenoise);
   `download.blender.org` was blocked by this session's network, so that needs
   the host allowed.

Realistic plan for the characters: block out proportions in 2D SVG, build each
character in Blender from primitives (bevel + subsurf + booleans for mouths and
eye sockets), one shared material library and one shared light rig as a
`.blend` file or script, so every character renders in the same "studio".
Sculpted detail beyond primitives is where a 3D artist is worth hiring; the
scripted setup gets you to convincing concept renders.

---

## 6. Fonts

### 6.1 Getting font files programmatically (verified)

- **Google Fonts CSS2 API**: `curl "https://fonts.googleapis.com/css2?family=Readex+Pro:wght@700"`
  returns CSS whose `src` is a **TTF** on fonts.gstatic.com when the client is
  curl (browsers get WOFF2). Grab the URL with
  `grep -o 'https://[^)]*\.ttf'`. This is the simplest route to outline-ready
  TTFs. A range request (`wght@200..800`) returns one static TTF per named
  instance, not the variable file.
- **Fontsource on npm**: `npm i @fontsource/readex-pro` gives WOFF/WOFF2 per
  subset and weight, plus CSS, and carries the licence in `package.json`.
  `@fontsource-variable/*` packages hold variable fonts. Good for the web; for
  outlining, prefer the TTF (opentype.js does not read WOFF2 without a
  decompressor).
- **GitHub (google/fonts repo) raw files**: blocked in this session (the GitHub
  proxy only serves attached repos). It works elsewhere and is the source of the
  variable TTFs and the `OFL.txt` licence files.

All 31 families I checked return 200 from the Google Fonts API, including
every Arabic face below.

### 6.2 Arabic faces (licence verified from npm `@fontsource/*` metadata: OFL-1.1)

| Family | Character | Fit for Klarable |
|---|---|---|
| **IBM Plex Sans Arabic** | Engineered, calm, 7 weights; pairs with IBM Plex Sans | Strong for UI and documents |
| **Readex Pro** | Geometric, wide, friendly; variable weight; Latin + Arabic designed together | Strong for a playful-but-clear voice; tested above |
| **Alexandria** | Geometric, 9 weights; designed by an Egyptian designer, Mohamed Gaber (from memory, not re-checked) | Strong local story for an Egypt-first brand |
| **Noto Kufi Arabic** | Kufi, neutral, huge coverage | Safe UI fallback |
| **Almarai**, **Tajawal**, **Cairo** | Very common in Gulf/Egypt apps | Readable but overused; risks looking generic |
| **Rubik** | Rounded, has Arabic | Rounded corners fit "soft" characters; also overused |
| **Zain**, **Kufam**, **Reem Kufi**, **Marhey**, **Lalezar**, **Baloo Bhaijaan 2** | Display options (playful: Marhey, Lalezar, Baloo) | Headlines and character speech only |

Not verified (no web access this run): **Thmanyah** fonts (from memory, Thmanyah released its
own Arabic family publicly; confirm the licence text allows commercial use and
modification before using it as a base for a wordmark), **Kawkab Mono**, and
which **29LT** families are free (29LT's well-known families such as Bukra and
Zarid are commercial). Check each licence file directly before use; a wordmark
built by modifying outlines needs a licence that allows modification (OFL does,
with the reserved-font-name rule applying only to redistributed fonts, not to
logos).

### 6.3 Latin display faces with OFL (all on Google Fonts, verified available)

Bricolage Grotesque (variable opsz/wdth/wght, characterful; tested above),
Instrument Sans, Familjen Grotesk, Schibsted Grotesk, Hanken Grotesk, Onest,
Inter Tight, Geist, Host Grotesk, Funnel Display, Parkinsans, SUSE, DM Sans,
Unbounded (wide, rounded display), Fraunces and Gloock (soft serif display).
For a "clear + playful" brand, a grotesk with some warmth (Bricolage, Familjen,
Instrument Sans, Funnel Display) as the wordmark base, redrawn, plus a quiet
text face (Inter, IBM Plex Sans, Geist) is the usual split.

---

## 7. The brand-guidelines document as HTML (verified)

One HTML file is the source; PDF is an export. Verified: Chromium's
`page.pdf()` with `@page{size:A4 landscape;margin:0}`, `preferCSSPageSize`,
`printBackground` produced a 2-page A4 PDF with Bricolage Grotesque and Readex
Pro **embedded and subset** (`pdffonts`), and Arabic shaped correctly.

```js
await page.goto('file://' + abs('guide.html'));
await page.evaluate(() => document.fonts.ready);       // wait for web fonts
await page.pdf({ path: 'guide.pdf', preferCSSPageSize: true, printBackground: true });
```

Structure that works:
- **`tokens.json` is the single source** (colours with hex, RGB, CMYK, 3D
  value; type scale; radii; stroke widths; motion durations and easings). A
  small script writes `tokens.css` custom properties and the guideline tables
  from it, so the document can never disagree with the assets.
- Each section is a fixed-size `<section>` (one page/slide each in print, a
  scrolling page on screen): cover, story and idea, logo (construction grid
  drawn from the generator constants, clear space, minimum sizes from the
  contact sheet, misuse), wordmark in Latin and Arabic and the lockups, colour,
  type (with real Arabic and English specimens), characters (turnaround, 3D
  renders, expression sheet, do/don't), motion (embedded MP4/Lottie with the
  timing values), iconography, applications (app icon, site photos, PDF report,
  WhatsApp avatar, vehicle and helmet sticker mockups), downloads.
- Mockups: real photos with the SVG composited on top in HTML/CSS (CSS
  `transform: matrix3d` or Pillow perspective transforms for signage). Fake
  mockups should be labelled as such.
- Publish as an Artifact or static page; keep the PDF for clients.

---

## 8. Recommended workflow for Klarable

1. **Explore in 2D, in code, with seeds.** Generators for the mark and the
   characters' bodies; every exploration rendered into a contact sheet with a
   seed and parameter label, so a chosen direction can be regenerated exactly.
2. **Wordmark:** outline 3–5 candidate base faces (Latin with opentype.js,
   Arabic with HarfBuzz), set them all in one sheet at 3 sizes, pick one, then
   redraw letters with `paper` edits saved as scripts.
3. **Characters:** SVG front views from shared parts (body squircles, eye
   shapes, mouth set). Prototype personality in CSS (blink, breathe, look-at)
   and capture GIF/MP4 for review. Then Blender renders from the same
   proportions with one shared material and light rig.
4. **Review every round** with: the size sheet (16 px to billboard, light and
   dark), a "squint" sheet (blurred thumbnails), the characters in a line-up at
   the same scale, and the brand on real contexts (phone screen, site helmet,
   PDF report).
5. **Hand off** what code can't finish: the production Rive rig (state
   machines), sculpted 3D detail, and final optical kerning to a type designer
   if the wordmark is going to be on buildings.

Things that look bad in code-made brands, and the fix: sharp boolean joins
(fillet, section 1.3); arcs instead of cubics (section 1.1); too many nodes
from sampling (simplify, then check the image); mechanical even spacing in the
wordmark (adjust pairs by eye at large size, check at small); 3D colour drift
(match swatches, section 5); stiff motion (ease everything, vary the timing,
overlap actions).
