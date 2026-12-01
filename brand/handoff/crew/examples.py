#!/usr/bin/env python3
"""Rebuild crew/examples/01, 02, 04, 06 (R12 layouts, Plex; 03 and 05 are replaced by
moments.mjs: 07 owner dashboard all in, 08 onboarding first run) with the canonical crew (crew.py) and the R12 tokens.

    python3 brand/handoff/crew/examples.py

Reuses the layouts in system/mascot-role/build.py (where the crew may and may not go),
but swaps in, without editing that file:
  - the crew drawing from crew.py (one source), stickers as the shipped sticker PNGs
  - ink buttons with cream labels (deep blue is for links and focus only)
  - every colour snapped to the nearest token (no off-token greys or greens)
  - sample sites that follow copy/data-rules.md (invented private projects only)
Needs: inkscape (via crew/build.py), node + Playwright (concepts/R4-blocks/render.mjs).
"""
import base64, importlib.util, json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
BRAND = os.path.normpath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)
import crew as C  # noqa: E402

spec = importlib.util.spec_from_file_location('mr', os.path.join(BRAND, 'system', 'mascot-role', 'build.py'))
M = importlib.util.module_from_spec(spec); spec.loader.exec_module(M)


# ---------------------------------------------------------------- crew adapters (R7 signatures)
def block(v, x, y, H, ex=None, body=C.CONC, rot=0.0, lift=0.0, **_):
    return C.block(x, y, H, ex, body=body, rot=rot, lift=lift, detail=H >= 40)


def expr(v, name, look=1):
    return C.expr(name, look)


def bed(x, y, H, *a, **k):
    return C.bed(x, y, H)


def burst(cx, cy, H, *a, k=1.0, **kw):
    return C.burst(cx, cy - 0.18 * H, H * 0.9)


def sticker(v, kind):
    """The shipped sticker PNG (its own keyline), centred where R7 drew the sticker."""
    f = os.path.join(HERE, 'stickers', C.STICKER_FILES[kind] + '.png')
    b64 = base64.b64encode(open(f, 'rb').read()).decode()
    return f'<image x="-200" y="-196" width="400" height="400" href="data:image/png;base64,{b64}"/>'


def btn(x, y, w, h, label, primary=True, size=17):
    if primary:
        fill, col, st = C.INK, C.CREAM, ''
    else:
        fill, col, st = C.SURFACE, C.INK, f' stroke="{C.tok("color.stone.300")}" stroke-width="1.5"'
    return (f'<rect x="{M.fm(x)}" y="{M.fm(y)}" width="{M.fm(w)}" height="{M.fm(h)}" rx="{M.fm(h/2)}" fill="{fill}"{st}/>'
            + M.T(x + w / 2, y + h / 2 + size * 0.36, label, size, col, 600, anchor='middle'))


for k, fn in dict(block=block, expr=expr, bed=bed, burst=burst, sticker=sticker, btn=btn).items():
    setattr(M, k, fn)

# ---------------------------------------------------------------- data rules + colour snapping
SITES = {'School, Obour': 'Office block, Obour', 'Pump house, Badr': 'Factory hall, Badr',
         'Towers C-D, New Capital': 'Towers C-D, Mostakbal City'}

_tok = json.load(open(os.path.join(HERE, '..', 'tokens', 'tokens.json')))
TOKENS = set()
def _walk(n):
    if isinstance(n, dict):
        if '$value' in n:
            v = n['$value']
            if isinstance(v, str) and v.startswith('#'):
                TOKENS.add(v.upper())
            return
        for kk, vv in n.items():
            if not kk.startswith('$'):
                _walk(vv)
_walk(_tok)
# status colours only stand for states; snap greys and neutrals to the non-status ramps
PALETTE = [t for t in TOKENS]


def _rgb(h):
    return [int(h[i:i + 2], 16) for i in (1, 3, 5)]


def snap(h):
    h = h.upper()
    if h in TOKENS:
        return h
    r = _rgb(h)
    return min(PALETTE, key=lambda t: sum((a - b) ** 2 for a, b in zip(_rgb(t), r)))


def clean(svg):
    for a, b in SITES.items():
        svg = svg.replace(a, b)
    svg = svg.replace(' filter="url(#die)"', '')
    # the two button fills drawn outside btn(): Send the report, the chat send button
    svg = svg.replace('<rect x="16" y="760" width="358" height="54" rx="27" fill="#2D6AA3"/>',
                      f'<rect x="16" y="760" width="358" height="54" rx="27" fill="{C.INK}"/>')
    svg = re.sub(r'fill="#fff"([^>]*>Send the report)', f'fill="{C.CREAM}"\\1', svg)
    svg = svg.replace('<circle cx="350" cy="798" r="22" fill="#2D6AA3"/>', f'<circle cx="350" cy="798" r="22" fill="{C.INK}"/>')
    # keep mask colours (pure black and white) as they are; snap everything else
    parts = re.split(r'(<mask\b.*?</mask>|data:image/png;base64,[A-Za-z0-9+/=]+)', svg, flags=re.S)
    for i in range(0, len(parts), 2):
        parts[i] = re.sub(r'#[0-9A-Fa-f]{6}\b', lambda m: snap(m.group(0)), parts[i])
    return ''.join(parts)


if __name__ == '__main__':
    import tempfile
    sd = tempfile.mkdtemp(prefix='kl-crew-examples-')
    for name, fn in M.DOCS.items():
        if name[:2] in ('03', '05'):   # superseded in R14 by moments.mjs (07, 08)
            continue
        C.reset_ids(f'kl-ex{name[:2]}-')
        open(os.path.join(sd, name + '.svg'), 'w').write(clean(fn()))
    subprocess.run(['node', M.r7.RENDER, '--dir', sd, os.path.join(HERE, 'examples'), '1'], check=True)
    print('examples rebuilt')
