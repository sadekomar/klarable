# Critique of DIRECTIONS.md

Art director's read of `DIRECTIONS.md`, 4 Dec 2026, against the files it cites: the system screenshots, the crew sketches, `art/contact-sheet.png`, `brand/FINAL.md`, `canon.md`, `mascot-role.md`, `synthesis/taste.md`, `BRIEF.md`. Lens: concept depth, art use, coherence, restraint.

## 0. The point first

1. **Scores: Direction 1, 7. Direction 3, 6.5. Direction 2, 4.5.** The lean (D1 as the spine) is right. The reason it's right is different from the one the doc gives, though, and D1 has a typeface choice that works against its own idea.
2. **The document is a good spec but it doesn't set three directions.** Each direction carries 8 to 12 signature mechanics (key plan, sun, take-apart, leaders, elevation, signed title block, footer course and more). A Pentagram direction is one sentence plus one image, and every later choice comes from it. Here the shared table (section 1) does the real work, so the three directions end up as the same page wearing three costumes. None has a key frame with its art in place. The system screenshots show type and layout only, with no art and no crew.
3. **The crew concept Omar misses is already in the repo, and none of the three directions uses it cleanly.** `crew-A/png/crew-A-day.png` ("One day, one block") is the original idea, drawn: the one awake block is the day still open, Sent lowers it as the Sky unit, and the next day it is faceless and on the record. That is a concept. Instead, D1 shrinks the crew to an occasional cameo, D2 turns it into four coloured hour-hands, and D3 turns it into four coloured report parts. Use crew-A's day sequence in whichever direction wins.
4. **The one-line verdict.** Build D1's drawing set and set its lettering in Plex Sans and Mono, not Serif. Take D3's dated-records close and its one-line day. Use the crew as one awake block per wall. Drop D2's paintings to at most one, or none.

## 1. Defects in the existing artefacts (fix before any comparison)

| # | Where | Defect | Rule broken |
| --- | --- | --- | --- |
| 1 | `systems/system-b-1440-fold.png` (D1 hero) | The Sky block sits mid-course with laid units to its right. Today has to be the **last unit laid in the top course**, with the course toothed or empty after it | `FINAL.md` brand world |
| 2 | Same | Leader 3's label ("Name and time on the PDF") runs into the wall strip. The leaders also repeat the PDF's values ("26 on site" → "26 on site, by trade"), and the numbered circles appear twice, once on the PDF and once in the margin. A leader should name the field and explain it once | D1's own "leaders must be exact" |
| 3 | All mocks, `crew-C/02-hero.png` | "Wed 3 Dec" / "Wednesday 3 Dec": 3 Dec 2026 is a **Thursday**. Small, but D1 sells "accuracy as delight", so one wrong weekday undoes the whole claim. The mocks should use the `sample-day` generator, never a typed date | STRATEGY 5.1 |
| 4 | `crew-B/04-report-course.png` (D3) | Coral is used for both a crew member and the Delays/Issues rows, and sun for Manpower. Colour ends up meaning both "who" and "status", and sun can't carry status | `FINAL.md` colour |
| 5 | D1 and D3 type | Plex Serif (D1) and Plex Sans Condensed (D3) both depart from the final type rule, which is Plex Sans plus Mono | `FINAL.md` type |

## 2. Direction 1: The drawing set, 7 / 10

**Concept depth: strong.** "Measured, annotated, signed" comes from the buyer's world (he reads drawings every day), it's ownable (canon 3), and it gives Omar's four wishes honest homes. The curtain wall becomes the take-apart report, which is the best translation in the doc: it keeps the lesson without touching Alunaut. The signed title block at the close is the best single idea on any of the three pages.

**What weakens it.**

- **The serif works against the metaphor.** Drawing sets are lettered in technical sans (ISO 3098 lettering, CAD sans). A literary serif H1 makes the page look like an editorial magazine *about* drawings rather than a drawing. Set the H1 in Plex Sans 600 and the title blocks in Plex Mono, and the concept gets more consistent, not less charming. T7 should stop being a coin toss: the concept answers it.
- **The sheet doesn't read as a drawing sheet yet.** A faint 16 px grid is graph paper, an engineer's notebook. Real sheets have a border with zone references (A to F along the side, 1 to 8 across the top), a title block in the **bottom right** with ruled cells (Project, Drawing, Drawn, Checked, Date, Rev, Sheet), a scale bar and a north arrow. Use those and drop the grid.
- **The missing spine.** Number the four sheets K-01 to K-04 ("Sheet 2 of 4") in their title blocks. That makes the scroll page a drawing set you page through, which is the Granola-style structure Omar asked for, with nothing invented.
- **Too little art for what Omar asked for.** Three pieces, two of them small, and Whistler's *Savoy Scaffolding* is a faint drypoint that will vanish at 955 px on white. Omar asked for art used the way Dia uses it: generously, as chapter plates. The "records" art family is right. It just needs room and scale: the Lachaise account book at a large size, and a real etching or drawing (c08 Breitner's wheelbarrow sketch has more ink than c07) as a full sheet.
- **The stamped brick: cut it.** It's an antiquity, it hits the "no ruins" and Pharaonic read (`FINAL.md` photography, canon 10), and it's 160 px in a title block where nobody will see it. Leaving the specimen slot empty is the restrained choice.
- **Sun over Tower B shows the wrong physics.** The sample day's delay is **wind** stopping the crane ("strong wind from 11:00"), not sun. A sun arc is decorative accuracy. Keep the sun as the clock if Omar wants it, but make the event honest: the crane jib slewed free and outlined in coral, and a wind arrow in the drawing's weather box from 11:00 to 14:00.
- **Key plan of Egypt.** An outline of Egypt carries a border question (Halayeb). Drawing it wrong is worse than not drawing it, and an outline sits close to a national symbol (canon 10). If it stays, use a Greater Cairo key plan, which is what a real key plan shows anyway (the site within its district), and have Mohammed check it.
- **Restraint.** "Four sheets max" is a good rule. Even so, the page carries six signatures. Move the key plan or the sun to `/field`.

## 3. Direction 2: Evening light, 4.5 / 10

**Concept depth: borrowed.** It's the closest to Omar's literal words ("Dia's oil paintings"), and the doc admits it fails canon 3. The bigger problem is that **the art doesn't deliver the concept.** The direction is called "Evening light", but a01 is an overcast grey morning, a05 is midday sand and a02 is *Lunchtime*. Nothing is evening. The touted detail ("the PDF's shadow matches the painting's light") has nothing to match, because a01 has no directional light.

**Coherence: weakest of the three.** Three worlds that don't touch: 1890s Amsterdam in oil, 2026 Cairo product, and a flat toy block in four colours. Dia makes this work because the paintings *are* the brand world and the product is quiet. Here the crew, the wall and the paintings all compete to be the world.

**Crew.** Four colours as clock hands is arbitrary: why is 07:10 sun and 18:30 coral? The doc marks the Counter "optional, cut if the test reads the same", which means it has no job (`mascot-role.md` 4, "if you can't name the state, cut it"). It also reads as four AI teammates.

**Owner's evening map.** A line tracing an owner across Greater Cairo is the sample-company map that `taste.md` already ruled out for surveillance risk (canon 7), and it doubles the stages in showpiece 3.

**What's worth keeping.** The live bento kept exactly. The time-lapse footer as the honest version of Granola's film (only with real footage). The founders photographed in the same late light as the close.

**If Omar insists on paintings.** One painting, not four. Use it as a full-bleed chapter plate between "How it works" and "The record", never in the hero, with nothing laid over it except the credit. Choose for subject, not hour: a05 (the pit with every worker at a task) is the only one that says "what a site engineer writes up". Drop the evening conceit.

## 4. Direction 3: Course by course, 6.5 / 10

**Concept depth: the deepest structure.** "The report is a course; the days are the wall" works at three scales and nobody else can say it. **The best art idea in the document is here:** dated progress photographs, each carrying its date in its title, closing on today's PDF as the latest dated record. It's proof without invention, it's an argument rather than mood, and the ink duotone makes four papers into one set. The continuous day line with a Sky rider is the cleanest use of Omar's one-line drawing.

**What weakens it.**

- **The crew brings back the hero Omar disliked.** T1 B puts four faces at 72 px in a row in the hero. That's the "mascot-focused hero" again, and a wall of faces (canon 7). It also breaks one block per screen (`mascot-role.md` 4) and needs four rule bends. The concept doesn't need the faces: the course can fill as faceless units in report colours, with one awake block in the next slot.
- **Colour collisions.** Coral is both a member and Delays, and sun is Manpower (see defect 4).
- **Condensed display.** Plex Sans Condensed at 88 px is a hoarding-poster voice, louder than the "grown-up" canon allows. It's the wrong lever for charm, because the charm should come from the course, not the type.
- **Restraint.** The wall in the hero, showpiece 1, the record, the close and the footer is five walls. The device stops meaning "today" once it's everywhere. Cap it at three (hero strip, the record, footer course).
- **The Heliopolis tile** works hard in the bento (Egypt as a builder of modern cities). Keep it, credit it properly, and have Mohammed check it.

## 5. Concrete fixes

1. Fix the five defects in section 1 before anyone scores a direction.
2. **One crew concept across all three:** crew-A's "one day, one block". The one awake block sits in the slot after today's Sky unit; at Sent it is lowered and becomes the Sky unit; laid units are faceless; the closed site is drowsy. One body, stone, one instance per wall. Retire the four colours from the home page (they can stay in stickers, Level 3).
3. **D1 type follows the concept:** H1 in Plex Sans 600, lettering and title blocks in Plex Mono. Close T7 without a mock.
4. **D1 sheets become real drawing sheets:** zone references on the frame, a ruled title block in the bottom right, sheet numbers K-01 to K-04 as the page's spine, scale bar and north arrow where they apply. No interior grid.
5. **Rewrite D1 leaders to name the field, not repeat the value** ("Manpower, by trade", "Delay, with times", "Sender and send time"). One number per leader, shown once.
6. **Make showpiece 2 about wind:** crane jib slewed and outlined in coral from 11:00 to 14:00, and a wind arrow in the weather box. The sun stays only as the clock.
7. **Cut the stamped brick and the Egypt outline;** use a Greater Cairo key plan if a plan is kept.
8. **Move D3's dated-records close into D1:** b01 1844, b04 1912, b08 1959, then today's PDF, in ink duotone, as the last sheet. Keep the signed title block under it. That gives D1 the art volume it lacks without leaving the records family.
9. **Give art Dia-scale room in the winner:** one full-width plate per chapter at most three times (Lachaise large in "Your reports", the dated-records strip at the close, and optionally c08 Breitner's drawing), never under text, credits in Mono on the method-note baseline.
10. **D2:** if kept as a comparison, cut it to one painting (a05) as a chapter plate, drop "Evening light", the four-colour clock crew and the owner-evening map.
11. **D3:** remove four faces from the hero and the colour keys from PDF rows; the course fills as faceless units with one awake block; walls capped at three.
12. **Add one key frame per direction** (1440 hero plus its strongest art moment, art in place, crew in place) before writing more spec. A 400-line spec without a picture of each direction can't be judged in five seconds, and that five-second test is the test the page itself has to pass.
13. **Generate every date in mocks from `sample-day`** so weekdays are right (3 Dec 2026 is a Thursday).
