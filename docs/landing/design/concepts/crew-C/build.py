#!/usr/bin/env python3
"""Crew concept C sketches. Uses the shipped crew and wordmark SVGs as they are
(brand/handoff), placed with <use>; nothing about the crew is redrawn.
Run: python3 docs/landing/design/concepts/crew-C/build.py && node docs/landing/design/concepts/crew-C/render.mjs
"""
import re, pathlib, html

ROOT = pathlib.Path(__file__).resolve().parents[5]
OUT = pathlib.Path(__file__).resolve().parent
CREW = ROOT / "brand/handoff/crew/svg"
LOGO = ROOT / "brand/handoff/logo/klarable-wordmark.svg"

INK, SKY, DEEP, SUN, CORAL = "#1D2B45", "#7AB3E0", "#2D6AA3", "#F3B23E", "#E6775A"
S100, S200, S300, S400, S500, S600, S700 = "#F8F2E8", "#F1E8DA", "#E4DACB", "#CDC2B3", "#AEA394", "#8E8478", "#70675D"
WHITE, GREY = "#FFFFFF", "#F6F7F8"
SANS = "'IBM Plex Sans', sans-serif"
MONO = "'IBM Plex Mono', monospace"

def symbol(path, sid):
    s = path.read_text()
    vb = re.search(r'viewBox="([^"]+)"', s).group(1)
    inner = re.sub(r'^.*?<svg[^>]*>', '', s, flags=re.S)
    inner = re.sub(r'</svg>\s*$', '', inner)
    inner = re.sub(r'<title>.*?</title>', '', inner, flags=re.S)
    inner = re.sub(r'<!--.*?-->', '', inner, flags=re.S)
    return f'<symbol id="{sid}" viewBox="{vb}">{inner}</symbol>'

POSES = ["neutral", "focused", "pleased", "sent", "drowsy", "thinking", "offline"]
MEMBERS = ["closer", "counter", "planner", "chaser"]
DEFS = "".join(symbol(CREW / f"crew-{p}.svg", f"pose-{p}") for p in POSES)
DEFS += "".join(symbol(CREW / f"crew-member-{m}.svg", f"member-{m}") for m in MEMBERS)
DEFS += symbol(LOGO, "wordmark").replace('color="#1D2B45" fill="currentColor"', '')

def pose(name, cx, base, h):
    """Block h tall, centred on cx, its foot (top of its bed) on y=base."""
    s = h / 100
    return f'<use href="#pose-{name}" x="{cx-175*s:.2f}" y="{base-250*s:.2f}" width="{350*s:.2f}" height="{275*s:.2f}"/>'

def member(name, cx, base, h):
    s = h / 100
    return f'<use href="#member-{name}" x="{cx-100*s:.2f}" y="{base-108*s:.2f}" width="{200*s:.2f}" height="{130*s:.2f}"/>'

def wordmark(x, y_base, height):
    s = height / 730
    return f'<use href="#wordmark" x="{x}" y="{y_base-730*s:.2f}" width="{3766.8*s:.2f}" height="{740*s:.2f}" fill="{INK}"/>'

def t(x, y, s, size=16, weight=400, fill=INK, family=SANS, anchor="start", extra=""):
    return (f'<text x="{x}" y="{y}" font-family="{family}" font-size="{size}" font-weight="{weight}" '
            f'fill="{fill}" text-anchor="{anchor}" {extra}>{html.escape(s)}</text>')

def lines(x, y, rows, size=16, lh=1.45, **kw):
    return "".join(t(x, y + i * size * lh, r, size, **kw) for i, r in enumerate(rows))

def unit(x, y, w, h, fill, r=None):
    r = h * 0.06 if r is None else r
    return f'<rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" rx="{r:.2f}" fill="{fill}"/>'

def wall(x, y_top, cols, rows, h, sky_last=True, face=(S300, S400), bed=S500, gap_slot=None):
    """Running bond, laid bottom up, top course is rows-1. Returns svg, unit width.
    Mortar shows as the bed colour behind. The last unit of the top course is Sky."""
    w = 1.9 * h
    j = 0.10 * h
    W = cols * (w + j) - j
    H = rows * (h + j)
    out = [f'<rect x="{x}" y="{y_top}" width="{W:.2f}" height="{H - j:.2f}" fill="{bed}"/>']
    for r in range(rows):
        cy = y_top + (rows - 1 - r) * (h + j)
        offset = 0 if r % 2 == 0 else -(w + j) / 2
        k = 0
        xx = x + offset
        units = []
        while xx < x + W - 0.5:
            ux, uw = max(xx, x), min(xx + w, x + W) - max(xx, x)
            if uw > w * 0.45:
                units.append((ux, uw))
            elif uw > 0:
                units.append((ux, uw))
            xx += w + j
            k += 1
        for i, (ux, uw) in enumerate(units):
            fill = face[(i + r) % 2]
            if sky_last and r == rows - 1 and i == len(units) - 1:
                fill = SKY
            if gap_slot and r == rows - 1 and i == len(units) - 1 - gap_slot:
                out.append(f'<rect x="{ux:.2f}" y="{cy:.2f}" width="{uw:.2f}" height="{h:.2f}" rx="{h*0.06:.2f}" fill="{WHITE}" stroke="{CORAL}" stroke-width="1.5" stroke-dasharray="5 4"/>')
                continue
            out.append(unit(ux, cy, uw, h, fill))
    return "".join(out), w, W, H

def svg(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'
            f'<title>{html.escape(title)}</title><defs>{DEFS}</defs>'
            f'<rect width="{w}" height="{h}" fill="{WHITE}"/>{body}</svg>')

def note(x, y, s, w=None):
    return t(x, y, s, 13, family=MONO, fill=S700)

def label_band(W, H, s):
    return f'<rect x="0" y="{H-44}" width="{W}" height="44" fill="{GREY}"/>' + t(32, H - 17, s, 14, family=MONO, fill=S700)

def pdf(x, y, w, sent=True, rows=None):
    """The evening PDF, page 1, schematic but with real sample-day lines."""
    h = w * 1.414
    o = [f'<rect x="{x+3}" y="{y+4}" width="{w}" height="{h}" rx="2" fill="{S300}"/>',
         f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="2" fill="{WHITE}" stroke="{S400}"/>']
    p = 0.08 * w
    yy = y + p + 14
    o.append(t(x + p, yy, "Daily site report", w * 0.05, 600))
    o.append(t(x + w - p, yy, "Page 1 of 3", w * 0.032, family=MONO, fill=S700, anchor="end"))
    yy += w * 0.075
    o.append(t(x + p, yy, "Tower B, New Cairo", w * 0.042))
    o.append(t(x + w - p, yy, "Wednesday 3 Dec", w * 0.036, family=MONO, anchor="end"))
    yy += w * 0.035
    o.append(f'<line x1="{x+p}" y1="{yy}" x2="{x+w-p}" y2="{yy}" stroke="{S300}"/>')
    data = rows or [("Manpower", "26 on site"), ("Equipment", "Tower crane, concrete pump"),
                    ("Work done", "Blockwork level 7"), ("Delays", "Crane stopped 11:00 to 14:00"),
                    ("Photos", "11"), ("Tomorrow", "Pour slab level 8, 07:00")]
    for k, v in data:
        yy += w * 0.068
        o.append(t(x + p, yy, k, w * 0.032, fill=S700))
        o.append(t(x + p + w * 0.27, yy, v, w * 0.034, family=MONO))
    yy += w * 0.06
    # photo strip
    ph = w * 0.2
    for i in range(3):
        o.append(f'<rect x="{x+p+i*(w-2*p)/3+2}" y="{yy}" width="{(w-2*p)/3-4}" height="{ph}" fill="{S200}"/>')
    yy += ph + w * 0.08
    if sent:
        o.append(f'<line x1="{x+p}" y1="{yy-w*0.04}" x2="{x+w-p}" y2="{yy-w*0.04}" stroke="{S300}"/>')
        o.append(t(x + p, yy, "Sent by Eng. Hany, 17:42", w * 0.036, 600))
    return "".join(o), h

# ---------------------------------------------------------------- 01 sheet
def sheet():
    W, H = 1440, 1220
    b = []
    b.append(t(48, 72, "Crew C: the mark-maker.", 40, 600))
    b.append(t(48, 108, "You see the work everywhere and the worker almost never. Each mark on the page was made by the crew; the crew itself turns up three times, four if Remind ships.", 17, fill=S700))
    # anatomy
    b.append(t(48, 168, "One body on the home page: the Closer.", 20, 600))
    b.append(f'<rect x="48" y="188" width="560" height="380" rx="12" fill="{GREY}"/>')
    b.append(pose("neutral", 328, 470, 150))
    b.append(note(72, 222, "Shipped file: crew-neutral.svg, used as it is"))
    b.append(note(72, 520, "1.90 : 1 wall unit. Eyes are holes (option 14)."))
    b.append(note(72, 540, "Ink pupils, centred. Bed 0.10 H. Stone-400 face."))
    b.append(note(72, 560, "Never Sky. Never a prop, limb, mouth or hard hat."))
    # role card
    x0 = 648
    b.append(t(x0, 168, "Who it is.", 20, 600))
    rows = [
        "The Closer lays the day's unit when a report is sent. That is its one job.",
        "It is the person-shaped part of a quiet system: the work leaves marks,",
        "and the marks are what the page shows. The maker appears only at the",
        "moment a mark is made, then rests.",
        "",
        "Concept, in one line: the mason's mark. Builders have long cut a mark",
        "into the stone they dressed, so the work says who did it. Klarable's",
        "version is the line \"Sent by Eng. Hany, 17:42\": credit, not watching.",
        "",
        "Attitude: a colleague who nods. Dry, exact, a little proud of a day done.",
        "Never speaks, never sells, never explains the pitch.",
    ]
    b.append(lines(x0, 204, rows, 16, 1.5))
    # marks
    y = 640
    b.append(t(48, y, "The marks. Each has a maker; none has a face.", 20, 600))
    cards = [
        ("The laid unit", "Closer", "Today's report. One Sky unit\nper view, last in the top course."),
        ("The string line", "Planner", "Tomorrow's plan. Pulled along\nthe top course, a slight sag."),
        ("The count", "Counter", "Manpower. Mono figures in the\nPDF; tally only on stickers."),
        ("The dashed slot", "Chaser", "Not sent yet. Coral dash,\nnever a face, fills when sent."),
        ("The course seal", "Closer", "On the PDF, only if built (O14).\nUnit outline and send time."),
    ]
    cw, gap = 256, 16
    for i, (name, maker, desc) in enumerate(cards):
        cx = 48 + i * (cw + gap)
        b.append(f'<rect x="{cx}" y="{y+20}" width="{cw}" height="300" rx="12" fill="{GREY}"/>')
        mx, my = cx + 28, y + 70
        if i == 0:
            s, _, _, _ = wall(mx, my, 4, 3, 22)
            b.append(s)
        elif i == 1:
            s, uw, Wd, _ = wall(mx, my + 24, 4, 2, 22, sky_last=False)
            b.append(s)
            b.append(f'<line x1="{mx-6}" y1="{my+14}" x2="{mx-6}" y2="{my+74}" stroke="{S600}" stroke-width="2"/>')
            b.append(f'<line x1="{mx+Wd+6}" y1="{my+14}" x2="{mx+Wd+6}" y2="{my+74}" stroke="{S600}" stroke-width="2"/>')
            b.append(f'<path d="M{mx-6},{my+16} Q{mx+Wd/2},{my+22} {mx+Wd+6},{my+16}" fill="none" stroke="{DEEP}" stroke-width="1.5"/>')
        elif i == 2:
            b.append(t(mx, my + 34, "26", 44, 500, family=MONO))
            b.append(t(mx + 64, my + 18, "on site", 13, family=MONO, fill=S700))
            for k in range(4):
                b.append(f'<line x1="{mx+130+k*12}" y1="{my+4}" x2="{mx+130+k*12}" y2="{my+40}" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>')
            b.append(f'<line x1="{mx+122}" y1="{my+34}" x2="{mx+176}" y2="{my+10}" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>')
        elif i == 3:
            s, _, _, _ = wall(mx, my, 4, 3, 22, sky_last=False, gap_slot=0)
            b.append(s)
        else:
            b.append(f'<rect x="{mx+30}" y="{my}" width="140" height="74" rx="6" fill="none" stroke="{INK}" stroke-width="2"/>')
            b.append(f'<rect x="{mx+36}" y="{my+6}" width="128" height="62" rx="4" fill="none" stroke="{INK}" stroke-width="1"/>')
            b.append(t(mx + 100, my + 32, "Sent 17:42", 13, 500, family=MONO, anchor="middle"))
            b.append(t(mx + 100, my + 52, "Wed 3 Dec", 12, family=MONO, anchor="middle", fill=S700))
        b.append(t(cx + 24, y + 200, name, 17, 600))
        b.append(t(cx + 24, y + 222, "Made by the " + maker, 13, family=MONO, fill=S700))
        for k, row in enumerate(desc.split("\n")):
            b.append(t(cx + 24, y + 252 + k * 20, row, 14))
    # poses
    y2 = 1000
    b.append(t(48, y2, "Five shipped states on the site, each tied to a named state.", 20, 600))
    ps = [("focused", "Hero, and Sent arriving"), ("sent", "Sent, the burst"), ("pleased", "Sent, at rest"),
          ("neutral", "Remind, waiting"), ("drowsy", "Close: site closed")]
    for i, (p, lab) in enumerate(ps):
        cx = 120 + i * 270
        b.append(pose(p, cx + 30, y2 + 104, 40))
        b.append(t(cx + 30, y2 + 140, lab, 13, family=MONO, fill=S700, anchor="middle"))
    b.append(label_band(W, H, "Concept C, character sheet. Shipped crew files placed with <use>; nothing redrawn. Sample data invented."))
    return svg(W, H, "".join(b), "Crew C character sheet")

# ---------------------------------------------------------------- 02 hero
def hero():
    W, H = 1440, 900
    b = []
    # header
    b.append(wordmark(48, 52, 22))
    for xx, s in zip([780, 900, 980, 1090], ["How it works", "Pricing", "Questions", "About"]):
        b.append(t(xx, 48, s, 15, fill=INK))
    b.append(f'<rect x="1220" y="22" width="180" height="40" rx="12" fill="{INK}"/>' + t(1310, 48, "Book a demo", 15, 500, fill=WHITE, anchor="middle"))
    b.append(f'<line x1="0" y1="84" x2="{W}" y2="84" stroke="#E7E7E5"/>')
    # copy
    b.append(lines(48, 200, ["Your site engineers send", "the daily report. You read", "it by evening."], 56, 1.08, weight=600))
    b.append(lines(48, 400, ["Klarable Field is a daily site report app for construction", "and contracting companies. Your site engineers fill it in on", "their phones: manpower, equipment, work done, delays and", "photos. You get one PDF per site, with the engineer's", "name and send time on it."], 19, 1.5, fill=S700))
    b.append(f'<rect x="48" y="560" width="250" height="52" rx="12" fill="{INK}"/>' + t(173, 592, "Book a 30-minute demo", 16, 500, fill=WHITE, anchor="middle"))
    b.append(t(322, 592, "See a sample daily report", 16, 500, fill=DEEP))
    b.append(t(48, 650, "Available in Egypt now", 14, fill=S700))
    # art: photo panel
    px, py, pw, ph = 760, 120, 632, 640
    b.append(f'<rect x="{px}" y="{py}" width="{pw}" height="{ph}" rx="2" fill="#E9E2D6"/>')
    for k in range(0, ph, 34):
        off = 0 if (k // 34) % 2 == 0 else 32
        for xx in range(px - 64 + off, px + pw, 64):
            x1, x2 = max(xx, px), min(xx + 60, px + pw)
            if x2 > x1:
                b.append(f'<rect x="{x1}" y="{py+k}" width="{x2-x1}" height="30" fill="#E1D8CA"/>')
    b.append(note(px + 16, py + 26, "Real Cairo blockwork photo, toned to the palette"))
    # wall strip: starts on the white page left of the photo, so the block sits against white
    sw_h = 26
    strip_top = py + ph - 3 * (sw_h * 1.1) - 30
    strip_x = px - 70
    sw, uw, Wd, Hd = wall(strip_x, strip_top, 11, 3, sw_h)
    b.append(sw)
    pdfw = 340
    ps, pdfh = pdf(px + 130, strip_top - pdfw * 1.414 + 6, pdfw)
    b.append(ps)
    sig_x = strip_x + 28
    b.append(pose("focused", sig_x, strip_top - 1, 24))
    b.append(t(676, 694, "24 px, laid on the top course, off the photo.", 13, family=MONO, fill=INK, anchor="end"))
    b.append(t(676, 712, "Focused: eyes along the course to the PDF.", 13, family=MONO, fill=INK, anchor="end"))
    b.append(note(px + 130, py + ph + 28, "Sample company and invented data."))
    b.append(t(48, 820, "Start with one site. Nobody pays per person. Stop within 30 days and keep every report.", 17))
    b.append(label_band(W, H, "Hero. Product leads, a real wall photo behind, the crew signs once at 24 px. First paint is the end state; only the Sky unit is lowered."))
    return svg(W, H, "".join(b), "Crew C hero")

# ---------------------------------------------------------------- 03 sent
def sent():
    W, H = 1440, 680
    b = [t(48, 64, "The one Sent moment, in four states.", 32, 600),
         t(48, 96, "Section 3, after the visitor taps Send. Outside the PDF, beside it. Under a second, once per visit.", 16, fill=S700)]
    frames = [
        ("Send", "0 ms", None, False, "Visitor taps Send. No crew yet."),
        ("Arrives", "0 to 200 ms", "focused", False, "Lowered onto the course, eyes on the gap."),
        ("Lays the unit", "200 to 620 ms", "sent", True, "The Sky unit is lowered (420 ms lay). Burst."),
        ("Rests", "620 ms on", "pleased", True, "Settles level. Text says what happened."),
    ]
    fw = 330
    for i, (name, tm, p, sky, cap) in enumerate(frames):
        x = 48 + i * (fw + 16)
        y = 130
        b.append(f'<rect x="{x}" y="{y}" width="{fw}" height="420" rx="12" fill="{GREY}"/>')
        ps, ph = pdf(x + 24, y + 24, 150, sent=(i > 0))
        b.append(ps)
        stop = y + 24 + ph + 30
        s, uw, Wd, _ = wall(x + 24, stop, 6, 2, 18, sky_last=sky)
        b.append(s)
        if not sky:
            ux = x + 24 + Wd - uw
            b.append(f'<rect x="{ux:.1f}" y="{stop:.1f}" width="{uw:.1f}" height="18" rx="1" fill="none" stroke="{S500}" stroke-dasharray="3 3"/>')
        if p:
            b.append(pose(p, x + 24 + Wd - uw * 1.5 - 6, stop - 1, 44))
        if i == 0:
            b.append(f'<rect x="{x+200}" y="{y+150}" width="100" height="40" rx="12" fill="{INK}"/>' + t(x + 250, y + 176, "Send", 15, 500, fill=WHITE, anchor="middle"))
        if i == 3:
            b.append(t(x + 196, y + 60, "Report sent.", 15, 600))
            b.append(t(x + 196, y + 82, "17:42", 15, family=MONO))
        b.append(t(x, y + 450, f"{i+1}. {name}", 16, 600))
        b.append(t(x + fw, y + 450, tm, 13, family=MONO, fill=S700, anchor="end"))
        b.append(t(x, y + 472, cap, 14, fill=S700))
    b.append(label_band(W, H, "Shipped poses focused, sent (burst), pleased. 44 px here, 56 to 72 px live. Reduced motion: frame 4 only."))
    return svg(W, H, "".join(b), "Crew C Sent moment")

# ---------------------------------------------------------------- 04 owner
def owner():
    W, H = 1440, 620
    b = [t(48, 64, "Before anyone asks.", 32, 600),
         t(48, 96, "No face inside the owner panel. The block waits outside it, at the late row; its eyes go to the slot before it fills.", 16, fill=S700)]
    sites = [("Tower B, New Cairo", "17:42", 26), ("Villa 12, Sheikh Zayed", "16:58", 14), ("Warehouse 3, Sokhna", "17:15", 19),
             ("Office block, Obour", "17:30", 22), ("Clinic fit-out, Maadi", None, None)]
    for f, (stage, p) in enumerate([("Before Remind", "neutral"), ("Remind pressed", "focused"), ("Sent", "pleased")]):
        x = 96 + f * 456
        y = 130
        b.append(f'<rect x="{x}" y="{y}" width="360" height="380" rx="12" fill="{GREY}"/>')
        count = "4 of 5 sites sent" if f < 2 else "5 of 5 sites sent"
        b.append(t(x + 24, y + 40, count, 18, 600))
        for i, (s, tm, n) in enumerate(sites):
            yy = y + 80 + i * 52
            last = i == 4
            filled = (not last) or f == 2
            if filled:
                b.append(unit(x + 24, yy, 42, 22, SKY if last else S400, 2))
            else:
                b.append(f'<rect x="{x+24}" y="{yy}" width="42" height="22" rx="2" fill="{WHITE}" stroke="{CORAL}" stroke-width="1.5" stroke-dasharray="4 3"/>')
            b.append(t(x + 80, yy + 16, s, 14))
            b.append(t(x + 336, yy + 16, (tm or "18:05") if filled else "Not sent yet", 13, family=MONO, fill=INK if filled else S700, anchor="end"))
        if f < 2:
            fill = INK if f == 0 else "#2A3B5C"
            b.append(f'<rect x="{x+24}" y="{y+330}" width="110" height="36" rx="12" fill="{fill}"/>' + t(x + 79, y + 353, "Remind", 14, 500, fill=WHITE, anchor="middle"))
        b.append(pose(p, x - 44, y + 290, 32))
        b.append(t(x, y + 412, f"{f+1}. {stage}", 16, 600))
    b.append(note(48, 572, "If Remind is not real at launch this section folds into section 4 and the block goes with it."))
    b.append(label_band(W, H, "Owner section. Shipped poses neutral, focused, pleased at 32 px, outside the grey panel. No face on owner data."))
    return svg(W, H, "".join(b), "Crew C owner Remind")

# ---------------------------------------------------------------- 05 wall + close
def close():
    W, H = 1440, 1060
    b = [t(48, 64, "Built one day at a time.", 32, 600),
         t(48, 96, "The record. The wall is the crew's work, so no laid unit has a face. The Planner's string line runs along the top course.", 16, fill=S700)]
    s, uw, Wd, Hd = wall(0, 150, 29, 6, 26)
    b.append(s)
    b.append(f'<path d="M0,146 Q{W/2},152 {W},146" fill="none" stroke="{DEEP}" stroke-width="1.2"/>')
    # day label docked beside, if find-any-day
    b.append(f'<rect x="1040" y="360" width="352" height="96" rx="12" fill="{WHITE}" stroke="#E7E7E5"/>')
    b.append(t(1060, 392, "Wednesday 3 Dec", 15, 600))
    b.append(t(1060, 416, "Sent 17:42 by Eng. Hany", 14, family=MONO))
    b.append(t(1060, 440, "Tower B, sample project", 13, family=MONO, fill=S700))
    b.append(note(48, 400, "Tower B, sample project: one block per working day."))
    b.append(note(48, 420, "Tap a unit: that day's mark docks beside the wall (only if find-any-day ships)."))
    # close
    y = 520
    b.append(f'<line x1="0" y1="{y}" x2="{W}" y2="{y}" stroke="#E7E7E5"/>')
    b.append(t(720, y + 90, "See it on your own sites in 30 minutes.", 44, 600, anchor="middle"))
    b.append(t(720, y + 130, "Book 30 minutes with Omar Sadek or Mohammed Shoukry, or message one of them.", 17, fill=S700, anchor="middle"))
    b.append(f'<rect x="595" y="{y+160}" width="250" height="52" rx="12" fill="{INK}"/>' + t(720, y + 192, "Book a 30-minute demo", 16, 500, fill=WHITE, anchor="middle"))
    # footer wall: one course + wordmark large; drowsy block laid on the top course at the far right
    fy = y + 330
    s, uw, Wd, Hd = wall(48, fy, 25, 2, 20)
    b.append(s)
    bx = 48 + Wd - uw * 1.5 - 4
    b.append(f'<path d="M48,{fy-4} Q{(48+bx)/2},{fy+1} {bx-34},{fy-4}" fill="none" stroke="{DEEP}" stroke-width="1"/>')
    b.append(pose("drowsy", bx, fy - 1, 32))
    b.append(t(bx - 50, fy - 40, "Site closed for the night.", 13, family=MONO, fill=S700, anchor="end"))
    b.append(wordmark(48, fy + 130, 48))
    b.append(t(W - 48, fy + 124, "Klarable Field, for daily site reports, is the first.", 13, fill=S700, anchor="end"))
    b.append(label_band(W, H, "Wall and close. Last crew moment: drowsy, still, on the footer course where the string line ends (T10)."))
    return svg(W, H, "".join(b), "Crew C wall and close")

# ---------------------------------------------------------------- 06 about
def about():
    W, H = 1440, 700
    b = [t(48, 70, "Meet the crew.", 40, 600),
         t(48, 104, "On /about only. Four members, one job and one mark each. The one place the crew stands together.", 17, fill=S700)]
    data = [("closer", "Closer", "Finishes the day's report.", "Lays the day's unit"),
            ("counter", "Counter", "Counts what comes in.", "Makes the count"),
            ("planner", "Planner", "Plans the week.", "Pulls the string line"),
            ("chaser", "Chaser", "Chases sign-offs.", "Leaves the dashed slot")]
    for i, (m, name, job, mark) in enumerate(data):
        x = 48 + i * 344
        b.append(f'<rect x="{x}" y="150" width="328" height="440" rx="12" fill="{GREY}"/>')
        b.append(member(m, x + 164, 330, 100))
        b.append(t(x + 28, 400, name, 20, 600))
        b.append(t(x + 28, 428, job, 15))
        mx, my = x + 28, 470
        if m == "closer":
            s, _, _, _ = wall(mx, my, 5, 2, 20); b.append(s)
        elif m == "counter":
            b.append(t(mx, my + 36, "26", 36, 500, family=MONO)); b.append(t(mx + 52, my + 36, "on site", 13, family=MONO, fill=S700))
        elif m == "planner":
            s, uw, Wd, _ = wall(mx, my + 14, 5, 2, 20, sky_last=False); b.append(s)
            b.append(f'<path d="M{mx-4},{my+8} Q{mx+Wd/2},{my+14} {mx+Wd+4},{my+8}" fill="none" stroke="{DEEP}" stroke-width="1.5"/>')
        else:
            s, _, _, _ = wall(mx, my, 5, 2, 20, sky_last=False, gap_slot=0); b.append(s)
        b.append(t(x + 28, 566, mark, 13, family=MONO, fill=S700))
    b.append(label_band(W, H, "Shipped member files, used as they are. Sky stays today's unit (Closer's card), never a member."))
    return svg(W, H, "".join(b), "Crew C meet the crew")

# ---------------------------------------------------------------- 07 page map
def pagemap():
    W, H = 1440, 760
    b = [t(48, 64, "Where the crew appears, and where only its marks do.", 32, 600),
         t(48, 96, "Home page, top to bottom. Three crew moments (four if Remind is real), one at a time; the marks carry the brand between them.", 16, fill=S700)]
    secs = [("Hero", "signature", "Sky unit lowered on the strip"), ("Who it's for", None, "None"),
            ("Daily site report", "Sent", "Sky unit laid, send time"), ("How it works", None, "17:42 in the clock"),
            ("Before anyone asks.", "Remind (if real)", "Dashed slot fills Sky"), ("Built one day at a time.", None, "The wall, the string line"),
            ("Pricing", "never", "None"), ("Your records", "never", "Founders' real signatures"),
            ("Questions", "never", "None"), ("Close and footer", "asleep", "Wall complete, string line")]
    y0 = 140
    for i, (s, crew, mark) in enumerate(secs):
        y = y0 + i * 54
        b.append(f'<rect x="48" y="{y}" width="1344" height="46" rx="8" fill="{GREY if i % 2 == 0 else WHITE}"/>')
        b.append(t(72, y + 29, f"{i+1}. {s}", 16, 500))
        if crew and crew != "never":
            b.append(pose({"signature": "focused", "Sent": "pleased", "Remind (if real)": "neutral", "asleep": "drowsy"}[crew], 520, y + 36, 20))
            b.append(t(560, y + 29, crew, 14, family=MONO))
        else:
            b.append(t(560, y + 29, "no crew" + (" (no-character zone)" if crew == "never" else ""), 14, family=MONO, fill=S600))
        b.append(t(900, y + 29, mark, 14, family=MONO, fill=INK))
    b.append(t(520, y0 - 10, "Crew", 13, family=MONO, fill=S700))
    b.append(t(900, y0 - 10, "Mark", 13, family=MONO, fill=S700))
    b.append(label_band(W, H, "At most one moving crew instance at any scroll position. Idle stops within 5 s. The hero signature counts as still."))
    return svg(W, H, "".join(b), "Crew C page map")

ALL = {"01-character-sheet": sheet, "02-hero": hero, "03-sent": sent, "04-owner-remind": owner,
       "05-wall-and-close": close, "06-meet-the-crew": about, "07-page-map": pagemap}
for name, fn in ALL.items():
    (OUT / f"{name}.svg").write_text(fn())
print("wrote", len(ALL))
