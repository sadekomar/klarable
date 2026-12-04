// Builds a measurement mock of STRATEGY.md section 6 at phone width.
// Copy is taken from STRATEGY.md revision 2 (drafts). Art and product stages are grey boxes
// at the sizes the strategy implies on a 343 px content column (375 - 2 x 16 gutter).
// Usage: node build-mock.mjs <variant> > out.html   (variant: strategy | recommended)
const v = process.argv[2] || 'strategy';
const R = v === 'recommended';
const box = (h, label, cls='') => `<div class="box ${cls}" style="height:${h}px"><span>${label}</span></div>`;
const boxR = (ratio, label) => `<div class="box" style="aspect-ratio:${ratio}"><span>${label}</span></div>`;
const btn = (t) => `<p class="cta"><a class="btn">${t}</a></p>`;
const S = (id, h2, lead, body) => `<section id="${id}" data-s="${id}"><h2>${h2}</h2><p class="lead">${lead}</p>${body}</section>`;
const P = (t) => `<p>${t}</p>`;
const links = (...a) => `<p class="links">${a.map(x=>`<a>${x}</a>`).join('<br>')}</p>`;
const note = `<p class="mono">Sample company and invented data.</p>`;

const hero = `<section id="top" data-s="hero" class="hero">
<h1>Every site's daily report, in your hands by evening.</h1>
<p class="heroline">Klarable Field is a daily site report app for construction, contracting and trading companies. Your site engineers fill in the day on their phones; every evening you get one clean PDF per site. Made in Cairo for Egypt first, then the Gulf.</p>
${btn('Book a 30-minute demo')}
<p class="micro">30 minutes with a founder. No slides.</p>
<p class="links"><a>See a sample evening report (PDF)</a></p>
${R ? box(300,'Top of the evening PDF, cropped by the wall strip') + box(32,'wall strip') : boxR('1/1.414','Evening PDF on wall strip, wall photo behind') + box(40,'wall strip')}${note}</section>`;

const who = S('who-its-for','Made for contractors who run more than one site.',
 'Klarable Field is made for contractors, subcontractors and equipment rental firms in Egypt with more than one active site.',
 `<div class="grid3">${['General contracting','MEP','Aluminium and facades','Finishing','Steel','Equipment rental'].map(t=>`<div><div class="box" style="height:84px"></div><p class="mono">${t}</p></div>`).join('')}</div>
 ${P("One site that you visit every day? You may not need it yet, but we're happy to talk.")}${P("Working in Saudi Arabia or the UAE? Message us and we'll tell you when we're there.")}`);

const fields = [['Manpower','Who was on site, by trade: masons, steel fixers, carpenters, labourers.'],['Equipment',"What ran and for how long, like a tower crane's hours."],['Work done','Progress on each item, like blockwork on level 7.'],['Photos','Taken on site, inside the report.'],['Issues','What stopped or slowed work, written the day it happened.'],["Tomorrow's plan",'What the site does next.'],['Sent by',"The site engineer's name and the time they sent it."]];
const report = S('daily-site-report','What goes into a daily site report.',
 "A daily site report records one site's day: who worked, with what, what got done, what stopped work, and tomorrow's plan.",
 (R ? `<div class="chips">${fields.map(([k])=>`<span class="chip">${k}</span>`).join('')}</div>${box(500,'One stage: phone in front, PDF page behind it; both update in view')}${note}<dl>${fields.map(([k,d])=>`<div class="row"><dt>${k}</dt><dd>${d}</dd></div>`).join('')}</dl>`
 : `<dl>${fields.map(([k,d])=>`<div class="row"><dt>${k} <span class="chip">Try</span></dt><dd>${d}</dd></div>`).join('')}</dl>${boxR('1/1.414','PDF on drawing sheet, callouts') + box(540,'Engineer phone (Try it)')}${note}`)+`
 ${P('Every evening, Klarable Field turns these into one clean PDF per site. Your logo and project details on every page.')}
 ${P('A daily site report is also called a site diary, a daily log or a DPR.')}
 ${R?'':P('A template gives you the format. Klarable gets it filled in on site, with photos, sent by evening, and kept by date.')}
 ${btn('Book a 30-minute demo')}<p class="micro">See it with one of your own sites.</p>${links('Download the sample (PDF)','Send this to your boss or partner','Get the free daily site report format')}`);

const steps = ['07:10. The engineer opens Klarable Field on their own phone, from a link, and starts the day.','10:20. People, equipment and work go in as the day goes. Photos are taken in the app.','17:42. Before leaving, they send it. Their name and the time are on it.','By evening, the owner opens one PDF per site. Next morning, the consultant has it.','At month end, the technical office finds any day for the monthly report.'];
const how = S('how-it-works','Your site engineer fills in one report during the day.',
 'With Klarable Field, the site engineer records the day on their phone, and the owner, office and consultant read the same report.',
 R ? `${box(400,'One phone, sticky-free: status clock steps 07:10 to 17:42 as captions pass')}<ol>${steps.map(s=>`<li>${s}</li>`).join('')}</ol>${box(220,'Hand-drawn readers diagram')}
   ${P("Klarable records the work: who sent it, when, and the photos taken in the app. It doesn't track where people are.")}${P('Keep WhatsApp for talking. The record stays in Klarable, with your company, even when people change jobs.')}`
 : `<ol>${steps.map((s,i)=>`<li>${box(360,'Still '+(i+1)+': phone frame')}${s}</li>`).join('')}</ol>${box(240,'Hand-drawn readers diagram')}
   ${P("Klarable records the work: who sent it, when, and the photos taken in the app. It doesn't track where people are.")}${P('Keep WhatsApp for talking. The record stays in Klarable, with your company, even when people change jobs.')}${P('Report to your main contractor the same evening.')}`);

const owner = S('owner','Before anyone asks.','Each evening, the owner sees every site\'s report on one screen, and which sites have not sent yet.',
 `${box(390,'Owner panel: 5 sites, 4 of 5 sent, Remind','grey')}${P('Remind the late site with one tap.')}`);

const record = S('record','Built one day at a time.','Klarable Field keeps every daily report by date, ready for the monthly progress report and any claim.',
 `<div class="bleed">${box(300,'Wall of days, full width')}</div>${P('Written the day it happened, not rebuilt at month end.')}${links('Why daily site records matter')}`);

const pricing = S('pricing','How it starts, and what it costs.','Klarable Field costs EGP 0,000 per active site per month, with everyone on that site included.',
 `<ol><li>We talk for 30 minutes, on a call or on WhatsApp. A founder replies the same working day.</li><li>We set up one site with your team, on your engineers' own phones.</li><li>You use it for 30 days, then decide. The first 30 days cost nothing.</li></ol>
 ${P("We set up your first site with you, so your engineers aren't left alone with a new tool.")}
 <dl class="${R?'two':''}">${['Per active site, per month.','People who only read reports never pay.','In Egyptian pounds, before 14% VAT.','Monthly. No annual prepay.','Bank transfer, InstaPay or card.','No setup fee.','Price fixed for 12 months.'].map(t=>`<div class="row"><dd>${t}</dd></div>`).join('')}</dl>
 ${R?'':P('Our first companies get a founder to set up their first site, and a price fixed for 12 months.')}
 ${P('One site first. Leave any time with every report.')}${P('Something not working? Message a founder on WhatsApp. We answer within 2 hours on working days.')}
 ${btn('Book a 30-minute demo')}${links('WhatsApp a founder','Send us a week of your reports instead')}`);

const about = S('about','Your records stay yours.','Your company owns its reports, chooses who sees them, and can export every one at any time.',
 `${P("Each company's records are kept apart. Only people you add can see them. Reports belong to your company, not to the engineer's phone. Stored with Provider in Region. Never sold or used for anything else. If you stop, or if Klarable ever stops, you can read and export your reports for 12 months.")}${links('How we look after your data')}
 <h3>Who makes Klarable</h3><p>Klarable is a software company in Cairo, founded by Omar Sadek and Mohammed Shoukry.</p>
 ${R ? `<div class="grid2">${box(150,'Omar')}${box(150,'Mohammed')}</div>` : `${boxR('3/2','Founder photo, Omar')}<p><b>Omar Sadek</b>, product and engineering. Has built field software used daily on Egyptian sites since 2024.</p>${boxR('3/2','Founder photo, Mohammed')}<p><b>Mohammed Shoukry</b>, customers. One line of relevant experience goes here.</p>`}
 ${R?'':boxR('3/2','Still life: how sites keep records today')}
 ${P('Klarable LLC is registered in Egypt, commercial registration 000000.')}`);

const qs = [['Do my engineers need to install anything?','No. They open a link on their phone and add it to the home screen. It works on Android and iPhone.'],['Can my engineers write in Arabic?','Not yet. Reports are in English today; Arabic is planned for the spring.'],['Does it work without signal?','Field needs signal to send today. Offline drafts are planned.'],['What happens when a site engineer leaves?','The reports stay with your company. You remove their access and add the next engineer to the site.'],['How do I know the report is true?','Each report shows who sent it and when, and photos taken in the app with their time. Changes after sending are saved as versions.'],['Can my PM check the report before the owner or consultant sees it?','Yes. A PM can review a report before it goes out, and the PDF shows who checked it.'],['Why not just use a free template?','A template gives you the format. Klarable gets it filled in on site, with photos, sent every evening, and kept by date. Our format is free either way.'],['Is our data stored in Egypt?','Stored with Provider in Region. The privacy notice explains the transfer basis in English and Arabic.']];
const faq = S('questions','Questions owners ask us.','Short, honest answers to the questions contractors ask before a demo.',
 `${qs.map(([q,a])=>`<h3>${q}</h3><p>${a}</p>`).join('')}${links('See all questions')}${btn('Book a 30-minute demo')}<p class="micro">Questions first? WhatsApp a founder or email contact@klarable.com.</p>`);

const close = `<section id="book" data-s="close" class="close">${box(80,'Two founder faces')}<h2 class="big">See it on your own sites in 30 minutes.</h2><p class="lead">Book 30 minutes with Omar Sadek or Mohammed Shoukry, or message one of them on WhatsApp.</p><p>EGP 0,000 per active site per month.</p>${btn('Book a 30-minute demo')}${links('See a sample evening report (PDF)','Send this page to your boss or partner')}${box(120,'Wall complete')}</section>`;

const footer = `<footer data-s="footer"><p>Klarable makes operations software for construction, contracting and trading companies. Klarable Field is the first product. Egypt first, then the Gulf.</p>
<p class="links">${['Klarable Field','Daily site report format','What is a daily site report','How to write one','About','Security','Privacy','Terms','Credits','LinkedIn'].map(x=>`<a>${x}</a>`).join('<br>')}</p>
<p class="mono">Klarable LLC. CR 000000. Tax card 000-000-000. 1 Street, Cairo. contact@klarable.com. WhatsApp +20 000 000 0000. Last reviewed 4 Dec 2026.</p><p class="mono">Mock-ups on this page use a sample company and invented data.</p>${box(60,'Wordmark on one course')}</footer>`;

const order = R ? [hero, who, report, how, owner, record, pricing, about, faq, close, footer] : [hero, who, report, how, owner, record, pricing, about, faq, close, footer];
console.log(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>
@font-face{font-family:Plex;src:url(../../../../brand/handoff/type/fonts/ibm-plex-sans-var-latin.woff2) format('woff2');font-weight:100 700}
@font-face{font-family:PlexMono;src:url(../../../../brand/handoff/type/fonts/ibm-plex-mono-400.woff2) format('woff2')}
*{box-sizing:border-box;margin:0}
body{font:400 16px/1.55 Plex,sans-serif;color:#15181B;background:#fff}
header{position:sticky;top:0;height:56px;border-bottom:1px solid #E7E7E4;background:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 16px;z-index:2}
section,footer{padding:${R?64:80}px 16px}
.hero{padding-top:24px}
h1{font-weight:600;font-size:40px;line-height:1.05;letter-spacing:-.02em}
.heroline{font-size:17px;line-height:1.45;margin-top:12px}
h2{font-weight:600;font-size:28px;line-height:1.15;letter-spacing:-.015em}
h2.big{font-size:36px;line-height:1.1}
.lead{font-size:17px;line-height:1.5;margin-top:12px}
h3{font-weight:600;font-size:16px;line-height:1.4;margin-top:24px}
p{margin-top:12px}
.mono{font:400 13px/1.4 PlexMono,monospace;margin-top:8px;color:#55595D}
.micro{font-size:14px;margin-top:8px}
.links a{color:#15181B;text-decoration:underline;line-height:2.4}
.cta{margin-top:24px}.btn{display:inline-block;height:48px;line-height:48px;padding:0 20px;background:#15181B;color:#fff;border-radius:12px;font-weight:600}
.box{background:#EEF0F2;border-radius:2px;margin-top:20px;display:flex;align-items:center;justify-content:center;width:100%}
.box span{font:13px PlexMono,monospace;color:#777;text-align:center;padding:8px}
.grey{background:#E4E6E8;border-radius:12px}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:8px}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
dl{margin-top:20px}.row{padding:10px 0;border-top:1px solid #E7E7E4}dt{font-weight:600}dd{margin:2px 0 0}
.chip{font-size:13px;border:1px solid #B3B3AE;border-radius:12px;padding:2px 8px;margin-left:6px}
ol{margin-top:20px;padding-left:20px}li{margin-top:12px}
.two{display:grid;grid-template-columns:1fr 1fr;column-gap:12px}.two .row{padding:8px 0;font-size:15px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}.chips .chip{margin:0;height:36px;line-height:32px;padding:0 12px;font-size:14px}
.bleed{margin:0 -16px}
footer{background:#F6F7F8;font-size:14px}
</style></head><body><header><b>Klarable</b><span><a class="btn" style="height:40px;line-height:40px;padding:0 12px;font-size:14px">Book a demo</a> &#9776;</span></header>
${order.join('\n')}</body></html>`);
