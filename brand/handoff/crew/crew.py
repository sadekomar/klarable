#!/usr/bin/env python3
"""The crew block: the one canonical drawing (R14).

Every crew file in the handoff (poses, members, stickers, examples, motion colours)
is drawn from this module. Nothing else draws the crew.

The crew block IS the wall's unit (device/README.md, R14):
  body      1.90 x 1.00 H, the course unit's ratio, on the same stone-400 face (concrete
            grey) as the wall's second batch. Corners 0.20 H top / 0.08 H foot, circular, the exact outline the
            wall itself uses below h 32. At h >= 32 the wall sharpens to 0.06 / 0.03; the
            crew alone keeps 0.20 / 0.08, because it is a character, not masonry.
  bed       the wall's mortar: stone-500, 0.10 H (min 1.5 px), flush under the block, no
            gap, no groove, no lip (as every course in the R13 wall).
  eyes      HOLES through the block, like a concrete block's cores (taste.md, 30 Nov evening:
            "the eyes were just supposed to be passthrough"). Cut out of the body path (one
            compound path, fill-rule evenodd), so SVG and PNG are truly transparent there and
            whatever is behind the block shows through. No fill in the eye, ever.
            Shape: option 14 exactly: tall arches w 0.38, h 0.54, gap 0.10 (close-set), base at
            -0.22, flat upper lid at 0.18 of the arch. At rest the hole is drawn directly
            (hand-corrected in R14): flat top with 0.04 H corners, straight sides tapering to
            0.92, 0.084 H foot corners. Expressions change the hole itself (lids cut its top,
            happy cheeks cut its foot into arches, asleep leaves a slit).
            Plain round ink pupil, 55% of the hole width, centred in the hole at rest, no
            highlight; the only thing drawn inside the hole.
  texture   three fixed aggregate flecks in stone-500, opaque, only at H >= 40.
Rendering: flat, opaque token fills only. No gradients, gloss, lip, foot band or shadow.
"""
import json, math, os

import pathops

HERE = os.path.dirname(os.path.abspath(__file__))
_TOK = json.load(open(os.path.join(HERE, '..', 'tokens', 'tokens.json')))


def tok(path):
    node = _TOK
    for p in path.split('.'):
        node = node[p]
    v = node['$value']
    return tok(v[1:-1]) if v.startswith('{') else v.upper()


CONC = tok('color.stone.400')          # the wall's batch-2 face (crew.concrete #CFC3B1 retired in R14)
BED = tok('color.stone.500')           # the wall's mortar
FLECK = tok('color.stone.500')
CORE = None   # the eyes are holes: no core colour exists (crew.core tokens removed in v1.2)
PUPIL = tok('crew.pupil')
SUN = tok('color.sun.300'); CORAL = tok('color.coral.500'); SKY = tok('color.sky.400')
DEEP = tok('color.sky.700'); INK = tok('color.ink.900'); WHITE = tok('color.white')
SURFACE = tok('role.surface'); STONE = tok('color.stone.400'); STONE3 = tok('color.stone.300')
STONE6 = tok('color.stone.600')
MEMBERS = {   # name: (body, core); core is always None: the eyes are holes
    'closer': (CONC, None),
    'counter': (tok('crew.counter'), None),
    'planner': (tok('crew.planner'), None),
    'chaser': (tok('crew.chaser'), None),
}

W = 1.90; R_TOP = 0.20; R_BOT = 0.08          # the crew's corners, at every size
WALL_TOP, WALL_BOT = 0.06, 0.03                # the wall's corners at h >= 32 (below h 32: 0.20 / 0.08)
BED_T = 0.10                                   # mortar bed, = the wall's 0.10 h joint
EYE14 = dict(w=0.38, h=0.54, gap=0.10, yb=-0.22, pr=0.55, lid=0.18, rt=0.50, rb=0.22, taper=0.92)
EYE_TOP_R = 0.04                               # corner where the resting lid meets the arch's side


def fm(n):
    return f'{n:.4f}'.rstrip('0').rstrip('.') if abs(n) > 1e-9 else '0'


_id = ['kl-crew-', 0]


def uid(p):
    _id[1] += 1
    return f'{_id[0]}{p}{_id[1]}'


def reset_ids(prefix):
    _id[0] = prefix; _id[1] = 0


# ---------------------------------------------------------------- shapes
def rpath(pts, rads, smooth=0.0):
    """Rounded polygon, one radius per vertex. smooth > 0 starts each corner earlier
    (by 1 + smooth) with longer handles: a continuous corner, as on an iPhone icon."""
    m = len(pts); out = []
    for i in range(m):
        v, pv, nx, r = pts[i], pts[i - 1], pts[(i + 1) % m], rads[i]
        def towards(a, b, dist):
            dx, dy = b[0] - a[0], b[1] - a[1]; L = math.hypot(dx, dy) or 1
            dist = min(dist, L / 2); return (a[0] + dx / L * dist, a[1] + dy / L * dist)
        a = towards(v, pv, r * (1 + smooth)); b = towards(v, nx, r * (1 + smooth))
        k = 0.5523 + 0.25 * smooth
        c1 = (a[0] + (v[0] - a[0]) * k, a[1] + (v[1] - a[1]) * k)
        c2 = (b[0] + (v[0] - b[0]) * k, b[1] + (v[1] - b[1]) * k)
        out.append(('M' if i == 0 else 'L') + f'{fm(a[0])} {fm(a[1])}')
        out.append(f'C{fm(c1[0])} {fm(c1[1])} {fm(c2[0])} {fm(c2[1])} {fm(b[0])} {fm(b[1])}')
    return ''.join(out) + 'Z'


def unit_d(x, y, w, h, rt, rb):
    """One laid unit, top-left at (x, y): the wall's own outline (R13 lib unitPath),
    circular corners rt (top) and rb (foot), as fractions of h."""
    rt = min(rt * h, w / 2); rb = min(rb * h, w / 2)
    return (f'M{fm(x + rt)} {fm(y)}H{fm(x + w - rt)}A{fm(rt)} {fm(rt)} 0 0 1 {fm(x + w)} {fm(y + rt)}'
            f'V{fm(y + h - rb)}A{fm(rb)} {fm(rb)} 0 0 1 {fm(x + w - rb)} {fm(y + h)}H{fm(x + rb)}'
            f'A{fm(rb)} {fm(rb)} 0 0 1 {fm(x)} {fm(y + h - rb)}V{fm(y + rt)}A{fm(rt)} {fm(rt)} 0 0 1 {fm(x + rt)} {fm(y)}Z')


def body_d(w=W):
    return unit_d(-w / 2, -1, w, 1, R_TOP, R_BOT)


BODY_D = body_d()

# aggregate: three fixed flecks (x, y, r), clear of the eyes and the corners
FLECKS = [(-0.64, -0.78, 0.026), (0.70, -0.34, 0.022), (0.34, -0.86, 0.017)]


def expr(name, look=1):
    """Expressions, built on option 14's resting lid (0.18). Same table as R7."""
    L0 = EYE14['lid']
    return {
        'neutral': {},
        'focused': dict(lid=L0 + 0.14, px=0.62 * look, py=0.35, tilt=0.18),
        'thinking': dict(lid=0.0, lidL=0.12 if look > 0 else 0.0, lidR=0.0 if look > 0 else 0.12,
                         px=0.55 * look, py=-1.0),
        'pleased': dict(lid=0.0, cheek=0.32),
        'done': dict(lid=0.0, cheek=0.62),
        'asleep': dict(lid=0.84, tilt=-0.25),
        'drowsy': dict(lid=L0 + 0.22, tilt=-0.15, py=0.2),
    }[name]


# ---------------------------------------------------------------- holes (pathops booleans)
_K = 0.5523


def _pp_rpoly(pts, rads):
    """rpath() as a pathops Path (same corners, smooth = 0)."""
    m = len(pts); q = pathops.Path()
    def towards(a, b, dist):
        dx, dy = b[0] - a[0], b[1] - a[1]; L = math.hypot(dx, dy) or 1
        dist = min(dist, L / 2); return (a[0] + dx / L * dist, a[1] + dy / L * dist)
    for i in range(m):
        v, pv, nx, r = pts[i], pts[i - 1], pts[(i + 1) % m], rads[i]
        a = towards(v, pv, r); b = towards(v, nx, r)
        (q.moveTo if i == 0 else q.lineTo)(*a)
        q.cubicTo(a[0] + (v[0] - a[0]) * _K, a[1] + (v[1] - a[1]) * _K,
                  b[0] + (v[0] - b[0]) * _K, b[1] + (v[1] - b[1]) * _K, *b)
    q.close(); return q


def _pp_poly(pts):
    q = pathops.Path(); q.moveTo(*pts[0])
    for pt in pts[1:]:
        q.lineTo(*pt)
    q.close(); return q


def _pp_ellipse(cx, cy, rx, ry):
    q = pathops.Path(); k = _K
    q.moveTo(cx + rx, cy)
    q.cubicTo(cx + rx, cy + ry * k, cx + rx * k, cy + ry, cx, cy + ry)
    q.cubicTo(cx - rx * k, cy + ry, cx - rx, cy + ry * k, cx - rx, cy)
    q.cubicTo(cx - rx, cy - ry * k, cx - rx * k, cy - ry, cx, cy - ry)
    q.cubicTo(cx + rx * k, cy - ry, cx + rx, cy - ry * k, cx + rx, cy)
    q.close(); return q


def _op(a, b, op):
    return pathops.op(a, b, getattr(pathops.PathOp, op))


def _d(q):
    out = []
    for verb, pts in q.segments:
        if verb == 'moveTo': out.append(f'M{fm(pts[0][0])} {fm(pts[0][1])}')
        elif verb == 'lineTo': out.append(f'L{fm(pts[0][0])} {fm(pts[0][1])}')
        elif verb == 'curveTo': out.append('C' + ' '.join(f'{fm(x)} {fm(y)}' for x, y in pts))
        elif verb == 'qCurveTo': out.append('Q' + ' '.join(f'{fm(x)} {fm(y)}' for x, y in pts))
        elif verb == 'closePath': out.append('Z')
    return ''.join(out)


def _area(q):
    try:
        return abs(q.area)
    except Exception:
        return 0.0


BODY_PP = _pp_rpoly([(-W / 2, -1), (W / 2, -1), (W / 2, 0), (-W / 2, 0)], [R_TOP, R_TOP, R_BOT, R_BOT])


def _eye(side, p):
    """One eye of option 14, as a HOLE through the block (R14, taste: "the eyes are holes").
    Returns (hole, pupil): hole is a pathops Path in block units (H = 1) cut out of the body;
    pupil is svg (a plain round ink dot, or the part of it inside the hole when it would overlap
    the hole's edge). Nothing is ever drawn in the hole: you see whatever is behind the block."""
    w, h = p['w'], p['h']; taper = p['taper']
    cx = side * (p['gap'] / 2 + w / 2)
    yb = p['yb']; yt = yb - h; ins = w * (1 - taper) / 2; x0 = cx - w / 2
    lid = p['lid']
    if side < 0 and p['lidL'] is not None: lid = p['lidL']
    if side > 0 and p['lidR'] is not None: lid = p['lidR']
    ch = p['cheek']; t = p['tilt']
    xl = lambda yy: x0 + ins * (yy - yt) / (yb - yt)          # left side of the arch at height yy
    xr = lambda yy: x0 + w - ins * (yy - yt) / (yb - yt)
    if lid >= 0.10 and ch == 0:
        # hand-corrected rest shape (R14): the lid line is the hole's own top edge, small clean corners
        ly = yt + lid * h
        yi = ly + t * 0.06; yo = ly - t * 0.06
        a_, b_ = (yo, yi) if side < 0 else (yi, yo)
        hole = _pp_rpoly([(xl(a_), a_), (xr(b_), b_), (xr(yb), yb), (xl(yb), yb)],
                         [EYE_TOP_R, EYE_TOP_R, w * p['rb'], w * p['rb']])
        vt, vb = ly, yb
    else:
        hole = _pp_rpoly([(x0, yt), (x0 + w, yt), (x0 + w - ins, yb), (x0 + ins, yb)],
                         [w * p['rt'], w * p['rt'], w * p['rb'], w * p['rb']])
        if lid > 0:
            ly = yt + lid * h; yi = ly + t * 0.06; yo = ly - t * 0.06
            a_, b_ = (yo, yi) if side < 0 else (yi, yo)
            hole = _op(hole, _pp_poly([(cx - w, yt - 1), (cx + w, yt - 1), (cx + w, b_), (cx - w, a_)]), 'DIFFERENCE')
        if ch > 0:
            top = yb - ch * h; ry = (yb - top) + 0.35
            hole = _op(hole, _pp_ellipse(cx, top + ry, w * 0.95, ry), 'DIFFERENCE')
        vt, vb = yt + lid * h, yb - ch * h
    pupil = ''
    if lid < 0.7 and ch < 0.55:
        r = p['pr'] * w / 2
        if ch > 0:
            r = min(r, (vb - vt) / 2 * 0.98)
            rest = (vt + vb) / 2 - r * 0.15
        else:
            rest = (vt + vb) / 2          # centred in the visible hole
        ymin = min(rest, vt + r * 1.3); ymax = max(rest, yb - r * 1.3)
        py, px = p['py'], p['px']
        pcy = rest + (py * (ymax - rest) if py > 0 else py * (rest - ymin))
        pcx = cx + px * (w / 2 - r)
        disc = _pp_ellipse(pcx, pcy, r, r)
        if _area(_op(disc, hole, 'DIFFERENCE')) < 1e-6:
            pupil = f'<circle fill="{PUPIL}" cx="{fm(pcx)}" cy="{fm(pcy)}" r="{fm(r)}"/>'
        else:   # the dot meets the hole's edge: only the part inside the hole is drawn
            pupil = f'<path fill="{PUPIL}" d="{_d(_op(disc, hole, "INTERSECTION"))}"/>'
    return hole, pupil


def holes(ex=None):
    """Both eye holes for an expression, as one pathops Path in block units."""
    p = dict(EYE14, px=0.0, py=0.0, lidL=None, lidR=None, tilt=0.0, cheek=0.0)
    p.update(ex or {})
    hs = [_eye(s, p)[0] for s in (-1, 1)]
    return _op(hs[0], hs[1], 'UNION')


def block(x, y, H, ex=None, body=CONC, core=None, rot=0.0, lift=0.0, detail=True):
    """The crew block with its body's bottom-centre at (x, y), H px tall.
    The eyes are holes cut out of the body (one compound path, fill-rule evenodd): whatever is
    behind the block shows through them. `core` is accepted for old callers and ignored.
    rot > 0 tips the leading (right) end down about its low corner.
    detail=False drops the flecks (use it under 40 px)."""
    p = dict(EYE14, px=0.0, py=0.0, lidL=None, lidR=None, tilt=0.0, cheek=0.0)
    p.update(ex or {})
    piv = W / 2 if rot > 0 else -W / 2
    s = [f'<g transform="translate({fm(x)} {fm(y - lift * H)}) scale({fm(H)}) rotate({fm(rot)} {fm(piv)} 0)">']
    eyes = [_eye(side, p) for side in (-1, 1)]
    cut = _op(BODY_PP, _op(eyes[0][0], eyes[1][0], 'UNION'), 'DIFFERENCE')
    s.append(f'<path fill="{body}" fill-rule="evenodd" d="{_d(cut)}"/>')
    if detail:
        for fx, fy, fr in FLECKS:
            s.append(f'<circle cx="{fm(fx)}" cy="{fm(fy)}" r="{fm(fr)}" fill="{FLECK}"/>')
    for _, pupil in eyes:
        s.append(pupil)
    s.append('</g>')
    return ''.join(s)


def plate(x, y, H, fill=None, pad=0.42):
    """The white plate: the crew's ground on deep, ink and busy walls (README, "The eyes are
    holes"). A course-cornered tile with `pad` H of white round the block and its bed, so the
    holes always show white and the ink pupils always read. (x, y) = the block's bottom-centre."""
    fill = fill or WHITE
    bw = (W + 2 * pad) * H; top = y - (1 + pad) * H; ht = (1 + BED_T + 2 * pad) * H
    return f'<path fill="{fill}" d="{unit_d(x - bw / 2, top, bw, ht, 0.36 * H / ht, 0.36 * H / ht)}"/>'


def bed(x, y, H, w=W):
    """The wall's mortar bed under a laid block: stone-500, 0.10 H (min 1.5 px), flush, flat."""
    bw = w * H; t = max(BED_T * H, 1.5)
    return f'<rect x="{fm(x - bw / 2)}" y="{fm(y)}" width="{fm(bw)}" height="{fm(t)}" fill="{BED}"/>'


def mini(x, y, s, fill, rot=0):
    """A tiny faceless block (confetti), with the course corners."""
    h2 = W / 2
    return (f'<path transform="translate({fm(x)} {fm(y)}) rotate({fm(rot)}) scale({fm(s)}) translate(0 0.5)" fill="{fill}" '
            f'd="{rpath([(-h2,-1),(h2,-1),(h2,0),(-h2,0)],[R_TOP,R_TOP,R_BOT,R_BOT])}"/>')


def burst(cx, cy, H):
    """The Sent celebration: a full fan of rays and a shower of tiny blocks.
    Twice the size and density of R7's (world judge, taste: big moment, big burst)."""
    out = []
    n = 17
    rx0, ry0 = 1.30 * H, 0.98 * H
    for i in range(n):
        a = math.radians(-180 + 4 + i * (172 / (n - 1)))
        lng = i % 2 == 0
        g0, g1 = (0.0, 0.34) if lng else (0.07, 0.24)
        ca, sa = math.cos(a), math.sin(a)
        x0, y0 = cx + (rx0 + g0 * H) * ca, cy + (ry0 + g0 * H) * sa
        x1, y1 = cx + (rx0 + g1 * H) * ca, cy + (ry0 + g1 * H) * sa
        col = (SUN, CORAL, SUN, DEEP)[i % 4]
        out.append(f'<line x1="{fm(x0)}" y1="{fm(y0)}" x2="{fm(x1)}" y2="{fm(y1)}" stroke="{col}" '
                   f'stroke-width="{fm(H*0.075)}" stroke-linecap="round"/>')
    cols = (SKY, CORAL, SUN, DEEP, SUN, CORAL, SKY, SUN, CORAL)
    for j in range(9):   # tiny blocks, outside the fan, between its rays
        a = math.radians(-160 + j * 140 / 8)
        far = j % 2 == 0
        rx, ry = (1.70, 1.62) if far else (1.52, 1.46)
        out.append(mini(cx + rx * H * math.cos(a), cy + ry * H * math.sin(a), 0.072 * H, cols[j],
                        (-38, 24, -12, 40, 6, -30, 18, -44, 30)[j]))
    return ''.join(out)


def zzz(x, y, H, fill=DEEP):
    """Two z's drawn as strokes (no font)."""
    def z(x0, y0, s):
        return (f'<path d="M{fm(x0)} {fm(y0)}h{fm(s)}l{fm(-s)} {fm(s)}h{fm(s)}" fill="none" stroke="{fill}" '
                f'stroke-width="{fm(s*0.24)}" stroke-linecap="round" stroke-linejoin="round"/>')
    return z(x, y, 0.20 * H) + z(x + 0.28 * H, y - 0.34 * H, 0.27 * H)


# ---------------------------------------------------------------- poses
POSES = {
    'crew-neutral': ('neutral', None),
    'crew-focused': ('focused', None),
    'crew-thinking': ('thinking', None),
    'crew-pleased': ('pleased', None),
    'crew-sent': ('done', 'burst'),
    'crew-drowsy': ('drowsy', None),
    'crew-offline': ('asleep', 'zzz'),
}
# one stage for every pose, so swapping states never changes the block's size
STAGE = (-1.75, -2.50, 3.50, 2.75)   # x, y, w, h in H


def pose(ex, extra, H=1.0, body=CONC, core=CORE):
    o = [bed(0, 0, H)]
    if extra == 'burst':
        o.append(burst(0, -0.80 * H, H))
        o.append(block(0, -0.04 * H, H, expr(ex), body=body, core=core, rot=-5, lift=0.24))
    else:
        o.append(block(0, 0, H, expr(ex), body=body, core=core))
    if extra == 'zzz':
        o.append(zzz(0.98 * H, -1.20 * H, H))
    return ''.join(o)


# ---------------------------------------------------------------- stickers (Level 3 only)
GLASS = tok('color.stone.400'); TEA = tok('color.sun.500'); STEAM = tok('color.stone.600')


def plain(x, y, H, fill):
    """A faceless wall unit at display size (corners 0.06 / 0.03), bottom-centre at (x, y)."""
    return f'<path transform="translate({fm(x)} {fm(y)}) scale({fm(H)})" fill="{fill}" d="{unit_d(-W / 2, -1, W, 1, WALL_TOP, WALL_BOT)}"/>'


def tea(x, y, H):
    """An Egyptian tea glass: small, waisted, amber. Drawn at H = block height."""
    k = H / 96
    return (f'<g transform="translate({fm(x)} {fm(y)}) scale({fm(k)})">'
            f'<path d="M-17 -50h34l-4 22 3 26h-32l3-26z" fill="{SURFACE}" stroke="{GLASS}" stroke-width="2.6" stroke-linejoin="round"/>'
            f'<path d="M-15.2 -38h30.4l-2.2 10 3 25h-31.8l2.8-25z" fill="{TEA}"/>'
            f'<rect x="-12.5" y="-35" width="4" height="28" rx="2" fill="{SURFACE}" fill-opacity=".35"/>'
            f'<path d="M-6 -60c-6-8 6-12 0-20M6 -62c-6-8 6-12 0-20" fill="none" stroke="{STEAM}" stroke-width="3.2" stroke-linecap="round"/></g>')


def plane(x, y, H):
    k = H / 96
    return (f'<g transform="translate({fm(x)} {fm(y)}) scale({fm(k)}) rotate(-14)">'
            f'<path d="M-30 0L32 -20L4 22L-2 6Z" fill="{SURFACE}" stroke="{DEEP}" stroke-width="3.4" stroke-linejoin="round"/>'
            f'<path d="M-2 6L32 -20" stroke="{DEEP}" stroke-width="3.4" stroke-linecap="round"/></g>')


def heart(x, y, r, col=CORAL):
    return (f'<path transform="translate({fm(x)} {fm(y)}) scale({fm(r/10)})" '
            f'd="M0 9C-12 0-11-9-5.5-9-2.5-9-.8-6.8 0-5.2.8-6.8 2.5-9 5.5-9 11-9 12 0 0 9Z" fill="{col}"/>')


STICKER_LINES = {'tea': 'Tea first.', 'onit': 'On it.', 'sent': 'Sent it.', 'solid': 'Rock solid.',
                 'thanks': 'Much obliged.', 'off': 'Clocking off.'}
STICKER_FILES = {'tea': 'sticker-tea-first', 'onit': 'sticker-on-it', 'sent': 'sticker-sent-it',
                 'solid': 'sticker-rock-solid', 'thanks': 'sticker-much-obliged', 'off': 'sticker-clocking-off'}


def sticker_art(kind, H=100, font='IBM Plex Sans'):
    """Scene plus line. The block is always H tall and always sits on a mortar bed, so every
    sticker shares one scale. Lines in IBM Plex Sans SemiBold 600, outlined."""
    o = []
    if kind == 'tea':
        o.append(bed(-0.28 * H, 0, H)); o.append(block(-0.28 * H, 0, H, expr('drowsy'))); o.append(tea(1.08 * H, 0, H))
    elif kind == 'onit':
        for j, yy in enumerate((-0.66, -0.42, -0.18)):
            o.append(f'<line x1="{fm((-1.62 + j*0.1)*H)}" y1="{fm(yy*H)}" x2="{fm((-1.16 + j*0.04)*H)}" y2="{fm(yy*H)}" '
                     f'stroke="{DEEP}" stroke-width="{fm(0.065*H)}" stroke-linecap="round"/>')
        o.append(bed(0.06 * H, 0, H)); o.append(block(0.06 * H, 0, H, expr('focused', 1)))
    elif kind == 'sent':
        o.append(bed(-0.30 * H, 0, H)); o.append(block(-0.30 * H, 0, H, expr('pleased')))
        o.append(f'<path d="M{fm(0.78*H)} {fm(-0.36*H)}q{fm(0.25*H)} {fm(-0.15*H)} {fm(0.46*H)} {fm(-0.36*H)}" fill="none" '
                 f'stroke="{DEEP}" stroke-width="{fm(0.042*H)}" stroke-dasharray="{fm(0.02*H)} {fm(0.1*H)}" stroke-linecap="round"/>')
        o.append(plane(1.36 * H, -0.80 * H, H))
    elif kind == 'solid':
        # laid on the wall: the crew on its bed, on one unit of the same size, half a unit over
        o.append(bed(0.30 * H, 0, H)); o.append(plain(0.30 * H, 0, H, STONE3))
        o.append(bed(-0.30 * H, -H - BED_T * H, H))
        o.append(block(-0.30 * H, -H - BED_T * H, H, expr('pleased')))
    elif kind == 'thanks':
        o.append(bed(0, 0, H)); o.append(block(0, 0, H, expr('pleased')))
        o.append(heart(1.08 * H, -0.96 * H, 0.16 * H) + heart(1.36 * H, -0.62 * H, 0.10 * H))
    else:
        o.append(bed(-0.16 * H, 0, H)); o.append(block(-0.16 * H, 0, H, expr('asleep'))); o.append(zzz(0.92 * H, -0.95 * H, 1.1 * H))
    o.append(f'<text x="0" y="{fm(0.66*H)}" font-family="{font}" font-weight="600" font-size="{fm(0.50*H)}" text-anchor="middle" '
             f'letter-spacing="{fm(-0.015*H)}" fill="{INK}">{STICKER_LINES[kind]}</text>')
    return ''.join(o)
