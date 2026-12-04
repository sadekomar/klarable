# Signature ideas: hero, showpiece 1 and showpiece 2

Written 4 Dec 2026 on branch `design/v3`, design phase. Reader: Omar first, then the agents who build in Paper and code.

Read for this: `STRATEGY.md` 0, 5, 6, 12.4, 13; `COPY.md` 1.4, 5, 6, 8; `BRIEF.md` 6, 9, 10; `synthesis/taste.md`; `sections/6.1.md`, `6.3.md`, `6.4.md`; `research/taste/t2-alunaut-ideas.md` and `t3-brand-concept.md`; `brand/FINAL.md`, `platform.md`, `canon.md`, `system/mascot-role.md`, `handoff/motion/README.md` (tokens); the live code in `apps/website` (Next 16.4, React 19, Tailwind 4, no motion library, crew engine in `crew3/`).

Rules every idea below keeps: no invented proof; every name, time and count from `lib/sample-day.ts` (STRATEGY 5.1; the date is always "[weekday date]", the last completed working day); only features true in STRATEGY 5.2, with each `CONFIRM` named; English, sentence case, headlines end with a full stop, no em dashes, no eyebrows or chips above headings; no Alunaut or Argonaut material (ideas borrow the recipe in t2 section 3, never drawings or code).

---

## 0. The point first

1. **One thread runs through all three: a report is a block.** The brand's original concept (t3) is "every working day is a block laid on yesterday's, and today is the one Sky block". The live site lost it, which is why the mascots felt empty. These three showpieces carry it back at three scales: the hero lays **today's** block, showpiece 1 turns **your sent report** into that block, showpiece 2 turns **a day of hours** into one block that joins the month. Section 8 (the record) then shows the months. The crew block is the one that laid it, so it has a job, not just a face.
2. **Hero, recommended:** ship **"The awake block lays today" on "The 17:42 light"** (the still PDF on a real Cairo wall, today's Sky block lowered once, one 28 px block awake, a low evening shadow). Then prototype **"Phone to paper"** as the hero's one interactive layer: a two-part DialKit control that morphs the PDF's five data lines into the engineer's phone fields and back. First paint never changes.
3. **Showpiece 1, recommended:** **"Lift and lay"** (the C-lean demo, made precise: tap a part, it lifts out of the page; change it on the phone; "Add to report" lowers it back) ending in **"Sent becomes today's block"** (a ghost of the sheet shrinks into a Sky block on a short wall strip, then the crew's one Sent celebration). On phones, the field list and the PDF become one object: **"Taken apart"**, an exploded report whose layers are the `<dl>`.
4. **Showpiece 2, recommended:** **"The day, laid down"** on desktop (a sticky day ruler with a small phone, scroll selects seven states) and **"The day line"** on phones (the same ruler, turned vertical, running down the gutter with no sticky stage), ending in **"Hours to a block, block to the month"**: the 07:10 to 17:42 line contracts into one Sky block that is lowered into this month's row. **"Sun over Tower B"** is the high-delight alternative; prototype it against the ruler in Paper and pick by the five-second test, or ship it on `/field`.
5. **Ideas invented: 9 for the hero, 10 for showpiece 1, 10 for showpiece 2.** Each has what it is, what it says, the interaction (timings, easing, states, reduced motion), the phone version and the cost. Rankings and the overlap rules are in sections 4, 5 and 6.

---

## 1. Shared ground (read once, applies to every idea)

### 1.1 Motion tokens (from `brand/handoff/motion/README.md`)

| Token | Value | Use here |
| --- | --- | --- |
| `ease-set` | cubic-bezier(0.22, 1, 0.36, 1) | Anything arriving: phone swaps, captions |
| `ease-lay` | cubic-bezier(0.5, 0, 0.1, 1) | Weight lowered into place: blocks, report parts |
| `ease-move` | cubic-bezier(0.65, 0, 0.25, 1) | On-screen repositioning: tab indicator, FLIP travel, sheets |
| `ease-draw` | cubic-bezier(0.45, 0, 0.2, 1) | Lines, leaders, the ruler |
| `ease-lift` | cubic-bezier(0.4, 0, 1, 1) | Leaving |
| Durations | press 90, quick 160, base 240, cure 360, lay 420, settle 520, move 560 ms | |
| Distances | lay 8 px, lift 6 px, swap 8 px; press scale 0.97 | |

Brand motion rules that bind every idea: lowered, not thrown; nothing overshoots (no curve past 1); today's unit may travel at a 7 degree tilt and is level before it touches; yesterday's block "cures" from Sky to stone (360 ms) when today lands, the only colour change in the system; the crew is the only thing with life; reduced motion jumps to the end state; nothing loops; numbers and data never tick or count up on their own (a value the visitor changes simply swaps).

### 1.2 The 60 fps recipe on a mid-range Android

Every idea below was designed to this list. Builders check against it before the first scoring round.

1. **Animate `transform` and `opacity` only.** Shadows change by fading a pre-drawn pseudo-element, never by animating `box-shadow`. No `filter: blur()` on anything larger than an icon. No animated `clip-path` on large areas (it repaints on most Android browsers); use a transform on a masking wrapper instead.
2. **Lines are boxes.** A straight ruler or leader is a 1 to 2 px `div` scaled with `scaleX` or `scaleY` (composited). SVG `stroke-dashoffset` only for short curved paths (a hand-drawn diagram under 2,000 path points, drawn once).
3. **Layout changes go through the View Transitions API** (`document.startViewTransition`, same document; Chrome 111+, Safari 18+). The browser snapshots old and new states and animates the snapshots on the compositor, so a morph that changes layout (a PDF reflowing into a phone form) costs no layout per frame. Where unsupported: an instant swap, which is also the reduced-motion path.
4. **FLIP for a handful of moving items** (at most about 8): measure rects once on hydration and on `resize` (debounced), animate a ghost absolutely positioned in a stage-level overlay, never reparent mid-animation.
5. **Scroll-selected states:** CSS `animation-timeline: view()` inside `@supports` and `prefers-reduced-motion: no-preference` (Baseline since October 2026, per MDN via 6.4 E12). Elsewhere, one `IntersectionObserver` with a middle-band `rootMargin` toggles one `data-state` attribute. Below 600 px of visible height, without either, or with reduced motion: stills.
6. **Islands:** hydrate one viewport early (`rootMargin: "100% 0px"`), or on first pointer for the hero; each under 30 KB compressed JS and about 100 DOM nodes (STRATEGY 5.3 rule 13). All boxes sized in CSS before load (CLS 0). `contain: layout paint` on each stage.
7. **Touch:** `touch-action: pan-y` on stages; any drag waits for 6 px of mostly sideways travel and gives way on `pointercancel`; every drag has a tap alternative (WCAG 2.5.7).
8. **Measure:** INP under 200 ms and no long frames during the motion at 4x CPU throttle (Playwright with a performance trace; count frames over 16.7 ms during each transition).

### 1.3 Shared components (build once, used across the three)

| Component | Used by |
| --- | --- |
| `ReportSheet` (server HTML from `sample-day.ts`; parts addressable by id: header, manpower, equipment, work, delays, photos, tomorrow, sentBy; states: full, partial at time t, part lifted) | Hero, SP1, SP2, `/sample`, `/sample.pdf`, OG card |
| `Phone` (form screens per part, Sent screen; cropped and full heights) | Hero (Phone to paper), SP1, SP2 |
| `WallStrip` (one and a half courses, running bond, today's Sky block last, yesterday cures; from the existing `brand/Wall.tsx` and `wall.js`) | Hero, SP1 end, SP2 end, section 8, close |
| `AwakeBlock` (the canonical block, option 14 see-through eyes, flat, ported from the `crew3` engine; one instance live at a time) | Hero, SP1 Sent |
| `DayRuler` (07:00 to 18:00; horizontal or vertical; ticks are buttons; coral span for a delay) | SP2, and the delay control in SP1 |
| `DialSegmented`, `DialStepper` (DialKit feel: sliding indicator on `ease-move`, press 0.97, 44 px targets) | Hero, SP1 |

### 1.4 Scoring

C = clarity (does a stranger understand the product faster?), D = delight (would Omar say "out of this world"?), F = feasibility (60 fps on a mid phone, build cost, truth risk), T = taste fit (Omar's checklist, canon, brand rules). 1 to 5 each, one rater (me), a ranking aid, not a measurement.

---

## 2. Hero ideas

**Fixed for every hero idea.** H1 "Your site engineers send the daily report. You read it by evening." (COPY 1.4), the sub, the button, the second action, the status line, and the evening PDF of Tower B standing on a short wall strip as the picture. First paint is the end state; the H1 is the LCP at full opacity; the only automatic motion is done by 600 ms; any idle life stops within 5 s. Whatever an idea adds, the server-rendered still teaches the claim alone (STRATEGY 5.3 rule 2). The phone budget from 6.1 holds: site, date, people and sender lines above 667 px at 360 px wide.

### H1. The awake block lays today

**What it is.** The PDF stands on a running-bond strip, one and a half courses, with the top course one block short. At load, today's Sky block is lowered into that gap: it travels down 24 px at a 7 degree tilt, levels in the last 30%, and touches. As it touches, yesterday's block (until now Sky) cures to stone. At the strip's far end sits one block that is awake: the canonical block, 28 px tall, see-through arch eyes with plain ink pupils. Its eyes follow today's block down, then rest on the H1. That is the whole hero motion. This is the brand's own concept made small: the days build a wall; today is the one Sky block; the one awake block is the colleague who laid it.

**What it says.** In 50 ms: calm, crafted, building trade. In 10 s, with the PDF: "a report a day, today's is in". It gives the crew a meaning instead of a costume, which is what Omar found missing.

**Interaction.**
- Block: `translateY(-24px) rotate(7deg)` to `0 0`, 420 ms `ease-lay`, starting on first paint as a CSS animation (no JS needed), settled by 600 ms. Cure: yesterday's fill crossfades Sky to stone, 360 ms, starting at 380 ms.
- Eyes: pupils lead (eyes lead the body, crew engine rule), tracking the block's centre over 420 ms, then a 240 ms move to look at the H1. One blink at about 3 s, then still. Pointer within about 200 px on fine pointers: pupils follow (max 2 px travel), return after 1.2 s of no movement. Never follows on touch.
- States: arriving, landed, resting. No loop.
- Reduced motion: the block is in place, yesterday stone, eyes on the H1, no blink.
- `aria-hidden` on the strip and block.

**Phone.** The strip sits under the PDF's top block, so it is below the fold at 360 x 667 (measured PDF top 518 px); the block lands when the visitor first scrolls into it (an `IntersectionObserver` at 30% visible starts the same CSS animation once). The awake block is 24 px.

**Cost.** Low: 1.5 days (wall exists; port the block from `crew3` to flat 2D with the option 14 holes). JS: about 2 KB for the eyes; the lay is CSS.

**Risks.** A block that wakes can still read as "mascot hero" if it grows. Cap: 28 px desktop, 24 px phone, never larger than the PDF's sender line height times two (mascot-role: "≤ 28 px").

C3 D4 F5 T5 = 17.

### H2. The 17:42 light

**What it is.** A craft layer, not a demo. The wall behind the PDF is a real photograph (a Cairo blockwork wall, the hero's one piece of real art, 6.1 option A), shot at about 17:00 so the light rakes low from the west. The PDF's paper shadow is drawn to match that sun: long, soft, falling to the right and down, the shadow of a sheet in evening light. The sheet has a printed-paper edge (2 px radius, a hairline of paper grain on its border). Nothing moves. The picture tells the hour before any word does: this is the evening, the report is here.

**What it says.** "Evening" and "real place" at a glance. It is the Granola move (product UI on real art) done with our own trade's material.

**Interaction.** None. The shadow is a pre-rendered blurred pseudo-element (no live blur), so it costs one composited layer. Reduced motion: identical.

**Phone.** Tighter crop of the same photo, AVIF under 60 KB, `fetchpriority="low"`, CSS background so it can never become the LCP.

**Cost.** Low in code (half a day), but needs the photo: one hour at a Cairo wall at 17:00 (no permissions needed for a wall texture; no people, no logos). Interim: a licensed wall texture with matching light.

**Risks.** A shadow at the wrong angle is a broken frame (taste: "every drawing accurate"). Check the shadow against the photo's own shadows in the first scoring round.

C3 D3 F5 T5 = 16.

### H3. Phone to paper

**What it is.** The hero line in two states the visitor holds. Under the PDF's top block sits a DialKit segmented control with two parts: **On his phone** and **Your evening PDF** (default, selected). Tap "On his phone" and the hero's one object changes: the sheet's chrome (letterhead, borders, footer) fades back, a phone frame rises from the wall strip, and the five data lines the sub names (manpower, equipment, work done, delays, photos) travel from their places on the PDF into the matching form fields on the phone, re-setting from report type into form type as they go. Tap "Your evening PDF" and they travel back. Same numbers both ways, from `sample-day.ts`. The control is the sub-line made touchable: who writes it, who reads it.

**What it says.** The whole product in one gesture: what the engineer fills in on site is exactly what the owner reads at night. It proves "real" in a way a still cannot, and gives the first screen one thing to touch (red team: "hands-on proof too late").

**Interaction.**
- Implemented as one View Transition: each of the five lines carries a `view-transition-name`; the browser morphs them between the two layouts. Travel 420 ms `ease-move`; sheet chrome out 160 ms `ease-lift`; phone frame in, `translateY(12px)` to 0 and opacity, 240 ms `ease-set`, starting at 120 ms. Settled by 560 ms. Reverse is the same, mirrored.
- Indicator slides 240 ms `ease-move`; press 0.97 on each segment.
- No autoplay, no hint animation. A first-click test decides whether the control is found (6.1 section 12).
- Keyboard: the control is a radio group with arrow keys; a polite live region reads "On site: Eng. Hany fills in the day on his phone." or "Every evening: one PDF per site."
- Unsupported View Transitions or reduced motion: instant swap.
- Truth gate: photos show as a count, never with times (photo times `CONFIRM`).

**Phone.** The control sits under the PDF's top block (after the sender line, about 650 px at 360 x 667), so it never pushes the key lines down. The phone state uses a cropped phone (form only, no fake bezel) at the PDF's width. Desktop: the control sits above the stage, aligned to the PDF's left edge.

**Cost.** Medium: Paper prototype 2 days, build 3 to 4 days (shared `Phone` and `ReportSheet`), three scoring rounds. JS about 6 KB (the View Transitions API does the animation).

**Risks.** Overlaps showpiece 1. Rule: the hero never lets you change a value; SP1 is the only place a field changes under a finger. Overloads the first screen if the control is styled loudly: one row, 44 px, quiet.

C5 D4 F4 T4 = 17.

### H4. The evening pile

**What it is.** The sub says "one PDF per site", but the picture shows one. Here, Tower B's PDF stands in front, and behind it the edges of three more sheets peek out, offset 6 px each up and to the right, each with a short tab on its top edge: Villa 12, Warehouse 3, Office block (the sample owner's sites that sent, with their send times in Plex Mono: 16:58, 17:15, 17:30). Tap a tab and that sheet slides out over the others to the front, the way you riffle a pile of papers on a desk; Tower B goes back into the pile.

**What it says.** "Every site, every evening, one sheet each", which is the owner's real job (several sites) and the plural in the hero line, shown, not said.

**Interaction.** Front sheet out: `translate(-4px, 8px)` and to the back of the stack (z-order swap at the midpoint), chosen sheet `translate` to front, 420 ms `ease-move`. Tabs are buttons with the site name, 44 px tall hit area. Reduced motion: instant swap. Only fully sent sites appear; the Maadi site that did not send is left out of the hero (that moment belongs to section 7, "Before anyone asks.").

**Phone.** No room for tabs above the fold. One quiet line under the PDF top block: "3 more sites tonight" as a button; each tap brings the next sheet to the front (280 ms), the fourth tap returns to Tower B.

**Cost.** Medium: 3 days. Each sheet is a `ReportSheet` with the owner-view data (people, send time); only the top block is fully set, the rest is a reduced render. JS about 3 KB.

**Risks.** Pre-empts section 7. Three extra sheets add visual weight to the 50 ms read; test the still with and without the pile.

C4 D4 F4 T4 = 16.

### H5. Margin notes

**What it is.** Four engineer's redline notes in the PDF's margin, in Plex Mono 13 px with 1 px leaders, like a checked drawing: "Written on site", "26 by trade", "Crane stopped 11:00 to 14:00", "Sent by Eng. Hany, 17:42". Hover a note (fine pointer) or tap it: its PDF line gets the hover tint and the leader thickens from 1 to 1.5 px.

**What it says.** "These are real fields", in the buyer's own visual language (drawings with leaders).

**Interaction.** Leaders are static at first paint (no draw-on). Tint 160 ms `ease-set`. Reduced motion: same. All four notes are text in the fenced figure, repeated in the figure's accessible name.

**Phone.** Notes become numbered marks on the PDF and a four-line key under it; only marks 1 to 3 are above the fold.

**Cost.** Low: 1 day.

**Risks.** It is showpiece 1's still (6.3 option A). Doing it in the hero means doing it twice. Also clutters the 50 ms read. Use in one place only.

C4 D2 F5 T3 = 14.

### H6. Printed from the phone

**What it is.** The receipt Omar liked on the live site, made the hero's metaphor. A small phone sits at the PDF's top left corner, overlapping it like a sticker, showing "Report sent. 17:42". The PDF hangs down from the phone's bottom edge as if it had fed out of it, its foot resting on the wall strip. Tap the phone's Send button and the paper feeds back into the phone and out again (one replay).

**What it says.** "What he sends from his phone comes out as paper at your end", in one picture.

**Interaction.** Feed: the sheet is clipped by a wrapper at the phone's edge (transform on the sheet, overflow on the wrapper, not an animated clip-path); `translateY(-100%)` to 0, 900 ms `ease-draw`, in four settled steps (brand rule "steps, not crawls"). Reduced motion: no replay.

**Phone.** Fits the vertical screen naturally, but the phone eats about 90 px above the PDF's top block, which pushes the sender line past 667 px (estimate from 6.1's measurements). Would need the phone at 56 px.

**Cost.** Medium: 2 to 3 days.

**Risks.** The metaphor is wrong: Field emails a PDF, nothing prints. An owner could ask "does it need a printer?" Fails the "accuracy is delight" rule.

C3 D4 F3 T2 = 12.

### H7. The hero day dial

**What it is.** A mini "drag the day" in the hero: a DialKit slider under the PDF from 07:10 to 17:42, resting at 17:42. Slide it back and the PDF empties line by line to what was known at that hour (10:20: manpower and equipment; 11:00: the crane stop opens; 13:30: the failed test), the sender line disappears before 17:42, and today's Sky block lifts off the wall.

**What it says.** "The report is written as the day goes, and sent by evening."

**Interaction.** Pure view of minutes, no tweening on user input; PDF lines appear and disappear with a 160 ms opacity swap; the block lifts 160 ms `ease-lift` before 17:42 and lays 420 ms `ease-lay` after. Ticks are tap targets (no drag needed). Reduced motion: values swap, no block motion.

**Phone.** Slider under the PDF top block, full width, 44 px thumb.

**Cost.** Medium: 3 days, plus a partial-state renderer for the PDF (shared with SP2).

**Risks.** It is showpiece 2 compressed into the hero, so SP2 would repeat it. A slider in the first screen is a lot to ask of a cold visitor (NYT sliders lose people, c5 via g6). Only if SP2 is cut.

C4 D4 F4 T3 = 15.

### H8. Yesterday is a block

**What it is.** The wall strip under the PDF is the index of days. Each block in the visible courses is a past working day of Tower B; hover or tap one and the PDF behind shows that day's report, with the block tinted. Today's Sky block selects today's (the default).

**What it says.** "One block per day, and you can open any of them": the record, in the first screen.

**Interaction.** Sheet swap is a 240 ms crossfade with a 4 px lift; the selected block gets a 1 px ink outline. Reduced motion: instant.

**Phone.** Blocks are 24 px tall, too small for 44 px targets; one "Previous day" button instead.

**Cost.** Medium to high: needs several invented days that pass `check-sample.mjs`.

**Risks.** Needs "find any day" (`CONFIRM`); needs a set of invented past days that a site engineer reviews; fights "one object, one stage". Belongs in section 8 if find-any-day ships.

C3 D4 F3 T3 = 13.

### H9. The postmark

**What it is.** Real stamp craft. The report's sender line is set like a rubber-stamp impression: a round date stamp in ink at 85% with a slightly uneven edge, "New Cairo · [weekday date] · 17:42", pressed at a 4 degree angle over the PDF's footer, the way a consultant's office stamps a received document. On load, the stamp is pressed once.

**What it says.** "Received, dated, on the record", in the most trusted visual language of Egyptian paperwork.

**Interaction.** Press: `scale(1.06)` to 1 with opacity 0 to 0.85, 240 ms `ease-press`, then still. Reduced motion: printed.

**Phone.** The stamp sits over the footer, below the fold.

**Cost.** Low: 1 day (one SVG stamp drawn in the brand pen).

**Risks.** The real PDF has no stamp: "report seal on the PDF" is `CONFIRM` (O14). Showing one on the website's PDF would show a feature that does not exist. Ship only if the product's PDF gets the seal. Also close to "imitation of official seals", banned in BRIEF 10; it must be clearly a company mark, never a government one.

C3 D4 F4 T2 = 13.

### 2.1 Hero ranking

| Rank | Idea | C | D | F | T | Sum | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | H1 The awake block lays today | 3 | 4 | 5 | 5 | 17 | Ship at launch |
| 2 | H3 Phone to paper | 5 | 4 | 4 | 4 | 17 | Prototype as the hero's one interactive layer |
| 3 | H2 The 17:42 light | 3 | 3 | 5 | 5 | 16 | Ship at launch with H1 (craft, no motion) |
| 4 | H4 The evening pile | 4 | 4 | 4 | 4 | 16 | Prototype against H3; pick one |
| 5 | H7 The hero day dial | 4 | 4 | 4 | 3 | 15 | Only if SP2 is cut |
| 6 | H5 Margin notes | 4 | 2 | 5 | 3 | 14 | SP1's still, not the hero |
| 7 | H8 Yesterday is a block | 3 | 4 | 3 | 3 | 13 | Section 8, if find-any-day ships |
| 8 | H9 The postmark | 3 | 4 | 4 | 2 | 13 | Only if the PDF seal ships |
| 9 | H6 Printed from the phone | 3 | 4 | 3 | 2 | 12 | No: wrong metaphor |

**Recommendation.** H1 on H2 at launch: one real photograph, the PDF, the wall, one block lowered, one block awake. It is quiet, but the craft is in the paper, the light and the laying, and it answers both of Omar's hero complaints (unclear; mascot without a concept). Then H3 and H4 go into Paper side by side as the one interactive layer; H3 wins ties because it explains the two jobs, which is the whole product, while H4 explains only the plural. Never both.

---

## 3. Showpiece 1 ideas: what goes into a daily site report (try it)

**Fixed for every SP1 idea** (COPY 5, 6.3 section 6): H2 "What goes into a daily site report.", the definition lead, the product line, the `<dl>` of fields in server HTML, the instruction "Try it: change this sample report, then press Send.", tabs Manpower · Equipment · Delays · Photos, a prefilled phone, "Send as Eng. Hany" always enabled, "Sample only. Nothing leaves this page." under it, and the PDF beside the phone (below it on phones, overlapping the phone's foot by 16 px). Weather, work done and tomorrow are in the list and the PDF but not editable (weather is not in 5.2). "Signed" appears nowhere.

### S1-1. Lift and lay

**What it is.** The C-lean demo with its one motion made exact, so the visitor sees cause and effect without hunting. Pick a tab and the matching part of the PDF lifts out of the page: it rises 6 px, a soft shadow appears under it, and the space it left shows the site's light hover tint, like a slot waiting for its block. The phone opens that part, prefilled with Tower B's numbers. Change something (a "+" on masons takes 26 on site to 27). The lifted part on the PDF updates in place in wet ink: the new figure appears at 55% ink and dries to full ink over 900 ms, so the eye finds what changed. Press "Add to report" and the part is lowered back into its slot and settles level. One tap, one change, one landing.

**What it says.** "Every part of the report is one thing your engineer fills in, and it lands in its place on one clean page." The motion is the brand's own laying token, used on the product: what the engineer adds is laid like a course.

**Interaction.**
- Tab indicator: 240 ms `ease-move`; press 0.97.
- Lift: part `translateY(-6px)`, its shadow pseudo-element opacity 0 to 1, slot tint 0 to 1, all 160 ms `ease-set`. Only one part is ever lifted.
- Phone screen swap: outgoing `translateX(-8px)` and fade 160 ms `ease-lift`; incoming from `+8px`, 240 ms `ease-set`.
- Value change: the phone swaps immediately (no tween on input). On the PDF, the new text node mounts at opacity 0.55 and transitions to 1 over 900 ms `ease-draw` (opacity on a small span only).
- Lay: part `translateY(-6px)` to 0, 420 ms `ease-lay`; shadow out 160 ms; tint out 240 ms.
- Desktop travel is short because phone and PDF sit side by side and the lifted part is already on the PDF. On phones, a ghost of the phone's changed row travels down into the PDF slot (FLIP, at most about 120 px, 420 ms `ease-lay`) before the part settles, so the drop is visible inside one screen.
- States: rest, part lifted, part edited (unsaved, a small "Not added yet" in Plex Mono under the phone's button), laid. Switching tabs with an edited part lays it first (one lay, then the next lift).
- Keyboard: tabs are a tablist; "Add to report" announces "Manpower added to the report: 27 on site."
- Reduced motion: no lift or lay; the PDF value swaps and the slot tint shows the active part.
- Hash states `#try-manpower` to `#try-photos`, `history.replaceState` only.

**Phone.** Tabs (four fit one row at 343 px), cropped phone about 300 px, PDF top under it. The whole cause and effect fits one 667 px screen (to be measured in Playwright at 360 and 375).

**Cost.** About 11 days total as 6.3 sized it (Paper 3, phone screens 1, store-bound PDF 1.5, lift and lay 2, Sent 0.5, scoring 3). JS 12 to 16 KB.

**Risks.** A part that lifts can read as a toy if it overshoots: it never does (no curve past 1). Wet ink must stay ink (Sky is never text).

C5 D4 F4 T5 = 18.

### S1-2. Sent becomes today's block

**What it is.** The ending, and the concept's payoff. Under the stage runs a short wall strip (one and a half courses, the top one a block short). Press "Send as Eng. Hany": the phone shows "Report sent. 17:42". Then a ghost of the PDF (an ink outline of the sheet, the real sheet stays where it is, readable) shrinks to the size of one block and is lowered into the gap in the top course, filling Sky as it lands. Yesterday's block cures to stone. Then, and only then, the awake block at the end of the strip does the crew's one Sent celebration. Rest. The line under the stage appears: "Tonight, this PDF reaches you. One per site."

**What it says.** "Your report goes out, and every day becomes one block in your company's record." It ties the hands-on demo to the hero (today's block) and to section 8 (the wall of days) without a sentence.

**Interaction.**
- Phone: Sent screen 240 ms `ease-set`.
- Ghost: starts at the sheet's rect, a 1 px ink outline; `scale` to the block's size (uniform, then the outline's aspect eases from 1:1.414 to 1.9:1 by crossfading to a block outline at 60% of the travel, so nothing is stretched), `translate` to the slot, 600 ms `ease-lay`, 7 degree tilt levelling before touch; Sky fill fades in over the last 200 ms. Cure on yesterday: 360 ms from 450 ms.
- Crew: the shipped Sent burst from `brand/handoff/crew/motion/`, size per T5, starting at 620 ms; about 1,100 ms. Total about 1.7 s, then still.
- Live region: "Report sent at 17:42. The PDF beside it is what you get."
- "Start again" resets the strip (block lifts 160 ms `ease-lift`, yesterday back to Sky).
- Reduced motion: block in place, Sky; crew in its "done" still pose.
- Once per page view for the crew burst; a second Send lays the block again without the burst.

**Phone.** The strip sits right under the PDF's top block, so the Sent screen, the strip and the CTA row are within one screen of each other (the conversion note in 6.3 section 6).

**Cost.** 2 days on top of S1-1 (wall exists; ghost is one FLIP). JS about 2 KB.

**Risks.** 6.3 cut "a block on the wall strip at Sent" as one motion too many. The fix here is sequence: the block lands, then the crew celebrates; never both at once. If Omar still finds it busy, keep the block and drop the burst to the smallest T5 level, because the block is the concept and the burst is the feeling.

C4 D5 F4 T4 = 17.

### S1-3. Taken apart

**What it is.** The curtain wall's exploded assembly, applied to a sheet of paper, flat and 2D. The field list and the PDF stop being two objects. On desktop, a quiet text control under the PDF, "Take it apart", spreads the PDF's eight parts vertically, each moving down by its index times 16 px in one simultaneous motion (a single expansion, not a stagger), and from each part a 1 px leader draws left to its `<dt>` in the field list, which has slid into line with it. "Put it back" closes it. On phones there is no toggle at all: the reflowed PDF top is shown already taken apart, each part followed by its definition in grey, so the `<dl>` is the exploded report and the report is the list.

**What it says.** "This is exactly what is in a daily site report, and this is where each part lives on the page you get." It teaches the anatomy by taking it apart, which is the curtain wall's lesson ("we know how this is built, down to the joint").

**Interaction.**
- Desktop: one View Transition between "assembled" and "exploded" layouts (parts and `<dt>`s carry transition names): 560 ms `ease-move`. Leaders are `scaleX` boxes from 0 to 1, 420 ms `ease-draw`, starting at 200 ms.
- Hover a `<dt>` (fine pointer): its part tints (160 ms). Tap a part in the exploded state: if it is one of the four editable parts, the matching tab opens (S1-1 takes over).
- Reduced motion or no View Transitions: instant swap between layouts.
- SEO: the `<dl>` is the same server HTML in both layouts; no text is hidden in either state.

**Phone.** The exploded layout is the default and only layout: part, then its line of definition, then the next part, about 14 px between them. It makes the list readable at real type sizes, which a scaled A4 cannot be (7 px text at 343 px, 6.3).

**Cost.** Medium: Paper 2 days, build 2 to 3 days. JS about 3 KB (the browser does the morph).

**Risks.** Two layouts of one sheet must both be good drawings. On desktop, it adds a second control next to the tabs; keep it a text link under the sheet, not a button.

C5 D4 F4 T4 = 17.

### S1-4. Trace it back

**What it is.** The owner's direction instead of the engineer's. The owner reads the PDF, so let him ask it: tap any line on the PDF ("Crane stopped 11:00 to 14:00") and a 1 px ink leader draws from that line across to the phone, which opens the field that wrote it, with one line in Plex Mono under the phone: "Written on site at 11:00 by Eng. Hany." The PDF stops being a picture and becomes a document you can interrogate.

**What it says.** "Every line in your evening PDF was typed on site, by a named engineer, at a time." That is the trust argument, made with a tap.

**Interaction.** Leader: an SVG path computed from the two rects (an elbow, 8 px radius), `stroke-dashoffset` draw 280 ms `ease-draw`; phone field swap 240 ms; field label tint once, 160 ms in and 360 ms out. Times shown are only those in the sample timeline (07:10, 10:20, 11:00, 13:30, 17:42); lines without a recorded time say "Written on site by Eng. Hany." Photo times stay off (`CONFIRM`). Reduced motion: leader appears without drawing.

**Phone.** Phone above, PDF top below, both in one screen; the leader runs vertically between them.

**Cost.** Low on top of S1-1: 1.5 days.

**Risks.** Two directions of interaction (tab picks part, part picks tab) can confuse. Make the PDF lines tappable only when no part is lifted.

C4 D4 F5 T4 = 17.

### S1-5. The delay builder

**What it is.** The Delays tab does more than pick a phrase. Two DialKit steppers, "From 11:00" and "To 14:00", in 30-minute steps, and three cause phrases (Wind stopped the tower crane · Concrete pump arrived late · No delays today). Under the steppers runs a miniature day ruler, 07:00 to 18:00, where the delay is a coral span that grows and shrinks as the times change. On the PDF, the delay line writes itself: "Wind stopped the tower crane, 11:00 to 14:00 (3 h)."

**What it says.** "Delays go in with when, how long and why": the field description in COPY ("What stopped or slowed work, from when to when, and why"), made concrete. It also rhymes visually with showpiece 2's ruler, so the visitor recognises the coral span later.

**Interaction.** Stepper press 0.97; values swap (no tween). Coral span `scaleX` with `transform-origin` at its start, 240 ms `ease-draw`. PDF line swaps with the wet-ink rule. "No delays today" removes the PDF line (the line lifts 160 ms `ease-lift`, the rows below close the gap via a View Transition). Reduced motion: values swap.

**Phone.** Steppers side by side (two 44 px targets each), mini ruler full width under them.

**Cost.** 1.5 days on top of S1-1; `DayRuler` shared with SP2.

**Risks.** Cause categories are `CONFIRM`; the three phrases are free text samples, not categories. Keep the duration maths exact.

C4 D3 F5 T4 = 16.

### S1-6. Contact sheet

**What it is.** The Photos tab shows three real site photographs (licensed interim set, credited on `/credits`, helmets on, no faces) as a small contact sheet on the phone. Tap one: it lifts off the phone and is lowered into the PDF's photo grid with a white print border, the grid making room, and the count reads "12 photos".

**What it says.** "Photos go inside the report, not into a chat." Real images make the sample feel like a real site.

**Interaction.** FLIP of one thumbnail from phone to grid, 420 ms `ease-lay`; the grid reflows via a View Transition; count swaps. Reduced motion: appears in place.

**Phone.** The PDF's photo grid is below the PDF top block; on phones the photo lands into a two-up strip directly under the phone instead, so it stays in view.

**Cost.** 1 day plus photo sourcing.

**Risks.** Photo times `CONFIRM`: no timestamps on the thumbnails. Poor photos drag the whole section down (Omar, repeated): three excellent frames or none.

C4 D3 F4 T4 = 15.

### S1-7. Your consultant's format

**What it is.** A small DialKit segmented control above the PDF: **Our layout** · **Consultant's layout**. Switch, and the same sheet re-sets itself in a second template (different headings, a consultant title block, another column order), every value travelling to its new place.

**What it says.** "We set up the report in your consultant's or main contractor's format" (COPY 5, one of the two O9 lines), shown instead of claimed. Same record, different paper.

**Interaction.** One View Transition, values carry names, 560 ms `ease-move`. Reduced motion: instant.

**Phone.** Same control; the reflowed top block re-sets.

**Cost.** 2 days, plus a second template that must look like a real consultant's form without copying any real consultant's.

**Risks.** Only if O9 picks the consultant-format line. Otherwise this idea shows a service we do not sell.

C4 D4 F4 T3 = 15.

### S1-8. The site tally

**What it is.** The Manpower screen as a site tally board: each trade row (steel fixers 8, carpenters 6, masons 7, labourers 5) shows its count as hand-drawn tally strokes in groups of five, in the founders' handwriting layer, beside a plain number. "+" adds a stroke; "-" removes one.

**What it says.** "Manpower by trade", in a form every foreman knows.

**Interaction.** A new stroke draws once, 180 ms `ease-draw` (a 20 px path). The number swaps. Reduced motion: stroke appears.

**Phone.** Fits the cropped phone; the tally column is 72 px wide.

**Cost.** 1 day.

**Risks.** Handwriting is limited to three places on the page (STRATEGY 5.4: sender name, founders, one note in section 4); this would be a fourth. Charming detail, not a signature idea.

C3 D3 F5 T2 = 13.

### S1-9. The carbon copy

**What it is.** The section's grey tile is replaced by real art: a photographed still life, from above, of an open carbon-copy site diary (invented lines in a real hand), and the live PDF lies on top of it, slightly rotated back to level. The old way and the new way in one picture, without a word.

**What it says.** "This replaces the book your site keeps now."

**Interaction.** None beyond S1-1. Reduced motion: same.

**Phone.** The photo crops to a 16 px border around the PDF.

**Cost.** Low in code; one afternoon for the still life (already planned as a launch blocker in STRATEGY 5.7).

**Risks.** A busy photo behind data competes with it (taste: product shots on very light grey tiles, M29). Better used where STRATEGY puts the still life, in section 8.

C3 D3 F5 T3 = 14.

### S1-10. Hold to send

**What it is.** A detail for S1-2. "Send as Eng. Hany" asks for a 500 ms hold on touch (a quiet ink fill sweeps the button) and a click on desktop. The hold makes Send feel like a real commitment, and stops a scrolling thumb from sending by accident.

**What it says.** Sending matters; it has your name on it.

**Interaction.** Fill is a `scaleX` on a pseudo-element, 500 ms linear (a progress, the one place linear is honest), release before the end cancels with a 160 ms `ease-lift`. Keyboard and mouse: a normal click. Reduced motion: normal tap.

**Phone.** Default on touch.

**Cost.** Half a day.

**Risks.** Holds can confuse; the label must say "Hold to send as Eng. Hany" on touch. Test with five people; drop if one hesitates.

C2 D3 F5 T3 = 13.

### 3.1 Showpiece 1 ranking

| Rank | Idea | C | D | F | T | Sum | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | S1-1 Lift and lay | 5 | 4 | 4 | 5 | 18 | The core mechanism |
| 2 | S1-2 Sent becomes today's block | 4 | 5 | 4 | 4 | 17 | The ending |
| 3 | S1-3 Taken apart | 5 | 4 | 4 | 4 | 17 | The still and the phone layout |
| 4 | S1-4 Trace it back | 4 | 4 | 5 | 4 | 17 | Add in round 2 if S1-1 tests well |
| 5 | S1-5 The delay builder | 4 | 3 | 5 | 4 | 16 | Inside the Delays tab |
| 6 | S1-6 Contact sheet | 4 | 3 | 4 | 4 | 15 | Inside the Photos tab, with great photos only |
| 7 | S1-7 Your consultant's format | 4 | 4 | 4 | 3 | 15 | Only if O9 says so |
| 8 | S1-9 The carbon copy | 3 | 3 | 5 | 3 | 14 | Section 8 instead |
| 9 | S1-8 The site tally | 3 | 3 | 5 | 2 | 13 | No (handwriting budget) |
| 10 | S1-10 Hold to send | 2 | 3 | 5 | 3 | 13 | Test, likely drop |

**Recommendation.** Build "Taken apart, laid back": S1-3 is the still (and, on phones, the whole layout of the list and the PDF); S1-1 is the hands-on layer with S1-5 and S1-6 as the Delays and Photos tabs; S1-2 is the ending. That is three motions in the whole section, each at its own moment (lift, lay, the block at Sent) plus the crew's one burst. S1-4 waits for round 2.

---

## 4. Showpiece 2 ideas: how a day becomes a report (07:10 to evening)

**Fixed for every SP2 idea** (COPY 6, 6.4): H2 "How a day on site becomes one report by evening.", the lead, the founders' line, the seven-step `<ol>` in server HTML (07:10 Report opened · 10:20 People and equipment · 11:00 Crane stopped · 13:30 Test failed · 17:42 Sent · Evening: read by you · Month end: used by the office), the three doubt lines, the one handwritten note "sent from site" beside step 5, the readers diagram. Native scroll speed, no pinned track; no crew; no second Sent celebration (SP1 owns it); the PDF appears once, at "Evening". The sample day gains a `timeline` array (6.4 section 9.1) so every tick is in the record.

### S2-1. The day, laid down

**What it is.** 6.4's option A, sharpened. Desktop: the step text scrolls at native speed on the left. On the right, sticky, a wide day ruler from 07:00 to 18:00 in the brand pen, with seven ticks labelled by time in Plex Mono 15 px; under it, the engineer's phone at about 80% of SP1's size. As each step crosses the middle of the viewport, its state is selected: the ruler's ink line extends to that tick, the tick turns ink, the status-bar clock reads the time, and the phone shows that moment (07:10 an opened report, 10:20 manpower 26 and the crane, 11:00 the issue with a photo, 13:30 the failed pressure test on the level 3 riser, 17:42 "Report sent. 17:42"). At 11:00 a coral span starts at the tick and, as step 3's text scrolls through, grows to 14:00: the delay is measured while you read it. A small sun glyph rides a shallow arc above the ruler, at the real solar elevation for Cairo on the sample date at each tick (computed at build, static per state), drawn as an ink outline only and sitting low on the arc at 17:42. The ticks are buttons that scroll to their step.

**What it says.** "One report, written as things happen, sent before he leaves." Time becomes the biggest object on the stage, which is the section's job (SP1 owns the fields).

**Interaction.**
- Line: seven `div` segments, each `scaleX` 0 to 1 on its own step's view timeline (`animation-range: entry 40% cover 50%`), `ease-draw`. Composited, no JS where supported.
- Phone: seven server-rendered screens stacked in one sized box; the active one is opacity 1 (240 ms `ease-set` via the timeline, or the `data-state` fallback).
- Coral span: `scaleX` 0 to 1 across step 3's view range (scroll-linked here because it represents duration; it never scrubs anything else).
- Sun: its seven positions are classes; it moves between them on `ease-move` 560 ms. If the sun reads as decoration in round 1, it goes.
- Ticks: `<button>`s at least 24 x 24 px; `scrollIntoView` (smooth only without reduced motion); arrow keys move between them.
- Reduced motion, below 600 px visible height, or no support: the still (6.4 option C), all states listed.

**Phone.** See S2-3: same component, vertical.

**Cost.** Paper 3 to 4 days, build 5 to 7, scoring 3 to 5 (6.4's sizing). JS under 8 KB with `animation-timeline`; about 3 KB more for the observer fallback.

**Risks.** Overlap with SP1 (both have a phone): this phone is smaller, never shows controls, and the PDF appears only at "Evening". A sticky stage beside text must never cover text.

C5 D4 F4 T5 = 18.

### S2-2. Hours to a block, block to the month

**What it is.** The ending that carries the concept. At 17:42 the ruler's ink line, which has grown from 07:10 to 17:42, contracts along its length into one block and fills Sky: the day has become one block. Scroll on to "Evening": the readers diagram takes the stage (S2-9). Scroll on to "Month end": the Sky block is lowered into place at the end of this month's row of Tower B's wall (a short strip of the month's working days, Friday gaps as mortar only, today the last unit in the top course), and yesterday's block cures to stone. One line in Plex Mono beside it: "Tower B, sample project: one block per working day." The section ends where section 8 begins: the record, a month at a time.

**What it says.** "Hours become one report; reports become your record." It is "Built one day at a time." shown at three scales in a row (hour, day, month), and it pays off the block the visitor saw land in the hero and in SP1.

**Interaction.**
- Contract: the line segments `scaleX` toward the 17:42 end while a block-shaped element scales up from 0 at that point; the two crossfade at 50%; Sky fill over the last 160 ms. 520 ms `ease-lay`, triggered by the 17:42 step (scroll-selected, not scrubbed).
- Lower: the block travels from the ruler to the month row on a FLIP path, 7 degree tilt levelling, 600 ms `ease-lay`; cure 360 ms from 450 ms. Triggered once by the "Month end" step.
- Reduced motion: the Sky block sits in the month row from the start; the ruler shows the full day.
- If find-any-day ships: the Sky block becomes a link to `/sample` ("Open this day's report"). Otherwise it is art.

**Phone.** The month row is full width in the flow (the sticky stage has released by then), 12 blocks per course at 28 px each.

**Cost.** 2 days on top of S2-1 (`WallStrip` shared).

**Risks.** Pre-empting section 8's wall: show only this month's row here, never the full wall; section 8 owns the scale.

C4 D5 F4 T5 = 18.

### S2-3. The day line

**What it is.** The factory line's mechanism, on a phone. No sticky stage: a 2 px ink line runs down the section's left gutter, through the seven steps, drawing itself as you scroll, with a tick and a time at each step. Beside each step, a cropped phone frame (180 px tall, just the clock and the field that changed) sits in the normal flow. The rider on the line's tip is a small Sky block: today, travelling through the day. At 17:42 the line ends and the rider stops in a short course: the day is laid (S2-2's ending, vertical). At step 3 the line turns coral from 11:00 until the 14:00 note, then back to ink.

**What it says.** The same as S2-1, in a form that suits a 375 px screen: one object (the day) moving down one line, each step a station.

**Interaction.**
- Line: each step's segment is a `scaleY` box on that step's view timeline (`animation-range: entry 50% cover 50%`), `ease-draw`. Pure CSS where supported; observer fallback toggles a class per step.
- Rider: `translateY` along the segment with the same timeline.
- Phone crops: no motion; they are static stills, so reading is never chased by motion.
- Reduced motion: the line is fully drawn, the rider sits at 17:42.

**Phone.** This is the phone version. It needs no `40svh` sticky stage, so the 550 px Safari viewport problem (6.4 fix 10) disappears; each step reads at 17 px with its phone crop beside it.

**Cost.** Low: 2 to 3 days. JS: none where `animation-timeline` is supported.

**Risks.** Without the sticky phone, the phone's continuity is weaker: seven crops of the same phone must share exact alignment so they read as one phone in seven moments.

C5 D4 F5 T5 = 19.

### S2-4. The site clock

**What it is.** A round site-office wall clock, drawn in the brand pen, 12 hours. As the steps scroll, the hour hand moves to each time, and the dial's rim is painted as the day goes: ink from 07:10, coral from 11:00 to 14:00, a dot at 13:30, a closing tick at 17:42. The slice from 18:00 to 07:00 stays unpainted, and at "Evening" a small PDF appears inside that slice: the night is when you read it.

**What it says.** "The report is filled through the working day, and you read it at night." A familiar object, legible at a glance.

**Interaction.** Hand rotation between states, 560 ms `ease-move` (transform on the hand). Rim arcs are conic-gradient slices revealed by rotating masks (transforms only). Reduced motion: the finished dial.

**Phone.** A 140 px dial fits a sticky band beside one line of text, more compactly than a horizontal ruler.

**Cost.** Medium: 3 to 4 days (arc masks need care).

**Risks.** Exact times (10:20, 13:30) are hard to read on a dial; the times must stay in the step text. It is a second way of drawing time that competes with the ruler in SP1's delay control.

C4 D4 F4 T4 = 16.

### S2-5. Sun over Tower B

**What it is.** The Alunaut sun demo's mechanism, on the product's own variable. The stage is a line elevation of Tower B (concrete frame, blockwork to level 7, formwork and rebar on level 8, a tower crane, the site gate), drawn by a Klarable renderer in the brand pen, flat, no isometric cubes, no 3D. As the steps scroll, the sun crosses an arc above the building and its shadow sweeps across the ground, from real solar geometry for latitude 30 degrees north on the sample date. Each step marks the drawing: 07:10 the gate; 10:20 a small "26" at the gate; 11:00 the crane's jib stops and a wind sock streams, the crane outlined in coral until 14:00; 13:30 a mark on the level 3 riser; 17:42 the low sun. The phone sits beside the drawing and fills as the day goes. A fine-print method note: "Sample site. Sun positions use the standard solar formulas for Cairo; the building is illustrative."

**What it says.** "A real site day, as it happens, written down as it happens." It is the most vivid version of "real context" (canon test 8) and of Omar's strongest praise ("out of this world", M52).

**Interaction.** Sun and shadow positions per state, `ease-move` 560 ms between states (scroll selects states; the sun does not scrub). Crane coral outline 240 ms in. Optional `/field` version: a DialKit time slider with touch slop, tap ticks as the non-drag alternative. Reduced motion: the 17:42 drawing.

**Phone.** The drawing at full width, sticky at `40svh`, with the step text below; the phone is dropped on phones and each step names the field it added.

**Cost.** High: a renderer and one excellent drawing (5 to 7 days of art), build 5 days, scoring 3 to 5 days.

**Risks.** The crane must be content, not emblem (insights cliché list). Close in mechanism to Alunaut, so the drawing must be clearly Klarable's (elevation, not isometric; no facade). Two objects (drawing and phone) on one stage on desktop.

C4 D5 F3 T4 = 16.

### S2-6. Two days, side by side

**What it is.** Two columns on one shared time ruler: on the left, the engineer's day (the seven steps); on the right, the owner's column, empty all day of anything from Tower B, until "Evening", when the PDF lands in it.

**What it says.** "You don't chase the site in the day; the report comes to you." The approved line "Before anyone asks." made visible.

**Interaction.** The PDF in the owner's column is lowered 420 ms `ease-lay` at the Evening step. Reduced motion: present.

**Phone.** Two columns do not fit; becomes a single column with the owner's moment as a final full-width still.

**Cost.** Low to medium: 2 to 3 days.

**Risks.** The empty owner column implies "no calls" without evidence (owners chasing by phone is a Hypothesis). Any invented owner events (meetings, drives) are a picture of a person we have not met. Keep it empty, or drop.

C4 D3 F5 T3 = 15.

### S2-7. A real day in seven frames

**What it is.** The art layer for later. When the Cairo one-day site series exists (O18), each step gets one real photograph taken at that hour on one private site (backs and hands, helmets on), toned to ink duotone, in a thin filmstrip behind the ruler. The current step's frame comes to full tone; the others stay at 30%.

**What it says.** "This is a real Egyptian site and a real day", which neither the ruler nor the phone can say.

**Interaction.** Frame tone change is an opacity crossfade between two pre-toned images, 360 ms `ease-set`. Reduced motion: all frames at full tone in a row.

**Phone.** One frame per step in the flow, 3:2, lazy, AVIF under 60 KB each.

**Cost.** Build 1 to 2 days; the shoot is weeks of scheduling and permission.

**Risks.** Not ready at launch; people on site raise consent rules. An addition to S2-1, never instead of it.

C3 D4 F3 T4 = 14.

### S2-8. Drag the day

**What it is.** The visitor, not the scroll, holds time. A DialKit slider from 07:00 to 18:30 under the ruler; drag (with touch slop) or tap a tick, and the phone and ruler show that moment; past 17:42 the report is sent; past 18:00 the PDF appears.

**What it says.** As S2-1, with the reader's hand on the variable (interactivity is the active ingredient, Tversky et al. 2002).

**Interaction.** Pure view of minutes; no tweening on input; ticks snap with a 160 ms `ease-move` when released within 10 minutes of one. Reduced motion: same (motion is the user's own hand).

**Phone.** Full-width slider, 44 px thumb, ticks as buttons under it.

**Cost.** Medium: 4 days plus a minutes-to-state model (the S2-1 state model reused).

**Risks.** Parked on `/field` by STRATEGY C6 and T9. Sliders lose a share of visitors (c5). Build S2-1's state model as `stateAt(minutes)` so this costs little later.

C4 D5 F4 T4 = 17.

### S2-9. Same report, four desks

**What it is.** The "Evening" state, as its own small idea. The phone steps back and one PDF travels along hand-drawn lines to its readers, each drawn as a plain object, no faces: your phone (owner), the consultant's laptop and the main contractor's office (only if sharing is true), and, at "Month end", the technical office's binder. A dotted gate before them shows the optional PM check (only if PM review is true).

**What it says.** "Everyone who needs the day reads the same report": the PM is not bypassed, the subcontractor sees his main contractor as a reader.

**Interaction.** Lines draw once with `stroke-dashoffset`, 560 ms `ease-draw`; each sheet copy moves along its line with `offset-path`, 600 ms `ease-move`, all at once (one motion along several paths, not a stagger). Reduced motion: the finished diagram. Labels repeated in HTML.

**Phone.** The diagram sits in the flow at full width, vertical (readers stacked under the PDF).

**Cost.** 2 days build plus the drawing (part of the T8 art commission).

**Risks.** Outside delivery and PM review are `CONFIRM`; unconfirmed branches are not drawn (no dotted "coming soon").

C5 D3 F5 T4 = 17.

### S2-10. Written then, not at night

**What it is.** A before and after on the ruler. A quiet toggle under it, "Written at night", slides every tick to the 22:00 end of an extended ruler, where they pile into one blurred cluster and the crane stop's time becomes "around midday?". Toggle back and each event returns to its time.

**What it says.** Insight 3: a record written as it happens is worth more than one rebuilt from memory.

**Interaction.** Ticks travel 560 ms `ease-move` (transforms). The "blur" is a pre-drawn smudged state, not a filter. Reduced motion: instant.

**Phone.** Works on the vertical line too.

**Cost.** 1.5 days on top of S2-1.

**Risks.** Laughs close to the worker, not the problem (brand rule), and implies a habit nobody has measured ("no copy claims a habit", 6.4). Keep out unless interviews show engineers write it at night and would smile at this.

C4 D3 F5 T2 = 14.

### 4.1 Showpiece 2 ranking

| Rank | Idea | C | D | F | T | Sum | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | S2-3 The day line | 5 | 4 | 5 | 5 | 19 | Phones (and the fallback everywhere) |
| 2 | S2-1 The day, laid down | 5 | 4 | 4 | 5 | 18 | Desktop |
| 3 | S2-2 Hours to a block, block to the month | 4 | 5 | 4 | 5 | 18 | The ending, both sizes |
| 4 | S2-9 Same report, four desks | 5 | 3 | 5 | 4 | 17 | The Evening state |
| 5 | S2-8 Drag the day | 4 | 5 | 4 | 4 | 17 | `/field` |
| 6 | S2-5 Sun over Tower B | 4 | 5 | 3 | 4 | 16 | Paper prototype against S2-1; else `/field` |
| 7 | S2-4 The site clock | 4 | 4 | 4 | 4 | 16 | Alternate phone stage if S2-3 fails |
| 8 | S2-6 Two days, side by side | 4 | 3 | 5 | 3 | 15 | Not unless interviews support it |
| 9 | S2-7 A real day in seven frames | 3 | 4 | 3 | 4 | 14 | Later, when the shoot exists |
| 10 | S2-10 Written then, not at night | 4 | 3 | 5 | 2 | 14 | No |

**Recommendation.** One component, `DayRuler`, in two orientations: horizontal and sticky beside a small phone on desktop (S2-1), vertical and in the flow with phone crops on phones (S2-3). Both end in S2-9 at Evening and S2-2 at Month end. Prototype S2-5 in Paper against S2-1 on desktop only; if it wins the five-second test and Omar's eye, its drawing replaces the phone as the sticky object on desktop and the ruler stays as the index under it.

---

## 5. How the three fit together

### 5.1 The thread

| Where | The block does | The visitor learns |
| --- | --- | --- |
| Hero | Today's Sky block is lowered onto the strip under the PDF; one awake block watches it land | A report a day; today's is in |
| SP1 | Your sent report shrinks into today's block on the strip; the awake block celebrates | What you send becomes a block in the record |
| SP2 | The day's hours contract into one block, which joins this month's row | A day of work becomes one report; reports become the record |
| Section 8 | The full wall, one row per month | The record, kept by date |

The same token (lowered, 7 degree tilt levelling, settle, yesterday cures) every time, so the motion itself becomes a brand asset, the way Granola's grey and black text is.

### 5.2 Overlap rules

- Only SP1 lets a field change under a finger. The hero (H3) shows the same fields read-only; SP2's phone shows moments, never controls.
- Only SP2 moves through time. The hero never scrubs hours (so H7 is out while SP2 ships).
- Only SP1 has the crew's Sent celebration. SP2's 17:42 is a quiet "Report sent" and a Sky block.
- The PDF appears in the hero (finished), in SP1 (editable), and once in SP2 (at Evening, as what readers get).
- At most one moving thing per screen; every sequence (land, then celebrate) is in order, never in parallel.
- One awake block on screen at a time; laid blocks have no faces.

### 5.3 Build order

1. Week 1 to 2: shared `ReportSheet`, `Phone`, `WallStrip`, `AwakeBlock`, `DayRuler` (server HTML, stills first). Hero H1 plus H2 ships on these.
2. Week 2: Paper prototypes, each recorded as video at 390 and 1440: H3 against H4; S1-3 plus S1-1 plus S1-2; S2-1 plus S2-3 plus S2-2; S2-5 against S2-1 on desktop.
3. Week 3 to 4: build the winners as islands; three scoring rounds each against STRATEGY 12.4 benchmarks (Granola's home for SP1, devouringdetails.com for SP2, Granola's hero for the hero), Omar scores the last round on his phone.

### 5.4 Tests that decide

| Test | Ideas | Pass |
| --- | --- | --- |
| Five-second still test, 5 strangers | Every recommended still (hero, S1-3, S2-1 and S2-3 stills) | 4 of 5 name the claim |
| First click: "Show me what the engineer types" | H3 | 2 of 5 or more find the control |
| Retell: "Who writes it, when, who reads it?" | Hero with and without H3; S2-1 against S2-5 | The richer version wins on retell and does not lose the five-second test |
| Frame test at 4x CPU throttle (Playwright trace) | Every transition | No frame over 16.7 ms during the motion; INP under 200 ms |
| Reduced motion | All | End state, no motion, nothing missing |
| Truth check (`check-sample.mjs` plus the 5.2 table) | All | No time, count, site or feature outside the record and the table |

---

## 6. Questions for Omar

| # | Question | Default until answered |
| --- | --- | --- |
| Q1 | Hero: the quiet still (H1 on H2), with one interactive layer to test: Phone to paper (H3) or the evening pile (H4)? | H1 on H2; prototype H3 first |
| Q2 | SP1: may the Sent moment have both the block landing on the strip and the crew's burst, in sequence? | Yes, block first, smallest T5 burst |
| Q3 | SP2: the ruler with a phone, or the drawn site with the sun (S2-5) on desktop? | Ruler; S2-5 prototyped |
| Q4 | Is the "report becomes a block" thread the concept you meant the mascots to have? (It gives the awake block one job: it laid today's.) | Yes, build to it |

Every answer gets written into `brand/taste.md` so the next agent does not swing back.
