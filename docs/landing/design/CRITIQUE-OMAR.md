# Critique of DIRECTIONS.md, read as Omar

4 Dec 2026. Read against `synthesis/taste.md`, `research/taste/t1-omar-messages.md` (the 62 Alunaut messages), `t2-alunaut-ideas.md`, `BRIEF.md` 6, 9, 10, `brand/canon.md`, and the pictures the directions point to (`systems/*-1440-fold.png`, `concepts/crew-A|B|C` heroes, `art/contact-sheet.png`).

Voice: what Omar would say on his phone, then why, then the fix.

---

## 0. The point first

1. **Not my best work yet. Good research, three skins on one page.** All three directions share the same copy, order, hero layout (H1 left, PDF right), showpieces 3 and 4, footer and close idea. They differ in typeface, art and crew. I asked for "blown away by way more" (M23); this is three careful variations, not three worlds.
2. **The things I named are watered down.** The curtain wall is "not drawn anywhere". The sun demo, the thing I called "out of this world" (M52), loses its drag and its knobs in all three. The map of Egypt is a static outline with no sites (D1) or a line between districts (D2), or is pushed to `/field` (D3). Stamps are missing. DialKit is a hidden dev panel, not something the reader touches.
3. **Nobody has the rich mascot concept yet, except Direction 3, which has the worst hero.** D1's mark-maker is a 24 px block that almost never shows up. D2's "one member per hour" is arbitrary colour coding. D3's "the crew is the report" is the original brand idea back (each report is a block, laid parts lose their faces), but it comes with a split hero I already rejected and a condensed poster face.
4. **The document itself is hard to read.** 430 lines, and full of labels only agents know: T1 A, S1-3, R1 to R4, canon 3, "3-4-rest 2.1", "hero-1-2 S1-5". I skim. "No invented labels" is my rule. I can't choose between three directions I can't see: there is no picture of any of them.
5. **Scores:** D1 6.5, D2 6, D3 6. The best page takes D1's sheet and accuracy, D3's crew concept, and D2's painting in two places only. Section 4 says how.

---

## 1. Problems shared by all three

| # | What Omar would say | Rule it breaks | Fix |
| --- | --- | --- | --- |
| S1 | "Where's the curtain wall?" | M41 praised it by name; t2 2.1 ranks its equivalent "The report builds itself" first for explanation | Build the report as an assembly: a seven-step index (Weather, Manpower, Equipment, Work done, Delays, Photos, Tomorrow) above an exploded line drawing of the PDF, each part lowering into place as you scrub, a 2 to 4 word callout plus one sentence per step. That is the curtain wall's mechanism on our own object. D1's "take it apart" (parts spread 16 px, leaders draw) is a footnote, not this |
| S2 | "The sun thing was the best thing I've ever seen. Why can't I drag it?" | M52; M42 DialKit knobs; t2 2.2 "drag anywhere on the stage" | D1's Sun over Tower B with seven scroll states and "sun positions static per state, never animated between" kills it. Make it a stage you drag: a DialKit time slider 06:00 to 18:00, the sun on its real arc for 30.03 N, shadows of the frame and crane across the elevation, the crane outline turning coral 11:00 to 14:00, the report lines appearing at the times they were written, "Sent 17:42" at the end. Scroll may set the first state; the hand does the rest |
| S3 | "DialKit was for the reader, not for you" | M42; taste 4.6 "Sliders and segmented controls feel like DialKit" | Keep `?tune` for the team, and also ship two reader-facing DialKit controls on the page: the time-of-day slider (S2) and the sites stepper in pricing. Same component, same feel, tactile detents |
| S4 | "Map of Egypt with every project, I said" | M41 "a map of egypt with every project would be amazing" | We have no projects, so we can't plot real ones. Use the owner's sample company: an Egypt key plan drawn in the brand pen with the five sample sites as blocks (one Sky = sent today, one coral dashed = not sent yet), linked to the owner panel; hover a site, its row lights. Labelled "Sample company. Invented sites." This replaces D1's empty outline (art that explains nothing) and fixes D2's line-between-districts, which reads as tracking a person's evening (canon 7) |
| S5 | "Stamps?" | Omar's ask in this run; BRIEF R17 already rules the seal as a graphic device | One stamp, used properly: the "Sent 17:42" time seal on the PDF, pressed once at Send (scale 1.15 to 1, rotate up to 6 degrees, 380 ms, no bounce), placed so it never covers the signature (the live bug). Credits for art set as small perforated stamp plates, one style site-wide. Drop D1's New Kingdom stamped brick: kitsch, Pharaonic, and the owner check is already listed as a risk |
| S6 | "Every hero is the same SaaS hero" | M1 "as good as Granola ... Linear"; taste 4.3 "break the rhythm on purpose" | Granola and Dia put the product on art that fills the frame. Mock at least one hero where the stage is the full container width under the headline (headline centred above, single CTA centred on its own row, M27), the PDF standing on the wall in front of art, not squeezed into the right half |
| S7 | "I can't see them" | M37 "audit every request against the build"; Omar skims | Before asking me to pick: one 1440 and one 390 hero frame per direction, plus one frame of each showpiece 1. Put them at the top of the doc, six pictures, three lines each |
| S8 | "Too many agent labels" | Talking to Omar rule: no invented labels | Rewrite the doc for me in under 120 lines; move T1 to T10, S-numbers and R-bends to an appendix for builders |
| S9 | "Why is the close a history lesson?" | Close and footer are one family (M30); single CTA, nothing competing | Every direction loads its close with art (Whistler sheet, painted band, three dated plates). Keep the close plain: the signed note, the button, the complete wall with today's Sky block. Put the one art piece above the close, not around the button |
| S10 | "Good catches" | Headline full stop; white not cream | Keep both fixes: "Questions." and the `FINAL.md` white override. Also check the risk strip line ("Stop within 30 days and keep every report") is a confirmed fact before any mock shows it |

---

## 2. Direction by direction

### Direction 1, The drawing set: 6.5

What I like:

- Clearest of the three. The system B fold is the best-looking frame in the folder: the PDF with three numbered leaders and the title block reads as "engineers made this" in one look.
- Accuracy as delight (real solar geometry, Fridays absent, leaders landing on baselines). That is the Alunaut recipe.
- PDF promoted, bento kept as a schedule, one grey container. My keep-list holds.

What I'd push back on:

- **The sun demo is neutered** (see S2). This is the one direction that has it, and it turns my favourite thing into seven static frames.
- **The crew is barely there.** A 24 px block in the hero and a drowsy block in the footer is not a concept, it's a watermark. "Mason's mark" is a lovely idea that never becomes visible: nobody sees a mark being cut. Either show the mark (each sent report gets the engineer's mark pressed into its block in the wall) or admit this direction has no character.
- **Plex Serif H1 wraps to five lines** at 68 px in the mock and reads literary, like a publisher. It eats the fold. If serif stays, 56 px and four lines max.
- **Grid paper and hairlines everywhere risk blueprint cliché** (taste 4.9 lists blueprints as a cliché). Four sheets is the right cap; the faint grid should go from the hero sheet, keep it only in the elevation.
- **Key plan without sites** is decoration (S4).
- **Whistler in the close** is beautiful but a pencil scaffold at 955 px with signatures underneath makes the CTA the third thing you see.
- **No paintings.** I asked for Dia-style art. This direction says no without telling me why in one line.

Fixes: S1, S2 as a draggable stage, show the mark being pressed at Send, H1 at 56 px or Plex Sans 600, grid only in the elevation, key plan with sample sites, close without the Whistler plate (move Whistler to the "How it works" intro, where a building going up explains the day).

### Direction 2, Evening light: 6

What I like:

- It's the one that heard me on the art: product standing on real paintings, Granola's hero move, a footer film.
- One warm story, morning to 17:42, is a strong spine for a scroll page.
- Shadow angle matched to the painting's light is exactly the kind of detail I want.

What I'd push back on:

- **The crew concept is colour by hour.** Stone at send, sun at 07:10, coral at Remind, deep at close. Nothing about the block means "07:10". Four colours across the page reads "AI teammates", the doc says so itself. This is the "mascots without a rich concept" I complained about.
- **The sun becomes a shadow.** "Sun as the hero light" is not a demo (S2).
- **Dutch mud in the hero of an Egyptian product.** I asked for oil paintings, but a01 is grey, wet and northern; a 55-year-old Cairo owner may read "European gallery" before "my site". Use the painting where light matters (the close, the late afternoon) and keep the hero's art lighter: a pale, sunlit crop (a03 or a05's sand tones), or the Cairo wall photo when the shoot lands.
- **Three paintings plus a film is too many art moments.** Taste 4.9: one owned medium. Two paintings max (hero panel, close band), film only if the footage is excellent.
- **Vertical date and time on the panel edges** is Dia's signature lifted as is (canon 4, not a copy). Drop it or make it ours (the date on the PDF's title block is enough).
- **Showpiece 3 with two stages** (map then panel) breaks one object per stage.
- **Footer film depends on a shoot that has no date.** Fine as a plan, not as a direction.

Fixes: replace the four-colour crew with D3's concept or D1's single block, S2 draggable sun, lighter hero crop, two paintings only, drop the vertical type, S4 key plan instead of the evening line.

### Direction 3, Course by course: 6

What I like:

- **The only direction with a rich crew concept**, and it's the original one: each report part is a block member, awake while it's being filled, eyes closing as it's laid, the four setting into today's Sky block at Send. That is the concept I said the mascots lost. The setting gesture is an Emil-grade detail.
- One idea at three scales (part to report, day to month, month to record).
- Heliopolis in the bento is the right Egypt image: a modern city, not ruins.

What I'd push back on:

- **The hero puts the paragraph beside the headline.** I said on Alunaut "I don't like the fact that paragraphs sit opposite to the headers. I know Linear does this" (M27), and liked it when it was fixed (M37). System C does exactly this. Hard no.
- **Plex Sans Condensed at 88 px** is a startup poster. Readable type was my loudest complaint (M23, four times).
- **Hero T1 B (four members at 72 px with labels, then setting on load)** is the kids'-app read the live site already got. Keep the setting for showpiece 1, where the reader causes it.
- **Colour keys on PDF rows** (crew-B hero mock shows sun, coral and deep bars on the PDF) break "never on the PDF". The doc drops R4 by default; the mock should too.
- **Wall edge to edge in the hero** competes with the PDF; the mock's annotation text sits in the frame.
- **The close's three dated plates (1844, 1912, 1959)** are clever on paper and confusing on a phone: three old London and New York photos next to the button.
- **Sun and map pushed to `/field`.** My two favourite Alunaut ideas, gone from the home page.

Fixes: stacked hero (H1, then the plain sentence under it, then the CTA), Plex Sans 600, crew small in the hero, full setting sequence in showpiece 1 only, no colour keys, close plain, sun and key plan back on home.

---

## 3. Checks the doc passes

- Copy rules: sentence case, full stops, no em dashes, no eyebrows, English only, no invented proof. The H1 and sub in all mocks are the approved lines.
- No Alunaut code, drawings or assets; mechanisms only.
- One pin at most, native scroll, first paint is the end state, one Sky unit per view, no stagger except the wall.
- Art licences public domain or CC0 with credits.

## 4. The direction I'd build: one page, best of each

1. **Hero.** Headline stacked (Plex Sans 600, 64 px), the plain sentence under it, one centred CTA row. Below, full container width: the PDF with D1's three leaders standing on a short wall, today's Sky block lowered, one awake block beside it. Behind the stage, one pale sunlit painting crop (D2), toned, credit on a stamp plate. Test the no-art version next to it.
2. **Showpiece 1, the report builds itself (S1).** Seven-step index, exploded PDF, D3's crew: each part's member wakes, is laid, closes its eyes; Send sets them into the Sky block and presses the "Sent 17:42" seal (S5). The curtain wall, on our object.
3. **Showpiece 2, drag the day (S2).** D1's Tower B elevation, real sun, DialKit time slider, coral crane span, report lines written at their times.
4. **Showpiece 3, before anyone asks.** The owner panel with the Egypt key plan of the five sample sites beside it (S4), Remind fills the coral slot.
5. **Showpiece 4, built one day at a time.** D1's elevation with the string line drawing course by course, one stagger, months at bed joints.
6. **Close.** Plain: signed note, button, the complete wall. The second painting (a02, end-of-day light) sits as a band above it, not under the button.

Would Omar call that his best work? Closer: it has every idea he named, the original crew concept, the art he asked for in two places, and the clarity of D1. It still needs the frames in S7 before he can say yes.

## 5. Fixes, in order

1. Render six frames (three heroes, three showpiece 1s, at 1440 and 390) and put them at the top of DIRECTIONS.md.
2. Rewrite DIRECTIONS.md for Omar in under 120 lines; move the T, S and R codes to a builders' appendix.
3. Make the sun demo draggable with a DialKit slider in whichever direction carries it; never static frames.
4. Add the curtain-wall mechanism: seven-step index, exploded report, scrubber.
5. Replace the mapless Egypt outline and the evening line with a key plan of the five sample sites tied to the owner panel.
6. Add stamps: the "Sent 17:42" seal pressed once at Send, art credits as stamp plates; drop the stamped brick.
7. Give every direction the D3 crew concept (block per report part, eyes close when laid) or justify in one line why not; drop D2's colour-by-hour cast.
8. D3: stack the hero text; drop Condensed; no colour keys on the PDF.
9. D1: H1 at 56 px or Sans; grid only inside the elevation sheet; show the mason's mark being pressed.
10. D2: two paintings max, lighter hero crop, drop the vertical date and time.
11. Keep every close plain: one CTA row, the complete wall, art above the close, not around the button.
12. Ship DialKit controls to readers (time slider, sites stepper), not only `?tune`.
