#!/usr/bin/env python3
"""Build Klarable tokens from tokens.json (the only hand-edited file).

    python3 build.py          writes tokens.css, tokens.tailwind.css, tokens.ts, colour.md
                              and fails (exit 1) if a brand rule is broken.

No dependencies beyond the Python standard library.
"""
import colorsys, json, math, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = json.load(open(os.path.join(HERE, 'tokens.json')))
HEADER = 'Generated from tokens.json by build.py. Do not edit by hand.'


# ------------------------------------------------------------------ resolve
def lookup(path):
    node = SRC
    for part in path.split('.'):
        node = node[part]
    return node


def resolve(v):
    if isinstance(v, str) and v.startswith('{') and v.endswith('}'):
        return resolve(lookup(v[1:-1])['$value'])
    return v


def leaves(node, path=()):
    """Yield (path, token) for every token (a dict with $value)."""
    if isinstance(node, dict):
        if '$value' in node:
            yield path, node
            return
        for k, v in node.items():
            if not k.startswith('$'):
                yield from leaves(v, path + (k,))


# ------------------------------------------------------------------ colour maths (WCAG 2.x)
def rgb(h):
    h = h.lstrip('#')
    return [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]


def lum(h):
    f = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (f(c) for c in rgb(h))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


def hue(h):
    r, g, b = rgb(h)
    hh, ll, ss = colorsys.rgb_to_hls(r, g, b)
    return hh * 360, ss, ll


# ------------------------------------------------------------------ collect
colors = {}            # css name -> hex
for path, t in leaves(SRC['color']):
    colors['-'.join(path)] = resolve(t['$value'])
roles = {k: resolve(t['$value']) for k, t in SRC['role'].items() if not k.startswith('$')}
status = {f'{s}-{k}': resolve(t['$value']) for s, m in SRC['status'].items() for k, t in m.items()}
chart = {}
for group in ('categorical', 'sequential', 'diverging'):
    for k, t in SRC['chart'][group].items():
        if not k.startswith('$'):
            chart[f'chart-{group[:3]}-{k}'] = resolve(t['$value'])
crew = {f'crew-{k}': resolve(t['$value']) for k, t in SRC['crew'].items() if not k.startswith('$')}


def font_stack(lst):
    return ', '.join(f"'{f}'" if ' ' in f else f for f in lst)


fam_ts = {k: font_stack(t['$value']) for k, t in SRC['font']['family'].items()}
# CSS may point one family at another (display -> var(--font-sans)), so next/font's variable wins for both.
fam = {k: t.get('$extensions', {}).get('klarable.css', fam_ts[k]) for k, t in SRC['font']['family'].items()}
weights = {k: t['$value'] for k, t in SRC['font']['weight'].items()}
type_ = {k: t['$value'] for k, t in SRC['type'].items() if not k.startswith('$')}
spacing = {k: t['$value'] for k, t in SRC['spacing'].items() if not k.startswith('$')}
section = {k: t['$value'] for k, t in SRC['section'].items() if not k.startswith('$')}
layout = {k: t['$value'] for k, t in SRC['layout'].items() if not k.startswith('$')}
radius = {k: t['$value'] for k, t in SRC['radius'].items() if not k.startswith('$')}
shadow = {k: t['$value'] for k, t in SRC['shadow'].items() if not k.startswith('$')}
m = SRC['motion']
dur = {k: t['$value'] for k, t in m['duration'].items()}
ease = {k: 'cubic-bezier({})'.format(', '.join(str(x) for x in t['$value'])) for k, t in m['easing'].items()}
ease_crew = m['easing-crew']['$value']
dist = {k: t['$value'] for k, t in m['distance'].items()}
stag = {k: t['$value'] for k, t in m['stagger'].items()}
scale = {k: t['$value'] for k, t in m['scale'].items()}
mcolor = {k: resolve(t['$value']) for k, t in m['color'].items()}
z = {k: t['$value'] for k, t in SRC['z'].items() if not k.startswith('$')}
bp = {k: t['$value'] for k, t in SRC['breakpoint'].items() if not k.startswith('$')}

all_colours = {**colors, **roles, **status, **chart, **crew}


def esc(k):
    return k.replace('.', '_')


def motion_vars(with_ease=True):
    o = [f'  --duration-{k}: {v};' for k, v in dur.items()]
    if with_ease:
        o += [f'  --ease-{k}: {v};' for k, v in ease.items()]
    o.append(f'  --ease-crew: {ease_crew};  /* crew only, never UI */')
    o += [f'  --stagger-{k}: {v};' for k, v in stag.items()]
    o += [f'  --distance-{k}: {v};' for k, v in dist.items()]
    o += [f'  --scale-{k}: {v};' for k, v in scale.items()]
    o += [f'  --color-{k}: {v};' for k, v in mcolor.items()]
    return o


REDUCED = '''@media (prefers-reduced-motion: reduce) {
  /* The end state, at once: no travel, no stagger, no long durations (press and quick stay). */
  :root {
    --duration-base: 1ms; --duration-lay: 1ms; --duration-settle: 1ms; --duration-move: 1ms;
    --duration-cure: 1ms; --duration-build: 1ms; --duration-moment: 1ms;
    --distance-lay: 0px; --distance-page: 0px; --distance-swap: 0px; --distance-lift: 0px;
    --stagger-letter: 0ms; --stagger-course: 0ms; --stagger-item: 0ms; --stagger-row: 0ms;
    --scale-press: 1;
  }
}'''


# ------------------------------------------------------------------ tokens.css (plain custom properties)
def css_vars():
    o = []
    o.append('  color-scheme: light;')
    o.append('\n  /* colour: primitives */')
    o += [f'  --color-{k}: {v};' for k, v in colors.items()]
    o.append('\n  /* colour: roles (use these in components) */')
    o += [f'  --color-{k}: {v};' for k, v in roles.items()]
    o.append('\n  /* colour: status (states only, always with an icon and a word) */')
    o += [f'  --color-{k}: {v};' for k, v in status.items()]
    o.append('\n  /* colour: data */')
    o += [f'  --color-{k}: {v};' for k, v in chart.items()]
    o.append('\n  /* colour: crew (reference only; never redraw the crew) */')
    o += [f'  --color-{k}: {v};' for k, v in crew.items()]
    o.append('\n  /* type */')
    o += [f'  --font-{k}: {v};' for k, v in fam.items()]
    o += [f'  --font-weight-{k}: {v};' for k, v in weights.items()]
    for k, v in type_.items():
        o.append(f'  --text-{k}: {v["fontSize"]};')
        o.append(f'  --text-{k}--line-height: {v["lineHeight"]};')
        o.append(f'  --text-{k}--letter-spacing: {v["letterSpacing"]};')
        o.append(f'  --text-{k}--font-weight: {v["fontWeight"]};')
    o.append('\n  /* spacing (4 px grid) */')
    o.append('  --spacing: 0.25rem;')
    o += [f'  --space-{esc(k)}: {v};' for k, v in spacing.items()]
    o += [f'  --section-{k}: {v};' for k, v in section.items()]
    o += [f'  --{k}: {v};' for k, v in layout.items()]
    o.append('\n  /* radius, shadow */')
    o += [f'  --radius-{k}: {v};' for k, v in radius.items()]
    o += [f'  --shadow-{k}: {v};' for k, v in shadow.items()]
    o.append('\n  /* motion (laying a course; see motion/README.md) */')
    o += motion_vars()
    o.append('\n  /* z-index */')
    o += [f'  --z-{k}: {v};' for k, v in z.items()]
    return '\n'.join(o)


tokens_css = f"""/* Klarable tokens (plain CSS custom properties, framework-free).
 * {HEADER}
 * Light only: the brand has no dark mode. Do not add prefers-color-scheme rules. */
:root {{
{css_vars()}
}}

{REDUCED}
"""


# ------------------------------------------------------------------ tokens.tailwind.css (Tailwind 4 @theme)
def theme():
    o = ['  /* Remove every Tailwind default in the namespaces we own, so only brand values compile. */',
         '  --color-*: initial;', '  --font-*: initial;', '  --text-*: initial;', '  --font-weight-*: initial;',
         '  --radius-*: initial;', '  --shadow-*: initial;', '  --inset-shadow-*: initial;', '  --drop-shadow-*: initial;',
         '  --ease-*: initial;', '  --animate-*: initial;', '  --breakpoint-*: initial;',
         '',
         '  --color-transparent: transparent;', '  --color-current: currentColor;', '  --color-inherit: inherit;']
    o.append('\n  /* colour: roles first (bg-ground, text-text, bg-action, text-on-action, border-line ...) */')
    o += [f'  --color-{k}: {v};' for k, v in roles.items()]
    o.append('\n  /* colour: primitives (bg-sky-400, text-ink-900 ...). Prefer roles in components. */')
    o += [f'  --color-{k}: {v};' for k, v in colors.items()]
    o.append('\n  /* colour: status, data, crew */')
    o += [f'  --color-{k}: {v};' for k, v in {**status, **chart, **crew}.items()]
    o.append('\n  /* type (font-sans, text-display, font-semibold ...) */')
    o += [f'  --font-{k}: {v};' for k, v in fam.items()]
    o += [f'  --font-weight-{k}: {v};' for k, v in weights.items()]
    for k, v in type_.items():
        o.append(f'  --text-{k}: {v["fontSize"]};')
        o.append(f'  --text-{k}--line-height: {v["lineHeight"]};')
        o.append(f'  --text-{k}--letter-spacing: {v["letterSpacing"]};')
        o.append(f'  --text-{k}--font-weight: {v["fontWeight"]};')
    o.append('\n  /* spacing: Tailwind multiplies this base, so p-4 = 16px, gap-6 = 24px */')
    o.append('  --spacing: 0.25rem;')
    o.append('\n  /* layout (max-w-container, max-w-measure ...) */')
    o += [f'  --container-{k}: {v};' for k, v in layout.items() if k.startswith('container')]
    o.append(f'  --container-measure: {layout["measure"]};')
    o.append(f'  --container-measure-lead: {layout["measure-lead"]};')
    o.append('\n  /* radius, shadow, easing, breakpoints */')
    o += [f'  --radius-{k}: {v};' for k, v in radius.items()]
    o += [f'  --shadow-{k}: {v};' for k, v in shadow.items()]
    o += [f'  --ease-{k}: {v};' for k, v in ease.items()]
    o += [f'  --breakpoint-{k}: {v};' for k, v in bp.items()]
    o.append('\n  /* animations (animate-enter, animate-exit, animate-swap, animate-laid, animate-cure).')
    o.append('     No bounce, ping or pulse; animate-spin-loader is for a loading indicator only. */')
    o.append('  --animate-enter: k-lay-in var(--duration-lay) var(--ease-set) both;')
    o.append('  --animate-exit: k-lift-out var(--duration-quick) var(--ease-lift) both;')
    o.append('  --animate-swap: k-lay-in var(--duration-base) var(--ease-set) both;')
    o.append('  --animate-laid: k-laid-drop var(--duration-lay) var(--ease-lay) both, k-laid-level calc(var(--duration-lay) * 0.82) var(--ease-draw) both;')
    o.append('  --animate-cure: k-cure var(--duration-cure) var(--ease-set) both;')
    o.append('  --animate-spin-loader: k-spin 1s linear infinite;')
    o.append(KEYFRAMES)
    return '\n'.join(o)


KEYFRAMES = '''
  @keyframes k-lay-in { from { opacity: 0; transform: translateY(var(--distance-lay)); } }
  @keyframes k-lift-out { to { opacity: 0; transform: translateY(calc(var(--distance-lift) * -1)); } }
  @keyframes k-laid-drop { 0% { opacity: 0; translate: 0 calc(var(--distance-lay) * -3); } 25% { opacity: 1; } }
  @keyframes k-laid-level { from { rotate: -7deg; } }
  @keyframes k-cure { from { background-color: var(--color-today); fill: var(--color-today); } }
  @keyframes k-spin { to { transform: rotate(360deg); } }'''


def extra_root():
    o = motion_vars(with_ease=False)
    o += [f'  --section-{k}: {v};' for k, v in section.items()]
    o.append(f'  --gutter: {layout["gutter"]};')
    o += [f'  --z-{k}: {v};' for k, v in z.items()]
    return '\n'.join(o)


tailwind_css = f"""/* Klarable tokens for Tailwind CSS 4.
 * {HEADER}
 *
 * In the app's global CSS:
 *   @import "tailwindcss";
 *   @import "./brand/tokens.tailwind.css";
 *
 * The default palette, fonts, radii, shadows and easings are removed: bg-green-500,
 * text-gray-600, rounded-3xl or shadow-2xl do not compile. Light only: never use dark: variants. */
@theme static {{
  /* static: every brand variable is emitted even if no utility uses it, because Wall.tsx, Icon.tsx and
   * type.css read var(--color-*) and var(--font-*) directly. Without it the wall renders black. */
{theme()}
}}

/* Values Tailwind 4 has no theme namespace for. Use as duration-(--duration-base), delay-(--stagger-item), z-(--z-header),
 * py-(--section-md), px-(--gutter). */
:root {{
  color-scheme: light;
{extra_root()}
}}

{REDUCED}
"""


# ------------------------------------------------------------------ tokens.ts
def camel(k):
    return re.sub(r'[-.](\w)', lambda mm: mm.group(1).upper(), k)


ts_obj = {
    'color': {**{camel(k): v for k, v in roles.items()}},
    'palette': {camel(k): v for k, v in colors.items()},
    'status': {camel(k): v for k, v in status.items()},
    'chart': {camel(k.replace('chart-', '')): v for k, v in chart.items()},
    'crew': {camel(k.replace('crew-', '')): v for k, v in crew.items()},
    'font': {k: v for k, v in fam_ts.items()},
    'fontWeight': weights,
    'type': type_,
    'radius': radius, 'shadow': shadow,
    'duration': dur, 'easing': {**ease, 'crew': ease_crew}, 'distance': dist, 'stagger': stag, 'scale': scale,
    'motionColor': mcolor,
    'z': z, 'breakpoint': bp, 'layout': {camel(k): v for k, v in layout.items()},
}
tokens_ts = (f'// Klarable tokens for JS/TS (charts, emails, generated images). {HEADER}\n'
             f'export const tokens = {json.dumps(ts_obj, indent=2)} as const;\n\nexport default tokens;\n')


# ------------------------------------------------------------------ contrast table + checks
G, S = roles['ground'], roles['surface']
pairs = [  # (label, fg, bg, use, required ratio or None for "no text")
    ('text (ink-900) on ground', roles['text'], G, 'All text', 4.5),
    ('text (ink-900) on surface', roles['text'], S, 'All text', 4.5),
    ('text-2 (ink-600) on ground', roles['text-2'], G, 'Secondary text, any size', 4.5),
    ('text-2 (ink-600) on surface', roles['text-2'], S, 'Secondary text, any size', 4.5),
    ('text-3 (ink-500) on ground', roles['text-3'], G, 'Placeholders, large text only', 3.0),
    ('link (sky-700) on ground', roles['link'], G, 'Inline links, body size OK', 4.5),
    ('link (sky-700) on surface', roles['link'], S, 'Inline links in cards', 4.5),
    ('link-hover (sky-800) on ground', roles['link-hover'], G, 'Link hover', 4.5),
    ('white label on ink button (action)', roles['on-action'], roles['action'], 'Primary button label', 4.5),
    ('white label on action-hover (ink-800)', roles['on-action'], roles['action-hover'], 'Button hover', 4.5),
    ('white label on action-pressed (ink-950)', roles['on-action'], roles['action-pressed'], 'Button pressed', 4.5),
    ('ink button (action) on ground', roles['action'], G, 'Button edge against the page (3:1 non-text)', 3.0),
    ('ink on brand sky field', roles['on-brand'], roles['brand'], 'Text on the sky panel: ink only', 4.5),
    ('ink on sun', roles['on-accent'], roles['accent'], 'Badge text on sun', 4.5),
    ('ink on brand-tint', roles['text'], roles['brand-tint'], 'Selected rows, chips', 4.5),
    ('ink on ground-2', roles['text'], roles['ground-2'], 'Text in sunken bands', 4.5),
    ('border-input on ground', roles['border-input'], G, 'Control borders (3:1 non-text)', 3.0),
    ('focus-ring on ground', roles['focus-ring'], G, 'Focus ring (3:1 non-text)', 3.0),
    ('success text on its bg', status['success-text'], status['success-bg'], 'Status text', 4.5),
    ('warning text on its bg', status['warning-text'], status['warning-bg'], 'Status text', 4.5),
    ('danger text on its bg', status['danger-text'], status['danger-bg'], 'Status text', 4.5),
    ('brand sky-400 on ground', roles['brand'], G, 'NOT a text colour. Fills, today, symbol', None),
    ('surface text on brand sky-400', roles['surface'], roles['brand'], 'NO white text on sky', None),
    ('sun-300 on ground', roles['accent'], G, 'NOT a text colour. One small object', None),
    ('coral-500 on ground', roles['accent-2'], G, 'NOT a text colour. Missed days, Chaser', None),
]
rows, fails = [], []
for label, fg, bg, use, need in pairs:
    r = contrast(fg, bg)
    if need is None:
        verdict = 'no text (by rule)'
        if r >= 4.5:
            fails.append(f'{label}: {r:.2f} unexpectedly passes; review the no-text rule')
    else:
        ok = r >= need
        verdict = ('AAA' if r >= 7 else 'AA') if need == 4.5 and ok else ('pass 3:1' if ok else 'FAIL')
        if not ok:
            fails.append(f'{label}: {r:.2f} < {need}')
    rows.append(f'| {label} | `{fg}` on `{bg}` | {r:.2f} : 1 | {verdict} | {use} |')

# hard-rule checks on the source
src_text = open(os.path.join(HERE, 'tokens.json')).read().lower()
for bad, why in [('#000000', 'no black'), ('#000"', 'no black'), ('8d78b8', 'lavender removed from crew'),
                 ('lavender', 'lavender removed'), ('pink', 'no pink')]:
    if bad in src_text:
        fails.append(f'tokens.json contains "{bad}" ({why})')
for k, v in all_colours.items():
    hh, ss, ll = hue(v)
    if ll < 0.08:
        fails.append(f'{k} {v} is near-black (no black)')
    if 260 <= hh <= 330 and ss > 0.25 and ll < 0.9 and not k.startswith('danger'):
        fails.append(f'{k} {v} is purple/pink (lavender and pink are out)')
    if 90 <= hh <= 170 and ss > 0.2 and not (k.startswith('success') or k.startswith('status')
                                             or k.startswith('chart-div') or 'success' in k):
        fails.append(f'{k} {v} is green outside status (no green brand)')
# v1.3: white, not cream, brand-wide. The guard fails on cream (#F8F2E8) and its close relatives: the old
# cream family itself, or any light, warm, low-chroma off-white (what reads as cream next to white).
CREAMS = ['#F8F2E8', '#F1E8DA', '#E4DACB']            # cream ground, old ground-2, old line
OLD_WARM = CREAMS + ['#FFFDF9', '#FCF9F3']             # + old surface and stone-50 (caught by the chroma rule too)


def creamy(h):
    r, g, b = (round(c * 255) for c in rgb(h))
    if any(math.dist((r, g, b), [int(c[i:i + 2], 16) for i in (1, 3, 5)]) < 8 for c in CREAMS):
        return True
    hh, ss, ll = hue(h); chroma = max(r, g, b) - min(r, g, b)
    return ll > 0.85 and 20 <= hh <= 60 and 4 < chroma <= 28


for bad in OLD_WARM:
    if bad.lower() in src_text:
        fails.append(f'tokens.json contains cream {bad} (white replaced cream, v1.3)')
for k, v in all_colours.items():
    if creamy(v):
        fails.append(f'{k} {v} reads as cream (white replaced cream, v1.3)')
for k in ('ground', 'surface', 'on-action', 'cta-text'):
    if roles[k].upper() != '#FFFFFF':
        fails.append(f'{k} is {roles[k]}; it must be white #FFFFFF')
if roles['link'] == roles['brand'] or roles['action'] == roles['brand']:
    fails.append('brand sky used as link/action colour')
# R12: buttons are ink with white labels (v1.3); deep blue is for links and focus only
ink_family = {v for k, v in colors.items() if k.startswith('ink-')}
for k in ('action', 'action-hover', 'action-pressed', 'cta-bg'):
    if roles[k] not in ink_family:
        fails.append(f'{k} {roles[k]} is not in the ink family (buttons are ink)')
if roles['link'] != colors['sky-700'] or roles['focus-ring'] != colors['sky-700']:
    fails.append('link and focus-ring must be deep blue sky-700')
for k in ('action', 'action-hover', 'action-pressed', 'cta-bg'):
    if roles[k].upper() in {v.upper() for kk, v in colors.items() if kk.startswith('sky-')}:
        fails.append(f'{k} uses a sky/deep blue: deep blue is for links and focus only')

# ------------------------------------------------------------------ colour.md
def swatch_rows():
    o = []
    for k in ['ground', 'ground-2', 'surface', 'line', 'text', 'text-2', 'text-3', 'brand', 'brand-tint', 'action',
              'action-hover', 'action-pressed', 'on-action', 'link', 'accent', 'accent-2', 'focus-ring']:
        h = roles[k]
        o.append(f'| `{k}` | `{h}` | {contrast(h, G):.2f} | {contrast(h, S):.2f} | {SRC["role"][k]["$description"]} |')
    return '\n'.join(o)


colour_md = f"""# Colour: Warm Sky (refined)

{HEADER.replace('Do not edit by hand.', 'Edit tokens.json, then run `python3 build.py`.')}

Light grounds only. No dark mode, no black, no green brand colour, no lavender, no pink.

## What makes it ours (protect these)

Light blue plus navy is common in SaaS. What makes Klarable distinctive is the **Sky today unit
on the grey wall** and the **sun accent**, on a clean white ground:

1. **White ground, no cream.** Pages, cards and every brand file sit on white `{roles['ground']}`
   (Omar, 2 Dec: "no more cream background, only white background"). Cards are white too, set off
   by a `line` border; sunken bands are light grey `ground-2` `{roles['ground-2']}`. Cream
   (#F8F2E8) and its warm off-white relatives are gone: `build.py` fails on them.
2. **Sun appears once per view**: one small warm object (a disc, a badge, a highlight bar).
   Never text, never a status, never a large field.
3. **Sky `{roles['brand']}` does one big field per view** (a panel, a band, today's unit,
   illustration, the symbol). Sky is never a text colour and never a status, and white text never
   sits on it. Ink text on a Sky field is allowed (6.30 : 1), outdoors included.
   **Today is one unit: the last unit laid in the top course is Sky; earlier units in that course
   are earlier days, in the batch greys. A data grid is one wall per site, so its today row has one
   Sky unit per site that reported. Never a whole Sky course.** (Geometry: `device/README.md`.)
4. **Buttons are ink `{roles['action']}` with white `{roles['on-action']}` labels.** Primary, CTA and
   active nav. Never a blue button: deep blue buttons read as a bank or LinkedIn (R11 Egypt judge).
5. **Deep `{roles['link']}` is for links and focus only**: underlined inline links and the focus ring.
6. **Ink `{roles['text']}` replaces black** for all words and numbers.
7. **Stone is concrete grey, not warm.** The wall, lines, bands and the crew's block are neutral
   greys (stone-300 to 600), so nothing reads as cream next to white.

### Proportion and coral (the one statement; every other file points here)

| Colour | Share per view | Job |
| --- | --- | --- |
| Ground (white) | 60% | The page, always |
| Ink | 18% | Text, numbers, buttons |
| Sky | 10% | One field per view: today's unit, a panel, the symbol |
| Stone (concrete grey) | 6% | The wall, lines, bands |
| Deep | 3% | Links and the focus ring only |
| Sun | 1.5% | One small object per view |
| Coral | 1.5% | Missed days, the Chaser, illustration |

Roughly; it is a ceiling for the accents, not a quota. **Coral's role:** a missed day in the
course (dashed coral outline, always with a "Missed" legend), the Chaser crew member, and
illustration. Never a text colour, never a UI status (errors use `danger`), never a fill for
buttons or fields.

## Roles

Use roles in components (`bg-ground`, `text-text`, `bg-action`), not primitives.

| Role | Hex | On ground | On surface | Use |
| --- | --- | --- | --- | --- |
{swatch_rows()}

## Contrast table (WCAG 2.x, computed by build.py)

| Pair | Colours | Ratio | Result | Use |
| --- | --- | --- | --- | --- |
{chr(10).join(rows)}

### Text rules in one place

- All text: `text` (ink-900), `text-2` (ink-600). `text-3` only for placeholders and large hints.
- Buttons: `action` (ink-900) fill, `on-action` (white) label, `action-hover` (ink-800), `action-pressed` (ink-950).
- Links: `link` (deep sky-700), underlined. Focus: `focus-ring` (deep sky-700), 2 px ring on a 2 px ground offset.
- Secondary button: `surface` (white) fill, `text` label, `border-input` edge. Never a deep-blue fill or outline.
- On the sky field: ink text only (6.30 : 1), outdoors included. On sun: ink text only.
- **Never** `brand` (sky-400), `accent` (sun) or `accent-2` (coral) as a text colour, and never white text on any of them.

## Status

Success green, warning amber and danger crimson exist **only for states**, each with an icon and a
word. Green is never decorative and never a brand colour. Sun (`accent`) and warning are cousins:
sun never marks a state; warning always has its triangle icon.

## Data

Categorical order: {', '.join(f'{k.replace("chart-cat-", "")} `{v}`' for k, v in chart.items() if k.startswith('chart-cat'))}.
Seven colours, no purple. Sequential runs on the sky ramp; diverging runs coral to sky through a light grey.

## Crew

Four members: Closer (the wall face, concrete grey stone-400 `{crew['crew-closer']}`), Counter (sun), Planner (deep sky),
Chaser (coral). **The eyes are see-through holes with no colour** (whatever is behind the block shows
through; the eye-core tokens were removed in v1.2); pupils ink. The crew block is never Sky: Sky is
today's unit. Flat fills only. `crew/crew.py` reads these tokens to draw every crew file; interfaces never
redraw the crew from them. The crew uses the wall's stone-400 face and stone-500 mortar: neutral concrete
grey since v1.3 (the warm stone read as cream next to white).

## Motion colours

`--color-today` (sky-400): today's unit lands Sky and stays Sky. `--color-cured` (stone-400): yesterday's
unit cures to its batch grey when today lands. `--color-fresh-on-ink` (ink-600, cures to ink; logo colours are ink or white only, never deep): app-launch symbol build
only.
"""

open(os.path.join(HERE, 'tokens.css'), 'w').write(tokens_css)
open(os.path.join(HERE, 'tokens.tailwind.css'), 'w').write(tailwind_css)
open(os.path.join(HERE, 'tokens.ts'), 'w').write(tokens_ts)
open(os.path.join(HERE, 'colour.md'), 'w').write(colour_md)
json.dump({'pairs': [{'pair': p[0], 'fg': p[1], 'bg': p[2], 'ratio': round(contrast(p[1], p[2]), 2),
                      'required': p[4]} for p in pairs]},
          open(os.path.join(HERE, 'contrast.json'), 'w'), indent=2)

print(f'{len(all_colours)} colours, {len(pairs)} contrast pairs -> tokens.css, tokens.tailwind.css, tokens.ts, colour.md')
if fails:
    print('BRAND RULE FAILURES:')
    for f in fails:
        print('  -', f)
    sys.exit(1)
print('All brand-rule checks pass.')
