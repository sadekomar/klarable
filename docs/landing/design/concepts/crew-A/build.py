#!/usr/bin/env python3
"""Concept A sketches for the Klarable crew. Writes SVGs into docs/landing/design/concepts/crew-A/.
Geometry follows brand/handoff/crew/crew.py (1.90:1 body, 0.20/0.08 corners, option-14 holes,
ink pupils 0.1045 H, bed 0.10 H). Colours are the website tokens (white ground, neutral stone)."""
import os, sys

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)

C = dict(ground="#FFFFFF", g2="#F6F7F8", s300="#E7E7E4", s400="#D1D1CD", s500="#B3B3AE",
         s600="#8C8C87", ink="#1D2B45", text2="#5B6578", sky="#7AB3E0", sun="#F3B23E",
         deep="#2D6AA3", coral="#E6775A", line="#E7E7E5")
SANS = "IBM Plex Sans, Helvetica, Arial, sans-serif"
MONO = "IBM Plex Mono, Menlo, Consolas, monospace"
MEMBER = dict(closer=C["s400"], counter=C["sun"], planner=C["deep"], chaser=C["coral"])
_id = [0]


def nid(p):
    _id[0] += 1
    return f"kl-crewA-{p}-{_id[0]}"


BODY = ("M -0.95,-0.8 A 0.2 0.2 0 0 1 -0.75,-1 H 0.75 A 0.2 0.2 0 0 1 0.95,-0.8 "
        "V -0.08 A 0.08 0.08 0 0 1 0.87,0 H -0.87 A 0.08 0.08 0 0 1 -0.95,-0.08 Z")


def hole(ex, top, bottom=-0.22, arch=False):
    """Option-14 hole: flat lid at `top`, slight taper, 0.04 top / 0.084 foot corners.
    arch=True cuts the foot into a happy cheek (concave upward)."""
    tl, tr = ex - 0.186, ex + 0.186
    bl, br = ex - 0.158, ex + 0.158
    rt = 0.04
    if top > bottom - 0.05:  # slit
        return (f"M {ex-0.15:.4f},{top:.4f} H {ex+0.15:.4f} A 0.03 0.03 0 0 1 {ex+0.15:.4f},{bottom:.4f} "
                f"H {ex-0.15:.4f} A 0.03 0.03 0 0 1 {ex-0.15:.4f},{top:.4f} Z")
    if arch:
        return (f"M {tl+rt:.4f},{top:.4f} H {tr-rt:.4f} Q {tr:.4f},{top:.4f} {tr:.4f},{top+rt:.4f} "
                f"L {br:.4f},{bottom-0.02:.4f} Q {ex:.4f},-0.50 {bl:.4f},{bottom-0.02:.4f} "
                f"L {tl:.4f},{top+rt:.4f} Q {tl:.4f},{top:.4f} {tl+rt:.4f},{top:.4f} Z")
    rf = 0.084
    return (f"M {tl+rt:.4f},{top:.4f} H {tr-rt:.4f} Q {tr:.4f},{top:.4f} {tr:.4f},{top+rt:.4f} "
            f"L {br:.4f},{bottom-rf:.4f} Q {br:.4f},{bottom:.4f} {br-rf:.4f},{bottom:.4f} "
            f"H {bl+rf:.4f} Q {bl:.4f},{bottom:.4f} {bl:.4f},{bottom-rf:.4f} "
            f"L {tl:.4f},{top+rt:.4f} Q {tl:.4f},{top:.4f} {tl+rt:.4f},{top:.4f} Z")


EXPR = {
    # name: (lid top, bottom, arch, pupil y, pupil visible)
    "neutral": (-0.663, -0.22, False, -0.441, True),
    "focused": (-0.56, -0.22, False, -0.40, True),
    "thinking": (-0.663, -0.22, False, -0.52, True),
    "pleased": (-0.663, -0.22, True, -0.54, True),
    "drowsy": (-0.47, -0.22, False, -0.36, True),
    "asleep": (-0.42, -0.37, False, 0, False),
    "laid": None,
}


def block(cx, by, H, color=C["s400"], expr="neutral", gaze=(0.0, 0.0), tilt=0.0, bed=True,
          flecks=True, squash=1.0):
    """A crew block standing on its bed. (cx, by) = centre of the block's foot. H = body height."""
    g = []
    if bed:
        g.append(f'<rect x="{cx-0.95*H:.2f}" y="{by:.2f}" width="{1.9*H:.2f}" height="{max(0.1*H,1.5):.2f}" fill="{C["s500"]}"/>')
    sx, sy = 1 / squash ** 0.5, squash
    piv = (-0.95 if tilt < 0 else 0.95) * H if tilt else 0
    tf = (f'translate({cx+piv:.2f},{by:.2f}) rotate({tilt}) translate({-piv:.2f},0) '
          f'scale({H*sx:.3f},{H*sy:.3f})')
    if expr == "laid":
        g.append(f'<path transform="{tf}" fill="{color}" d="{BODY}"/>')
        return "\n".join(g)
    top, bottom, arch, py, pv = EXPR[expr]
    holes = [hole(e, top, bottom, arch) for e in (-0.24, 0.24)]
    d = BODY + " " + " ".join(holes)
    cid = nid("clip")
    g.append(f'<g transform="{tf}">')
    g.append(f'<clipPath id="{cid}"><path d="{" ".join(holes)}"/></clipPath>')
    g.append(f'<path fill="{color}" fill-rule="evenodd" d="{d}"/>')
    if flecks and H >= 40:
        fl = C["s500"] if color == C["s400"] else "rgba(29,43,69,0.18)"
        for (x, y, r) in ((-0.64, -0.78, 0.026), (0.70, -0.34, 0.022), (0.34, -0.86, 0.017)):
            g.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fl}"/>')
    if pv:
        gx, gy = gaze
        for e in (-0.24, 0.24):
            g.append(f'<circle clip-path="url(#{cid})" cx="{e+gx*0.075:.4f}" cy="{py+gy*0.09:.4f}" r="0.1045" fill="{C["ink"]}"/>')
    g.append('</g>')
    return "\n".join(g)


def burst(cx, cy, R):
    import math
    out = []
    cols = [C["sun"], C["coral"], C["deep"], C["s600"]]
    for i in range(13):
        a = math.radians(-180 + i * 15)
        r1, r2 = R, R * 1.32
        x1, y1 = cx + r1 * math.cos(a), cy + r1 * math.sin(a) * 0.82
        x2, y2 = cx + r2 * math.cos(a), cy + r2 * math.sin(a) * 0.82
        out.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{cols[i%4]}" stroke-width="{R*0.07:.1f}" stroke-linecap="round"/>')
    return "\n".join(out)


def wall(x0, ybase, W, h, courses, today=True, top_units=None, line_to=None, missing=None):
    """Running bond, laid bottom up from the left. Today's unit (Sky) is the last unit of the top course.
    top_units: how many units in the top course (partial course). Returns (svg, today_rect)."""
    L, j = 1.9 * h, max(0.1 * h, 1.5)
    out, today_rect = [], None
    cid = nid("wallclip")
    out.append(f'<clipPath id="{cid}"><rect x="{x0}" y="{ybase - courses*(h+j) - 2}" width="{W}" height="{courses*(h+j)+4}"/></clipPath>')
    out.append(f'<g clip-path="url(#{cid})">')
    for c in range(courses):
        yb = ybase - c * (h + j)  # top of this course's bed
        is_top = c == courses - 1
        out.append(f'<rect x="{x0}" y="{yb:.2f}" width="{W if not is_top or top_units is None else 0}" height="{j:.2f}" fill="{C["s500"]}"/>')
        off = 0 if c % 2 == 0 else -L / 2
        x = x0 + off
        k = 0
        units = []
        while x < x0 + W:
            units.append(x)
            x += L
        if is_top and top_units is not None:
            units = units[:top_units]
            bedw = min(units[-1] + L - j, x0 + W) - x0
            out.append(f'<rect x="{x0}" y="{yb:.2f}" width="{bedw:.2f}" height="{j:.2f}" fill="{C["s500"]}"/>')
        for i, ux in enumerate(units):
            w = L - j
            tone = C["s300"] if (i * 7 + c * 3) % 5 in (0, 2) else C["s400"]
            if is_top and today and i == len(units) - 1:
                tone = C["sky"]
                today_rect = (ux, yb - h, w, h)
            if missing and (c, i) == missing:
                out.append(f'<rect x="{ux+1:.2f}" y="{yb-h+1:.2f}" width="{w-2:.2f}" height="{h-2:.2f}" rx="{0.06*h:.2f}" fill="none" stroke="{C["coral"]}" stroke-width="1.5" stroke-dasharray="4 3"/>')
                continue
            out.append(f'<rect x="{ux:.2f}" y="{yb-h:.2f}" width="{w:.2f}" height="{h:.2f}" rx="{0.06*h:.2f}" fill="{tone}"/>')
            k += 1
    out.append('</g>')
    if line_to and today_rect:
        ux, uy, w, hh = today_rect
        ly = uy + hh * 0.25
        out.append(f'<line x1="{ux+w+2:.1f}" y1="{ly:.1f}" x2="{line_to:.1f}" y2="{ly:.1f}" stroke="{C["s600"]}" stroke-width="1"/>')
        out.append(f'<line x1="{line_to:.1f}" y1="{ly-5:.1f}" x2="{line_to:.1f}" y2="{ly+5:.1f}" stroke="{C["s600"]}" stroke-width="1"/>')
    return "\n".join(out), today_rect


def txt(x, y, s, size=14, fill=C["ink"], weight=400, mono=False, anchor="start"):
    fam = MONO if mono else SANS
    s = s.replace("&", "&amp;").replace("<", "&lt;")
    return f'<text x="{x}" y="{y}" font-family="{fam}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}">{s}</text>'


def svg(name, w, h, body, title):
    s = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">\n'
         f'<title>{title}</title>\n<rect width="{w}" height="{h}" fill="{C["ground"]}"/>\n{body}\n</svg>\n')
    with open(os.path.join(OUT, name), "w") as f:
        f.write(s)


# 1. The cast: four members laid on one course, on the day's clock -----------------------------
b = [txt(48, 64, "The crew lays the day.", 30, weight=600),
     txt(48, 96, "Concept A. One body, four colours, four moments of one working day. Sketch, not final art.", 15, C["text2"])]
wsvg, tr = wall(48, 470, 1104, 44, 3, today=True, top_units=None)
b.append(wsvg)
members = [("counter", "07:10", "Counts what comes in", "people, equipment, deliveries", "neutral", (0.5, 0.4)),
           ("closer", "17:42", "Sends the report", "the day becomes one block", "focused", (0, 0.6)),
           ("chaser", "18:30", "Follows up a late site", "the coral hole gets filled", "neutral", (-0.8, 0.3)),
           ("planner", "After dark", "Holds tomorrow", "the mason's line runs on", "thinking", (0.6, -0.6))]
for i, (m, t, verb, sub, ex, gz) in enumerate(members):
    cx = 48 + 138 + i * 276
    b.append(block(cx, 470 - 3 * 48.4 - 0, 64, MEMBER[m], ex, gz))
for i, (m, t, verb, sub, ex, gz) in enumerate(members):
    x = 48 + 40 + i * 276
    b.append(txt(x, 520, t, 13, C["text2"], mono=True))
    b.append(txt(x, 544, verb + ".", 17, weight=600))
    b.append(txt(x, 566, sub, 14, C["text2"]))
    b.append(txt(x, 588, f"internal name: {m}", 12, C["s600"], mono=True))
b.append(txt(48, 640, "They stand on the top course like the next blocks to be laid. The one Sky unit in the wall is today's report; no member is ever Sky.", 14, C["text2"]))
svg("crew-A-cast.svg", 1200, 680, "\n".join(b), "Klarable crew concept A: the cast on the day's clock")

# 2. Life of one day: the block wakes, works, lays today's unit, rests ------------------------------
b = [txt(48, 60, "One day, one block.", 28, weight=600),
     txt(48, 90, "The awake block is the day still open. When the report is sent, today's Sky unit is laid and the block rests.", 15, C["text2"])]
frames = [("07:10", "Wakes", "neutral", (0, 0), False, False),
          ("10:20", "Works", "focused", (0.7, 0.7), False, False),
          ("17:42", "Sent", "pleased", (0, 0), True, True),
          ("21:00", "Site closed", "drowsy", (0.5, 0.2), True, False),
          ("Next day", "Laid, quiet", "laid", (0, 0), True, False)]
for i, (t, lab, ex, gz, laid, bur) in enumerate(frames):
    x0 = 48 + i * 224
    wsvg, tr = wall(x0, 330, 200, 26, 3, today=laid, top_units=2 if laid else 1)
    b.append(wsvg)
    top_y = 330 - 3 * 28.6 + 28.6 - 0
    # crew stands on the top course to the right of the laid units
    cx = x0 + 200 - 50
    by = 330 - 2 * (26 + 2.6)
    if ex == "laid":
        b.append(f'<g opacity="1">{block(cx, by, 34, C["s400"], "laid", flecks=False)}</g>')
        b.append(txt(cx, by - 46, "faceless", 11, C["s600"], mono=True, anchor="middle"))
    else:
        if bur:
            b.append(burst(cx, by - 26, 34))
        b.append(block(cx, by, 34, C["s400"], ex, gz, tilt=-3 if bur else 0))
    b.append(txt(x0, 372, t, 13, C["text2"], mono=True))
    b.append(txt(x0, 396, lab + ".", 16, weight=600))
cap = ["Opens its eyes when the", "Eyes on the work, lid", "Today's unit is lowered", "Lids half down. The", "Its job done, the block"]
cap2 = ["first entry goes in.", "lowered, glances only.", "Sky; one hop, settles.", "record is complete.", "is part of the record."]
for i in range(5):
    b.append(txt(48 + i * 224, 420, cap[i], 13, C["text2"]))
    b.append(txt(48 + i * 224, 438, cap2[i], 13, C["text2"]))
svg("crew-A-day.svg", 1180, 480, "\n".join(b), "Klarable crew concept A: one day in the life of the awake block")

# 3. Character sheets: each member, its three states, its gaze rule ---------------------------------
b = [txt(48, 60, "Character sheets.", 28, weight=600),
     txt(48, 90, "Same outline, same holes, same pupils. Only the colour, the moment and the behaviour change.", 15, C["text2"])]
rows = [("closer", "Closer", "17:42. Sends the report.", [("neutral", (0, 0)), ("focused", (0, 0.8)), ("pleased", (0, 0))],
         "Signature: the nod and the shipped hop-and-stomp on Sent."),
        ("counter", "Counter", "07:10. Counts what comes in.", [("neutral", (-0.8, 0.3)), ("neutral", (0, 0.3)), ("neutral", (0.8, 0.3))],
         "Signature: pupils step left to right in three settled ticks."),
        ("chaser", "Chaser", "18:30. Follows up a late site.", [("neutral", (-0.9, 0.2)), ("focused", (-0.9, 0.4)), ("pleased", (0, 0))],
         "Signature: leans 4 degrees toward the gap, one hop on Remind."),
        ("planner", "Planner", "After dark. Holds tomorrow.", [("thinking", (0.7, -0.5)), ("drowsy", (0.6, 0.2)), ("asleep", (0, 0))],
         "Signature: looks up and along the mason's line, then rests.")]
for r, (m, name, line, states, sig) in enumerate(rows):
    y = 150 + r * 170
    b.append(f'<line x1="48" y1="{y-30}" x2="1132" y2="{y-30}" stroke="{C["line"]}"/>')
    b.append(txt(48, y, name, 20, weight=600))
    b.append(txt(48, y + 24, line, 14, C["text2"]))
    b.append(txt(48, y + 48, sig, 13, C["text2"]))
    b.append(txt(48, y + 72, f"fill {MEMBER[m]}", 12, C["s600"], mono=True))
    for k, (ex, gz) in enumerate(states):
        cx = 560 + k * 200
        b.append(block(cx, y + 70, 56, MEMBER[m], ex, gz, tilt=(-4 if (m == "chaser" and k == 1) else 0)))
        lab = ex if not (m == "counter") else ["tick 1", "tick 2", "tick 3"][k]
        b.append(txt(cx, y + 104, lab, 12, C["text2"], mono=True, anchor="middle"))
svg("crew-A-sheets.svg", 1180, 840, "\n".join(b), "Klarable crew concept A: character sheets")

# 4. Hero sketch: product leads, one block awake on the wall strip ----------------------------------
W, H = 1440, 820
b = [f'<rect x="0" y="0" width="{W}" height="64" fill="{C["ground"]}"/>',
     f'<line x1="0" y1="64" x2="{W}" y2="64" stroke="{C["line"]}"/>',
     txt(120, 40, "Klarable", 20, weight=600), txt(1320, 40, "Book a 30-minute demo", 14, C["ink"], 600, anchor="end"),
     txt(120, 190, "Your site engineers send the daily report.", 48, weight=600),
     txt(120, 248, "You read it by evening.", 48, weight=600),
     txt(120, 300, "Klarable Field is a daily site report app for contractors in Egypt.", 19, C["text2"]),
     f'<rect x="120" y="336" width="236" height="48" rx="12" fill="{C["ink"]}"/>',
     txt(238, 366, "Book a 30-minute demo", 15, "#FFFFFF", 600, anchor="middle"),
     txt(380, 366, "See a sample evening report (PDF)", 15, C["deep"])]
wsvg, tr = wall(720, 770, 600, 40, 2, today=True, top_units=4, line_to=1320)
b.append(wsvg)
# the PDF standing on the wall's top course, over the earlier days
ux, uy, uw, uh = tr
pw, ph = 236, 318
px, ty = 736, uy - ph
b.append(f'<rect x="{px}" y="{ty:.0f}" width="{pw}" height="{ph:.0f}" rx="2" fill="#FFFFFF" stroke="{C["line"]}"/>')
for i, (s_, mono) in enumerate([("Tower B, New Cairo", False), ("Wednesday 3 Dec", True), ("26 on site", True),
                               ("Crane stopped 11:00 to 14:00", True), ("Sent by Eng. Hany, 17:42", True)]):
    b.append(txt(px + 20, ty + 40 + i * 28, s_, 15 if not mono else 12, C["ink"] if i == 0 else C["text2"], 600 if i == 0 else 400, mono))
b.append(f'<rect x="{px+20}" y="{ty+190:.0f}" width="{pw-40}" height="100" fill="{C["g2"]}"/>')
# the awake block stands in the next slot of the top course (where tomorrow's unit will go), eyes on the PDF
b.append(block(ux + uw + 4 + 0.95 * 40, uy + uh, 40, C["s400"], "neutral", (-0.9, -0.3)))
b.append(txt(720, 806, "Sample company and invented data.", 12, C["s600"], mono=True))
b.append(txt(1320, uy - 14, "today's unit, lowered last", 11, C["s600"], mono=True, anchor="end"))
svg("crew-A-hero.svg", W, H, "\n".join(b), "Klarable crew concept A: hero sketch, product leads, one block awake")

# 5. Owner section: no faces in the panel, the Chaser outside it -----------------------------------
b = [txt(48, 60, "Before anyone asks.", 28, weight=600),
     txt(48, 90, "Left: before Remind. Right: after. The panel has no faces; the Chaser reacts from outside it.", 15, C["text2"])]
sites = [("Villa 12, Sheikh Zayed", "16:58"), ("Warehouse 3, Sokhna", "17:15"), ("Office block, Obour", "17:30"),
         ("Tower B, New Cairo", "17:42"), ("Clinic fit-out, Maadi", None)]
for f, after in enumerate((False, True)):
    ox = 48 + f * 600
    b.append(f'<rect x="{ox}" y="130" width="440" height="330" rx="12" fill="{C["g2"]}"/>')
    b.append(txt(ox + 24, 168, "5 of 5 sites sent" if after else "4 of 5 sites sent", 16, weight=600))
    for i, (s, t) in enumerate(sites):
        y = 200 + i * 48
        b.append(txt(ox + 24, y + 22, s, 14))
        ux = ox + 330
        if t or after:
            b.append(f'<rect x="{ux}" y="{y+6}" width="{1.9*22:.0f}" height="22" rx="1.3" fill="{C["sky"] if (after and not t) or (i==3 and not after) else C["s400"]}"/>')
            b.append(txt(ux + 54, y + 22, t or "18:41", 12, C["text2"], mono=True))
        else:
            b.append(f'<rect x="{ux+1}" y="{y+7}" width="{1.9*22-2:.0f}" height="20" rx="1.3" fill="none" stroke="{C["coral"]}" stroke-width="1.5" stroke-dasharray="4 3"/>')
            b.append(txt(ux + 54, y + 22, "Not sent yet", 12, C["coral"], mono=True))
    if not after:
        b.append(f'<rect x="{ox+300}" y="420" width="116" height="30" rx="8" fill="{C["ink"]}"/>')
        b.append(txt(ox + 358, 440, "Remind", 13, "#FFFFFF", 600, anchor="middle"))
        b.append(block(ox + 520, 420, 40, C["coral"], "neutral", (-0.9, 0.2), tilt=-4))
        b.append(txt(ox + 520, 446, "leans in", 11, C["s600"], mono=True, anchor="middle"))
    else:
        b.append(block(ox + 520, 420, 40, C["coral"], "pleased", (0, 0)))
        b.append(txt(ox + 520, 446, "settles", 11, C["s600"], mono=True, anchor="middle"))
b.append(txt(48, 500, "Sky in the panel here is the sample day's report from each site: one Sky unit per site that sent, as the data wall rule allows.", 13, C["text2"]))
svg("crew-A-owner.svg", 1220, 530, "\n".join(b), "Klarable crew concept A: owner section, the Chaser outside the panel")

# 6. The eyes are holes: what shows through ---------------------------------------------------------
b = [txt(48, 60, "The eyes are holes.", 28, weight=600),
     txt(48, 90, "Whatever is behind the block is its eyes. On the page that becomes one quiet detail.", 15, C["text2"])]
# a: on white
b.append(block(170, 260, 80, C["s400"], "neutral"))
b.append(txt(70, 320, "On white: as drawn.", 14, weight=600))
# b: passing over the PDF: lines show through the holes
pdf_x = 380
b.append(f'<rect x="{pdf_x}" y="130" width="260" height="170" fill="#FFFFFF" stroke="{C["line"]}"/>')
for i in range(8):
    b.append(f'<rect x="{pdf_x+16}" y="{148+i*18}" width="{220 - (i%3)*40}" height="5" fill="{C["s400"]}"/>')
b.append(block(pdf_x + 130, 280, 80, C["s400"], "focused", (0, 0.5), bed=False))
b.append(txt(pdf_x, 320, "Over the PDF: report lines show", 14, weight=600))
b.append(txt(pdf_x, 340, "through its eyes as it reads.", 14, weight=600))
# c: on a busy ground: the plate
bx = 760
for i in range(14):
    b.append(f'<rect x="{bx+i*28}" y="130" width="22" height="170" fill="{[C["s500"], C["s600"], C["deep"]][i%3]}" opacity="0.7"/>')
b.append(f'<rect x="{bx+100}" y="166" width="190" height="122" rx="10" fill="#FFFFFF"/>')
b.append(block(bx + 195, 262, 56, C["s400"], "neutral"))
b.append(txt(bx, 320, "On photos and dark grounds:", 14, weight=600))
b.append(txt(bx, 340, "the white plate, never filled holes.", 14, weight=600))
svg("crew-A-eyes.svg", 1180, 380, "\n".join(b), "Klarable crew concept A: see-through eyes on three grounds")

# 7. Close: the course complete, the Planner rests, the line runs on --------------------------------
b = [txt(720, 150, "See it on your own sites in 30 minutes.", 40, weight=600, anchor="middle"),
     f'<rect x="602" y="190" width="236" height="48" rx="12" fill="{C["ink"]}"/>',
     txt(720, 220, "Book a 30-minute demo", 15, "#FFFFFF", 600, anchor="middle")]
wsvg, tr = wall(220, 520, 1000, 36, 3, today=True, top_units=6, line_to=1220)
b.append(wsvg)
ux, uy, uw, uh = tr
b.append(block(ux + uw + 60, 520 - 2 * 39.6, 36, C["deep"], "drowsy", (0.7, 0.1)))
b.append(txt(ux + uw + 60, 520 - 2 * 39.6 - 50, "Site closed for the night.", 12, C["text2"], mono=True, anchor="middle"))
svg("crew-A-close.svg", 1440, 580, "\n".join(b), "Klarable crew concept A: the close, Planner resting by the mason's line")

# 8. What the crew never does ----------------------------------------------------------------------
b = [txt(48, 60, "Never.", 28, weight=600),
     txt(48, 90, "Each of these has happened on the live site or in an earlier round.", 15, C["text2"])]


def cross(x, y, w, h):
    return (f'<line x1="{x}" y1="{y}" x2="{x+w}" y2="{y+h}" stroke="{C["coral"]}" stroke-width="3"/>'
            f'<line x1="{x+w}" y1="{y}" x2="{x}" y2="{y+h}" stroke="{C["coral"]}" stroke-width="3"/>')


items = []
# sky crew
items.append((block(0, 0, 50, C["sky"], "neutral"), "A Sky member. Sky is today's unit only."))
# props
items.append((block(0, 0, 50, C["s400"], "neutral") +
              f'<path d="M -40 -50 Q 0 -90 40 -50 Z" fill="{C["sun"]}"/>', "Props: hard hats, cones, sparkles."))
# speech bubble
items.append((block(0, 0, 50, C["s400"], "neutral") +
              f'<rect x="30" y="-110" width="120" height="40" rx="10" fill="#FFFFFF" stroke="{C["s500"]}"/>' +
              txt(90, -84, "I sent it!", 14, anchor="middle"), "Speech, first-person copy, tips."))
# wall of faces
wf = "".join(block(-60 + (i % 3) * 60, -((i // 3) * 33), 30, C["s400"], "neutral", bed=False, flecks=False) for i in range(6))
items.append((wf, "Faces on laid units. A wall of eyes watches."))
# white pill eyes, no pupils
items.append((f'<rect x="-48" y="-50" width="96" height="50" rx="12" fill="{C["sun"]}"/>'
              f'<rect x="-14" y="-40" width="10" height="24" rx="5" fill="#fff"/><rect x="6" y="-40" width="10" height="24" rx="5" fill="#fff"/>',
              "White pill eyes without pupils (Grok Bot)."))
# 3D extrusion
items.append((f'<path d="M -48 -50 l 14 -12 h 96 l -14 12 z" fill="{C["s500"]}"/><path d="M 48 -50 l 14 -12 v 50 l -14 12 z" fill="{C["s600"]}"/>'
              + block(0, 0, 50, C["s400"], "neutral", bed=False), "Extruded 3D sides, gloss, shadow."))
for i, (g, lab) in enumerate(items):
    x = 140 + (i % 3) * 360
    y = 230 + (i // 3) * 200
    b.append(f'<g transform="translate({x},{y})">{g}</g>')
    b.append(cross(x - 70, y - 100, 140, 110))
    b.append(txt(x, y + 40, lab, 13, C["text2"], anchor="middle"))
svg("crew-A-never.svg", 1180, 640, "\n".join(b), "Klarable crew concept A: what the crew never does")
print("ok")
