# Crew concept B: the crew is the report

Design phase, branch `design/v3`. A bolder reading of the crew for the home page, written to Omar's two goals
(branding: reputable, crafted, professional and playful; communicating: instant clarity) and checked against
`brand/FINAL.md`, `brand/canon.md`, `brand/system/mascot-role.md`, `docs/landing/synthesis/taste.md`,
`docs/landing/STRATEGY.md` (sections 0, 5, 6, 13) and `docs/landing/COPY.md`.

Sketches: `concepts/crew-B/*.svg` (with `.png` renders). They are generated from the shipped crew SVGs
(`brand/handoff/crew/svg/crew-*.svg`), so the body, the option 14 eye holes and the pupils are the canonical
drawing, not a redraw. Rebuild: `node concepts/crew-B/gen.mjs <out-dir> <repo-root>`, then
`node concepts/crew-B/render.mjs <out-dir> <tmp-dir>` (Playwright, IBM Plex from `brand/handoff/type/fonts`).

---

## 0. The point

1. **One idea carries the whole crew: a daily site report is built like a course of blockwork.** Each of the
   four crew members is one part of the report. During the day they are laid into a course, one part at a
   time. When the engineer sends, the four set into one unit, and that unit is the day's report on the wall.
   Today's unit is Sky. The wall is the record.
2. **Awake means in progress; a closed face means on the record.** A member is awake only while its part is
   being filled. Once laid, its eyes close and are pointed shut, like the mason's last pass on a joint. Laid
   blocks have no faces, which the brand already requires. Now the rule is the story.
3. **The crew explains the product instead of decorating the page.** Every appearance names a report part, a
   time from the sample day and a state. If a moment cannot name all three, it is cut.
4. **The product still leads the hero.** The PDF is the biggest thing above the fold. One block, 30 px, sits on
   the wall's top course with its eyes on the report. The charm builds below the fold, where the reader can
   handle the course themselves.
5. **What it asks of Omar:** four rule bends, listed in section 2, each with a fallback. The biggest is
   letting all four members appear together once, in the "What goes into a daily site report" stage.

![The cast](crew-B/01-cast.png)

---

## 1. The concept

### 1.1 Why it is the rich concept the live site lost

Omar's complaint about the live site was "mascots without a rich concept". The original branding had one,
and `synthesis/taste.md` section 0.3 names it: each report is a block, the days build a wall, today is the
one Sky block, and the one awake block is the crew member who laid it. Crew v3 dropped that and gave four
shapes with personalities but no job on the page.

Concept B goes one step further than the original. The original said the crew *lays* the report. B says the
crew *is* the report while it is being made:

| Site | Report | Crew B |
| --- | --- | --- |
| A unit of blockwork | One part of the report (manpower, work done, delays, tomorrow) | One crew member, awake while its part is filled |
| A course | One day's report | Four members laid side by side, then set as one unit at Send |
| Pointing the joint | Sending, with name and time | Eyes close and are pointed shut |
| The wall | The record, kept by site and date | Faceless units, one per working day; today's is Sky |
| The string line | The plan for the next day | A line running past the last unit, in the record and the footer |

This passes canon test 3 ("swap the name for Procore"): no other construction software can say "your report
is laid like a wall", because no other brand is built on a running-bond wall with a block character.

### 1.2 How the charm works (the Aave and Grok Bot lessons, applied)

From `brand/research/09-grok-aave-bots.md`: one simple body, eyes as the only face, a team where each member
has a name, a job and a status line, and a personality carried by motion and state. B takes each principle
and none of the signatures:

- **One body.** The canonical 1.90:1 block, the same face. Members differ by colour only (stone, sun, deep,
  coral), as `FINAL.md` and `taste.md` 4.7 say. No new silhouettes (crew v3's pier, kerb and lintel stay dead).
- **Eyes do the acting.** Gaze points at the report part the reader should look at. Expression is a change of
  hole shape, never a fill.
- **A team with jobs and status lines.** Grok Bot's list reads "report filed. 9 receipts, nothing
  outstanding." Klarable's version is a mono caption beside each member, taken from the sample day:
  "26 on site", "Crane stopped 11:00 to 14:00", "Pour slab L8, 07:00". The member never speaks; Klarable
  states the fact beside it (`mascot-role.md` 4).
- **Motion is the personality, and it has a reason.** The Counter dips once per trade it counts. The Chaser
  crouches toward a late site. The Closer hops and stomps once at Send. The Planner looks to the right, where
  tomorrow is. Each motion explains what that part of the report does.
- **The charm is in the craft of the transitions.** The best moment in B is small: a face closing into a
  clean joint as the report goes on the record. It is the Emil Kowalski kind of detail: one gesture, under a
  second, that you notice the second time.

### 1.3 What it is not

- Not a mascot-led hero. The H1 and the PDF do the explaining in the first ten seconds (STRATEGY 6.1).
- Not a cast of cartoons on every section. Four of the ten sections have no crew at all.
- Not decoration. No props, hard hats, confetti, speech bubbles, first-person copy or cheering.
- Not a scoreboard of people. A missing report is the company's gap (coral dashed hole), never an engineer's
  face looking sad.

---

## 2. Where B bends the rules (each needs Omar's yes)

| # | Rule today | Bend | Why it is worth it | Fallback if no |
| --- | --- | --- | --- | --- |
| R1 | One block per screen; the full crew only on "Meet the crew." (`mascot-role.md` 4) | In the section 3 stage, the four members appear in sequence, and all four are visible for about a second at Send, side by side in one course | It is the only way to show that a report has parts and that they come together. They are a course of work, not a wall of faces (canon 7) | One member at a time; the laid parts are faceless units from the start |
| R2 | Members have generic jobs (Counter counts what comes in, Planner plans the week, Chaser chases sign-offs: `crew/README.md`) | Jobs become report parts: Counter = manpower and equipment, Closer = work done, photos, sent by; Chaser = delays and open issues; Planner = tomorrow's plan | Gives each member a reason to exist on the page, and gives the jobs a place in the product | Keep the old job lines on `/about`; B still works on home with the new mapping as page captions only |
| R3 | Only shipped poses and motion (`crew/README.md`; overridden for the website on 2 Dec in `brand/taste.md`) | One new sequence, "setting": lids down, eyes pointed shut, face fades into a plain unit (sketch 02) | It turns the brand's rule "laid blocks have no faces" into the story of sending a report | Hard cut: the awake member is swapped for a plain unit at the end of the 420 ms lower |
| R4 | Sun is never a status colour (`FINAL.md`) | The PDF rows carry a 6 px key in the member's colour (sun for manpower and equipment, coral for delays) | Ties each PDF row to its member, so the reader sees that the unit and the row are one object | Keys in stone only; the link is carried by the leader line and the caption |

Nothing in B touches the identity layer: wordmark alone, Coursed K only on favicon and icons, no crew on
pricing, data, founders, FAQ, owner data or anything an owner forwards (`mascot-role.md` 3, `taste.md` 4.7).

---

## 3. Character sheets

All four share: the canonical body (1.90:1, 0.20 H top corners, 0.08 H foot corners), three stone-500 flecks
at 40 px and up, a 0.10 H bed, option 14 eye holes with plain round centred ink pupils, flat 2D. On the
website the stone member uses the site greys (`globals.css`: face `#D1D1CD`, bed `#B3B3AE`). Members never
take Sky. Sizes are block height.

### Counter

| | |
| --- | --- |
| Colour | sun `#F3B23E` |
| Report part | Manpower and equipment |
| Status line (mono, beside it) | `26 on site · tower crane, pump` |
| Awake when | The reader taps "Manpower" or "Equipment" in the Try-it stage; first part laid in the course (07:10) |
| Gaze | Down toward the phone's count field, then to the PDF row as it fills |
| Signature motion | **The tally dip**: one 2 px dip per trade added (steel fixers, carpenters, masons, labourers: four dips, 90 ms each, 60 ms apart). The one sanctioned "stagger" in the stage, because it counts real things |
| Never | Counts people's faces, shows names, appears on the owner's totals |

### Closer

| | |
| --- | --- |
| Colour | stone (the wall's own face) |
| Report part | Work done, photos, sent by |
| Status line | `Blockwork L7 · 11 photos` |
| Awake when | Work done and photos are filled (10:20); again at Send; the hero block; asleep at the close |
| Gaze | At the report. In the hero, at the PDF's "Sent by" line |
| Signature motion | **The stomp**: the shipped crew-sent celebration (crouch, hop, held squash on landing, burst lines), once per visit, at Send |
| Why it is the hero block | It is the wall's own colour, so in the hero it reads as part of the wall that has just woken up, not as a mascot standing in front of it |
| Never | Larger than 30 px above the fold; in front of the PDF; on the founders |

### Chaser

| | |
| --- | --- |
| Colour | coral `#E6775A` |
| Report part | Delays and open issues |
| Status line | `Crane stopped 11:00 to 14:00` |
| Awake when | The 11:00 delay and the 13:30 issue go in; the Remind moment in the owner section |
| Gaze | Focused (lids slightly down), on the open item |
| Signature motion | **The nudge**: crouch, then a short hop toward the late row (24 px max), back to rest. Only on Remind |
| Note | The Chaser chases the problem, never the person: "laughs at the problem, never the worker" (`mascot-role.md` 4) |
| Never | Inside the owner panel; on safety, incidents or sync conflicts (no-character zone) |

### Planner

| | |
| --- | --- |
| Colour | deep `#2D6AA3` |
| Report part | Tomorrow's plan |
| Status line | `Pour slab L8, 07:00 · pump booked` |
| Awake when | Last part of the course, at 17:42, just before Send |
| Gaze | To the right, toward the empty space past the course: where tomorrow goes |
| Signature motion | **The look ahead**: pupils travel to the right edge of the holes and hold there (220 ms) while the slot fills |
| Never | Links or focus colour confusion: the Planner is deep, but never sits next to a deep text link |

### Not members

| Object | Rule |
| --- | --- |
| **Today's unit** (Sky) | The day's report, sent. It appears once per view, on the top course. It never has a face and is never a character. It turns stone on the next working day |
| **Laid units** (stone-300/400) | Past days. No faces, ever |
| **The hole** (coral dashed) | A site that has not sent yet. Labelled in words ("Not sent"). Never a face |

![States and the setting sequence](crew-B/02-states.png)

### Expressions (all holes, from the shipped files)

| State | Shipped file | Used for |
| --- | --- | --- |
| Awake | `crew-neutral.svg` | At rest, eyes on the reader; Try-it before the first tap |
| On it | `crew-focused.svg` | The member whose part is being filled; the hero block |
| Done | `crew-pleased.svg` | The Closer's hop at Send |
| Weighing it | `crew-thinking.svg` | Empty states on `/field`, 404 |
| Late | `crew-drowsy.svg` | The setting sequence, step 2; the close as the light goes |
| Asleep | `crew-offline.svg` | The close; inactive bento tiles |
| **Pointed shut** (new, R3) | sketch 02, step 3 | Setting at Send: a struck joint where the eyes were, 200 ms, then fades |

---

## 4. Motion

Native scroll, no pins in the hero, one moving crew instance at a time (STRATEGY 5.6, 5.7). Tokens from the
brand's motion set (set, lay, move, draw, lift, press). Springs from the live crew engine, ported to the flat
block (`taste.md` 4.7: weighted springs, eyes lead the body, crouch before hop, held squash), in the image
plane only.

| Beat | What moves | Timing |
| --- | --- | --- |
| Lower (lay) | A unit or member comes down into its slot and lands level | 420 ms, `duration-lay`, settles with no bounce (only the crew bounces, and only on the hop) |
| Eyes lead | Pupils move to the target 80 ms before the body | 160 ms |
| Tally dip | Counter, per trade | 90 ms each, 60 ms apart |
| Setting | Lids down, pointed shut, joint fades | 160 + 200 + 300 ms, after the lower |
| Stomp | Closer at Send: crouch 120, hop 240, held squash 140, settle 200 | about 700 ms, once per visit |
| Nudge | Chaser on Remind | 360 ms |
| Idle | Blink every 3 to 5 s, a glance to the report | Stops after 5 s or on first scroll (WCAG 2.2.2) |

Reduced motion: every stage shows its end state; the hero block is drawn "on it" with no blink; Sent shows the
settled Sky unit and the line "Report sent. 17:42".

**DialKit-style tuning panel (dev only, `?tune`)**: sliders for spring stiffness, damping, crouch depth, hop
height, squash, lower duration and setting duration, with live preview of each beat and "copy values".
Omar tunes the feel himself; the values are written back to one `motion.ts`. Never shipped to visitors.

---

## 5. Section by section

Order and words from `COPY.md`. Crew budget on home: five moments, at most one moving at a time.

| # | Section (COPY.md) | Crew role | Size | Sketch |
| --- | --- | --- | --- | --- |
| 0 | Header | None | | |
| 1 | Hero | The Closer, awake, on the top course of a short wall, eyes on the PDF. Today's Sky unit is lowered once beside it | 30 px | 03 |
| | Risk strip | None | | |
| 2 | Who it's for | None. Five hand-drawn trades carry the section | | |
| 3 | What goes into a daily site report | **The showpiece.** Each Try chip calls its member, who lowers its part into the course while the phone fills and the PDF row appears. Send sets the course into one Sky unit | 56 to 64 px in the stage | 04, 05 |
| | Made for real sites (bento, kept from the live site) | One member per tile, tied to the tile's part. Only the tile under the pointer (or in view on a phone) is awake; the rest are asleep | 28 px | 09 |
| 4 | How it works | None on the clock line. The course from section 3 appears as faceless units that fill along the one-line clock (07:10, 10:20, 11:00, 13:30, 17:42) | | 04 (clock) |
| 5 | Which sites have sent | The Chaser, outside the grey panel, eyes on the coral hole. Remind: the nudge, the hole fills and lands Sky, "4 of 5" becomes "5 of 5" | 56 px | 06 |
| 6 | The record | None. The wall of days, faceless, today in Sky, a string line with a slight sag. Fridays are absent, not missing | | 07 |
| 7 | Pricing | None (no-character zone) | | |
| 8 | Your reports stay with your company, founders | None. Founders are real people | | |
| 9 | Questions | None | | |
| 10 | Close | The Closer asleep on the top course of the complete wall (T10) | 30 px | 07 (right) |
| | Footer | None. The wordmark stands on one course; the string line runs on past the last unit | | 10 |

### 5.1 Hero

![Hero](crew-B/03-hero.png)

- H1, sub, button and status line exactly as `COPY.md` 1.4. The PDF receipt (Omar likes it) stands on a
  three-course wall strip. It is the largest object and the LCP neighbour.
- First paint is the end state. Only today's Sky unit is lowered (420 ms, done by 600 ms). The Closer is
  already there, on the top course to the left of the PDF, "on it", eyes on the "Sent by" line.
- On a fine pointer within about 200 px, the Closer's eyes follow, then return to the report
  (`taste.md` 2.10). No other motion. This answers T1 with option A, with the block alive.
- On a phone, the block sits on the wall strip under the PDF's visible top, so it never pushes the site,
  date and sent lines below 667 px.

### 5.2 What goes into a daily site report (the showpiece)

![The report is laid course by course](crew-B/04-report-course.png)

The live site's Try-it phone, grown into "phone and PDF side by side" (`taste.md` rank 2), with the course as
the third view of the same object:

1. **Still first.** The finished course and the finished PDF, so the still teaches (STRATEGY 5.3 rule 2).
   "Reset" empties it for the reader.
2. **Tap a field** (`<dl>` items with Try chips: Manpower, Equipment, Work done, Photos, Issues, Tomorrow's
   plan). That part's member wakes in the empty slot above the course, looks at the phone, then is lowered.
   The phone fills; the PDF row appears with its colour key; the member's status line shows in mono.
3. **The laid part closes its eyes.** By the next tap it is a plain coloured unit. Only one member is ever
   awake in the stage.
4. **Send** turns on only when the course is full. Press it: the four parts are briefly side by side (R1),
   the Closer stomps, the others set, and the course becomes one Sky unit laid on the short wall beside the
   PDF. "Report sent. 17:42" in mono.

![Sent](crew-B/05-sent.png)

Hash states `#try-manpower` to `#try-send`. Tap only, no drag (WCAG 2.5.7). Budget: one island, under
30 KB, about 100 DOM nodes.

### 5.3 Made for real sites (bento)

![Bento](crew-B/09-bento.png)

Omar likes the live bento. B keeps its layout and gives each tile one part of the report, one fact from the
sample day and the member who owns it, small, in the bottom right, asleep until the tile is hovered or in
view. The PDF tile has no member: the PDF is the product, not a character.

### 5.4 Which sites have sent

![Owner](crew-B/06-owner.png)

The one grey panel, no faces inside (FINAL.md: never on the owner's view). The Chaser waits outside the
panel, looking at the coral hole. Remind: the nudge toward the row, the hole fills and lands Sky. If Remind
is not real at launch, this section folds into section 4 and the Chaser does not appear on home.

### 5.5 The record and the close

![Wall of days](crew-B/07-wall.png)

The record has no crew: the wall is the payoff of section 3 (every unit was once four parts and a closing
face). At the close, the same wall is complete and the Closer sleeps on the top course beside today's unit:
"site closed for the night", without a word. Copy in that section is `COPY.md` 12 as written.

### 5.6 Footer

![Footer](crew-B/10-footer.png)

---

## 6. Omar's signature ideas, through B

| Idea | In B | Where |
| --- | --- | --- |
| **One-line factory drawing** | The clock in section 4 is one continuous ink line from 07:10 to the owner's evening. Faceless units ride the line into the course. No crew on it | Home, section 4 |
| **Sun-and-shading demo** | "Drag the day": a DialKit-style dial through one site's day; the sun moves, the wall's shadow turns, the crane-stopped band (11:00 to 14:00) sits on the track, the awake block on the wall looks toward the sun. Snaps to the sample day's five times. A fine, accurate demo; heavy for home | `/field` (sketch 08) |
| **Curtain wall** | Not used. It is Alunaut's signature, and the code transfer is not signed (`klarable/CLAUDE.md`) | |
| **Map of Egypt** | Not with the crew, and no plotted sites (surveillance read, BRIEF 9 "not for v1"). If Omar wants it, a plain outline in Who it's for with "Egypt only today" and the three work weeks as text | Optional, section 2 |
| **Real existing art** (Dia's paintings, Granola's hero art and footer video, stamps) | The crew never sits on borrowed art or photos except on the cream plate rule. A real painting or archival plate, if Omar says yes (BRIEF 10 option B), lives in its own frame with a mono credit. The "Report sent" stamp on the PDF is identity, not crew | Per art direction decision |

![Drag the day](crew-B/08-dial.png)

---

## 7. Checked against the canon

| Test | Pass? | Why |
| --- | --- | --- |
| 1 Charm at a glance | Yes | The closing face and the stomp; the hero block's gaze |
| 2 Grown-up | Yes, if R1 stays one second long | Product leads; crew absent from money, data, founders |
| 3 Ours | Yes | Report as a course, record as a wall: only Klarable owns this |
| 4 Not a copy | Yes | Rectangular masonry body, hole eyes; no ghost, no blob, no pills |
| 5 Simple | Yes | One body, colour only |
| 6 Good work | Yes | Pointing is a finishing pass; no cracks or chips; holes are labelled gaps, not damage |
| 7 Not watching | Watch R1 | Four faces only in one stage, for about a second, as a course of work |
| 8 Real context | Partly | The sketches sit on product UI and the wall; needs the Cairo wall photo behind the hero |
| 9 Crafted | Depends on build | The setting sequence must be tuned frame by frame |
| 10 Culturally safe | Yes | No gestures, no props, no symbols |

---

## 8. Risks and how to test them

- **R1 reads as "a game".** The live hero was read as "a kids' app" (t4). Test: a five-second test on the
  section 3 still and on the Sent frame with five owners or engineers; if more than one says "game", fall back
  to one member at a time.
- **The colour keys teach a code the reader does not need.** Test the PDF with and without the keys; if
  nobody uses them, drop R4.
- **Too much crew below the fold.** The crew audit (STRATEGY 5.7) counts at most one moving instance per scroll
  position. The bento sleeps by default.
- **Accuracy.** Every time, count and name in the sketches comes from `sample-day.ts` as written in STRATEGY
  5.1. "Delays stay open until closed" and "pump booked" are sample captions only until 5.2 confirms the
  feature.

---

## 9. Questions for Omar

1. **R1:** may the four members be side by side for about a second at Send, inside the section 3 stage only?
2. **R2:** do the members' jobs become report parts (Counter: manpower and equipment; Closer: work done, photos,
   sent by; Chaser: delays; Planner: tomorrow)?
3. **R3:** the "pointed shut" face at Send: keep, or a hard cut to a plain unit?
4. **Hero:** the Closer at 30 px on the wall's top course, eyes on the PDF: yes, or no crew above the fold?
5. **Bento:** members asleep in the tiles, or no crew in the bento?

## 10. Files

| File | What |
| --- | --- |
| `crew-B/01-cast.svg` | Character sheet: four members, parts, status lines, and today's unit |
| `crew-B/02-states.svg` | Expressions (shipped holes) and the setting sequence |
| `crew-B/03-hero.svg` | Hero at 1440: COPY.md 1.4, PDF on a wall strip, the Closer awake, today lowered |
| `crew-B/04-report-course.svg` | Section 3: the course, the member being lowered, the PDF row, the one-line clock |
| `crew-B/05-sent.svg` | The Sent moment in three frames |
| `crew-B/06-owner.svg` | Owner panel with the Chaser outside it |
| `crew-B/07-wall.svg` | Wall of days with the string line, and the close variant |
| `crew-B/08-dial.svg` | Drag the day, for `/field` |
| `crew-B/09-bento.svg` | Made for real sites, one member per tile |
| `crew-B/10-footer.svg` | Wordmark on one course, string line running on |
| `crew-B/gen.mjs`, `crew-B/render.mjs` | Generator (reads the shipped crew SVGs and wordmark) and the PNG renderer |
