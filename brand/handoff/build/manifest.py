#!/usr/bin/env python3
"""Write handoff/manifest.json: every file in the brand kit and what it is for.
The kit is a brand kit, not build instructions for any app: files are described by purpose, not by
where they go. Kind: "read" (rules and references), "asset" (use as is), "component" (a reusable brand
component: copy as is), "source" (the value a build reads), "build" (rebuilds or checks the kit)."""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); HO = os.path.dirname(HERE)
SKIP_DIRS = {'__pycache__', 'node_modules'}
EXCLUDED = {}


def rule(p):
    R = [  # (regex, kind, purpose)
        (r'^BRAND\.md$', 'read', 'Start here: the brand guide'),
        (r'^CHANGELOG\.md$', 'read', 'What changed, by version'),
        (r'^AUDIT-2dec\.md$', 'read', 'The 2 Dec audits against brand/FINAL.md (file, problem, fix)'),
        (r'^manifest\.json$', 'read', 'This file'),
        (r'^guidelines\.(html|png)$', 'read', 'One-page overview of the brand'),
        (r'^tokens/tokens\.json$', 'source', 'Every brand value (DTCG); edit here, then python3 tokens/build.py'),
        (r'^tokens/tokens\.tailwind\.css$', 'asset', 'Tokens as a Tailwind 4 theme (generated)'),
        (r'^tokens/tokens\.ts$', 'asset', 'Tokens as a TypeScript object, for charts, emails and generated images (generated)'),
        (r'^tokens/tokens\.css$', 'asset', 'Tokens as plain CSS custom properties (generated)'),
        (r'^tokens/colour\.md$', 'read', 'The colour rules (single source) and contrast table (generated)'),
        (r'^tokens/contrast\.json$', 'read', 'Contrast ratios of every text pair (generated)'),
        (r'^tokens/', 'build', 'Token build and Tailwind check; fails on a broken brand rule'),
        (r'^type/fonts\.ts$', 'asset', 'IBM Plex Sans and Plex Mono through next/font/google, for Next.js apps'),
        (r'^type/type\.css$', 'asset', 'Optional element type defaults on the tokens'),
        (r'^type/fonts\.css$', 'asset', '@font-face for IBM Plex from type/fonts, for static pages and documents'),
        (r'^type/fonts/', 'asset', 'Stock IBM Plex file or its licence (OFL)'),
        (r'^type/README\.md$', 'read', 'Type rules and scale'),
        (r'^logo/Logo\.tsx$', 'component', 'React: Wordmark (the default logo), ProductLockup, LogoSymbol; picks the cut for the size'),
        (r'^logo/product/.*\.svg$', 'asset', 'Product lockup (wordmark + descriptor), outlined, currentColor'),
        (r'^logo/klarable-wordmark.*\.svg$', 'asset', 'Wordmark (Section, bold), outlined, currentColor'),
        (r'^logo/.*\.svg$', 'asset', 'Coursed K symbol, outlined, currentColor'),
        (r'^logo/png/', 'asset', 'Logo PNG for email, decks and places without SVG'),
        (r'^logo/do-dont\.png$', 'read', 'Logo do and don\'t'),
        (r'^logo/clear-space\.png$', 'read', 'Clear space and minimum sizes'),
        (r'^logo/README\.md$', 'read', 'Logo rules, files, sizes'),
        (r'^social/fonts/.*\.ttf$', 'asset', 'Stock IBM Plex Sans TTF (outlines the lockup descriptors; for tools that need TTF)'),
        (r'^social/fonts/OFL-IBM-Plex\.txt$', 'asset', 'Font licence (ship with the fonts)'),
        (r'^social/avatar-\d+\.png$', 'asset', 'Social profile picture (LinkedIn, X): the Coursed K on a white tile'),
        (r'^social/README\.md$', 'read', 'The social avatar'),
        (r'^app-icons/next/app/favicon\.ico$', 'asset', 'Favicon, ICO only (16/32/48 px pixel cuts): white K on an ink tile'),
        (r'^app-icons/next/app/apple-icon\.png$', 'asset', 'Apple touch icon, 180 px: ink K on a white tile'),
        (r'^app-icons/next/app/manifest\.ts$', 'asset', 'Web app manifest (name, white theme colour, icons), Next.js file form'),
        (r'^app-icons/next/public/', 'asset', 'App icon PNG for the web app manifest'),
        (r'^app-icons/source/', 'asset', 'App-icon master and favicon frames'),
        (r'^app-icons/README\.md$', 'read', 'App icons, favicon decision (ICO only)'),
        (r'^icons/Icon\.tsx$', 'component', 'React: the 16 UI icons, 16/20/24 px'),
        (r'^icons/svg/.*-marketing-24\.svg$', 'asset', 'Two-tone marketing icon (feature lists only)'),
        (r'^icons/svg/', 'asset', 'Icon cut as a file (Icon.tsx carries the same drawing)'),
        (r'^icons/', 'read', 'Icon rules, coverage, sheet'),
        (r'^device/wall\.js$', 'component', 'The wall engine (no dependencies)'),
        (r'^device/wall\.d\.ts$', 'component', 'Types for wall.js'),
        (r'^device/Wall\.tsx$', 'component', 'React: Wall, CountWall, Divider'),
        (r'^device/svg/', 'asset', 'Static wall SVG with token hex, for decks and design tools'),
        (r'^device/', 'read', 'Device spec and reference'),
        (r'^motion/motion\.css$', 'asset', 'Optional ready-made motion classes on the tokens'),
        (r'^motion/motion-tokens\.json$', 'asset', 'Motion tokens, resolved (generated)'),
        (r'^motion/reference/', 'read', 'Motion reference clip'),
        (r'^motion/', 'read', 'Motion principles'),
        (r'^crew/svg/', 'asset', 'Crew pose (where it may appear: crew/README.md)'),
        (r'^crew/png/', 'asset', 'Crew pose PNG for email and decks'),
        (r'^crew/stickers/', 'asset', 'WhatsApp sticker (Level 3, informal channels only)'),
        (r'^crew/README\.md$', 'read', 'Where the crew may and may not appear'),
        (r'^crew/(sheet|grounds-test)\.png$', 'read', 'Crew master sheet / grounds and plate test'),
        (r'^crew/examples/', 'read', 'Example of the crew\'s place (deck, product, stickers)'),
        (r'^crew/motion/', 'read', 'Crew motion reference'),
        (r'^crew/.*\.(py|mjs)$', 'build', 'Crew build source (crew.py is the one drawing)'),
        (r'^copy/', 'read', 'Words and sample data'),
        (r'^build/kit\.mjs$', 'build', 'Drawing kit for the reference images (Plex, logo files, crew SVGs, wall.js, icons)'),
        (r'^build/', 'build', 'Kit build or check script'),
    ]
    for rx, kind, purpose in R:
        if re.match(rx, p):
            return kind, purpose
    raise SystemExit('no manifest rule for ' + p)


files = []
for root, dirs, fs in os.walk(HO):
    dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS and not d.startswith('.'))
    for f in sorted(fs):
        if f.startswith('.'): continue
        p = os.path.relpath(os.path.join(root, f), HO)
        if p in EXCLUDED: continue
        kind, purpose = rule(p)
        files.append({'file': p, 'kind': kind, 'purpose': purpose})
man = {
    'package': 'klarable-brand',
    'version': '1.3.0',
    'date': '2026-12-02',
    'what': 'The Klarable brand kit: identity, colour, type, the wall, icons, motion, the crew, copy. Not build instructions for any app or page.',
    'ground': '#FFFFFF (white; no cream anywhere)',
    'fonts': 'IBM Plex Sans + IBM Plex Mono (stock, OFL)',
    'logo': {'default': 'logo/klarable-wordmark.svg (Section, bold; Wordmark in Logo.tsx)', 'symbol_only_on': ['app icon', 'favicon', 'social avatar', 'signage'], 'side_by_side': False},
    'photography': 'Not part of the brand for now',
    'files': files,
    'excluded': [{'file': k, 'why': v} for k, v in EXCLUDED.items()],
}
json.dump(man, open(os.path.join(HO, 'manifest.json'), 'w'), indent=2)
print(len(files), 'files in manifest.json')
