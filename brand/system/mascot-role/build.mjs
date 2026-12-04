// Mascot role: six example compositions showing where the crew goes (system/mascot-role.md §7).
//   node brand/system/mascot-role/build.mjs      -> system/mascot-role/0*.png (1600 px wide)
// Drawn only from the shipped handoff (brand/handoff/build/kit.mjs): the R15 Section wordmark, the Coursed K
// (favicon and avatar only, never beside the wordmark), the crew SVGs with see-through eyes, the R14 wall
// (device/wall.js), the 16 icons, licensed interim photos with credits, IBM Plex Sans + Mono, token colours.
// One dataset (handoff/copy/data-rules.md): Monday 30 Nov 2026. Tower B, New Cairo, Day 214 of 540 working days
// (Egypt week, Saturday to Thursday), 46 on site, level 7 slab 62 m³, report sent 17:42 by Eng. Hany, 11 photos.
// crew/examples/01, 02, 04 and 06 are copies of these (handoff/crew/examples.py).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { C, wm, lockup, avatar, crew, crewTight, stickerImg, icon, photo, creditText, wallSvg, courseR, tick, band, browser, phone, shot, done } from '../../handoff/build/kit.mjs';

const OUT = path.dirname(fileURLToPath(import.meta.url));
const W = 1600;
const credit = (id, st) => `<div class="abs mono" style="${st};font-size:11px;color:${C.ink2}">Photo: ${creditText(id)} · Wikimedia Commons · graded by Klarable</div>`;
const sample = (st) => `<span class="abs tag" style="${st};color:${C.ink2};box-shadow:inset 0 0 0 1px ${C.stone4};height:24px">Sample data</span>`;

// ---------------- 01 · website hero (Level 1) ----------------
function hero() {
  const H = 1000;
  const nav = ['Product', 'How it works', 'Pricing', 'About'].map((t) => `<span style="font-size:16px;font-weight:500">${t}</span>`).join('');
  const card = `<div class="abs card" style="right:40px;bottom:40px;width:360px;padding:18px 20px;box-shadow:inset 0 0 0 1px ${C.stone3},0 6px 18px rgba(29,43,69,.10)">
      <div class=row style="gap:14px">${crewTight('pleased', 24)}
        <div><div style="font-size:16px;font-weight:600">Report sent, <span class=mono style="font-size:15px">17:42</span></div><div style="font-size:13px;color:${C.ink2};margin-top:2px">Tower B, New Cairo · Day 214 of 540</div></div></div>
      <div class=row style="gap:8px;margin-top:14px;padding-top:12px;border-top:1px solid ${C.stone3};font-size:13px;color:${C.ink2}">${tick(12, C.ink2)}Read by the owner at <span class=mono style="font-size:12.5px">18:03</span></div></div>`;
  const div = wallSvg({ h: 14, rows: 0, today: 3, count: 3, stack: true, line: false }).html;
  const html = `
    <div class="abs row" style="left:64px;top:40px;right:64px;height:56px">${wm(28)}
      <div class=row style="gap:44px;margin-left:auto;margin-right:56px">${nav}</div>
      <span style="font-size:16px;font-weight:500;margin-right:28px">Sign in</span><span class="btn p">Book a demo</span></div>
    <div class=abs style="left:64px;top:228px;width:560px">
      <div class=lbl style="color:${C.ink2}">Daily site reports</div>
      <div class=d style="font-size:76px;margin-top:20px">Before anyone asks.</div>
      <p style="font-size:21px;line-height:1.5;color:${C.ink2};margin-top:28px">Operations software for construction, contracting and trading companies. Egypt first, then the Gulf.</p>
      <div class=row style="gap:16px;margin-top:44px"><span class="btn p">Book a demo</span><span class="btn s">See a sample report</span></div>
      <div style="margin-top:64px">${div}</div></div>
    <div class=abs style="left:700px;top:140px;width:836px;height:700px;border-radius:${courseR(40)};overflow:hidden">${photo('r13-01', 836, 700, { crop: '4x3', pos: '50% 40%' })}${card}</div>
    ${credit('r13-01', 'left:700px;top:852px')}
    ${band('Level 1 · Identity', 'The wordmark and a real site lead.', 'Crew: one 24 px block inside a product card. Never the hero.', W, H)}`;
  return { H, html };
}

// ---------------- 02 · deck cover (Level 1) ----------------
function deck() {
  const H = 976;
  const strip = wallSvg({ W: 640, h: 22, rows: 2, today: 5 }).html;
  const html = `
    <div class=abs style="left:0;top:0;width:900px;height:${H - 64}px;background:${C.ground}">
      <div class=abs style="left:80px;top:72px">${wm(40)}</div>
      <div class=abs style="left:80px;top:300px;width:700px">
        <div class=lbl style="color:${C.ink2}">Proposal</div>
        <div class=d style="font-size:68px;margin-top:20px">Daily site reports for six sites</div>
        <p style="font-size:22px;color:${C.ink2};margin-top:24px">Klarable Field: rollout plan, December 2026</p></div>
      <div class=abs style="left:80px;top:690px">${strip}</div>
      <div class=abs style="left:80px;top:772px;width:640px;border-top:1px solid ${C.stone3};padding-top:22px">
        <div class=row style="gap:10px;font-size:16px;font-weight:600">Prepared for <span style="display:inline-flex;align-items:center;height:28px;padding:0 10px;border-radius:3px;box-shadow:inset 0 0 0 1.5px ${C.stone5};color:${C.ink2};font-weight:500;font-size:14px;border:1px dashed transparent">customer name: Omar fills it in</span></div>
        <div style="font-size:16px;color:${C.ink2};margin-top:8px">Omar Sadek and Mohammed Shoukry · Klarable</div></div></div>
    <div class=abs style="left:900px;top:0;width:700px;height:${H - 64}px">${photo('r13-04', 700, H - 64, { crop: '4x5', pos: '50% 50%' })}
      <div class="abs" style="left:0;right:0;bottom:0;height:40px;background:${C.ground};display:flex;align-items:center;padding:0 20px"><span class=mono style="font-size:11px;color:${C.ink2}">Photo: ${creditText('r13-04')} · Wikimedia Commons · graded by Klarable</span></div></div>
    ${band('Level 1 · Identity', 'Cover of a deck a buyer forwards: identity only.', 'Crew: none. It may appear inside, on one product slide.', W, H)}`;
  return { H, html };
}

// ---------------- 03 · owner dashboard (Level 2, no-character zone) ----------------
const SITES = [['Tower B, New Cairo', 'EG'], ['Villa 12, Sheikh Zayed', 'EG'], ['Warehouse 3, Sokhna', 'EG'], ['Clinic fit-out, Maadi', 'EG'], ['Office block, Obour', 'EG'],
  ['Riyadh office fit-out', 'KSA'], ['Office fit-out, Dubai Marina', 'UAE'], ['Towers C-D, Mostakbal City', 'EG']];
const REST = { EG: ['Fri'], KSA: ['Fri', 'Sat'], UAE: ['Sat', 'Sun'] };
function dashboard() {
  const H = 1000;
  const nav = [['day', 'Today', 1], ['site', 'Sites'], ['daily-report', 'Reports'], ['issue', 'Issues'], ['delivery', 'Deliveries'], ['crew', 'Crews'], ['photo', 'Photos']];
  const rail = `<div class=abs style="left:0;top:0;bottom:64px;width:232px;background:${C.stone50};border-right:1px solid ${C.stone3}">
    <div class=abs style="left:28px;top:34px">${wm(20)}</div>
    ${nav.map(([n, l, a], i) => `<div class="abs row" style="left:14px;top:${92 + i * 46}px;width:204px;height:40px;gap:12px;padding:0 14px;border-radius:${courseR(40)};font-size:14.5px;font-weight:500;${a ? `background:${C.ground2};color:${C.ink}` : `color:${C.ink2}`}">${icon(n, 20, a ? C.ink : C.ink2)}${l}</div>`).join('')}
    <div class="abs row" style="left:28px;bottom:24px;gap:10px;font-size:13px;color:${C.ink2}"><div class=row style="width:32px;height:32px;border-radius:50%;background:${C.ground2};justify-content:center;font-size:12px;font-weight:600">TA</div>Eng. Tarek, owner</div></div>`;
  const kpi = [['Reports in', '8', '/8', 'all sites sent, last at <span class=mono style="font-size:12px">17:55</span>'], ['On site today', '318', '', 'people, all trades'],
    ['Deliveries', '14', '', 'received, none short'], ['Open issues', '2', '', 'one new today']]
    .map(([l, n, d, s]) => `<div class=card style="flex:1;height:112px;padding:16px 20px"><div style="font-size:13px;color:${C.ink2};font-weight:500">${l}</div><div class=d style="font-size:38px;margin-top:6px;line-height:1">${n}<span style="color:${C.ink4}">${d}</span></div><div style="font-size:13px;color:${C.ink2};margin-top:8px">${s}</div></div>`).join('');
  const days = [['Tue', '24'], ['Wed', '25'], ['Thu', '26'], ['Fri', '27'], ['Sat', '28'], ['Sun', '29'], ['Mon', 'today']];
  const missed = { '3:1': 1, '4:4': 1 };
  const cw = 54, ch = 34, gx = 4, gy = 14, x0 = 246; let g = '';
  const unitP = (x, y, w, h) => { const t = 0.06 * h, b = 0.03 * h; return `M${x + t} ${y}H${x + w - t}A${t} ${t} 0 0 1 ${x + w} ${y + t}V${y + h - b}A${b} ${b} 0 0 1 ${x + w - b} ${y + h}H${x + b}A${b} ${b} 0 0 1 ${x} ${y + h - b}V${y + t}A${t} ${t} 0 0 1 ${x + t} ${y}Z`; };
  days.forEach(([d, s], k) => { const x = x0 + k * (cw + gx);
    g += `<text x="${x}" y="-24" font-weight="500" font-size="12.5" fill="${k == 6 ? C.ink : C.ink2}">${d}</text><text x="${x}" y="-9" font-size="11.5" fill="${C.ink2}">${s}</text>`; });
  SITES.forEach(([n, cc], i) => { const y = i * (ch + gy);
    g += `<text x="0" y="${y + 22}" font-size="13.5" fill="${C.ink}">${n}</text>`;
    if (cc !== 'EG') g += `<rect x="198" y="${y + 9}" width="${cc.length * 8 + 10}" height="17" rx="2" fill="${C.ground2}"/><text x="203" y="${y + 21.5}" font-family="IBM Plex Mono" font-size="10.5" fill="${C.ink2}">${cc}</text>`;
    g += `<rect x="${x0}" y="${y + ch}" width="${7 * (cw + gx) - gx}" height="3.4" fill="${C.stone5}"/>`;
    for (let k = 0; k < 7; k++) { const x = x0 + k * (cw + gx), dn = days[k][0];
      if (REST[cc].includes(dn)) { g += `<text x="${x + cw / 2}" y="${y + ch / 2 + 4}" text-anchor="middle" font-size="11.5" fill="${C.ink5}">rest</text>`; continue; }
      if (missed[`${i}:${k}`]) g += `<path d="${unitP(x + 1, y + 1, cw - 2, ch - 2)}" fill="none" stroke="${C.coral}" stroke-width="2" stroke-dasharray="5 4"/>`;
      else g += `<path d="${unitP(x, y, cw, ch)}" fill="${k == 6 ? C.sky : (i + k) % 3 ? C.stone3 : C.stone4}"/>`;
    } });
  const gridH = SITES.length * (ch + gy);
  const legend = `<div class=row style="gap:18px;font-size:12px;color:${C.ink2};margin-top:14px;flex-wrap:wrap">
     <span class=row style="gap:7px"><svg width=26 height=14><path d="${unitP(0, 0, 26, 14)}" fill="${C.stone3}"/></svg>On record</span>
     <span class=row style="gap:7px"><svg width=26 height=14><path d="${unitP(0, 0, 26, 14)}" fill="${C.sky}"/></svg>Today, received</span>
     <span class=row style="gap:7px"><svg width=26 height=14><path d="${unitP(1, 1, 24, 12)}" fill="none" stroke="${C.coral}" stroke-width="2" stroke-dasharray="5 4"/></svg>Missed</span>
     <span>rest: by the site's country (Egypt Fri · KSA Fri, Sat · UAE Sat, Sun)</span></div>`;
  const rows = [['17:55', 'Towers C-D, Mostakbal City', '6 photos · 1 delivery'], ['17:42', 'Tower B, New Cairo', '11 photos · 2 deliveries'], ['17:31', 'Clinic fit-out, Maadi', '6 photos'],
    ['17:20', 'Villa 12, Sheikh Zayed', '9 photos · 2 deliveries'], ['17:05', 'Office block, Obour', '8 photos'], ['16:58', 'Warehouse 3, Sokhna', '7 photos · 1 issue'],
    ['16:40', 'Riyadh office fit-out', '5 photos'], ['16:22', 'Office fit-out, Dubai Marina', '10 photos']];
  const latest = rows.map(([t, s, d]) => `<div class=row style="height:52px;border-top:1px solid ${C.stone3};gap:14px"><span class=mono style="width:44px;font-size:12.5px;color:${C.ink2}">${t}</span><div style="flex:1;min-width:0"><div style="font-size:14px;font-weight:500;white-space:nowrap">${s}</div><div style="font-size:12px;color:${C.ink2};margin-top:1px">${d}</div></div><span class=tag style="background:${C.ground2};color:${C.ink}">${tick(11)}Received</span></div>`).join('');
  const main = `<div class=abs style="left:232px;top:0;right:0;height:${H - 64}px;padding:32px 40px">
    <div class=row style="gap:16px"><div class=h style="font-size:34px">Today</div><span style="font-size:15px;color:${C.ink2};margin-top:6px">Monday 30 Nov 2026 · <span class=mono style="font-size:14px">17:56</span></span>
      <span class=tag style="margin-left:auto;color:${C.ink2};box-shadow:inset 0 0 0 1px ${C.stone4};height:26px">Sample data</span><span class="btn s" style="height:40px;font-size:14px;padding:0 16px;border-radius:${courseR(40)}">Export for the board</span></div>
    <div class=row style="gap:16px;margin-top:24px">${kpi}</div>
    <div class=row style="gap:16px;margin-top:16px;align-items:stretch">
      <div class=card style="width:720px;padding:20px 24px 20px"><div class=row style="justify-content:space-between"><span style="font-size:16px;font-weight:600">Last seven days, by site</span><span style="font-size:12.5px;color:${C.ink2}">one block per working day</span></div>
        <svg width="660" height="${gridH + 40}" style="display:block;margin-top:14px;overflow:visible;font-family:'IBM Plex Sans'"><g transform="translate(0 36)">${g}</g></svg>${legend}</div>
      <div class=card style="flex:1;padding:20px 24px 12px"><div class=row style="justify-content:space-between;margin-bottom:10px"><span style="font-size:16px;font-weight:600">Latest reports</span><span class=link style="font-size:13px">All reports</span></div>${latest}</div></div></div>`;
  return { H, html: rail + main + band('Level 2 · Product · no crew', "The owner's dashboard: numbers first, nothing else.", 'Crew: never. No faces on KPIs, money, charts or tables.', W, H) };
}

// ---------------- 04 · the site team's report flow (Level 2) ----------------
function head(title, sub) {
  return `<div class="row" style="padding:12px 22px 0;gap:10px;justify-content:space-between"><span style="font-size:15px;font-weight:500">Tower B, New Cairo</span>
      <div class=row style="width:34px;height:34px;border-radius:50%;background:${C.sun1};justify-content:center;font-size:12.5px;font-weight:600;color:${C.sun8}">HN</div></div>
    <div style="padding:14px 22px 0"><div class=h style="font-size:30px">${title}</div><div style="font-size:14px;color:${C.ink2};margin-top:4px">${sub}</div></div>`;
}
const rowItem = (done, label, right, rc = C.ink2) => `<div class=row style="height:58px;gap:12px;padding:0 16px;border-top:1px solid ${C.stone3}">
    ${done ? `<div class=row style="width:22px;height:22px;border-radius:50%;background:${C.ink};justify-content:center;flex:none">${tick(11, C.ground)}</div>` : `<div style="width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 1.5px ${C.ink4};flex:none"></div>`}
    <span style="font-size:15px;flex:1">${label}</span><span style="font-size:13.5px;color:${rc}">${right}</span></div>`;
const tabbar = `<div class="abs row" style="left:0;right:0;bottom:0;height:86px;border-top:1px solid ${C.stone3};background:${C.surface};justify-content:space-around;padding-bottom:20px">
    ${[['day', 'Today', 1], ['site', 'Sites'], ['daily-report', 'Reports'], ['crew', 'Crews']].map(([n, l, a]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11.5px;font-weight:500;color:${a ? C.ink : C.ink5}">${icon(n, 24, a ? C.ink : C.ink5)}${l}</div>`).join('')}</div>`;
function scrToday() {
  return head('Today', 'Monday 30 November · Day 214 of 540') + `<div class=card style="margin:20px 16px 0;overflow:hidden;box-shadow:inset 0 0 0 1px ${C.stone3}">
      <div style="margin-top:-1px">${rowItem(1, 'Log concrete delivery', '<span class=mono>08:10</span>')}${rowItem(1, 'Mark attendance', '46 on site')}${rowItem(1, 'Slab photos, level 7', '11 photos')}
      ${rowItem(0, 'Sign-off from Eng. Mona', 'Asked <span class=mono>14:15</span>', C.deep)}${rowItem(0, 'Deliveries after noon', '1 expected')}${rowItem(0, 'Send the daily report', 'Due <span class=mono>18:00</span>', C.deep)}</div></div>
    <div style="margin:22px 18px 0"><div style="height:6px;border-radius:3px;background:${C.stone3}"><div style="width:50%;height:6px;border-radius:3px;background:${C.ink}"></div></div>
      <div style="font-size:13px;color:${C.ink2};margin-top:8px">3 of 6 in · ready by <span class=mono>17:30</span></div></div>${tabbar}`;
}
function scrReport() {
  return head('Daily report', 'Level 7 · Monday 30 November') + `<div class=card style="margin:20px 16px 0;overflow:hidden">
      <div style="margin-top:-1px">${rowItem(1, 'Concrete', '62 m³ poured')}${rowItem(1, 'People on site', '46, 3 crews')}${rowItem(1, 'Deliveries', '2 logged')}${rowItem(1, 'Photos', '11 taken')}${rowItem(1, 'Sign-off', 'Eng. Mona, <span class=mono>16:05</span>')}${rowItem(1, 'Issues', 'None today')}</div></div>
    <div style="padding:22px 22px 0;font-size:13px;color:${C.ink2}">Goes to</div><div style="padding:4px 22px 0;font-size:15px">Eng. Tarek (owner), Eng. Mona, the office</div>
    <div class="abs btn p" style="left:16px;right:16px;bottom:40px;height:54px;font-size:17px">Send the report</div>`;
}
function scrSent() {
  const tile = (n, l) => `<div class=card style="flex:1;height:84px;display:flex;flex-direction:column;align-items:center;justify-content:center"><div class=d style="font-size:28px">${n}</div><div style="font-size:12.5px;color:${C.ink2};margin-top:4px">${l}</div></div>`;
  return `<div style="display:flex;justify-content:center;margin-top:40px">${crew('sent', 62)}</div>
    <div style="text-align:center;margin-top:14px"><div class=h style="font-size:30px">Report sent.</div><div style="font-size:15px;color:${C.ink2};margin-top:6px">To 3 people at <span class=mono>17:42</span>. Day 214 is laid.</div></div>
    <div class=row style="gap:10px;margin:24px 16px 0">${tile('46', 'on site')}${tile('62 m³', 'poured')}${tile('11', 'photos')}</div>
    <div style="margin:22px 22px 0"><div class=lbl style="color:${C.ink2}">Read by</div>
      ${[['Eng. Tarek, owner', '18:03'], ['Eng. Mona, site engineer', '17:50'], ['The office', 'not yet']].map(([a, b]) => `<div class=row style="justify-content:space-between;font-size:14.5px;margin-top:10px"><span>${a}</span><span class=mono style="font-size:13px;color:${C.ink2}">${b}</span></div>`).join('')}</div>
    <div class="abs btn s" style="left:16px;right:16px;bottom:40px;height:54px;font-size:17px">View the report</div>`;
}
function foreman() {
  const H = 1076, s = 0.92;
  const cap = (x, t, sub) => `<div class=abs style="left:${x}px;top:864px;width:${414 * s}px;text-align:center"><div class=h style="font-size:22px">${t}</div><div style="font-size:15px;color:${C.ink2};margin-top:6px">${sub}</div></div>`;
  const xs = [120, 610, 1100];
  return { H, html: phone({ x: xs[0], y: 30, s, content: scrToday() }) + phone({ x: xs[1], y: 30, s, content: scrReport() }) + phone({ x: xs[2], y: 30, s, content: scrSent() })
    + cap(xs[0], 'Today', 'Working: no crew. Fast and calm.') + cap(xs[1], 'Daily report', 'Checking the record: no crew.') + cap(xs[2], 'Sent', 'The success moment: one block, small.')
    + sample('left:40px;top:30px')
    + band('Level 2 · Product', "The site team's daily report flow.", 'Crew: one block, 62 pt, "sent", only on Sent.', W, H) };
}

// ---------------- 05 · onboarding (Level 2) ----------------
function onboarding() {
  const H = 1000;
  const steps = [['Your company', 'Name and logo', 'done'], ['Your first site', 'Name, place, work week', 'now'], ['Your site team', 'Engineers and foremen'], ['Who reads the report', 'Owner, office, consultant']];
  const stepHtml = steps.map(([t, s, st], i) => `<div class=row style="gap:14px;align-items:flex-start;margin-top:${i ? 26 : 0}px">
      ${st === 'done' ? `<div class=row style="width:26px;height:26px;border-radius:50%;background:${C.ink};justify-content:center;flex:none">${tick(12, C.ground)}</div>`
        : `<div class=row style="width:26px;height:26px;border-radius:50%;box-shadow:inset 0 0 0 ${st ? 2 : 1.5}px ${st ? C.ink : C.ink4};justify-content:center;flex:none;font-size:12.5px;font-weight:600;color:${st ? C.ink : C.ink5}">${i + 1}</div>`}
      <div><div style="font-size:15px;font-weight:500;color:${st || i === 0 ? C.ink : C.ink2}">${t}</div><div style="font-size:13px;color:${C.ink2};margin-top:2px">${s}</div></div></div>`).join('');
  const field = (l, v) => `<div style="margin-top:22px"><div style="font-size:14px;font-weight:500">${l}</div><div class=row style="margin-top:8px;height:48px;padding:0 16px;border-radius:${courseR(48)};background:${C.surface};box-shadow:inset 0 0 0 1px ${C.stone5};font-size:16px">${v}</div></div>`;
  const rail = `<div class=abs style="left:0;top:0;bottom:0;width:380px;background:${C.stone50};border-right:1px solid ${C.stone3};padding:36px 36px">
    ${wm(20)}<div class=h style="font-size:26px;margin-top:52px">Set up your first site</div>
    <div style="font-size:14px;color:${C.ink2};margin-top:8px">About 4 minutes. Change any of it later.</div><div style="margin-top:34px">${stepHtml}</div></div>`;
  const note = `<div class="abs card" style="left:1056px;top:150px;width:300px;padding:22px 24px 24px">
      ${crewTight('focused', 40)}
      <div style="font-size:15px;font-weight:600;margin-top:16px">What your team sees</div>
      <div style="font-size:13.5px;color:${C.ink2};line-height:1.55;margin-top:6px">A short checklist at <span class=mono>07:00</span>, a reminder at <span class=mono>17:30</span>, and the report goes out when they press Send.</div></div>`;
  const main = `<div class=abs style="left:380px;top:0;right:0;bottom:0;padding:64px 80px">
    <div class=lbl style="color:${C.ink2}">Step 2 of 4</div><div class=d style="font-size:44px;margin-top:12px">Your first site</div>
    <div style="font-size:17px;color:${C.ink2};margin-top:10px">Your site team reports against this every working day.</div>
    <div style="width:560px">${field('Site name', 'Tower B')}${field('Location', 'New Cairo')}${field('Country and work week', 'Egypt · Saturday to Thursday, Friday rest')}${field('Report due by', '6:00 pm, Saturday to Thursday')}</div>
    <div class=row style="gap:22px;margin-top:40px"><span class="btn p">Continue</span><span class=link style="font-size:15px">Back</span></div></div>`;
  return { H, html: `<div class=abs style="inset:0;background:${C.stone3}"></div>` + browser({ x: 24, y: 24, w: 1552, h: H - 64 - 48, url: 'app.klarable.com/setup',
    tabs: [{ k: 1, title: 'Set up · Klarable Field', active: 1, w: 220 }, { fav: 'mail', title: 'Inbox (1)' }], content: rail + main + note })
    + band('Level 2 · Product', 'Onboarding: the form leads.', 'Crew: one block, 40 pt, "focused", in a side note.', W, H) };
}

// ---------------- 06 · WhatsApp stickers (Level 3) ----------------
function stickers() {
  const H = 1076;
  const bub = (who, txt, me = false) => `<div style="align-self:${me ? 'flex-end' : 'flex-start'};max-width:290px;padding:9px 13px;border-radius:${me ? '14px 14px 4px 14px' : '14px 14px 14px 4px'};background:${me ? C.sky1 : C.surface};font-size:14.5px;line-height:1.4">
      ${who ? `<div style="font-size:12px;font-weight:600;color:${C.deep};margin-bottom:2px">${who}</div>` : ''}${txt}</div>`;
  const chat = `<div class="row" style="height:64px;padding:0 16px;gap:12px;background:${C.surface};border-bottom:1px solid ${C.stone3}">
      <svg width=12 height=20 viewBox="0 0 12 20"><path d="M10 2L2 10L10 18" fill="none" stroke="${C.ink}" stroke-width="2"/></svg>
      <div class=row style="width:38px;height:38px;border-radius:50%;background:${C.sky2};justify-content:center;font-size:13px;font-weight:600">TB</div>
      <div><div style="font-size:16px;font-weight:600">Tower B site</div><div style="font-size:12.5px;color:${C.ink2}">Hany, Karim, Mostafa, You</div></div></div>
    <div style="display:flex;flex-direction:column;gap:10px;padding:16px;background:${C.ground2};height:640px">
      ${bub('Eng. Hany', 'Pour on level 8 moved to 07:00.')}${bub('Karim, foreman', 'Pump confirmed. 46 on site.')}
      <div style="align-self:flex-end">${stickerImg('sticker-on-it', 150)}</div>
      ${bub('', 'Report sent, 17:42.', true)}${bub('Eng. Hany', 'Thanks, all clear.')}
      <div style="align-self:flex-start">${stickerImg('sticker-much-obliged', 150)}</div></div>
    <div class=row style="height:70px;padding:0 14px;gap:10px;background:${C.surface}"><div class=row style="flex:1;height:44px;border-radius:22px;background:${C.ground2};padding:0 16px;color:${C.ink5};font-size:15px">Message</div>
      <div class=row style="width:44px;height:44px;border-radius:50%;background:${C.ink};justify-content:center"><svg width=18 height=18 viewBox="0 0 18 18"><path d="M3 9H15M10 4L15 9L10 14" fill="none" stroke="${C.ground}" stroke-width="2"/></svg></div></div>`;
  const grid = ['sticker-tea-first', 'sticker-on-it', 'sticker-sent-it', 'sticker-rock-solid', 'sticker-much-obliged', 'sticker-clocking-off']
    .map((f) => `<div style="width:300px;height:300px;display:flex;align-items:center;justify-content:center">${stickerImg(f, 280)}</div>`).join('');
  return { H, html: phone({ x: 100, y: 30, s: 0.98, content: chat })
    + `<div class=abs style="left:600px;top:96px;width:940px"><div class=d style="font-size:50px">Stickers for the site group</div>
        <div style="font-size:19px;color:${C.ink2};margin-top:14px">The crew leads here: informal, chosen by the user, never sent by Klarable.</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px 20px;margin-top:40px">${grid}</div></div>
      <div class=abs style="right:64px;top:${H - 64 - 60}px">${wm(22)}</div>`
    + band('Level 3 · Marketing', 'WhatsApp stickers: the crew can lead.', 'Short lines, work humour. No logo on the sticker.', W, H) };
}

const DOCS = { '01-website-hero': hero, '02-deck-cover': deck, '03-owner-dashboard': dashboard, '04-foreman-report': foreman, '05-onboarding': onboarding, '06-whatsapp-stickers': stickers };
const only = process.argv.slice(2);
for (const [name, fn] of Object.entries(DOCS)) {
  if (only.length && !only.some((o) => name.startsWith(o))) continue;
  const r = fn();
  if (name.startsWith('03') && /kl-crew|crew-/.test(r.html)) throw new Error('03 owner dashboard must have no crew');
  await shot(r.html, W, r.H, path.join(OUT, name + '.png'));
}
await done();
