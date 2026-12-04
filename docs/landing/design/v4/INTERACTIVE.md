# The interactive that replaces the crane

4 Dec 2026, branch `design/v4`. Reader: Omar first, then the report package (`PAGE.md` 10), which builds it inside
"What goes into a daily site report." (`PAGE.md` 5.3).

**How this file fits.** `PAGE.md` decides where things go and holds the shared decisions (its section 1). This file
specifies the one interactive that replaces the crane: what it is, why it won, its layout, states and timings, and
the events it sends to the crew. How the crew answer those events is in `CREW-LIFE.md` 8.9; this file does not
restate crew behaviour.

Inputs read: Omar's picks (`picks/2.webp` to `picks/10.webp`), his note on `picks/4.webp`, `synthesis/taste.md`,
`design/showpieces/hero-1-2.md` and `3-4-rest.md`, `research/taste/t2-alunaut-ideas.md`, `COPY.md` sections 5 and 6,
`design/CRITIQUE-OMAR.md`, lab A `components/lab-a/day.tsx`, live `components/v2/try.tsx`.

---

## 0. The point

1. **The pick: the day's course, inside Try it.** Try it already has the visitor change a sample report and press
   Send. Now each part they add ("Add to report", on the Manpower, Equipment, Delays and Photos tabs) is laid as a
   block in a short course beside the phone, and the phone's clock moves through the day. Send sets the four blocks
   into one light blue block: the day has become one report. The Closer then lays today's unit into the wall under
   the stage, which is the wall that grows down the page.
2. **The day is built once.** There is no second day stage in How it works and no second phone on the page. How it
   works keeps the steps in words and the PDF stack you click through (pick 5), which shows the report the visitor
   just built.
3. **It does not read as K-03.** No drawing of a building, no sun, no sheet frame around the stage, no slider or time
   buttons, no time axis along the bottom, no step sentence that changes under a picture. The phone sits on the left;
   the blocks carry part names, not times; the only clock is the phone's own. You make something with your hand
   (four parts, then one report) instead of scrubbing a time and watching a model change.
4. **It is Omar's own concept, played.** In `CRITIQUE-OMAR.md` he named "each report part is a block ... the four
   setting into today's Sky block at Send" as the crew concept that had been lost. Here the visitor does the setting.
5. **It is safe on product truth.** Every line comes from the shared report (`PAGE.md` 10.3) and `COPY.md` 5 and 6.
   No per-entry timestamps, no location, nothing tagged `CONFIRM`, and no new microcopy.

---

## 1. What the replacement has to do

| Must | Source |
| --- | --- |
| Interactive: the visitor's hand changes the model | Omar on 4.webp ("I like the fact that it's interactive"); taste 2.9 |
| More conceptually relevant: the daily site report, the day, the PDF, the wall | Omar on 4.webp |
| Not Alunaut, not K-03: no sun or shading, no building driven by time, no slider, no stage-left and phone-right with a caption and a time axis | Omar on 4.webp; `t2` 2.1 and 2.2; review of the first draft |
| The day built once; the phone fills once on the page | Review of the first draft |
| Feeds the wall that grows down the page | Omar, 4 Dec |
| The crew are characters with a part in it, never the ones who write the report | Omar, 4 Dec; crew A rule 2.3 |
| Representational motion only, nothing loops, the still teaches, reduced motion shows end states, phones first-class | taste 4.6 |
| No invented facts, no new copy | taste 4.10; `PAGE.md` 9 |

---

## 2. The candidates

| # | Candidate | What you do | Verdict |
| --- | --- | --- | --- |
| C1 | Lay the day, as its own stage in How it works | Lay five blocks from a pallet, 07:10 to 17:42, while a phone fills in | **Merged into Try it.** As its own stage it was K-03 again (stage left, phone right filling the same lines, step sentence under it, times along the bottom) and it filled a second phone on the page |
| C1' | **The day's course, in Try it** | Each "Add to report" lays a part as a block beside the phone; Send sets the four into one light blue block; the Closer lays today's unit into the wall | **Build** (section 4) |
| C2 | The day as a course of time buttons | Tap 07:10 to Month end; the phone shows that moment | No: the crane's mechanism (choose a time, see the state) cut into buttons |
| C3 | Trace it back from the PDF | Tap a PDF line; the day rewinds to when it was written | No: implies per-entry times, a `CONFIRM` item |
| C4 | The brick toss | The crew pass the day's block from site to owner to office | No: a factory line, and the crew deliver the work |
| C5 | Feed the crew | Drag report slips to the member who keeps them | No: reads as a game and as AI teammates. Its parts (feeding, the wrong-member toss, a loose unit to feed at the close) are not built anywhere |
| C6 | Plan, then proof | Drag tomorrow's plan onto the next evening | Later, for `/field`; needs a second sample day |
| C7 | Frame the work | A viewfinder over the Breitner drawing | No: treats the art as a photo; photo times are `CONFIRM` |
| C8 | Find the crane stop | A fake group chat against the report | No: chat cliché, close to WhatsApp's look |
| C9 | Five calls, or one screen | The owner's evening, calling sites | No: it is the owner section's job (key plan, Remind) |
| C10 | Stamp the day | Hold Send to stamp "Sent 17:42" | No: too small, and it would add a gesture to Send |

---

## 3. Ranking

Scored 1 to 5 against `synthesis/taste.md`: **Teach**, **Ours** (swap-the-name test and distance from Alunaut and
K-03), **Crew** (a real part, never doing the work), **True** (no `CONFIRM`), **Phone**, **Calm**, **Cost**
(5 = cheap). The sums are a check; the order is a judgement where they are close.

| Rank | Candidate | Teach | Ours | Crew | True | Phone | Calm | Cost | Sum |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | C1' The day's course, in Try it | 5 | 5 | 4 | 5 | 4 | 5 | 4 | 32 |
| 2 | C1 Lay the day, own stage | 5 | 2 | 5 | 5 | 4 | 3 | 3 | 27 |
| 3 | C2 Time buttons | 4 | 2 | 2 | 5 | 4 | 5 | 4 | 26 |
| 4 | C6 Plan, then proof | 3 | 4 | 2 | 4 | 4 | 5 | 4 | 26 |
| 5 | C3 Trace it back | 4 | 4 | 1 | 2 | 4 | 5 | 4 | 24 |
| 6 | C9 Five calls | 4 | 4 | 3 | 4 | 3 | 3 | 3 | 24 |
| 7 | C4 Brick toss | 3 | 3 | 4 | 4 | 3 | 3 | 3 | 23 |
| 8 | C10 Stamp the day | 2 | 4 | 2 | 4 | 5 | 5 | 5 | 27 |
| 9 | C5 Feed the crew | 2 | 3 | 3 | 4 | 4 | 2 | 3 | 21 |
| 10 | C8 Find the crane stop | 3 | 2 | 2 | 4 | 3 | 2 | 4 | 20 |
| 11 | C7 Frame the work | 2 | 2 | 1 | 1 | 4 | 4 | 5 | 19 |

C10 sums high but is a detail, not a replacement, so it ranks low.

**Honest risks of C1', and the answers.**

| Risk | Answer |
| --- | --- |
| Try it now does two jobs (what goes in a report, and the day) | They are one job: the parts are filled through the day. The clock on the phone is the only time cue; the course is about parts |
| A visitor who never taps sees no blocks laid | The still has two parts laid and two to go (4.2), so it teaches without a tap; the field list above and the steps below say it in words |
| The crew read as the ones writing the report | The phone writes every line, in Eng. Hany's name. The crew react to a part once it is laid and never touch the phone, the paper or the blocks of the course. Only the Closer lays a unit, and only today's unit into the wall, after Send |
| Two light blue things in view (today's unit and the Planner) | `CREW-LIFE.md` 1.4: the Planner stands at the far end of the course, never next to today's unit; the set block in the stage fades as today's unit lands in the wall, so one light blue unit remains |

---

## 4. The pick, specified: the day's course in Try it

### 4.1 Layout

**Desktop (1024 px and up).** In section 5.3 of `PAGE.md`, after the field list and the instruction "Try it: change
this sample report, then press Send.", the stage stands on band 3 (the section's wall, 4 courses). No panel, no
frame, white ground. The stage box is fixed in server HTML at 1200 x 640 px plus the band, so nothing shifts.

| Part | Place | Size |
| --- | --- | --- |
| Phone | Columns 1 to 4, standing on the band | Live `PhoneFrame`, 300 x 600 px: Tower B's report, the four tabs, the field, "Add to report", "Send as Eng. Hany", "Sample only. Nothing leaves this page." under it |
| Caption | Columns 6 to 11, level with the phone's top | `COPY.md` 5 "Filled in during the day. Change anything." in Plex Sans 22 / 30 px; under it, after Send, the live region "Report sent at 17:42." (`aria-live="polite"`) |
| The day's course | Columns 6 to 11, standing on the band's top course | Four units of 136 x 72 px (1.9:1), 6 px joints, left to right: Manpower, Equipment, Delays, Photos |
| Today's slot | In the band's top course, directly under the course's left end | One band unit (61 x 32), empty until Send |
| Crew | On the band and on laid units (below) | 56 px (`PAGE.md` 3) |

**Units.**

- An empty slot: a 1.5 px dashed outline in `--color-text-3` at 50%, its part name inside in Plex Mono 13 px.
- A laid unit: face `--color-wall`, bed `--color-wall-bed` (0.1 h along its foot), the part name on its face in Plex
  Mono 13 px `--color-text`. No eyes: only crew members have eyes.
- Delays: a 1.5 px `--color-accent-2` edge while its field holds a delay (the sample's does); a plain unit if the
  visitor clears it.
- The values (26 on site, the tower crane, the delay hours, the photos) live on the phone, never on the blocks.

**Crew places** (members per `PAGE.md` 3):

- Counter stands on the band at the course's left end, beside Manpower; it hops onto Manpower when that unit is laid
  and stays there.
- Chaser waits on the band left of the Counter; it hops onto Delays when that unit is laid.
- Closer waits on the band beside today's slot, between the phone and the course; it hops onto Photos when that unit
  is laid and back down at Send to lay today's unit.
- Planner sits on the band at the course's right end in its low rest stance, the farthest member from today's slot.

**The still (server HTML, no JavaScript, first paint).** Manpower and Equipment laid, Delays and Photos as outlined
slots; the Delays tab open on the phone with the sample delay ("Tower crane stopped by wind, 11:00 to 14:00") and
"Add to report"; the phone's clock at 10:20. Counter on the Manpower unit, Chaser beside the Delays slot, eyes on the
phone. In five seconds it reads as "a report built from parts, through the day".

### 4.2 States

| State | Trigger | Course | Phone | Crew event (`crewBus`) |
| --- | --- | --- | --- | --- |
| S0 | First paint | Manpower, Equipment laid | Delays tab, clock 10:20 | none |
| S1 | "Add to report" on Delays | Delays laid | Clock 11:00; Photos tab opens | `part-added: delays` |
| S2 | "Add to report" on Photos | Photos laid | Clock 13:30; Send highlighted | `part-added: photos` |
| Any | "Add to report" on Manpower or Equipment again (after an edit) | That unit is relaid (lifted 6 px and lowered) | Clock unchanged | `part-added: manpower` or `equipment` |
| S3 | "Send as Eng. Hany" | Unlaid parts lay first; then the four set into one light blue block | "Report sent. 17:42", clock 17:42 | `sent` |
| S4 | The set is done and the crew's celebration has played | The set block fades as the Closer lays today's unit into the band's slot; the course shows four empty slots again (tomorrow) | Sent screen | the lay (`CREW-LIFE.md` 8.11) |
| Reset | "Start again" | Back to S0 in one motion; the band's slot empties | S0 | none |

Tabs can be opened in any order; a part is laid when its "Add to report" is pressed. Send works at any time. Every
change writes the shared report store, so the stack in How it works shows what the visitor built.

The phone never shows a time against an individual entry. The clock in its status bar is the phone's clock at that
moment and the delay hours are what the engineer typed. Only "Sent by Eng. Hany, 17:42" is a recorded time.

### 4.3 Timings and easing

Tokens: `--ease-set` cubic-bezier(0.22, 1, 0.36, 1), `--ease-lay` cubic-bezier(0.5, 0, 0.1, 1), `--ease-move`
cubic-bezier(0.65, 0, 0.25, 1), `--ease-lift` cubic-bezier(0.4, 0, 1, 1). Blocks never overshoot; only the crew
spring, and their numbers are in `CREW-LIFE.md`.

| Beat | Duration | Easing | Detail |
| --- | --- | --- | --- |
| Button press | 90 ms | `--ease-set` | scale 0.97 and back |
| A part is laid | 420 ms | `--ease-lay` | From 24 px above its slot, opacity 0 to 1 over the first 160 ms, level all the way |
| Phone line appears | 900 ms | ease-out | The new line at 55% opacity drying to 100%, starting when the unit touches. Values swap, never count up |
| Phone clock | 0 ms | none | Swaps when the unit touches |
| Send: unlaid parts | 120 ms each | `--ease-lay` | Laid in order before the set |
| Send: pause | 240 ms | | So the eye sees four blocks first |
| Send: joints close | 360 ms | `--ease-move` | The four slide together toward the course's left end (transforms only) |
| Send: four become one | 420 ms | `--ease-lay` | The closed run scales on x to one unit width at the left end; the four faces fade out over the first 160 ms while one light blue face (`--color-brand`, "17:42" in Mono) fades in. The `sent` event fires on the last frame |
| Crew celebration | about 1.7 s | `CREW-LIFE.md` 8.9 | Burst, "Sent it.", the Closer's stomp |
| Today's unit into the wall | 420 ms | `--ease-lay` | `CREW-LIFE.md` 8.11; the set block fades out over the same 420 ms; the empty slots of the course fade back in over 240 ms after |
| Start again | 160 ms out, 240 ms in | `--ease-lift`, then `--ease-set` | Everything returns to S0 together, no stagger |

A tap during any beat jumps that beat to its end state within 160 ms and starts the next. Nothing plays without a
tap, and nothing loops.

### 4.4 Input

| Input | Result |
| --- | --- |
| Phone tabs, fields, "Add to report", "Send as Eng. Hany", "Start again" | Real `<button>`s and inputs, keyboard and screen-reader ready. They do everything |
| Tap or click a laid unit | The phone opens that part's tab |
| Tap an empty slot | The phone opens that part's tab |
| Crew | Pet and poke at any time (`CREW-LIFE.md`); crew input never changes the report |
| Touch | `touch-action: pan-y` on the stage, so the page always scrolls. No drag anywhere in the stage |

### 4.5 Reduced motion

- Each lay is instant; the phone line appears at full ink; the clock swaps.
- Send is an instant swap from four blocks to one light blue block, then to today's unit in the band and four empty
  slots.
- The crew show their end faces (`CREW-LIFE.md` 10.3).

### 4.6 Phone (390 x 844; check 360 x 640)

- The phone mock at 240 px wide (scaled), full width minus gutter around it, then the course under it in one row:
  four units of 80 x 42 px, 4 px joints, part names in Mono 11 px on the face; then band 3 with today's slot under
  the course's left end.
- Crew at 44 px: only the member who owns the open tab stands on the band by the course (Counter for Manpower and
  Equipment, Chaser for Delays, Closer for Photos); at Send the Closer is there to lay today's unit.
- The caption above the phone; the live region under the course.
- Stage height reserved per breakpoint before hydration; it never changes between states.

### 4.7 Accessibility and words

- The course and the crew are `aria-hidden`; the phone's controls carry everything. The stage keeps `COPY.md`'s
  aria-label pattern for the phone.
- Focus ring on every control: 2 px `--color-link`, 2 px offset.
- Words: only `COPY.md` 5 (tabs, "Add to report", "Send as Eng. Hany", "Sample only. Nothing leaves this page.",
  "Report sent. 17:42", "Filled in during the day. Change anything.", "Start again", "Sent it."). The live region
  after Send is cut to "Report sent at 17:42." because no PDF stands beside the phone any more (`PAGE.md` 9).

### 4.8 Engineering

- In the report package (`PAGE.md` 10): `components/v4/report/try-it.tsx` (the stage), `day-course.tsx` (the
  course), `phone.tsx` (ported from live `components/v2/try.tsx` and `mocks.tsx`), one client island hydrated one
  viewport early. One pure view, `courseView(report)`, renders both the server still and the island.
- Reads and writes the foundation's report store; draws units from the foundation's `wall.ts`; places today's unit
  with `useWall().fill("report")`; sends crew events through `crewBus`.
- Transforms and opacity only; `contain: layout paint` on the stage. No View Transitions (if one is ever added,
  `::view-transition-group(root) { animation: none; }` so the page does not crossfade).
- Checks: frames at 1440, 1366 x 768, 390 and 360 for S0, S2 and S4; no frame over 16.7 ms during a lay at 4x CPU
  throttle; INP under 200 ms; reduced-motion screenshots equal the end states; `check-sample.mjs` passes for every
  phone line.

### 4.9 Tests before Omar sees it built

| Test | Pass |
| --- | --- |
| Frame of S0 and S3 next to `picks/4.webp` | Omar says it does not read as the crane demo |
| Five-second still test (S0), 5 strangers | 4 of 5 say "a report built from parts during the day" or close |
| "Who writes the report?" after playing | Nobody says the characters do |
| Taps: how far people get unprompted | Most press Send |

---

## 5. Questions for Omar

| # | Question | Default until answered |
| --- | --- | --- |
| I1 | The day's course inside Try it replaces the crane? | Yes |
| I2 | Members hop onto their laid part, or only watch from the band? | Hop on |
