# Brand kit changelog

## 1.3: bolder logo, white not cream, no photos, no site guidance (2 Dec 2026)

Omar's calls of 2 Dec (`brand/taste.md`, "2 Dec, later"). `manifest.json` is 1.3.0.

### Logo

- **The wordmark is bold.** Same Section drawing (the R15 generator, run heavier; no redraw): stems
  130 (were 100), bars 108 (were 84), bowls and spacing opened to match; x-height, ascender, the
  squared a, the flat-to-stem bowls and the K's angles unchanged. Three weights were tried
  (semibold+, bold, extra-bold) at 200 / 48 / 24 / 16 px in `concepts/R17-bold/`; bold won.
- **New pixel cuts:** `klarable-wordmark-24.svg` (24 px grid, stems 4 px) and
  `klarable-wordmark-16.svg` (16 px grid, stems 3 px) replace the one small cut
  (`klarable-wordmark-small.svg`, removed). `Logo.tsx` picks 16-19 / 20-24 / 25 and up.
- **Lockups:** descriptors in Plex Sans SemiBold (were Medium, which looked thin beside the bold
  wordmark), tracking −6, gaps 300 / 265.
- **Symbol unchanged:** its stem is now the wordmark's weight (0.190 vs 0.186 of the cap).
- **Colourways:** ink, and white on ink. The `-cream` files are now `-white` files.
- `clear-space.png`, `do-dont.png` redrawn (the photo panel is now "on sun, coral or a busy ground").

### White, not cream

- **Tokens:** `color.white` added; `ground`, `surface`, `on-action` and `cta-text` are white;
  `ground-2` light grey. The `stone` ramp is neutral concrete grey (was warm cream and plaster):
  50 #F8F8F8 … 400 #C6C6C6 (wall face, crew) · 500 #A6A6A6 (mortar) … 950 #262626. `sun-50` and
  `warning-50` moved off cream. The diverging chart midpoint is grey.
- **Token guard:** `build.py` now fails on cream (#F8F2E8, the old cream family and any light,
  warm, low-chroma off-white) and on a ground, surface or button label that isn't white (it used
  to fail on white).
- **Every asset re-rendered:** favicon (white K on ink), apple icon, manifest icons and app-icon
  master (white tiles), avatar, crew poses, members, stickers (white backing), crew sheet, grounds
  test (white plate), crew motion, motion reference clips, device SVGs and reference, icon sheet,
  guidelines, mascot-role examples.
- **Crew plate rule:** a white plate on deep, ink or a wall (was cream).
- `build/no-cream.py` scans every render (PNG, GIF frames, MP4 frames) for cream-family areas.

### Photography removed

- `photography/` deleted (28 interim photos × 4 crops, credits, grade script, shoot brief, contact
  sheet) and `build/photography.py`. No photo, credit or photo rule is left in the tokens,
  BRAND.md, manifest, guidelines, device, crew or examples.

### Website guidance removed

- `BRAND.md` is a brand guide now: no app set-up, page layout, "what to build first" or website
  checklist. `manifest.json` describes each file by kind and purpose (no `apps/website` paths).
- The OG card template (`social/opengraph-image.tsx`, `og-default.png`, `og-wall.svg`) and
  `build/next-check.mjs` (a throwaway website build) are removed; `build/components-check.mjs`
  type-checks `Logo.tsx`, `Icon.tsx`, `Wall.tsx` and `tokens.ts` on their own. The plain social
  avatar stays.
- Mascot-role example 01 (website hero) removed; 02 (deck cover) keeps its layout with a wall in
  place of the photo. `crew/README.md`, `logo/README.md`, `copy/` and the other READMEs talk about
  the brand, not the site. `device/svg/wall-hero-band.svg` is `wall-band.svg`.

### Checks

`build/validate.sh` adds: the cream guard, components type-check, see-through eyes
(`build/eyes-check.py`), no cream pixels, no photography, no website or landing-page guidance.

## 1.2: every file matches the final state (2 Dec 2026)

Nothing new was designed. Every reference image, build script and doc was brought in line with
`brand/FINAL.md` (audit: `AUDIT-2dec.md`). `manifest.json` is 1.2.0.

### Changed

- **Crew reference images redrawn:** `crew/sheet.png` and `crew/grounds-test.png` in IBM Plex Sans + Mono
  (they were in Klarable Sans) on the R14 wall from `device/wall.js` (was the R13 wall); the Closer's job
  reads "Finishes the report" (was "Closes the day"). The grounds test uses the shipped interim photos.
- **`crew/examples/` and `brand/system/mascot-role/` redrawn** from the shipped files only
  (`build/kit.mjs`): the Section wordmark alone (was the Humanist wordmark beside a dashed placeholder symbol),
  the Coursed K only as the tab favicon, IBM Plex (was Inter / Klarable Sans), see-through eyes, ink
  buttons, real credited photos (were hatched placeholders), sample data per `copy/data-rules.md`
  (Egypt week; no invented customer, no "trusted by" row, no state project). The owner dashboard
  example has no crew. `system/mascot-role/build.mjs` replaces `build.py` (which drew from the R7
  concept); `crew/examples.py` now copies 01, 02, 04 and 06 from it.
- `crew/examples/08-onboarding-first-run.png` redrawn with the kit: Plex, the Klarable Field lockup at
  25 px (was 18 px, under the lockup minimum). `moments.mjs` no longer draws 07 (crew on the owner
  dashboard): deleted, not just excluded.
- **Crew motion:** the units laid beside the crew are wall units (0.06 / 0.03 corners, 0.10 H mortar
  joints, filled perpends) and stay still: only the crew bounces. Captions in Plex (were Inter).
- **Motion reference clips** (`motion/reference/`): re-set in IBM Plex Sans (were Klarable Sans) and
  re-captured; timing unchanged. The symbol build now lays the K in ink: courses arrive ink-600 and cure
  to ink (was deep blue, against the ink-or-cream logo rule); `motion.fresh-on-ink` is ink-600.
- `icons/icons.png` redrawn in Plex from the shipped SVGs (`build/icons-sheet.mjs`); the 48 cuts are unchanged.
- `photography/interim/contact-sheet.png` redrawn in Plex Sans (was a Klarable Plex cut) with wall-unit
  corners on the course plates (`grade.py --sheet-only`); no photo was regraded.

### Removed

- **Eye-core tokens** `crew.core` and `crew.core-on-deep` (Sky fills for the eyes): the eyes are holes
  and have no colour. `colour.md` says so.
- **IBM Plex Serif** (fonts, `--font-serif`, `fonts.ts`, `.t-quote`): the brand uses Plex Sans and
  Plex Mono only.

## 1.1: the wordmark lands, type back to IBM Plex (1 Dec 2026)

Omar's final calls: the wordmark is **R15 "Section" exactly as first drawn** (he found it among
the best and said the R16 refinements made the letters worse, so R16 is not used); type goes back
to **stock IBM Plex Sans + Plex Mono**; the Coursed K stays; the wordmark alone is the default
logo and the symbol signs alone on icon-like surfaces, never side by side. Colour, crew, device,
icons, motion and photos are unchanged. `BRAND.md` is rewritten as the single entry point for the
website agent; `manifest.json` is 1.1.0.

### Added

- **`logo/`: the wordmark.** `klarable-wordmark.svg` (display master, 25 px ascender and up) and
  `klarable-wordmark-small.svg` (small cut on its 16 px grid, 16-24 px), ink and `-cream`, all
  `currentColor`; PNG @1x/@2x. From `concepts/R15-wordmark-A/svg/wordmark-F2-section{,-small}.svg`
  with invisible production fixes only (root `fill`, number clean-up, the small cut's box widened
  to a whole 85 px); `build/logo.py` proves each rasterises like the R15 file.
- **Product lockups** `logo/product/klarable-{field,crm,office}{,-cream}.svg` + PNGs: descriptor in
  stock IBM Plex Sans Medium, outlined, size and gap tuned optically, one baseline. Only Klarable
  Field may appear on the website for now (`copy/approved-copy.md`).
- **`Logo.tsx`:** `Wordmark` (picks the cut by `ascender`) and `ProductLockup`; the dashed stand-in box is removed.
- `logo/clear-space.png` (clear space = the wordmark's x-height; minimum sizes); `logo/do-dont.png`
  redone with the wordmark.
- **`social/`:** `opengraph-image.tsx` (Next.js 16 OG card, 1200 × 630: real wordmark, an approved
  line, the wall with today in Sky), `og-default.png` (as Next renders it), `og-wall.svg`, stock
  Plex Sans TTFs for `next/og`; `avatar-400/800.png` (the K on the cream tile, circle-crop safe).
- `build/next-check.mjs`: copies the package to its manifest destinations in a real Next 16.4.6
  app, runs `tsc` and `next build`, checks fonts, header logo, wall colours and the OG card in Chromium.
- `build/clear-space.html` (source of `clear-space.png`).

### Changed

- **Type: stock IBM Plex Sans** for headlines and UI, Plex Mono for times and IDs, loaded with
  `next/font/google` (`type/fonts.ts`). `fonts.css` uses the stock Plex Sans woff2 for static pages;
  `type.css` and `type/README.md` rewritten; scale values unchanged.
- **Tokens:** `font.family.sans` is IBM Plex Sans; `font.family.display` points at it
  (`--font-display: var(--font-sans)`), so `font-display` keeps working. `tokens.tailwind.css` now
  uses `@theme static`: without it Tailwind dropped the colour variables that `Wall.tsx` reads, and
  the wall rendered black in a real app.
- **Crew stickers** re-outlined in Plex Sans SemiBold (`crew.py`, `crew/build.py`); no other crew file changed.
- `manifest.json`: destinations follow the monorepo's `src/` layout (`apps/website/src/app/...`,
  `src/components/brand/...`, `src/lib/brand/...`); new `social/` rules; wordmark placeholders gone.
- `guidelines.html`/`.png` rebuilt with the wordmark, lockup, OG card, avatar and Plex.
- `copy/approved-copy.md`, `photography/README.md`: wording changed to "placeholder" (no change in meaning).
- `build/validate.sh` also runs the Next.js check (with TypeScript) and a check for leftover placeholder wording.

### Removed

- **Klarable Sans** (Display and Text, v1.300): web, full-set and desktop files, its `OFL.txt`,
  `FONTLOG.txt` and `VERSION`. It stays in `concepts/R13-type` only and is not part of the brand.
- The dashed wordmark stand-in component and every wordmark placeholder.

### Not shipped (and why)

- A deep-blue wordmark: deep is for links and the focus ring only (`tokens/colour.md` rule 5), so
  the logo colourways stay ink and cream.

## 1.0, round 14: integration (30 Nov 2026)

The package now carries everything R13 and R14 made, so the website agent builds from it alone
(R13 craft judge N1 and X4: "the handoff still describes an old round"). `BRAND.md` is rewritten
as the single entry point; `manifest.json` (1.0.0) lists every file and its place in a Next.js 16 app.

### Added

- **`logo/`: the Coursed K symbol** (concepts/R13-mark): master, small cut, hinted 16/24/32,
  each in ink and cream, all outlined `currentColor` SVGs (no `<text>`, ids, background or
  `width`/`height`); PNGs at 256/512/1024; `Logo.tsx` (`LogoSymbol` picks the cut by size;
  a dashed wordmark stand-in); `do-dont.png`. Colourways closed to ink and cream-on-ink: the R13 "reversed on
  deep" files are not shipped (deep is links and focus only).
- **`app-icons/`:** the R13-mark Next.js set. **ICO only, no SVG favicon** (Chrome blurs any SVG
  favicon at 16 px and prefers it over the ICO): `favicon.ico` 16/32/48, cream K on an ink tile;
  `apple-icon.png` 180, cream tile, cap 0.62; `manifest.ts`; `icon-192/512.png` (512 also maskable).
- **`type/`: Klarable Sans Display + Text v1.300** (OFL, with `OFL.txt` and `FONTLOG.txt`),
  renamed to kebab-case web files plus full-set and desktop cuts; Plex Mono stays for times and
  IDs, Plex Serif for quotes. New `fonts.ts` (`--font-display`, `--font-sans`, `--font-mono`,
  `--font-serif`), `fonts.css`, `type.css`; Display on display/h1-h3/KPIs, Text below. IBM Plex
  Sans is removed. Font load verified in Chromium (`build/shoot.mjs`).
- **`device/`** (concepts/R14-world): the course spec (unit 1.9 : 1, running bond, mortar beds
  0.10 h, corners by size, no cut below a half-bat, one Sky block per wall = today's last unit),
  `wall.js` engine ported line for line with the checks, `Wall.tsx` (`Wall`, `CountWall`,
  `Divider`, token CSS variables only), React-free `reference.html` (runs the checks), static SVGs.
  The ≤ 4% trim holds for runs at least 16 h wide; the spec now says so.
- **`icons/`:** the 16 R14 icons at 16/20/24 (+ marketing 24), `weights.md`, `icons.png`, `Icon.tsx`.
- **`motion/`** (concepts/R13-motion): principles, `motion.css`, `motion-tokens.json`, three
  reference scenes (`ui-sent`, `ui-progress`, `logo-symbol`). Scenes that show the old wordmark
  (`logo-wordmark`, `ui-page`) or the pre-redraw crew (`crew-sent`) are left out; the crew's
  celebration is in `crew/motion/`.
- **`photography/`:** the 28 interim photos graded (concepts/R13-photo, r13-26 regraded in R14),
  four crops each, `credits.csv` (R14), `CREDITS.md` with every credit line, the BY-SA rules,
  `grade.py`, the shoot brief.
- `build/`: the scripts that make the package, and `validate.sh`.

### Changed

- **Tokens.** `font.family.display` (Klarable Sans Display) and `sans` (Klarable Sans Text);
  typography tokens name their family. Motion replaced by R13's (ease set/lay/move/draw/lift/press,
  crew spring outside Tailwind, durations press…moment, staggers, distances, press scale, colours
  `today`/`cured`/`fresh-on-ink`); Tailwind gets `ease-*` and `animate-enter/exit/swap/laid/cure`
  (default `animate-*` removed, so `animate-bounce` doesn't compile). Reduced motion = the end
  state. `tokens/motion.md` moved to `motion/README.md`. `check-tailwind.sh` checks the new utilities.
- **Crew tokens cleaned.** `crew.concrete` (#CFC3B1), `lip`, `foot`, `fleck`, `bed` and `joint`
  removed (no longer read since R14); `crew.closer` points to stone-400. Every crew SVG still uses
  token colours only (checked).
- **`tokens/colour.md`, the single rule source, gains the Sky-block rule:** "Today is one unit:
  the last unit laid in the top course is Sky; earlier units in that course are earlier days, in
  the batch tones. A data grid is one wall per site, so its today row has one Sky unit per site
  that reported. Never a whole Sky course." "Today's course" became "today's unit" in rule 3, the
  proportion table and the `brand` description.
- `guidelines.html`/`.png` rebuilt on the real symbol, Klarable Sans, the device, icons, photos and
  the redrawn crew sheet; no application mock-ups.
- `copy/approved-copy.md`: the hero headline placeholder reworded (no placeholder text).

### Gaps (for the lead)

- **Wordmark and product lockups are not shipped:** Omar rejected the Humanist wordmark; a new
  one is being drawn. Marked placeholders in `logo/README.md` and `manifest.json`; the header
  uses a dashed stand-in. OG images and the avatar wait for it.
- **Crew owner:** `crew/examples/07-owner-dashboard-all-in.png` shows the crew on the owner's
  dashboard (forbidden by `system/mascot-role.md`) and `crew/README.md` still lists it as allowed.
  It is excluded from `manifest.json`; move the "all in" moment to the site engineer's app.
  `crew/examples/01, 02, 04` are R12 layouts and may show the old wordmark: reference only.
- `crew/sheet.png` in `guidelines.png` is the redrawn crew (sheet newer than the redraw notice).
- Open from the judges, outside this folder: icon `materials-16`/`works-16` legibility (N2),
  symbol optical centre (M7), the 4.4 s crew moment vs the 2.8 s `moment` token.

## 0.95, round 13: rules hygiene (30 Nov 2026)

From `reviews/R12-judge-craft.md` (N1, N6, H8) and `reviews/R12-judge-egypt.md` (fixes 3, 4).

### Settled

- **Sky and text.** Sky (`brand`, sky-400) is never a text colour and never sits under
  white text. Ink text on a Sky field is allowed (6.30 : 1), outdoors included, so the
  billboard is inside the rule, not an exception.
- **One proportion table:** ground 60, ink 18, Sky 10, stone 6, deep 3, sun 1.5, coral 1.5.
  It is the R12 poster's table (it sums to 100); the old guidelines bar (deep 1.5,
  sun + coral 3) is gone.
- **Coral's role:** a missed day in the course (dashed outline, with a "Missed" legend),
  the Chaser, illustration. Never a text colour, never a UI status (errors use `danger`).
- **Work week per country:** Egypt Sat-Thu (Fri off), KSA Sun-Thu (Fri-Sat off), UAE
  Mon-Fri (Sat-Sun off). Sample data follows each site's country, row by row.
- **Logo:** the Humanist wordmark signs every surface. The Coursed K symbol (finishing in
  `concepts/R13-mark`) appears alone, only on the app icon, favicon, avatar and signage.
  Never "K Klarable" side by side; the symbol + wordmark lockups are dropped.

### Files changed

- `tokens/tokens.json` (descriptions only, no values), `tokens/build.py` (colour.md
  text and contrast labels), `tokens/colour.md` (regenerated): Sky rule, proportion
  table, coral role. Sky-ramp description no longer says 700 is "action". Build and
  Tailwind checks pass; `tokens.css`, `tokens.tailwind.css` and `tokens.ts` are unchanged.
- `BRAND.md`: v0.95; hard rules 4, 5, 8, 9; checklist; gaps; new "Where each rule
  lives" table.
- `guidelines.html` / `guidelines.png`: Sky chip, Sky and coral swatches, proportion bar,
  Sky panel label, logo panel (decision, files in v1.0), sample-data line, footer.
- `logo/README.md`: rewritten for the final marks; placeholders left for the integration step.
- `copy/data-rules.md` §1 and checklist, `copy/approved-copy.md`: work week per country.
- `concepts/R12-photo/shoot-brief.md`: shots 41-57: hi-vis and hard-hat close-ups,
  billboard and hoarding plate, Cairo sky reference plate (five times of day, clear
  winter day, haze) with a Sky card in frame; where not to shoot; half a day added.

### Where the rules are stated

| Rule | Source | Agrees now | Still disagrees (owner to fix) |
| --- | --- | --- | --- |
| Sky and text | `tokens/colour.md` | BRAND.md rule 4, guidelines, logo README, tokens.json | `concepts/R12-world/device.png` rule 1 ("Sky never carries text", `build/device.mjs` l.88): should read "Sky is never a text colour; ink text on it is fine". Poster caption (`reviews/R12-boards/build/apps.mjs` l.407, "except outdoors"): same wording. `compare.mjs` l.12 "open rule" note: closed. |
| Proportions, coral | `tokens/colour.md` | guidelines bar, R12 poster table (already 60/18/10/6/3/1.5/1.5, "missed days, crew") | `device.png` colour card lists coral only as "missed day": add the Chaser. Device "2 · Data" card shows Today as a Sky row, the dashboard as an ink-outlined column (craft N11). |
| Work week | `copy/data-rules.md` §1 | BRAND.md, approved-copy, guidelines | R12 dashboard: "Riyadh office fit-out" has a Saturday report; KSA rests Saturday. |
| Logo | `logo/README.md` | BRAND.md, guidelines | `manifest.json` status and logo paths (not edited this round); `photography/README.md` shot list predates the brief's plates. |

### Not done here

- No logo, symbol, world or type files touched. Logo files land in v1.0.
- Arabic for Saudi signage (Egypt judge fix 7) stays Omar's decision.

## 0.9, round 12 (30 Nov 2026)

Ink buttons, one crew drawing, sample data rules. See the end of `BRAND.md`.
