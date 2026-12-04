// Build device/reference.html (React-free, engine inlined) and device/svg/*.svg (static, hex from tokens).
// node build/device.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const D = path.join(HO, 'device');
const W = await import(path.join(D, 'wall.js'));
const tok = JSON.parse(fs.readFileSync(path.join(HO, 'tokens/tokens.json'), 'utf8'));
const hex = (t) => { const [fam, n] = t.split('-'); return tok.color[fam][n].$value; };

// static SVGs
fs.mkdirSync(path.join(D, 'svg'), { recursive: true });
const out = (name, w, title) => fs.writeFileSync(path.join(D, 'svg', name), W.toSvg(w, { colour: hex, title }) + '\n');
out('divider.svg', W.divider(14), 'Divider: three units, the last one Sky');
out('pattern-running-bond.svg', W.wall({ W: 480, h: 34, rows: 6, today: null, seed: 21 }), 'Running bond pattern');
out('wall-today.svg', W.wall({ W: 980, h: 120, rows: 2, today: 3, seed: 9 }), "Wall: three courses, today's unit in Sky");
out('wall-hero-band.svg', W.wall({ W: 1440, h: 64, rows: 3, today: 9, seed: 5 }), "Hero band wall, today's unit in Sky");
fs.mkdirSync(path.join(HO, 'social'), { recursive: true });
fs.writeFileSync(path.join(HO, 'social', 'og-wall.svg'), W.toSvg(W.wall({ W: 1200, h: 44, rows: 2, today: 6, seed: 5 }), { colour: hex, title: "Wall, today's unit in Sky" }) + '\n');
out('count-day-31.svg', W.countWall({ days: 31, perCourse: 9, h: 20 }), 'Working day 31');

// reference.html
const engine = fs.readFileSync(path.join(D, 'wall.js'), 'utf8').replace(/^export /gm, '');
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Klarable device reference</title>
<link rel="stylesheet" href="../tokens/tokens.css">
<link rel="stylesheet" href="../type/fonts.css">
<style>
  * { box-sizing: border-box; margin: 0; }
  body { background: var(--color-ground); color: var(--color-text); font: 400 16px/1.55 var(--font-sans); padding: 48px 16px; }
  main { max-width: 1120px; margin: 0 auto; display: grid; gap: 24px; }
  h1 { font: 600 var(--text-h1)/1.06 var(--font-display); letter-spacing: -0.02em; }
  h2 { font: 600 20px/1.3 var(--font-sans); margin-bottom: 12px; }
  p { color: var(--color-text-2); max-width: 66ch; }
  .card { background: var(--color-surface); border: 1px solid var(--color-line); border-radius: var(--radius-lg); padding: 24px; overflow-x: auto; }
  .row { display: flex; align-items: flex-end; gap: 24px; margin: 16px 0; }
  .mono { font: 400 13px/1.5 var(--font-mono); color: var(--color-text-2); }
  .ok { color: var(--color-success-text); } .bad { color: var(--color-danger-text); }
  svg { display: block; max-width: 100%; height: auto; }
</style>
</head>
<body>
<main>
  <header><p class="mono">Klarable brand handoff · device reference · no framework</p><h1>The course, laid.</h1>
  <p>Every working day is a block laid on yesterday's, and today is the one Sky block. Everything on this page is drawn live by <code>wall.js</code>, the same engine the React components use. Open it from the package folder so the token and font links resolve.</p></header>
  <section class="card"><h2>Construction</h2><div id="construction"></div>
    <p class="mono">unit 1.9 h (trimmed ≤ 4% to fit on runs 16 h wide and up) · mortar bed and perpends 0.10 h, stone-500, min 1.5 px (2 px below h 20) · running bond, offset ½ unit · half-bat is the shortest cut · today: the last unit laid in the top course, the only Sky one · mason's line to the end of the run</p></section>
  <section class="card"><h2>Corners by size</h2><div id="sizes"></div></section>
  <section class="card"><h2>Jobs</h2>
    <h2 class="mono">1 · Wall (running bond, brand surfaces)</h2><div id="pattern"></div>
    <h2 class="mono" style="margin-top:24px">2 · Data (stack bond, one wall per site, one Sky unit per site that reported)</h2><div id="data"></div>
    <h2 class="mono" style="margin-top:24px">3 · Count (whole units, one unit = one day, toothed ends)</h2><div id="count"></div>
    <h2 class="mono" style="margin-top:24px">4 · Divider (three units, the last one Sky)</h2><div id="divider"></div>
  </section>
  <section class="card"><h2>Checks run in this page</h2><ul id="checks" class="mono"></ul></section>
</main>
<script type="module">
${engine}
const $ = (id) => document.getElementById(id);
const checks = [];
const check = (name, fn) => { try { const r = fn(); checks.push([name, r === false ? 'FAIL' : 'pass']); } catch (e) { checks.push([name, 'FAIL (' + e.message + ')']); } };

const c = wall({ W: 980, h: 120, rows: 2, today: 3, seed: 9 });
$('construction').innerHTML = toSvg(c, { title: 'Three courses; today is the last unit laid, in Sky' });
$('sizes').innerHTML = [64, 32, 20, 12].map((h) => {
  const [t, b] = cornersFor(h);
  return '<div class="row"><div class="mono" style="width:220px">h ' + h + ' · corners ' + t + ' h top, ' + b + ' h foot · joint ' + jointFor(h).toFixed(1) + ' px</div>' + toSvg(wall({ W: 520, h, rows: 2, today: 3, seed: h, line: h >= 20 })) + '</div>';
}).join('');
$('pattern').innerHTML = toSvg(wall({ W: 480, h: 34, rows: 6, today: null, seed: 21 }), { title: 'Running bond' });
// data: stack bond grid, one column per site (Egypt week Sat-Thu, today Mon), a missed day is a dashed coral hole
(() => {
  const h = 26, cw = 52, j = jointFor(h), [rt, rb] = cornersFor(h), sites = 6, days = ['Mon', 'Sun', 'Sat', 'Thu', 'Wed'];
  let s = '<svg viewBox="0 0 520 ' + (days.length * (h + j) + 4) + '" width="520" role="img" aria-label="Reports per site, last five working days"><title>Reports per site, last five working days</title>';
  days.forEach((d, r) => {
    const y = r * (h + j), today = r === 0, n = today ? 5 : sites;
    s += '<text x="40" y="' + (y + 17) + '" text-anchor="end" style="font:400 12px var(--font-mono);fill:var(--color-text' + (today ? '' : '-2') + ')">' + d + '</text>';
    s += '<rect x="52" y="' + (today ? y + rt * h : y).toFixed(1) + '" width="' + (n * (cw + j) - j).toFixed(1) + '" height="' + (h + j - (today ? rt * h : 0)).toFixed(1) + '" style="fill:var(--color-stone-500)"/>';
    for (let k = 0; k < sites; k++) {
      const x = 52 + k * (cw + j);
      if (today && k === sites - 1) { s += '<path d="M' + x + ' ' + (y + 0.75) + 'H' + (x + cw) + '" stroke-width="1.5" style="stroke:var(--color-stone-600)"/>'; continue; }
      if (r === 2 && k === 3) { s += '<path d="' + unitPath(x + 1.5, y + 1.5, cw - 3, h - 3, rt, rb) + '" stroke-width="1.5" stroke-dasharray="4 3" style="fill:var(--color-surface);stroke:var(--color-coral-500)"/>'; continue; }
      s += '<path d="' + unitPath(x, y, cw, h, rt, rb) + '" style="fill:var(--color-' + (today ? 'sky-400' : ((r + k) % 3 ? 'stone-300' : 'stone-400')) + ')"/>';
    }
  });
  s += '<text x="' + (52 + sites * (cw + j) + 10) + '" y="' + (2 * (h + j) + 17) + '" style="font:400 12px var(--font-mono);fill:var(--color-text-2)">← Missed</text></svg>';
  $('data').innerHTML = s + '<p class="mono">Today (Mon) has one Sky unit per site that reported; the sixth site has not sent yet (the line runs on). Sat Nov 28 shows one missed report: a hole, dashed coral, always with the word "Missed".</p>';
})();
$('count').innerHTML = toSvg(countWall({ days: 31, perCourse: 9, h: 20 }), { title: 'Working day 31' }) + '<p class="mono">Working day 31: 31 whole units, today the one Sky unit.</p>';
$('divider').innerHTML = toSvg(divider(14), { title: 'Section divider' });

check('no sliver: every cut piece is at least half a unit', () => { for (const Wd of [300, 333, 480, 517, 980, 1211]) for (const h of [12, 20, 32, 64]) wall({ W: Wd, h, rows: 3, today: 2 }); });
check('exactly one Sky unit per wall', () => [3, 5, 9].every((t) => wall({ W: 980, h: 40, rows: 2, today: t }).units.filter((u) => u.sky).length === 1));
check('count wall of 31 days has 31 units', () => countWall({ days: 31, perCourse: 9, h: 20 }).units.length === 31);
check('unit ratio within 4% of 1.9 on every run at least 16 h wide', () => { for (let Wd = 200; Wd <= 2000; Wd += 7) for (const h of [12, 20, 34, 64, 120]) if (Wd / h >= 16 && Math.abs(wall({ W: Wd, h, rows: 2, today: null }).ratio / 1.9 - 1) > 0.04) return false; });
check('joint 0.10 h, min 1.5 px, 2 px below h 20', () => jointFor(64) === 6.4 && jointFor(12) === 2 && jointFor(16) === 2 && jointFor(20) === 2);
$('checks').innerHTML = checks.map(([n, r]) => '<li class="' + (r.startsWith('pass') ? 'ok' : 'bad') + '">' + r + ' · ' + n + '</li>').join('');
document.documentElement.dataset.checks = checks.every(([, r]) => r.startsWith('pass')) ? 'pass' : 'fail';
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(D, 'reference.html'), html);
console.log('device: reference.html, svg/*.svg (device.png is a screenshot of reference.html: build/shoot.mjs)');
