# Visual systems: three options for the landing page

Design phase, branch `design/v3`, 4 Dec 2026. Three complete visual systems, each with a static specimen page (hero type, body, a grey container, buttons, the PDF receipt card on the wall, and its own token sheet) and screenshots at 1440 and 390 wide. All three use only the brand's own faces and colours, so Omar is choosing a **voice**, not a new brand.

My pick: **B (Drawing sheet) for the hero and the annotated receipt, built on A's tokens for everything else.** If Omar wants one system with no mixing, pick **A**. Reasons are at the end.

## Files

| File | What |
| --- | --- |
| `system-a.html`, `system-b.html`, `system-c.html` | Specimens. Open straight from disk; fonts are local in `fonts/`. |
| `system-*-1440.png`, `system-*-390.png` | Full page at 1440 and 390 (390 at 2x). |
| `system-*-1440-fold.png`, `system-*-390-fold.png` | First screen only (1440 x 900, 390 x 844). |
| `fonts/` | IBM Plex Sans (variable), Plex Mono, Plex Serif, Plex Sans Condensed, latin subset, SIL OFL, from Google Fonts. |
| `tools/build.py`, `tools/shot.js` | Generator and screenshot script. `python3 tools/build.py && node tools/shot.js`. Shared content and wall drawing live in one place, so the three pages differ only in tokens and component styling. |

Checked on every page: no horizontal overflow at 390 or 1440, no console errors, no em dashes, sentence case, every headline ends with a full stop, no eyebrows, no invented proof (only the canonical sample day from `STRATEGY.md` 5.1, with the method note).

## What is locked and what is open

Locked means a brand file or Omar's recorded words fix it. Open means the brand leaves it to design, and the three systems answer it differently.

| Area | Locked (source) | Open |
| --- | --- | --- |
| Ground | White `#FFFFFF`, no cream anywhere (Omar 2 Dec, `brand/taste.md`, `globals.css` override) | Which neutral grey fills the one grey container |
| Colours | Ink `#1D2B45`, ink 600 `#556176` for second lines, Sky `#7AB3E0` only for today's block, deep `#2D6AA3` for links and focus only, sun and coral rare, no black, no green, no dark mode, Sky never text (`FINAL.md`) | Cool or neutral greys for lines, containers and the wall's concrete |
| Buttons | Ink with white labels; press 0.97; hover is a tint on fine pointers (`FINAL.md`, BRIEF 6) | Radius, height, the quiet button's treatment |
| Text faces | IBM Plex Sans for UI and body, Plex Mono for data and captions only, no Inter (`FINAL.md`) | The headline face: Plex Sans 600, Plex Serif or a display cut (T7, `STRATEGY.md` 13.1) |
| Type rules | Sentence case, full stops on headlines, 13 px floor for data, no eyebrows or mono above headings (BRIEF 6, taste 2.13) | Sizes, tracking, line heights |
| Easing | `set`, `lay`, `move`, `draw`, `lift`, `press` curves; `duration-lay` 420 ms; only the crew bounces; things are lowered and settle level (`tokens.tailwind.css`, `FINAL.md`) | Which extra move each system gets (paper lays in, leaders draw, today's block cures) |
| Wall | Running bond, 1.90:1 units, 0.10 h joints, continuous beds, no slivers below a half-bat, one Sky unit = today in the top course (`FINAL.md`) | How big the wall is and where it sits |
| Radius scale | The brand ships 4 / 6 / 10 / 16 / 24 / 32 | Which steps the page uses; STRATEGY 5.5 suggests 2 px paper and 12 px UI |
| Grid | 12 columns, 1200 px container, 16 px phone gutter (STRATEGY 5.5) | Container width, section padding, bento gaps |
| Crew | Never on the receipt, price or data; at most 28 px in a product card in the hero (`mascot-role.md`) | Kept out of all three specimens on purpose; the systems have to look finished without it |

## System A: Plain record

![System A at 1440](system-a-1440-fold.png)

**Idea.** One family, one voice. Plex Sans does every job, the way Linear and Granola let one sans carry the brand. Hierarchy comes from an ink first line, a grey second line and space. The receipt is the only white object with a shadow, standing on a short wall inside the one grey container.

- **Type.** Display Plex Sans 600, 72 / 40 px, line height 1.02, -0.032em. H2 600, 44 / 28 px. Lead 20 / 17 px in ink 600. Body 17 / 16 px, 1.55. Data Plex Mono 13 px.
- **Colour.** Locked set plus container `#F5F7FA`, line `#E7E9EE`, wall `#E4E9F0` (cool concrete, close to the live site).
- **Spacing.** 4, 8, 12, 16, 24, 32, 48, 72, 96, 128. Sections 80 / 128 px.
- **Radius.** Paper 2, tile 12, button 12, container 24.
- **Container.** Flat grey, no border, no shadow; padding equals the gutter; 12 px bento gaps (the "Made for real sites" layout).
- **Motion.** Press 100 ms; hover 200 ms; the receipt lays in 8 px over 420 ms; today's Sky unit is lowered with a 7 degree tilt.
- **Good at.** Closest to what Omar already likes on the live site (receipt, grey containers, simplicity). Lowest risk. Everything reads at a glance.
- **Weak at.** Least ownable. Without the wall it could be any clean SaaS page (canon 3). It needs the signature pieces to carry the character.

## System B: Drawing sheet

![System B at 1440](system-b-1440-fold.png)

**Idea.** The buyer reads drawings all day, so the page borrows the drawing sheet: a hairline frame, a faint 16 px grid inside it only, a title block along the bottom, and the receipt annotated with numbered drafting leaders in Plex Mono (BRIEF signature idea 4, "the annotated evening PDF"). The headline is Plex Serif, a sibling of the locked Plex Sans, so it answers T7 without a new brand face. It is the Granola move, a quiet serif over a plain sans, done in the brand's own family.

- **Type.** Display Plex Serif 500, 68 / 40 px, 1.04, -0.02em. H2 Serif 500, 42 / 28 px. Body Plex Sans 17 / 16 px, 1.6. Notes Plex Mono 12 to 13 px in ink, beside the object.
- **Colour.** Locked set plus hairline `#E2E5EA` and one grey fill `#F4F6F8` used only for totals. The receipt has an ink outline instead of a shadow.
- **Spacing.** 4, 8, 16, 24, 32, 40, 64, 80, 120. Sections 80 / 120 px.
- **Radius.** Paper 1, tile 4, button 6, sheet 8. Bento cells share hairlines with no gaps, like a schedule.
- **Grid.** Hero is copy in 6 columns and the sheet in 6; it stacks under 1100 px. On phones the notes become a numbered list under the receipt.
- **Motion.** Receipt lays in, then the leaders draw from each mark to its note (600 ms, `ease-draw`), then today's block is lowered. Lines draw, paper settles, nothing bounces.
- **Good at.** The most crafted and the most "ours": accurate line work, exact facts, interfaces.dev-style redlines. It sets up the one-line drawings (factory, curtain wall, sun and shade) as the page's illustration language. It explains the receipt without a word of marketing.
- **Weak at.** The serif can read softer than an engineer-owner expects; it needs the five-second test. Hairline cells are harder to keep balanced; every leader must hit its mark exactly (a broken frame is a bug). The full sheet treatment on every section would be too much; it belongs on the hero and on one technical stage.

## System C: Coursed

![System C at 1440](system-c-1440-fold.png)

**Idea.** Built from the masonry device. The headline is Plex Sans Condensed 600 (still inside the Plex family), big and sturdy like a site hoarding. The wall is the stage: it runs edge to edge under the receipt, with today's Sky unit as the last one in the top course. Spacing follows the block: 8 px courses, ledger tiles at 1.90:1, 8 px gaps like mortar. One ink band carries the close.

- **Type.** Display Plex Sans Condensed 600, 96 / 46 px, 0.96, -0.02em. H2 Condensed 600, 56 / 32 px. H3 Condensed 22 px. Body Plex Sans 17 / 16 px.
- **Colour.** Locked set plus container `#F4F4F2` (neutral stone grey, not cream) and concrete `#E7E7E4` (the `stone-300` override already in `globals.css`). One ink band.
- **Spacing.** 8, 16, 24, 32, 48, 64, 96, 144. Sections 76 / 144 px. Container 1280 px.
- **Radius.** Block 2, paper 3, tile 6, button 8, container 16.
- **Grid.** H1 in 7 columns and the lead in 5, bottom-aligned; stacks under 1100 px.
- **Motion.** Receipt lays in, today's block is lowered and yesterday's cures from Sky to stone. The wall is laid course by course only if T6 says yes.
- **Good at.** The loudest brand presence; the wall explains "one block per report" from the first screen; strongest at billboard sizes and on the OG card.
- **Weak at.** Condensed display at 96 px is the most "startup poster" of the three and the furthest from the Plex Sans 600 that ships in `tokens.tailwind.css`. A full-width wall in the hero competes with the receipt for attention. Least calm for a 55-year-old owner.

## Side by side

| | A Plain record | B Drawing sheet | C Coursed |
| --- | --- | --- | --- |
| Headline face | Plex Sans 600 | Plex Serif 500 | Plex Sans Condensed 600 |
| Hero layout | Text, then the receipt on a short wall in a grey container | Text left, annotated sheet right | Big headline left, lead right, receipt on an edge-to-edge wall |
| Containers | Flat grey, 24 px radius, 12 px gaps | White, hairlines, shared edges, 8 px radius | Flat stone grey, 16 px radius, 8 px gaps |
| Receipt | White paper, shadow | Ink outline, numbered marks, leaders | White paper, shadow, standing on the wall |
| Signature move | Simplicity | Drafting leaders | The wall as stage |
| Clarity in five seconds | High | High | Medium (wall pulls the eye) |
| Ownable (canon 3) | Low without the wall | High | High |
| Fits Omar's "keep" list | Best | Good | Fair |
| Build risk | Low | Medium (leaders must be exact) | Medium (wall sizing at every width) |

## Recommendation

Use **A's tokens as the base** (Plex Sans 600 headlines, the cool grey container, 2 / 12 / 24 radii, 4 px spacing) and put **B's drawing sheet on the hero receipt and on one technical stage** (the one-line factory drawing or the sun-and-shading demo). That keeps the simplicity and containers Omar likes, gives the page one crafted, ownable idea that reads as construction without clichés, and keeps T7 at the brand default unless the five-second test favours the serif. Take two things from C: the wall's top course ending in the Sky unit directly under the receipt, and the single ink band for the close.

## Questions for Omar

1. T7: Plex Sans 600 (A), Plex Serif (B) or Plex Sans Condensed (C) for the H1? A slab (Zilla Slab, OFL) is a fourth option if none of these feels right; not built here.
2. Cool greys (A and B, close to the live site) or neutral stone greys (C)?
3. Drafting leaders on the hero receipt: yes, or keep them for the section on what is in a report?
4. On phones in B, the notes sit between the receipt and the wall. Should they move below the wall so the receipt still stands on it?
