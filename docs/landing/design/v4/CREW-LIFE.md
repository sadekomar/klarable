# The living crew

The crew's behaviour spec for the v4 home page, written to Omar's picks of 4 Dec: "the mascots need to be important
too. think of them as characters, interactive like a cute pet video game, allow you to pet them etc. they should
feel alive."

**How this file fits.** `PAGE.md` decides where the crew appears and how big (its section 3 is the only placement
table) and holds the decisions the three v4 files share (its section 1). This file decides how the crew looks,
moves and answers, and every crew number lives here. `INTERACTIVE.md` says which page events the day's course sends;
the crew's answers to them are in 8.9 below.

Sketches: `crew-life/states.png` (twelve v1 states, four later ones), `crew-life/cast.png` (the four at rest) and
`frames/crew-body.png` (the chosen body next to the live crew and `picks/9.webp`). Rebuild with
`node crew-life/gen.mjs` and `node frames/gen.mjs && frames/shoot.sh`. Every number is a starting value for the
tuning panel (section 12).

![States](crew-life/states.png)

---

## 0. The point

1. **They are pets with a job.** Four concrete blocks who care about one thing: today's report going into the wall.
   No hunger meters, no guilt, no dying.
2. **Alive means four things, in this order:** they answer you within one frame, they do small things on their own,
   you can tell them apart in five seconds, and they notice each other.
3. **Small first.** v1 ships a short list of behaviours (section 4) that make them feel alive without making the
   page read as a kids' app. The rest is built behind the tuning panel and ships only if Omar asks.
4. **The page is never held hostage.** No sound, nothing over text, no scroll capture, no copy from the crew except
   the approved "Sent it.", and all autonomous motion stops 5 s after the last input.

---

## 1. Body and colour

### 1.1 The body

The brand's 2D block, the one in `brand/handoff/crew/` ("the 2D mascots that we settled on"): drawn once in
`crew.py`, 1.90:1, top corners 0.20 H, foot corners 0.08 H, two tall arched eye holes cut through the body (0.38 by
0.54 H, gap 0.10 H, flat lid line at 0.18 H) so the page shows through, plain round ink pupils (r 0.1045 H, centred
at rest), and a mortar bed of 0.10 H. Crew v3's pier, kerb and lintel, and their 3D sides, are not used.
`frames/crew-body.png` shows both bodies next to `picks/9.webp`; B is chosen.

### 1.2 The colours

The live site's ("the colour palette we already have"):

| Member | Colour | Token |
| --- | --- | --- |
| Closer | deep blue `#2D6AA3` | `--crew-closer` (sky-700) |
| Counter | sun `#F3B23E` | `--crew-counter` (sun-300) |
| Chaser | coral `#C45439` | `--crew-chaser` (coral-600) |
| Planner | light blue `#7AB3E0` | `--crew-planner` (sky-400), as on the live site |

Bed `--color-wall-bed` (`#CBD3DE`), the wall's own mortar. Pupils `--color-text` (`#1D2B45`). No other colour.

### 1.3 Told apart by stance and timing, not only colour

One body would fail a silhouette test if colour were all that differed. Each member also stands its own way at rest
(`crew-life/cast.png`) and moves on its own springs (section 3):

| Member | Rest stance |
| --- | --- |
| Closer | Square on its bed, pupils centred |
| Counter | Stands tall (sy 1.035 about the foot), pupils a little up (py -0.03 H) |
| Chaser | Leans forward 3° onto its leading foot corner, pupils toward where it is heading |
| Planner | Sits low (sy 0.96), lids a third down (0.32), pupils low |

### 1.4 The Planner and today's unit

Today's unit is light blue too. They are told apart by shape and place, not by changing anyone's colour: today's unit
has wall corners and no eyes, and it is always the last laid unit of a top course; the Planner is a
character with eyes and soft top corners, and it never stands on today's unit or on either unit next to it. Stages
place the Planner first, away from the slot.

---

## 2. What makes a virtual pet feel alive, and what we take

| Source | What makes it work | What we take (v1) | Later, or never |
| --- | --- | --- | --- |
| Tamagotchi | Needs on a clock | Nothing on a clock | Hunger, sickness, guilt: never |
| Neko Atsume | You catch them in candid moments | Small idle beats, falling asleep | Collecting: never |
| Animal Crossing villagers | Consistent personalities; they react to each other | Four temperaments with their own springs; they look at each other | Memory of past visits: never |
| Duolingo's world characters | Fast reactions; faces that act | Every input answered within one frame; faces carry the acting | Nagging copy: never |
| Clippy, done right | Present, never in the way | Never over text, no bubbles but "Sent it.", sleeps when ignored | |
| Shimeji, eSheep | Picked up, dropped, landing | | Pick-up and throw: later, behind the panel |
| Luxo Jr. | Personality from timing alone | Springs, anticipation, squash | |
| The 12 principles | Squash, anticipation, follow-through | Crouch before every hop, held squash on landing, eyes lead the body | Rubbery deformation: never; concrete squashes at most 18% on impact |
| Heider and Simmel (1944) | Shapes that move contingently on each other read as alive | Glances between members, the look at a poked neighbour | |

Three rules: **contingency first** (a press changes the block in the same frame), **autonomy, then rest** (they act a
little on their own, then go still, then sleep), **consistency** (each member always reacts like itself).

---

## 3. The cast

![Cast](crew-life/cast.png)

| | Closer | Counter | Chaser | Planner |
| --- | --- | --- | --- | --- |
| Colour | deep blue | sun | coral | light blue |
| Part of the report | Photos, the send | Manpower, equipment | Delays, late sites | Tomorrow's plan |
| Temperament | Steady, proud | Eager, quick | Restless, keen | Dreamy, slow |
| Body spring (w, z) | 9, 0.80 | 13, 0.70 | 15, 0.65 | 8, 0.90 |
| Pupil spring (w, z) | 22, 0.85 | 28, 0.75 | 30, 0.70 | 18, 0.90 |
| Idle beat | Looks from you to the work and back, a 2° roll | Pupils tick left to right in three steps (counting) | A shuffle: x 0.08 H, decaying over 1.6 s | Looks up and to the right, lids half down |
| Idle faces | pleased, focused | surprised, pleased | determined, focused | drowsy, pleased |
| Order of falling asleep | second | last | third | first |
| Signature | The stomp at Send | One dip per person added | The nudge toward a late site | Dozes first, wakes slowest |

The names stay internal (`synthesis/taste.md` 4.7). They never appear on home.

---

## 4. What ships in v1, and what waits

**v1** (the page's crew, everywhere `PAGE.md` 3 places them):

1. Breathing and blinks.
2. Gaze: following the pointer, looking at the work, glancing at each other.
3. The invitation (8.2).
4. Pet (8.3).
5. Poke, with the escalation and the huff (8.4).
6. Neighbours noticing (8.5).
7. Sleep and wake (8.6), with the hero's quiet start (8.7).
8. The flick startle (8.8).
9. Page events: a part added, the Send celebration, Remind (8.9).

**Later, behind the tuning panel** (built only if Omar asks after seeing v1; not in the production bundle): pick-up,
dangle and throw; landing, dizzy and homing; stacking; cartwheels; tickling and the Chaser's "revenge"; jealousy;
contagious yawns; mood within a visit; the scroll lift band; sound; keyboard play. Feeding report rows to the crew
is not built at all (`INTERACTIVE.md` 2, C5).

---

## 5. The engine

A new engine in `components/v4/crew/` (the crew package in `PAGE.md` 10), ported from `crew3/stage.tsx`. `crew3`
stays untouched for the live site until v4 ships.

| Kept from crew3 | Value |
| --- | --- |
| Fixed physics step | 1/120 s, frame delta clamped at 100 ms |
| Spring | `v += (-2 z w v - w² (x - t)) dt` |
| Gravity | G = 14 H/s² |
| Hop | crouch 120 ms at sy 0.94, take-off sy 1.06, v0 = sqrt(2 G h), queued if asked mid-air |
| Landing | sy = max(0.82, 1 - 0.031 v), held 60 ms if v > 2.5 H/s, else 1/30 s; then sy spring w 26, z 0.7 |
| Blink | close 95 ms, hold 33 ms, open 132 ms; next in 2.8 to 6.0 s; about one in three a double, 220 ms later; never during a hop or a happy face; a blink fires before any glance that moves the gaze more than 0.6 |
| Breathing | sy = 1 + 0.014 sin(2π t / (3200 + 450 i)) ms, about the foot |
| Glances | Every 1.0 to 3.2 s while the pointer is idle: 40% at another member, 22% straight ahead, else a wander |
| Face springs | lid, cheek and eye scale on w 18, z 0.55 |

| Changed | From | To | Why |
| --- | --- | --- | --- |
| Body | Extruded 3D profile rebuilt every frame | The static brand body | 2D is the settled body; no per-frame paths |
| Yaw, pitch | Springs that turn the solid | Gone. Gaze is pupils only, plus a roll of up to 3° toward the target | Image plane |
| Expressions | Eye holes reshaped point by point | Lids and cheeks are body-coloured shapes clipped to each hole, moved by `translateY`; pupils are circles moved by `translate` | Transforms only |
| Ticker | One rAF per stage | One rAF for the page, stopped when everything is settled | Zero rAF at rest |

### 5.1 The DOM, built for 60 fps

- Each member is an HTML wrapper (`<span class="crew-m">`) holding its own small inline `<svg>` sized to the member,
  never one stage-wide SVG. The body's x, y, roll and sy are one CSS `transform` on the wrapper, with
  `transform-origin` at the foot, so the compositor moves it without repainting the stage.
- Inside the small SVG only the face changes: pupils, lids and cheeks, each by `transform`.
- Particles and scripted beats (the sparkle, the burst, the "Sent it." bubble, the lay of today's unit) are HTML
  elements animated with WAAPI or CSS keyframes on `transform` and `opacity`, never per-frame JavaScript in an SVG.
- At most 12 nodes per member. One pool of 8 particle elements per page. No filters, blur or shadows.
- `will-change: transform` only on a member mid-hop, removed on landing.

### 5.2 Layers per member

```
  body      x, y, roll, sy        springs (CSS transform on the wrapper)
  pupils    px, py                spring, leads the body by 60 ms
  lids      lidL, lidR            face spring (per eye, for waking)
  cheeks    cheek                 face spring
  scale     eye scale             face spring (surprise)
  blink     0..1                  own clock
```

**Eyes lead the body.** Gaze-driven body targets read the pupil target from 60 ms earlier (an 8-entry ring buffer at
120 Hz). Pupil travel: x at most 0.075 H, y at most 0.09 H. From the pointer, as crew3: `gx = dx / (|dx| + 0.18
innerWidth)`, `gy = dy / (|dy| + 0.22 innerHeight)`.

**One honest shortcut.** In the brand files lids and cheeks are cut into the hole. In the engine they are drawn in the
body colour over the hole and clipped to it. On the white page it looks identical, and it is what lets a face change
cost two transforms.

---

## 6. The state machine (v1)

Gaze, blink and breathing run under every state unless the state says otherwise.

```
            pointer within 200 px                       5 s no input
  AWAKE ---------------------------> ATTENTIVE         AWAKE ---------> STILL (awake, no idle motion)
    ^  <--- pointer leaves / 2.6 s still                                  |  12 s no input
    |                                                                     v
    |                                                                  DROWSY --- 30 s no input ---> ASLEEP
    |                                                                     |                              |
    +------------------------------------ WAKING (700 ms) <--------------+------ any input in view -----+
    |
    |  press on a body: same-frame squash, then classify (section 7)
    +--> POKED(n) --> AWAKE          +--> PETTED --> AWAKE (pleased)
    |
    |  scripted, from page events (8.9); a poke or pet during one is ignored except for the same-frame squash
    +--> CELEBRATING (Send) --> AWAKE     REACTING (part added, Remind) --> AWAKE     STARTLED (flick) --> AWAKE
```

Priority when two triggers land in one tick: CELEBRATING > PETTED > POKED > REACTING > STARTLED > WAKING > ATTENTIVE >
AWAKE > STILL > DROWSY > ASLEEP.

---

## 7. Telling the gestures apart (v1)

One recognizer per page: `pointerdown` on a body, `pointermove` (passive) for hover strokes.

| Input | Rule | Result |
| --- | --- | --- |
| Any press | Same frame: sy target 0.98 about the foot, eye scale 1.04, pupils snap toward the press point | The block feels the touch before it knows what it is |
| Tap or click | Up within 220 ms, moved under 6 px | Poke |
| Stroke, fine pointer (hover or pressed) | Two or more x reversals within 900 ms, each run at least 8 px, speed 80 to 600 px/s, over the top half of the body | Pet, until 400 ms after the last stroke |
| Press and hold, fine pointer | 300 ms with under 6 px of movement | Pet, while held |
| Press and hold, touch | 300 ms with under 8 px of movement arms the pet. After that, holding still or rubbing in any direction keeps petting until the finger lifts | Pet |
| Touch moving before 300 ms | 8 px or more before the hold arms | Released to the browser: the page scrolls as normal |
| Fine pointer near a body | Within 200 px | Attentive: gaze, roll toward it |

**Touch details.** Bodies set `touch-action: pan-y`, `user-select: none` and `-webkit-touch-callout: none`, and call
`preventDefault()` on `contextmenu` (Android's long-press menu; `-webkit-touch-callout` covers only iOS). Once the
300 ms hold has armed, a non-passive `touchmove` listener on that body calls `preventDefault()` for the rest of that
touch, so rubbing does not scroll the page; before the hold arms it prevents nothing. The page keeps its scroll, its
text selection and its link menus everywhere off the bodies.

**There is no pick-up in v1,** on any pointer. When pick-up is built behind the panel, it follows these rules so it
never steals a pet: on a fine pointer, an x reversal before 14 px of net travel is a pet, and a lift starts only on 14
px of net travel or an upward move of 8 px; on touch there is no pick-up at all.

---

## 8. Behaviours (v1)

H is the member's visual height on screen. Times in ms unless marked.

### 8.1 Gaze

- **Pointer (fine).** Within 200 px: pupils track on the pupil spring; the body rolls up to 3° toward the pointer.
  Beyond 200 px: eyes only, at half travel; they return to their own glances 2.6 s after the pointer stops.
- **Finger (touch).** They look at each touch point during the touch and for 1.2 s after.
- **The work.** A `look` event (a PDF tab, Remind, a Try-it field, the phone) turns the nearest member's eyes to it
  for 1.2 s, with a blink first.
- **Each other.** 40% of idle glances go to another member, who glances back 30% of the time after 300 ms.
- **Never at the reader through text.** Gaze targets are clamped so pupils never point into a heading beside the
  block; they point at the product object instead.

### 8.2 The invitation

People need to find out that the crew can be petted without being told.

- **Fine pointer.** The first time in a visit that the pointer comes within 200 px of any member, the nearest one
  leans toward it and nuzzles: roll 3° toward the pointer (spring w 6, z 0.9), two small bobs of 0.03 H 160 apart,
  cheeks up to 0.3, then attentive. Over a body the cursor is `grab`.
- **Touch.** The first poke's hop is the invitation: a slightly bigger hop (0.28 H instead of 0.24 H) and a pleased
  face held 1200.
- Once per visit (`k-crew.invited`, 8.10).

### 8.3 Petting

| t (ms) | What |
| --- | --- |
| 0 | Pupils drift up toward the hand (py -0.03 H) |
| 0 to 180 | Eyes close happily: lid 0.30, cheek 0.64, pupils hidden (the arches in `states.png`) |
| 120 | Leans into the hand: roll 3° toward the pointer's side (w 6, z 0.9); sy target 0.985 |
| 300 on | Purr: sy += 0.008 sin(2π 11 t), x += 0.004 H sin(2π 7 t), faded in over 400 |
| release | Eyes open slowly (400) to pleased, held 1200; a sigh, sy 1.02 to 1 over 500; then one sun sparkle |

**The sparkle.** The live site's four-point star (`components/v2/props.tsx`, `Prop kind="sparkle"`), sun-300, 0.22 H,
rises 0.4 H from the top corner nearest the hand over 900 and fades in the last 300. At most one per member every 4 s.
It is the only prop on the page; no hearts, no dust, no emoji.

### 8.4 Poking (escalation in a 2 s window)

| n | Face | Body | Others |
| --- | --- | --- | --- |
| 1 | surprised 260, then pleased 900 | Crouch 130 at sy 0.88, hop 0.24 H, take-off sy 1.10, a 60°/s roll impulse away from the tap side | Look at it (70 ms plus 60 ms stagger), surprised 260 |
| 2 | happy 1200 | Crouch 120 at 0.86, hop 0.30 H, take-off 1.12 | The same, smaller |
| 3 | happy 1500 | Crouch 150 at 0.84, hop 0.42 H, take-off 1.14, lands square | Follow it with their eyes; each does a 0.08 H hop on its landing, 80 apart |
| 4 and on | determined 1200: the huff | No hop: sy 0.96, pupils turned away (px 0.07 H), x 0.04 H away | |
| after | Forgives: one blink, pleased 600 | The window resets 2 s after the last poke | |

The huff is the boundary that gives the pet a self. It is never sad and never longer than 1.2 s.

### 8.5 Neighbours notice

- A member poked or petted: the others in its stage look at it (8.4).
- Poked or petted three times within 6 s: the nearest neighbour does one small sympathetic hop (0.08 H).
- A member falls asleep: its nearest neighbour, if awake, glances at it once.

### 8.6 Idle, still, drowsy, asleep, waking

One set of values for every member and every stage. "Input" is any pointer move, touch, scroll or key press on the
page while the stage is in view.

| After the last input | What |
| --- | --- |
| 0 to 5 s | Awake: breathing, blinks, glances, one idle beat every 4 to 7 s (only once the pointer has been still 2.6 s) |
| 5 s | Still: breathing, beats and glances stop (WCAG 2.2.2); blinks continue |
| 12 s | Drowsy: lids 0.58 over 600, one slow blink (520) |
| 30 s | Asleep: lids 0.88 over 600, slump to sy 0.97, roll 2° toward the nearest neighbour; then nothing moves |

- Members drop off 400 ms apart in the order of section 3 (Planner, Closer, Chaser, Counter).
- When every member of a stage is asleep, the stage stops its rAF.
- **Waking** (700): the eye nearer the pointer opens first (lid 0.2 in 180), the other at 220, a stretch (sy 1.05 for
  260) at 300, a double blink at 600, attentive at 700. Woken by a poke instead: a 0.2 H jump, surprised 400, then
  pleased.
- Wakes on: pointer within 160 px, a tap on it, scroll in view over 400 px/s, or the visitor returning to the tab.
- **The close** starts asleep (`start="asleep"`) and wakes the same way; after that it follows the same timers.

### 8.7 The hero's quiet start

For the first 6 s after first paint, hero members only breathe and blink: no idle beats, glances, faces or scenes,
whatever the input, so the headline and the PDF are read first. Direct answers to the visitor's own touch (the
same-frame squash, a pet, a poke, the invitation) are never held back.

### 8.8 Scroll, and the one line of speech

- **Flick.** Scroll over 2500 px/s with a stage in view: STARTLED, surprised (eye scale 1.16), crouch to 0.9; 150 after
  the scroll stops, a sigh (sy 1.03 to 1 over 400) and a double blink. Slower scrolling does nothing to the bodies
  (it only counts as input).
- **Speech.** The crew never speaks, except the approved "Sent it." bubble at the one Send (8.9; `COPY.md` 5, T5).

### 8.9 Page events

Sections emit events (`crewBus` in `PAGE.md` 10.3); the stage answers. Each is a scripted beat that cannot be
interrupted by a poke or pet beyond the same-frame squash.

| Event | Who | What (ms) |
| --- | --- | --- |
| `part-added`: manpower | Counter | One 0.10 H hop per trade row that changed, 160 apart, eyes ticking toward the phone; then pleased 900 |
| `part-added`: equipment | Counter | One 0.10 H hop, pleased 900 |
| `part-added`: delays | Chaser | Worried 900 while the field holds a delay; relieved (one 0.12 H hop, happy 900) if the visitor cleared it |
| `part-added`: photos | Closer | A small nod (sy 0.96, 90 down, 130 up), pleased 900 |
| `sent` (Try it, big version once per visit) | All four | 0: all look at the course. 0: Counter, Chaser and Planner hop in turn, 90 apart (0.32 H, happy 1700). 270: the Closer crouches (sy 0.94, 90), hops 0.18 H (180 up), lands at sy 0.92 held 60, settles 320: the stomp. 600: the burst behind the Closer (strokes in sun, coral, deep blue and `--color-text-3`, drawn out 240, gone by 700; never light blue) and the "Sent it." bubble beside it (pop 0 to 1.06 to 1 over 240, held 1400, fade 200). 1700: everyone pleased, then back to awake |
| `sent`, again in the same visit | All four | One hop each, 90 apart; no burst, no bubble |
| `remind` | Chaser | Crouch and a 0.12 H hop toward the late site (360), then worried, eyes on it |
| `reminded` (Maadi sent, 18:52) | Chaser | Relieved: one 0.12 H hop, happy 900; then it steps to the band's empty slot and lays today's unit (8.11) |
| `look` | Nearest member | 8.1 |

### 8.10 Memory for this visit

`sessionStorage`, key `k-crew`, every read and write in try/catch; with storage blocked everything works and nothing
is remembered.

```json
{ "v": 1, "invited": true, "sentBig": true }
```

- `invited`: the invitation has played (8.2).
- `sentBig`: the big Send has played (8.9).
- Nothing else is stored. Nothing leaves the browser or reaches analytics. It ends with the tab.

### 8.11 Laying today's unit into the wall

Only when the visitor caused it: Send (in Try it, `INTERACTIVE.md` 4.3) and Remind (`PAGE.md` 5.5). Every other
course on the page is laid without crew (`PAGE.md` 4).

- The member tips toward the slot (roll 8°, 160).
- Today's unit is lowered into the slot: 420, `--ease-lay`, a 24 px drop, no overshoot.
- The member taps it twice with small hops (0.04 H, at 0 and 180), then looks pleased (900).
- The previous light blue unit in view cures to `--color-wall` over 360 on the frame the new one touches.

---

## 9. Where they appear

`PAGE.md` section 3. In short: the hero, Try it, the owner's key plan (outside the drawing) and the close. Never in
the bento cards, the PDF stack, the record, the art, pricing, your data, the founders or the questions.

---

## 10. Guardrails

### 10.1 Never block reading

- Stages reserve their boxes in server HTML. Nothing shifts when the crew wakes or hops.
- Only the bodies take pointer events; the stage box is `pointer-events: none`.
- No bubbles but "Sent it.", no tooltips, no modal, no focus stealing, no scroll capture.
- Idle beats pause while text is selected or a form field has focus.

### 10.2 Sound

None.

### 10.3 Reduced motion (`prefers-reduced-motion: reduce`)

| Behaviour | Instead |
| --- | --- |
| Breathing, idle beats, glances | None. Neutral, pupils centred; one blink when the stage enters view |
| Gaze | Pupils jump to the pointer side (left, centre, right) with no spring, at most four changes a second |
| Invitation | Pleased face for 900, no lean |
| Pet | Happy-closed face while petted; one still sparkle at release, no rise |
| Poke | Pleased face for 900, no hop |
| Sleep | Drowsy and asleep faces swap in at the same times |
| Flick | Nothing |
| Sent | The end state: today's unit set, "Report sent. 17:42", the "Sent it." bubble shown without a pop, the Closer pleased |
| Remind | The end state: the slot filled, the Chaser pleased |

### 10.4 Accessibility

- The crew is decoration. Every stage is `aria-hidden="true"`, bodies take no focus and have no tab stop, and there
  are no live announcements for play. The page reads the same with the crew removed, and everything that matters
  (Add to report, Send, Remind, the PDF tabs) is a real button.
- **Touch targets.** A body's hit area is at least 44 x 44 px: a member drawn smaller than 44 px gets a transparent
  pad (a `::before` on the wrapper) up to 44 x 44, centred on the body. Pads keep at least 8 px clear of every link and
  button; where they cannot, the pad shrinks on that side.

### 10.5 WCAG 2.2.2

Autonomous motion stops within 5 s of the last input (8.6), so no pause control is needed and none ships.

---

## 11. Loading and performance

Target devices: Galaxy A15 or A25, Redmi Note 12 (the `DIRECTIONS.md` real-device rule).

- **Server HTML first.** Every member is server-rendered as its static body (`CrewBody`) in its rest stance, so the
  crew costs nothing for LCP.
- **An answer before the engine.** The server HTML carries a CSS-only press response: `:active` scales the wrapper
  to 0.98 about the foot (100 ms), and `:hover` on a fine pointer nudges the pupils 0.03 H toward the centre of the
  page. Until the engine hydrates, a small inline listener records the first gesture on a body (type, point, time);
  the engine replays it on start if it is under 600 ms old.
- **The engine** loads on the first pointer move within 300 px of a stage, the first touch on a body, or in idle time
  1.5 s after load, whichever comes first. Budget about 20 KB gzipped (crew3 alone is 38 KB of source); measure it in
  CI and fail above 24 KB.
- **One ticker.** A single rAF for every stage, running only while a spring is unsettled (|x - t| or |v| above 0.001)
  or a beat is due within 16 ms; later beats go on a timer. At rest there is no rAF. Off-screen stages freeze
  (IntersectionObserver, 200 px margin); at most two stages run at once.
- **Per frame, per member:** one wrapper `transform`, up to six face transforms, values rounded to 0.01 and written
  only when they change. No path strings, no layout reads in the loop; stage rects are cached and refreshed on scroll
  and resize at most once a frame.
- **Budgets:** script per frame 1.0 ms or less for four members on a Galaxy A15; no frame over 16.7 ms during a pet or
  a hop; no long task over 50 ms at hydration; zero rAF callbacks 1 s after the last member sleeps; INP under 200 ms
  on a body.

---

## 12. Tuning panel and tests

**Panel** (`?tune`, dev builds only, never in the production bundle). Sliders for each member's springs, hop heights,
squash limits, the pet thresholds and purr, the idle and sleep times, the flick threshold. A replay button for each
beat, "copy values", values in the URL hash. The later behaviours (section 4) are built here first, switched off.

**Tests before Omar sees it:**

1. The hero five-second test (`PAGE.md` 5.1): the product first, then the crew. More than one in five saying "a game"
   or "for kids" drops the hero crew to the Closer alone.
2. Every gesture on a mouse, a trackpad, an iPhone and a mid Android: poke, stroke-pet, hold-pet, hold-and-rub pet.
3. With a finger on a block: the page still scrolls when the finger moves first, text still selects, links still
   long-press, and no Android context menu opens on a body.
4. Reduced motion: every row of 10.3.
5. Idle: all autonomous motion stops by 5 s; asleep by 30 s; zero rAF after.
6. The budgets in 11 on a real Galaxy A15 or Redmi Note 12.
7. Storage blocked (private window): no errors, everything works, the invitation may play again.

---

## 13. Questions for Omar

1. **Body.** `frames/crew-body.png`: B (the brand's 2D block in the live colours) is chosen. A instead?
2. **Later behaviours.** After v1, which of the later list (section 4) would you like to see first in the tuning
   panel?

---

## 14. Files

| File | What |
| --- | --- |
| `CREW-LIFE.md` | This spec |
| `crew-life/states.svg`, `.png` | Twelve v1 states (neutral, attentive, invitation, petted, poked once, the huff, drowsy, asleep, waking, startled, sent, worried) and four later ones (held, tickled, dizzy, landed) |
| `crew-life/cast.svg`, `.png` | The four in their rest stances on a course, today's unit under the Closer |
| `crew-life/gen.mjs` | The generator (body from `brand/handoff/crew/README.md`, colours from the live tokens) |
| `frames/crew-body.png` | The two bodies next to `picks/9.webp` |

The sketches are drawn in code from the brand's numbers. Nothing is image-model output. Sample data (17:42, Eng.
Hany, 26 on site) is the invented sample day from `STRATEGY.md` 5.1.
