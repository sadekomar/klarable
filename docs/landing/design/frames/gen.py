#!/usr/bin/env python3
"""Build the six direction frames (hero and showpiece 1 for A, B, C) as static HTML.
Every date comes from sample_day() below, which follows STRATEGY 5.1: the last completed
Egyptian working day (Saturday to Thursday) before the build date, never a Friday.
Run: python3 gen.py && node shot.js"""
import datetime, pathlib

HERE = pathlib.Path(__file__).parent
ART = "../../../../apps/website/public/art/candidates/"
WM = "../systems/klarable-wordmark.svg"

def sample_day(build=datetime.date(2026, 12, 4)):
    d = build - datetime.timedelta(days=1)
    while d.weekday() == 4:  # Friday
        d -= datetime.timedelta(days=1)
    return d

D = sample_day()
LONG = D.strftime("%A ") + str(D.day) + D.strftime(" %b %Y")   # Thursday 3 Dec 2026
SHORT = D.strftime("%a ") + str(D.day) + D.strftime(" %b")     # Thu 3 Dec

H1 = "Your site engineers send the daily report. You read it by evening."
SUB = ("Klarable Field is a daily site report app for construction and contracting companies. "
       "Your site engineers fill it in on their phones: manpower, equipment, work done, delays and photos. "
       "You get one PDF per site, with the engineer's name and send time on it.")
RISK = "Start with one site. Nobody pays per person."  # 30-day line waits for CONFIRM

CREW_BODY = ("m -0.95,-0.8 c 0,-0.1105 0.0895,-0.2 0.2,-0.2 h 1.5 c 0.1105,0 0.2,0.0895 0.2,0.2 v 0.72 C 0.95,-0.0358 0.9142,0 0.87,0 h -1.74 c -0.0442,0 -0.08,-0.0358 -0.08,-0.08 z")
CREW_EYES = ("m 0.5257,0.242 0.0071,0.2544 c 0.0013,0.0462 0.0398,0.0836 0.086,0.0836 h 0.1824 c 0.0462,0 0.0847,-0.0374 0.086,-0.0836 l 0.0065,-0.2328 c 6e-4,-0.0221 -0.0167,-0.041 -0.0388,-0.0423 l -0.2904,-0.017 c -0.0221,-0.0013 -0.0394,0.0156 -0.0388,0.0377 z m 0.4806,0.0216 0.0065,0.2328 c 0.0013,0.0462 0.0398,0.0836 0.086,0.0836 h 0.1824 c 0.0462,0 0.0847,-0.0374 0.086,-0.0836 L 0.4243,-0.558 c 6e-4,-0.0221 -0.0167,-0.039 -0.0388,-0.0377 l -0.2904,0.017 C 0.073,-0.5774 0.0557,-0.5585 0.0563,-0.5364 Z")

def crew(w, cls="crew"):
    """The canonical block, awake (focused), eyes as see-through holes."""
    h = w / 1.9
    return (f'<svg class="{cls}" width="{w:.0f}" height="{h:.0f}" viewBox="-0.95 -1 1.9 1" aria-hidden="true">'
            f'<path fill="#CDC2B3" fill-rule="evenodd" d="{CREW_BODY} {CREW_EYES}"/>'
            '<circle cx="-0.187" cy="-0.387" r="0.1045" fill="#1D2B45"/><circle cx="0.293" cy="-0.387" r="0.1045" fill="#1D2B45"/>'
            '<circle cx="-0.64" cy="-0.78" r="0.026" fill="#AEA394"/><circle cx="0.7" cy="-0.34" r="0.022" fill="#AEA394"/></svg>')

def wall(width, courses=3, h=20, top_units=None, crew_next=True, sky=True, cls="wall", full=False):
    """Running bond. The last unit laid in the top course is Sky; the awake block waits in the next slot."""
    u = h * 1.9; j = round(h * 0.10, 1)
    out = []
    H = courses * h
    for c in range(courses):
        y = H - (c + 1) * h
        top = c == courses - 1
        x = -(u / 2) if c % 2 else 0
        n = 0
        while x < width:
            if top and top_units is not None and n >= top_units:
                break
            w_ = u
            x0 = max(x, 0); x1 = min(x + w_, width)
            if x1 - x0 > u * 0.45:
                is_sky = sky and top and top_units is not None and n == top_units - 1
                col = "#7AB3E0" if is_sky else ("#D8D2C8" if c % 2 else "#DDD7CD")
                out.append(f'<rect x="{x0 + j/2:.1f}" y="{y + j/2:.1f}" width="{x1 - x0 - j:.1f}" height="{h - j:.1f}" rx="1.5" fill="{col}"/>')
            x += u; n += 1
        if top and top_units is not None:
            topx = x
    svg = f'<svg class="{cls}" width="{width}" height="{H}" viewBox="0 0 {width} {H}" aria-hidden="true">{"".join(out)}</svg>'
    if crew_next and top_units is not None:
        cx = topx + j / 2
        svg = (f'<div class="wallbox" style="width:{width}px;height:{H}px">{svg}'
               f'<div class="awake" style="left:{cx:.0f}px;top:{-h*0.05:.0f}px">{crew(u - j)}</div></div>')
    return svg

def pdf(kind="full", seal=False, lifted=None, wet=None):
    rows = [
        ("Weather", "Clear; strong wind from 11:00."),
        ("Manpower", "<b>26 on site</b><span>Steel fixers 8 · Carpenters 6 · Masons 7 · Labourers 5</span>"),
        ("Equipment", "Tower crane · Concrete pump"),
        ("Work done", "Blockwork, level 7<span>Slab formwork, level 8 · Rebar fixing, level 8</span>"),
        ("Delays", "Tower crane stopped by wind, 11:00 to 14:00<span>13:30 MEP pressure test failed, level 3 riser</span>"),
        ("Photos", '<i class="ph"></i><i class="ph"></i><i class="ph"></i><i class="ph"></i><em>11</em>'),
        ("Tomorrow", "Pour slab, level 8, 07:00. Pump booked."),
    ]
    if kind == "crop":
        rows = [("Manpower", "<b>26 on site</b>"), ("Delays", "Tower crane stopped by wind, 11:00 to 14:00")]
    rr = []
    for k, v in rows:
        c = []
        if lifted == k: c.append("lifted")
        if wet == k: c.append("wet")
        rr.append(f'<div class="pr {" ".join(c)}" data-k="{k}"><dt>{k}</dt><dd>{v}</dd></div>')
    s = ('<div class="seal" aria-hidden="true"><span>Sent</span><b>17:42</b></div>' if seal else "")
    foot = "" if kind == "crop" else f'<div class="pfoot"><span>Sent by Eng. Hany, 17:42</span><span>Page 1 of 3</span></div>'
    head = (f'<div class="phead"><div><div class="pco">Sample company</div><div class="ptitle">Daily site report</div></div><div class="pmeta">{SHORT}</div></div>'
            f'<div class="psite"><b>Tower B, New Cairo</b><span>{LONG}</span><span class="psent">Sent by Eng. Hany, 17:42</span></div>')
    if kind == "crop":
        head = (f'<div class="psite"><div class="cr1"><b>Tower B, New Cairo</b><span>{SHORT}</span></div>'
                f'<span class="psent">Sent by Eng. Hany, 17:42</span></div>')
    return (f'<figure class="pdf {kind}" role="img" aria-label="Sample daily report for Tower B, New Cairo, {LONG}: 26 people on site, tower crane stopped by wind from 11:00 to 14:00, sent by Eng. Hany at 17:42.">'
            f'{head}<dl class="prows">{"".join(rr)}</dl>{foot}{s}</figure>')

def header():
    return (f'<header class="nav"><div class="wrap nav-in"><img class="wm" src="{WM}" alt="Klarable">'
            '<nav class="links"><a>How it works</a><a>Pricing</a><a>Questions</a><a>Sample report</a></nav>'
            '<a class="btn sm">Book a demo</a></div></header>')

def actions(center=False):
    c = " center" if center else ""
    return (f'<div class="actions{c}"><a class="btn">Book a 30-minute demo</a><a class="btn quiet dk">Call +20 [number]</a></div>'
            f'<p class="links2{c}"><a class="tl">See a sample daily report</a><span class="mb"> · <a class="tl">Call +20 [number]</a></span></p>'
            f'<p class="status{c}">Free sample report, no email needed</p>')

BASE_CSS = open(HERE / "frames.css").read()

def page(name, title, body, extra_css=""):
    html = (f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
            f'<title>{title}</title><link rel="stylesheet" href="../systems/fonts/fonts.css"><style>{BASE_CSS}{extra_css}</style></head>'
            f'<body class="{name}">{body}</body></html>')
    (HERE / f"{name}.html").write_text(html)

# ---------- A: The drawing set ----------
def sheet(inner, no, of=4, drawing="", cls=""):
    zones_top = "".join(f"<i>{i}</i>" for i in range(1, 9))
    zones_side = "".join(f"<i>{c}</i>" for c in "ABCD")
    tb = (f'<div class="tblock"><div><span>Project</span>Tower B, New Cairo, sample</div><div><span>Drawing</span>{drawing}</div>'
          f'<div><span>Date</span>{SHORT} 2026</div><div><span>Sheet</span>K-0{no} of 0{of}</div></div>')
    return (f'<div class="sheet {cls}"><div class="zt" aria-hidden="true">{zones_top}</div><div class="zs" aria-hidden="true">{zones_side}</div>'
            f'<div class="sin">{inner}</div>{tb}</div>')

a_hero = f'''{header()}
<section class="hero a-hero"><div class="wrap a-grid">
 <div class="a-text"><h1 class="h1">{H1}</h1><p class="sub">{SUB}</p>{actions()}</div>
 <div class="a-stage">
  {sheet(f"""<div class="a-pdfzone">{pdf()}
     <ol class="leaders" aria-hidden="true">
      <li data-for="Manpower"><b>1</b>Manpower, by trade</li>
      <li data-for="Delays"><b>2</b>Delay, with times</li>
      <li data-for="sent"><b>3</b>Sender and send time</li>
     </ol></div>
     <div class="a-wall">{wall(600, 3, 20, top_units=11)}</div>""", 1, drawing="Daily site report")}
  <p class="method">Sample company and invented data.</p>
 </div>
 <div class="a-mobile-pdf">{pdf("crop")}<p class="method">Sample company and invented data.</p></div>
</div></section>
<p class="risk wrap">{RISK}</p>'''

steps = ["Weather", "Manpower", "Equipment", "Work done", "Delays", "Photos", "Tomorrow"]
slabs = []
contents = {
 "Weather": "Clear; strong wind from 11:00.", "Manpower": "26 on site, by trade", "Equipment": "Tower crane · Concrete pump",
 "Work done": "Blockwork, level 7 · Slab formwork, level 8", "Delays": "Tower crane stopped by wind, 11:00 to 14:00",
 "Photos": "11 photos, taken on site", "Tomorrow": "Pour slab, level 8, 07:00"}
for i, s in enumerate(steps):
    cls = "slab active" if s == "Delays" else ("slab laid" if i < 4 else "slab")
    slabs.append(f'<div class="{cls}" style="--i:{i}"><b>{s}</b><span>{contents[s]}</span></div>')
course = []
for i, s in enumerate(steps):
    if i < 4: course.append('<i class="u"></i>')
    elif i == 4: course.append(f'<i class="u slot now">{crew(46)}</i>')
    else: course.append('<i class="u slot"></i>')
idx = "".join(f'<li class="{"on" if s=="Delays" else ("done" if i<4 else "")}"><span>0{i+1}</span>{s}</li>' for i, s in enumerate(steps))
ticks = "".join(f'<i class="{"on" if i==4 else ""}" style="left:{i/6*100:.2f}%"><span>{s}</span></i>' for i, s in enumerate(steps))
a_sp1 = f'''<section class="sec a-sp1" id="sp1"><div class="wrap">
 <h2 class="h2">What goes into a daily site report.</h2>
 <p class="lead">A daily site report records one site's day: the weather, who worked, with what, what got done, any delays, and tomorrow's plan.</p>
 <p class="instr">Try it: change this sample report, then press Send.</p>
 {sheet(f"""<div class="ex">
   <ol class="index">{idx}</ol>
   <div class="exploded">{''.join(slabs)}<svg class="guides" aria-hidden="true"><line x1="0" y1="0" x2="0" y2="100%"/><line x1="100%" y1="0" x2="100%" y2="100%"/></svg></div>
   <div class="callout"><span class="ck">Step 5 of 7</span><b>Delays, with times.</b><p>What stopped or slowed work, from when to when, and why.</p>
     <div class="ruler"><span>07:00</span><i class="span"></i><span>18:00</span></div><p class="cap">Tower crane, 11:00 to 14:00</p></div>
  </div>
  <div class="scrub" aria-hidden="true"><div class="track">{ticks}<b class="thumb" style="left:66.67%"></b></div></div>
  <div class="ex-foot"><div class="course">{''.join(course)}</div><a class="tl">Put it back</a></div>""", 2, drawing="The report, taken apart", cls="big")}
 <div class="cta-row"><a class="btn">Book a 30-minute demo</a><p class="note">We will show you this with one of your own sites.</p></div>
</div></section>'''
LEADJS = """<script>document.fonts.ready.then(()=>{const z=document.querySelector('.a-pdfzone');if(!z)return;const zr=z.getBoundingClientRect();
z.querySelectorAll('.leaders li').forEach(li=>{const k=li.dataset.for;const el=k==='sent'?z.querySelector('.psite .psent'):z.querySelector('.pr[data-k="'+k+'"] dd');
const r=el.getBoundingClientRect();li.style.top=(r.top+ (k==='sent'?r.height/2:9) -zr.top-10)+'px';});});</script>"""
page("a", "Frame A: The drawing set", a_hero + a_sp1 + LEADJS, open(HERE / "a.css").read())

# ---------- B: Sunlit site ----------
b_hero = f'''{header()}
<section class="hero b-hero"><div class="wrap">
 <div class="b-text"><h1 class="h1">{H1}</h1><p class="sub">{SUB}</p>{actions(True)}</div>
 <div class="b-stage">
  <div class="b-art"><img src="{ART}a05-roland-holst-building-site-amsterdam-1891.jpg" alt=""></div>
  <div class="b-obj">{pdf()}<div class="b-wall">{wall(560, 3, 20, top_units=10)}</div></div>
  <div class="plate"><span>Richard Roland Holst, Building Site in Amsterdam, 1891. Rijksmuseum.</span></div>
 </div>
 <div class="b-mobile">{pdf("crop")}<div class="b-art-m"><img src="{ART}a05-roland-holst-building-site-amsterdam-1891.jpg" alt=""><span class="plate-m">Richard Roland Holst, Building Site in Amsterdam, 1891. Rijksmuseum.</span></div></div>
 <p class="method center">Sample company and invented data.</p>
</div></section>
<p class="risk wrap center">{RISK}</p>'''

b_sp1 = f'''<section class="sec b-sp1" id="sp1"><div class="wrap">
 <h2 class="h2">What goes into a daily site report.</h2>
 <p class="lead">A daily site report records one site's day: the weather, who worked, with what, what got done, any delays, and tomorrow's plan.</p>
 <p class="instr">Try it: change this sample report, then press Send.</p>
 <div class="b-box">
  <div class="phone"><div class="scr">
    <div class="pbar"><span>17:42</span><span class="mono">Sample</span></div>
    <div class="ph-h"><b>Tower B, New Cairo</b><span>{SHORT}</span></div>
    <div class="tabs"><span>Manpower</span><span>Equipment</span><span>Delays</span><span>Photos</span></div>
    <div class="sent-ok"><div class="tick" aria-hidden="true"></div><b>Report sent. 17:42</b><p>Sample only. Nothing leaves this page.</p></div>
    <a class="tl">Start again</a>
  </div></div>
  <div class="b-right">{pdf(seal=True)}<div class="b-wall2">{wall(420, 2, 16, top_units=8)}</div></div>
 </div>
 <p class="after">Tonight, this PDF reaches you. One per site.</p>
 <div class="cta-row"><a class="btn">Book a 30-minute demo</a><p class="note">We will show you this with one of your own sites.</p></div>
</div></section>'''
page("b", "Frame B: Sunlit site", b_hero + b_sp1, open(HERE / "b.css").read())

# ---------- C: Course by course ----------
c_hero = f'''{header()}
<section class="hero c-hero"><div class="wrap c-grid">
 <div class="c-text"><h1 class="h1">{H1}</h1><p class="sub">{SUB}</p>{actions()}</div>
 <div class="c-pdf">{pdf()}</div>
 <div class="c-mobile">{pdf("crop")}</div>
</div>
<div class="c-wall dk">{wall(1440, 3, 22, top_units=27)}</div><div class="c-wall mb-b">{wall(392, 3, 18, top_units=8)}</div>
<div class="wrap c-under"><p class="method">Sample company and invented data.</p><p class="risk">{RISK}</p></div>
</section>'''

parts = ["Manpower", "Equipment", "Delays", "Photos"]
ccourse = []
for i, p in enumerate(parts):
    if i < 2: ccourse.append(f'<div class="cslot"><i class="u"></i><span>{p}</span></div>')
    elif i == 2: ccourse.append(f'<div class="cslot now"><div class="lower">{crew(64)}</div><i class="u ghost"></i><span>{p}</span></div>')
    else: ccourse.append(f'<div class="cslot"><i class="u ghost"></i><span>{p}</span></div>')
c_sp1 = f'''<section class="sec c-sp1" id="sp1"><div class="wrap">
 <h2 class="h2">What goes into a daily site report.</h2>
 <p class="lead">A daily site report records one site's day: the weather, who worked, with what, what got done, any delays, and tomorrow's plan.</p>
 <p class="instr">Try it: change this sample report, then press Send.</p>
 <div class="c-stage">
  <div class="phone"><div class="scr">
    <div class="pbar"><span>11:04</span><span class="mono">Sample</span></div>
    <div class="ph-h"><b>Tower B, New Cairo</b><span>{SHORT}</span></div>
    <div class="tabs"><span>Manpower</span><span>Equipment</span><span class="on">Delays</span><span>Photos</span></div>
    <label class="fld">What stopped work<b>Tower crane, wind</b></label>
    <div class="fld2"><label>From<b>11:00</b></label><label>To<b>14:00</b></label></div>
    <div class="ruler"><span>07:00</span><i class="span"></i><span>18:00</span></div>
    <a class="btn full">Add to report</a>
  </div></div>
  <div class="c-right">{pdf(wet="Delays")}<div class="ccourse">{''.join(ccourse)}</div></div>
 </div>
 <div class="cta-row"><a class="btn">Book a 30-minute demo</a><p class="note">We will show you this with one of your own sites.</p></div>
</div></section>'''
page("c", "Frame C: Course by course", c_hero + c_sp1, open(HERE / "c.css").read())
print("built", LONG)
