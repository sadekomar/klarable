#!/usr/bin/env python3
"""Builds the three visual-system specimens for the Klarable landing page.

Output: docs/landing/design/systems/system-{a,b,c}.html (static, fonts local in ./fonts).
"""
import pathlib, re

OUT = pathlib.Path("/root/repos/klarable/docs/landing/design/systems")
WORDMARK = (OUT / "klarable-wordmark.svg").read_text()
WORDMARK = re.sub(r"<title>.*?</title>|<!--.*?-->", "", WORDMARK, flags=re.S)
WORDMARK = WORDMARK.replace('role="img" aria-label="Klarable"', 'class="wm" role="img" aria-label="Klarable"')


# ---------------------------------------------------------------- the wall
def wall(cols, courses, unit_w, top_units=None, palette=("#E7E7E4", "#E1E1DD", "#EAEAE7"),
         sky="#7AB3E0", radius_k=0.06, cls="wall"):
    """Running bond, 1.90:1 units, 0.10 h joints, continuous beds, half-bats at the ends.
    The top course holds `top_units` units, laid from the left; its last unit is Sky (today)."""
    h = unit_w / 1.9
    j = 0.10 * h
    W = cols * unit_w + (cols - 1) * j
    H = courses * h + (courses - 1) * j
    r = radius_k * h
    rects = []
    n = 0
    for c in range(courses):          # c = 0 is the bottom course
        y = H - (c + 1) * h - c * j
        top = c == courses - 1
        offset = c % 2 == 1
        units = []
        if offset:
            x = 0.0
            half = (unit_w - j) / 2
            units.append((x, half))
            x += half + j
            while x + unit_w <= W + 0.01:
                units.append((x, unit_w)); x += unit_w + j
            if W - x > 1:
                units.append((x, W - x))
        else:
            x = 0.0
            while x + unit_w <= W + 0.01:
                units.append((x, unit_w)); x += unit_w + j
        if top and top_units is not None:
            units = units[:top_units]
        for i, (x, w) in enumerate(units):
            fill = palette[(n * 7 + c * 3) % len(palette)]
            n += 1
            today = top and i == len(units) - 1
            extra = ' class="today"' if today else ""
            rects.append(
                f'<rect{extra} x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{r:.1f}" '
                f'fill="{sky if today else fill}"/>'
            )
    return (f'<svg class="{cls}" viewBox="0 0 {W:.1f} {H:.1f}" preserveAspectRatio="xMidYMax meet" '
            f'aria-hidden="true">{"".join(rects)}</svg>')


# ---------------------------------------------------------------- shared content (sample-day.ts values)
ROWS = [
    ("Weather", "Clear; strong wind from 11:00"),
    ("Manpower", "26 on site"),
    ("Equipment", "Tower crane, concrete pump"),
    ("Work done", "Blockwork level 7; slab formwork level 8"),
    ("Delays", "Wind stopped the tower crane, 11:00 to 14:00"),
    ("Photos", "11"),
    ("Tomorrow", "Pour slab level 8 at 07:00, pump booked"),
]

def receipt(marks=False):
    rows = []
    for i, (k, v) in enumerate(ROWS):
        m = ""
        if marks and k in ("Manpower", "Delays"):
            m = f'<span class="mark" aria-hidden="true">{ {"Manpower": 1, "Delays": 2}[k] }</span>'
        rows.append(f'<div class="r-row"><dt>{k}</dt><dd>{v}{m}</dd></div>')
    sent_mark = '<span class="mark" aria-hidden="true">3</span>' if marks else ""
    return f"""
<figure class="receipt" role="img" aria-label="A one-page PDF daily site report for Tower B, New Cairo, sent by Eng. Hany at 17:42 (sample data)" data-nosnippet>
  <header class="r-head">
    <div>
      <p class="r-title">Daily site report</p>
      <p class="r-site">Tower B, New Cairo</p>
    </div>
    <p class="r-date">Wed 3 Dec</p>
  </header>
  <dl class="r-rows">{''.join(rows)}</dl>
  <footer class="r-foot">
    <p class="r-sent"><span class="r-dot" aria-hidden="true"></span>Sent by Eng. Hany<span class="r-time">17:42</span>{sent_mark}</p>
    <p class="r-co">Sample company</p>
  </footer>
</figure>"""


NAV = f"""
<header class="nav">
  <div class="wrap nav-in">
    <a class="nav-logo" href="#" aria-label="Klarable home">{WORDMARK}</a>
    <nav class="nav-links" aria-label="Main">
      <a href="#">How it works</a><a href="#">Pricing</a><a href="#">Questions</a>
    </nav>
    <a class="btn btn-sm" href="#">Book a demo</a>
  </div>
</header>"""

HERO_TEXT = """
<h1 class="h1">Your site engineers send the daily report. You read it by evening.</h1>
<p class="lead">Klarable Field is a daily site report app for construction and contracting companies. Your site engineers fill it in on their phones: manpower, equipment, work done, delays and photos. You get one PDF per site, with the engineer's name and send time on it.</p>
<div class="actions">
  <a class="btn" href="#">Book a 30-minute demo</a>
  <a class="btn btn-quiet" href="#">See a sample report</a>
</div>
<p class="status">Available in Egypt now</p>"""

BENTO = """
<section class="sec">
  <div class="wrap">
    <h2 class="h2">What goes into a daily site report.</h2>
    <p class="body measure">A daily site report records one site's day: the weather, who worked, with what, what got done, any delays, and tomorrow's plan. Some teams call it a daily progress report, a site diary or a daily construction report.</p>
    <div class="bento">
      <article class="box box-wide">
        <h3 class="h3">Manpower</h3>
        <p class="body-2">Who was on site, by trade.</p>
        <dl class="ledger">
          <div><dt>Steel fixers</dt><dd>8</dd></div>
          <div><dt>Carpenters</dt><dd>6</dd></div>
          <div><dt>Masons</dt><dd>7</dd></div>
          <div><dt>Labourers</dt><dd>5</dd></div>
          <div class="sum"><dt>On site</dt><dd>26</dd></div>
        </dl>
      </article>
      <article class="box">
        <h3 class="h3">Delays</h3>
        <p class="body-2">What stopped work, and from when to when.</p>
        <p class="datum"><span>11:00</span><span class="bar"><i></i></span><span>14:00</span></p>
        <p class="caption">Wind stopped the tower crane</p>
      </article>
      <article class="box">
        <h3 class="h3">Tomorrow</h3>
        <p class="body-2">The plan the next shift starts from.</p>
        <p class="datum datum-big">07:00</p>
        <p class="caption">Pour slab level 8, pump booked</p>
      </article>
    </div>
    <p class="method">Sample company and invented data. Times are illustrative.</p>
  </div>
</section>"""


def swatches(rows):
    out = []
    for hexv, name, role, state in rows:
        border = ' style="box-shadow: inset 0 0 0 1px #E2E5EA"' if hexv.upper() in ("#FFFFFF",) else ""
        out.append(
            f'<li><span class="sw" style="background:{hexv}"{border}></span>'
            f'<span class="sw-t"><b>{name}</b><span>{hexv} · {role}</span><em>{state}</em></span></li>')
    return "<ul class=\"swatches\">" + "".join(out) + "</ul>"


def tokens_section(t):
    type_rows = "".join(
        f'<li><span class="ts-k">{k}</span><span class="ts-v">{v}</span></li>' for k, v in t["type"])
    space = "".join(f'<li><i style="width:{s}px"></i><span>{s}</span></li>' for s in t["space"])
    radii = "".join(
        f'<li><i style="border-radius:{v}px"></i><span>{k} {v}</span></li>' for k, v in t["radius"])
    motion = "".join(f'<li><span class="ts-k">{k}</span><span class="ts-v">{v}</span></li>' for k, v in t["motion"])
    layout = "".join(f'<li><span class="ts-k">{k}</span><span class="ts-v">{v}</span></li>' for k, v in t["layout"])
    return f"""
<section class="sec sec-tokens">
  <div class="wrap">
    <h2 class="h2">The tokens.</h2>
    <p class="body measure">{t['intro']}</p>
    <div class="tok-grid">
      <div class="tok"><h3 class="h3">Colour on white</h3>{swatches(t['colour'])}</div>
      <div class="tok"><h3 class="h3">Type</h3><ul class="tlist">{type_rows}</ul></div>
      <div class="tok"><h3 class="h3">Spacing</h3><ul class="space">{space}</ul></div>
      <div class="tok"><h3 class="h3">Radius</h3><ul class="radii">{radii}</ul></div>
      <div class="tok"><h3 class="h3">Layout</h3><ul class="tlist">{layout}</ul></div>
      <div class="tok"><h3 class="h3">Motion</h3><ul class="tlist">{motion}</ul></div>
    </div>
  </div>
</section>"""


BASE_CSS = """
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;text-rendering:optimizeLegibility;-webkit-font-smoothing:antialiased}
body{margin:0;background:var(--ground);color:var(--text);font-family:var(--font-text);font-size:var(--body);line-height:var(--body-lh);font-feature-settings:"ss01" 0}
h1,h2,h3,p,dl,dd,figure{margin:0}
a{color:inherit;text-decoration:none}
ul,ol{list-style:none;margin:0;padding:0}
.box{min-width:0}
.wrap{max-width:var(--max);margin:0 auto;padding:0 var(--gutter)}
.wm{height:var(--wm-h);width:auto;display:block;color:var(--text)}
/* nav */
.nav{position:sticky;top:0;z-index:5;background:var(--ground);border-bottom:1px solid var(--line)}
.nav-in{display:flex;align-items:center;gap:32px;height:64px}
.nav-links{display:flex;gap:28px;margin-left:auto;font-size:15px;color:var(--text-2)}
.nav-links a{transition:color var(--t-hover) var(--ease-set)}
@media (hover:hover) and (pointer:fine){.nav-links a:hover{color:var(--text)}}
/* buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;border-radius:var(--r-button);
  background:var(--action);color:#fff;font:500 16px/1 var(--font-text);letter-spacing:0;white-space:nowrap;
  transition:background-color var(--t-hover) var(--ease-set),transform var(--t-quick) var(--ease-set)}
.btn:active{transform:scale(.97);transition:transform var(--t-press) var(--ease-press)}
@media (hover:hover) and (pointer:fine){.btn:hover{background:var(--action-hover)}.btn-quiet:hover{background:var(--quiet-hover)}}
.btn-quiet{background:var(--quiet);color:var(--text)}
.btn-sm{min-height:40px;padding:0 16px;font-size:15px}
:focus-visible{outline:2px solid #2D6AA3;outline-offset:2px}
/* type */
.h1{font-family:var(--font-display);font-weight:var(--h1-w);font-size:var(--h1);line-height:var(--h1-lh);letter-spacing:var(--h1-ls);max-width:var(--h1-max);text-wrap:balance;font-stretch:var(--h1-stretch,normal)}
.h2{font-family:var(--font-display);font-weight:var(--h2-w);font-size:var(--h2);line-height:var(--h2-lh);letter-spacing:var(--h2-ls);text-wrap:balance;max-width:22ch}
.h3{font-family:var(--font-text);font-weight:600;font-size:17px;line-height:1.4}
.lead{font-size:var(--lead);line-height:var(--lead-lh);color:var(--text-2);max-width:var(--lead-max);text-wrap:pretty}
.body{color:var(--text-2);text-wrap:pretty}
.body-2{color:var(--text-2);font-size:15px;line-height:1.5;margin-top:4px}
.measure{max-width:62ch}
.caption,.method,.status{font-family:var(--font-mono);font-size:13px;line-height:1.4;color:var(--text-2)}
.actions{display:flex;flex-wrap:wrap;gap:12px}
/* sections */
.sec{padding:var(--sec) 0}
.sec .h2+.body{margin-top:16px}
/* receipt */
.receipt{background:#fff;color:var(--text);width:100%;max-width:var(--receipt-w);font-size:13px;line-height:1.4}
.r-head{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}
.r-title{font-weight:600;font-size:15px}
.r-site{color:var(--text-2);font-size:13px;margin-top:2px}
.r-date{font-family:var(--font-mono);font-size:13px;color:var(--text-2);white-space:nowrap}
.r-rows{margin-top:12px}
.r-row{display:grid;grid-template-columns:84px 1fr;gap:12px;padding:8px 0}
.r-row dt{color:var(--text-2)}
.r-row dd{font-weight:500;position:relative}
.r-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:12px;padding-top:12px}
.r-sent{display:flex;align-items:center;gap:8px;font-weight:500;position:relative}
.r-time{font-family:var(--font-mono);font-weight:400;color:var(--text-2)}
.r-dot{width:8px;height:8px;border-radius:50%;background:#7AB3E0}
.r-co{font-family:var(--font-mono);color:var(--text-3);font-size:12px}
.mark{display:none}
/* bento */
.bento{display:grid;grid-template-columns:repeat(12,1fr);gap:var(--bento-gap);margin-top:48px}
.box{grid-column:span 6;padding:var(--box-pad);border-radius:var(--r-container);background:var(--container);display:flex;flex-direction:column}
.box-wide{grid-column:span 12}
.ledger{display:grid;grid-template-columns:repeat(5,1fr);gap:var(--bento-gap);margin-top:24px}
.ledger>div{background:var(--tile);border-radius:var(--r-tile);padding:14px 16px;display:flex;flex-direction:column;gap:2px}
.ledger dt{font-size:13px;color:var(--text-2)}
.ledger dd{font-family:var(--font-mono);font-size:24px;font-weight:500;font-variant-numeric:tabular-nums}
.ledger .sum{background:var(--action);color:#fff}
.ledger .sum dt{color:#C1C8D3}
.datum{display:flex;align-items:center;gap:12px;margin-top:auto;padding-top:32px;font-family:var(--font-mono);font-size:13px;color:var(--text-2)}
.datum .bar{flex:1;height:10px;border-radius:var(--r-tile);background:var(--tile);position:relative;overflow:hidden}
.datum .bar i{position:absolute;inset:0 30% 0 25%;background:#E6775A;border-radius:inherit}
.datum-big{font-size:40px;line-height:1;color:var(--text);font-weight:500;letter-spacing:-0.02em}
.box .caption{margin-top:12px}
.method{margin-top:24px}
/* tokens */
.sec-tokens{border-top:1px solid var(--line)}
.tok-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:40px 48px;margin-top:48px}
.tok .h3{margin-bottom:16px}
.swatches{display:flex;flex-direction:column;gap:10px}
.swatches li{display:flex;gap:12px;align-items:center}
.sw{width:40px;height:40px;border-radius:var(--r-tile);flex:none}
.sw-t{display:flex;flex-direction:column;font-size:13px;line-height:1.35;color:var(--text-2)}
.sw-t b{color:var(--text);font-weight:600;font-size:14px}
.sw-t em{font-style:normal;color:var(--text-3)}
.tlist li{display:grid;grid-template-columns:96px 1fr;gap:12px;padding:7px 0;font-size:14px;line-height:1.45}
.ts-k{color:var(--text)}
.ts-v{color:var(--text-2)}
.space li{display:flex;align-items:center;gap:12px;font-family:var(--font-mono);font-size:12px;color:var(--text-2);height:20px}
.space i{display:block;height:8px;background:var(--text);border-radius:1px}
.radii{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.radii li{display:flex;flex-direction:column;gap:6px;font-family:var(--font-mono);font-size:12px;color:var(--text-2)}
.radii i{display:block;aspect-ratio:1;background:var(--container);border:1px solid var(--line)}
/* wall */
.wall{display:block;width:100%;height:auto}
@keyframes k-laid-drop{0%{opacity:0;translate:0 -24px}25%{opacity:1}}
@keyframes k-laid-level{from{rotate:-7deg}}
@keyframes k-lay-in{from{opacity:0;transform:translateY(8px)}}
.wall .today{transform-box:fill-box;transform-origin:50% 100%;animation:k-laid-drop 420ms var(--ease-lay) 300ms both,k-laid-level 344ms var(--ease-draw) 300ms both}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
/* phone */
@media (max-width:760px){
  .nav-links{display:none}
  .nav-in{height:56px;justify-content:space-between}
  .bento{grid-template-columns:minmax(0,1fr);margin-top:32px}
  .box,.box-wide{grid-column:auto}
  .ledger{grid-template-columns:repeat(2,1fr)}
  .ledger .sum{grid-column:span 2}
  .tok-grid{grid-template-columns:1fr;gap:40px}
  .r-row{grid-template-columns:76px 1fr}
  .r-co{display:none}
  .r-sent{white-space:nowrap}
}
"""


def page(sys):
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{sys['title']}</title>
<meta name="description" content="{sys['desc']}">
<link rel="stylesheet" href="fonts/fonts.css">
<style>
:root{{{sys['vars']}}}
{BASE_CSS}
{sys['css']}
</style>
</head>
<body class="{sys['cls']}">
{NAV}
<main>
{sys['hero']}
{BENTO}
{tokens_section(sys['tokens'])}
</main>
<footer class="foot"><div class="wrap"><p class="caption">{sys['footnote']}</p></div></footer>
</body>
</html>
"""


LOCKED = "Locked: brand/FINAL.md"
OPEN = "Open: this system's choice"
COMMON_COLOUR = [
    ("#FFFFFF", "Ground", "page", "Locked: Omar, 2 Dec (white, no cream)"),
    ("#1D2B45", "Ink", "text, buttons", LOCKED),
    ("#556176", "Ink 600", "second line", LOCKED),
    ("#7AB3E0", "Sky", "today's block only", LOCKED),
    ("#2D6AA3", "Deep", "links, focus", LOCKED),
    ("#F3B23E", "Sun", "rare accent", LOCKED),
    ("#E6775A", "Coral", "a missed day, delays", LOCKED),
]

# ================================================================ System A: Plain record
A = dict(
    title="System A: Plain record",
    desc="Klarable visual system A: IBM Plex Sans throughout, cool grey containers, the receipt on a short wall.",
    cls="sys-a",
    vars="""
--ground:#FFFFFF;--text:#1D2B45;--text-2:#556176;--text-3:#7C8799;--line:#E7E9EE;
--container:#F5F7FA;--tile:#FFFFFF;--action:#1D2B45;--action-hover:#2F3D57;--quiet:#EEF1F5;--quiet-hover:#E4E9F0;
--font-display:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;--font-text:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;--font-mono:'IBM Plex Mono',ui-monospace,monospace;
--h1:clamp(2.5rem,1.6rem + 3.9vw,4.5rem);--h1-w:600;--h1-lh:1.02;--h1-ls:-0.032em;--h1-max:15ch;
--h2:clamp(1.75rem,1.4rem + 1.5vw,2.75rem);--h2-w:600;--h2-lh:1.08;--h2-ls:-0.025em;
--lead:clamp(1.0625rem,1rem + .3vw,1.25rem);--lead-lh:1.5;--lead-max:38rem;
--body:17px;--body-lh:1.55;
--max:1200px;--gutter:clamp(16px,3vw,32px);--sec:clamp(80px,9vw,128px);
--r-button:12px;--r-container:24px;--r-tile:12px;--r-paper:2px;
--bento-gap:12px;--box-pad:clamp(20px,2.4vw,32px);--receipt-w:380px;--wm-h:22px;
--t-press:100ms;--t-quick:160ms;--t-hover:200ms;
--ease-set:cubic-bezier(.22,1,.36,1);--ease-lay:cubic-bezier(.5,0,.1,1);--ease-draw:cubic-bezier(.45,0,.2,1);--ease-press:cubic-bezier(.3,0,.5,1);
""",
    css="""
.hero{padding:clamp(48px,7vw,96px) 0 0}
.hero .lead{margin-top:24px}
.hero .actions{margin-top:32px}
.hero .status{margin-top:16px}
.stage{margin-top:clamp(48px,6vw,72px);background:var(--container);border-radius:var(--r-container);padding:clamp(24px,5vw,64px) clamp(16px,5vw,64px) 0;display:flex;flex-direction:column;align-items:center;overflow:hidden}
.stage .receipt{border-radius:var(--r-paper);padding:24px 24px 20px;box-shadow:0 1px 2px rgb(29 43 69/.06),0 24px 48px -24px rgb(29 43 69/.28);position:relative;z-index:1;animation:k-lay-in 420ms var(--ease-set) both}
.stage .r-head{padding-bottom:12px;border-bottom:1.5px solid var(--text)}
.stage .r-row{border-bottom:1px solid #EDF0F4}
.stage .r-foot{border-top:0}
.stage .wall{width:calc(100% + 2 * clamp(16px,5vw,64px));max-width:none;margin:-6px calc(-1 * clamp(16px,5vw,64px)) 0}
.stage-cap{align-self:flex-start;margin:20px 0 20px}
.foot{padding:32px 0 48px;border-top:1px solid var(--line)}
""",
    hero=f"""
<section class="hero">
  <div class="wrap">
    {HERO_TEXT}
    <div class="stage">
      {receipt()}
      {wall(13, 3, 80, top_units=8, palette=("#E4E9F0", "#DCE2EA", "#E9EDF2"))}
      <p class="caption stage-cap">Sample company and invented data.</p>
    </div>
  </div>
</section>""",
    tokens=dict(
        intro="Plex Sans does every job, so the page reads as one voice. Hierarchy comes from an ink first line, a grey second line and space. Grey containers hold product only; the paper inside them is the one white object with a shadow.",
        colour=COMMON_COLOUR + [
            ("#F5F7FA", "Container", "the one grey container", OPEN),
            ("#E7E9EE", "Line", "nav edge, receipt rules", OPEN),
            ("#E4E9F0", "Wall", "laid units (cool concrete)", OPEN),
        ],
        type=[
            ("Display", "Plex Sans 600, 72 / 40 px, 1.02, -0.032em (locked face, open size)"),
            ("H2", "Plex Sans 600, 44 / 28 px, 1.08, -0.025em"),
            ("Lead", "Plex Sans 400, 20 / 17 px, 1.5, ink 600"),
            ("Body", "Plex Sans 400, 17 / 16 px, 1.55"),
            ("H3", "Plex Sans 600, 17 px, 1.4"),
            ("Data", "Plex Mono 400 and 500, 13 px floor (locked)"),
        ],
        space=[4, 8, 12, 16, 24, 32, 48, 72, 96, 128],
        radius=[("paper", 2), ("tile", 12), ("button", 12), ("container", 24), ("phone", 40), ("dot", 999)],
        layout=[
            ("Grid", "12 columns, 1200 px, 12 px bento gap"),
            ("Gutter", "16 px phone, 32 px desktop; box padding equals the gutter"),
            ("Measure", "62ch body, 38rem lead, 15ch display"),
            ("Sections", "80 / 128 px"),
            ("Container", "Flat #F5F7FA, no border, no shadow; only paper casts a shadow"),
        ],
        motion=[
            ("Press", "scale 0.97, 100 ms, ease-press"),
            ("Hover", "tint only, 200 ms, fine pointers"),
            ("Enter", "8 px lay-in, 420 ms, ease-set, once"),
            ("Today", "Sky unit lowered with a 7 degree tilt, 420 ms"),
            ("Scale", "100 / 160 / 200 / 420 ms (brand tokens)"),
        ],
    ),
    footnote="System A specimen. IBM Plex Sans and Plex Mono (SIL OFL). Sample company and invented data.",
)

# ================================================================ System B: Drawing sheet
B = dict(
    title="System B: Drawing sheet",
    desc="Klarable visual system B: IBM Plex Serif headlines, hairline sheets, an annotated receipt with drawing leaders.",
    cls="sys-b",
    vars="""
--ground:#FFFFFF;--text:#1D2B45;--text-2:#556176;--text-3:#7C8799;--line:#E2E5EA;
--container:#FFFFFF;--tile:#F4F6F8;--action:#1D2B45;--action-hover:#2F3D57;--quiet:#FFFFFF;--quiet-hover:#F4F6F8;
--font-display:'IBM Plex Serif',Georgia,serif;--font-text:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;--font-mono:'IBM Plex Mono',ui-monospace,monospace;
--h1:clamp(2.5rem,1.7rem + 3.5vw,4.25rem);--h1-w:500;--h1-lh:1.04;--h1-ls:-0.02em;--h1-max:16ch;
--h2:clamp(1.75rem,1.45rem + 1.3vw,2.625rem);--h2-w:500;--h2-lh:1.1;--h2-ls:-0.015em;
--lead:clamp(1.0625rem,1rem + .3vw,1.25rem);--lead-lh:1.5;--lead-max:36rem;
--body:17px;--body-lh:1.6;
--max:1200px;--gutter:clamp(16px,3vw,32px);--sec:clamp(80px,9vw,120px);
--r-button:6px;--r-container:8px;--r-tile:4px;--r-paper:1px;
--bento-gap:0px;--box-pad:clamp(20px,2.4vw,32px);--receipt-w:360px;--wm-h:21px;
--t-press:100ms;--t-quick:160ms;--t-hover:200ms;
--ease-set:cubic-bezier(.22,1,.36,1);--ease-lay:cubic-bezier(.5,0,.1,1);--ease-draw:cubic-bezier(.45,0,.2,1);--ease-press:cubic-bezier(.3,0,.5,1);
""",
    css="""
.btn-quiet{box-shadow:inset 0 0 0 1px var(--line)}
.hero{padding:clamp(48px,7vw,96px) 0 0}
.hero-grid{display:grid;grid-template-columns:repeat(12,1fr);gap:0 32px;align-items:start}
.hero-copy{grid-column:1 / span 6;padding-top:8px}
.hero .lead{margin-top:24px}
.hero .actions{margin-top:32px}
.hero .status{margin-top:16px}
.sheet{grid-column:7 / span 6;position:relative;border:1px solid var(--line);border-radius:var(--r-container);
  background-color:#fff;background-image:linear-gradient(rgb(29 43 69/.045) 1px,transparent 1px),linear-gradient(90deg,rgb(29 43 69/.045) 1px,transparent 1px);
  background-size:16px 16px;background-position:-1px -1px;padding:40px 40px 0;overflow:hidden}
.sheet .receipt{max-width:336px;position:relative;z-index:1;margin-left:0;border:1px solid var(--text);border-radius:var(--r-paper);padding:20px 20px 16px;animation:k-lay-in 420ms var(--ease-set) both}
.sheet .r-head{padding-bottom:10px;border-bottom:1px solid var(--text)}
.sheet .r-row{border-bottom:1px dashed #D5DAE1}
.sheet .r-sent{white-space:nowrap}
.sheet .r-co{display:none}
.sheet .wall{margin:-1px -40px 0;width:calc(100% + 80px)}
.mark{display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;border:1px solid var(--text);font:500 11px/1 var(--font-mono);margin-left:8px;vertical-align:1px;background:#fff}
.notes{position:absolute;z-index:2;right:16px;top:0;width:150px;height:100%}
.notes li{position:absolute!important;left:0;right:0}
.notes li{font-family:var(--font-mono);font-size:12px;line-height:1.4;color:var(--text);position:relative;padding-left:26px}
.notes li::before{content:attr(data-n);position:absolute;left:0;top:-1px;width:18px;height:18px;border-radius:50%;border:1px solid var(--text);display:grid;place-items:center;font-size:11px;background:#fff}
.notes li span{display:block;color:var(--text-2)}
.notes li::after{content:"";position:absolute;right:calc(100% + 6px);top:6px;height:5px;width:var(--len,0px);transform-origin:0 50%;
  background:radial-gradient(circle at 2.5px 50%,var(--text) 2px,transparent 2.5px),linear-gradient(var(--text),var(--text)) no-repeat 0 50% / 100% 1px}
.notes.drawn li::after{animation:draw 600ms var(--ease-draw) 200ms backwards}
@keyframes draw{from{transform:scaleX(0)}}
.titleblock{display:flex;justify-content:space-between;gap:16px;border-top:1px solid var(--text);margin:0 -40px;padding:10px 16px;background:#fff;font-family:var(--font-mono);font-size:12px;color:var(--text-2);position:relative;z-index:3}
.box{background:#fff;border:1px solid var(--line);border-radius:0;margin:-1px 0 0 -1px}
.bento{border-radius:var(--r-container);overflow:hidden;padding:1px 0 0 1px}
.ledger{gap:0;border:1px solid var(--line);border-radius:var(--r-tile)}
.ledger>div{border-radius:0;background:#fff;border-right:1px solid var(--line)}
.ledger>div:last-child{border-right:0}
.ledger .sum{background:var(--tile);color:var(--text)}
.ledger .sum dt{color:var(--text-2)}
.datum .bar{background:repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 8px);border:1px solid var(--line);border-radius:2px}
.datum .bar i{border-radius:0}
.radii i{background:#fff}
.foot{padding:32px 0 48px;border-top:1px solid var(--line)}
@media (min-width:761px) and (max-width:1100px){.hero-copy{grid-column:1 / span 12}.sheet{grid-column:1 / span 12;margin-top:48px}}
@media (max-width:760px){
  .notes li{position:relative!important}
  .hero-grid{display:block}
  .sheet{margin-top:40px;padding:24px 16px 0}
  .sheet .wall{margin:-1px -16px 0;width:calc(100% + 32px)}
  .titleblock{margin:0 -16px;padding:10px 12px}
  .titleblock span:nth-child(2){display:none}
  .notes{position:static;width:auto;gap:12px;margin:20px 0 20px;flex-direction:column}
  .notes li::after{display:none}
  .ledger>div{border-right:0;border-bottom:1px solid var(--line)}
  .ledger .sum{border-bottom:0}
}
""",
    hero=f"""
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">{HERO_TEXT}</div>
    <div class="sheet">
      {receipt(marks=True)}
      <ol class="notes" aria-label="Notes on the sample report">
        <li data-n="1">Manpower<span>26 on site, by trade</span></li>
        <li data-n="2">Delay logged<span>Crane stopped, 11:00 to 14:00</span></li>
        <li data-n="3">Sent by the site engineer<span>Name and time on the PDF</span></li>
      </ol>
      {wall(8, 2, 70, top_units=6, palette=("#E4E7EB", "#DDE1E6", "#E9ECEF"))}
      <p class="titleblock"><span>Tower B, New Cairo</span><span>Daily site report, sample</span><span>Wed 3 Dec</span></p>
    </div>
  </div>
</section>
<script>
// Leaders: each note sits level with its numbered mark; a 1 px drafting line with a dot runs from the mark to the note.
function lead(){{
  const sheet=document.querySelector('.sheet');
  const marks=sheet.querySelectorAll('.receipt .mark'),notes=sheet.querySelectorAll('.notes li');
  const sb=sheet.getBoundingClientRect();
  marks.forEach((m,i)=>{{
    const n=notes[i];
    if(getComputedStyle(n).position!=='absolute'){{n.style.top='';return;}}
    const a=m.getBoundingClientRect();
    n.style.top=(a.top+a.height/2-sb.top-9)+'px';
    n.style.setProperty('--len',(n.getBoundingClientRect().left-6-(a.right+2))+'px');
  }});
}}
document.fonts.ready.then(()=>{{lead();requestAnimationFrame(()=>document.querySelector('.notes').classList.add('drawn'));}});addEventListener('resize',lead);
</script>""",
    tokens=dict(
        intro="A headline in Plex Serif (the same family as the locked Plex Sans, so it is a T7 option, not a new brand face) over a sheet with a faint 16 px drawing grid. Hairlines replace grey fills; notes are drafting leaders in Plex Mono. It speaks the buyer's visual language: drawings.",
        colour=COMMON_COLOUR + [
            ("#E2E5EA", "Hairline", "sheet edges, cells", OPEN),
            ("#F4F6F8", "Tile", "the one grey fill (totals)", OPEN),
            ("#E4E7EB", "Wall", "laid units", OPEN),
        ],
        type=[
            ("Display", "Plex Serif 500, 68 / 40 px, 1.04, -0.02em (T7 option)"),
            ("H2", "Plex Serif 500, 42 / 28 px, 1.1, -0.015em"),
            ("Lead", "Plex Sans 400, 20 / 17 px, 1.5"),
            ("Body", "Plex Sans 400, 17 / 16 px, 1.6"),
            ("Notes", "Plex Mono 400, 12 to 13 px, ink, beside the object"),
            ("Data", "Plex Mono, 13 px floor (locked)"),
        ],
        space=[4, 8, 16, 24, 32, 40, 64, 80, 120],
        radius=[("paper", 1), ("tile", 4), ("button", 6), ("sheet", 8), ("mark", 999), ("none", 0)],
        layout=[
            ("Grid", "12 columns, 1200 px, a visible 16 px grid only inside sheets"),
            ("Gutter", "16 px phone, 32 px desktop"),
            ("Containers", "White sheets with 1 px hairlines; cells share edges (no gaps)"),
            ("Hero", "Copy 6 columns, sheet 6 columns; stacked under 1100 px"),
            ("Sections", "80 / 120 px"),
        ],
        motion=[
            ("Press", "scale 0.97, 100 ms"),
            ("Enter", "receipt lays in 8 px, 420 ms"),
            ("Draw", "leaders draw 600 ms, ease-draw, after the receipt lands"),
            ("Today", "Sky unit lowered, 420 ms"),
            ("Rule", "lines draw, paper settles, nothing bounces"),
        ],
    ),
    footnote="System B specimen. IBM Plex Serif, Plex Sans and Plex Mono (SIL OFL). Sample company and invented data.",
)

# ================================================================ System C: Coursed
C = dict(
    title="System C: Coursed",
    desc="Klarable visual system C: IBM Plex Sans Condensed display, a full-width wall as the stage, block-module spacing.",
    cls="sys-c",
    vars="""
--ground:#FFFFFF;--text:#1D2B45;--text-2:#556176;--text-3:#7C8799;--line:#E7E7E4;
--container:#F4F4F2;--tile:#FFFFFF;--action:#1D2B45;--action-hover:#2F3D57;--quiet:#F4F4F2;--quiet-hover:#E7E7E4;
--font-display:'IBM Plex Sans Condensed','IBM Plex Sans',ui-sans-serif,sans-serif;--font-text:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;--font-mono:'IBM Plex Mono',ui-monospace,monospace;
--h1:clamp(2.875rem,1.6rem + 5.6vw,6rem);--h1-w:600;--h1-lh:.96;--h1-ls:-0.02em;--h1-max:14ch;
--h2:clamp(2rem,1.5rem + 2.2vw,3.5rem);--h2-w:600;--h2-lh:1;--h2-ls:-0.015em;
--lead:clamp(1.0625rem,1rem + .3vw,1.25rem);--lead-lh:1.5;--lead-max:40rem;
--body:17px;--body-lh:1.55;
--max:1280px;--gutter:clamp(16px,3vw,40px);--sec:clamp(76px,10vw,144px);
--r-button:8px;--r-container:16px;--r-tile:6px;--r-paper:3px;
--bento-gap:8px;--box-pad:clamp(20px,2.6vw,36px);--receipt-w:400px;--wm-h:22px;
--t-press:100ms;--t-quick:160ms;--t-hover:200ms;
--ease-set:cubic-bezier(.22,1,.36,1);--ease-lay:cubic-bezier(.5,0,.1,1);--ease-draw:cubic-bezier(.45,0,.2,1);--ease-press:cubic-bezier(.3,0,.5,1);
""",
    css="""
.hero{padding:clamp(48px,7vw,104px) 0 0}
.hero-top{display:grid;grid-template-columns:repeat(12,1fr);gap:0 24px;align-items:end}
.hero .h1{grid-column:1 / span 7}
.hero-side{grid-column:8 / span 5;padding-bottom:6px}
.hero .actions{margin-top:28px}
.hero .status{margin-top:16px}
.yard{position:relative;margin-top:clamp(48px,6vw,80px);display:flex;flex-direction:column;align-items:center}
.yard .receipt{position:relative;z-index:1;margin-bottom:-2px;border-radius:var(--r-paper) var(--r-paper) 0 0;padding:24px 24px 20px;
  box-shadow:0 0 0 1px rgb(29 43 69/.06),0 30px 60px -30px rgb(29 43 69/.35);animation:k-lay-in 420ms var(--ease-set) both}
.yard .r-head{padding-bottom:12px;border-bottom:2px solid var(--text)}
.yard .r-row{border-bottom:1px solid #EFEFED}
.yard .r-title{font-family:var(--font-display);font-size:18px;letter-spacing:-0.005em}
.yard .wall{width:100vw;max-width:none;margin-left:calc(50% - 50vw);height:auto}
.yard .wall-phone{display:none}
.yard-cap{width:100%;margin-top:16px}
.box{background:var(--container)}
.box-wide{display:grid;grid-template-columns:5fr 7fr;gap:0 32px;align-items:start}
.box-wide .ledger{margin-top:0}
.box-wide .h3,.box-wide .body-2{grid-column:1}
.box-wide .ledger{grid-column:2;grid-row:1 / span 2}
.ledger{grid-template-columns:repeat(5,1fr);gap:6px}
.ledger>div{aspect-ratio:1.9;justify-content:space-between}
.h3{font-family:var(--font-display);font-size:22px;line-height:1.15;letter-spacing:-0.005em}
.datum .bar i{background:#E6775A}
.band{background:var(--text);color:#fff;margin-top:var(--sec)}
.band-in{display:flex;flex-direction:column;align-items:center;text-align:center;gap:24px;padding:clamp(64px,8vw,112px) 0}
.band .h2{color:#fff;max-width:18ch}
.band .btn{background:#fff;color:var(--text)}
@media (hover:hover) and (pointer:fine){.band .btn:hover{background:#E9EDF3}}
.foot{padding:32px 0 48px}
@media (max-width:1100px) and (min-width:761px){.hero .h1{grid-column:1 / span 12}.hero-side{grid-column:1 / span 8;margin-top:28px}}
@media (max-width:760px){
  .hero-top{display:block}
  .hero-side{margin-top:20px}
  .yard .wall-desk{display:none}
  .yard .wall-phone{display:block}
  .box-wide{display:flex}
  .box-wide .ledger{margin-top:20px}
  .ledger>div{aspect-ratio:auto}
}
""",
    hero=f"""
<section class="hero">
  <div class="wrap">
    <div class="hero-top">
      <h1 class="h1">Your site engineers send the daily report. You read it by evening.</h1>
      <div class="hero-side">
        <p class="lead">Klarable Field is a daily site report app for construction and contracting companies. Your site engineers fill it in on their phones: manpower, equipment, work done, delays and photos. You get one PDF per site, with the engineer's name and send time on it.</p>
        <div class="actions"><a class="btn" href="#">Book a 30-minute demo</a><a class="btn btn-quiet" href="#">See a sample report</a></div>
        <p class="status">Available in Egypt now</p>
      </div>
    </div>
    <div class="yard">
      {receipt()}
      {wall(20, 3, 96, top_units=12, palette=("#E7E7E4", "#E0E0DC", "#EBEBE8"), cls="wall wall-desk")}
      {wall(6, 3, 64, top_units=4, palette=("#E7E7E4", "#E0E0DC", "#EBEBE8"), cls="wall wall-phone")}
      <p class="caption yard-cap">Sample company and invented data. One block per report; the blue one is today.</p>
    </div>
  </div>
</section>""",
    tokens=dict(
        intro="Plex Sans Condensed (inside the locked Plex family) sets big, sturdy headlines like a site hoarding. The wall is the stage, edge to edge, and spacing follows the block: 8 px courses, tiles at 1.90:1. One ink band carries the close.",
        colour=COMMON_COLOUR + [
            ("#F4F4F2", "Container", "neutral stone grey, not cream", OPEN),
            ("#E7E7E4", "Concrete", "laid units, lines (globals.css)", "Locked: globals.css stone-300"),
            ("#1D2B45", "Band", "the one ink band (close)", OPEN),
        ],
        type=[
            ("Display", "Plex Sans Condensed 600, 96 / 46 px, 0.96, -0.02em (T7 option)"),
            ("H2", "Plex Sans Condensed 600, 56 / 32 px, 1.0"),
            ("H3", "Plex Sans Condensed 600, 22 px"),
            ("Lead", "Plex Sans 400, 20 / 17 px, 1.5"),
            ("Body", "Plex Sans 400, 17 / 16 px, 1.55"),
            ("Data", "Plex Mono, 13 px floor (locked)"),
        ],
        space=[8, 16, 24, 32, 48, 64, 96, 144],
        radius=[("paper", 3), ("tile", 6), ("button", 8), ("container", 16), ("block", 2), ("dot", 999)],
        layout=[
            ("Grid", "12 columns, 1280 px; H1 7 columns, lead 5, bottom-aligned"),
            ("Module", "8 px course; tiles and ledger cells at 1.90:1"),
            ("Stage", "The wall runs edge to edge under the receipt"),
            ("Containers", "Flat stone grey, 8 px gaps like mortar"),
            ("Sections", "76 / 144 px; one ink band"),
        ],
        motion=[
            ("Press", "scale 0.97, 100 ms"),
            ("Enter", "receipt lays in 8 px, 420 ms"),
            ("Today", "Sky unit lowered with a 7 degree tilt, 420 ms, then cures"),
            ("Wall", "course by course only if T6 says yes (the one stagger)"),
            ("Rule", "everything is lowered into place and settles level"),
        ],
    ),
    footnote="System C specimen. IBM Plex Sans Condensed, Plex Sans and Plex Mono (SIL OFL). Sample company and invented data.",
)

BAND = """
<section class="band"><div class="wrap band-in"><h2 class="h2">See it on your own sites.</h2><a class="btn" href="#">Book a 30-minute demo</a></div></section>"""

for key, s in (("a", A), ("b", B), ("c", C)):
    html = page(s)
    if key == "c":
        html = html.replace("</main>", BAND + "\n</main>")
    (OUT / f"system-{key}.html").write_text(html)
    print("wrote", key, len(html))
