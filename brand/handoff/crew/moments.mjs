// The crew in two real product moments (R14), drawn on the R13 board system:
//   examples/07-owner-dashboard-all-in.png   the owner's Today when all 8 sites have reported
//   examples/08-onboarding-first-run.png      the first run, once the first site is set up
// Reuses the R13 boards' helpers (Klarable Sans, token colours checked at load, the R13 wall,
// wordmark, icons, browser frame). The crew is the shipped handoff/crew/svg file, untouched.
// Rules: system/mascot-role.md (one block, small, silent, tied to a real state, never on data).
//   node brand/handoff/crew/moments.mjs        (after build.py)
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { C, base, crew, icon, lockup, unit, uPath, courseR, tick, wall, FONTS_ALLOWED } from '../../reviews/R13-boards/build/lib.mjs';
import { browser, SITES } from '../../reviews/R13-boards/build/apps.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, 'examples');

// the band under each example: level, what the crew does there
const band = (lvl, title, note, h) => `<div class="abs row" style="left:0;right:0;top:${h - 64}px;height:64px;padding:0 40px;gap:18px;background:${C.ground2};border-top:1px solid ${C.stone3}">
  <span class=lbl style="background:${C.ink};color:${C.ground};height:28px;display:inline-flex;align-items:center;padding:0 12px;border-radius:${courseR(28)}">${lvl}</span>
  <span class=h style="font-size:19px">${title}</span><span style="margin-left:auto;font-size:14px;color:${C.ink2}">${note}</span></div>`;

// ================= 07 · owner dashboard, all 8 sites in =================
// Mon 30 Nov 2026, 17:56. The last site (Towers C-D) sent at 17:55, before its 18:00 due time.
// The crew appears once, 40 px (owner dial: 1 of 5), in the empty "Still to send" list: the state it
// is tied to is "nothing waiting". It is not on a KPI, the grid or a report row, and it says nothing.
function dashboard() {
  const H = 1064, bw = 1552, bh = 952;
  const TX = 'font-family="Klarable Sans Text"';
  const nav = [['day', 'Today', 1], ['site', 'Sites'], ['daily-report', 'Reports'], ['issue', 'Issues'], ['delivery', 'Deliveries'], ['crew', 'Crews'], ['photo', 'Photos']];
  const rail = `<div class=abs style="left:0;top:0;bottom:0;width:216px;background:${C.stone50};border-right:1px solid ${C.stone3}">
    <div class=abs style="left:24px;top:28px">${lockup('field', 18)}</div>
    ${nav.map(([n, l, a], i) => `<div class="abs row" style="left:12px;top:${84 + i * 46}px;width:192px;height:40px;gap:12px;padding:0 12px;border-radius:${courseR(40)};font-size:14.5px;font-weight:500;${a ? `background:${C.ground2};color:${C.ink}` : `color:${C.ink2}`}">${icon(n, 20, a ? C.ink : C.ink2)}${l}</div>`).join('')}
    <div class="abs row" style="left:24px;bottom:22px;gap:10px;font-size:13px;color:${C.ink2}"><div class=row style="width:32px;height:32px;border-radius:50%;background:${C.ground2};justify-content:center;font-size:12px;font-weight:600;color:${C.ink2}">OS</div>Omar, owner</div></div>`;
  const kpi = [['Reports in', '8', '/8', 'all sites sent, last at <span class=mono style="font-size:12px">17:55</span>'], ['On site today', '318', '', 'people, all trades'],
    ['Deliveries', '14', '', 'received, none short'], ['Open issues', '2', '', 'one new today']]
    .map(([l, n, d, s]) => `<div class=card style="flex:1;height:108px;padding:16px 20px"><div style="font-size:13px;color:${C.ink2};font-weight:500">${l}</div><div class=d style="font-size:38px;margin-top:6px;line-height:1;letter-spacing:-0.02em;font-variant-numeric:tabular-nums">${n}<span style="color:${C.ink4}">${d}</span></div><div class=row style="font-size:13px;color:${C.ink2};margin-top:8px;gap:6px">${s}</div></div>`).join('');
  const days = [['Tue', '24'], ['Wed', '25'], ['Thu', '26'], ['Fri', '27'], ['Sat', '28'], ['Sun', '29'], ['Mon', 'today']];
  const REST = { EG: ['Fri'], KSA: ['Fri', 'Sat'], UAE: ['Sat', 'Sun'] };
  const missed = { '3:1': 1, '4:4': 1 };
  const cw = 58, ch = 38, gx = 4, gy = 16, x0 = 236; let g = '';
  days.forEach(([d, s], k) => { const x = x0 + k * (cw + gx);
    g += `<text x="${x}" y="-26" ${TX} font-weight="500" font-size="12.5" fill="${k == 6 ? C.ink : C.ink2}">${d}</text><text x="${x}" y="-10" ${TX} font-size="11.5" fill="${C.ink2}">${s}</text>`; });
  SITES.forEach(([n, cc], i) => { const y = i * (ch + gy);
    g += `<text x="0" y="${y + 24}" ${TX} font-size="13.5" fill="${C.ink}">${n}</text>`;
    if (cc !== 'EG') g += `<rect x="${n.length > 24 ? 196 : 186}" y="${y + 11}" width="${cc.length * 8 + 10}" height="17" rx="2" fill="${C.ground2}"/><text x="${(n.length > 24 ? 196 : 186) + 5}" y="${y + 23.5}" font-family="IBM Plex Mono" font-size="10.5" fill="${C.ink2}">${cc}</text>`;
    for (let k = 0; k < 7; k++) { const x = x0 + k * (cw + gx), dn = days[k][0];
      if (REST[cc].includes(dn)) { g += `<text x="${x + cw / 2}" y="${y + ch / 2 + 4}" text-anchor="middle" ${TX} font-size="11.5" fill="${C.ink5}">rest</text>`; continue; }
      if (missed[`${i}:${k}`]) g += `<path d="${uPath(x + 1, y + 1, cw - 2, ch - 2)}" fill="none" stroke="${C.coral}" stroke-width="2" stroke-dasharray="5 4"/>`;
      else if (k == 6) g += unit(x, y, cw, ch, C.sky);
      else g += unit(x, y, cw, ch, (i + k) % 3 ? C.stone3 : C.stone4);
    } });
  const gridH = SITES.length * (ch + gy) - gy;
  const legend = `<div class=row style="gap:18px;font-size:12px;color:${C.ink2};margin-top:22px;flex-wrap:wrap">
     <span class=row style="gap:7px"><svg width=26 height=14>${unit(0, 0, 26, 14, C.stone3)}</svg>On record</span>
     <span class=row style="gap:7px"><svg width=26 height=14>${unit(0, 0, 26, 14, C.sky)}</svg>Today, received</span>
     <span class=row style="gap:7px"><svg width=26 height=14><path d="${uPath(1, 1, 24, 12)}" fill="none" stroke="${C.coral}" stroke-width="2" stroke-dasharray="5 4"/></svg>Missed</span>
     <span class=row style="gap:7px"><span style="color:${C.ink5};width:26px;text-align:center">rest</span>Rest day, by the site's country: Egypt Fri · KSA Fri, Sat · UAE Sat, Sun</span></div>`;
  // the one dataset: Tower B sent 17:42, 11 photos; Towers C-D sent last, 17:55
  const rows = [['17:55', 'Towers C-D, Mostakbal City', '6 photos · 1 delivery'], ['17:42', 'Tower B, New Cairo', '11 photos · 2 deliveries'], ['17:31', 'Clinic fit-out, Maadi', '6 photos'],
    ['17:20', 'Villa 12, Sheikh Zayed', '9 photos · 2 deliveries'], ['17:05', 'Office block, Obour', '8 photos'], ['16:58', 'Warehouse 3, Sokhna', '7 photos · 1 issue'],
    ['16:40', 'Riyadh office fit-out', '5 photos'], ['16:22', 'Office fit-out, Dubai Marina', '10 photos']];
  const tag = `<span class=tag style="background:${C.ground2};color:${C.ink}">${tick(11)}Received</span>`;
  const latest = rows.map(([t, s, d]) => `<div class=row style="height:50px;border-top:1px solid ${C.stone3};gap:14px"><span class=mono style="width:44px;font-size:12.5px;color:${C.ink2}">${t}</span><div style="flex:1;min-width:0"><div style="font-size:14px;font-weight:500;white-space:nowrap">${s}</div><div style="font-size:12px;color:${C.ink2};margin-top:1px">${d}</div></div>${tag}</div>`).join('');
  // empty state: the crew, 40 px, pleased, and Klarable's own words beside it
  const empty = `<div style="border-top:1px solid ${C.stone3};margin-top:8px;padding-top:14px">
      <div style="font-size:12.5px;font-weight:600;color:${C.ink2}">Still to send</div>
      <div class=row style="gap:14px;margin-top:10px">${crew('pleased', 40, 'margin:-60px -32px -6px -32px')}
        <div><div style="font-size:14px;font-weight:500">Nothing waiting.</div><div style="font-size:12.5px;color:${C.ink2};margin-top:2px">All 8 sites sent before their due time.</div></div></div></div>`;
  const main = `<div class=abs style="left:216px;top:0;right:0;bottom:0;padding:24px 36px">
    <div class=row style="gap:16px"><div class=h style="font-size:32px;letter-spacing:-0.02em">Today</div><span style="font-size:14px;color:${C.ink2};margin-top:6px">Monday 30 Nov 2026 · <span class=mono style="font-size:13px">17:56</span></span>
      <span class=tag style="margin-left:auto;color:${C.ink2};box-shadow:inset 0 0 0 1px ${C.stone4};height:26px">Sample data</span><span class="btn s" style="height:38px;font-size:14px;padding:0 16px;border-radius:${courseR(38)}">Export PDF</span></div>
    <div class=row style="gap:16px;margin-top:22px">${kpi}</div>
    <div class=row style="gap:16px;margin-top:16px;align-items:stretch">
      <div class=card style="width:784px;padding:20px 24px 22px"><div class=row style="justify-content:space-between"><span style="font-size:16px;font-weight:600">Last seven days, by site</span><span style="font-size:12.5px;color:${C.ink2}">One block per site per working day</span></div>
        <svg style="margin-top:52px;overflow:visible;display:block" width=736 height=${gridH + 2}>${g}</svg>${legend}</div>
      <div class=card style="flex:1;padding:20px 24px 18px"><div class=row style="justify-content:space-between;margin-bottom:10px"><span style="font-size:16px;font-weight:600">Latest reports</span><span style="font-size:12.5px;color:${C.ink2}">All 8 sites</span></div>${latest}${empty}</div></div></div>`;
  return { h: H, html: `<div class=abs style="inset:0;background:${C.stone3}"></div>` + browser({ x: 24, y: 24, w: bw, h: bh, url: 'app.klarable.com/today',
    tabs: [{ k: 1, title: 'Today · Klarable Field', active: 1, w: 220 }, { fav: 'mail', title: 'Inbox (3)' }, { fav: 'doc', title: 'Programme rev 7.xlsx' }], content: rail + main })
    + band('LEVEL 2 · OWNER, DIAL 1', 'All 8 sites in: the crew marks the empty list, once.', 'Crew: one block, 40 px, pleased, silent. Never on a KPI, the grid or a report.', H) };
}

// ================= 08 · onboarding, first run =================
// The admin has just set up the first site. The page leads with the site and its first, empty course:
// day 1, no block yet, the mason's line run out to day 360. The crew sits in the side note in the rail,
// 40 px, focused, eyes on the work to its right. Klarable speaks; the crew does not.
function onboarding() {
  const H = 1064, bw = 1552, bh = 952;
  const steps = [['Your company', 'Name and logo'], ['Your first site', 'Tower D, New Cairo'], ['Your site team', '2 engineers, 1 foreman'], ['Who reads the report', 'You and the office']];
  const stepHtml = steps.map(([t, s], i) => `<div class=row style="gap:14px;align-items:flex-start;margin-top:${i ? 22 : 0}px">
      <div class=row style="width:26px;height:26px;border-radius:50%;background:${C.ink};justify-content:center;flex:none">${tick(12, C.ground)}</div>
      <div><div style="font-size:15px;font-weight:500">${t}</div><div style="font-size:13px;color:${C.ink2};margin-top:2px">${s}</div></div></div>`).join('');
  const note = `<div class=abs style="left:28px;right:28px;bottom:32px;padding:18px 20px 20px;border-radius:${courseR(40)};background:${C.surface};box-shadow:inset 0 0 0 1px ${C.stone3}">
      <div style="height:44px;position:relative">${crew('focused', 40, 'position:absolute;left:-32px;top:-60px')}</div>
      <div style="font-size:14px;font-weight:600;margin-top:12px">One wall per site</div>
      <div style="font-size:13px;color:${C.ink2};line-height:1.5;margin-top:6px">Each working day the report is sent, one block is laid. Add your other sites when you are ready.</div></div>`;
  const rail = `<div class=abs style="left:0;top:0;bottom:0;width:360px;background:${C.stone50};border-right:1px solid ${C.stone3};padding:30px 28px">
    ${lockup('field', 18)}
    <div class=h style="font-size:24px;margin-top:44px">Set up</div>
    <div style="font-size:13.5px;color:${C.ink2};margin-top:6px">All four steps done. Change any of them later.</div>
    <div style="margin-top:28px">${stepHtml}</div>${note}</div>`;
  // the first course: an empty count wall, day 1 dashed ("still to send"), the line run to the end
  const h = 40, j = 4, uw = 1.9 * h;
  const course = `<svg width="${uw + 40 + 560}" height="${h + 30}" style="display:block;overflow:visible">
      <path d="${uPath(1, 1, uw - 2, h - 2)}" fill="none" stroke="${C.stone6}" stroke-width="1.5" stroke-dasharray="5 4"/>
      <rect x="0" y="${h + 2}" width="${uw}" height="${j}" fill="${C.stone5}"/>
      <path d="M${uw + j} 0.7H${uw + 560}" stroke="${C.stone6}" stroke-width="1.4"/><rect x="${uw + 557}" y="-3" width="3" height="${h * 0.3}" fill="${C.stone6}"/>
      <text x="0" y="${h + 26}" font-family="IBM Plex Mono" font-size="11.5" fill="${C.ink2}">day 1 · due 18:00</text>
      <text x="${uw + 560}" y="${h * 0.3 + 14}" text-anchor="end" font-family="IBM Plex Mono" font-size="11.5" fill="${C.ink2}">day 360</text></svg>`;
  const today = [['checklist', '07:00', 'Checklist goes to Eng. Hany and Eng. Mona'], ['time', '17:30', 'A reminder, if nothing is sent yet'], ['send', '18:00', 'Report due, Saturday to Thursday'], ['daily-report', 'After', 'You get the PDF here and on WhatsApp']]
    .map(([ic, t, s], i) => `<div class=row style="gap:16px;height:52px;border-top:${i ? `1px solid ${C.stone3}` : 'none'}">${icon(ic, 20, C.ink2)}<span class=mono style="width:48px;font-size:13px;color:${C.ink2}">${t}</span><span style="font-size:15px">${s}</span></div>`).join('');
  const main = `<div class=abs style="left:360px;top:0;right:0;bottom:0;padding:64px 96px">
    <div class=row style="justify-content:space-between"><div class=lbl style="color:${C.deep}">First site · ready</div><span class=tag style="color:${C.ink2};box-shadow:inset 0 0 0 1px ${C.stone4};height:26px">Sample data</span></div>
    <div class=d style="font-size:56px;margin-top:16px">Tower D is ready.</div>
    <div style="font-size:18px;color:${C.ink2};margin-top:14px;line-height:1.45;max-width:640px">The first report is due today at <span class=mono style="font-size:16px">18:00</span>. When it is sent, the first block is laid.</div>
    <div class=card style="margin-top:40px;padding:26px 30px 30px;width:760px">
      <div class=row style="justify-content:space-between"><span style="font-size:16px;font-weight:600">Tower D, New Cairo</span><span style="font-size:13px;color:${C.ink2}">Day 1 of 360 working days · Egypt week</span></div>
      <div style="margin-top:26px">${course}</div></div>
    <div class=card style="margin-top:20px;padding:12px 30px 10px;width:760px"><div style="font-size:16px;font-weight:600;padding:10px 0 8px">Today</div>${today}</div>
    <div class=row style="gap:18px;margin-top:34px"><span class="btn p">Open Today</span><span class=link style="font-size:15px">Invite another site</span></div></div>`;
  return { h: H, html: `<div class=abs style="inset:0;background:${C.stone3}"></div>` + browser({ x: 24, y: 24, w: bw, h: bh, url: 'app.klarable.com/setup/done',
    tabs: [{ k: 1, title: 'Set up · Klarable Field', active: 1, w: 220 }, { fav: 'mail', title: 'Inbox (1)' }], content: rail + main })
    + band('LEVEL 2 · ADMIN, DIAL 3', 'First run: the site leads, the crew sits in the side note.', 'Crew: one block, 40 px, focused, eyes on the work. Klarable speaks, not the crew.', H) };
}

const b = await chromium.launch();
for (const [name, fn] of [['07-owner-dashboard-all-in', dashboard], ['08-onboarding-first-run', onboarding]]) {
  const r = fn(); const w = 1600;
  const p = await b.newPage({ viewport: { width: w, height: r.h } });
  const tmp = path.join(OUT, `.tmp-${name}.html`);
  fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset=utf-8><style>${base}</style></head><body style="width:${w}px;height:${r.h}px;overflow:hidden;position:relative">${r.html}</body></html>`);
  await p.goto('file://' + tmp, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
  await p.screenshot({ path: path.join(OUT, name + '.png') });
  // font check: every glyph in Klarable Sans (or Plex Mono for times), as on the R13 boards
  const cdp = await p.context().newCDPSession(p); await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
  const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: 'body *' });
  const fonts = {};
  for (const id of nodeIds) { try { for (const f of (await cdp.send('CSS.getPlatformFontsForNode', { nodeId: id })).fonts) fonts[f.familyName] = (fonts[f.familyName] ?? 0) + f.glyphCount; } catch {} }
  const bad = Object.keys(fonts).filter(f => !FONTS_ALLOWED.includes(f.replace(/ (Regular|Medium|SemiBold)$/, '')));
  console.log(name, JSON.stringify(fonts), bad.length ? 'OFF-FONT ' + bad : 'fonts ok');
  fs.unlinkSync(tmp); await p.close();
}
await b.close();
