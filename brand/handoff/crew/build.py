#!/usr/bin/env python3
"""Export the crew from its one canonical drawing (crew.py).

    python3 brand/handoff/crew/build.py

Writes:
  svg/crew-<state>.svg, png/crew-<state>@{256,512}.png   7 states, one fixed stage (STAGE in crew.py),
                                                          so the block is the same size in every state
  svg/crew-member-<name>.svg, png/...                     4 members, same face (neutral), own colour
  stickers/sticker-*.svg/.png                             6 stickers, 512 x 512, art fills 480 with a
                                                          16 px margin, one keyline width
Then checks every file for colours that aren't tokens, and for gradients.
All SVGs: outlined (no fonts), viewBox only, IDs prefixed kl-<file>-, <title> set, flat fills.

Needs inkscape, potrace, and IBM Plex Sans SemiBold installed for fontconfig
(copy brand/handoff/social/fonts/IBMPlexSans-SemiBold.ttf to ~/.local/share/fonts and run
fc-cache; used only to outline the sticker lines).
"""
import json, os, re, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import crew as C  # noqa: E402

SD, PD, ST = (os.path.join(HERE, d) for d in ('svg', 'png', 'stickers'))
MEMBER_STAGE = (-1.0, -1.08, 2.0, 1.30)   # x, y, w, h in H: block + bed, tight, shared by all four
KEYLINE = 13      # sticker keyline, px at 512
MARGIN = 20   # 16 px to the keyline once the shadow and outline rounding are counted


def svg_doc(body, box, H=100):
    x, y, w, h = box
    vb = f'{C.fm(x*H)} {C.fm(y*H)} {C.fm(w*H)} {C.fm(h*H)}'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{C.fm(w*H)}" height="{C.fm(h*H)}">{body}</svg>'


def inkscape_plain(raw, out_svg, title):
    with tempfile.NamedTemporaryFile('w', suffix='.svg', delete=False) as f:
        f.write(raw); tmp = f.name
    subprocess.run(['inkscape', tmp, '--export-text-to-path', '--export-plain-svg', '--export-type=svg',
                    f'--export-filename={out_svg}'], check=True, capture_output=True)
    os.unlink(tmp)
    s = open(out_svg).read()
    s = re.sub(r'<\?xml[^>]*>\s*', '', s)
    s = re.sub(r'<!--.*?-->\s*', '', s, flags=re.S)
    s = re.sub(r'(<svg\b[^>]*?)\s+width="[^"]*"', r'\1', s, count=1)
    s = re.sub(r'(<svg\b[^>]*?)\s+height="[^"]*"', r'\1', s, count=1)
    s = re.sub(r'(<svg\b[^>]*?)\s+(sodipodi|inkscape):[a-z]+="[^"]*"', r'\1', s)
    s = re.sub(r'(<svg\b[^>]*?>)', r'\1<title>' + title + '</title>', s, count=1)
    s = re.sub(r'\n\s*', '\n', s)
    pre = 'kl-' + os.path.basename(out_svg)[:-4] + '-'
    for i in sorted(set(re.findall(r'\bid="([^"]+)"', s)), key=len, reverse=True):
        if not i.startswith('kl-'):
            s = re.sub(rf'\bid="{re.escape(i)}"', f'id="{pre}{i}"', s)
            s = s.replace(f'url(#{i})', f'url(#{pre}{i})').replace(f'href="#{i}"', f'href="#{pre}{i}"')
    open(out_svg, 'w').write(s)


def png(svg_path, png_path, width):
    subprocess.run(['inkscape', svg_path, '--export-type=png', f'--export-width={width}',
                    f'--export-filename={png_path}'], check=True, capture_output=True)


def bbox(raw, gid):
    with tempfile.NamedTemporaryFile('w', suffix='.svg', delete=False) as f:
        f.write(raw); tmp = f.name
    out = subprocess.run(['inkscape', tmp, f'--query-id={gid}', '-X', '-Y', '-W', '-H'],
                         check=True, capture_output=True, text=True).stdout.split()
    os.unlink(tmp)
    return [float(v) for v in out[-4:]]


def sticker_box(kind):
    C.reset_ids('kl-q-')
    raw = (f'<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="2000" viewBox="-1000 -1000 2000 2000">'
           f'<g id="art">{C.sticker_art(kind)}</g></svg>')
    x, y, w, h = bbox(raw, 'art')
    return x - 1000, y - 1000, w, h


def _hdist(m):
    """Per row, horizontal distance to the nearest set pixel (numpy, two passes)."""
    import numpy as np
    h, w = m.shape; big = 10 ** 6
    d = np.where(m, 0, big).astype(np.int64)
    for x in range(1, w):
        d[:, x] = np.minimum(d[:, x], d[:, x - 1] + 1)
    for x in range(w - 2, -1, -1):
        d[:, x] = np.minimum(d[:, x], d[:, x + 1] + 1)
    return d


def _dilate(m, r):
    """Binary dilation by a true disc of radius r."""
    import numpy as np
    hd = _hdist(m); out = np.zeros_like(m)
    h = m.shape[0]
    for dy in range(-r, r + 1):
        reach = (r * r - dy * dy) ** 0.5
        src = hd[max(0, dy):h + min(0, dy)] <= reach
        out[max(0, -dy):h - max(0, dy)] |= src
    return out


def keyline_path(art_png, scale_down):
    """Die-cut outline around the art: close the gaps between its parts (one blob, not
    islands), then a keyline of exactly KEYLINE px, traced to a vector path with potrace."""
    import numpy as np
    from PIL import Image, ImageDraw
    a = np.array(Image.open(art_png).convert('RGBA'))[:, :, 3] > 127
    s = 1 / scale_down
    grow, back = round((KEYLINE + 22) * s), round(22 * s)
    a = np.pad(a, grow + 2)                      # room to grow, so the erosion sees real edges
    m = _dilate(a, grow)
    m = ~_dilate(~m, back)                       # erode: a closing plus the keyline
    bg = Image.fromarray((~m).astype(np.uint8) * 255).copy()
    ImageDraw.floodfill(bg, (0, 0), 128)         # outside = reached from the corner
    m = np.array(bg) != 128                      # anything not outside is sticker (fills holes)
    m = m[grow + 2:-(grow + 2), grow + 2:-(grow + 2)]
    with tempfile.TemporaryDirectory() as td:
        Image.fromarray((~m).astype(np.uint8) * 255).convert('1').save(os.path.join(td, 'm.pbm'))
        subprocess.run(['potrace', os.path.join(td, 'm.pbm'), '-s', '-o', os.path.join(td, 'm.svg'),
                        '--turdsize', '40', '--alphamax', '1.1', '--opttolerance', '0.3'], check=True)
        t = open(os.path.join(td, 'm.svg')).read()
    g = re.search(r'<g transform="([^"]+)"[^>]*>(.*?)</g>', t, re.S)
    ds = ' '.join(re.findall(r'\bd="([^"]+)"', g.group(2)))
    return f'<g transform="scale({scale_down}) {g.group(1)}"><path d="{ds}"/></g>'


def sticker(kind, box, k):
    """All six share one scale k (the block is the same size in every sticker); the
    largest one fills 480 px with a 16 px margin. Keyline: one width, traced."""
    name = C.STICKER_FILES[kind]
    C.reset_ids(f'kl-{name}-')
    art = C.sticker_art(kind)
    x, y, w, h = box
    tx = 256 - (x + w / 2) * k; ty = 256 - (y + h / 2) * k - 2   # -2: room for the shadow
    placed = f'<g transform="translate({C.fm(tx)} {C.fm(ty)}) scale({k:.5f})">{art}</g>'
    p = os.path.join(ST, name + '.svg')
    with tempfile.TemporaryDirectory() as td:
        raw = os.path.join(td, 'a.svg'); ap = os.path.join(td, 'a.png')
        open(raw, 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">{placed}</svg>')
        png(raw, ap, 1024)
        kl = keyline_path(ap, 0.5)
    fid = f'kl-{name}-soft'
    doc = (f'<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">'
           f'<defs><filter id="{fid}" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="4"/></filter></defs>'
           f'<g transform="translate(0 4)" fill="{C.INK}" fill-opacity=".16" filter="url(#{fid})">{kl}</g>'
           f'<g fill="{C.SURFACE}">{kl}</g>{placed}</svg>')
    inkscape_plain(doc, p, f'Klarable sticker: {C.STICKER_LINES[kind].rstrip(".").lower()}')
    png(p, os.path.join(ST, name + '.png'), 512)


def check():
    """Every colour in every crew SVG must be a token (masks may use pure black and white)."""
    tok = json.load(open(os.path.join(HERE, '..', 'tokens', 'tokens.json')))
    vals = set()
    def walk(n):
        if isinstance(n, dict):
            if '$value' in n:
                v = n['$value']
                if isinstance(v, str) and v.startswith('#'):
                    vals.add(v.upper())
                return
            for k, v in n.items():
                if not k.startswith('$'):
                    walk(v)
    walk(tok)
    bad = []
    for d in (SD, ST):
        for f in sorted(os.listdir(d)):
            if not f.endswith('.svg'):
                continue
            s = open(os.path.join(d, f)).read()
            if 'Gradient' in s:
                bad.append(f'{f}: gradient')
            body = re.sub(r'<mask\b.*?</mask>', '', s, flags=re.S)
            for c in set(re.findall(r'#[0-9a-fA-F]{6}\b', body)):
                if c.upper() not in vals:
                    bad.append(f'{f}: {c}')
    if bad:
        print('OFF-TOKEN:', *bad, sep='\n  ')
        sys.exit(1)
    print('colour check: every crew colour is a token, no gradients')


def main():
    for d in (SD, PD, ST):
        os.makedirs(d, exist_ok=True)
    for name, (ex, extra) in C.POSES.items():
        C.reset_ids(f'kl-{name}-')
        p = os.path.join(SD, name + '.svg')
        inkscape_plain(svg_doc(C.pose(ex, extra, H=100), C.STAGE), p, f'Klarable crew: {ex}')
        for w in (256, 512):
            png(p, os.path.join(PD, f'{name}@{w}.png'), w)
    for m, (body, core) in C.MEMBERS.items():
        name = f'crew-member-{m}'
        C.reset_ids(f'kl-{name}-')
        p = os.path.join(SD, name + '.svg')
        inkscape_plain(svg_doc(C.pose('neutral', None, H=100, body=body, core=core), MEMBER_STAGE), p,
                       f'Klarable crew: the {m.title()}')
        for w in (256, 512):
            png(p, os.path.join(PD, f'{name}@{w}.png'), w)
    boxes = {k: sticker_box(k) for k in C.STICKER_FILES}
    inner = 512 - 2 * (MARGIN + KEYLINE)
    scale = min(inner / max(b[2], b[3]) for b in boxes.values())
    for k in C.STICKER_FILES:
        sticker(k, boxes[k], scale)
    check()
    print('crew exported')


if __name__ == '__main__':
    main()
