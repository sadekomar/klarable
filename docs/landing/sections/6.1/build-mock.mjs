// Builds grey-box hero mocks with the brand's real fonts and a real-size HTML evening PDF.
// Usage: node build-mock.mjs  (writes hero-S.html, hero-R.html, hero-T.html)
import fs from 'node:fs';
const F = '../../../../brand/handoff/type/fonts/';
const WM = '../../../../brand/handoff/logo/klarable-wordmark.svg';
const H1 = "Every site's daily report, in your hands by evening.";
const DEF = "Klarable Field is a daily site report app for construction, contracting and trading companies.";
const JOBS_S = "Your site engineers fill in the day on their phones; every evening you get one clean PDF per site.";
const JOBS_R = "Your site engineers fill in the day on their phones. Every evening, you get one clean PDF per site.";
const MARKET = "Made in Cairo for Egypt first, then the Gulf.";
const variants = {
  S: { label: 'Strategy 6.1 as written', sub: `${DEF} ${JOBS_S} ${MARKET}`, micro: '30 minutes with a founder. No slides.', link: 'See a sample evening report (PDF)' },
  R: { label: 'Recommended: market line kept, microcopy moved to the chooser', sub: `${DEF} ${JOBS_R} ${MARKET}`, micro: '', link: 'See a sample evening report' },
  T: { label: 'Tight: market line moved to the Who band on phones', sub: `${DEF} ${JOBS_R}`, micro: '', link: 'See a sample evening report' },
};
const pdf = `
<div class="pdf" role="img" aria-label="Sample evening report for Tower B, New Cairo, Wednesday 3 Dec: 26 people on site, tower crane stopped by wind from 11:00 to 14:00, sent by Eng. Hany at 17:42." data-nosnippet>
  <div class="ph"><span class="co">Sample company</span><span class="kind">Daily site report</span></div>
  <div class="site" data-k="site">Tower B, New Cairo</div>
  <div class="meta"><span data-k="date">Wednesday 3 Dec 2026</span><span data-k="people">26 on site</span></div>
  <div class="meta"><span data-k="sent">Sent by Eng. Hany, 17:42</span><span>11 photos</span></div>
  <div class="strip"><div><b>26</b><span>people</span></div><div><b>2</b><span>machines</span></div><div><b>1</b><span>issue open</span></div></div>
  <div class="row"><span class="k">Weather</span><span>Clear; strong wind from 11:00.</span></div>
  <div class="row"><span class="k">Manpower</span><span>Steel fixers 8, carpenters 6, masons 7, labourers 5</span></div>
  <div class="row"><span class="k">Equipment</span><span>Tower crane, concrete pump</span></div>
  <div class="row"><span class="k">Work done</span><span>Blockwork level 7; slab formwork level 8; rebar level 8</span></div>
  <div class="row iss"><span class="k">Issue</span><span>Wind stopped the tower crane, 11:00 to 14:00. Open.</span></div>
  <div class="photos"><i></i><i></i><i></i><i></i></div>
  <div class="row"><span class="k">Tomorrow</span><span>Pour slab level 8 at 07:00, pump booked.</span></div>
  <div class="foot"><span>KLR-TB-0312</span><span>Page 1 of 2</span></div>
</div>`;
const wall = `<div class="wall" aria-hidden="true">${Array.from({length:14},(_,i)=>`<i class="${i===13?'sky':''}"></i>`).join('')}</div>`;
const css = `
@font-face{font-family:Plex;src:url(${F}ibm-plex-sans-var-latin.woff2) format('woff2');font-weight:100 700}
@font-face{font-family:PlexMono;src:url(${F}ibm-plex-mono-400.woff2) format('woff2')}
*{box-sizing:border-box;margin:0}
body{font:400 16px/1.55 Plex,sans-serif;color:#1D2B45;background:#fff}
header{position:sticky;top:0;height:56px;border-bottom:1px solid #E7E7E4;background:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 16px;z-index:3}
header img{height:20px}
.btn{display:inline-flex;align-items:center;height:48px;padding:0 20px;background:#1D2B45;color:#fff;border-radius:12px;font-weight:600;text-decoration:none}
header .btn{height:40px;padding:0 12px;font-size:14px}
.hero{padding:24px 16px 0;display:grid;gap:0}
h1{font-weight:600;font-size:40px;line-height:1.05;letter-spacing:-.02em;text-wrap:balance}
.sub{font-size:17px;line-height:1.45;margin-top:12px;max-width:60ch}
.cta{margin-top:20px}
.micro{font-size:14px;margin-top:8px;color:#4A5568}
.link{display:inline-block;margin-top:4px;line-height:44px;color:#1D2B45;font-weight:500}
.stage{margin-top:16px;position:relative;background:#D9D6D0 linear-gradient(0deg,rgba(0,0,0,.04),rgba(0,0,0,0));padding:20px 16px 0;border-radius:2px;overflow:hidden}
.stage:before{content:"wall photo, toned";position:absolute;right:8px;top:6px;font:11px PlexMono,monospace;color:#6b6b66}
.pdf{position:relative;background:#fff;border-radius:2px;box-shadow:0 1px 2px rgba(0,0,0,.12),0 8px 24px rgba(0,0,0,.08);padding:16px;aspect-ratio:1/1.414;width:100%;max-width:520px;margin:0 auto;font-size:13px;line-height:1.4}
.ph{display:flex;justify-content:space-between;font:13px PlexMono,monospace;color:#4A5568;padding-bottom:8px;border-bottom:1px solid #E7E7E4}
.site{font-weight:600;font-size:20px;line-height:1.2;margin-top:10px}
.meta{display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 12px;font:13px PlexMono,monospace;margin-top:4px}
.strip{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px;padding:8px 0;border-top:1px solid #E7E7E4;border-bottom:1px solid #E7E7E4}
.strip b{display:block;font-size:20px;line-height:1.1}.strip span{font-size:13px;color:#4A5568}
.row{display:grid;grid-template-columns:84px 1fr;gap:8px;padding:6px 0;border-bottom:1px solid #F0F0EE}
.k{font:13px PlexMono,monospace;color:#4A5568}
.iss span:last-child{color:#B5452B}
.photos{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0}.photos i{aspect-ratio:3/2;background:#CFCCC5}
.foot{display:flex;justify-content:space-between;font:12px PlexMono,monospace;color:#6b6b66;position:absolute;bottom:12px;left:16px;right:16px}
.wall{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;margin:0 -16px;padding:3px 0 0;background:#BDB9B1}
.wall i{height:24px;background:#E9E6E0}.wall i:nth-child(n+8){transform:translateX(50%)}.wall i.sky{background:#7AB3E0}
.note{font:13px PlexMono,monospace;color:#4A5568;padding:8px 16px}
.next{padding:48px 16px;border-top:1px solid #E7E7E4}.next h2{font-size:28px;line-height:1.15}
@media (min-width:1024px){
 header{height:64px;padding:0 40px}
 .hero{grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:56px;padding:48px 40px 0;max-width:1280px;margin:0 auto;align-items:start}
 .copy{padding-top:24px}
 h1{font-size:64px}.sub{font-size:20px;margin-top:20px}.cta{margin-top:28px}
 .stage{margin-top:0;padding:28px 40px 0}.pdf{font-size:14px}.site{font-size:24px}
 .wall{margin:0 -40px}
}`;
for (const [k,v] of Object.entries(variants)) {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hero ${k}</title><style>${css}</style></head><body>
<header><img src="${WM}" alt="Klarable"><a class="btn" href="#">Book a demo</a></header>
<section id="top" class="hero" aria-labelledby="h1">
 <div class="copy">
  <h1 id="h1">${H1}</h1>
  <p class="sub">${v.sub}</p>
  <p class="cta"><a class="btn" data-k="btn" href="#">Book a 30-minute demo</a></p>
  ${v.micro?`<p class="micro">${v.micro}</p>`:''}
  <a class="link" href="#">${v.link}</a>
 </div>
 <figure class="fig"><div class="stage">${pdf}${wall}</div><figcaption class="note">Sample company and invented data.</figcaption></figure>
</section>
<section class="next"><h2>Made for contractors who run more than one site.</h2></section>
</body></html>`;
  fs.writeFileSync(`hero-${k}.html`, html);
}
console.log('ok');
