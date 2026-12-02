# Klarable brand guide

**If it's not in this kit, ask; don't invent.**

Version **1.3, 2 Dec 2026** (the final state: `brand/FINAL.md`). What changed: `CHANGELOG.md`.
What every file is for: `manifest.json`. One-page picture: `guidelines.png` (or open
`guidelines.html` from this folder).

This is a brand kit, not build instructions for any app or page: it holds the identity and the
rules for using it. Whoever builds a page or a product screen takes the files and rules from here
and designs the rest.

Klarable sells operations software to construction, contracting and trading companies, Egypt
first, then the Gulf. First product: **Klarable Field** (daily site reports). The buyer is a
55-year-old contractor-owner: **professional first, playful second.** The idea: every working day
is a block laid on yesterday's, and today is the one Sky block.

## Reading order

1. This file, all of it.
2. `tokens/colour.md`: the colour rules (the single source).
3. `logo/README.md`, then look at `logo/do-dont.png` and `logo/clear-space.png`.
4. `type/README.md`.
5. `copy/approved-copy.md`, `copy/voice.md`, `copy/glossary.md`, `copy/data-rules.md`.
6. `device/README.md` (open `device/reference.html` in a browser).
7. `crew/README.md` and `brand/system/mascot-role.md` (outside this folder).
8. `icons/README.md`, `motion/README.md`, `app-icons/README.md`, `social/README.md`.

## The rules

1. **Light only.** No dark mode, no theme toggle. **White ground (#FFFFFF), everywhere: no
   cream.** Cards and surfaces are white too, set off by a grey `line`; sunken bands are light grey
   (`ground-2`). The warm stone tones are gone: the wall, lines, bands and the crew's block are
   neutral concrete greys.
2. **No black.** Ink (#1D2B45) is the darkest colour, for all words and numbers.
3. **Sky (#7AB3E0) is never a text colour**, never a status, never under white text. Ink text on
   Sky is fine. One Sky field per view; on a wall, only today's unit is Sky.
4. **Buttons are ink with white labels.** **Deep blue (#2D6AA3) is for links (underlined) and the
   focus ring only**: never a button, fill, icon or logo colour.
5. Sun (#F3B23E) once per view, as one small object. Never text, never a status. No green brand
   colour, no pink, no lavender, no 3D, no heavy shadows.
6. **The wordmark alone is the default logo**: Section, in its bold weight (v1.3). The Coursed K
   symbol appears alone, only on the app icon, favicon, social avatar and signage. **Never side by
   side.** The logo is artwork: never typed in a font. Product names only as the pre-made lockups;
   Klarable Field is the one named product.
7. **Type is stock IBM Plex Sans** (headlines 600, UI 500, body 400) and **Plex Mono for times
   and IDs only**. No other fonts (no serif, no Inter), no 700.
8. **The crew only in moments** allowed by `brand/system/mascot-role.md` and `crew/README.md`:
   at most one small, silent block per screen. Never the logo, never beside a mark, never in the
   favicon, app icon or avatar, never on the **owner's dashboard** (no faces on KPIs, money, tables
   or charts, or anything an owner forwards to a client). Its eyes are see-through holes: never
   fill them with a colour; on deep, ink or a wall, use the white plate (`crew/README.md`).
9. **Copy only from `copy/approved-copy.md`**, verbatim. Anything else is a draft for Omar.
   "Close the day" is banned. No tagline is approved yet.
10. **No invented proof:** no customer names or logos, "trusted by" rows, numbers, ratings,
    testimonials, quotes, badges or prices. Where one is needed, leave a labelled empty
    placeholder for Omar.
11. **No photography** in the brand for now (Omar, 2 Dec: the image choices were wrong). The kit
    ships no photos, credits or grade; don't add stock or AI images in their place.
12. **Sample data follows each site's country work week** (`copy/data-rules.md`): Egypt Sat-Thu
    (Fri off), KSA Sun-Thu (Fri-Sat off), UAE Mon-Fri (Sat-Sun off); rest days shown as rest,
    never "missed". Only invented private sites; no state, army or military projects.
13. English only.

## Using the tokens

`tokens/tokens.json` holds every value; `python3 tokens/build.py` writes `tokens.css` (plain CSS
custom properties), `tokens.tailwind.css` (a Tailwind 4 theme), `tokens.ts` and `colour.md`, and
fails if a brand rule breaks (cream anywhere, a non-white ground, a non-ink button, black, green,
pink or lavender, a text pair under WCAG AA). Use roles, not primitives: `ground`, `surface`,
`line`, `text`, `text-2`, `action` / `on-action`, `link`, `focus-ring`, `brand` (the Sky field),
`accent` (the one sun object). In the Tailwind theme the default palette, `font-bold`,
`rounded-3xl`, `shadow-2xl` and `animate-bounce` don't compile.

## What's in the kit

| Folder | What | Read |
| --- | --- | --- |
| `logo/` | Wordmark (master, 24 px and 16 px cuts), product lockups, Coursed K symbol cuts; ink and white SVGs; PNGs; `Logo.tsx` (`Wordmark`, `ProductLockup`, `LogoSymbol`); `clear-space.png`, `do-dont.png` | `logo/README.md` |
| `app-icons/` | `favicon.ico` (ICO only, white K on ink), `apple-icon.png`, manifest and its icons (ink K on white) | `app-icons/README.md` |
| `social/` | Social avatar (ink K on a white tile), stock Plex TTFs | `social/README.md` |
| `tokens/` | `tokens.json` (the only hand-edited values) → `tokens.tailwind.css`, `tokens.css`, `tokens.ts`, `colour.md`, `contrast.json` | `tokens/colour.md` |
| `type/` | `fonts.ts` (Next.js), `fonts.css` + stock IBM Plex files, `type.css` | `type/README.md` |
| `device/` | The wall: spec, `wall.js` engine, `Wall.tsx`, React-free `reference.html`, static SVGs | `device/README.md` |
| `icons/` | 16 UI icons × 16/20/24 px, `Icon.tsx` | `icons/README.md` |
| `motion/` | Principles, `motion.css`, `motion-tokens.json`, reference clips | `motion/README.md` |
| `crew/` | The crew: poses, members, stickers, motion, sheet, grounds test, examples | `crew/README.md` |
| `copy/` | `approved-copy.md`, `voice.md`, `glossary.md`, `data-rules.md` | all four |
| `build/` | Scripts that made and check this kit; `validate.sh` runs every check | only to rebuild |

Reusable components (`logo/Logo.tsx`, `icons/Icon.tsx`, `device/Wall.tsx` with `wall.js`) are brand
assets: use them as they are, colours from the tokens, never redrawn. `build/components-check.mjs`
type-checks them (TypeScript strict, React 19).

## Where each rule lives

| Rule | Source |
| --- | --- |
| Colour roles, white ground, Sky (one unit = today), proportions, coral, contrast | `tokens/colour.md` (generated from `tokens.json`) |
| Logo use, colourways, clear space, minimum sizes, cuts | `logo/README.md` |
| Favicon and app icons | `app-icons/README.md` |
| Social avatar | `social/README.md` |
| Type families, weights, scale | `type/README.md` (values in `tokens.json`) |
| The wall's geometry | `device/README.md` (enforced in `device/wall.js`) |
| Motion | `motion/README.md` |
| Icons | `icons/README.md` |
| Crew: where it may appear | `crew/README.md`, from `brand/system/mascot-role.md` |
| Words, names, sample data, work weeks | `copy/` |

## Known gaps

- **Tagline, call-to-action labels, legal line:** not approved (`copy/approved-copy.md`).
- **Photography:** none in the brand for now; Omar decides if and when it comes back.
- **Print minimums** for the logo are not set: ask.

## Who to ask

Omar Sadek (product and engineering) owns the brand. Anything not covered here, or a rule that
blocks a design: ask him, with a mockup, before going further.
