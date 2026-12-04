# Klarable home page v4: the plan

4 Dec 2026, branch `design/v4`. Reader: Omar first, then the teams who build `/`.
Inputs: Omar's picks of 4 Dec (`picks/2.webp` to `picks/10.webp`, his words), `STRATEGY.md` (section order),
`COPY.md` (the words), `synthesis/taste.md`, `design/DIRECTIONS.md`, `design/concepts/crew-A.md` and `crew-B.md`.

**The three v4 files are one plan.** This file decides what goes where: the sections, the placements, the wall,
the crane's replacement, the phone budget and the build plan. `CREW-LIFE.md` is the crew's behaviour spec: body,
gestures, timings, storage, accessibility and performance; every crew number lives there and only there.
`INTERACTIVE.md` specifies the one interactive that replaces the crane (the day's course, inside Try it) and why it
won. Where they disagree, this file wins on placement and scope, `CREW-LIFE.md` on behaviour, and `COPY.md` on
words. Section 1 lists every decision the three files share.

Frames: `frames/crew-body.png` (the two crew bodies next to `picks/9.webp`) and `frames/hero.png` (the settled
hero at 1366 x 768 and 390 x 844). Rebuild with `node frames/gen.mjs && frames/shoot.sh`.

---

## 0. The point

1. **One page, the live site's colours, the labs' best ideas.** White ground, the live palette and Plex, and the
   brand's 2D crew in the live colours. Into it go the ideas Omar picked, each with one home: the Cairo photo, the
   archival record photos, the PDF stack you click through, the key plan of the sample sites, the wall that grows as
   you scroll, and the two drawings (Lachaise, Breitner).
2. **The hero reads in five seconds.** Headline left, the PDF right and the largest object on the screen, the crew
   small and awake on the wall under the headline, looking at the PDF. Omar called the live hero "unclear and
   mascot-focused"; this one shows the product.
3. **The PDF appears once as a picture and once as a toy.** The hero shows page 1, still. The stack you click
   through (pick 5) is the PDF's showpiece, in "How a day on site becomes one report by evening." Nowhere else is
   the PDF drawn; the record shows pick 8's three-line card, not the sheet.
4. **The crane is gone, and the day is built once.** Try it becomes the day's course: each part of the report you
   add is laid as a block beside the phone while the phone's clock moves through the day, Send sets the four into
   one light blue block, and the Closer lays today's unit into the wall under the stage. No sun, no drawing of a
   building, no time axis, no second phone stage.
5. **One wall grows down the page, big enough to notice.** Every section that has a wall ends on a band of it one
   course taller than the last (2, 3, 4, 5, 6, then 7 at the close), laid in front of you as you arrive. On desktop a
   course is 35 px, so the close's wall is about 240 px tall.
6. **The crew are characters, in four places only.** The hero, Try it, the owner's key plan and the close. There
   they answer a touch within a frame, can be petted and poked, notice each other, fall asleep when ignored and
   celebrate the one Send. Everywhere else the product, the art and the words carry the page.

---

## 1. Decisions the three files share

One value each. `CREW-LIFE.md` holds the numbers behind the crew rows; this table only names the choice.

| Topic | Decision | Spec |
| --- | --- | --- |
| Crew body | The brand's 2D block (`brand/handoff/crew/crew.py`): 1.90:1, see-through arched eye holes, ink pupils, mortar bed. Crew v3's pier, kerb and lintel are not used. Members differ by colour, rest stance and timing | `CREW-LIFE.md` 1, `frames/crew-body.png` |
| Crew colour | The live site's: Closer `#2D6AA3`, Counter `#F3B23E`, Chaser `#C45439`, Planner `#7AB3E0` (the live light blue, kept) | `CREW-LIFE.md` 1.2 |
| Today's unit | Light blue `#7AB3E0`, eyeless, wall corners, always the last laid unit of a top course. Told from the Planner by shape, eyes and place: the Planner never stands on or next to it | `CREW-LIFE.md` 1.4, section 4 here |
| Hero | Two columns: headline left, PDF page 1 right (the largest object), the four crew on the wall under the headline. One member on phones | `frames/hero.png`, page section 1 |
| Crane replacement | The day's course inside Try it (`INTERACTIVE.md` 4). The day is built once; no separate day stage | `INTERACTIVE.md` |
| PDF | Hero page 1 (still) and the stack in How it works (click through). Not in Try it, not in the record | section 0.3 |
| Props | No floating props anywhere (no sparkles, checks, planes, cones, hard hats, clipboards). The live site's colours stay; its scattered props go. One sun sparkle (the live `Prop kind="sparkle"`) is the pet reward, and the shipped burst is the Send | `CREW-LIFE.md` 8.3 |
| Speech | The crew is silent except the approved "Sent it." bubble at the one Send (`COPY.md` 5, T5) | `CREW-LIFE.md` 8.8 |
| Engine | A new engine in `components/v4/crew/`, ported from crew v3's springs, blink, gaze and poke. `crew3` stays untouched for the live site until v4 ships | `CREW-LIFE.md` 5 |
| Shipped behaviours (v1) | Gaze, breathing and blinks, the invitation, pet, poke, neighbours noticing, sleep and wake, the flick startle, the Send celebration and the Remind reaction. Everything else (pick-up, throw, tickle, stacking, jealousy, yawns, mood, sound, keyboard play) waits behind the tuning panel; feeding the crew is not built | `CREW-LIFE.md` 4 |
| Idle and sleep | Autonomous motion stops 5 s after the last input; drowsy at 12 s; asleep at 30 s. Hero: breathing and blinks only for the first 6 s | `CREW-LIFE.md` 8.6, 8.7 |
| Pet gesture | Fine pointer: a stroke (two direction changes) or a 300 ms press. Touch: hold 300 ms, then hold or rub. No pick-up in v1 | `CREW-LIFE.md` 7 |
| Memory | `sessionStorage`, key `k-crew`, this visit only, wrapped in try/catch | `CREW-LIFE.md` 8.10 |
| Accessibility | The crew is decoration: `aria-hidden`, no tab stop, pointer only. Everything that matters is a real button | `CREW-LIFE.md` 10.4 |
| Crew in the wall | A member lays a unit only when the visitor caused it: Send (Closer) and Remind (Chaser). All other courses lay without crew | section 4 |
| New copy | None. Every word is from `COPY.md`; the cuts this plan forces are listed in section 9 | section 9 |

---

## 2. The picks, and where each one goes

| Pick | Omar's words | Its one home | Port from |
| --- | --- | --- | --- |
| `9.webp` live hero | "I like the colors from the main website", the 2D mascots "with the colour palette we already have" | The colour system (section 2.1 below) and the crew's colours. Its layout and scattered props are not kept | `app/globals.css`, `app/brand/tokens.tailwind.css`, `components/crew3/geometry.ts` (`MEMBERS` colours only) |
| `10.webp` live bento | the live site | Its card style (24 px radius, light panel, white fragments) carries the field list in "What goes into a daily site report." Its heading, its Arabic card and its crew are not used | `components/v2/rest.tsx` (`Details`, `PhotoFragment`, `PlanFragment`, `DayFragment`) |
| `7.webp` Heliopolis 1934 | "the beautiful image from Cairo" | "Made for contractors with more than one site." | lab C `components/lab-c/hero.tsx` (`Who`) |
| `6.png` key plan | "the map of the various sites is such a cool idea" | "See which sites have sent today's report. Before anyone asks." | lab A `components/lab-a/owner.tsx` (`KeyPlan`, `OwnerLive`) |
| `5.webp` PDF stack | "click on a paper and see the other report" | How it works: the PDF's showpiece, with the transmittal | lab A `components/lab-a/evening-pdf.tsx`, `app/lab/a/page.tsx` lines 187 to 205 |
| `4.webp` crane | "I like that it's interactive ... feels like a ripoff ... do something else" | Replaced by the day's course in Try it (`INTERACTIVE.md`). Nothing of K-03 is ported: no elevation, sun, crane, slider, time axis or step caption | none |
| `8.webp` archival photos | "the beautiful images are really good" | "Every daily site report, kept by site and date.", above the month wall | lab C `components/lab-c/record.tsx` (`PLATES`) |
| `3.webp` Breitner | "super nice" | A thin band opening How it works | lab A `app/lab/a/page.tsx` lines 168 to 175 |
| `2.webp` Lachaise | "super nice" | Beside the ledger in "Your daily site reports stay with your company." | lab A `app/lab/a/page.tsx` lines 268 to 271 |
| the brick wall | "building up a whole brick wall as you keep going" | One wall that grows a course per section, the record's month wall and the close (section 4) | brand `components/brand/wall.js`; lab B `strip.tsx`; lab C `wall.tsx` |
| the mascots | "characters ... like a cute pet video game ... pet them ... feel alive" | Four places (section 3), behaviour in `CREW-LIFE.md` | `components/crew3/stage.tsx` (engine to port) |

Not used: lab A's sun, elevation and crane; lab A's taken-apart sheet; lab B's paintings; lab B's and lab C's stone
crew colours; the live hero's floating props; the live "Made for real sites." heading and its Arabic card (it
returns only when Arabic is confirmed, `COPY.md` FAQ 2).

---

## 2.1 The visual system

### Colour (the live site's, as tokens)

| Role | Value | Token |
| --- | --- | --- |
| Ground | `#FFFFFF` | `--color-ground` (Omar, 2 Dec: no cream) |
| Panel (owner panel, bento cards, stamp plates) | `#F6F7F8` | `--color-ground-2`; replaces the live literals `#F5F7FA` and `#F7F9FC` |
| Hairline | `#E7E7E5` | `--color-line` |
| Text, secondary, tertiary | `#1D2B45`, `#556176`, `#7C8799` | `--color-text`, `-2`, `-3` |
| Button | `#1D2B45`, white label | `--color-action`, `--color-on-action` |
| Link | `#2D6AA3` | `--color-link` |
| Wall face, wall bed | `#E4E9F0`, `#CBD3DE` | `--color-wall`, `--color-wall-bed` (the live hero's pad colours, made tokens) |
| Today's unit | `#7AB3E0` face, `#5C9BD0` bed | `--color-brand`, `--color-brand-bed` |
| Delay span, late slot | `#E6775A` | `--color-accent-2` |
| Crew | Closer `#2D6AA3`, Counter `#F3B23E`, Chaser `#C45439`, Planner `#7AB3E0`; bed `--color-wall-bed`; pupils `--color-text` | `--crew-closer`, `--crew-counter`, `--crew-chaser`, `--crew-planner` |
| Dark section (pricing) | `#1D2B45` ground, white text | `--color-ink-900` |

Art is baked as an ink duotone in the files, as in the labs; no CSS filters. No gradients, no 3D, no stock or AI
images.

### Type

Plex Sans 400, 500, 600 and Plex Mono 400, 500, through `app/fonts.ts`.

| Role | Face | Desktop / phone | Line height | Tracking |
| --- | --- | --- | --- | --- |
| H1 | Plex Sans 600 | 56 / 36 px | 1.06 | -0.02em |
| H2 | Plex Sans 600 | 44 / 30 px | 1.1 | -0.02em |
| Lead | Plex Sans 400 | 19 / 17 px | 1.5 | 0 |
| Body | Plex Sans 400 | 17 / 16 px | 1.55 | 0 |
| H3 | Plex Sans 600 | 18 / 16 px | 1.35 | 0 |
| Data, times, credits | Plex Mono 400 | 13 / 13 px | 1.45 | 0 |

The H1 is weight 600 and has no word-by-word rise: it is the largest paint and is there at once. Sentence case,
every headline ends with a full stop, no em dashes, no eyebrows, no small labels above headings.

### Shapes and grid

12 columns, content 1200 px, text measure 680 px, gutter 16 px on phones. Section padding 128 / 48 px. Buttons are
the live pills (`components/site/contact-button.tsx`). Panels and bento cards 24 px radius. Paper (PDF pages) 2 px.
Two drawing sheets on the page, in lab A's frame (1 px ink border, inner hairline, zone numbers in Mono 10 px,
`aria-hidden`, title block): K-01 the PDF stack in How it works and K-02 the key plan. Credits use lab C's stamp plate
(perforated edge, panel colour, Mono 13 px), so the five pieces of art read as one family.

### Motion

From `STRATEGY.md` 5.6. Native scroll, no pins, no smooth scroll. UI 100 to 250 ms; laying a unit 420 ms
(`--ease-lay`, cubic-bezier(0.5, 0, 0.1, 1)), never an overshoot. The one celebration is Send in Try it. Reduced
motion: every end state is shown, faces still change, nothing travels. Crew motion rules are in `CREW-LIFE.md`.

---

## 3. The crew on this page

Who they are, how they move and what they answer to: `CREW-LIFE.md`. This table is the only placement list; the
section specs in 5 follow it, and `CREW-LIFE.md` 9 points here.

| Section | Crew | Visual height, desktop / phone (hit area at least 44 x 44) | What they do there (v1) |
| --- | --- | --- | --- |
| 1 Hero | All four on the hero wall under the headline column, Planner, Counter, Chaser, then the Closer nearest the PDF. Phone: the Closer only, on the wall left of the PDF crop | 52 / 44 px | Look at the PDF. First 6 s: breathing and blinks only. Then the invitation, pet, poke, neighbours, sleep. On load the PDF's today unit is lowered without them |
| 2 Who it's for | None | | The photo stands alone |
| 3 What goes into a daily site report | All four on the section's wall, by the day's course. Phone: only the member who owns the open tab, plus the Closer at Send | 56 / 44 px | Each "Add to report" gets its owner's reaction; Send is the one celebration ("Sent it.", the burst, the Closer's stomp) |
| 4 How it works | None | | The PDF stack and the Breitner band carry it |
| 5 Which sites have sent | The Chaser, on the section's wall just left of the K-02 sheet frame, never inside the drawing | 48 / 44 px | Worried toward the Maadi slot. Remind: the nudge, then relief, then it lays today's unit into the wall's empty slot |
| 6 The record | None | | The photographs carry it |
| 7 Pricing, 8 Your data, 9 Questions | None | | No-character zones (price, data, founders, questions) |
| 10 Close | All four, asleep on top of the finished wall | 56 / 40 px (phone hit areas padded to 44) | They start asleep, wake when the pointer comes within 160 px or on a tap, and follow the normal sleep timers after that |
| Header, footer, bento cards, the PDF, the phone screen, the panel, the map | Never | | |

Rules: no crew member is taller than the product object in the same view; the crew never covers text, a control or
the product; at most two stages run their loop at once (the ones in view).

---

## 4. The wall of days

**Idea.** One wall is built down the page. Each section that has a band ends on the same wall, one course taller
than the last, and the new course is laid in front of you as the band arrives. Each band's top course holds one
light blue unit, today's report at that point in the page; in bands 3 and 5 its slot waits empty until the visitor
presses Send or Remind. The record shows the same wall close up, one course per
month. The close shows it finished, with tomorrow's string line above it and the crew asleep on top.

**Geometry.** Running bond, units 1.9 : 1, joints 0.1 h (never under 2 px), from `components/brand/wall.js`. Faces
`--color-wall`, beds `--color-wall-bed`. Bands are full bleed, share one x-origin (the viewport's left edge), so the
bond lines up band to band, and replace the section dividers. All bands are `aria-hidden`; only the record's wall has
a label.

| | Desktop | Phone |
| --- | --- | --- |
| Unit | 61 x 32 px, joint 3 px (a course is 35 px) | 30 x 16 px, joint 2 px (a course is 18 px) |
| Units across | about 23 at 1440 | about 12 at 390 |

**The bands.**

| Band | Courses | Height desktop / phone | What happens as it arrives | Crew |
| --- | --- | --- | --- | --- |
| 1 Hero | 2 | 67 / 34 px | Built at first paint. The PDF stands on it; the unit under the PDF's foot is today's, lowered once (420 ms, settled by 600 ms) | The four stand on it (section 3) |
| 2 Who it's for | 3 | 102 / 52 px | The third course is laid | none |
| 3 Daily site report | 4 | 137 / 70 px | The fourth course is laid as the band arrives, all but today's slot under the day's course. The day's course stands on the band; at Send its four units set into one light blue block, and the Closer lays today's unit into the slot as that block fades (`INTERACTIVE.md` 4.3) | The four, around the day's course |
| 4 How it works | 5 | 172 / 88 px | The fifth course is laid | none |
| 5 Which sites have sent | 6 | 207 / 106 px | The sixth course is laid, all but one slot beside the Chaser, which stays empty until Remind brings Maadi's report in (18:52). Then the Chaser lays today's unit in it | The Chaser |
| 6 The record | One course per month, June to December 2026 (7), at its own scale: about 26 units across 1200 px, h about 23 px | about 180 / 3 courses on phones | Months already seen are in place at first paint; October, November and December are laid bottom up once at 40% in view (420 ms each, 70 ms apart), today's unit last | none |
| 7 Pricing, 8 Your data, 9 Questions | none | | Quiet sections | none |
| 10 Close | 7, level, finished | 242 / 124 px | Built at first paint; the string line one course above draws once (`scaleX`, 600 ms) as the close enters view, running on past the last unit: tomorrow | The four, asleep on top |
| Footer | 1 | 32 / 16 px | Static, under the wordmark | none |

**The lay.** When a band's top edge crosses 85% of the viewport height, its new course is laid left to right: each
unit lowered 12 px and faded in over 240 ms (`--ease-lay`), 24 ms apart, the whole course done within 900 ms, today's
unit last. Scroll faster than 1800 px/s and the course is simply there. Scrolling back never unlays anything. With
reduced motion or without JavaScript, every band is already built.

**Why a skimmer sees it grow.** The bands are 2 to 7 courses tall and full bleed, so each one is the widest object on
its screen; the step from one to the next is a whole 35 px course; and the new course is laid while it is in view.
The record is the only place with dates, so the hero's PDF date and the bands never disagree.

---

## 5. The page, section by section

Order and anchors from `STRATEGY.md` 6 and `COPY.md`.

### 0. Header

- **Words:** `COPY.md` 3. **Port:** live `components/site/header.tsx`, links retargeted. Fixed, opaque, 1 px bottom
  line. **Crew, wall:** none. **Phone:** wordmark, "Book a demo", Menu.

### 1. Hero `#top`

Frame: `frames/hero.png`.

- **Picks:** `9.webp` (colours, crew colours), `5.webp` (the PDF's look).
- **Words:** `COPY.md` 1.4 exactly: H1 "Your site engineers send the daily report. You read it by evening.", sub,
  "Book a 30-minute demo", the second action only when true, the link "See a sample daily report", the status line,
  the method note "Sample company and invented data." above the PDF, then the risk strip under the hero.
- **Desktop (1366 x 768 and up):** left, columns 1 to 6: H1 at 56 px in three lines, sub at 19 px in four lines, the
  action row, the status line. Right, columns 8 to 12: PDF page 1 at 400 x 566 px (1 px ink outline, soft shadow),
  its top at about 145 px, standing on the hero band. The band (2 courses) runs full bleed under both columns, its
  top at about 712 px, so it is in view at 768. The four crew stand on it under the text column, 52 px tall, eyes on
  the PDF. The PDF covers about 226,000 px²; the four crew together about 20,000 px².
- **Five-second test** (`STRATEGY.md` 5.3 rule 2), on `frames/hero.png` before anything is built: 5 strangers,
  5 seconds, then "what is this for?". Pass: 4 of 5 say a daily report from each site, read by the owner in the
  evening, and none says a game or an app for kids. If it fails on the crew, the hero crew drops to the Closer alone.
  Not run yet.
- **Phone (390 x 844, check 360 x 640):** header 56, H1 four lines at 36 px, sub, button full width, link. Then the
  PDF page 1 crop (240 px wide, the top 230 px) right-aligned on the band, with the Closer (44 px) on the band to its
  left. The PDF's first three lines sit above 667 px at 360 px width. Risk strip under the band.
- **Port:** PDF page 1 from the foundation's `PdfPage` (lab A `PdfPage1` with `Seal`); the band from the foundation's
  `WallBand`; the crew from `CrewStage`.
- **CTA:** primary (`hero`) plus the sample link. **Art:** none.

### 2. Who it's for `#who-its-for`

- **Pick:** `7.webp`. **Words:** `COPY.md` 4.
- **Visual:** H2 and lead. Then a 7 / 5 bento: the Heliopolis photo (24 px radius, 3:2) with its stamp plate; at the
  right, the five trades as 24 px panels, each a line drawing, the trade (H3) and its line in Mono; the not-for line
  as the last panel. The Egypt line under the bento. Then band 2.
- **Art:** "American Colony Photo Dept., Heliopolis, Sharia Masr, 1934. Library of Congress."
- **Crew:** none. **CTA:** none.
- **Phone:** H2, lead, the photo at 2.4:1 (about 149 px), stamp plate, the trades as `<details>` rows (drawing 32 px
  and the trade name as the summary, its line inside), the not-for line, the Egypt line, band 2.
- **Port:** lab C `Who`, `trade-drawings.tsx`, recoloured to the tokens.

### 3. What goes into a daily site report `#daily-site-report`

The crane's replacement lives here: the day is built once, in Try it. Spec: `INTERACTIVE.md` 4.

- **Picks:** `10.webp` (bento card style), the brick wall, Omar's note on `4.webp`.
- **Words:** `COPY.md` 5: H2, lead, second sentence, product line, guide link (only when live), the field list `<dl>`,
  the format line, the template link (only when live), "Try it: change this sample report, then press Send.", the
  stage microcopy, the CTA row. Two lines change, as cuts (section 9).
- **Order:** H2 and lead; the field list as a bento of 24 px cards (`<dl>` in server HTML: Manpower with "26 on
  site" by trade, Delays with lab A's coral ruler 07:00 to 18:00 and the 11:00 to 14:00 span, Photos, Tomorrow's plan
  with "Pour slab, level 8, 07:00. Pump booked.", Sent by with "Sent by Eng. Hany, 17:42", the other rows plain in
  one card); the format line; the instruction; then the stage standing on band 3; then the CTA row.
- **The stage:** the phone (live `PhoneFrame`, 300 px) at the left, the day's course of four units at the right, both
  standing on band 3. No PDF beside the phone. `INTERACTIVE.md` 4 has the layout, states and timings.
- **Crew:** section 3 of this file. Reactions: `CREW-LIFE.md` 8.9.
- **CTA:** "Book a 30-minute demo" alone, centred, with "We will show you this with one of your own sites." Text
  links: Download the sample (PDF), Share this page.
- **Phone:** H2, lead, product line; the field list as `<details>` rows, two columns, each term as the summary and
  its description inside (no fragments); the instruction; the phone mock at 240 px; the day's course under it in one
  row; band 3; CTA.

### 4. How a day on site becomes one report by evening `#how-it-works`

- **Picks:** `3.webp` (Breitner), `5.webp` (the stack and the transmittal).
- **Words:** `COPY.md` 6: H2, lead, founders' line, the seven steps (`<ol>`), the engineer line (only when both
  confirms are true), the doubt lines (each only when true), the readers diagram drawn as lab A's transmittal slip
  with `COPY.md`'s labels, the handwritten "sent from site" beside step 5.
- **Visual:** the Breitner band first, full container width, 3:1 as pick 3 frames it (1176 x 392), stamp plate. H2, lead, founders' line.
  Then sheet K-01 in pick 5's composition: left, the seven steps as a plain list in Mono times and Sans text, then
  the transmittal slip; right, the PDF as a stack of three pages with the page tabs under it (Summary · Work and
  delays · Photos and tomorrow). Tap a page or a tab and that page comes to the front. The stack shows the shared
  report, so what the visitor changed in Try it is what they read here. The doubt lines under the sheet. Band 4.
- **Stack sizing:** the sheet reserves its height before hydration (desktop: the stack at 420 px wide, 594 + 44 px
  tabs; phone: 324 x 458 at 390 px, 296 to 324 by width, inside the reduced K-01 frame, + 44), so a page change never moves the layout.
- **Art:** "George Hendrik Breitner, Building site with two workers at a wheelbarrow, c. 1898 to 1914. Rijksmuseum."
  Two people doing the day's work that the section turns into a report.
- **Crew:** none. **CTA:** none. **Interactive:** only the stack; the day itself was built in Try it.
- **Phone:** Breitner as a 3:1 band (about 115 px, closed in on the workers), stamp plate; H2, lead, founders' line; the steps as `<details>`
  with the ruler tick names as summaries; the stack at 296 to 324 px with the tabs as three buttons in one row (Summary,
  Work, Photos); no transmittal slip (steps 6 and 7 say who reads it); the doubt lines; band 4.
- **Port:** lab A `evening-pdf.tsx` and page lines 187 to 205; lab A page lines 168 to 175 for the plate.

### 5. Which sites have sent `#owner`

Ships as its own section only if Remind is real (`STRATEGY.md` C9).

- **Pick:** `6.png`. **Words:** `COPY.md` 7, including "Try it: press Remind." and the status lines.
- **Visual:** a 5 / 7 grid standing on band 5. Left: the owner panel with the five sites, Clinic fit-out, Maadi on top
  as "Not sent yet" with Remind. Right: sheet K-02, the key plan: the Nile, the Ring Road, the Suez and Sokhna roads,
  the five sites as small stone blocks, Maadi as a coral dashed slot, "Sample company. Invented sites." Hovering or
  focusing a row lights its site, and the reverse.
- **Crew:** the Chaser on band 5, just left of the sheet's frame, worried, eyes on the Maadi slot. Remind: "Reminder
  sent to Clinic fit-out, Maadi.", the Chaser's nudge toward the sheet; at 18:52 the Maadi slot fills light blue
  inside the drawing, the row becomes "Sent 18:52 · 9 people", "5 of 5 sites sent", and the Chaser hops once, relieved,
  and lays today's unit into the band's empty slot beside it (`CREW-LIFE.md` 8.9). The Chaser never enters the map.
- **If Remind is not real:** the panel and the key plan become the last still of How it works, with no Remind
  button and no crew, and this section and band 5 are cut (the close's wall then has 6 courses).
- **CTA:** after the second state, "See it with your own sites: book a 30-minute demo".
- **Phone:** H2, lead, the hint, the panel full width, the key plan at 358 x 260 (no zone numbers, title block on one
  row), band 5 with the Chaser at 44 px.
- **Port:** lab A `owner.tsx` whole, recoloured; the Chaser's beats from `CREW-LIFE.md`, not live `remind()`.

### 6. The record `#record`

- **Picks:** `8.webp`, the wall.
- **Words:** `COPY.md` 8: H2, lead, the true body lines, the wall label, the handwritten "Built one day at a time."
  (`aria-hidden`), the sky block leader, the wall's aria-label.
- **Visual:** H2 and lead. A row of four plates, oldest first: Talbot 1844, Woolworth ironwork 1912, Rizzuto 1959,
  then the 2026 card (pick 8's three-row card: Tower B, the date, "Sent by Eng. Hany, 17:42", Manpower, Equipment,
  Delays; not the PDF sheet). Each with its year in Mono and a stamp plate. Under them, the month wall (section 4)
  with the month rail and the leader to today's unit. Hover a block on a fine pointer for that day's date and send
  time.
- **Art:** the three photographs, credited exactly as in section 6. **Crew:** none. **CTA:** none.
- **Phone:** H2, lead; the three photos as one row of square thumbnails with one stamp plate holding the three credits;
  the 2026 card full width; the wall's last three months.
- **Port:** lab C `record.tsx` (`PLATES`, the card); lab B `record.tsx` (one course per month, month rail). No missed
  day (`STRATEGY.md` 6.6).

### 7. What it costs, and how it starts `#pricing`

- **Words:** `COPY.md` 9; ships only with a number (B3). **Visual:** the one dark section; the two sample sites as two
  short ink-700 walls (Tower B laid, "Reports sent this month. Billed."; Villa 4 empty, "No reports this month.
  Free."). **Crew, wall, art:** none. **CTA:** the button alone, then WhatsApp a founder and the old-report line.
- **Phone:** one column, the figure first after the lead, the facts as `<details>` rows (term as summary).
- **Port:** lab C `pricing.tsx`, recoloured.

### 8. Your daily site reports stay with your company `#your-data`

- **Pick:** `2.webp`. **Words:** `COPY.md` 10.
- **Visual:** 7 / 5 grid. Left: H2, lead, the ledger as ruled rows. Right: the Lachaise page at 3:4, hairline, stamp
  plate. Below: "Who makes Klarable." and the two founder cards (real photos; a type card until they exist, never a
  drawing or the crew).
- **Art:** "Jules-Edmond-Charles Lachaise, Interior Decorator's Account Book of Hours Spent, 1846. The Met."
- **Crew, wall:** none. **CTA:** none.
- **Phone:** H2, lead, the ledger as `<details>` rows (term as summary), the Lachaise page as a 3:1 band cropped to
  its top (about 119 px), stamp plate, the founders as one row of two compact cards.
- **Port:** lab A page lines 256 to 276; live `Founders` without the crew.

### 9. Questions `#questions`

- **Words:** `COPY.md` 11: H2 "Questions." (headline rule), lead, the answers, the "not yet" block, "See all
  questions", CTA. **Visual:** plain text, 680 px measure, hairlines. **Crew, wall, art:** none.
- **Desktop:** all twelve answers open, H3s with ids.
- **Phone:** every question is a `<details>` with the question as its summary, the first one open. All twelve
  answers stay in the HTML, so crawlers and AI read them; a phone reader opens the ones they want.

### 10. Close `#book`

- **Words:** `COPY.md` 12: H2 "See it on your own sites.", the signed note, the names line, the button with WhatsApp or
  Call, the three text links.
- **Visual:** centred H2, the signed note on a flat hairline card with both signatures, the names line, the button row.
  Under it, the finished wall (7 courses) full bleed with tomorrow's string line, and the crew on top.
- **Crew:** all four, asleep. A pointer within 160 px or a tap wakes the nearest one, the others in turn as it comes
  closer. Pet one and it settles back to sleep once the timers run out (`CREW-LIFE.md` 8.6). From the left: Planner,
  Counter, Chaser, Closer, with today's unit under the Closer. No line of copy beside them.
- **Phone:** H2, note, names, buttons stacked, links, then the wall with the four at 40 px.
- **Port:** lab A's close letter card; the goodnight from `CREW-LIFE.md`.

### Footer

- **Words:** `COPY.md` 14.1, including the approved "Built one day at a time." **Visual:** the wordmark on one course
  that continues the close's top course. **Crew:** none. The credits page lists all five pieces of art.

---

## 6. Assets to copy

All art is public domain or CC0; each credit ships under the image and on `/credits`. Each file goes to the folder of
the package that uses it (section 10).

| Source (read only) | Destination in `apps/website/public/` | Size | Credit, licence, link |
| --- | --- | --- | --- |
| `klarable-c/apps/website/public/lab/c/heliopolis-1934-1280.webp`, `-640.webp` | `v4/opening/heliopolis-1934-1280.webp`, `-640.webp` | 1280 x 804, 64 KB; 640 x 402, 24 KB | American Colony Photo Dept., Heliopolis, Sharia Masr, 1934. Library of Congress. No known restrictions. loc.gov/item/2019713267 |
| `klarable-c/.../lab/c/talbot-1844-1280.webp`, `-640.webp` | `v4/record/talbot-1844-1280.webp`, `-640.webp` | 1280 x 1066, 148 KB; 640 x 533, 40 KB | William Henry Fox Talbot, Nelson's Column under construction, 1844. The Met, CC0. metmuseum.org/art/collection/search/289387 |
| `klarable-c/.../lab/c/woolworth-1912-1280.webp`, `-640.webp` | `v4/record/woolworth-1912-1280.webp`, `-640.webp` | 1280 x 1840, 208 KB; 640 x 920, 76 KB | Unknown photographer, Woolworth bldg. ironwork, 1912. Library of Congress, no known restrictions. loc.gov/item/90715771 |
| `klarable-c/.../lab/c/rizzuto-1959-1280.webp`, `-640.webp` | `v4/record/rizzuto-1959-1280.webp`, `-640.webp` | 1280 x 1760, 60 KB; 640 x 880, 16 KB | Angelo Rizzuto, View of construction cranes next to a tall building, 1959. Library of Congress, no known restrictions. loc.gov/item/2020636691 |
| `klarable-a/apps/website/public/lab/a/c08-wheelbarrow-1920.webp` | `v4/evening/breitner-wheelbarrow-1920.webp` (plus a 960 px export) | 1920 x 1289, 408 KB | George Hendrik Breitner, Building site with two workers at a wheelbarrow, c. 1898 to 1914. Rijksmuseum, Public Domain Mark. rijksmuseum.nl/en/collection/RP-T-1949-176-2 |
| `klarable-a/apps/website/public/lab/a/c01-account-book-1280.webp` | `v4/closing/lachaise-account-book-1846-1280.webp` (plus a 640 px export) | 1280 x 1988, 384 KB | Jules-Edmond-Charles Lachaise, Interior Decorator's Account Book of Hours Spent, 1846. The Met, CC0. metmuseum.org/art/collection/search/432618 |

Images go through `next/image` with explicit `sizes`; Breitner and Lachaise load lazily and never in the first
screen. Not copied: lab B's paintings, the labs' stone crew SVGs, app screenshots (the page shows drawn mocks).

---

## 7. Phone length: 14 screens, by cutting

`STRATEGY.md` caps the page at 14 screens of 375 x 667 (9,338 px); a Playwright check fails above it. The first draft
was about 18. These cuts are made, not asked. None removes a line of `COPY.md` from the HTML.

1. One PDF moment as a toy, and no day stage: no PDF beside the Try it phone; the day is built once, in Try it.
2. Breitner as a 3:1 band (about 115 px) and Lachaise as a 3:1 band (about 119 px) on phones.
3. The Heliopolis photo at 2.4:1 on phones (about 149 px).
4. On phones, long lists become `<details>`, each with an existing term as its summary and the text inside, so
   crawlers and AI still read every word: the field list (term), the five trades (trade name), the seven steps (the
   `COPY.md` 6 ruler tick names, "07:10 Report opened" and so on), the ledger (term), the pricing facts (term) and the
   questions (the question; the first one open).
5. The transmittal slip is desktop only; on phones, steps 6 and 7 say who reads the report.
6. The record's three photos as one row of thumbnails with one stamp plate for the three credits.
7. The founders as one row of two compact cards.
8. Phone spacing: section padding 48 px, body line height 1.5.
9. The wall bands at 18 px a course on phones.

Estimated from line counts with every section shipping, these cuts bring the page to about 9,400 px (14.1 screens).
The budgets below are tighter; each package finds its share inside its own section, never in another's.

| Section | Phone budget (px) |
| --- | --- |
| Header, hero, risk strip | 860 |
| Who it's for | 840 |
| What goes into a daily site report | 1,150 |
| How it works | 1,150 |
| Which sites have sent | 940 |
| The record | 770 |
| Pricing (when it ships) | 850 |
| Your data and the founders | 900 |
| Questions | 800 |
| Close | 640 |
| Footer | 420 |
| **Total** | **9,320 (13.97 screens)** |

Each package's Playwright spec checks its own budget at 375 x 667; the foundation's spec checks the total.

---

## 8. Checks before Omar sees it built

- Frames at 1440 and 390 of every section, plus 1366 x 768 and 360 x 640 for the hero.
- The hero five-second test on `frames/hero.png` (section 5.1), before build.
- `scripts/check-sample.mjs` (`STRATEGY.md` 5.1): no count, time or site outside the sample record; no shown time
  after "now" in Cairo; never a Friday.
- Em dash grep, sentence case, full stops on headlines, no brackets or `CONFIRM` in the build, no copy outside
  `COPY.md`.
- Crew audit against section 3: only in the four places, never on the PDF, phone screen, panel, map, price, founders,
  data or questions; at most two stages running; the checks in `CREW-LIFE.md` 12.
- Wall audit: one light blue unit per band; the bond lines up across bands; bands grow 2, 3, 4, 5, 6, 7; the record
  lays its last three months; the close is finished.
- Phone length (section 7).

---

## 9. Changes to `COPY.md` and `STRATEGY.md` that the picks force

Cuts and placements only; no new line of copy.

1. Ground white, not cream (`STRATEGY.md` 5.5; Omar 2 Dec and pick 9).
2. The crew appears in four places, more than `STRATEGY.md` 5.7 allows (hero, Try it, owner, close), because Omar
   asked for characters that feel alive. The no-character zones stay.
3. Walls: one band per section with a wall instead of "at most three walls" (`DIRECTIONS.md`), because the growing
   wall is a pick.
4. "Questions" becomes "Questions." (headlines end with a full stop).
5. The readers diagram in `COPY.md` 6 is drawn as pick 5's transmittal slip, with the same labels, on desktop; on
   phones it is not drawn and steps 6 and 7 carry it.
6. Try it no longer shows a PDF beside the phone, so two lines in `COPY.md` 5 are cut: "Tonight, this PDF reaches
   you. One per site." (under the stage) and the second sentence of the live region, which becomes "Report sent at
   17:42."
7. On phones, the field list, trades, steps, ledger, pricing facts and questions are `<details>` with their own
   terms as summaries (section 7); every word stays in the HTML. `COPY.md`'s "all answers open" holds on desktop.
8. The live "Made for real sites." heading and its Arabic card are not used; the bento style carries the field list.

Not used anywhere, so no approval needed: "Site closed for the night.", "Crew: moving" / "Crew: still", "Try it: lay
the day, one block at a time.", "Lay 10:20", "Open the evening's report", "Month end", "Start the day again",
"Tap a block to see that day."

---

## 10. Build plan

Seven packages, built in parallel git worktrees (`.claude/worktrees/`), one branch and one PR each. Each package
owns only its own folders; the shared seams are fixed in the foundation's first PR, so the others merge without
touching each other's files.

### 10.1 The rules

- A package owns `apps/website/src/components/v4/<package>/**`, `apps/website/public/v4/<package>/**` and
  `apps/website/e2e/v4/<package>.spec.ts`. Nothing else.
- Styles are CSS modules inside the package folder (`*.module.css`). No package edits `app/globals.css`,
  `app/page.tsx`, `app/layout.tsx`, `package.json` or another package's folder. Those belong to the foundation.
- A package imports other packages only through their `index.ts`, and only the names listed in 10.3.
- Order: the foundation's first PR merges first (skeleton, tokens, data, wall, and in each package's folder an
  `index.ts` stub exporting its agreed names). From then on each team owns its folder, stub included, and the six
  other packages start from `main` at the same time. The crew's first PR (the static body) lands
  within its first day, so the sections draw real bodies while the engine is built.
- Before each PR: `pnpm lint && pnpm check-types && pnpm build` and the package's Playwright spec pass.

### 10.2 The packages

| Package | Owns | Exports (from `index.ts`) | Assets in `public/v4/<package>/` | Depends on |
| --- | --- | --- | --- | --- |
| **foundation** | Page skeleton and section order; `tokens.css` and `tokens.ts`; the shared sample data and report store; the wall (geometry, `WallBand`, `WallProvider`, the band table from section 4); the PDF page renderer; `Plate` and `Stamp` for art; header; footer; `/credits`; the stubs; the page-level Playwright spec and phone-length check. Also the only editor of `app/page.tsx`, `app/credits/page.tsx`, `app/globals.css` (one import of `tokens.css`) and `package.json` (Playwright added once) | `tokens`, `sampleDay`, `useReport`, `reportStore`, `WallProvider`, `WallBand`, `useWall`, `PdfPage`, `Plate`, `Stamp`, `Header`, `Footer`, `Section` | none (fonts already in `app/fonts.ts`) | none |
| **crew** | The living crew engine (`CREW-LIFE.md`): body geometry from `crew.py`, the static server body, the world ticker, member springs and states, the gesture recognizer, marks (sparkle, burst, bubble), `sessionStorage` memory, the `?tune` panel (dev builds only) | `CrewBody`, `CrewStage`, `crewBus`, `CrewKind` | none (the body is code) | foundation (`tokens`, `useWall`) |
| **opening** | Hero, risk strip, Who it's for | `Hero`, `RiskStrip`, `Who` | `heliopolis-1934-*.webp`, the trade drawings as SVG | foundation, crew |
| **report** | What goes into a daily site report: field bento, Try it with the day's course (`INTERACTIVE.md`), CTA row | `DailySiteReport` | photo fragment drawing | foundation, crew |
| **evening** | How it works: Breitner band, steps, sheet K-01 (the stack, tabs, transmittal), doubt lines | `HowItWorks` | `breitner-wheelbarrow-*.webp` | foundation |
| **sites** | Which sites have sent (panel, key plan K-02, Remind) and the record (plates, 2026 card, month wall) | `Owner`, `Record` | `talbot-1844-*`, `woolworth-1912-*`, `rizzuto-1959-*` | foundation, crew |
| **closing** | Pricing, your data (ledger, Lachaise, founders), questions, close (letter, finished wall, sleeping crew) | `Pricing`, `YourData`, `Questions`, `Close` | `lachaise-account-book-1846-*.webp`, founder photos when they exist | foundation, crew |

### 10.3 The interfaces

All in the foundation's first PR as typed code, so every team builds against the same names from day one.

**Tokens** (`components/v4/foundation/tokens.css`, `tokens.ts`). The custom properties in section 2.1 (colour, type
scale, `--ease-lay`, `--ease-set`, `--ease-move`, the wall unit sizes `--wall-h`, `--wall-joint` per breakpoint) and
the same values as a typed object for SVG and canvas code. Packages read tokens; they never declare colours.

**Shared sample data** (`foundation/sample-day.ts`, pure, no React). The sample day from lab A's `sample-day.ts`,
every sun field deleted: `sampleDate(now)` (the last completed Egyptian working day, Africa/Cairo, never a Friday),
`site`, `trades`, `equipment`, `delays` (11:00 to 14:00 wind, 13:30 failed test), `work`, `tomorrow`, `photos`,
`sentAt` (17:42), `engineer` ("Eng. Hany"), `ownerSites` (the five, Maadi late, sent 18:52), `months` (June to
December 2026 for the month wall). `scripts/check-sample.mjs` reads this module.

**Report store** (`foundation/report.ts`). One in-memory report shared by Try it, the stack, the record card and the
owner panel. `useReport(): Report`; `reportStore.setPart(part, value)`, `addPart(part)`, `send()`, `reset()`,
`subscribe(fn)`. The server snapshot is the sample report, so server HTML and first paint agree. `Report.parts` is an
ordered record of `manpower | equipment | delays | photos`, each `{ value, added: boolean }`; `Report.sent` is
`null | "17:42"`.

**Wall context** (`foundation/wall/`). `wall.ts`: running-bond geometry (unit, joint, shared x-origin). `bands.ts`:
the band table of section 4 (id, courses, slot), the one place course counts live. `<WallProvider>` wraps the page.
`<WallBand id="hero" | "who" | "report" | "evening" | "owner" | "close" | "footer">` renders a band and lays its new
course on arrival. `useWall()`: `slotRect(bandId)` (where today's unit goes, for crew placement), `fill(bandId)`
(lowers today's unit into a waiting slot), `onLaid(bandId, fn)`. The record's month wall is `<MonthWall>` in the
sites package, built on `wall.ts`.

**PDF** (`foundation/pdf/`). `<PdfPage page={1 | 2 | 3} report={Report} crop?="top" width={number} />`, pure render,
server-safe. Used by the hero (page 1, still) and the stack (pages 1 to 3). The record card is not a PDF page.

**Crew API** (`components/v4/crew/index.ts`).

```ts
type CrewKind = "closer" | "counter" | "chaser" | "planner";
<CrewBody kind={CrewKind} height={number} pose?="rest" | "asleep" />            // static SVG, server HTML
<CrewStage id={string} members={CrewKind[]} height={number} phoneHeight={number}
           band={BandId} anchor="left" | "right" | { x: number }               // stands on a band's top course
           lookAt?={RefObject<Element>} start?="awake" | "asleep" quietMs?={number} />
crewBus.emit(
  | { type: "part-added"; part: "manpower" | "equipment" | "delays" | "photos" }
  | { type: "sent" }                       // the one celebration
  | { type: "remind" } | { type: "reminded" }
  | { type: "look"; at: Element }          // the nearest member looks at it for 1.2 s
);
```

`CrewStage` reserves its box in server HTML, draws `CrewBody` for each member, and loads the engine on the first
pointer near it or 1.5 s after idle (`CREW-LIFE.md` 11). Sections never animate the crew themselves; they emit
events.

**Section shell** (`foundation/section.tsx`). `<Section id anchor>` with the padding and measure of section 2.1; each
package's section component renders inside it and renders its own band with `<WallBand>`.

### 10.4 Done means

- foundation: the page renders every section in order from stubs, tokens and data are in, bands lay, the phone-length
  check runs.
- crew: every v1 behaviour in `CREW-LIFE.md` 4, with the budgets in 11 met on a mid Android phone.
- opening, report, evening, sites, closing: their sections match section 5 of this file and the frames at 1440, 390,
  1366 x 768 and 360 x 640, inside their phone budgets.

---

## 11. Questions for Omar

1. **Crew body.** `frames/crew-body.png`: B, the brand's 2D block in the live colours, is chosen. Say if you want A
   (the live crew v3 shapes) instead.
2. **The hero.** `frames/hero.png`: headline left, PDF right, the four crew small under the headline. Yes, or the
   Closer alone?
3. **Sheet frames.** Keep the drawing-sheet frame and title block on the stack and the key plan (as in your picks),
   or show both on plain white?
