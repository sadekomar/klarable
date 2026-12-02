# Audits, 2 Dec 2026: every brand file against FINAL.md

## Second pass (v1.3): Omar's later calls

Omar, 2 Dec, later: "make the logo more bold", "no more cream background, only white background",
"the image choices are wrong, remove them from the branding", "no landing page guidance, another
agent will build it from scratch". Scope as before: `brand/` except `concepts/` and `reviews/`
(history), plus a new `concepts/R17-bold/` for the weight studies.

| Area | Was | Now |
| --- | --- | --- |
| Wordmark | R15 Section at stem 100 | Same drawing at stem 130 (bold), new 24 and 16 px cuts; lockup descriptors SemiBold |
| Ground and labels | Cream #F8F2E8, surface #FFFDF9, cream button labels | White #FFFFFF; light grey bands |
| Stone | Warm cream-to-plaster ramp | Neutral concrete greys (wall, lines, bands, crew) |
| Token guard | Failed on a white ground | Fails on cream and its relatives, and on a non-white ground |
| Favicon, app icons, avatar | Cream K on ink; cream tiles | White K on ink; white tiles (recoloured pixel for pixel) |
| Crew plate, stickers | Cream plate; white backing | White plate; white backing |
| Photography | 28 interim photos, credits, grade, rules | Removed everywhere |
| Website guidance | BRAND.md as a website build brief, `apps/website` paths, OG card template, Next.js site check, website hero example | Removed; BRAND.md is a brand guide, manifest by purpose, components checked on their own |

Every regenerated image was opened at full size. Checks: `build/validate.sh` (all pass), with the
new `no-cream.py` (94 renders, no cream-family area), `eyes-check.py` (11 crew PNGs with their
see-through holes, 6 stickers with white backing in them) and the components type-check.

Left alone (logs and history): `brand/decisions.md`, `brand/taste.md`, `brand/index.md`,
`brand/platform.md` and the other round notes still mention cream and photos as they were then.

## First pass (v1.2)

Scope: `brand/` except `concepts/` and `reviews/` (history). `decisions.md` and `taste.md` are logs and
were left alone. Every image in scope was opened; every text file was searched. Result: handoff v1.2
(`CHANGELOG.md`).

### Images

| File | Problem | Fix |
| --- | --- | --- |
| `crew/sheet.png` | Labels in Klarable Sans; the crew laid on the R13 wall; the Closer "Closes the day" | Redrawn: IBM Plex, R14 count wall from `device/wall.js`, "Finishes the report" |
| `crew/grounds-test.png` | Klarable Sans; R13 wall background (no today unit); photos read from `concepts/` | Redrawn: Plex, R14 wall with its one Sky unit, the shipped interim photos |
| `crew/examples/01-website-hero.png` | Placeholder symbol box beside the wordmark ("K Klarable"); Inter; hatched fake photo; a "trusted by" row of client chips | Redrawn from the shipped kit: Section wordmark alone, Plex, real credited photo (r13-01, CC0), no proof row |
| `crew/examples/02-deck-cover.png` | Placeholder symbol beside the wordmark; Inter; invented customer and named client person; fake photo | Redrawn: wordmark alone, customer left as a labelled placeholder for Omar, real photo (r13-04) |
| `crew/examples/04-foreman-report.png` | Inter; old R7 drawing; "All on record" copy | Redrawn: Plex, shipped `crew-sent` file, ink buttons, one dataset (Day 214, 17:42) |
| `crew/examples/06-whatsapp-stickers.png` | Inter; wordmark in an off-list grey | Redrawn: Plex, shipped sticker PNGs, ink wordmark |
| `crew/examples/08-onboarding-first-run.png` | Klarable Sans; Klarable Field lockup at 18 px (minimum is 25) | Redrawn: Plex, lockup at 25 px |
| `system/mascot-role/01-06*.png` (6) | Humanist-era wordmark with a placeholder symbol box; Inter; R7 crew with sky-blue filled eyes (04, 05, 06); deep-blue buttons (04, 05); green status dots and state-like sites (New Capital, pump house, school) on the owner dashboard (03); fake photos | All six rebuilt with `build.mjs`: Section wordmark alone, the Coursed K only as tab favicon, Plex, see-through eyes, ink buttons, real photos, data rules. 03 has no crew |
| `system/mascot-role/svg/*.svg` (6) | Sources of the above, same faults | Deleted (replaced by `build.mjs`) |
| `crew/motion/crew-sent-celebrate.gif`, `crew-idle.gif` | Laid units beside the crew drawn with the crew's soft corners and gaps between them (a keycap row, no mortar perpends); in the celebration the laid units hop too (wall cheers, killed) | Laid units are R14 wall units (0.06 / 0.03 corners, 0.10 H joints, filled perpends) and stay still; re-captured |
| `crew/motion/*.html` | Captions and button set in Inter | Plex (`type/fonts.css`) |
| `motion/reference/` gifs, mp4, strips, html (12) | Set in Klarable Sans | Re-set in IBM Plex Sans and re-captured; timing unchanged |
| `motion/reference/*/logo-symbol.*`, `motion.fresh-on-ink` | The K's courses arrived deep blue before curing to ink; logo colours are ink or cream only | Courses arrive ink-600 and cure to ink (lead decision); token is ink-600; re-captured |
| `icons/icons.png` | Set in Klarable Sans | Redrawn in Plex from the shipped SVGs (`build/icons-sheet.mjs`) |
| `photography/interim/contact-sheet.png` | Labels in a Klarable Plex cut, Arabic author name as empty boxes, course plates with the old 0.20 / 0.08 corners | Redrawn: Plex Sans, "name in CREDITS.md" for non-Latin names, wall-unit corners; no photo regraded |
| `guidelines.png` | Embedded the old crew sheet; v1.1 | Re-shot (`build/shoot.mjs`); `device.png`, `do-dont.png`, `clear-space.png` re-shot, unchanged |
| `eye-choice/img/*`, `review/img/*`, `runthrough*/img/*` | Sky-filled eyes, Humanist wordmark, old crew, killed palettes | History, not regenerated: a "superseded" banner on each page |

### Build scripts

| File | Problem | Fix |
| --- | --- | --- |
| `crew/crew.py` | Read the `crew.core` / `crew.core-on-deep` eye-fill tokens | No core colour at all |
| `crew/sheet.py`, `crew/grounds.py` | Klarable Sans from `concepts/R13-type`; hand-drawn R13 wall; concept photos | Plex, walls from `device/wall.js`, interim photos, font audit per render |
| `crew/examples.py` | Drew through the R7 concept helpers (Inter, Humanist) | Copies 01, 02, 04, 06 from `system/mascot-role` |
| `crew/moments.mjs` | Imported the R13 review boards (Klarable Sans, R13 lockups); still drew 07, the crew on the owner dashboard | Uses `build/kit.mjs`; draws 08 only |
| `system/mascot-role/build.py` | R7 helpers: Inter, Humanist wordmark, placeholder symbol | Replaced by `build.mjs` on `build/kit.mjs` (new: shipped logo, crew, wall, icons, photos, Plex; fails on any other font) |
| `build/motion.py` | Copied Klarable Sans clips | Re-sets them in Plex and re-captures |
| `build/icons.py` | Copied the Klarable Sans sheet | Stops copying it |
| `build/photography.py` | Would overwrite the fixed `grade.py` and `shoot-brief.md` from concepts | Stops copying them |

### Tokens and type

| File | Problem | Fix |
| --- | --- | --- |
| `tokens/tokens.json` (+ css, tailwind, ts) | `crew.core` = Sky and `crew.core-on-deep` = sky-200: colour tokens for the eyes | Removed; rebuilt |
| `tokens/colour.md` (generated) | "Eye cores sky (sky-200 on the Planner)" | "The eyes are see-through holes with no colour" |
| `type/fonts.ts`, `fonts.css`, `type.css`, `README.md`, `tokens.json`, 3 woff2 | IBM Plex Serif shipped, against "Plex Sans + Plex Mono only" (FINAL, BRAND rule 7) | Removed |

### Docs

| File | Problem | Fix |
| --- | --- | --- |
| `BRAND.md` | v1.1; known-gaps notes on Klarable Sans labels and example 07 | v1.2, notes removed, eyes-are-holes rule added to rule 8 |
| `crew/README.md` | "R12 layouts", "R13 wall", core tokens, rebuild order with 07 | Updated |
| `logo/README.md`, `guidelines.html`, `build/manifest.py` | v1.1; 07 exclusion; Plex Serif purpose | v1.2, 1.2.0, kit listed |
| `photography/shoot-brief.md` | Paths into `concepts/R10`, `R12`; "R11 boards" | Handoff paths |
| `system/mascot-role.md` | Humanist wordmark, placeholder symbol, symbol and wordmark together on the deck cover, "Sent. Day closed.", `build.py` | Updated to the final identity |
| `system/handoff-spec.md` | `icon.svg` favicon, symbol + wordmark lockup, R9 palette | Superseded banner |
| `index.md` | "Close the day" recommended; pebble pupils, Cast Ink green, Humanist, 3D, stamp shown as live | Statuses set to Final / Killed / Superseded |
| `platform.md`, `verbal.md`, `brief.md`, `PROCESS.md`, `R9-brief.md`, `discovery/insights.md` | "Close the day" as master line, Arabic work, Humanist default, character-led brief | Superseded banners, inline marks on the banned line |
| `eye-choice/`, `review/`, `runthrough/`, `runthrough-2/` `index.html` | Present old eyes, wordmarks and palettes | Superseded banners |

### Open, for Omar

- `research/` and `tools/wm-compare.mjs` mention the Humanist wordmark and old rounds: research and a
  comparison tool, left as history.

### Checks run

`build/validate.sh` (tokens, Tailwind, manifest, logo SVGs, fonts and images in Chromium, Next.js 16
build, wording), the colour check in `crew/build.py`, a font audit on every render (only IBM Plex Sans
and Plex Mono), and a pixel check that every eye hole in the 11 crew PNGs and 6 stickers carries no fill
(see-through, or the sticker's own backing).
