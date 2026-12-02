# Colour: Warm Sky (refined)

Generated from tokens.json by build.py. Edit tokens.json, then run `python3 build.py`.

Light grounds only. No dark mode, no black, no green brand colour, no lavender, no pink.

## What makes it ours (protect these)

Light blue plus navy is common in SaaS. What makes Klarable distinctive is the **Sky today unit
on the grey wall** and the **sun accent**, on a clean white ground:

1. **White ground, no cream.** Pages, cards and every brand file sit on white `#FFFFFF`
   (Omar, 2 Dec: "no more cream background, only white background"). Cards are white too, set off
   by a `line` border; sunken bands are light grey `ground-2` `#F3F3F3`. Cream
   (#F8F2E8) and its warm off-white relatives are gone: `build.py` fails on them.
2. **Sun appears once per view**: one small warm object (a disc, a badge, a highlight bar).
   Never text, never a status, never a large field.
3. **Sky `#7AB3E0` does one big field per view** (a panel, a band, today's unit,
   illustration, the symbol). Sky is never a text colour and never a status, and white text never
   sits on it. Ink text on a Sky field is allowed (6.30 : 1), outdoors included.
   **Today is one unit: the last unit laid in the top course is Sky; earlier units in that course
   are earlier days, in the batch greys. A data grid is one wall per site, so its today row has one
   Sky unit per site that reported. Never a whole Sky course.** (Geometry: `device/README.md`.)
4. **Buttons are ink `#1D2B45` with white `#FFFFFF` labels.** Primary, CTA and
   active nav. Never a blue button: deep blue buttons read as a bank or LinkedIn (R11 Egypt judge).
5. **Deep `#2D6AA3` is for links and focus only**: underlined inline links and the focus ring.
6. **Ink `#1D2B45` replaces black** for all words and numbers.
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
| `ground` | `#FFFFFF` | 1.00 | 1.00 | Page background: white. Never cream, never dark (Omar, 2 Dec: "only white background"). |
| `ground-2` | `#F3F3F3` | 1.11 | 1.11 | Sunken sections, alternating bands, sidebars: light neutral grey. |
| `surface` | `#FFFFFF` | 1.00 | 1.00 | Cards, sheets, inputs: white, separated from the ground by a line border (or shadow-sm), never by a tint. |
| `line` | `#DDDDDD` | 1.36 | 1.36 | Hairlines and card borders (decorative, not for controls): neutral grey. |
| `text` | `#1D2B45` | 14.15 | 14.15 | Body text, headings, numbers. The default text colour. |
| `text-2` | `#556176` | 6.25 | 6.25 | Secondary text, captions, metadata. |
| `text-3` | `#7C8799` | 3.63 | 3.63 | Placeholders and large hints only (3:1, not for body text). |
| `brand` | `#7AB3E0` | 2.25 | 2.25 | Warm Sky at volume: one field per view: today's unit, a panel, illustration, the symbol. Today is one unit: the last unit laid in the top course; never a whole Sky course. Never a text colour, never white text on it. Ink text on it is allowed (6.30:1), outdoors included. |
| `brand-tint` | `#E0F0FD` | 1.16 | 1.16 | Selected rows, tags, quiet brand chips. |
| `action` | `#1D2B45` | 14.15 | 14.15 | Primary and secondary button fills, active nav. Ink, never blue: buttons are ink with white labels (R12, the Egypt judge: deep-blue buttons read as a bank or LinkedIn). |
| `action-hover` | `#2F3D57` | 10.90 | 10.90 | Hover state of an ink button (one step lighter). |
| `action-pressed` | `#0F1B32` | 17.17 | 17.17 | Pressed state of an ink button. |
| `on-action` | `#FFFFFF` | 1.00 | 1.00 | Label on an ink button: white. |
| `link` | `#2D6AA3` | 5.67 | 5.67 | Inline links (underlined). Deep blue is for links and focus only, never a button fill. |
| `accent` | `#F3B23E` | 1.87 | 1.87 | Sun: one small warm object per view (a disc, a badge, a highlight bar). Never text, never a status. Ink text on sun is fine. |
| `accent-2` | `#E6775A` | 2.94 | 2.94 | Coral: missed days in the course (dashed outline), the Chaser, illustration. Never a text colour, never a UI status (errors use danger). |
| `focus-ring` | `#2D6AA3` | 5.67 | 5.67 | 2 px deep-blue ring with 2 px offset on every focusable element, buttons included. Deep blue is for links and focus only. |

## Contrast table (WCAG 2.x, computed by build.py)

| Pair | Colours | Ratio | Result | Use |
| --- | --- | --- | --- | --- |
| text (ink-900) on ground | `#1D2B45` on `#FFFFFF` | 14.15 : 1 | AAA | All text |
| text (ink-900) on surface | `#1D2B45` on `#FFFFFF` | 14.15 : 1 | AAA | All text |
| text-2 (ink-600) on ground | `#556176` on `#FFFFFF` | 6.25 : 1 | AA | Secondary text, any size |
| text-2 (ink-600) on surface | `#556176` on `#FFFFFF` | 6.25 : 1 | AA | Secondary text, any size |
| text-3 (ink-500) on ground | `#7C8799` on `#FFFFFF` | 3.63 : 1 | pass 3:1 | Placeholders, large text only |
| link (sky-700) on ground | `#2D6AA3` on `#FFFFFF` | 5.67 : 1 | AA | Inline links, body size OK |
| link (sky-700) on surface | `#2D6AA3` on `#FFFFFF` | 5.67 : 1 | AA | Inline links in cards |
| link-hover (sky-800) on ground | `#1E5082` on `#FFFFFF` | 8.32 : 1 | AAA | Link hover |
| white label on ink button (action) | `#FFFFFF` on `#1D2B45` | 14.15 : 1 | AAA | Primary button label |
| white label on action-hover (ink-800) | `#FFFFFF` on `#2F3D57` | 10.90 : 1 | AAA | Button hover |
| white label on action-pressed (ink-950) | `#FFFFFF` on `#0F1B32` | 17.17 : 1 | AAA | Button pressed |
| ink button (action) on ground | `#1D2B45` on `#FFFFFF` | 14.15 : 1 | pass 3:1 | Button edge against the page (3:1 non-text) |
| ink on brand sky field | `#1D2B45` on `#7AB3E0` | 6.30 : 1 | AA | Text on the sky panel: ink only |
| ink on sun | `#1D2B45` on `#F3B23E` | 7.58 : 1 | AAA | Badge text on sun |
| ink on brand-tint | `#1D2B45` on `#E0F0FD` | 12.17 : 1 | AAA | Selected rows, chips |
| ink on ground-2 | `#1D2B45` on `#F3F3F3` | 12.76 : 1 | AAA | Text in sunken bands |
| border-input on ground | `#7C8799` on `#FFFFFF` | 3.63 : 1 | pass 3:1 | Control borders (3:1 non-text) |
| focus-ring on ground | `#2D6AA3` on `#FFFFFF` | 5.67 : 1 | pass 3:1 | Focus ring (3:1 non-text) |
| success text on its bg | `#007846` on `#EEFBF1` | 5.22 : 1 | AA | Status text |
| warning text on its bg | `#945100` on `#FFF1DC` | 5.49 : 1 | AA | Status text |
| danger text on its bg | `#B71E30` on `#FFF4F2` | 6.01 : 1 | AA | Status text |
| brand sky-400 on ground | `#7AB3E0` on `#FFFFFF` | 2.25 : 1 | no text (by rule) | NOT a text colour. Fills, today, symbol |
| surface text on brand sky-400 | `#FFFFFF` on `#7AB3E0` | 2.25 : 1 | no text (by rule) | NO white text on sky |
| sun-300 on ground | `#F3B23E` on `#FFFFFF` | 1.87 : 1 | no text (by rule) | NOT a text colour. One small object |
| coral-500 on ground | `#E6775A` on `#FFFFFF` | 2.94 : 1 | no text (by rule) | NOT a text colour. Missed days, Chaser |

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

Categorical order: deep-sky `#2D6AA3`, sun `#E4A335`, coral `#C45439`, sky `#A0D0F7`, stone `#A6A6A6`, ochre `#8E5600`, mist `#C1C8D3`.
Seven colours, no purple. Sequential runs on the sky ramp; diverging runs coral to sky through a light grey.

## Crew

Four members: Closer (the wall face, concrete grey stone-400 `#C6C6C6`), Counter (sun), Planner (deep sky),
Chaser (coral). **The eyes are see-through holes with no colour** (whatever is behind the block shows
through; the eye-core tokens were removed in v1.2); pupils ink. The crew block is never Sky: Sky is
today's unit. Flat fills only. `crew/crew.py` reads these tokens to draw every crew file; interfaces never
redraw the crew from them. The crew uses the wall's stone-400 face and stone-500 mortar: neutral concrete
grey since v1.3 (the warm stone read as cream next to white).

## Motion colours

`--color-today` (sky-400): today's unit lands Sky and stays Sky. `--color-cured` (stone-400): yesterday's
unit cures to its batch grey when today lands. `--color-fresh-on-ink` (ink-600, cures to ink; logo colours are ink or white only, never deep): app-launch symbol build
only.
