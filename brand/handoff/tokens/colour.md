# Colour: Warm Sky (refined)

Generated from tokens.json by build.py. Edit tokens.json, then run `python3 build.py`.

Light grounds only. No dark mode, no black, no green brand colour, no lavender, no pink.

## What makes it ours (protect these)

Light blue plus navy is common in SaaS. What makes Klarable distinctive is the
**cream ground** and the **sun accent** (R9 strategy critic):

1. **Cream is never swapped for white.** Pages sit on `ground` `#F8F2E8`. Cards use
   `surface` `#FFFDF9`. There is no pure white token on purpose.
2. **Sun appears once per view**: one small warm object (a disc, a badge, a highlight bar).
   Never text, never a status, never a large field.
3. **Sky `#7AB3E0` does one big field per view** (a panel, the hero band, today's unit,
   illustration, the symbol). Sky is never a text colour and never a status, and white text never
   sits on it. Ink text on a Sky field is allowed (6.30 : 1), outdoors included (the billboard).
   **Today is one unit: the last unit laid in the top course is Sky; earlier units in that course
   are earlier days, in the batch tones. A data grid is one wall per site, so its today row has one
   Sky unit per site that reported. Never a whole Sky course.** (Geometry: `device/README.md`.)
4. **Buttons are ink `#1D2B45` with cream `#F8F2E8` labels.** Primary, CTA and
   active nav. Never a blue button: deep blue buttons read as a bank or LinkedIn (R11 Egypt judge).
5. **Deep `#2D6AA3` is for links and focus only**: underlined inline links and the focus ring.
6. **Ink `#1D2B45` replaces black** for all words and numbers.

### Proportion and coral (the one statement; every other file points here)

| Colour | Share per view | Job |
| --- | --- | --- |
| Ground (cream) | 60% | The page, always |
| Ink | 18% | Text, numbers, buttons |
| Sky | 10% | One field per view: today's unit, a panel, the symbol |
| Stone | 6% | The wall, lines, bands |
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
| `ground` | `#F8F2E8` | 1.00 | 1.10 | Page background (cream plaster). Never swapped for white, never dark. The most distinctive part of the brand: protect it. |
| `ground-2` | `#F1E8DA` | 1.09 | 1.20 | Sunken sections, alternating bands, sidebars. |
| `surface` | `#FFFDF9` | 1.10 | 1.00 | Cards, sheets, inputs. The lightest value in the system; there is no pure white. |
| `line` | `#E4DACB` | 1.24 | 1.36 | Hairlines and card borders (decorative, not for controls). |
| `text` | `#1D2B45` | 12.71 | 13.93 | Body text, headings, numbers. The default text colour. |
| `text-2` | `#556176` | 5.62 | 6.16 | Secondary text, captions, metadata. |
| `text-3` | `#7C8799` | 3.26 | 3.57 | Placeholders and large hints only (3:1, not for body text). |
| `brand` | `#7AB3E0` | 2.02 | 2.21 | Warm Sky at volume: one field per view: today's unit, a panel, illustration, the symbol. Today is one unit: the last unit laid in the top course; never a whole Sky course. Never a text colour, never white text on it. Ink text on it is allowed (6.30:1), outdoors included. |
| `brand-tint` | `#E0F0FD` | 1.04 | 1.15 | Selected rows, tags, quiet brand chips. |
| `action` | `#1D2B45` | 12.71 | 13.93 | Primary and secondary button fills, active nav. Ink, never blue: buttons are ink with cream labels (R12, the Egypt judge: deep-blue buttons read as a bank or LinkedIn). |
| `action-hover` | `#2F3D57` | 9.79 | 10.73 | Hover state of an ink button (one step lighter). |
| `action-pressed` | `#0F1B32` | 15.42 | 16.90 | Pressed state of an ink button. |
| `on-action` | `#F8F2E8` | 1.00 | 1.10 | Label on an ink button: cream, the ground colour. Never white. |
| `link` | `#2D6AA3` | 5.09 | 5.58 | Inline links (underlined). Deep blue is for links and focus only, never a button fill. |
| `accent` | `#F3B23E` | 1.68 | 1.84 | Sun: one small warm object per view (a disc, a badge, a highlight bar). Never text, never a status. Ink text on sun is fine. |
| `accent-2` | `#E6775A` | 2.64 | 2.89 | Coral: missed days in the course (dashed outline), the Chaser, illustration. Never a text colour, never a UI status (errors use danger). |
| `focus-ring` | `#2D6AA3` | 5.09 | 5.58 | 2 px deep-blue ring with 2 px offset on every focusable element, buttons included. Deep blue is for links and focus only. |

## Contrast table (WCAG 2.x, computed by build.py)

| Pair | Colours | Ratio | Result | Use |
| --- | --- | --- | --- | --- |
| text (ink-900) on ground | `#1D2B45` on `#F8F2E8` | 12.71 : 1 | AAA | All text |
| text (ink-900) on surface | `#1D2B45` on `#FFFDF9` | 13.93 : 1 | AAA | All text |
| text-2 (ink-600) on ground | `#556176` on `#F8F2E8` | 5.62 : 1 | AA | Secondary text, any size |
| text-2 (ink-600) on surface | `#556176` on `#FFFDF9` | 6.16 : 1 | AA | Secondary text, any size |
| text-3 (ink-500) on ground | `#7C8799` on `#F8F2E8` | 3.26 : 1 | pass 3:1 | Placeholders, large text only |
| link (sky-700) on ground | `#2D6AA3` on `#F8F2E8` | 5.09 : 1 | AA | Inline links, body size OK |
| link (sky-700) on surface | `#2D6AA3` on `#FFFDF9` | 5.58 : 1 | AA | Inline links in cards |
| link-hover (sky-800) on ground | `#1E5082` on `#F8F2E8` | 7.47 : 1 | AAA | Link hover |
| cream label on ink button (action) | `#F8F2E8` on `#1D2B45` | 12.71 : 1 | AAA | Primary button label |
| cream label on action-hover (ink-800) | `#F8F2E8` on `#2F3D57` | 9.79 : 1 | AAA | Button hover |
| cream label on action-pressed (ink-950) | `#F8F2E8` on `#0F1B32` | 15.42 : 1 | AAA | Button pressed |
| ink button (action) on ground | `#1D2B45` on `#F8F2E8` | 12.71 : 1 | pass 3:1 | Button edge against the page (3:1 non-text) |
| ink on brand sky field | `#1D2B45` on `#7AB3E0` | 6.30 : 1 | AA | Text on the sky panel: ink only |
| ink on sun | `#1D2B45` on `#F3B23E` | 7.58 : 1 | AAA | Badge text on sun |
| ink on brand-tint | `#1D2B45` on `#E0F0FD` | 12.17 : 1 | AAA | Selected rows, chips |
| ink on ground-2 | `#1D2B45` on `#F1E8DA` | 11.66 : 1 | AAA | Text in sunken bands |
| border-input on ground | `#7C8799` on `#F8F2E8` | 3.26 : 1 | pass 3:1 | Control borders (3:1 non-text) |
| focus-ring on ground | `#2D6AA3` on `#F8F2E8` | 5.09 : 1 | pass 3:1 | Focus ring (3:1 non-text) |
| success text on its bg | `#007846` on `#EEFBF1` | 5.22 : 1 | AA | Status text |
| warning text on its bg | `#945100` on `#FFF5E9` | 5.67 : 1 | AA | Status text |
| danger text on its bg | `#B71E30` on `#FFF4F2` | 6.01 : 1 | AA | Status text |
| brand sky-400 on ground | `#7AB3E0` on `#F8F2E8` | 2.02 : 1 | no text (by rule) | NOT a text colour. Fills, today, symbol |
| surface text on brand sky-400 | `#FFFDF9` on `#7AB3E0` | 2.21 : 1 | no text (by rule) | NO white text on sky |
| sun-300 on ground | `#F3B23E` on `#F8F2E8` | 1.68 : 1 | no text (by rule) | NOT a text colour. One small object |
| coral-500 on ground | `#E6775A` on `#F8F2E8` | 2.64 : 1 | no text (by rule) | NOT a text colour. Missed days, Chaser |

### Text rules in one place

- All text: `text` (ink-900), `text-2` (ink-600). `text-3` only for placeholders and large hints.
- Buttons: `action` (ink-900) fill, `on-action` (cream) label, `action-hover` (ink-800), `action-pressed` (ink-950).
- Links: `link` (deep sky-700), underlined. Focus: `focus-ring` (deep sky-700), 2 px ring on a 2 px ground offset.
- Secondary button: `surface` fill, `text` label, `border-input` edge. Never a deep-blue fill or outline.
- On the sky field: ink text only (6.30 : 1), outdoors included. On sun: ink text only.
- **Never** `brand` (sky-400), `accent` (sun) or `accent-2` (coral) as a text colour, and never white text on any of them.

## Status

Success green, warning amber and danger crimson exist **only for states**, each with an icon and a
word. Green is never decorative and never a brand colour. Sun (`accent`) and warning are cousins:
sun never marks a state; warning always has its triangle icon.

## Data

Categorical order: deep-sky `#2D6AA3`, sun `#E4A335`, coral `#C45439`, sky `#A0D0F7`, stone `#AEA394`, ochre `#8E5600`, mist `#C1C8D3`.
Seven colours, no purple. Sequential runs on the sky ramp; diverging runs coral to sky through the ground.

## Crew

Four members: Closer (the wall face, stone-400 `#CDC2B3`), Counter (sun), Planner (deep sky),
Chaser (coral). **The eyes are see-through holes with no colour** (whatever is behind the block shows
through; the eye-core tokens were removed in v1.2); pupils ink. The crew block is never Sky: Sky is
today's unit. Flat fills only. `crew/crew.py` reads these tokens to draw every crew file; the website never
redraws the crew from them. The R12 crew tokens (`crew.concrete` #CFC3B1, lip, foot, fleck, bed, joint)
were removed in v1.0: the crew uses the wall's stone-400 face and stone-500 mortar.

## Motion colours

`--color-today` (sky-400): today's unit lands Sky and stays Sky. `--color-cured` (stone-400): yesterday's
unit cures to its batch stone when today lands. `--color-fresh-on-ink` (ink-600, cures to ink; logo colours are ink or cream only, never deep): app-launch symbol build
only, never on the website.
