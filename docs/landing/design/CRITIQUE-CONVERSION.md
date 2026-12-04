# Critique of DIRECTIONS.md: conversion and clarity

4 Dec 2026, branch `design/v3`. Read as the conversion and clarity lead, against `STRATEGY.md` 0, 5.5 to 5.7, 6 (hero), 11.2, `COPY.md` 1.4 to 8, and the pictures the directions point to: `systems/system-{a,b,c}-{1440,390}-fold.png`, `concepts/crew-A/png/crew-A-hero.png`, `concepts/crew-B/03-hero.png`, `concepts/crew-C/02-hero.png`, `showpieces/hero-1-2.md` S2-5.

The one question: in each direction, does the hero say "daily site report app, your engineers send it, you read one PDF per site by evening" within five seconds on a phone, and does every section after it explain the product rather than decorate it?

---

## 0. The point first

1. **Scores: Direction 1, 7.5. Direction 3, 6. Direction 2, 5.5.** I agree with the lean (Direction 1 as the spine). On clarity it wins because its hero is the only one that explains the report in the hero: the leaders name what is on the PDF.
2. **The heroes don't pass on a phone yet, in any direction.** STRATEGY 6 hero says the site, date, people and sender lines must be above 667 px at 360 px wide. In the 390 x 844 mocks the PDF starts at about 676 px, and only "Daily site report, Tower B" and the weather row show (`system-a-390-fold.png`, `system-b-390-fold.png`). At 375 x 667 there is no PDF on the first screen at all. On a phone, which is where the buyer reads, all three heroes are text only. This is the biggest fix and it's shared.
3. **The risk strip and the second action are missing from the mocks.** COPY 1.4 makes "Start with one site. Nobody pays per person..." the first thing after the fold. Only `crew-C/02-hero.png` shows it. No mock shows "WhatsApp a founder" or "Call +20", which five personas named as their door. A direction can't be judged on conversion without both.
4. **Each direction has one place where the art or the crew takes over from the product.** Direction 1: the sun drawing in How it works makes the building the main object and the phone a side note. Direction 2: Dutch paintings behind the hero and the How it works phone, with no sign of Egypt anywhere above the fold. Direction 3: a split hero that pushes the PDF below the fold on desktop, and four coloured crew members, each standing for a report part, between the phone and the PDF.
5. **Wrong weekday everywhere.** 3 Dec 2026 is a Thursday; every mock says "Wed 3 Dec" or "Wednesday 3 Dec". A buyer who notices it stops trusting the sample. Render every date from `sample-day.ts`.

---

## 1. Scores

| | D1 The drawing set | D2 Evening light | D3 Course by course |
| --- | --- | --- | --- |
| Hero, five seconds, desktop | 9: H1, sub, PDF and three leaders that explain it, all in one view | 6: PDF on a painting, plus a museum credit, a vertical date and a vertical time to read | 5: H1 and sub split into two columns; the PDF starts at 706 px of 900, three rows visible (`system-c-1440-fold.png`) |
| Hero, phone | 4 (shared failure, above) | 4 | 4, and T1 B pushes the PDF further down |
| Who it's for | 8: key plan of Egypt says "Egypt only" before it's read | 6: clean bento, but nothing says Egypt | 8: Heliopolis photo is an Egypt signal with a reason |
| SP1 daily site report | 8: taken apart, each part next to its definition | 8: the simplest stage, phone and PDF side by side, grown from the live Try-it | 5: a third object (the course of crew slots) between phone and PDF |
| SP2 how it works | 6: the sun is beautiful, but the building leads and the phone follows | 5: phone on a busy painting; text on art | 8: one continuous day line with a phone crop at every step, same on both sizes |
| SP3 which sites have sent | 8 | 5: two stages (map, then panel) | 8 |
| SP4 the record | 8: the string line draws, the wall stays still and readable | 8 | 7: the laying stagger is the content, but motion delays reading |
| Pricing | 7 | 7 | 9: the sites stepper answers "what will I pay" for his own count |
| Close | 7: signatures, no faces | 6: saturated painting competes with the button | 6: three 19th and 20th century photos read as captions right before the button |
| **Overall** | **7.5** | **5.5** | **6** |

---

## 2. Direction 1: The drawing set (7.5)

**What works for clarity.**

- The hero sheet is the clearest first screen of the three. The leaders do in the hero what the sub says in words: manpower, the delay, who sent it and when. That's the product explained in one look, which a 55-year-old owner reads faster than a paragraph.
- Showpiece 1 on phones shows the report already taken apart, each part followed by its `<dl>` definition. The definition (for search and AI) and the product (for the buyer) are one object. This is the best SEO and clarity decision in the document.
- Only four sheets, everything else plain text. The structure doesn't fight the copy.
- The key plan says "Egypt today" visually, next to the line that says it in words.

**Where it loses the reader, and the fix.**

| # | Problem | Fix |
| --- | --- | --- |
| 1 | Hero leaders repeat the PDF's values ("26 on site" next to "26 on site, by trade") and the numbered circles appear twice. Leader 3's label runs into the wall strip (`system-b-1440-fold.png`). Repetition makes the reader read twice for nothing | Each leader names the field's job in COPY's words, once: "Who was on site, by trade", "What stopped work, from when to when", "The site engineer's name and the time they sent it" (all from the COPY 5 `<dl>`). One circle per leader, on the margin only. Leaders end above the strip |
| 2 | Showpiece 2's sun over Tower B makes a building the biggest object in "How a day on site becomes one report". The phone sits to the side. Readers will remember the sun, not the report | Keep the phone the main object, with the drawing as a band above it no taller than the phone's top third. Every mark on the drawing (the 26 at the gate, the coral crane, the riser mark) is joined by a leader to the line it adds on the phone. Add a still test for this section (STRATEGY 11.2, 4 of 5 name the H2's claim) and drop to the day ruler (S2-1) if it fails |
| 3 | "Take it apart" is a "quiet text control" on desktop. Hidden controls fail the Try-it discovery bar (2 of 5 find it unprompted) | Desktop starts taken apart, the same as phones; "Put it back" is the control. The stage then teaches the report at rest, and tabs plus Send are the try |
| 4 | Plex Serif H1 wraps to five lines at 68 px on desktop and four on a phone. That's taller than the sans versions and pushes the PDF down | T7 mocks must be compared at the phone fold, not the desktop fold: what each face does to the PDF's top edge at 375 x 667 decides it |
| 5 | Close has signatures, not faces. STRATEGY 6.10 calls for the founders' faces at the close, and the buyer who "won't book with a company he doesn't know" needs to see who answers | Two small founder photos in the title block above the signatures, the same photos as section 8 |
| 6 | Pricing "two courses" drawing is a metaphor in the one section that must be literal | The figure and the `<dl>` come first and stay largest; the drawing sits after the facts, at most a third of the section's height |
| 7 | The Whistler close plate and the stamped brick are both art the buyer must work to read | Keep Whistler (it's a building going up, no reading needed). Cut the brick unless Mohammed's owner check is a clear yes; it adds nothing to the record's claim |

---

## 3. Direction 2: Evening light (5.5)

**What works for clarity.** Showpiece 1 is the plainest of the three: phone left, PDF right, on one grey container, exactly the live site's Try-it, which Omar likes. The bento is kept as Omar likes it. The day told in clock order is a good story spine.

**Where it loses the reader, and the fix.**

| # | Problem | Fix |
| --- | --- | --- |
| 1 | The hero asks the reader to parse a painting, a credit ("George Hendrik Breitner, Building Site in Amsterdam, c. 1900. Rijksmuseum."), a vertical date and a vertical time before the PDF. That's three extra things in the five seconds, and the strongest image above the fold is Amsterdam | Credit moves to `/credits` and the footer; no vertical date or time; the painting is cropped so the PDF covers at least 60% of the panel. Better: hero art is the Cairo wall photo the strategy already asks for (STRATEGY 5.5), and the painting moves to the close only |
| 2 | Nothing above the fold says Egypt. A Gulf or Egyptian owner sees Dutch mud | The status line ("Available in Egypt now") must be in the first screen at every size, and the hero art must be Cairo |
| 3 | How it works puts the phone on Roland Holst's pit. UI on a busy painting loses contrast and attention | Phone on white or on the grey container; the painting, if kept, as a narrow band above the section, never behind UI |
| 4 | Showpiece 3 has two stages, the Cairo map and then the panel. "One object per stage" breaks, and the map tells a story (the old evening of phone calls) that the copy doesn't tell | Cut the map from home. Panel only, as in D1 and D3. The map can go to `/field` |
| 5 | Four crew colours, each tied to an hour, mean nothing to a buyer. Colour on the page should mean one thing (Sky is the latest report) | One crew member, one colour, as in D1 |
| 6 | T1 B puts a 128 px block on a plate in front of the painting. That's a character and an artwork competing with the product, the "kids' app" read the live hero already got | T1 B only without the painting, or not at all in this direction |
| 7 | The close band is "the page's one saturated moment", 80 vh, with the CTA card on top. The most colourful thing on the page is not the button | Painting at most 50 vh, toned like the rest; the button on white under it, alone on its row |
| 8 | Footer film depends on a shoot that may not happen | The fallback (still wall, last block lowered) is the default; the film is an upgrade |
| 9 | Risks section introduces a new H2, "The 17:42 light", that is not in `COPY.md` | Remove; no new headings |

---

## 4. Direction 3: Course by course (6)

**What works for clarity.** Showpiece 2's day line is the clearest How it works of the three: one line, a time and a phone crop at each step, the same on phone and desktop, no sticky stage. The pricing stepper ("Everyone on those sites is included.") answers the buyer's price question for his own site count. Heliopolis tells an Egyptian owner "this is about our cities".

**Where it loses the reader, and the fix.**

| # | Problem | Fix |
| --- | --- | --- |
| 1 | The split hero (H1 on seven columns, sub and actions on five, bottom-aligned) separates the headline from what it means, and the 88 px condensed H1 plus the wall push the PDF below the fold at 1440 x 900 (`system-c-1440-fold.png`: PDF starts at 706 px) | H1 and sub in one column on the left, PDF on the right, as in D1. The wall is three low courses under the PDF, not a band under the whole hero |
| 2 | T1 B: four members at 72 px with labels set into one block on load. It's motion at first paint, against "first paint is the end state", and it teaches "four parts" through characters instead of the PDF | Cut T1 B for this direction. If the setting idea is kept, it lives in showpiece 1 only |
| 3 | Showpiece 1 has three objects: phone, a course of crew slots, the PDF. Each part is coloured by its crew member, so coral means both a crew member and Delays (`crew-B/04-report-course.png`). The buyer has to learn the course to understand the report | Use the R1 and R3 fallback by default: no faces in the course, one neutral colour, the course drawn as a thin strip under the PDF that fills as rows appear. The crew shows only at Send |
| 4 | The close puts three dated historic photographs in a row with the CTA card. Their real titles ("Woolworth bldg. ironwork, made April 4th, 1912") are the last text before the button. The idea (today's report as the latest dated record) needs explaining, and no copy explains it | Close on the founders, the button and the complete wall. Move the dated strip to the record section, after the wall, where "kept by date" is the claim it supports |
| 5 | The wall laying stagger in the record (about 1.2 s) delays the label and the H2's claim from being readable | Start built (T6 "built"), lower only today's block |
| 6 | Condensed display reads as a poster. Not a clarity failure on its own, but with the split hero it's the least literal hero | T7 against Plex Sans 600 at the phone fold |

---

## 5. Fixes for all three (before any prototype)

1. **Measure the phone hero first.** At 375 x 667 and 360 px wide, the site, date, people and sender lines must show. The mocks lose about 250 px. To fit the copy as written:
   - Make "See a sample daily report" a text link beside or under the button, not a second full-width button (saves about 60 px; COPY 1.4 already calls it a text link).
   - Give the hero a phone crop of the PDF that puts those four lines in its first 120 px: header row (site and date), "26 on site", "Crane stopped 11:00 to 14:00", "Sent by Eng. Hany, 17:42". The rest of the page follows below the fold.
   - No sheet frame padding, art panel or crew above the PDF on phones. T1 B states start below the PDF on phones in all three.
   - Add a Playwright check that fails if the sender line's bottom is below 667 px at 360 x 667.
2. **Show the whole first screen in every mock:** button, the WhatsApp or call action (or its absence, marked), status line, risk strip, method note "Sample company and invented data." under the PDF.
3. **Mark the CTA placements in each direction.** None of the directions says where the page asks for the demo after the hero. STRATEGY 7.2 sets them: after showpiece 1 (alone, centred, with "We will show you this with one of your own sites."), after Remind, in pricing, at the close. Each direction should draw these in its own style and keep the button the strongest object in those rows.
4. **One object per stage, and the product is the biggest thing in every stage.** Add a still test for every showpiece (STRATEGY 11.2: 4 of 5 name the H2's claim) to each direction's prototype scope. A showpiece that fails becomes a plain figure.
5. **Art never between the reader and the product.** No credit lines, vertical text or paintings in the first screen. Credits in mono under the art further down and on `/credits`.
6. **Colour means one thing.** Sky is the latest report. Coral is a stopped span. No crew colours on report rows, in any direction.
7. **Sticky stages.** STRATEGY 5.6 says no pin in v1, and D1 and D2 both use a sticky stage in How it works on desktop. Either Omar overrules 5.6 for that section, or the stage is in the flow (D3's day line). Decide before building.
8. **Dates from `sample-day.ts` only.** Thursday 3 Dec 2026, or whichever weekday date the generator returns.
9. **Story retell after the full phone scroll** (STRATEGY 11.2) is the real test of "every section explains the product": 4 of 5 must name who writes it, when it's sent and who reads it. If they retell the sun, the paintings or the crew, that direction cuts art.

---

## 6. The clearest page from what's here

Direction 1's hero with plain leaders and Plex Sans if T7 is close; D1's showpiece 1 taken apart at rest on both sizes; D3's day line for How it works (with D1's sun as a small band above it only if the still test passes); the shared Remind panel; D1's record with the string line; D3's pricing stepper; a close with the founders' faces, signatures and the button alone. Paintings, if Omar wants them, only at the close and in section 8, never behind UI or in the first screen.
