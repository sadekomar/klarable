// The crew in a real product moment (R14 layout, v1.2 kit):
//   examples/08-onboarding-first-run.png      the first run, once the first site is set up
// Drawn only from the shipped handoff (build/kit.mjs): IBM Plex Sans + Mono (checked per render), the
// Klarable Field lockup, the crew SVG (see-through eyes), the 16 icons, token colours.
// Rules: system/mascot-role.md (one block, small, silent, tied to a real state, never on data).
// The owner-dashboard moment (old example 07) is gone for good: the crew is never on the owner's dashboard.
//   node brand/handoff/crew/moments.mjs        (after build.py)
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { C, lockup, crewTight, icon, uPath, courseR, tick, band, browser, shot, done } from '../build/kit.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, 'examples');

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
      <div style="height:44px;position:relative">${crewTight('focused', 40, 'position:absolute;left:0;top:0')}</div>
      <div style="font-size:14px;font-weight:600;margin-top:12px">One wall per site</div>
      <div style="font-size:13px;color:${C.ink2};line-height:1.5;margin-top:6px">Each working day the report is sent, one block is laid. Add your other sites when you are ready.</div></div>`;
  const rail = `<div class=abs style="left:0;top:0;bottom:0;width:360px;background:${C.stone50};border-right:1px solid ${C.stone3};padding:30px 28px">
    ${lockup('field', 25)}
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
    + band('Level 2 · Admin, dial 3', 'First run: the site leads, the crew sits in the side note.', 'Crew: one block, 40 px, focused, eyes on the work. Klarable speaks, not the crew.', 1600, H) };
}

const r = onboarding();
await shot(r.html, 1600, r.h, path.join(OUT, '08-onboarding-first-run.png'));
await done();
