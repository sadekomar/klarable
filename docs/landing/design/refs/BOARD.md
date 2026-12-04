# Reference board

Ten sites, captured 4 Dec 2026 with Playwright (Chromium). Each folder holds:

- `desktop-01-hero.jpg`: 1440 x 900, first paint plus about 5 s
- `desktop-NN-yNNNN.jpg`: 1440 x 900 viewports down the page (the number is the scroll offset)
- `desktop-99-end.jpg`, `desktop-full.jpg`: the footer and the full page
- `mobile-*.jpg`: the same at 390 x 844 (iPhone UA, touch)
- `info.json`: title, H1, H2s, fonts, background, video and canvas counts

Full-page files are stitched after a scroll pass. Sticky headers repeat in them and some scroll-driven scenes show their resting state, so judge motion from the viewport shots. Paths below are relative to this folder.

The rule for every line: take the principle, not the look. Nothing here is copied into Klarable: no fonts, no art, no layouts traced from a screenshot. Klarable's own rules still win (cream ground, ink buttons, one Sky block per view, Plex, no dark mode, no invented proof, no eyebrows, sentence case, headlines end with a full stop).

## The ten moves, ranked

If only ten things come out of this board, these:

1. **Real art behind real product** (Granola, Dia). A coded product object sits in front of one real picture that has a credit line. On Klarable: the evening PDF on the short wall, in front of a credited photograph of a Cairo blockwork wall.
2. **The dated artefact with art on its cover** (Dia's Friday Brief). On Klarable: the daily report cover carries a date set vertically in Plex Mono and the time it was sent, "Wednesday 3 Dec" and "17:42", beside a credited site photograph.
3. **Left step list, one live object on the right** (Granola, Dia, Attio). The text list is the control. On Klarable: section 3 ("What goes into a daily site report") and section 4 ("How a day becomes a report").
4. **A ruler that tracks your scroll** (devouringdetails.com). On Klarable: a thin site-level ruler down the left edge, its marks being the day's times from 07:10 to 17:42, so the reader always knows where he is in the day.
5. **Annotated specimen** (interfaces.dev hero). Real redline labels on real type. On Klarable: the annotated evening PDF with 1 px leaders and Plex Mono callouts.
6. **One owned medium used to the edges** (Rulebase plaster, Tines line drawings, Family's character world). On Klarable: masonry, the block crew, credited site photos. Nothing else.
7. **Data cards scattered, then gathered** (Rulebase "case" scene). On Klarable: "The pile becomes a page". Loose WhatsApp-style messages, a voice note, a photo with no date and an Excel row settle into one report.
8. **Two-tone heading** (Linear, Attio). The claim in ink and the proof in stone, in one sentence. On Klarable: every H2 plus its lead line.
9. **Wordmark sign-off** (Granola, Interfaces). The footer ends on the wordmark at full width. On Klarable: the R15 wordmark across the footer, sitting on the finished wall with the block asleep.
10. **Signed by a person** (Dia's release notes: "Shipped by" in handwriting). On Klarable: "Sent by Eng. Hany" in the handmade layer on the sample PDF, and the founders' real signatures at the close.

---

## granola.ai

`granola/`. Serif display (Melange) on white, with landscape paintings and photographs behind the app windows. Halftone art in the last CTA, and a wordmark across the footer.

| Move | Screenshots | On Klarable |
| --- | --- | --- |
| **Product in front of art.** The note window always sits on a painting or a landscape photo cropped to the window's edge. The art is a ground, never the subject, and it carries no words. | `desktop-04-y3093.jpg`, `desktop-05-y4124.jpg`, `desktop-08-y7217.jpg`, `desktop-10-y9279.jpg` | The phone and the PDF stand on credited Cairo site photography, toned toward the palette (concrete, formwork, a dusk crane). One photo per section, cropped to the object's edge, with a Plex Mono credit under it. |
| **Before, during, after as a left-hand list.** The active step is ink and the others are grey. Scroll or tap changes the one window on the right. | `desktop-04-y3093.jpg` to `desktop-06-y5155.jpg` | "Morning on site, during the day, evening" drives one phone and the PDF. The `<ol>` is in server HTML. Native scroll, no pinning. |
| **Ink is you, grey is the machine.** In the brief, what the user typed is darker than what Granola added. | `desktop-04-y3093.jpg` (Your Brief card) | Rough to clean in the hero. What the engineer typed ("42 workrs") is ink at a lower weight. Klarable's clean line is full ink. |
| **One loud art block at the very end.** A halftone, riso-like collage frames the "free" card. It is the only saturated moment on the page. | `desktop-13-y12372.jpg`, `mobile-05-y8260.jpg` | The close: the wall complete in a real dusk photograph, with the book card on top. That is the page's one warm, saturated frame, and the photo reveal happens here only. |
| **Wordmark as the floor.** The logo runs at full width, cropped by the page bottom. | `desktop-99-end.jpg`, `mobile-99-end.jpg` | The R15 wordmark at full width, sitting on the top course of the wall. |

Not to take: the client-logo wall and the App Store stars. We have no proof like that yet.

## diabrowser.com (home, /forwork, release notes)

`dia/`, `dia/forwork/`, `dia/release-notes/`. Warm off-white, a serif display (ABC Oracle) and an arched bottom edge on every section. The Friday Brief is the move Omar named.

| Move | Screenshots | On Klarable |
| --- | --- | --- |
| **The daily artefact as a cover.** An oil painting (William Merritt Chase, credited in mono) is the masthead of "The Friday Brief". The date and time are set vertically on either side, and a sticker stamp reads "Let's do it". | `desktop-02-y900.jpg` | The sample daily report gets a cover with a credited site photo. "Wednesday 3 Dec" runs up the left in Plex Mono and "17:42" down the right. One round stamp ("Sent") is drawn in the handmade layer. Public-domain or credited art only; no AI images. |
| **Art changes by day.** The brief hints at a different painting each day. | `desktop-02-y900.jpg`, `desktop-03-y1800.jpg` | The OG image and the `/sample` cover rotate through a small credited set of Cairo site photos, one for each working day of the week. The date stays honest: the last completed Egyptian working day. |
| **Numbered step list, then the object** (01, 02, 03 in small mono above serif steps). | `desktop-02-y900.jpg` to `desktop-04-y2700.jpg` | The same structure, but without the "01" numbers: they are banned as eyebrows. The active step is ink and the rest are stone. |
| **Calm bento of plain-language features** in outlined cards, each with a small product picture. | `desktop-05-y3600.jpg`, `desktop-06-y4500.jpg` | The "Made for real sites" bento kept, with one real product crop per card and no icons as filler. |
| **"Shipped by" plus a handwritten name** on every release note, dated. | `dia/release-notes/desktop-01-hero.jpg` | A dated "What we shipped" page, each line signed by Omar or Mohammed in handwriting. It answers "will they vanish?". |

Not to take: the pill-shaped black waitlist bar repeated in every section (one CTA per doubt), or the all-caps mono footer labels.

## family.co

`family/`. White ground and Inter, with a full illustrated world: a blue blocky character with flowers, coins and a cat. Phones carry the product.

| Move | Screenshots | On Klarable |
| --- | --- | --- |
| **The mascot has a world, not just a pose.** The character lives among props drawn in the same style, line weight and palette. It appears at the hero, at "protection" (asleep, at ease) and at the close. That is three appearances, each with a meaning. | `desktop-01-hero.jpg`, `desktop-06-y4500.jpg`, `desktop-99-end.jpg` | This is the answer to "mascots without a rich concept". The block crew lives in the masonry world: mortar beds, the string line, the one Sky block for today. It appears only at real moments: laid as today's block at the hero strip, the Sent celebration in section 3, asleep on the finished wall at the close. It is never the hero subject. |
| **Same emotion maps to the claim.** The calm, eyes-closed character sits beside "Relentless protection. Restful ease." | `desktop-06-y4500.jpg` | The asleep block (slit eyes cut as holes) sits beside "Your reports stay with your company." as rest, not a guard. |
| **"Details that matter."** Real micro-states are shown at large size: pending, safe, a toast. | `desktop-09-y7200.jpg`, `desktop-10-y8100.jpg` | A small strip of real product micro-states: "Sent by Eng. Hany, 17:42", the Remind tap, the version note. Each is an actual component, captioned. |
| **Phones in a row for a flow.** Three or four screens, side by side, for onboarding. | `desktop-07-y5400.jpg` | Section 7, "how it starts": three phone states (invite, first report, the evening PDF), each one real. |

Not to take: the rainbow props and confetti (the old mascot hero failed that way), or the X-post testimonial wall.

## devouringdetails.com

`devouringdetails/`. Rauno's course. Grey surround, white sheet, one orange accent, pictogram tiles with mono labels.

| Move | Screenshots | On Klarable |
| --- | --- | --- |
| **The scroll ruler.** Tick marks run down the left and an orange hairline crosses the page at the reading position, with the CTA tag riding on it. | `desktop-01-hero.jpg`, `desktop-04-y2700.jpg`, `desktop-08-y6300.jpg` | A ruler at the left gutter marked in the day's times (07:00 to 18:00). A 1 px ink line shows where you are. A small "Book a call" tag rides it on desktop only, hidden for reduced motion and on phones. A site level and a time sheet in one. |
| **Pictogram tiles, one idea each, with a mono label.** Line drawings in a single accent. | `desktop-06-y4500.jpg`, `desktop-07-y5400.jpg` | The five trades and the 16-icon set drawn as small line studies on cream tiles, labelled in Plex Mono sentence case (not caps). They serve "Who it's for". |
| **Prose like a letter.** One column, first person ("Before working on this I thought to myself..."), with links inline. | `desktop-02-y900.jpg`, `desktop-05-y3600.jpg` | The founders block written as a short letter from Omar and Mohammed, with their names and real signatures. |
| **Price as the button itself.** "Register Now $249" fills one wide bar. | `desktop-11-y9000.jpg` | Pricing in EGP said once, plainly, on the ink section. The button is centred on its own row. |

Not to take: the orange (Klarable has coral at 1.5 percent; it never runs a page) or the all-caps tile labels.

## interfaces.dev

`interfaces/`. Jakub Krehel's magazine. The hero is type with live design annotations (`oklch(...)`, `x-height`, `12 px`, `Call to action`), and the issues are shown as small specimens.

| Move | Screenshots | On Klarable |
| --- | --- | --- |
| **The annotated hero.** Redline labels with leaders sit on the real heading and button, in mono. They say "this was measured". | `desktop-01-hero.jpg` | The annotated evening PDF: "Manpower 26", "Delay logged 11:00, crane stopped", "Sent by Eng. Hany 17:42" as 1 px leaders in Plex Mono. It reads like a drawing sheet, the buyer's own visual language. |
| **A DialKit-style control with a value readout.** A "Width 268 px" slider changes a real layout. | `desktop-02-y982.jpg`, `desktop-05-y3928.jpg` (Border radius 16px) | One slider in the shading or drag-the-day demo, labelled with the value in mono ("14:00, shade on level 7"). It has touch slop and `pan-y`. |
| **Table of contents as a spec sheet.** A two-column numbered list in mono inside a thin frame. | `desktop-08-y6874.jpg` | The list of fields in a daily site report, set as a spec sheet. It is crawlable text that also reads as a document. |
| **The gift card as a printed object** (a stack of tilted cards with real colour). | `desktop-12-y10802.jpg` | The forwardable pack: the sample PDF and the one-page "how it works" PDF as a small, slightly fanned stack of paper, each downloadable. |
| **An `llms.txt` link in the footer.** | `desktop-99-end.jpg` | Ship `/llms.txt` and link it in the footer, as planned in BRIEF 7. |

Not to take: the subscriber counts and logo grid.

## linear.app

`linear/`. Dark, which Klarable never is, so the principles only.

| Move | Screenshots | On Klarable |
| --- | --- | --- |
| **H1 that names the category, sub that names the era, then the product at once.** The app window starts above the fold. | `desktop-01-hero.jpg`, `mobile-01-hero.jpg` | H1 "Your site engineers send the daily report. You read it by evening.", with the PDF visible in the first 900 px on desktop and peeking on a 390 phone. |
| **Two-tone paragraph.** "A new species of product tool." is in white, and the rest of the sentence greys out. | `desktop-02-y900.jpg` | Each H2 in ink with the proof sentence in stone, kept on one left edge. |
| **Feature chapters with a quiet index.** A large title on the left, a sentence on the right, a small sub-feature list, then one dense product crop. | `desktop-05-y3600.jpg`, `desktop-08-y6300.jpg` | Sections 3 to 6 keep that rhythm: claim, one line, one object. The object differs every time (phone, PDF, owner panel, wall). |
| **Changelog strip with dated dots.** | `desktop-09-y7200.jpg` | "What we shipped", dated, on `/about`. Home links it once. |
| **Isometric line drawings labelled FIG 0.1, 0.2, 0.3.** | `desktop-03-y1800.jpg` | Drawing-sheet captions for the one-line drawings (curtain-wall study, sun and shading), in Plex Mono, written as "Fig. 1 Blockwork, level 7". |

Not to take: the dark ground, the logo wall and the testimonial cards.

## attio.com

`attio/`. White, Inter, with a serif (Tiempos) used only for quotes. A sticky step index sits on the left with product panels on the right.

| Move | Screenshots | On Klarable |
| --- | --- | --- |
| **Sticky left index.** "Build pipeline, Convert leads, Run sales motions..." stays put while the panels change. The active item is ink. | `desktop-02-y1260.jpg` to `desktop-06-y6300.jpg` | Section 4, "How a day becomes a report": "07:10 site opens, 11:00 wind stops the crane, 13:30 test fails, 17:42 sent, evening read". The index stays on desktop and becomes inline headings on phones. |
| **Bold sentence, grey continuation** ("Your team, amplified. Agents prospect..."). | `desktop-02-y1260.jpg`, `desktop-06-y6300.jpg` | The lead sentence pattern under every H2. |
| **A big serif quote alone on white.** | `desktop-11-y12600.jpg` | Not as a testimonial: we have none. The one place for a centred, large line is "Built one day at a time." above the wall. |
| **The product made of panels** (a flow graph, a contact card, a chart), each cut from the real UI. | `desktop-04-y3780.jpg`, `desktop-05-y5040.jpg` | The owner view as three crops: the "4 of 5 sites sent" list, one report card and the Remind tap. All come from `sample-day.ts`. |

Not to take: the announcement bar, "30,000+ customers" and the trademark-style feature names ("Universal Context").

## incident.io (b7 #1)

`incident/`. Warm white, a serif display (STK Bureau), a coral gradient as its single colour field, and Problem and Solution toggles.

| Move | Screenshots | On Klarable |
| --- | --- | --- |
| **The Problem and Solution toggle.** One segmented control flips the scene from "Incidents are slowing you down" to fixed. | `desktop-04-y2700.jpg` | "The pile becomes a page". A sliding two-state control ("Today" and "With Klarable") flips WhatsApp scraps into one report. It is tap-only and the still teaches. |
| **One colour field, used twice.** The coral gradient appears behind the hero product and at the close, and nowhere else. | `desktop-02-y900.jpg`, `desktop-99-end.jpg` | Sky appears once per view as today's block, and the ink section appears once (pricing). The rhythm comes from rationing, not from gradients (Klarable bans them). |
| **Product chapters as tabs that stick to the top** (On-call, Investigations, Response, Status Pages). | `desktop-08-y6300.jpg`, `desktop-09-y7200.jpg` | Only on `/field`, for the five readers: site engineer, PM, owner, technical office, consultant. One sliding tab style. |
| **A serif headline at moderate size with lots of air.** | `desktop-05-y3600.jpg` | Space for hierarchy, not size. H2 at 40 px with 128 px section padding. |

Not to take: the badge row, the logo walls and the case-study video.

## tines.com (b7 #2)

`tines/`. Lilac cream with hand-drawn line objects in three colours, a mascot beside the H1, and mono labels.

| Move | Screenshots | On Klarable |
| --- | --- | --- |
| **The mascot beside the headline, small, never the claim.** | `desktop-01-hero.jpg` | If the crew is in the hero at all, it is one block laid on the wall strip under the PDF, at the size of a word, not beside the H1. |
| **Line-drawn objects as section heads.** A board, a lantern and a coil, each in one colour, open the three pillars. | `desktop-03-y1800.jpg` | The one-line drawings as section art: a curtain-wall elevation, a sun path over a slab, a factory floor in one stroke. Ink line on cream, one Sky fill for "today". |
| **A product video strip with a real playhead** ("Your workspace 0:01 / 2:25"). | `desktop-01-hero.jpg` | The 60 s founder walkthrough, with a visible scrubber and chapters ("send", "read", "find a day"). Opened from a link, never autoplaying. |
| **Coloured outline cards per department.** | `desktop-06-y4500.jpg` | The five trades or seats as outline cards. Ink outline, with one card in Sky if one is "today". |

Not to take: purple, the all-caps pill buttons and the cookie wall.

## rulebase.co (b7 #3)

`rulebase/`. Ink then cream, with plaster-relief photography as its owned medium and live HTML "case" specimens in mono.

| Move | Screenshots | On Klarable |
| --- | --- | --- |
| **One physical art medium, photographed.** Plaster relief fills the hero half and textures each step card. | `desktop-01-hero.jpg`, `desktop-02-y900.jpg` | Our medium is masonry, so photograph it: a real running-bond blockwork wall shot raking at golden hour in Cairo. It is the hero ground, the texture of the wall of days and the close. |
| **A specimen floating on the art.** A dark card reads "Checking the invoice... Day 1 to 5, 18 sources checked". | `desktop-01-hero.jpg` | The evening PDF and a small "Sent by Eng. Hany, 17:42" card float on the wall photo. The text is in HTML, not baked into an image. |
| **Scatter to grid.** Case cards are loose around a statement, then gather into an ordered board "closed in SLA". | `desktop-07-y5400.jpg` to `desktop-09-y7200.jpg` | "The pile becomes a page": scraps scattered around "Your site engineers already write the day down. It just lives in fifty places." gather into the report grid. It happens once, at rest by 40 percent cover, and reduced motion shows the end. |
| **Systems diagram with real nodes** (evidence on the left, the agent in the middle, outputs on the right). | `desktop-10-y8100.jpg` | "Who reads it": the engineer's phone, then the report, then owner, PM, technical office and consultant. One hand-drawn diagram with 1 px leaders. |

Not to take: the stat row (98%, 4x, 50+ hrs) and the fintech logos.

---

## Signature ideas these refs support

| Idea (BRIEF 9 and Omar's list) | Refs that show the craft level |
| --- | --- |
| Dated report cover with credited art | Dia Friday Brief (`dia/desktop-02-y900.jpg`) |
| Rough to clean | Granola brief (`granola/desktop-04-y3093.jpg`) |
| Annotated evening PDF | interfaces.dev hero (`interfaces/desktop-01-hero.jpg`), Linear FIG labels (`linear/desktop-03-y1800.jpg`) |
| Day ruler and sticky day index | devouringdetails ruler (`devouringdetails/desktop-04-y2700.jpg`), Attio index (`attio/desktop-03-y2520.jpg`) |
| Sun and shading dial (DialKit) | interfaces.dev slider (`interfaces/desktop-02-y982.jpg`) |
| One-line drawings (curtain wall, factory) | Tines objects (`tines/desktop-03-y1800.jpg`), devouringdetails tiles (`devouringdetails/desktop-07-y5400.jpg`) |
| The pile becomes a page | Rulebase scatter (`rulebase/desktop-07-y5400.jpg`), incident.io toggle (`incident/desktop-04-y2700.jpg`) |
| Crew with a concept | Family's world (`family/desktop-01-hero.jpg`, `family/desktop-06-y4500.jpg`) |
| Wordmark footer on the finished wall | Granola (`granola/desktop-99-end.jpg`) |
| Map of Egypt | No ref here shows it. It needs its own study, and it must never read as surveillance (BRIEF 9 lists the sample-company map as not for v1). |

## What none of them do, which is Klarable's opening

Every reference proves itself with logos, stars, counts or quotes. Klarable has none and invents none, so the craft has to sit in the sample objects themselves: one consistent invented day, true to the minute, annotated like a drawing, signed by a named engineer, dated to the last real working day in Cairo.
