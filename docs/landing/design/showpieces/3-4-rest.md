# Signature ideas: showpiece 3, showpiece 4, pricing, records and founders, close and footer

Design phase, branch `design/v3`, 4 Dec 2026. Inventor track for the back half of the page.

Read for this file: `STRATEGY.md` 0, 5, 6, 13; `COPY.md` 7 to 14; `BRIEF.md` 6, 9, 10; `synthesis/taste.md`; `brand/FINAL.md`, `platform.md`, `canon.md`, `system/mascot-role.md`; `sections/6.5.md` to `6.10.md` and `6-footer.md`; `research/taste/t2-alunaut-ideas.md`. Looked at granola.ai live with Playwright (close band and footer, 1440 px).

## 0. The point first

- **Showpiece 3 (the owner's evening).** Build **"One tap, one evening"** with one addition: a single course of five blocks along the panel's foot, one block per site, that fills as reports arrive. The Remind press then lays the last block in Sky. That one strip joins the owner's evening to the wall of days below, so the page reads as one idea instead of two demos. Runner-up, and the Alunaut-grade candidate for `/field`: **"Five calls, or one screen"**, the owner's old evening drawn as one continuous line across a map of Greater Cairo that collapses into one phone.
- **Showpiece 4 (the record).** Build **"The storey rod"**: the wall of days by month, with a mason's storey rod as the month index, and "find the day" docking beside the wall once it is real. Add **"The consultant's question"** as its first state: one preset question ("What happened on Tuesday 11 March?") that lifts that day's block out of the wall and docks its report. That one press tells the whole story.
- **Pricing.** **Two courses** (one counted site, one paused site) on the ink section, plus one DialKit stepper for sites that changes the total but has no people control, because people never change the price.
- **Records and founders.** **The ledger with the export card**, where the card is a real download. Founders as real photographs taken on a real site at the same light as the close, with real signatures.
- **Close and footer.** Granola's move, made ours: a full-bleed **art band** (real, public-domain record-keeping art in one ink duotone, crossed by the storey rod's pencil marks) with the **evening PDF as the card on top** carrying the H2 and button. The footer's "video" is a **5-second real time-lapse of a blockwork wall going up**, played once on entry and stopping on its last frame, which matches the coded wall. Under it, the full-width wordmark standing on one course, with the string line running past the last block.
- **One thread for the whole page:** the **string line**. It sags beside the hero wall, stretches along the top course in the record, marks the art band at the close and runs past the last block under the footer wordmark. Same 1 px ink line, same sag, never animated. It's how the page reads as one crafted object (section 7).

Rules held throughout: no invented proof; sample data only from `sample-day.ts`, labelled; English; sentence case; headings end with a full stop; no em dashes; no eyebrows; no Alunaut or Argonaut material; no crew on owner data, money, founders or data; one Sky unit per view, meaning the latest report; white ground (taste ruling 2.6; FINAL.md still says cream and needs the override line).

---

## 1. Scoring

Each idea gets three scores out of 5, like t2: **C** clarity (does a cold owner understand faster?), **D** delight (would Omar say "out of this world"?), **F** feasibility (build cost, art cost, truth risk). Each also has a **gate**: what must be true first (a `CONFIRM`, an art asset, Omar's call). Ranking weighs C first, D second, F third, because Omar's two goals are branding and communicating, and a showpiece that delights but doesn't explain fails the five-second still test (STRATEGY 5.3 rule 2).

The t2 recipe is the test for every showpiece idea: claim, then proof drawn; one object, one stage; the real order; a real model; the reader holds the control; named states; never blocks the page; static first; accuracy is delight; breathing, not performing.

---

## 2. Showpiece 3: the owner's evening, every site on one screen

H2 (COPY 7): "See which sites have sent today's report. Before anyone asks." Lead: "Klarable Field shows every site's daily report on one screen, and which sites have not sent yet." Sample evening: Villa 12 16:58 (14), Warehouse 3 17:15 (19), Office block 17:30 (22), Tower B 17:42 (26), Clinic fit-out not sent; Remind; "22 minutes later"; Clinic 18:52 (9). Gate for every idea: Remind real (C9); otherwise the panel folds into section 4 as a still.

### Ranked

| Rank | Idea | C | D | F | Gate |
| --- | --- | --- | --- | --- | --- |
| 1 | One tap, one evening, with today's course | 5 | 4 | 5 | Remind |
| 2 | Five calls, or one screen (one-line drawing) | 5 | 5 | 3 | Map art; illustrative times labelled |
| 3 | The evening over Greater Cairo (sample map) | 4 | 5 | 3 | Map art; surveillance test |
| 4 | Five reports on the desk (the receipts) | 5 | 4 | 4 | Owner view opens each PDF |
| 5 | The 18:30 photograph (Granola composition) | 4 | 4 | 3 | One real dusk photo |
| 6 | The evening dial (DialKit, real sunset) | 4 | 4 | 3 | `/field`; repeats section 4's clock |
| 7 | The pigeonholes | 3 | 4 | 4 | Illustrator; metaphor test |
| 8 | Lock screen at 18:00 | 4 | 3 | 4 | Notification channel and wording (R-1) |
| 9 | The owner's printer (paper comes out) | 3 | 4 | 3 | Owner prints PDFs (Hypothesis) |

### 2.1 One tap, one evening, with today's course (rank 1)

**What you see.** Text in columns 1 to 5, the panel in 7 to 12: the page's one grey container. Header in mono inside the panel: "Wed 3 Dec · 18:30 · 4 of 5 sites sent". Five rows, late site first: "Clinic fit-out, Maadi / Not sent yet" with a real Remind button. **New:** along the panel's bottom edge, inside the container, a single short course of five blocks on its mortar bed, one per site, in the same order as the rows. Four are laid in concrete grey. The fifth is an empty slot with a coral dashed outline, aligned with nothing but itself. The crew block stands outside the panel on its top edge, at most 48 px, looking at the Clinic row.

**The press, in three named states** (from 6.5 option C, kept exact):

1. **Reminder sent.** The button relabels "Reminded 18:30" and goes `aria-disabled` in place, so focus stays put. The block outside crouches and makes one small hop toward the row (the crew engine's crouch, 120 ms, hop 280 ms, held squash 90 ms), then settles. Status line under the panel: "Reminder sent to Clinic fit-out, Maadi."
2. **22 minutes later.** After 900 ms, a mono line "22 minutes later" appears under the clock for one beat (fade 200 ms, hold 700 ms). The clock steps 18:30 → 18:52 with NumberFlow (digits only, 350 ms). The dashed row fills: the outline's dash pattern closes (stroke-dashoffset to 0 over 200 ms) and the row ground tints to white. Row text: "Sent 18:52 · 9 people".
3. **Laid.** The fifth block is lowered into its slot in the course (`duration-lay` 420 ms, the brand's settle-level ease, 2 px overshoot then rest) and lands **Sky**: the one Sky unit in this view. "4 of 5" → "5 of 5". Reset sample (text button) and the text link "See it with your own sites: book a 30-minute demo" appear.

**Why the course.** Without it, this section and the wall of days are two separate ideas, and the Remind press ends on a number. With it, the press ends on the brand's own act (a block laid, the last one Sky), and the next section's wall reads as "many evenings like this one". It also gives the still something to hold beyond a list: four blocks and a gap teach "one is missing" in under a second, before anyone reads a row (canon 1, 5.3 rule 2).

**Brand rules.** Laid blocks have no faces (taste 4.7). The awake block never enters the panel and reacts only to the press, never to the late site (FINAL: no crew on the owner dashboard; ruling 2.11 keeps it outside). No names of engineers in rows (6.5 E13). Coral appears once, on the slot; never red, never "late" or "missed" (COPY 7 "never here" list). Sky only after the press; before it, the panel has no Sky and the hero's Sky is a screen away.

**Detail notes (Emil, devouringdetails level).**
- The course blocks are the wall component at a 1.90:1 unit, 14 px tall on phones, so they echo the hero wall without a new drawing.
- The button's hit area is 44 × 44 px; the visible chip is 32 px tall. `:active` scale 0.97, 100 ms.
- The status line is a polite live region, separate from the visual "22 minutes later", so screen readers hear one sentence per state, not three.
- Reset puts everything back without animation (state jumps are instant on reset; motion is only for the forward story).
- Reduced motion: state 3 at once, no hop, no NumberFlow roll, no time-jump hold.
- The hop direction is computed from the button's position so it still points at the row when text wraps at 200% zoom.

**Build.** Port of the live `owners.tsx`-era Remind with 6.5's fixes, plus one wall-component instance. About 1.5 days plus half a day for the course. About 4 KB JS plus NumberFlow (shared). Server HTML is the 18:30 state as a real list with the button `hidden` until hydration.

**Risks.** The course could read as a score of five engineers. Mitigation: the blocks are sites in the same order as the rows, with no names, and the gap is labelled by its row ("Not sent yet"), never by a person. Five-second test: "What does the row of blocks mean?" Pass is "sites that sent".

### 2.2 Five calls, or one screen (rank 2; the one-line drawing)

Borrows Alunaut's factory line (one protagonist, one continuous line) and t2 idea 29.

**What you see.** Before the panel, a quiet line drawing of Greater Cairo and the road to Sokhna: Natural Earth coastline and the Nile, a few ring-road strokes, five small site marks with their sample names in mono. **One continuous ink line**, drawn in the brand's pen, traces the owner's old evening: from the office in New Cairo out to Obour, a loop near Sheikh Zayed, a phone glyph at 19:40, a voice-note glyph at 20:15, back home at 22:30. Small mono time tags sit on the line. A two-state segmented control, DialKit style, sits under it: **Without Klarable** · **With Klarable**. Press the second: the line draws itself back along its own path (stroke-dashoffset, 600 ms, ease-in-out) and shrinks into a single point, which becomes the owner panel from idea 2.1 at 18:30.

**What it teaches.** The owner's real cost (platform insight 2: "his real job has become chasing") and the product's answer, in one gesture. It tells the "before" without a WhatsApp scroll, so it doesn't repeat section 2.

**Truth.** The route and times are an argument, not data. The caption says so in mono: "An owner's evening, drawn as an example. Sample sites." No distances or drive times printed unless a real map service gives them. Nothing suggests tracking people: the line is the owner's own evening, never an engineer's.

**Detail.** The line keeps one stroke weight and never crosses itself at a shallow angle; corners are rounded at the pen radius. The point the line collapses into is exactly where the panel's top-left corner lands, so the swap reads as one object. On phones the map crops to the eastern corridor (New Cairo to Sokhna) and the line is shorter.

**Cost.** High: map art (2 days, from Natural Earth, public domain), the line path (hand-placed), the swap (1 day). About 3 to 4 days on top of 2.1.

**Risks.** Two stages in one section break "one object per stage". So on home it is either this or the panel, not both stacked. Recommendation: **`/field` first**, or home if the five-second test shows the panel alone doesn't land the owner's pain. "Without Klarable" names us against a condition, not a rival (fine per platform 2), but the state names must stay plain.

### 2.3 The evening over Greater Cairo (rank 3; Omar's map of Egypt)

**What you see.** The panel docks beside a line map (the Alunaut rule: details dock beside, nothing covers the map). The map shows the sample company's five sites at district level: New Cairo, Sheikh Zayed, Obour, Maadi, Sokhna. Each site mark is a short course stub of three blocks; the top block lays when that site's report is sent. Five time chips (17:00, 17:30, 18:00, 18:30, 19:00) step the evening; at 18:30 the Remind button is live. A small inset outline of Egypt with a box around Greater Cairo and the road to Sokhna gives "where" at a glance, with a 50 km bar.

**What it teaches.** "All my sites, wherever they are, on one screen", with the spatial reach an owner with a site in Sokhna and one in Sheikh Zayed feels in his car.

**Rules.** BRIEF 9 put the sample map in "not for v1" for the surveillance read. Omar has now asked for a map of Egypt, so it comes back with hard rules: marks are **sites, never people**; district level and labelled as such; no live dots, no pulses, no trails, no "location"; method note "Sample company. Invented sites, shown at district level." Five-second test with three owners and two site engineers: any "tracking" word kills it.

**Cost.** High: map (shared with 2.2), chips (from 6.5 option B), about 3 days on top of 2.1. Repeats section 4's clock device with the chips, which is 6.5's main reason for parking B.

**Where.** `/field` and the Gulf page later (a Gulf map with Riyadh and Dubai sample sites is where it pays off most). On home only if it replaces 2.1.

### 2.4 Five reports on the desk (rank 4; the receipts)

**What you see.** Omar likes the PDF receipt. Here the evening is five small PDF covers, standing like receipts in a row on the grey container, each with its site, "Sent 17:42" and a thumbnail of its first page. The fifth is a dashed paper outline: "Clinic fit-out, Maadi. Not sent yet." Press Remind under it; after the time jump, the fifth PDF is lowered into its slot and the row is complete. Tap any cover and it opens the sample PDF (only Tower B's is real; the other four open their cover only, labelled sample).

**What it teaches.** "By evening I have one PDF per site." It is the hero's promise ("You read it by evening") shown at full scale, and it uses the object the visitor already trusts from the hero.

**Risks.** Five paper objects are heavier than five rows and hard to fit on a 360 px phone (two rows of three, or a horizontal scroller, which Omar dislikes when it scrolls vertically). The owner view in the real product is a list, so the receipts must be framed as "the PDFs it gives you", not as the screen. Gate: the owner view opens each report (`CONFIRM`).

### 2.5 The 18:30 photograph (rank 5; Granola's composition)

**What you see.** Granola's hero and close put the product card on top of a full-bleed art plate. Here: a real dusk photograph of Cairo (interim `r13-25` haze over Cairo from Giza, graded, credited; later the Cairo shoot's dusk frame) as a wide plate, and the owner panel from 2.1 standing on it as a card, its shadow consistent with the light in the photo. The panel works exactly as in 2.1.

**What it teaches.** Time of day and place without a word: this is an evening in Cairo, and this is what the owner sees in it.

**Risks.** The panel is the page's one grey container; on a photo it needs a cream or white plate, which changes its look from the rest of the page. One art piece per screen (BRIEF 10): fine, but the hero already uses a photo, and taste wants photos at the open and the close, ground behind product in the middle. Better used at the close (section 6) than here.

### 2.6 The evening dial (rank 6; sun-and-shade, honestly)

**What you see.** A DialKit-style dial from 16:00 to 20:00 under the panel, with tick marks where each sample site sent. A thin line-art arc above the panel carries a small sun disc whose position comes from the real solar formulas for Cairo on the shown date (NOAA's equations, latitude 30.04° N), with the real sunset tick in mono: "Sunset 16:59" on 3 Dec. Turn the dial; rows land in their real order; the sun sets on the arc. A date toggle (21 June / today's date) moves sunset to about 20:00 in summer and shows the same reports arriving in daylight.

**What it teaches.** "Reports arrive at the end of the working day, whatever the season." The real sunset is accuracy as delight (t2 rule 9), the same pleasure as Alunaut's real sun.

**Risks.** No gradients (STRATEGY 5.7), so no sky colour shift: only the disc and arc. The claim it adds is thin compared with its cost, and it repeats section 4's clock. For `/field`, or as a detail in section 4, not here.

### 2.7 The pigeonholes (rank 7)

**What you see.** A drawn wooden pigeonhole rack from a site office, five slots labelled with the sample sites. Folded PDFs slide into four; one stays empty. Remind fills it. The panel sits beside, live.

**What it teaches.** "Each site's report arrives in its own place." A physical metaphor a 55-year-old owner knows.

**Risks.** A second illustration style (taste 4.9) unless drawn in the brand pen; a metaphor where the product could show itself (taste: "art explains"). Better as a still on `/field` or a LinkedIn post.

### 2.8 Lock screen at 18:00 (rank 8)

A phone lock screen with four stacked notifications ("Tower B, New Cairo: daily report sent, 17:42") and the panel behind. Remind sends; a fifth lands. Clear and familiar, but needs the real notification channel and wording (6.5 R-1, push is "no face, text only" in mascot-role 3), and adds a second device. Park until notifications ship.

### 2.9 The owner's printer (rank 9)

Owners who print: four PDFs come out of a drawn printer slot in the evening, the fifth after Remind. Funny and local if owners really print (Hypothesis, interview question). Risks a dated look. Keep as a sticker or social idea.

---

## 3. Showpiece 4: the record, the wall of days

H2 (COPY 8): "Every daily site report, kept by date. The first version always stays." (or the approved "Built one day at a time." if Omar picks it; it ships handwritten on the art either way). Lead: "When the consultant asks what happened on site on a day in March, you open that day's report: who was there, what ran, what stopped, and the photos, as written that evening." The page's one full-width moment. No day counts, no "evidence", no holes for missed days on home (6.6).

### Ranked

| Rank | Idea | C | D | F | Gate |
| --- | --- | --- | --- | --- | --- |
| 1 | The storey rod (wall by month, rod as index) | 5 | 5 | 4 | "Kept by site and date"; find-any-day for the interactive layer |
| 2 | The consultant's question (one preset date) | 5 | 5 | 4 | Find-any-day |
| 3 | The string line runs the record (one-line drawing) | 4 | 5 | 4 | Illustrator for the line block |
| 4 | Days to binders (the technical office shelf) | 5 | 4 | 3 | Monthly grouping true; second drawing |
| 5 | The elevation sheet (wall as a drawing) | 4 | 4 | 4 | Drawing-sheet title block approved |
| 6 | Month, year, project (zoom out) | 4 | 4 | 3 | Generated sample project, engineer-checked |
| 7 | The first version stays (versions behind a block) | 4 | 3 | 3 | Versions and lock |
| 8 | People have always written down the day (art strip) | 3 | 5 | 4 | Omar's yes (D8); owner check of plate 1 |
| 9 | A wall that knows the calendar | 3 | 4 | 4 | Holiday table checked |
| 10 | The core sample | 3 | 4 | 2 | Too clever; kept for the record |

### 3.1 The storey rod (rank 1)

From 6.6 options A and B, sharpened.

**What you see.** The wall edge to edge: one course per month of Tower B, bottom course the first month, each course as long as that month's real working days (Saturday to Thursday), toothed ends on the right like a wall still going up. Running bond, continuous mortar beds, 0.10 h joints, neutral concrete greys in two face tones, a 1 px bed shadow, one small tiled texture from a real Cairo block face. The top course stops at the shown day; its last block is Sky. From it, the **string line** runs to a line block at the end of the run, with a slight sag.

At the left end, a **storey rod**: a slim timber rod with pencil marks, one per course, "Jun", "Jul" ... "Dec" in Plex Mono. Masons use a storey rod to set course heights, so the month labels belong to the scene instead of being a chart axis. Handwritten on the art: "Built one day at a time." (the second of STRATEGY's three handwriting places is the founders' names; this replaces the section 4 note if Omar agrees). Label inside the art: "Tower B, sample project. One block per working day, one row per month." Sky leader: "Latest report, Wed 3 Dec, sent 17:42".

**The interactive layer (only once find-any-day is true).** Each pencil mark is a real button with a 44 px hit area the full height of its course. Press "Nov": the course outlines in ink, the rest stays at rest, and a panel docks beside the wall (below on phones), never over it: "November, Tower B (sample)" and a list of that month's working days. Choose a day: the report summary in the sample PDF's own layout ("Sent by Eng. Hany, 17:42", manpower, work done, open issue, "Open the full report (sample PDF)"). On fine pointers, hovering a block shows its date in mono; click does the same as choosing the day. Hash `#record-2026-11-12` opens the state directly. Phones: a `<select>` "Month" under the wall, because blocks are under 24 px there (WCAG 2.5.8).

**Laying (T6).** If Omar says yes: courses lowered bottom up, 420 ms each, 70 ms apart, Sky block last with the settle ease, about 1.2 s, once, at 40% in view via `animation-timeline: view()` inside `@supports` and reduced-motion checks; elsewhere IntersectionObserver plays it once; otherwise built.

**Why first.** It passes canon 3 (nobody else has this wall), carries its claim in the picture (months made of days), needs only one confirmed line to ship, and upgrades to the interactive version without a rebuild (same SVG, one group per course with a month data attribute).

**Detail notes.**
- Courses never end in a sliver below a half-bat (FINAL masonry rules); the course length rule rounds the last block to a half-bat when a month ends mid-unit.
- The rod's pencil marks align to the bed joints, not to course centres, because that is how a real rod is marked. A site engineer confirms in the one-hour review.
- The string line's sag is a quadratic curve with 0.6% of span, never animated, 1 px ink at 70% opacity. It stays the same across hero, record and footer.
- Texture is one 8 KB WebP pattern, not `feTurbulence`. Tones from the engine's `face1`/`face2`. Nothing chipped or cracked (canon 6).
- Desktop height is about 330 px for ten courses (6.6's honest weakness). Fix: course height 34 px at 1440 (not 28), and section padding 128 px, so the wall is about 420 px tall and fills the band. Judge in Paper at 1440 against Linear's full-bleed moments before building.

**Risks.** Reads as decoration if the month rule is not visible: the rod is what makes it readable, so it is not optional. Traction read: no totals anywhere.

### 3.2 The consultant's question (rank 2)

**What you see.** The storey-rod wall from 3.1, plus one line above the wall in the body face, styled as a question with a "Try" chip (STRATEGY 5.3 rule 6): **"What happened on site on Tuesday 11 March?"** Press it (or the chip). The wall doesn't move; one block in the March course **slides forward** 4 px with a soft contact shadow (a block pulled half out of the wall, the way a mason checks one unit), and its report docks beside the wall: "Tuesday 11 March, Tower B (sample) · Sent by Eng. Hany, 17:51 · 24 people · Concrete pour level 3 · Delay: pump late, 08:00 to 09:40 · 9 photos · Open the full report (sample PDF)". Press "Back to the whole wall"; the block slides home.

**What it teaches.** The lead sentence, done in one press. COPY 8's lead already names the consultant and "a day in March"; this makes the lead the control. One gesture, one result, like 6.5's Remind, and different in kind from the storey rod's browse (a question answered, not a list explored).

**Rules.** The values in the docked summary above are placeholders: the real ones come from the seeded day generator (6.6 option B), never hand-typed, because `check-sample.mjs` fails any count or time not in the record. The question uses a sample date inside the sample project's range, generated and checked by `check-sample.mjs` (never a Friday, real working day). The docked summary uses only fields true in 5.2. Calm framing: "the consultant asks", never "dispute" or "claim" on home (COPY 8 "never here").

**Build.** On top of 3.1's island: 1 day. Same docking panel. Gate: find-any-day real. Until then, the question line is removed (not shown greyed).

**Combined recommendation.** 3.1 and 3.2 are one stage: at rest the wall with its rod; the question is the first, suggested state; the rod is the browse. Two controls, one object.

### 3.3 The string line runs the record (rank 3; the one-line drawing)

Borrows the factory line: one continuous line as the thread.

**What you see.** As the wall enters view, the **string line** is the one thing that draws: a single 1 px ink line that starts at the line block on the bottom-left course, runs along the top of course 1, steps up at the end like a mason moving his line up one course, runs back along course 2, and so on (boustrophedon), until it reaches the top course and stretches from the Sky block to the line block with its sag. The courses are already built; only the line moves, and it moves with scroll position (CSS `view-timeline`, no JS), selecting a month per step, never scrubbing a film. When it ends, it rests as the real string line.

**What it teaches.** That the record grows month by month, in order, and "Built one day at a time." as an act. It is the page's one-line drawing, Omar's "factory line as one continuous drawing", on the brand's own object, and it is how masons actually work (the line moves up a course at a time).

**Risks.** A moving line across a full-width band is a lot of motion for a calm section; it must stay 1 px, ink, and end at rest. It competes with the T6 laying motion: pick one. If T6 is no, this is the better motion because the wall itself never moves (taste: backgrounds never move; only one thing moves). Reduced motion: the resting line only.

### 3.4 Days to binders (rank 4; the technical office shelf)

**What you see.** A two-state segmented control under the wall: **Days** · **Months**. In "Months", each course slides left as one piece and stands up as a lever-arch binder spine on a shelf, labelled in mono "Tower B · Nov · daily reports". The top course becomes the open, thinner binder. In "Days", they lay back into the wall.

**What it teaches.** The FIDIC chain without saying FIDIC: the technical office's monthly file is built from the days. Eng. Mariam (technical office, `sample-day.ts`) gets her moment. Real object: every Egyptian site office has a shelf of labelled binders.

**Risks.** A second drawing on the full-width stage; a transform between two metaphors may read as a trick. "Months" must not imply a monthly report feature that isn't real ("monthly progress report starts from real days", not "generates"). Good for `/field` and the guide "Why daily site records matter".

### 3.5 The elevation sheet (rank 5)

**What you see.** The wall drawn as an architect's elevation on a white sheet: a thin border, a small title block bottom right in Plex Mono ("Tower B, sample project · Record of daily reports · 1 block = 1 working day · Drawn by Klarable Field"), level marks on the left in place of the rod, and one dimension string along the top course from the first block of December to the Sky block. Ink on white, never blue (no blueprint cliché).

**What it teaches.** Speaks the buyer's own visual language (drawings), as BRIEF 9 #4 asks of the annotated PDF. The section 3 stage is already "a drawing sheet with real line work", so this rhymes.

**Risks.** Two drawing sheets on one page dilute both; a title block can read as a mono eyebrow if it sits above content (it sits inside the art, bottom right, so it's a caption). Choose this or the rod; the rod is warmer and more physical.

### 3.6 Month, year, project (rank 6; zoom out)

A three-state segmented control: **Month** (one course, 26 blocks, large, each with its date on hover) · **Year** (12 courses) · **Project** (the whole sample project, about 24 courses, small). Each state is a re-layout of the same blocks with a 350 ms transform. Teaches scale ("one day is one block; a project is thousands of days") without a number. Needs a generated two-year sample project, engineer-checked, and risks a traction read at "Project". `/field`.

### 3.7 The first version stays (rank 7)

On the storey-rod wall, one block in the November course has a hairline second outline behind it, offset 2 px. Hover or tap: "Corrected 4 Nov, 09:10, by Eng. Nour. First version kept." and the two versions dock side by side, the change marked. Teaches COPY 8 body line 2 exactly. Gate: versions and lock real (`CONFIRM`). A small detail, not a stage; add to 3.1 when true.

### 3.8 People have always written down the day (rank 8; the Dia move)

**What you see.** Omar points at Dia's oil paintings: real, existing art with a job. Here, a single strip of three public-domain plates in one ink duotone, above or beside the wall, each with a real title in a mono caption, ending in the coded wall: the tomb of Meketre's granary model with scribes writing the count (Met, CC0, BRIEF 10 option B); Lachaise's 1846 account book of hours spent (Met 432618, CC0); a dated 1912 ironwork progress photograph (Library of Congress, no known restrictions); then the wall, "Tower B, sample project". Line (draft, sentence ends with a full stop): "People have always written down the day."

**What it teaches.** The category through history, with Egypt as builders and record-keepers. Gives the record section the real art Omar asked for, used to explain, not as mood (taste 4.9).

**Risks.** Taste ruling 2.7 said no mood paintings; these are records, not paintings, which is why they can pass. Pharaonic imagery can read as tourist kitsch: Mohammed shows plate 1 to two or three owners first (BRIEF D8). It adds a beat to the one full-width moment; if used, it belongs at the close (section 6.1), where art leads.

### 3.9 A wall that knows the calendar (rank 9)

The storey-rod wall, with the real calendar baked in: months with a public holiday have fewer blocks, and Ramadan months are not marked (religious symbols are out, canon 10). No labels; an Egyptian engineer notices. Hover a short course: "Fewer working days this month." Accuracy as delight, invisible to most. A detail inside 3.1, not a separate idea; ship only with a checked holiday table.

### 3.10 The core sample (rank 10)

A concrete core drilled through the wall's courses and laid on its side as a labelled cylinder, each stratum a month. Real QA practice, clever, but a core test is about suspected defects (canon 6 risk), and it's a joke an engineer has to decode. Kept for the record.

---

## 4. Pricing: what it costs, and how it starts

H2 (COPY 9): "What it costs, and how it starts." The one ink section. The number first, always; no CTA competition; no crew; no Sky (Sky means the latest report). Gate for everything: the price exists (B3).

### Ranked

| Rank | Idea | C | D | F | Gate |
| --- | --- | --- | --- | --- | --- |
| 1 | Two courses, counted and paused | 5 | 4 | 5 | P1 "billed in any month with a report" |
| 2 | The sites stepper (people never change the price) | 5 | 4 | 4 | Price; VAT line |
| 3 | The first month as a course of days | 4 | 4 | 3 | Each step's fact true; `/pricing` |
| 4 | The founders' faces at step 1 | 4 | 3 | 5 | Founder photos |
| 5 | The quote on paper (the receipt) | 4 | 4 | 4 | Risk of a fake quotation; Omar's call |

### 4.1 Two courses, counted and paused (rank 1)

From 6.7 option A. Under the figure "EGP [x]" (display face, tabular figures, the largest number after the H1) and "per site, per month", a 120 px drawing in cream line on ink: two short courses of the wall's own blocks. "Tower B · sample": a course of laid blocks, caption "Reports sent this month. Billed." "Villa 4 · sample · paused": the same course as a cream dashed outline at low contrast, caption "No reports this month. Free." Then the `<dl>` of facts, the three steps, the CTA alone on its row.

**Why.** Turns "active site", the most suspicious word in the section, into the most reassuring one, using a picture the visitor learned in section 6. One exact drawing, zero JS.

**Detail.** The paused course is dashed cream, not coral (coral means "not sent yet" and a paused site is not a failure). The figure never moves and never counts up. One 200 ms opacity fade of the block on entry, off under reduced motion.

### 4.2 The sites stepper (rank 2)

**What you see.** Under the figure and its worked example, one DialKit-style stepper: "Sites [−] 5 [+]". The total beside it rolls with NumberFlow: "EGP [5x] a month, before VAT". **There is no people control.** Beside the stepper, a static line: "Everyone on those sites is included." That absence is the demonstration: per-user rivals make you count people; here you only count sites. Range 1 to 20; above 20, the total is replaced by "Let's talk about how you split your sites." (pre-demo quote, `CONFIRM` P1).

**Why.** COPY 9 already has a worked example for 5 sites; the stepper makes it the reader's own number, the "reader holds the control" rule at the smallest possible cost. Two steppers (6.7 option C) was the limit; one is better.

**Rules.** Not a calculator (NN/g E1): one input, one output. No rival prices printed. No "save" language. The stepper is a real `<input type="number">` with buttons, 44 px targets, `touch-action: manipulation`. The server HTML shows the 5-site example as text.

### 4.3 The first month as a course of days (rank 3)

6.7 option C, trimmed: a single course of the first month's working days with four named stops, **Call** · **Set up** · **First report** · **Decide**. Tap a stop and the course lays up to that day; a caption docks under it ("Day 1. A founder sets up your first site with your engineers, on their own phones."). At "Decide", the last block is laid (cream, not Sky, on the ink ground). It ties "how it starts" to the wall motif. But it pushes the number down and makes the rest section a demo. `/pricing`, once each step's fact is true.

### 4.4 The founders' faces at step 1 (rank 4)

STRATEGY 6.7 puts small founder faces beside step 1 ("We talk for 30 minutes ... A founder replies the same working day."). Make it exact: two 32 px round photos, overlapping 8 px, the same photos as the founders' cards, at step 1 only. A human trace in the most transactional section. Low cost; only if the founders' cards and the close don't already use faces three times (6.8 asks for faces once or twice, not three times).

### 4.5 The quote on paper (rank 5; the receipt)

Omar likes the PDF receipt. A cream receipt on the ink ground: "Klarable Field · 5 sites · EGP [5x] a month · before 14% VAT · People: everyone · Setup fee: none", torn edge omitted (canon 6), stamped "Sample". It's the most memorable option and uses a liked object, but 6.7 cut it for good reasons: a mono header row is an eyebrow, ruled rows are separators, a price dressed as a document edges toward a fake quotation. If Omar wants it, use the PDF component's own type and spacing (not a till receipt), no stamp, and label it "Worked example".

---

## 5. Records and founders: your reports stay with your company

H2 (COPY 10): "Your daily site reports stay with your company." Then H3 "Who makes Klarable." No crew, no badges ("secure", "bank-grade"), no drawings of founders.

### Ranked

| Rank | Idea | C | D | F | Gate |
| --- | --- | --- | --- | --- | --- |
| 1 | The ledger with the export card (a real download) | 5 | 3 | 4 | Export real (T6, T11) |
| 2 | Founders on site, at the same light, signed | 5 | 4 | 3 | Photo day (O19); real signatures |
| 3 | The scaffold comes down | 4 | 5 | 2 | All seven claims true; `/security` |
| 4 | The delivery note (take it with you) | 4 | 4 | 3 | Export real |
| 5 | The key board (who sees what) | 4 | 4 | 3 | Roles exist |
| 6 | What we shipped, dated | 3 | 3 | 4 | Discipline |

### 5.1 The ledger with the export card (rank 1)

6.8 B+. Five `<dl>` rows ("Not on anyone's phone", "Only your people", "Where they are kept", "Take them all, any time", "If you leave, or we close"), ink label, grey sentence, space not rules. Beside it on desktop, under it on phones, the **export card** in the PDF's own paper style: "Tower B, sample site. Full export." · "[n] daily reports, PDF" · "[n] site photos" · "1 spreadsheet, every report" · "Download the sample export (ZIP, [size] MB)". The download is the interaction; the ZIP comes from the same export code as the product.

**Detail.** The card's link shows the real file size, read at build. On press, the card doesn't animate; the browser's own download is the feedback. The card's corner radius is the paper radius (2 px), not the UI radius (12 px), because it is paper.

### 5.2 Founders on site, at the same light, signed (rank 2)

**What you see.** Two cards side by side even at 360 px: a real photograph, full name, role, one true experience line (O26). The photographs are taken on one afternoon, on a real (private, permitted) site or in the Cairo office, both founders in the same light and lens, waist up, not posing, looking at work or slightly off-camera. Graded with the brand's photo grade so they sit with the site photos. Under each name, the real signature at signature size (28 to 36 px tall), the same scans used at the close.

**What it teaches.** "Two real, experienced people stand behind this", which NN/g and Stanford rank above any claim. Same shoot as the close, cropped differently, so faces are recognised at the close, not new.

**Rules.** No drawing, no generated face, no crew as founders (taste drop list). Fallback is a type card. LinkedIn on `/about` with `rel="me"`.

### 5.3 The scaffold comes down (rank 3)

6.8 option A: Klarable is the scaffold, your records are the wall. Seven named steps (Written, Kept, Apart, Keys, Where, Take it, If we stop), front-on line drawing, the wall stays standing when the scaffold comes down. The most memorable and the most "ours" (canon 3), and a good fit for "real model, named states". But seven claims dramatised are a legal surface, and it adds a pinned stage near the end of the page. **`/security`** hero, once every claim is true; home only if the five-second test shows the scaffold doesn't read as "unfinished building".

### 5.4 The delivery note (rank 4)

6.8 option C as its own stage: a delivery note titled "What you'd take with you", a manifest, and "Download the sample export". While it downloads, rows tick. Earns credibility by doing (c3). Folded into 5.1 as the card; the ticking rows are cut (motion with no meaning).

### 5.5 The key board (rank 5)

A drawn key board from a site office: hooks labelled Owner, PM, Site engineer, Consultant; keys hang on three; the fourth hook is empty until "Add consultant" is pressed. Teaches "only people you add can open them" with a physical object. Only once roles exist; keys can read as "locked out". `/security`.

### 5.6 What we shipped, dated (rank 6)

A short dated list on `/about` (Dia's release-note habit, BRIEF 9 #18): "3 Dec · Reports keep the time they were sent." Answers "will they vanish?" with evidence of work. Not home; one link from the founders' lead if it exists.

---

## 6. Close and footer

Close H2 (COPY 12): "See it on your own sites." The signed note, both signatures, names and roles, the button with WhatsApp beside it, text links. Footer: company line, four link columns, legal plate, sample note, bottom line, "Built one day at a time." Rules: no price, steps or risk line at the close (each lives once); no crew on founders (6.10 proposes no crew at the close; T10 is Omar's).

**What Granola actually does** (checked live, 4 Dec, 1440 px): the close is a full-bleed collage of real print art (halftone, hand lettering, ruler-like tick marks) with the product window as a card on top, holding the H2 ("Unlimited meeting notes for free"), one line and two buttons. Then a plain link footer and a giant wordmark sign-off. Playwright found **no `<video>` element** on the page (as BRIEF 10 also noted); the movement Omar remembers may be Clay's footer or Granola's in-app loops. The idea for us is the composition (art plate, product card on top, big wordmark) plus a short real film where it earns it.

### Ranked

| Rank | Idea | C | D | F | Gate |
| --- | --- | --- | --- | --- | --- |
| 1 | The art band with the evening PDF on top (Granola, made ours) | 5 | 5 | 4 | Art choice (D8); signatures |
| 2 | The time-lapse wall (the footer video) | 4 | 5 | 3 | Real footage: own shoot or a licensed time-lapse |
| 3 | The wordmark on the course, string line running on | 4 | 4 | 5 | None |
| 4 | The last page (6.10 option A, tightened) | 5 | 3 | 5 | Signatures; photos |
| 5 | The site at dusk, 5 seconds, then still | 4 | 5 | 2 | Cairo shoot |
| 6 | The legal plate with the company stamp | 4 | 4 | 4 | Real company stamp; legal check |
| 7 | The last block, lowered once | 3 | 4 | 5 | Omar wants life in the footer |
| 8 | Your site, laid last | 4 | 4 | 2 | `/demo`; set-up story true |

### 6.1 The art band with the evening PDF on top (rank 1)

**What you see.** Full bleed, about 80 vh on desktop: one real, public-domain record-keeping image as the plate, in one ink duotone with the brand's print grain baked in, cropped tight so it reads as texture first and subject second. Candidates, in order: Lachaise's 1846 account book of hours spent (Met 432618, CC0; handwriting in rows, columns of hours, closest to a daily report); the Meketre granary model with scribes counting (Met, CC0; Egypt, work being recorded; owner check first); Breitner's *Building Site in Amsterdam*, c. 1900 (Rijksmuseum SK-A-2977, public domain; the "one painting" BRIEF 10 allows, never in the hero). Across the plate's left edge, the storey rod's pencil marks run vertically, like Granola's ruler ticks, in cream.

On top, as Granola's product window is: **the evening PDF** (the hero's object, same component, at about 560 px wide), but its page holds the close: the H2 "See it on your own sites." set where the report title would be, the signed note in print, both real signatures where the report's "Sent by" would be, the names and roles under them, then the button and WhatsApp beside it. The text links sit under the PDF on the plate's ground.

**What it teaches.** The page ends on the object it began with (end where you began), and the founders sign it the way an engineer signs a report. Real art, used to say "records have always been kept", not as mood. It's the Granola close composition, with our object and our art.

**Detail notes.**
- The PDF's shadow and grain match the hero PDF, so it is recognised as the same paper.
- The signatures are vector traces of real ink, 30 px tall, never animated (6.10).
- The duotone is ink `#1D2B45` to white, never Sky, so the one Sky unit in view stays the wall's last block below the band (if the wall shows) or none.
- The image reveal (STRATEGY's one image reveal) is used here: `clip-path: inset()` from bottom to top, like a course rising, 600 ms, once, at 30% in view; reduced motion shows it in place.
- Phones: the plate crops to a 4:5 detail; the PDF card runs full width minus 16 px gutters and overlaps the plate's bottom third, so the button is never lower than one screen into the band.

**Risks.** Omar's taste ruling 2.7 (no mood paintings) and BRIEF's "art never carries words": the account book carries handwriting, which is texture here, not copy; its title is in a caption and `/credits`. The PDF as a letter could read as a fake document: it carries no report fields, only the close's words, and it is clearly the page's own voice. Gate: Omar picks the plate (D8). Fallback: the coded wall complete as the plate (6.4).

### 6.2 The time-lapse wall (rank 2; the footer video)

**What you see.** Between the close and the footer links, a full-width band about 40 vh tall: a **real time-lapse of a blockwork wall going up** on a Cairo site, locked-off camera, front-on, so it reads exactly like the coded wall, graded in the brand grade. It plays **once** when 50% in view, for **5 seconds**, and stops on its last frame: the finished wall in late light. The poster is that last frame, so no-JS, reduced motion and slow connections see the finished wall. A small pause/play text button sits bottom right (SC 2.2.2). The footer's wordmark stands on the band's bottom edge (6.3).

**What it teaches.** "Built one day at a time." with real footage: the coded wall the page used as a symbol turns out to be a real thing real people build. It is the payoff of the brand device, and the human, real art layer Omar asks for, at the place he remembers a video.

**Footage.** Best: the Cairo shoot adds one locked-off time-lapse (one frame every 30 to 60 seconds over one working day of a mason team, from behind, helmets on, no faces), private site with permission. Interim: search Wikimedia Commons for a CC0 or CC BY construction time-lapse of masonry; if none is front-on and clean, wait for the shoot rather than use a poor one (one bad photo drags the section down, taste 4.9). Never stock, never AI.

**Rules and budget.** Not a loop (BRIEF 10 bans video loops; this plays once and rests). Muted, `playsinline`, no controls chrome, `preload="none"` until one viewport away. AV1 + H.264 fallback, 1600 px wide, under 1.2 MB for 5 s. CLS 0 with a fixed aspect box. The video never plays behind text.

**Risks.** Cost and dependency on the shoot. A real wall may show workmanship an engineer criticises (canon 6): the crew picks a good mason team on a good day and an engineer reviews the cut.

### 6.3 The wordmark on the course, string line running on (rank 3)

**What you see.** The footer ends Granola's way: the R15 Section wordmark at full container width, ink, standing on **one course** of the wall's blocks as its baseline. The string line starts at the last block of the course and runs on past it to the right edge, with its sag, held by nothing on screen: the wall is still going. No copy explains it (STRATEGY footer). On phones the wordmark fits the width and the course is 6 blocks.

**Detail.** The course's top bed aligns optically with the wordmark's baseline, not the SVG box (overshoot on the "a" and "b" bowls). The string line is the same path definition used in the hero and record. The course blocks are plain grey: the Sky unit is not used here unless the close shows no wall above.

**Cost.** Half a day. Zero JS. It is the cheapest piece of the whole page that makes it feel finished.

### 6.4 The last page (rank 4; 6.10 option A)

The fallback and the base layer: centred H2, the signed note, two founders (round photos, signatures, names), the button alone, two text links, then the complete wall full bleed (4 courses on desktop, 3 on phones, last block Sky) sitting on the footer's top edge so band and footer read as one family. One day of build. Plain, but correct; 6.1 is this, with Granola's art plate and the PDF as the frame.

### 6.5 The site at dusk, 5 seconds, then still (rank 5)

6.10 option C's photograph made into a short film: an engineer's hands and phone on a site at dusk, the report sent, the screen dims; 5 seconds, plays once, rests on its last frame. Warmest of all. Needs the Cairo shoot, and with the faces and the PDF it is a third image in the band; 6.10 moved the dusk frame to section 3 or 8 for that reason. Better as the section 4 ending (the day becomes a report) than at the close.

### 6.6 The legal plate with the company stamp (rank 6; stamps)

**What you see.** 6-footer option B's plate (Company, Commercial register, Tax card, Address as a two-column `<dl>`, tabular Sans, `translate="no"`), plus the company's **own** round rubber-stamp impression, in ink at 70% with the natural unevenness of a real stamp, scanned from the stamp Klarable uses on its invoices, overlapping the plate's corner by a third. Egyptian companies sign papers with their company stamp; procurement recognises it at once.

**Rules.** Our own company stamp only, scanned from the real one, never drawn; never a government seal or anything that imitates one (BRIEF 10 "never"). Only once the company has its stamp and a lawyer confirms there is no issue with showing it. `alt=""` with the facts in text beside it. If any doubt, the plate ships without it (it works alone).

### 6.7 The last block, lowered once (rank 7)

BRIEF 10's "if Omar wants life": when the footer enters view, the last block of the footer course is lowered into place (420 ms, settle ease) and stops. One moving thing, once. Conflicts with 6.2 (two motions in one band); pick one. With 6.2 the film already lays the wall.

### 6.8 Your site, laid last (rank 8)

6.10 option B: "Name your site", three states, your site's first evening docks as a PDF. Dropped from the close by 6.10 (delays the click, reads as a form). `/demo` backlog.

---

## 7. The thread across these sections: the string line

One small device, drawn once, used five times. A 1 px ink line at 70% opacity with a sag of 0.6% of its span, held by a line block at one end:

| Where | What the line does |
| --- | --- |
| Hero | Runs from the short wall strip under the PDF out of frame (the hero's wall is short; the line says the work continues) |
| Owner (2.1) | None. The course under the panel is too short for a line; restraint |
| Record (3.1) | Runs from the Sky block to the line block along the top course: "the rest of the month goes here". With 3.3, it is the one thing that draws |
| Close (6.1) | The storey rod's tick marks cross the art plate; the line itself is absent (the plate is busy enough) |
| Footer (6.3) | Runs on past the last block of the wordmark's course, to the edge of the page |

It never animates except in 3.3. It carries no words. A visitor never needs to notice it; an engineer who does will smile (canon 1), and it is the detail that tells Omar the page was made as one object (devouringdetails level: one idea, carried exactly, everywhere).

---

## 8. DialKit-style controls, where they belong

Omar wants DialKit-like controls. Visitor-facing ones on this half of the page are kept few and each has one job:

| Control | Where | Type |
| --- | --- | --- |
| Remind | Owner (2.1) | Button, 44 px target, press 0.97 |
| Without / With Klarable | Owner, `/field` (2.2) | Segmented, sliding indicator, 200 ms |
| Storey rod months | Record (3.1) | Buttons on the rod, `<select>` on phones |
| The consultant's question | Record (3.2) | One "Try" chip |
| Sites stepper | Pricing (4.2) | Stepper with NumberFlow total |
| Pause | Footer film (6.2) | Text button |

**Tuning panel for Omar (dev only, not shipped).** Each showpiece exposes its taste values in a DialKit-style panel behind `?tune` on preview deploys: the wall's course height, bed shadow, string sag and texture strength; the hop height and crouch on Remind; the time-jump hold; the laying stagger (T6); the art band's duotone and grain. Omar tunes on his phone, copies the values, and they go into the tokens. This answers "DialKit-like controls" for taste calls without putting sliders in front of buyers (sliders lose people, c5).

---

## 9. What this asks of Omar (in his ten taste calls, plus two new ones)

1. **Owner's evening:** the panel with today's course (2.1), or the panel plus the one-line "five calls" map (2.2)? Two phone mocks.
2. **Map of Egypt:** on home (2.3, with the "sites, never people" rules) or `/field` and the Gulf page?
3. **Record motion:** T6 laying stagger, or the string line drawing course by course (3.3)? One, not both.
4. **Close art plate (D8):** the 1846 account book, the Meketre scribes, Breitner's building site, or the coded wall?
5. **Footer film:** a 5-second real time-lapse, played once (6.2), or the still wall with the last block lowered once (6.7)?
6. **Company stamp on the legal plate (6.6):** yes once a real stamp exists?

## 10. Gates, in one list

- Remind real: 2.1 ships; else the panel folds into section 4.
- Find-any-day real: 3.1's interactive layer and 3.2; else 3.1 static.
- "Kept by site and date" confirmed: section 6 ships; else the wall moves to the close.
- Versions real: 3.7.
- Price and P1 rule: section 7 at all; 4.1 needs the paused-site rule; 4.2 needs VAT confirmed.
- Export real: 5.1's card and download.
- Photo day: 5.2 and the close's faces.
- Cairo shoot (or licensed footage): 6.2, 6.5.
- Omar: D8 (art), T6 (motion), T10 (crew at the close), the two new calls above.

## Sources

- Klarable files read (paths at the top of this file). Section deep dives 6.5 to 6.10 and the footer are the base; each idea here cites the option it extends.
- granola.ai, home page, close band and footer, captured with Playwright at 1440 × 900 on 4 Dec 2026 (no `<video>` element found; close is an art collage with the product card on top; footer ends in a full-width wordmark).
- Public-domain and CC0 art as listed in `BRIEF.md` 10 (Met 432618; Met Meketre granary model; Rijksmuseum SK-A-2977; Library of Congress 90715771). Not re-fetched in this pass; check holders and download dates before use and list them on `/credits`.
- NOAA solar position equations (for 2.6's sunset tick), standard; Cairo sunset on 3 Dec is about 16:59 local time, to be computed at build, not hard-coded.
- Natural Earth (public domain) for any map outline.
