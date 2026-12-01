# Mascot role: six example compositions showing where the crew goes.
#   python3 build.py   -> svg/*.svg, then *.png at 1600 px wide
# Reuses the R7 block (eyes option 14), wordmark (R5 humanist) and helpers.
# The symbol is a placeholder ("mark TBD"): a separate agent designs it.
import importlib.util, os, subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
R7 = os.path.normpath(os.path.join(HERE, '..', '..', 'concepts', 'R7-eyes-context', 'build.py'))
spec = importlib.util.spec_from_file_location('r7', R7)
r7 = importlib.util.module_from_spec(spec); spec.loader.exec_module(r7)
from_r7 = ('GROUND SKY INK DEEP SUN CORAL LINE CONC BED MUTED FAINT CARD W '
           'fm uid T tw wrap wordmark block expr bed plain burst svg status_bar check tab_icon device '
           'sticker DIE heart shade').split()
globals().update({k: getattr(r7, k) for k in from_r7})
V = r7.VARIANTS['14']

PH = '#DCD5C9'; PH2 = '#CEC6B8'; PH3 = '#BFB6A6'; OK = '#3E8E6A'; WARN = '#C77A1E'


# ---------------------------------------------------------------- placeholders
def mark_tbd(x, y, s, label=True):
    """Neutral placeholder for the symbol: a square, dashed edge, 'mark TBD'."""
    o = [f'<rect x="{fm(x)}" y="{fm(y)}" width="{fm(s)}" height="{fm(s)}" rx="{fm(s*0.16)}" fill="#E9E3D8" '
         f'stroke="{FAINT}" stroke-width="{fm(max(1, s*0.03))}" stroke-dasharray="{fm(s*0.08)} {fm(s*0.06)}"/>']
    if label:
        fs = max(7, s * 0.2)
        o.append(T(x + s / 2, y + s / 2 - fs * 0.05, 'mark', fs, MUTED, 600, anchor='middle'))
        o.append(T(x + s / 2, y + s / 2 + fs * 0.95, 'TBD', fs, MUTED, 600, anchor='middle'))
    return ''.join(o)

def lockup(x, y, cap, fill=INK):
    """Symbol (placeholder) + Humanist wordmark. (x, y) = top-left of symbol."""
    s = cap * 1.9
    wm, w = wordmark(x + s + cap * 0.55, y + s / 2 + cap / 2, cap, fill)
    return mark_tbd(x, y, s) + wm, s + cap * 0.55 + w

def photo(x, y, w, h, label, rx=24):
    """A real-site photo placeholder: warm grey, a concrete frame drawn in tone, a label."""
    cid = uid('c'); pid = uid('p')
    o = [f'<defs><pattern id="{pid}" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
         f'<rect width="22" height="22" fill="{PH}"/><rect width="2" height="22" fill="{PH2}" opacity=".55"/></pattern>'
         f'<clipPath id="{cid}"><rect x="{fm(x)}" y="{fm(y)}" width="{fm(w)}" height="{fm(h)}" rx="{rx}"/></clipPath></defs>',
         f'<g clip-path="url(#{cid})"><rect x="{fm(x)}" y="{fm(y)}" width="{fm(w)}" height="{fm(h)}" fill="url(#{pid})"/>']
    # a building frame: slabs and columns, in tone, with a crane
    gx0 = x + w * 0.16; gx1 = x + w * 0.80; base = y + h * 0.92
    floors = 5; fh = h * 0.13
    for i in range(floors + 1):
        yy = base - i * fh
        o.append(f'<rect x="{fm(gx0)}" y="{fm(yy-7)}" width="{fm(gx1-gx0)}" height="9" fill="{PH3}"/>')
    ncol = 6
    for j in range(ncol):
        cx = gx0 + 8 + j * (gx1 - gx0 - 24) / (ncol - 1)
        o.append(f'<rect x="{fm(cx)}" y="{fm(base - floors*fh)}" width="11" height="{fm(floors*fh)}" fill="{PH3}"/>')
    cx = x + w * 0.88
    o.append(f'<rect x="{fm(cx)}" y="{fm(y + h*0.12)}" width="9" height="{fm(base - y - h*0.12)}" fill="{PH3}"/>')
    o.append(f'<rect x="{fm(x + w*0.50)}" y="{fm(y + h*0.12)}" width="{fm(w*0.46)}" height="7" fill="{PH3}"/>')
    o.append(f'<line x1="{fm(x + w*0.62)}" y1="{fm(y + h*0.12 + 7)}" x2="{fm(x + w*0.62)}" y2="{fm(y + h*0.34)}" stroke="{PH3}" stroke-width="2.5"/>')
    o.append(f'<rect x="{fm(x)}" y="{fm(base)}" width="{fm(w)}" height="{fm(y+h-base)}" fill="{PH2}"/>')
    o.append('</g>')
    lw = tw(label, 14, 600) + 28
    o.append(f'<rect x="{fm(x+20)}" y="{fm(y+20)}" width="{fm(lw)}" height="32" rx="16" fill="#FFFFFF" fill-opacity=".88"/>')
    o.append(T(x + 34, y + 41, label, 14, MUTED, 600))
    return ''.join(o)

def caption(Wd, Hd, level, rule, crew):
    """The band under each example: which level leads, and what the crew does."""
    y = Hd - 76
    o = [f'<rect x="0" y="{y}" width="{Wd}" height="76" fill="#EFE7DA"/>']
    lw = tw(level, 13, 700, ls=0.08) + 28
    o.append(f'<rect x="48" y="{y+24}" width="{fm(lw)}" height="28" rx="14" fill="{INK}"/>')
    o.append(T(62, y + 43, level, 13, '#FFFFFF', 700, ls=0.08))
    o.append(T(48 + lw + 18, y + 44, rule, 19, INK, 600))
    o.append(T(Wd - 48, y + 44, crew, 17, MUTED, 500, anchor='end'))
    return ''.join(o)

def btn(x, y, w, h, label, primary=True, size=17):
    fill, col, st = (DEEP, '#FFFFFF', '') if primary else ('#FFFFFF', INK, f' stroke="{LINE}" stroke-width="1.5"')
    return (f'<rect x="{fm(x)}" y="{fm(y)}" width="{fm(w)}" height="{fm(h)}" rx="{fm(h/2)}" fill="{fill}"{st}/>'
            + T(x + w / 2, y + h / 2 + size * 0.36, label, size, col, 600, anchor='middle'))


# ================================================================ 1. website hero
def hero():
    Wd, Hd = 1600, 1000
    o = []
    lk, _ = lockup(64, 40, 26); o.append(lk)
    nx = 760
    for t in ('Product', 'Customers', 'Pricing', 'About'):
        o.append(T(nx, 75, t, 17, INK, 500)); nx += tw(t, 17, 500) + 44
    o.append(T(1310, 75, 'Sign in', 17, INK, 500))
    o.append(btn(1394, 48, 142, 44, 'Book a demo', size=16))
    # copy
    o.append(T(64, 236, 'KLARABLE FIELD', 14, DEEP, 700, ls=0.12))
    for j, ln in enumerate(['Every site,', 'on the record.']):
        o.append(T(60, 318 + j * 84, ln, 78, INK, 700, 'Inter Display', ls=-0.03))
    for j, ln in enumerate(['Daily site reports your engineers send before', 'they leave, and your owners read before anyone', 'asks. Built for contractors in Egypt and the Gulf.']):
        o.append(T(64, 474 + j * 32, ln, 21, MUTED))
    o.append(btn(64, 600, 196, 56, 'Book a demo'))
    o.append(btn(276, 600, 214, 56, 'See a real report', primary=False))
    # proof strip
    o.append(T(64, 760, 'Trusted on sites in New Cairo, 6th of October and Riyadh', 15, FAINT, 600))
    for i in range(4):
        o.append(f'<rect x="{64 + i*128}" y="784" width="108" height="34" rx="6" fill="#ECE5D9"/>')
        o.append(T(64 + i * 128 + 54, 806, 'client', 12, FAINT, 600, anchor='middle'))
    # the real site leads the right side
    px, py, pw, ph = 700, 140, 836, 700
    o.append(photo(px, py, pw, ph, 'Photo: a real site, Level 4 pour, 7:10 am'))
    # one product card over the photo; the crew is tiny, inside it, at the success moment
    cx, cy, cw, chh = 1176, 690, 320, 122
    o.append(f'<rect x="{cx+4}" y="{cy+10}" width="{cw}" height="{chh}" rx="20" fill="{INK}" opacity=".10"/>')
    o.append(f'<rect x="{cx}" y="{cy}" width="{cw}" height="{chh}" rx="20" fill="{CARD}"/>')
    o.append(bed(cx + 46, cy + 62, 24))
    o.append(block(V, cx + 46, cy + 62, 24, expr(V, 'pleased')))
    o.append(T(cx + 86, cy + 44, 'Report sent, 5:42 pm', 17, INK, 600))
    o.append(T(cx + 86, cy + 68, 'Tower B · Level 4', 14, MUTED))
    o.append(f'<line x1="{cx+22}" y1="{cy+84}" x2="{cx+cw-22}" y2="{cy+84}" stroke="{LINE}" stroke-width="1.5"/>')
    o.append(check(cx + 32, cy + 101, 8, True))
    o.append(T(cx + 48, cy + 106, 'Read by the owner at 6:03 pm', 13.5, INK, 500))
    o.append(caption(Wd, Hd, 'LEVEL 1  IDENTITY', 'The wordmark, the mark and a real site lead.',
                     'Crew: tiny, inside one product card. Never the hero.'))
    return svg(Wd, Hd, ''.join(o))


# ================================================================ 2. sales deck cover
def deck():
    Wd, Hd = 1600, 976   # a 16:9 slide (1600 x 900) plus the caption band
    o = []
    o.append(f'<rect x="0" y="0" width="1600" height="900" fill="{GROUND}"/>')
    lk, _ = lockup(80, 72, 28); o.append(lk)
    o.append(T(80, 330, 'PROPOSAL', 15, DEEP, 700, ls=0.14))
    for j, ln in enumerate(['Daily site reports', 'for Nile Contracting']):
        o.append(T(76, 410 + j * 82, ln, 70, INK, 700, 'Inter Display', ls=-0.03))
    o.append(T(80, 560, 'Klarable Field: rollout for 6 sites, 140 site staff', 22, MUTED))
    o.append(f'<rect x="80" y="752" width="560" height="1.5" fill="{LINE}"/>')
    o.append(T(80, 792, 'Prepared for Eng. Tarek Fouad, Managing Director', 16, INK, 600))
    o.append(T(80, 820, 'Omar Sadek and Mohammed Shoukry · December 2026', 16, MUTED))
    o.append(photo(900, 0, 700, 900, 'Photo: the customer\'s own site', rx=0))
    o.append(f'<rect x="896" y="0" width="8" height="900" fill="{SKY}"/>')
    o.append(T(1540, 860, 'Confidential', 13, '#FFFFFF', 600, anchor='end'))
    o.append(caption(Wd, Hd, 'LEVEL 1  IDENTITY', 'Cover of a deck a buyer forwards: identity only.',
                     'Crew: none. It may appear inside, on a product slide.'))
    return svg(Wd, Hd, ''.join(o))


# ================================================================ 3. owner's dashboard
def dashboard():
    Wd, Hd = 1600, 1000
    o = []
    # sidebar
    o.append(f'<rect x="0" y="0" width="248" height="{Hd-76}" fill="#F1EBE0"/>')
    o.append(mark_tbd(28, 28, 40)); o.append(wordmark(80, 57, 19, INK)[0])
    items = ['Overview', 'Sites', 'Reports', 'Deliveries', 'Sign-offs', 'People', 'Settings']
    for i, it in enumerate(items):
        y = 132 + i * 46
        if i == 0:
            o.append(f'<rect x="16" y="{y-26}" width="216" height="40" rx="10" fill="#FFFFFF"/>')
        o.append(T(36, y, it, 16, INK if i == 0 else MUTED, 600 if i == 0 else 500))
    # header
    o.append(T(296, 82, 'Overview', 36, INK, 700, 'Inter Display', ls=-0.02))
    o.append(T(296, 114, 'Monday 30 November · 9 active sites', 17, MUTED))
    o.append(btn(1320, 52, 232, 46, 'Export for the board', primary=False, size=15))
    # KPIs
    kpis = [('Reports in today', '9 of 9', 'All sent by 6:10 pm', OK),
            ('Sites on schedule', '7 of 9', '2 late: Tower B, Villa 12', WARN),
            ('Spend this month', 'EGP 14.2 M', '91% of plan', MUTED),
            ('Open sign-offs', '4', 'Oldest: 3 days', MUTED)]
    kw = (1552 - 296 - 3 * 20) / 4
    for i, (lab, val, sub, col) in enumerate(kpis):
        x = 296 + i * (kw + 20)
        o.append(f'<rect x="{fm(x)}" y="150" width="{fm(kw)}" height="148" rx="18" fill="{CARD}" stroke="{LINE}" stroke-width="1.5"/>')
        o.append(T(x + 24, 190, lab, 15, MUTED, 600))
        o.append(T(x + 24, 246, val, 40, INK, 700, 'Inter Display', ls=-0.02))
        if col != MUTED:
            o.append(f'<circle cx="{fm(x+30)}" cy="273" r="5" fill="{col}"/>')
            o.append(T(x + 42, 278, sub, 14, INK, 500))
        else:
            o.append(T(x + 24, 278, sub, 14, MUTED, 500))
    # chart: concrete poured per week, against plan
    o.append(f'<rect x="296" y="320" width="760" height="580" rx="18" fill="{CARD}" stroke="{LINE}" stroke-width="1.5"/>')
    o.append(T(324, 362, 'Concrete poured, m³ per week', 18, INK, 600))
    o.append(T(324, 388, 'All sites · last 10 weeks', 14, MUTED))
    base = 840; top = 430; vals = [410, 520, 480, 610, 590, 640, 560, 700, 735, 690]; plan = 600
    mx = 800
    for k in range(5):
        yy = base - (base - top) * k / 4
        o.append(f'<line x1="364" y1="{fm(yy)}" x2="1028" y2="{fm(yy)}" stroke="{LINE}" stroke-width="1"/>')
        o.append(T(352, yy + 5, str(int(mx * k / 4)), 12, FAINT, 500, anchor='end'))
    bw = 44; step = 66
    for i, val in enumerate(vals):
        h = (base - top) * val / mx; x = 384 + i * step
        o.append(f'<rect x="{x}" y="{fm(base-h)}" width="{bw}" height="{fm(h)}" rx="6" fill="{SKY if i < 9 else DEEP}"/>')
        o.append(T(x + bw / 2, base + 24, f'W{38+i}', 12, FAINT, 500, anchor='middle'))
    py = base - (base - top) * plan / mx
    o.append(f'<line x1="364" y1="{fm(py)}" x2="1028" y2="{fm(py)}" stroke="{INK}" stroke-width="2" stroke-dasharray="6 6"/>')
    o.append(f'<rect x="368" y="{fm(py-30)}" width="76" height="22" rx="11" fill="{CARD}"/>')
    o.append(T(376, py - 14, 'Plan 600', 13, INK, 600))
    # site table
    o.append(f'<rect x="1076" y="320" width="476" height="580" rx="18" fill="{CARD}" stroke="{LINE}" stroke-width="1.5"/>')
    o.append(T(1104, 362, 'Sites', 18, INK, 600))
    o.append(T(1524, 362, 'Report', 13, FAINT, 600, anchor='end'))
    o.append(T(1420, 362, 'Progress', 13, FAINT, 600, anchor='end'))
    sites = [('Tower B, New Cairo', 62, WARN), ('Villa 12, Sheikh Zayed', 38, WARN), ('Mall extension, 6th Oct', 81, OK),
             ('Warehouse 3, Sokhna', 55, OK), ('Clinic, Maadi', 92, OK), ('Riyadh office fit-out', 24, OK),
             ('School, Obour', 47, OK), ('Pump house, Badr', 70, OK), ('Towers C-D, New Capital', 12, OK)]
    for i, (nm, pct, col) in enumerate(sites):
        y = 404 + i * 54
        o.append(f'<line x1="1104" y1="{y-30}" x2="1524" y2="{y-30}" stroke="{LINE}" stroke-width="1"/>')
        o.append(f'<circle cx="1110" cy="{y-5}" r="5" fill="{col}"/>')
        o.append(T(1124, y, nm, 15, INK, 500))
        o.append(T(1420, y, f'{pct}%', 15, INK, 600, anchor='end'))
        o.append(check(1512, y - 5, 10, True))
    o.append(caption(Wd, Hd, 'LEVEL 2  PRODUCT, NO CREW', "The owner's dashboard: numbers first, nothing else.",
                     'Crew: never. No faces on KPIs, money or tables.'))
    return svg(Wd, Hd, ''.join(o))


# ================================================================ 4. foreman's daily report flow
def scr_head(title, sub):
    o = [f'<rect width="390" height="844" fill="#FBF8F3"/>', status_bar()]
    o.append(mark_tbd(24, 76, 26, label=False))
    o.append(T(60, 95, 'Tower B, New Cairo', 16, INK, 600))
    o.append(f'<circle cx="352" cy="90" r="17" fill="{shade(SUN, 0.55)}"/>' + T(352, 95.5, 'KM', 13, INK, 600, anchor='middle'))
    o.append(T(24, 160, title, 32, INK, 700, 'Inter Display', ls=-0.02))
    o.append(T(24, 188, sub, 15, MUTED))
    return o

def scr_fill():
    o = scr_head('Daily report', 'Level 4 · Monday 30 November')
    rows = [('Concrete', '24 m³ poured', True), ('Crew', '18 on site', True), ('Deliveries', '2 logged', True),
            ('Photos', '31 taken', True), ('Sign-off', 'Eng. Hany, 4:05 pm', True), ('Issues', 'None today', True)]
    o.append(f'<rect x="16" y="214" width="358" height="{len(rows)*62}" rx="18" fill="#FFFFFF" stroke="{LINE}" stroke-width="1"/>')
    for i, (a, b, d) in enumerate(rows):
        y = 214 + i * 62
        if i: o.append(f'<line x1="56" y1="{y}" x2="374" y2="{y}" stroke="{LINE}" stroke-width="1"/>')
        o.append(check(38, y + 31, 11, d))
        o.append(T(60, y + 37, a, 16, INK, 600))
        o.append(T(354, y + 37, b, 15, MUTED, 500, anchor='end'))
    o.append(T(24, 640, 'Goes to', 13, FAINT, 600, ls=0.04))
    o.append(T(24, 664, 'Eng. Tarek (owner), Eng. Hany, Office', 15, INK, 500))
    o.append(f'<rect x="16" y="760" width="358" height="54" rx="27" fill="{DEEP}"/>')
    o.append(T(195, 792.5, 'Send the report', 17, '#fff', 600, anchor='middle'))
    o.append(f'<rect x="128" y="831" width="134" height="5" rx="2.5" fill="{INK}"/>')
    return ''.join(o)

def scr_sent():
    o = [f'<rect width="390" height="844" fill="#FBF8F3"/>', status_bar()]
    # the success moment: one block, small, with a short celebration
    Hb = 62; cx = 195; yb = 262
    o.append(burst(cx, yb - Hb * 0.62, Hb, k=0.78))
    o.append(bed(cx, yb, Hb))
    o.append(block(V, cx, yb, Hb, expr(V, 'done'), rot=-4, lift=0.12))
    o.append(T(195, 344, 'Sent. All on record.', 30, INK, 700, 'Inter Display', anchor='middle', ls=-0.02))
    o.append(T(195, 372, 'To 3 people at 5:42 pm.', 16, MUTED, anchor='middle'))
    stats = [('18', 'on site'), ('24 m³', 'poured'), ('31', 'photos')]
    sw = (358 - 16) / 3
    for j, (n, lab) in enumerate(stats):
        x = 16 + j * (sw + 8)
        o.append(f'<rect x="{fm(x)}" y="408" width="{fm(sw)}" height="86" rx="18" fill="#fff" stroke="{LINE}" stroke-width="1"/>')
        o.append(T(x + sw / 2, 448, n, 28, INK, 700, 'Inter Display', anchor='middle', ls=-0.02))
        o.append(T(x + sw / 2, 473, lab, 13.5, MUTED, 500, anchor='middle'))
    o.append(f'<rect x="16" y="512" width="358" height="92" rx="18" fill="{shade(SUN, 0.80)}"/>')
    o.append(T(36, 542, 'TOMORROW', 12, '#8A5A0B', 600, ls=0.06))
    o.append(T(36, 568, 'Pour on Level 5 at 7:00 am', 17, INK, 600))
    o.append(T(36, 590, 'Crew of 22 · pump booked', 14, MUTED))
    o.append(T(24, 646, 'READ BY', 12, FAINT, 600, ls=0.06))
    for j, (nm, t) in enumerate([('Eng. Tarek, owner', '6:03 pm'), ('Eng. Hany, site engineer', '5:50 pm'), ('Office', 'not yet')]):
        y = 676 + j * 26
        o.append(T(24, y, nm, 14.5, INK, 500)); o.append(T(366, y, t, 14, MUTED if t != 'not yet' else FAINT, 500, anchor='end'))
    o.append(f'<rect x="16" y="760" width="358" height="54" rx="27" fill="#FFFFFF" stroke="{LINE}" stroke-width="1.5"/>')
    o.append(T(195, 792.5, 'View the report', 17, INK, 600, anchor='middle'))
    o.append(f'<rect x="128" y="831" width="134" height="5" rx="2.5" fill="{INK}"/>')
    return ''.join(o)

def scr_today():
    o = scr_head('Today', 'Level 4 · 3 of 6 sections in')
    tasks = [('Log cement delivery', '8:10 am', True), ('Mark attendance', '18 on site', True),
             ('Rebar photos, Level 4', '12 photos', True), ('Sign-off from Eng. Hany', 'Asked 2:15 pm', False),
             ('Deliveries after noon', '1 expected', False), ('Send the daily report', 'Due 6:00 pm', False)]
    o.append(f'<rect x="16" y="214" width="358" height="{len(tasks)*62}" rx="18" fill="#FFFFFF" stroke="{LINE}" stroke-width="1"/>')
    for i, (a, b, d) in enumerate(tasks):
        y = 214 + i * 62
        if i: o.append(f'<line x1="56" y1="{y}" x2="374" y2="{y}" stroke="{LINE}" stroke-width="1"/>')
        o.append(check(38, y + 31, 11, d))
        o.append(T(60, y + 37, a, 15.5, INK if not d else MUTED, 500))
        o.append(T(354, y + 37, b, 13.5, DEEP if not d else FAINT, 500, anchor='end'))
    o.append(f'<rect x="16" y="628" width="358" height="8" rx="4" fill="{shade(SKY,0.65)}"/>')
    o.append(f'<rect x="16" y="628" width="179" height="8" rx="4" fill="{DEEP}"/>')
    o.append(T(16, 660, '3 of 6 in · ready by 5:30 pm', 14, MUTED, 500))
    o.append(f'<rect x="16" y="688" width="358" height="48" rx="14" fill="#FFFFFF" stroke="{LINE}" stroke-width="1"/>')
    o.append(T(32, 718, 'Next: slab inspection', 15, INK, 600)); o.append(T(358, 718, '3:00 pm', 14, DEEP, 600, anchor='end'))
    o.append(f'<line x1="0" y1="752" x2="390" y2="752" stroke="{LINE}"/>')
    for i, k in enumerate(['today', 'sites', 'reports', 'crew']):
        cx = 49 + i * 97
        col = DEEP if i == 0 else FAINT
        o.append(tab_icon(k, cx, 784, col))
        o.append(T(cx, 818, k.capitalize(), 11, col, 600, anchor='middle'))
    return ''.join(o)

def foreman():
    Wd, Hd = 1600, 1076
    o = []
    s = 0.98; pw = 418 * s; gap = 70
    x0 = (Wd - 3 * pw - 2 * gap) / 2
    labels = [('Today', 'Working: no crew. Fast and calm.'), ('Daily report', 'Checking the record: no crew.'),
              ('Sent', 'The success moment: one block, small.')]
    for i, scr in enumerate((scr_today(), scr_fill(), scr_sent())):
        x = x0 + i * (pw + gap)
        o.append(device(scr, x, 30, s))
        o.append(T(x + pw / 2, 930, labels[i][0], 22, INK, 600, 'Inter Display', anchor='middle'))
        o.append(T(x + pw / 2, 960, labels[i][1], 16, MUTED, anchor='middle'))
    o.append(caption(Wd, Hd, 'LEVEL 2  PRODUCT', "The site team's daily report flow.",
                     'Crew: one block, 62 pt, "done", only on Sent.'))
    return svg(Wd, Hd, ''.join(o))


# ================================================================ 5. onboarding
def onboarding():
    Wd, Hd = 1600, 1000
    o = []
    bx, by, bw, bh = 64, 40, 1472, 840
    o.append(f'<rect x="{bx+6}" y="{by+16}" width="{bw}" height="{bh}" rx="20" fill="{INK}" opacity=".08"/>')
    o.append(f'<rect x="{bx}" y="{by}" width="{bw}" height="{bh}" rx="20" fill="#FFFFFF" stroke="{LINE}" stroke-width="1.5"/>')
    o.append(f'<path d="M{bx} {by+52}h{bw}" stroke="{LINE}" stroke-width="1.5"/>')
    for i, c in enumerate(('#E6DED2', '#E6DED2', '#E6DED2')):
        o.append(f'<circle cx="{bx+28+i*22}" cy="{by+26}" r="6.5" fill="{c}"/>')
    o.append(f'<rect x="{bx+520}" y="{by+12}" width="432" height="28" rx="14" fill="#F4EFE7"/>')
    o.append(T(bx + 736, by + 31, 'app.klarable.com/setup', 13, MUTED, 500, anchor='middle'))
    # left rail: steps
    lx = bx; ly = by + 52
    o.append(f'<rect x="{lx}" y="{ly}" width="400" height="{bh-52}" fill="#FBF8F3"/>')
    o.append(f'<rect x="{lx}" y="{by+bh-20}" width="400" height="20" fill="#FBF8F3"/>')
    o.append(mark_tbd(lx + 40, ly + 40, 40)); o.append(wordmark(lx + 92, ly + 69, 19, INK)[0])
    o.append(T(lx + 40, ly + 160, 'Set up your first site', 26, INK, 700, 'Inter Display', ls=-0.02))
    o.append(T(lx + 40, ly + 190, 'About 4 minutes. You can change it later.', 15, MUTED))
    steps = [('Your company', 'Nile Contracting', 'done'), ('Your first site', 'Name, location, levels', 'now'),
             ('Your site team', 'Engineers and foremen', 'next'), ('Who reads the report', 'Owner, office, consultant', 'next')]
    for i, (a, b, st) in enumerate(steps):
        y = ly + 250 + i * 86
        if st == 'done':
            o.append(check(lx + 54, y, 14, True))
        elif st == 'now':
            o.append(f'<circle cx="{lx+54}" cy="{y}" r="14" fill="#FFFFFF" stroke="{DEEP}" stroke-width="3"/>'
                     + T(lx + 54, y + 5, str(i + 1), 14, DEEP, 700, anchor='middle'))
        else:
            o.append(f'<circle cx="{lx+54}" cy="{y}" r="13" fill="none" stroke="#B9BFC9" stroke-width="1.8"/>'
                     + T(lx + 54, y + 5, str(i + 1), 13, FAINT, 600, anchor='middle'))
        if i < 3:
            o.append(f'<line x1="{lx+54}" y1="{y+20}" x2="{lx+54}" y2="{y+66}" stroke="{LINE}" stroke-width="2"/>')
        o.append(T(lx + 84, y - 2, a, 17, INK if st != 'next' else MUTED, 600))
        o.append(T(lx + 84, y + 21, b, 14, MUTED))
    # main: the form
    mx = bx + 480; my = by + 52
    o.append(T(mx, my + 92, 'STEP 2 OF 4', 13, DEEP, 700, ls=0.1))
    o.append(T(mx, my + 140, 'Your first site', 40, INK, 700, 'Inter Display', ls=-0.02))
    o.append(T(mx, my + 176, 'Your site team will report against this every day.', 18, MUTED))
    fields = [('Site name', 'Tower B'), ('Location', 'New Cairo, 5th Settlement'), ('Levels', 'B1, G, 1 to 12'),
              ('Report due by', '6:00 pm, Saturday to Thursday')]
    fw = 560
    for i, (lab, val) in enumerate(fields):
        y = my + 230 + i * 96
        o.append(T(mx, y, lab, 14, INK, 600))
        o.append(f'<rect x="{mx}" y="{y+12}" width="{fw}" height="50" rx="12" fill="#FFFFFF" stroke="{LINE}" stroke-width="1.5"/>')
        o.append(T(mx + 18, y + 44, val, 16, INK, 500))
    o.append(btn(mx, my + 640, 170, 52, 'Continue'))
    o.append(T(mx + 196, my + 672, 'Back', 16, MUTED, 600))
    # the one crew block, small, in a side note
    nx = mx + fw + 48; ny = my + 230; nw = bx + bw - 48 - nx
    o.append(f'<rect x="{nx}" y="{ny-20}" width="{nw}" height="220" rx="18" fill="{shade(SKY,0.82)}"/>')
    Hb = 40
    o.append(bed(nx + 28 + W * Hb / 2, ny + 50, Hb, joint=None))
    o.append(block(V, nx + 28 + W * Hb / 2, ny + 50, Hb, expr(V, 'focused', 1), body=r7.CONC))
    o.append(T(nx + 28, ny + 108, 'What your team sees', 16, INK, 600))
    for j, ln in enumerate(wrap('A short checklist at 7:00 am, a reminder at 5:30 pm, and the report goes out when they press Send.', 14.5, nw - 56)):
        o.append(T(nx + 28, ny + 134 + j * 21, ln, 14.5, MUTED))
    o.append(caption(Wd, Hd, 'LEVEL 2  PRODUCT', 'Onboarding: the form leads.',
                     'Crew: one block, 40 pt, "focused", in a side note.'))
    return svg(Wd, Hd, ''.join(o))


# ================================================================ 6. WhatsApp stickers
def chat_screen():
    o = [f'<rect width="390" height="844" fill="#EFE8DC"/>', status_bar()]
    o.append(f'<rect x="0" y="52" width="390" height="70" fill="#F8F4ED"/>')
    o.append(f'<path d="M22 87l8-8M22 87l8 8" stroke="{INK}" stroke-width="2.4" stroke-linecap="round"/>')
    o.append(f'<circle cx="62" cy="87" r="19" fill="{shade(SKY,0.5)}"/>' + T(62, 92.5, 'TB', 13, INK, 700, anchor='middle'))
    o.append(T(92, 84, 'Tower B site', 17, INK, 600))
    o.append(T(92, 104, 'Hany, Karim, Mostafa, You', 13, MUTED))
    def bub(y, who, txt, me=False, h=52):
        w = tw(txt, 15) + 32
        x = 374 - w if me else 16
        o.append(f'<rect x="{fm(x)}" y="{y}" width="{fm(w)}" height="{h}" rx="14" fill="{"#DCEBF7" if me else "#FFFFFF"}"/>')
        if who: o.append(T(x + 16, y + 20, who, 12, DEEP, 700))
        o.append(T(x + 16, y + (40 if who else 32), txt, 15, INK))
    bub(144, 'Eng. Hany', 'Pour on Level 5 moved to 7:00 am.')
    bub(208, 'Karim (foreman)', 'Pump confirmed. 22 on site.')
    # sticker reply from me
    o.append(f'<g transform="translate(286 360) scale(0.62) rotate(2.5)" filter="url(#die)">{sticker(V, "onit")}</g>')
    bub(436, None, 'Report sent, 5:42 pm.', me=True, h=44)
    bub(494, 'Eng. Hany', 'Thanks, all clear.')
    o.append(f'<g transform="translate(104 650) scale(0.6) rotate(-2.5)" filter="url(#die)">{sticker(V, "thanks")}</g>')
    o.append(f'<rect x="0" y="764" width="390" height="80" fill="#F8F4ED"/>')
    o.append(f'<rect x="14" y="776" width="306" height="44" rx="22" fill="#FFFFFF"/>')
    o.append(T(36, 804, 'Message', 15, FAINT))
    o.append(f'<circle cx="350" cy="798" r="22" fill="{DEEP}"/>'
             f'<path d="M341 798h16M351 791l7 7-7 7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>')
    return ''.join(o)

def stickers():
    Wd, Hd = 1600, 1076
    o = []
    s = 0.98; pw = 418 * s
    o.append(device(chat_screen(), 96, 30, s))
    o.append(T(560, 128, 'Stickers for the site group', 44, INK, 700, 'Inter Display', ls=-0.02))
    o.append(T(564, 168, 'The crew leads here: informal, chosen by the user, never sent by Klarable.', 18, MUTED))
    kinds = ['tea', 'onit', 'sent', 'solid', 'thanks', 'off']
    rots = [-3, 2.5, -2, 2, -2.5, 3]
    for i, k in enumerate(kinds):
        c, r = i % 3, i // 3
        cx = 720 + c * 330; cy = 330 + r * 340
        o.append(f'<g transform="translate({cx} {cy}) scale(0.86) rotate({rots[i]})" filter="url(#die)">{sticker(V, k)}</g>')
    o.append(wordmark(1536, 960, 22, MUTED, 'end')[0])
    o.append(caption(Wd, Hd, 'LEVEL 3  MARKETING', 'WhatsApp stickers: the crew can lead.',
                     'Short lines, work humour. No logo on the sticker.'))
    return svg(Wd, Hd, ''.join(o), defs=DIE)


# ================================================================ run
DOCS = {'01-website-hero': hero, '02-deck-cover': deck, '03-owner-dashboard': dashboard,
        '04-foreman-report': foreman, '05-onboarding': onboarding, '06-whatsapp-stickers': stickers}

if __name__ == '__main__':
    sd = os.path.join(HERE, 'svg'); os.makedirs(sd, exist_ok=True)
    for name, fn in DOCS.items():
        open(os.path.join(sd, name + '.svg'), 'w').write(fn())
    subprocess.run(['node', r7.RENDER, '--dir', sd, HERE, '1'], check=True)
