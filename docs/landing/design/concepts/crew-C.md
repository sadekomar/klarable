# Crew concept C: the mark-maker

The most restrained of the three crew concepts. Written 4 Dec 2026 for the design phase on `design/v3`. Reader: Omar first, then whoever builds `/`.

Sketches: `crew-C/*.png` (sources `*.svg`; rebuild with `python3 build.py && node render.mjs` in that folder). Every crew figure in them is a shipped file from `brand/handoff/crew/svg/`, placed with `<use>`. Nothing is redrawn, recoloured or flipped.

---

## 0. The point first

1. **The idea: you see the work everywhere and the worker almost never.** Every brand mark on the page (today's Sky unit, the wall, the string line, the dashed slot for a late site, the send time) is something the crew made. The crew itself shows up only at the moment a mark is made, then rests.
2. **The concept behind it is the mason's mark.** Builders have long cut a small sign into the stone they dressed, so the work says who did it. Klarable's version of that sign is already in the product: "Sent by Eng. Hany, 17:42". That gives the crew a strong concept again (Omar's complaint about the current site): the crew makes the record, and the record gives the credit to the person who did the work. It does not watch anyone (canon 7, platform value 2).
3. **On the home page there is one body, the Closer, and it appears three times** (four if Remind is real): a 24 px block in the hero, the one Sent celebration, a glance at the late site in the owner section, and asleep on the footer course. It never appears in the same view twice, never speaks and never sits on data.
4. **Art and product lead.** The hero is the evening PDF on a short wall in front of a real Cairo wall photograph. The crew is the signature in the corner, the way a painter signs a canvas: small, exact, and part of the composition.
5. **It needs no new drawing.** Only shipped poses (focused, sent, pleased, neutral, drowsy) and shipped member files. Gaze comes from placing the block, not from new pupils, so the "new poses come only from Omar" rule holds.

---

## 1. Why C, against Omar's goals

| Goal | How C serves it |
| --- | --- |
| Reputable, professional | The identity and the product fill every first screen. A 55-year-old owner sees a report, a wall and a wordmark (canon 2). Fits `mascot-role.md` level 1 with no exceptions: hero crew 28 px or less, never on the owner panel, pricing, data or founders |
| Crafted, world-class | Few crew moments, each tuned to devouringdetails.com level: eyes lead the body, a 420 ms lay, one blink. Restraint is what Linear, Granola and Dia share |
| Playful in the details | Play lives in response, not decoration: the block lowers itself onto the course when you press Send, glances at the late site when you press Remind, and is asleep at the end of the page. A visitor who looks closely finds it; one who skims never feels sold to |
| Instant clarity | Nothing in the hero competes with the H1 and the PDF. The marks explain the product in their own right (one Sky unit = today's report), so the brand device and the message are the same thing |
| Search and AI | Nothing to crawl changes. Crew art is `alt=""` or a one-line state label; all claims sit in HTML text |

What C answers in the current site's critique: the mascot-focused hero goes, and the crew gets back the concept it lost (each report is a block, the days build a wall, the awake block is the one who laid today's unit; `synthesis/taste.md` 0.3).

**What C costs:** less charm in the first second (canon 1) than concepts A or B. Omar's 2 Dec line "the character leads the website" is not met; his later verdict on the result ("unclear and mascot-focused") is. If the five-second test (STRATEGY 11.2) shows the page reads cold, the hero block can grow to 28 px and gain one blink loop that stops in 5 s; nothing else in C needs to change.

---

## 2. A note on "stamp" and "seal"

Omar killed the stamp in run-through 1 (`brand/taste.md`, 30 Nov: "Stamp, board, level, letterfolk all killed"). That was a stamp-shaped character. C keeps that kill: **the crew is never a stamp, never a rubber stamp clip-art, never inked.** The crew makes marks; it is not one. The only seal in C is the "course seal" on the PDF (unit outline, send time, no face), and only if the product builds it (O14). No imitation of official seals (BRIEF 10).

---

## 3. Character sheet

Sketch: `crew-C/01-character-sheet.png`.

### 3.1 The body (unchanged from the brand)

- The wall's unit, 1.90 : 1, stone-400 face on a stone-500 bed 0.10 H deep, three flecks at 40 px and up.
- Eyes option 14, cut as see-through holes; plain round ink pupils, centred at rest, no highlight.
- Flat 2D. Never Sky (Sky is today's unit). No mouth, limbs, props, hard hat, gestures.
- Website colours: if Omar keeps the 2 Dec white-and-grey website (`globals.css`), the crew uses the site's grey stone tokens; the sketches use the brand's warm stone (`FINAL.md`). C works on either; one ground site-wide.

### 3.2 Who it is

| | |
| --- | --- |
| Name (internal) | The Closer. Names stay internal on home; shown only on `/about` |
| Job | Lays the day's unit when a report is sent. One job |
| Attitude | A colleague who nods. Dry, exact, a little proud of a day done. Never cheers, never sells, never explains the pitch |
| Voice | None. Klarable speaks beside it in plain words: "Report sent. 17:42." |
| Looks at | The work. Placement chooses the gaze: the shipped `focused` pose looks down and to the right, so the block always sits to the left of the thing it looks at |
| Never | On the PDF, the owner panel, price, data, founders, questions, errors. Never two in one view. Never the biggest thing on screen |

### 3.3 States used on the site (shipped files only)

| State file | Named state | Where | Size (body height) |
| --- | --- | --- | --- |
| `crew-focused.svg` | Watching today's unit land | Hero signature; Sent, as it arrives | 24 px hero; 56 to 72 px Sent |
| `crew-sent.svg` | The report went out (burst) | Sent, the lay | 56 to 72 px |
| `crew-pleased.svg` | Done | Sent at rest; owner section after the slot fills | 56 to 72 px; 32 px |
| `crew-neutral.svg` | Waiting | Owner section before Remind | 32 px |
| `crew-drowsy.svg` | Site closed for the night | Footer course | 32 px |

Not used on home: `thinking` (404 and empty states), `offline` (offline page).

### 3.4 The marks (each has a maker, none has a face)

This is what makes C a system and not just "less mascot". The marks are the brand's graphic language and appear far more often than the crew.

| Mark | Maker | What it means | Where it appears |
| --- | --- | --- | --- |
| The laid unit | Closer | Today's report. One Sky unit per view, the last unit in the top course | Hero strip, Sent, owner row, wall, footer |
| The string line | Planner | Tomorrow's plan, the course not yet laid. 1 px deep blue, slight sag, pinned at the wall's ends | Above the wall of days; along the footer course |
| The count | Counter | Manpower. Plex Mono figures in product objects ("26 on site"). Tally strokes only on stickers and `/about` | PDF, phone, owner rows |
| The dashed slot | Chaser | Not sent yet. Coral dashed outline, white inside; fills and lands Sky when the report comes in. The company's record, never a person's score | Owner panel; Sent frame 1 |
| The course seal | Closer | The report is sent. Unit outline with the send time and date, no face | On the PDF, **only if O14 is built**; off every mock until then |
| The send line | (the engineer) | "Sent by Eng. Hany, 17:42". The human mark the crew exists to protect | PDF, how-it-works step 3 |

The founders' real scanned signatures at the close (BRIEF signature idea 16) belong to the same family: people sign their work. They are real ink, not crew art.

---

## 4. Section roles

Page order and copy from `COPY.md`; stages from STRATEGY 5.5. Sketch of the whole map: `crew-C/07-page-map.png`.

| # | Section | Crew | Mark | Art leads with |
| --- | --- | --- | --- | --- |
| 1 | Hero | 24 px Closer, focused, laid on the top course of the strip where it runs off the photo onto the page | Today's Sky unit lowered onto the strip (the only hero motion) | Evening PDF on a short wall, real toned Cairo wall photo |
| 2 | Who it's for | None | None | Five small trade drawings (T8 layer) |
| 3 | What goes into a daily site report | **The one Sent moment** | Sky unit laid; "Report sent. 17:42." | Phone and PDF side by side on a drawing sheet |
| 4 | How it works | None | The status-bar clock reaches 17:42; the send line | The phone and the readers diagram |
| 5 | Before anyone asks. | 32 px Closer outside the grey panel, at the late row (only if Remind is real) | Dashed slot fills and lands Sky; "4 of 5" becomes "5 of 5" | The owner panel |
| 6 | Built one day at a time. | None. Laid units have no faces | The wall of days, the string line; a tapped day docks its send line (only if find-any-day ships) | The full-width wall, the page's one rhythm break |
| 7 | Pricing | Never (no-character zone) | None | Ink ground |
| 8 | Your records stay yours | Never | Founders' real signatures | Founder photos, the paper still life |
| 9 | Questions | Never | None | Plain text |
| 10 | Close and footer | Closer, drowsy, still, on the footer course where the string line ends | Wall complete, last unit Sky | Wordmark at full width |

**Budget check.** Three crew moments on a phone scroll of 14 screens (four with Remind), each at least three screens apart, never two in one viewport. One moving instance at any scroll position (STRATEGY 5.7 crew audit). Fits taste synthesis 4.7 ("four or five moments, one at a time") at its low end.

### 4.1 Hero: the signature

Sketch: `crew-C/02-hero.png`.

- First paint is the end state: H1, sub, button, the PDF standing on the wall strip, the block already in place. Hero text at full opacity.
- The strip starts on the white page left of the photo, so the block sits against the page, not the photo. Its see-through eyes show the page, and its pupils read without a cream plate (`grounds-test.png`).
- Motion: only today's Sky unit is lowered (420 ms, settled by 600 ms). When it lands, the block blinks once. Then nothing moves. No cursor follow.
- The block is `alt=""`; the PDF carries the accessible name from `COPY.md` 1.4.
- Phone: the strip and block sit under the PDF's top; at 375 px the block may fall below the fold, which is fine. The PDF's top three lines must still show above 667 px (STRATEGY 6.1 check).

### 4.2 Sent: the one celebration

Sketch: `crew-C/03-sent.png`. Four named states, under one second, once per visit.

| State | Time | What happens |
| --- | --- | --- |
| Send | 0 ms | Visitor taps Send. The top course has a faint dashed gap where today's unit goes. No crew yet |
| Arrives | 0 to 200 ms | The block is lowered onto the course, left of the gap, `focused`: eyes on the gap. Eyes lead the body (v3 engine) |
| Lays the unit | 200 to 620 ms | The Sky unit is lowered into the gap on `duration-lay` (420 ms); at contact, the shipped `sent` burst plays inside the crew's zone |
| Rests | 620 ms on | `pleased`, settled level. "Report sent." in Plex Sans and "17:42" in Plex Mono appear beside it, not from it |

Reduced motion: the Rests state only. Replay only through the Reset link. Size per T5 (56 to 72 pt in the product; the website may go bigger if Omar answers yes to "may the Sent moment be bigger on the website").

### 4.3 Owner: a glance, not a hop

Sketch: `crew-C/04-owner-remind.png`.

- The block waits outside the grey panel, level with the late row (Clinic fit-out, Maadi), `neutral`.
- Press Remind: the block switches to `focused` (eyes down-right, onto the dashed slot) for 300 ms before anything else moves. Then the slot fills and lands Sky, "4 of 5 sites sent" becomes "5 of 5", and the block goes `pleased`. No hop, no burst.
- This keeps Omar's favourite moment on the current site (the Remind reaction) inside the rule "no faces on owner data".
- If Remind is not real at launch, the section folds into section 4 and the block goes with it.

### 4.4 Wall and close: the crew's work, then rest

Sketch: `crew-C/05-wall-and-close.png`.

- The wall of days has no faces: it is the crew's work, so the crew stays out of it. The Planner's string line runs along the top course with a slight sag.
- The close: wordmark at full width on the footer, standing under one course. The Closer is laid on that course, `drowsy`, where the string line ends. One line beside it in Plex Mono: "Site closed for the night." Still, no zzz loop (T10).

---

## 5. Meet the crew (`/about` only)

Sketch: `crew-C/06-meet-the-crew.png`.

The full crew stands together only here (`mascot-role.md` level 3, T4 default). Each card is a shipped member file, the member's one job in four words, and the mark that member makes. The Closer's card holds the page's one Sky unit. This is the page where the concept is told in full, in two sentences under "Meet the crew.":

> Builders have always marked their work, so it says who did it. Klarable's crew makes the marks; the credit goes to the person who did the work.

Draft for Omar. Stickers (WhatsApp) keep their own rules and may lead there.

---

## 6. Motion and engineering

- Port the v3 engine (`apps/website/src/components/crew3`) to the flat block only: weighted springs, eyes lead the body, crouch before the lay, held squash. Motion in the image plane only.
- Pose swaps are file swaps on the shared 3.50 H by 2.75 H stage, so the block never resizes.
- One engine instance mounted at a time; the others are static SVG until in view. Off-screen pauses. Idle (the single blink) stops within 5 s (WCAG 2.2.2).
- Tokens: `duration-lay` 420 ms, `cure` 360 ms, UI 100 to 250 ms. Lowered into place and settle level; only the crew bounces, and only in the Sent state.
- Each placement passes three checks: crew audit (at most one moving instance per scroll position), Sky audit (one Sky unit per viewport slice), no crew inside `role="img"` product fences.

---

## 7. Risks and how C handles them

| Risk | Handling |
| --- | --- |
| Too quiet: the crew goes unnoticed | The Sent moment is the one place it earns attention, at the visitor's own action. Five-second test plus a first-click test (STRATEGY 11.2) tell us if the page reads cold; the fix is a 28 px hero block with one blink, not more crew |
| The marks read as decoration, not a system | Each mark always means one thing (Sky = today, dash = not sent yet, string = tomorrow) and is labelled in text the first time it appears |
| Gaze needs a pose we don't have | Placement solves it: `focused` looks down-right, so the block sits left of its target. A mirrored pose would need Omar's yes and is not assumed |
| "Mason's mark" history drifts into Pharaonic or church imagery | The history is told in words on `/about`, never with temple, pyramid or cathedral pictures (BRIEF 10, canon 10) |
| Seal looks official | The course seal is a unit outline and a time, no crest, no text like "certified"; and only if O14 ships |

---

## 8. Questions for Omar

1. Is "you see the work, rarely the worker" the right amount of crew for home, or too little (canon 1 against canon 2)?
2. Hero block: 24 px focused on the strip (C default), or no crew in the hero at all?
3. Owner section: the glance at the late row (C default), or no crew there?
4. May the mason's mark idea be told in words on `/about`?
5. The course seal on the PDF (O14): worth building as the one mark the customer keeps?

---

## Sources

`docs/landing/STRATEGY.md` 0, 5, 6, 13; `docs/landing/COPY.md` 1.4 and section headings; `docs/landing/BRIEF.md` 6, 9, 10; `docs/landing/synthesis/taste.md` 0, 2, 4.6 to 4.9; `brand/FINAL.md`; `brand/platform.md` 5, 6, 9; `brand/canon.md`; `brand/system/mascot-role.md`; `brand/taste.md`; `brand/handoff/crew/README.md` and `svg/`.
