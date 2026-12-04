# The crew: rules for the website

The crew is a concrete block with eyes (option 14: tall arches, close-set,
plain round pupils centred at rest, no highlight). **The eyes are holes**
through the block, like a concrete block's cores: no colour in them, whatever
is behind the block shows through. It supports the brand. It is
**never the logo**. Source of these rules: `brand/system/mascot-role.md`.

**Professional first, playful second.** The identity (wordmark, symbol, type,
colour, real site photos) leads every page. The crew turns up small, in moments
it has earned.

## Files

| File | State | Use on the site |
| --- | --- | --- |
| `svg/crew-neutral.svg` | At rest, looking at you | Empty states, default |
| `svg/crew-focused.svg` | Eyes on the work | Onboarding side notes, "how it works" step |
| `svg/crew-thinking.svg` | Looking up, weighing it | Empty or "nothing here yet" states, 404 |
| `svg/crew-pleased.svg` | Cheeks up | Success (form sent, sign-up done) |
| `svg/crew-sent.svg` | The report went out (burst) | The one big moment: a product card showing "Report sent" |
| `svg/crew-drowsy.svg` | Site closed | Weekend / after-hours notes |
| `svg/crew-offline.svg` | Asleep, zzz | Offline or maintenance page |
| `svg/crew-member-{closer,counter,planner,chaser}.svg` | The four crew members | The "Meet the crew." page only |
| `png/*@256.png`, `png/*@512.png` | Same, transparent PNG | Email, decks, places that can't take SVG |
| `stickers/sticker-*.svg/.png` | Six WhatsApp stickers, 512 x 512 | Marketing only (sticker pack download, social). Never in product UI |
| `motion/crew-sent-celebrate.{gif,html}` | Shipped celebration (hop and stomp) | Reference for the Sent moment |
| `motion/crew-idle.{gif,html}` | Shipped idle (blink, glance) | Reference only |
| `examples/08-onboarding-first-run.png` | First run after setup: one 40 px block, focused, in the side note | Onboarding |
| `examples/01, 02, 04, 06` | Website hero, deck cover (no crew), Sent flow, stickers: copies of `brand/system/mascot-role/` (v1.2: Section wordmark, IBM Plex, see-through eyes, R14 wall, real photos) | Read before placing the crew |
| `grounds-test.png` | The eyes-are-holes test on cream, Sky, deep, ink, a busy photo and a wall, the cream-plate rule, and the sticker die-cut test | Read before putting the crew on anything but cream or Sky |
| `sheet.png` | Master sheet: anatomy, the crew on the R14 wall, corner values, palette, states, members, stickers | Read first |

All SVGs: outlined (no fonts), `viewBox` only, no `width`/`height`, IDs
prefixed `kl-<file>-`, `<title>` set, flat fills (no gradients). Each pose
includes its mortar bed (the bar under the block): keep it; the block always
sits on something: a stone-500 bed, 0.10 H, flush, the wall's own mortar.

**One stage for every state.** The seven state files share one canvas
(3.50 H wide, 2.75 H tall), with the block at the same place and size in each,
so swapping states in the UI never resizes the block. The burst and the zzz use
the empty space. Size a state by the block: **block height = file height ÷ 2.75**
(for a 56 px block, render the file 154 px tall). Member files share a tighter
canvas (2.00 H × 1.30 H): block height = file height ÷ 1.30.

## One drawing

`crew.py` is the only drawing of the crew. Everything here is generated from it:
states, members, stickers, the examples and the motion colours. The master was
corrected by hand at 240 px in R14 (silhouette, eye shapes, pupils).

**The crew block is the wall's unit** (R14 device, `../device/README.md`):

| | Wall unit | Crew |
| --- | --- | --- |
| Ratio | 1.90 : 1 (trimmed 1.89–1.97 so runs end on whole units) | 1.90 : 1 |
| Face | stone-300 / stone-400 | stone-400 `#CDC2B3` |
| Bed | stone-500, 0.10 h, min 1.5 px, continuous | stone-500, 0.10 H, min 1.5 px, flush |
| Corners at h ≥ 32 | 0.06 h top, 0.03 h foot | 0.20 H top, 0.08 H foot |
| Corners at h < 32 | 0.20 h top, 0.08 h foot | 0.20 H top, 0.08 H foot |
| Lip, shadow, texture | none | none; three fixed stone-500 flecks at 40 px and up |

Only the arris differs, and only at display size: the crew keeps the softer
top because it is a character, not masonry. On a wall it is laid like the next
block, at the wall's h. It is never Sky: Sky is today's unit.

- Eyes: holes, option 14 shape. Tall arches (0.38 × 0.54 H), close-set (gap
  0.10 H), flat upper lid at 0.18; at rest the hole has 0.04 H top corners
  and 0.084 H foot corners. They are cut out of the body path (one compound
  path, `fill-rule="evenodd"`), so SVGs and PNGs are truly transparent there.
  Every expression is a hole too: lids cut its top, happy cheeks cut its foot
  into arches, asleep leaves a slit. Plain round ink pupil, 55% of the hole
  width, centred in the hole at rest, no highlight: the only thing drawn in it.
- Colours: only tokens. `build.py` fails on any other colour or a gradient.
  There is no eye or core colour token (`crew.core` and `crew.core-on-deep` were
  removed from `tokens.json` in v1.2): the eyes have no colour.
- `crew.concrete` (#CFC3B1), `crew.bed`, `crew.joint`, `crew.lip` and
  `crew.foot` in `tokens/tokens.json` are no longer read; the crew uses
  `color.stone.400` and `color.stone.500`.

Rebuild, in order (needs inkscape, potrace, node + Playwright, ffmpeg, and
IBM Plex Sans SemiBold installed for fontconfig, see `build.py`). Every render
checks its fonts and fails on anything but IBM Plex Sans or Plex Mono:

```
python3 brand/handoff/crew/build.py           # svg/, png/, stickers/ + colour check
node brand/system/mascot-role/build.mjs       # the six mascot-role examples (build/kit.mjs)
python3 brand/handoff/crew/examples.py        # copies examples/01, 02, 04, 06 from them
node brand/handoff/crew/moments.mjs           # examples/08 (there is no 07: never crew on the owner dashboard)
python3 brand/handoff/crew/motion.py          # motion/ (timing unchanged; laid units are R14 wall units)
python3 brand/handoff/crew/sheet.py           # sheet.png (R14 wall from device/wall.js)
python3 brand/handoff/crew/grounds.py         # grounds-test.png
```

## The eyes are holes: grounds

Whatever is behind the crew is its eyes, so the ground decides whether the
face reads (`grounds-test.png`).

- **Cream (stone-100), stone-200, white and Sky:** use the files as they are.
- **Deep, ink, any photo, a drawn wall behind it:** the ink pupils get lost.
  Put the crew on the **cream plate** (`crew.plate()`): a course-cornered
  stone-100 tile with 0.42 H of cream round the block and its bed. Never fill
  the holes instead.
- **On a wall:** lay the crew on the top course (the page shows through), never
  in front of the wall face.
- **Stickers:** the holes go through the block, not the sticker. The sticker's
  own white backing shows through them and carries the printed pupil (test B in
  `grounds-test.png`; cutting through the vinyl left the pupils floating and the
  eyes lost on chat wallpaper and photos).

## The crew members

Four, one job each, the same face (neutral eyes), own colour. **No lavender
member** (cut in R9 review: the brand needs four hues, not five).

| Name | Colour | Job |
| --- | --- | --- |
| Closer | stone-400 `#CDC2B3` (the wall's face) | Finishes the day's report |
| Counter | sun `#F3B23E` | Counts what comes in |
| Planner | deep sky `#2D6AA3` | Plans the week |
| Chaser | coral `#E6775A` | Chases sign-offs |

## Website rules (hard)

- **Never** in the header, the logo, the hero lockup, the favicon or app icon,
  the default OG image, the social avatar, or the pricing page.
- **Home: none above the fold.** If it shows in the hero at all, it is a
  block ≤ 28 px inside a product card on the site photo (example 01).
- **At most one crew moment per page.** One block, small, silent. The full
  crew together only on the "Meet the crew." page.
- **No-character zone:** pricing, payment, billing, legal, privacy, security,
  safety/HSE, careers announcements, customer stories, anything an owner might
  forward to a client.
- **Silent.** No speech bubbles, no first-person copy ("I sent your
  report!"). Klarable speaks in plain words next to it.
- **No cheering.** No "Great job!", no confetti on routine actions. The
  burst belongs to the Sent moment only.
- **Never redrawn, recoloured, rotated, flipped, cropped, outlined, given new
  expressions, limbs, mouths, hard hats or props, or animated beyond the
  shipped motion.** Use the files as they are. New poses come only from Omar.
- **No eyes on the logo symbol, ever** (even if the symbol is built from blocks).
- **Not generated.** No AI variants of the crew anywhere public.
- Flat 2D. No 3D, no gloss, no gradient, no drop shadow on the crew.
- Alt text: describe the state, e.g. `alt="Klarable crew block, pleased"`;
  use `alt=""` when the block is decorative next to text that says the same.

## Sizes on the site (body height)

| Place | Size |
| --- | --- |
| Inside a product card on a hero photo | ≤ 28 px |
| Empty state, 404, offline page | 48–72 px |
| Success after a form | 56–72 px |
| "Meet the crew." page | up to 160 px each |

## The dial

| Audience | Play | What they see |
| --- | --- | --- |
| Owner / buyer (45–65) | 1 of 5 | Identity, numbers, real sites. Crew at most once, tiny |
| Site engineer | 3 of 5 | Crew at success, empty states, onboarding |
| Foreman / site WhatsApp group | 4 of 5 | Stickers where the crew leads |

Nobody gets 5. The website's main reader is the owner: keep it at 1.

## Motion

Only the shipped animations (`motion/`). In UI: the block may fade in
(`--duration-slow`, `--ease-enter`) and nothing else, unless it's the Sent
celebration. With `prefers-reduced-motion`, show the final pose, no movement.
