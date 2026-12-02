# The crew

The crew is a concrete block with eyes (option 14: tall arches, close-set,
plain round pupils centred at rest, no highlight). **The eyes are holes**
through the block, like a concrete block's cores: no colour in them, whatever
is behind the block shows through. It supports the brand. It is
**never the logo**. Source of these rules: `brand/system/mascot-role.md`.

**Professional first, playful second.** The identity (wordmark, symbol, type,
colour) leads everywhere. The crew turns up small, in moments
it has earned.

## Files

| File | State | Use |
| --- | --- | --- |
| `svg/crew-neutral.svg` | At rest, looking at you | Empty states, default |
| `svg/crew-focused.svg` | Eyes on the work | Onboarding side notes |
| `svg/crew-thinking.svg` | Looking up, weighing it | Empty or "nothing here yet" states |
| `svg/crew-pleased.svg` | Cheeks up | Success moments (first report, setup done) |
| `svg/crew-sent.svg` | The report went out (burst) | The one big moment: Sent |
| `svg/crew-drowsy.svg` | Site closed | Weekend / after-hours notes |
| `svg/crew-offline.svg` | Asleep, zzz | Offline, maintenance |
| `svg/crew-member-{closer,counter,planner,chaser}.svg` | The four crew members | Level 3 only ("Meet the crew." pieces, stickers, merch) |
| `png/*@256.png`, `png/*@512.png` | Same, transparent PNG | Email, decks, places that can't take SVG |
| `stickers/sticker-*.svg/.png` | Six WhatsApp stickers, 512 x 512 | Level 3 only (the sticker pack, social). Never in product UI |
| `motion/crew-sent-celebrate.{gif,html}` | Shipped celebration (hop and stomp) | Reference for the Sent moment |
| `motion/crew-idle.{gif,html}` | Shipped idle (blink, glance) | Reference only |
| `examples/08-onboarding-first-run.png` | First run after setup: one 40 px block, focused, in the side note | Onboarding |
| `examples/02, 04, 06` | Deck cover (no crew), Sent flow, stickers: copies of `brand/system/mascot-role/` (v1.3: bold Section wordmark, white ground, grey concrete, IBM Plex, see-through eyes, R14 wall) | Read before placing the crew |
| `grounds-test.png` | The eyes-are-holes test on white, the grey band, Sky, deep, ink and a wall, the white-plate rule, and the sticker die-cut test | Read before putting the crew on anything but white, light grey or Sky |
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
| Face | stone-300 / stone-400 | stone-400 `#C6C6C6` (concrete grey) |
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
- The crew uses `color.stone.400` (body) and `color.stone.500` (bed, flecks):
  neutral concrete greys since v1.3 (the warm stone read as cream next to white).

Rebuild, in order (needs inkscape, potrace, node + Playwright, ffmpeg, and
IBM Plex Sans SemiBold installed for fontconfig, see `build.py`). Every render
checks its fonts and fails on anything but IBM Plex Sans or Plex Mono:

```
python3 brand/handoff/crew/build.py           # svg/, png/, stickers/ + colour check
node brand/system/mascot-role/build.mjs       # the five mascot-role examples (build/kit.mjs)
python3 brand/handoff/crew/examples.py        # copies examples/02, 04, 06 from them
node brand/handoff/crew/moments.mjs           # examples/08 (there is no 07: never crew on the owner dashboard)
python3 brand/handoff/crew/motion.py          # motion/ (timing unchanged; laid units are R14 wall units)
python3 brand/handoff/crew/sheet.py           # sheet.png (R14 wall from device/wall.js)
python3 brand/handoff/crew/grounds.py         # grounds-test.png
```

## The eyes are holes: grounds

Whatever is behind the crew is its eyes, so the ground decides whether the
face reads (`grounds-test.png`).

- **White, the light grey band (ground-2) and Sky:** use the files as they are.
- **Deep, ink, a drawn wall behind it:** the ink pupils get lost.
  Put the crew on the **white plate** (`crew.plate()`): a course-cornered
  white tile with 0.42 H of white round the block and its bed. Never fill
  the holes instead.
- **On a wall:** lay the crew on the top course (the page shows through), never
  in front of the wall face.
- **Stickers:** the holes go through the block, not the sticker. The sticker's
  own white backing shows through them and carries the printed pupil (test B in
  `grounds-test.png`; cutting through the vinyl left the pupils floating and the
  eyes lost on chat wallpaper).

## The crew members

Four, one job each, the same face (neutral eyes), own colour. **No lavender
member** (cut in R9 review: the brand needs four hues, not five).

| Name | Colour | Job |
| --- | --- | --- |
| Closer | stone-400 `#C6C6C6` (the wall's face, concrete grey) | Finishes the day's report |
| Counter | sun `#F3B23E` | Counts what comes in |
| Planner | deep sky `#2D6AA3` | Plans the week |
| Chaser | coral `#E6775A` | Chases sign-offs |

## Rules (hard)

- **Never** the logo, never beside a mark, never in the favicon, app icon or
  social avatar.
- **At most one crew moment per screen.** One block, small, silent. The full
  crew together only in Level 3 ("Meet the crew." pieces, stickers).
- **No-character zone:** payment, billing, legal, privacy, security,
  safety/HSE, the owner's dashboard, anything an owner might forward to a client.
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

## Sizes (body height)

| Place | Size |
| --- | --- |
| Empty state, offline | 48–72 px |
| Onboarding side note | 32–48 px |
| Success, Sent | 56–72 px (handover up to 160 px) |
| "Meet the crew." pieces | up to 160 px each |

## The dial

| Audience | Play | What they see |
| --- | --- | --- |
| Owner / buyer (45–65) | 1 of 5 | Identity and numbers. Crew at most once, tiny |
| Site engineer | 3 of 5 | Crew at success, empty states, onboarding |
| Foreman / site WhatsApp group | 4 of 5 | Stickers where the crew leads |

Nobody gets 5. Anything an owner reads stays at 1.

## Motion

Only the shipped animations (`motion/`). In UI: the block may fade in
(`--duration-slow`, `--ease-enter`) and nothing else, unless it's the Sent
celebration. With `prefers-reduced-motion`, show the final pose, no movement.
