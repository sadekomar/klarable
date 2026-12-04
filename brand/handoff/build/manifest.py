#!/usr/bin/env python3
"""Write handoff/manifest.json: every file in the package, what it is, and where it goes in apps/website
(Next.js 16 app router, src/ layout as in the monorepo). destination null = reference or source only."""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); HO = os.path.dirname(HERE)
W = 'apps/website/'
S = W + 'src/'
SKIP_DIRS = {'__pycache__', 'node_modules'}
EXCLUDED = {}   # v1.2: the old crew/examples/07 (crew on the owner dashboard) is deleted, not excluded


def rule(p):
    b = os.path.basename(p)
    R = [  # (regex, destination or None, purpose)
        (r'^BRAND\.md$', None, 'Read first: the single entry point'),
        (r'^CHANGELOG\.md$', None, 'Read: what changed, by version'),
        (r'^AUDIT-2dec\.md$', None, 'Read: the 2 Dec audit against brand/FINAL.md (file, problem, fix)'),
        (r'^manifest\.json$', None, 'This file'),
        (r'^guidelines\.(html|png)$', None, 'Read: one-page overview'),
        (r'^tokens/tokens\.tailwind\.css$', S + 'app/brand/tokens.tailwind.css', 'Tailwind 4 theme; import after tailwindcss in globals.css'),
        (r'^tokens/tokens\.ts$', S + 'lib/brand/tokens.ts', 'Token values for JS (themeColor, OG images, charts)'),
        (r'^tokens/tokens\.css$', None, 'Plain CSS variables, for pages without Tailwind (used by guidelines.html and device/reference.html)'),
        (r'^tokens/tokens\.json$', None, 'Source of every value (DTCG); edit here, then python3 tokens/build.py'),
        (r'^tokens/colour\.md$', None, 'Read: the colour rules (single source), contrast table'),
        (r'^tokens/', None, 'Token tooling or generated report'),
        (r'^type/fonts\.ts$', S + 'app/fonts.ts', 'next/font/google setup: IBM Plex Sans and Plex Mono'),
        (r'^type/type\.css$', S + 'app/brand/type.css', 'Optional element type defaults on the tokens'),
        (r'^type/fonts\.css$', None, '@font-face for pages without Next.js'),
        (r'^type/fonts/', None, 'Stock IBM Plex file or licence, for fonts.css (the website uses next/font/google)'),
        (r'^type/README\.md$', None, 'Read: type rules, scale, setup'),
        (r'^logo/Logo\.tsx$', S + 'components/brand/Logo.tsx', 'Wordmark (default logo), ProductLockup, LogoSymbol'),
        (r'^logo/product/.*\.svg$', W + 'public/brand/logo/product/' + b, 'Product lockup, outlined, currentColor'),
        (r'^logo/klarable-wordmark.*\.svg$', W + 'public/brand/logo/' + b, 'Wordmark (R15 Section), outlined, currentColor'),
        (r'^logo/.*\.svg$', W + 'public/brand/logo/' + b, 'Coursed K symbol, outlined, currentColor'),
        (r'^logo/png/', None, 'Logo PNG for email, decks and places without SVG'),
        (r'^logo/do-dont\.png$', None, 'Read: logo do and don\'t'),
        (r'^logo/clear-space\.png$', None, 'Read: clear space and minimum sizes'),
        (r'^logo/README\.md$', None, 'Read: logo rules, files, sizes'),
        (r'^social/opengraph-image\.tsx$', S + 'app/opengraph-image.tsx', 'OG / social card template (1200 x 630), rendered by Next at build'),
        (r'^social/og-wall\.svg$', W + 'public/brand/social/og-wall.svg', 'The wall on the OG card (from device/wall.js)'),
        (r'^social/fonts/.*\.ttf$', W + 'assets/fonts/' + b, 'Stock IBM Plex Sans TTF for the OG card (next/og reads TTF, not woff2)'),
        (r'^social/fonts/OFL-IBM-Plex\.txt$', W + 'assets/fonts/OFL-IBM-Plex.txt', 'Font licence (ship with the fonts)'),
        (r'^social/og-default\.png$', None, 'Read: the OG card as Next renders it'),
        (r'^social/avatar-\d+\.png$', None, 'LinkedIn / X profile picture: upload, not deployed'),
        (r'^social/README\.md$', None, 'Read: OG card and avatar'),
        (r'^app-icons/next/app/(.+)$', None, None),
        (r'^app-icons/next/public/(.+)$', None, None),
        (r'^app-icons/source/', None, 'App-icon master and favicon frames (not deployed)'),
        (r'^app-icons/README\.md$', None, 'Read: favicon decision (ICO only) and head tags'),
        (r'^icons/Icon\.tsx$', S + 'components/brand/Icon.tsx', 'UI icons, 16 × 16/20/24 px, inline'),
        (r'^icons/svg/.*-marketing-24\.svg$', W + 'public/brand/icons/' + b, 'Two-tone marketing icon (feature lists only)'),
        (r'^icons/svg/', None, 'Icon cut as a file (Icon.tsx carries the same drawing)'),
        (r'^icons/', None, 'Read: icon rules, coverage, sheet'),
        (r'^device/wall\.js$', S + 'components/brand/wall.js', 'The wall engine (no dependencies)'),
        (r'^device/wall\.d\.ts$', S + 'components/brand/wall.d.ts', 'Types for wall.js'),
        (r'^device/Wall\.tsx$', S + 'components/brand/Wall.tsx', 'Wall, CountWall, Divider components'),
        (r'^device/', None, 'Read: device spec and reference'),
        (r'^motion/motion\.css$', S + 'app/brand/motion.css', 'Optional ready-made motion classes'),
        (r'^motion/reference/', None, 'Motion reference clip (not deployed)'),
        (r'^motion/', None, 'Read: motion principles and tokens'),
        (r'^crew/svg/', W + 'public/brand/crew/' + b, 'Crew pose (where it may appear: crew/README.md)'),
        (r'^crew/stickers/.*\.png$', W + 'public/brand/stickers/' + b, 'WhatsApp sticker, marketing only'),
        (r'^crew/README\.md$', None, 'Read: where the crew may and may not appear'),
        (r'^crew/sheet\.png$', None, 'Read: crew master sheet'),
        (r'^crew/.*\.(py|mjs)$', None, 'Crew build source (crew.py is the one drawing)'),
        (r'^crew/', None, 'Crew reference (PNG for email/decks, motion, examples)'),
        (r'^photography/interim/contact-sheet\.png$', None, 'Read: every interim photo and its grade'),
        (r'^photography/interim/', W + 'public/photos/' + b, 'Interim licensed photo, graded (credit line: photography/CREDITS.md)'),
        (r'^photography/', None, 'Read: photo rules, licences, credits, grade, shoot brief'),
        (r'^copy/', None, 'Read: words and sample data'),
        (r'^build/kit\.mjs$', None, 'Drawing kit for the reference images (Plex, logo files, crew SVGs, wall.js, icons, photos); rebuild only'),
        (r'^build/next-check\.png$', None, 'Screenshot of the package running in a Next.js 16 app (build/next-check.mjs)'),
        (r'^build/', None, 'Package build or check script (rebuild only)'),
    ]
    for rx, dest, purpose in R:
        m = re.match(rx, p)
        if not m: continue
        if p.startswith('app-icons/next/app/'):
            return S + 'app/' + m.group(1), 'Next.js metadata file (Next writes the head tags)'
        if p.startswith('app-icons/next/public/'):
            return W + 'public/' + m.group(1), 'Manifest icon'
        return dest, purpose
    raise SystemExit('no manifest rule for ' + p)


files = []
for root, dirs, fs in os.walk(HO):
    dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS and not d.startswith('.'))
    for f in sorted(fs):
        if f.startswith('.'): continue
        p = os.path.relpath(os.path.join(root, f), HO)
        if p in EXCLUDED: continue
        dest, purpose = rule(p)
        files.append({'file': p, 'purpose': purpose, 'destination': dest})
man = {
    'package': 'klarable-brand',
    'version': '1.2.0',
    'date': '2026-12-01',
    'app': 'apps/website in the klarable monorepo (Next.js 16 app router, src/ layout, Tailwind 4)',
    'fonts': 'IBM Plex Sans + IBM Plex Mono (stock, OFL) via next/font/google',
    'logo': {'default': 'logo/klarable-wordmark.svg (Wordmark in Logo.tsx)', 'symbol_only_on': ['app icon', 'favicon', 'social avatar', 'signage'], 'side_by_side': False},
    'files': files,
    'excluded': [{'file': k, 'why': v} for k, v in EXCLUDED.items()],
}
json.dump(man, open(os.path.join(HO, 'manifest.json'), 'w'), indent=2)
print(len(files), 'files in manifest.json')
