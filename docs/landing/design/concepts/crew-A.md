# Crew concept A: the crew lays the day

Concept A of the crew for the Klarable home page. It stays closest to the original brand concept and takes it further. It does not redesign the character. Sketches are in `crew-A/` (SVG, with PNG previews in `crew-A/png/`; rebuild with `python3 crew-A/build.py crew-A`).

Sources read: `brand/FINAL.md`, `platform.md`, `canon.md`, `decisions.md`, `taste.md`, `index.md`, `discovery/insights.md`, `system/mascot-role.md`, `handoff/crew/README.md` and `sheet.png`, `handoff/device/README.md`, `handoff/motion/README.md`, `research/03-character-systems.md`, `research/09-grok-aave-bots.md`; `docs/landing/STRATEGY.md` (sections 0, 5, 6, 13), `COPY.md`, `BRIEF.md` (sections 6, 9, 10), `synthesis/taste.md`, `research/taste/t3-brand-concept.md`; `apps/website/src/app/globals.css`.

---

## 0. The point

- **The original idea was one object, not a mascot.** Each report is a block. The days build a wall, and the wall is the record. Today is the one Sky block. The one block that is awake is the crew member who just laid it. The character is the wall's own unit, a hollow concrete block whose cores are its eyes.
- **Concept A makes that idea carry the page.** The crew are the hands that lay each day. Each of the four members owns one moment of a working day, at a fixed time on the clock: the morning count (07:10), the send (17:42), the follow-up on a late site (18:30) and tomorrow's plan (after dark). On the page each one appears once, in the section where its moment happens, next to the words that name it. The page reads as one site's day from morning to night, and the crew act as its clock hands.
- **Clarity comes first.** The product object (phone, PDF, owner panel, wall) is always the biggest thing on screen. The block is the most alive thing, never the biggest. Every appearance sits next to a two-to-four-word state label, looks toward that label, and could be deleted without losing any meaning. That is the test.
- **What changes from the live site:** back to one body (the 1.90:1 block, option-14 holes, plain ink pupils), four colours, no props, no 3D, no Sky character. The v3 motion engine stays, flattened to the image plane. Five appearances on home, one at a time.

---

## 1. The original concept, reconstructed

### 1.1 The insight and the enemy

The platform (`platform.md` §1, §2, §7, §9) starts from two people:

- The foreman wants his day's work to count, but it vanishes into a WhatsApp scroll, because on a site only problems get noticed.
- The owner wants to know what happened today, but he has to chase it, because the truth of the site lives in other people's phones.

Where they meet: **good work that nobody can see.** The enemy is the WhatsApp pile: voice notes, blurry photos, and reports written at night from memory. The purpose: "Make the work of building visible, so the people who do it get the credit and the people who pay for it get the truth." The value that matters most for the crew is **"being seen over watching"**. `discovery/insights.md` adds two more points: field users fear surveillance software, and Egyptian site talk copes through humour ("laugh at the chaos, never at people").

### 1.2 The idea set the job; the form was left free

Following Romaniuk (`platform.md` §5), the idea sets the character's **job and attitude**, and its form should be arbitrary and ownable.

- **Job:** it arrives when a day is done and marks it. It thanks the person who did the work. It never appears on errors, money or safety.
- **Attitude:** dry, on the crew's side, a little proud of a day done. Never cheering, never watching.
- **Graphic device:** a strip of days, where done days are solid and a missed day leaves a visible gap. This became the R14 wall.

"Close the day" was banned later, but the meaning under it survived in the approved line "Built one day at a time."

### 1.3 Why a hollow block, and what each detail means

| Detail | Meaning | Source |
| --- | --- | --- |
| Hollow concrete block | The most common unit on an Egyptian site and the smallest piece of a building. Ranked first by all four R1 judges | `decisions.md` 29 Nov |
| The cores are the eyes | A hollow block already has two cores, so the face was already in the material | R4 direction |
| The eyes are see-through holes | Literally true of a hollow block, and quietly "clear" (Klar). Omar: "the eyes were just supposed to be passthrough" | `decisions.md`; `taste.md` 30 Nov |
| Plain round ink pupils, centred, no highlight | "Smart and helping you out", not dopey | `taste.md` 30 Nov |
| Option 14: tall arches, close-set, flat lid | A calm, competent look; the lids and cheeks make the expressions | `taste.md`; `crew/README.md` |
| Same ratio, face and bed as the wall unit | The character and the brand world are one object. "On a wall it is laid like the next block" | `crew/README.md` |
| Only the awake block has a face; laid blocks are quiet | Yesterday is on the record. Avoids "walls have ears" and the read of a wall of faces | `decisions.md` R3; `index.md` D7 |
| Never Sky | Sky means one thing: today's unit | `device/README.md` |
| No chips, drips, cracks | "A site brand can't celebrate bad masonry" | `canon.md` 6 |
| Four members, same face, own colour | Closer (stone, finishes the report), Counter (sun, counts what comes in), Planner (deep, plans the week), Chaser (coral, chases sign-offs) | `crew/README.md` |
| Silent, has a job, never cheers routine things | A character who never speaks can't say the wrong thing at a bad moment (the Mailchimp model) | `mascot-role.md` §4; `research/03` §5-6 |

### 1.4 What Aave and Grok Bot were for

`research/09` read Omar's "focus on Aave and the Grok bot" as **principles, not signatures**. The principles: one simple body, a face made only of eyes, personality carried by motion, a character with a real job (Grok's bot *is* the status indicator), a cast where each member has a job, and calm around it. The signature not to take: a smooth blob with two white tilted pill eyes. The block meets the principles without copying anything, because its eyes are holes in a real object.

### 1.5 What was lost, and Omar's two verdicts

Crew v3 on the live site (commit `92c843c`) swapped the concept for four new silhouettes with extruded 3D sides, white pill eyes with no pupils, a Sky member, and props such as hard hats and cones. `t3` counts at least 12 written rules broken. Omar's newest verdict is that the hero is "unclear and mascot-focused" and that the mascots lack "a rich concept". His earlier verdict (2 Dec) was "the character leads the website". `synthesis/taste.md` 2.1 squares the two this way: **the product leads the meaning, one block leads the feeling.** Concept A builds on that ruling.

---

## 2. Concept A

### 2.1 In one sentence

**The crew lays the day: four blocks, one body, each owning one moment of a site's working day, who lay the day's report into the wall and then go quiet.**

### 2.2 Why they exist

The page has to explain one mechanism in ten seconds: on site, a day turns into one report, and the reports turn into a record the owner reads. The wall shows the record. On its own it is masonry, and it says nothing about *who* lays it or *when*. The crew fill that gap. They are the work of the day, so the wall is never just a chart.

Without the crew, the wall is a pattern. With the crew, a block that was awake all day (the open day) lays today's unit, and the day is done. That is the product's whole cycle in one gesture, and no other brand in construction software can make it.

### 2.3 What they stand for

- **The work, not the workers.** The crew are not portraits of engineers or foremen. They stand for the jobs a site does every day, so no real person is ever drawn, ranked or watched. This keeps value 2, "being seen over watching". It is also why founders and engineers on the page are real photos and real names, never blocks.
- **Not AI agents.** In 2026 a cast of coloured characters with jobs reads as "AI teammates" (Grok Bot's own line). Klarable's crew never work instead of people, never talk, and never type. They mark moments that people's work creates. No copy may suggest the crew "does" the report.
- **Clear, not watching.** The eyes are holes, so whatever is behind the block shows through. The face hides nothing, and it is literally see-through. They look at the work, never follow a person, and never appear as a group on a grid.

### 2.4 The clock: four members, four moments

The four jobs already in the handoff map onto one working day. Their colours come from the light of that day and from the page's own signals.

| Member | Moment | Time on the sample day | Colour, and why | Job on the page |
| --- | --- | --- | --- | --- |
| **Counter** | Morning count | 07:10 | Sun `#F3B23E`: first light, the roll call | Marks the moment the day's first entries go in (people, equipment) |
| **Closer** | The send | 17:42 | Stone `#D1D1CD` (the website's stone-400): the wall's own face. It is the member who becomes the record | The protagonist. Lays today's unit when the report is sent |
| **Chaser** | The follow-up | 18:30 | Coral `#E6775A`: the colour of the dashed "Not sent yet" hole it fills | Reacts when the owner presses Remind |
| **Planner** | Tomorrow | After dark | Deep `#2D6AA3`: dusk | Rests by the mason's line, which runs on to tomorrow's unit |

The times come from `STRATEGY.md` 5.1 (sent 17:42 by Eng. Hany; the step clock 07:10, 10:20, 11:00, 13:30, 17:42). 18:30 falls after the sites' send times in the owner view and is used only as a label in sketches, never as a claim.

This makes the job "Chases sign-offs" more specific: on home the Chaser follows up a late site. Its handoff name stays and the job stays the same in spirit.

### 2.5 Where the crew stands: the next slot

On every wall the awake block stands **in the top course, in the slot right after today's Sky unit**, at the wall's own course height, on the same mortar bed. That is the slot where tomorrow's unit will go. So the block reads as "the next block to be laid", which is true, rather than a mascot standing in front of the wall. See `crew-A-hero.svg` and `crew-A-cast.svg`. The rule settles placement everywhere: the crew is never in front of the wall face, never on top of a laid unit, never in the panel.

### 2.6 How they help clarity instead of stealing it

Six rules. Each one is testable.

1. **The delete test.** Remove the block and the section must read the same. The meaning is always in the heading, the product object and the label. The block adds the feeling and the pointer.
2. **A label next to every block.** Each appearance pairs with a state label of two to four words, in Plex Mono 13 px, already on the page: "Report sent. 17:42.", "Not sent yet", "Site closed for the night." The block never appears without a word next to it saying what state it marks.
3. **The gaze points at the message.** At rest the pupils look at the product object or the label, never at the viewer. A face that looks at the text moves attention to the text (Sajjacholapunt and Ball 2014, via `synthesis/taste.md` 2.10). It follows the pointer only within about 200 px, then looks back at the work.
4. **Smaller than the thing it marks.** The block's body height is the wall's course height (40 to 56 px desktop, 28 to 40 px phone). The Sent moment may reach 72 px. The product object is always the biggest thing in view.
5. **One at a time, in the order of the day.** Never two blocks in one viewport. The members appear in clock order down the page (morning, send, follow-up, night), so scrolling the page plays one site's day.
6. **The crew never explains the pitch.** No crew in the H1, the meta, the OG image, headings or alt text that sells. The words "crew", "Closer" and the other names do not appear on home (`synthesis/taste.md` 4.7). Search and assistants read the same page with or without the block: it is `aria-hidden` when a label beside it says the same thing, otherwise `alt="Klarable crew block, pleased"`.

### 2.7 How the crew relates to the report

- **The report is the Sky unit.** One report, one unit. On the page the Sky unit is the latest report of the sample day (the last completed working day, never labelled "today" in copy, per `STRATEGY.md` 5.1).
- **The crew lays it, never is it.** The crew is never Sky, never on the PDF, never inside the phone screen. On Send in the Try-it stage, the unit leaves the phone, is lowered into the strip (420 ms, `ease-lay`), the Closer does its celebration *outside* the PDF, and "Report sent. 17:42." appears in mono under it.
- **The PDF stays clean.** No face on paperwork an owner forwards to a consultant (`mascot-role.md` no-character zone).

### 2.8 How the crew relates to the site

- **The wall is real blockwork.** Running bond, mortar beds, laid bottom up from the left. The real photograph of a Cairo blockwork wall in the hero (STRATEGY 5.5) is the same object as the drawn wall, so the photo and the brand rhyme.
- **On a photo the block sits on the white plate** (`grounds-test.png` rule), never with filled eyes. See `crew-A-eyes.svg`.
- **No site clichés as props.** The crew holds nothing and wears nothing. If a scene needs more than the block, the answer is more wall: a loose unit waiting to be laid, a half-bat, the mason's line.

---

## 3. Character sheets

Sketches: `crew-A-sheets.svg` (states), `crew-A-cast.svg` (the four on the clock), `crew-A-day.svg` (a day's life cycle), `crew-A-never.svg` (what they never do).

### 3.0 The master (shared by all four)

| Part | Spec |
| --- | --- |
| Silhouette | A 1.90 : 1.00 rounded rectangle, the wall's unit. Top corners 0.20 H, foot corners 0.08 H. Flat, opaque fill. No lip, no shadow, no gradient, no 3D, no outline |
| Bed | Stone-500 bar, 0.10 H, flush with the body, never under 1.5 px. On a wall it merges with the course's own bed |
| Eyes | Option 14 holes, cut through the body (one compound path, `evenodd`). Each hole is about 0.37 H wide at the top, tapering slightly to the foot; flat upper lid; gap about 0.11 H; centres at ±0.24 H; 0.04 H top corners, 0.084 H foot corners. No fill of any colour |
| Pupils | Plain round ink `#1D2B45` dots, r 0.1045 H, centred at rest, no highlight. Clipped to the hole, so lids and cheeks crop them |
| Flecks | Three fixed stone-500 flecks at 40 px and up (on coloured members, ink at 18%) |
| Expressions | Only the shipped set, all made by cutting the holes: neutral, focused (lid lowered to about 0.56), thinking (pupils up and to the side), pleased (cheeks cut the foot into arches), sent (pleased plus the burst), drowsy (lid at about 0.47, pupils half hidden), asleep (a slit, no pupil). Laid units have no holes |
| Motion range | In the image plane only: translate, roll (at most 6°, pivot on the foot corner it leans toward), squash and stretch (at most 8%), pupil moves inside the hole, lid moves. Never yaw, pitch or extrusion |
| Sizes on home | Wall height (40 to 56 px desktop, 28 to 40 px phone). Sent moment up to 72 px. `/about` up to 160 px |
| Silent | No speech, no bubbles, no first person. Klarable speaks next to it |

On the website the stone values are the site's neutral greys (`globals.css`: stone-400 `#D1D1CD`, stone-500 `#B3B3AE`), per Omar's "no cream" on 2 Dec.

### 3.1 Closer: the send

- **Silhouette:** the master in stone-400. It is the same tone as the wall, so it reads as "one of the wall's own units, awake".
- **Role:** the protagonist. It is the open day. It lays the day's report as the Sky unit and then rests.
- **Behaviours:**
  - *Idle (hero only, stops within 5 s):* one blink at 1.2 s, one glance from the PDF to the H1 and back at 2.6 s, then still. Eyes lead the body by about 60 ms.
  - *Watching the work:* focused lid, pupils low, toward the phone or PDF.
  - *Signature, the nod:* when the hero's Sky unit lands, a 4% dip and settle (220 ms). It is a colleague's nod, not a cheer.
  - *The one big moment (Try-it Send):* the shipped hop and stomp. Crouch (squash 0.94, 90 ms), hop of 0.18 H, land with a held squash (0.92, 60 ms), settle level (320 ms), pleased eyes, burst behind it (sun, coral, deep, stone-600 strokes; never Sky). Once per visit. "Report sent. 17:42." under it.
- **Appears:** hero (section 1); Try-it Send (section 5 in `COPY.md`).
- **Never:** in the PDF or phone screen; bigger than the PDF; cheering on a field tap; repeating the celebration.

### 3.2 Counter: the morning count

- **Silhouette:** the master in sun `#F3B23E`.
- **Role:** the start of the day: the first entries go in (who is on site, what equipment ran).
- **Behaviours:**
  - *Signature, the count:* pupils step left to right in three settled ticks (160 ms each, no overshoot), as if counting heads. Then it looks at the step's text and stops.
  - *Idle:* none beyond the count. It is the shyest member.
- **Appears:** section 6, "How a day on site becomes one report by evening", at the 07:10 step, as a 28 px glyph in the time column beside the step text. Optional: cut it if the step reads well without it (rule 1).
- **Never:** on numbers as a decoration (no face on "26 on site"); counting people as surveillance (it counts what came in, never who is late).

### 3.3 Chaser: the follow-up

- **Silhouette:** the master in coral `#E6775A`, the colour of the dashed hole it fills.
- **Role:** the owner's evening. A site has not sent. The owner presses Remind; the Chaser goes after it.
- **Behaviours:**
  - *At rest:* neutral, pupils turned toward the panel's coral hole, a 4° lean toward it, pivoting on the near foot corner.
  - *Signature, on Remind:* one small hop toward the panel (0.12 H), land, and the hole in the panel fills: the unit is lowered and lands Sky (420 ms), "4 of 5 sites sent" becomes "5 of 5 sites sent". Then pleased eyes, settle, still.
  - *Tone:* chasing at 18:30 is the funny part (the chaos), never the engineer (`platform.md` voice rule 3).
- **Appears:** section 7, "See which sites have sent today's report. Before anyone asks.", **outside** the grey owner panel, on its right edge (`crew-A-owner.svg`). Only if Remind is real at launch (`STRATEGY.md` C9). Otherwise it does not appear on home.
- **Never:** inside the owner panel, on a site row, next to a person's name, or framing a late site as a person's failure. The hole says "Not sent yet", about the company's record, never a score.

### 3.4 Planner: tomorrow

- **Silhouette:** the master in deep `#2D6AA3`.
- **Role:** the end of the day. The record is complete and tomorrow's slot is open. The mason's line runs on from today's unit to the end of the run ("the day is not finished", `device/README.md`).
- **Behaviours:**
  - *Signature:* looks up and along the mason's line (thinking), then the lids come half down (drowsy) and it stays there. The asleep slit is held back for an offline page.
  - *No idle.*
- **Appears:** section 12, the close ("See it on your own sites."), standing in the next slot of the completed course, under the button, with "Site closed for the night." above it (`crew-A-close.svg`). This answers T10 (the sleeping block) with "keep".
- **Never:** asleep next to a launch announcement or the price; in the pricing section, the dark section or the footer.

### 3.5 The life of one block (the shared arc)

`crew-A-day.svg`: 07:10 wakes (neutral) → 10:20 works (focused) → 17:42 sent (pleased, the Sky unit lowered beside it, one hop) → 21:00 site closed (drowsy) → next day laid, faceless, part of the wall. On home this arc is spread over the page: the members are one day's shifts, not four mascots.

### 3.6 What the crew never does (all members)

From `crew-A-never.svg` and the brand rules:

- Never Sky; never on the PDF, phone screen, owner panel, price, data, safety, FAQ, founders or footer.
- Never props: no hard hats, cones, sparkles, paper planes, tools in hand, scattered dots.
- Never speech, bubbles, first-person copy or tips.
- Never faces on laid units; never a grid or wall of faces; never more than one block in a viewport.
- Never white pill eyes without pupils (Grok Bot's signature), never coloured eyes.
- Never 3D extrusion, gloss, shadow or gradient; never rotation beyond 6°, flipping, cropping or outlining.
- Never the logo, the favicon, the OG image or the header; never in the H1.
- Never a new pose or form without Omar's yes; never image-model output.
- Never cheering routine actions; the burst belongs to Sent only.

---

## 4. Section by section

Section names and H2s from `COPY.md`. "View" means one viewport at any scroll position.

| # | Section (`COPY.md`) | Crew | State and label | What it does | Size |
| --- | --- | --- | --- | --- | --- |
| 0 | Header | None | | | |
| 1 | Hero: "Your site engineers send the daily report. You read it by evening." | **Closer**, in the next slot of the short wall the PDF stands on (`crew-A-hero.svg`) | Neutral, eyes on the PDF. Label: the PDF's own "Sent by Eng. Hany, 17:42" | First paint is the end state with the Sky unit missing. The Sky unit is lowered (420 ms, done by 600 ms); the Closer nods; one glance at the H1; still by 5 s. Follows the pointer only within 200 px | Wall height: 40 desktop, 28 phone |
| 1b | Risk strip | None | | | |
| 4 | Who it's for | None | | Trade drawings only | |
| 5 | What goes into a daily site report (Try-it) | **Closer**, beside the strip next to the phone | Focused while fields fill; sent on Send. Label: "Report sent. 17:42." | Field taps get a 240 ms swap and nothing else. On Send the unit leaves the phone, is lowered onto the strip, and the Closer does the one celebration | 56 to 72 px |
| 6 | How a day on site becomes one report by evening | **Counter** (optional), at the 07:10 step | Neutral, three-tick count, then eyes on the step | Marks morning in the day's clock. Cut it if the five-second test reads the same without it | 28 px |
| 7 | See which sites have sent today's report. Before anyone asks. | **Chaser**, outside the panel's right edge (only if Remind is real) | Leaning toward the coral "Not sent yet" hole; pleased after | Remind: one hop, the hole fills Sky, "4 of 5" to "5 of 5" | 40 px |
| 8 | The record: "Every daily site report, kept by date." | None. Laid units are faceless | | The wall of days is the climax and needs no character. Every faceless unit was once an awake block; the page has already shown that | |
| 9 | What it costs, and how it starts | None | | No-character zone | |
| 10 | Your daily site reports stay with your company (and founders) | None | | Real people only | |
| 11 | Questions | None | | | |
| 12 | Close: "See it on your own sites." | **Planner**, in the next slot of the completed course | Drowsy, eyes along the mason's line. Label: "Site closed for the night." | No motion except one lid drop when it enters view | 36 to 40 px |
| 13 | Footer | None | | Wordmark on one course, string line running on (STRATEGY) | |
| | `/about`: "Meet the crew." | **All four**, on one short course, in clock order (`crew-A-cast.svg`) | Each with its time and moment ("07:10. Counts what comes in.") | The only place they appear together and where names may show (ask Omar) | Up to 160 px |

**Budget:** four appearances on home (three if Remind is not real, three if the Counter is cut), one engine instance at a time, off-screen stages paused, idle stopped within 5 s (WCAG 2.2.2), reduced motion shows final poses. The crew audit (`STRATEGY.md` 5.7) checks for at most one moving crew instance at any scroll position.

**Why this answers "unclear, mascot-focused":** the hero's biggest object is the PDF and the headline says the product in words. The block is 40 px, at the wall's height, looking at the PDF. The concept is now visible (the next block to be laid, today's unit landing) without asking the visitor to work out who a character is.

---

## 5. Motion spec (starting values)

Port the v3 engine (weighted springs, eyes lead the body, blink before glance, crouch before hop, held squash) to the flat block. Values are starting points for the dial panel in section 6.

| Beat | Values |
| --- | --- |
| Lay (Sky unit lowered) | 420 ms, `ease-lay`, 24 px drop, no overshoot (brand: "lowered, not thrown") |
| Cure (previous Sky to stone) | 360 ms, begins when the new unit touches |
| Nod | Squash to 0.96 over 90 ms, back to 1 over 130 ms with critical damping |
| Hop and stomp (Sent) | Crouch 0.94 / 90 ms → rise 0.18 H / 180 ms → land squash 0.92 held 60 ms → settle 320 ms. Spring damping ratio ≥ 0.65 ("weight, never jelly"). Burst strokes draw out 240 ms, fade by 700 ms |
| Lean (Chaser) | Roll 4° about the near foot corner, 260 ms |
| Gaze | Pupil move 120 ms, eyes lead body by 60 ms; pupil travel at most 0.075 H horizontally, 0.09 H vertically |
| Blink | Lid down and up in 140 ms total; at most two per appearance |
| Count ticks | Three pupil steps, 160 ms each, 60 ms rest between |
| Fade in | `--duration-slow`, `--ease-enter`, used when no beat applies |
| Reduced motion | Final pose only; the Sky unit is already in place |

Only the crew bounces. UI and walls never go past 1.

---

## 6. Dial controls (design time)

A DialKit-like panel behind `?dial`, never shipped to visitors, so Omar can tune with his own eyes:

- Block size relative to course height (0.8 to 1.2)
- Gaze target (product, label, pointer radius 0 to 300 px)
- Lid height per state (focused, drowsy)
- Hop height (0.10 to 0.25 H), land squash (0.88 to 0.98), damping ratio (0.5 to 1)
- Nod depth (0 to 8%)
- Idle length (0 to 5 s), blink count (0 to 2)
- Lay drop (8 to 32 px) and duration (300 to 600 ms)
- Burst on or off, stroke count (9 to 15)
- Toggle the Counter on or off; toggle the Chaser (Remind real or not)

Each dial writes its value to the URL hash so a setting can be sent to Omar as a link.

---

## 7. What this asks of copy, search and the build

- **No new copy.** Every label the crew pairs with is already in `COPY.md` or the sample day. The crew adds no headings, no names on home and no claims.
- **Search and assistants:** the crew is decorative SVG, inline, sized before load, `aria-hidden` next to its label. The page text is the same with or without it.
- **Build:** one `CrewBlock` component drawn from `crew.py` geometry (the sketches' `build.py` reproduces it in Python for reference only). The holes stay real holes (`evenodd`), pupils clipped to the holes. One `Wall` component places the block in the next slot. One engine instance on the page.
- **Brand files to update after Omar answers:** `taste.md` (the clock concept and the "next slot" rule), `FINAL.md` (a website section), `crew/README.md` (Chaser's home job: follows up a late site).

---

## 8. Risks

- **Too quiet for the 2 Dec brief.** A 40 px block may feel like a retreat from "the character leads". Answer: it is the most alive thing on the page and the concept is now the hero's mechanism. The dial lets Omar push the size up to see where it starts to steal.
- **The clock reads as a timeline nobody asked for.** The times are on the page already (the How-it-works steps). The crew just follow them. If it feels forced, keep the order and drop the times from `/about`.
- **Coral member next to a coral "Not sent yet" hole** could read as "the Chaser is the late one". Mitigation: the Chaser stays outside the panel and turns pleased once the hole fills; test in the five-second check.
- **Deep member vs "deep is for links and focus only".** The handoff already uses deep for the Planner, and a 40 px block at the close is not a link. Watch that it never sits next to a deep link.
- **Grok Bot resemblance.** Coloured flat bodies with eyes are a crowded space. The block keeps clear through ink pupils in see-through arched holes on a masonry body, never white pills.

---

## 9. Questions for Omar

1. Is "the crew lays the day" (four moments of one site's day, one appearance each) the concept you felt was missing?
2. Hero: the Closer at 40 px in the next slot of the wall, beside the PDF. Big enough, or do you want to dial it up?
3. Keep the Counter at 07:10 in "How a day becomes one report", or keep home to three appearances?
4. Can the crew's names show on `/about` ("Meet the crew."), or stay internal everywhere?
5. The close: the Planner drowsy by the mason's line ("Site closed for the night."). Keep?

---

## 10. Files

| File | What it shows |
| --- | --- |
| `crew-A/crew-A-cast.svg` | The four members on the top course, in clock order, with time and moment |
| `crew-A/crew-A-day.svg` | One block's day: wakes, works, sent, site closed, laid and faceless |
| `crew-A/crew-A-sheets.svg` | Character sheets: each member's three states and signature |
| `crew-A/crew-A-hero.svg` | Hero sketch at 1440: headline, PDF on a short wall, today's unit, the Closer in the next slot |
| `crew-A/crew-A-owner.svg` | Owner section before and after Remind; the Chaser outside the panel |
| `crew-A/crew-A-eyes.svg` | The eyes are holes: on white, over the PDF, on a busy ground with the plate |
| `crew-A/crew-A-close.svg` | The close: the completed course, the Planner drowsy by the mason's line |
| `crew-A/crew-A-never.svg` | Six things the crew never does |
| `crew-A/png/*.png` | Previews of the above, rendered with Playwright |
| `crew-A/build.py` | Generator for all sketches (geometry from `brand/handoff/crew/crew.py`, website tokens) |

All sketches are vector art written in code from the brand system. Nothing is image-model output. Sample data is from `STRATEGY.md` 5.1 and is invented.
