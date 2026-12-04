# Plan 5: a brand-first home page for klarable.com

Written 4 Dec 2026. Angle: brand-first. The Klarable concept (each day's report is a block, the blocks build a wall, today is the one Sky block, and one block is awake) and its crew carry the story. Art direction leads every section. The page must still pass the ten-second test: a stranger knows in seconds that Klarable Field is a daily site report app for construction companies, and what to do next.

Sells Klarable Field first. Shows, through the brand itself, that Klarable is a company that will build more.

Built on `docs/landing/BRIEF.md` (read in full) and the syntheses `synthesis/art.md`, `synthesis/taste.md`, `synthesis/benchmarks.md` (read in full), plus `synthesis/seo.md` s4 to s8, `synthesis/conversion.md` s6 and `synthesis/buyers.md` s7 to s9. Brand facts from `brand/FINAL.md`, `brand/platform.md`, `brand/canon.md`, `brand/taste.md`, `brand/system/mascot-role.md`, `brand/discovery/insights.md`, `brand/handoff/device/README.md`, `brand/handoff/motion/README.md`, `brand/handoff/crew/README.md`, `brand/handoff/photography/README.md` and `brand/handoff/copy/approved-copy.md`. Research files read for this angle: `research/taste/t3-brand-concept.md` and `research/benchmarks/b8-mascots-characters.md` (both in full). Sample data from `apps/website/src/lib/sample.ts` (Tower B, New Cairo; Day 214 of 540; 46 people; sent 17:42).

"BRIEF R4" means ruling R4 in BRIEF section 2; "rule 12" means BRIEF section 3, rule 12. Nothing here invents a customer, number, logo, quote or price. Anything in [brackets] is a founder or product decision that must be true before it ships. Every `CONFIRM` line in `copy.ts` stays off the live page until Omar clears it (rule 17).

---

## Fresh evidence for this plan

The shared web-search budget was spent before this track ran (both search attempts refused). New evidence comes from direct fetches of primary pages on 4 Dec 2026. Ratings use the BRIEF scale.

| # | Source | What it says | Rating | What it changes here |
| --- | --- | --- | --- | --- |
| F1 | NN/g, The Aesthetic-Usability Effect (published 3 Feb 2024, reviewed 1 Sep 2026): https://www.nngroup.com/articles/aesthetic-usability-effect/ | "users' tendency to perceive attractive products as more usable." Kurosu and Kashimura tested 26 ATM layouts with 252 people: "users are strongly influenced by the aesthetics of any given interface." Caveat: "A pretty design can make users forgiving of minor usability problems, but not of large ones." | Strong (classic study, NN/g summary) | Craft is not decoration for a company with no customers: it is read as competence. But beauty cannot rescue an unclear hero. Both goals, in that order. |
| F2 | NN/g, First Impressions Matter (Fessenden, 2017): https://www.nngroup.com/articles/first-impressions-human-automaticity/ | "a decision on aesthetics is made as early as 50 milliseconds"; Fogg: "the more prominent an element is on a page, the higher its impact will be on the overall credibility of the site"; "Avoid competing, equally salient calls-to-action"; "Don't use intuition to assess people's first impressions of your designs." | Strong | The most prominent thing in the hero must be the thing we most want judged: the product on the wall. The block is the most alive, never the most prominent. Test, do not guess. |
| F3 | xAI, Designing Grok Bot: https://grok.com/news/designing-grok-bot | "A Bot may be idle, thinking, working, waiting, blocked, or done." "The avatar now shows what the Bot is doing as well as which Bot it is." "keeps the basic construction consistent, using simple shapes and expressive eyes", varied by "controlled variations". Watercolour and clay "carried too much detail at sidebar scale." At rest: "calm and slightly curious." | Moderate (first-party design account) | Every crew appearance carries a state with a word beside it. One construction (the 1.90:1 block), colour as the only variation. Resting look: calm, eyes on the work. |
| F4 | GitHub brand, Mascots: https://brand.github.com/graphic-elements/mascots | "Don't use mascots as logos." "Don't use mascots to explain, interrupt, or sell." "Don't use mascots for serious topics." | Moderate (official guideline of a top mascot brand) | The crew never carries a claim, never interrupts the reader, never sits near price, data or records. Words and product sell. |
| F5 | Ragged Edge, Granola case: https://raggededge.com/partnerships/granola | Cut-and-paste illustrations called "findings", layered "to show a well-spent working day"; "An in-house interactive tool lets the team create endless executions"; the site as "A digital experience that feels like a haven"; "human imperfection trumps rigid process every time." | Moderate (agency's own account) | Our version of "findings" is the wall. One generator (`wall.js`) makes every wall on the site, the OG cards, LinkedIn posts and the PDF ribbon. "A working day well spent" is literally our story. |
| F6 | Sam Stephenson, Meet the new look Granola: https://www.granola.ai/blog/a-new-look-for-granola | The brief: "something approachable and optimistic, a bit rough around the edges, but sharp enough to feel like a serious tool." The logo is "hand-drawn and deliberately imperfect"; "It doesn't look like something a committee would produce, which is the point." | Moderate (founder's account) | Klarable's version of the same balance: the crew brings warmth; engineered precision (Section wordmark, Plex, drawing-sheet captions, exact data) keeps it serious. The page should feel made by people, not generated. |
| F7 | LinkedIn B2B Institute, The 95-5 rule: https://business.linkedin.com/advertise/resources/b2b-institute/b2b-research/trends/95-5-rule | "95% of your potential buyers aren't ready to buy today." "the brand that is most easily remembered is the brand that gets bought." Link the brand to "relevant buying situations, also known as category entry points." | Moderate (vendor research with Ehrenberg-Bass) | The brand-first case in one line: most visitors will not book today, so the page must leave a memory that comes back at a trigger moment. Each story beat is tied to one trigger (a new site starts, a client disputes progress, month-end claim). |
| F8 | Charlie Deets, The strategy behind Dia's design: https://browsercompany.substack.com/p/the-strategy-behind-dias-design | "we also aim to deliver our brand feeling through this UI"; the goal is "something no one would have to learn". The essay's only art is one credited header image. | Moderate | Brand feeling lives inside the product UI (our coded mocks), not on top of it. Correction to earlier files: the essay itself says little about art strategy; the credit-every-image practice rests on the live Dia pages (b2), not this essay. |
| F9 | Ehrenberg-Bass distinctive assets page: http://marketingscience.info/research-services/distinctive-assets | Only lists Romaniuk's book *Building Distinctive Brand Assets*; no definitions on the page. | n/a | The fame and uniqueness test below is described from Romaniuk's published framework as already summarised in `brand/platform.md` s12, not from a fresh read. Rated Weak until the book is read. |

---

## 1. The plan in twelve lines

1. **Brand-first does not mean mascot-first.** It means the brand's one idea is the page's skeleton: the scroll is one working day, and each section lays one more block. The concept explains the product, so leading with it serves both goals at once (t3 s5; F5).
2. **The wall is the hero's ground, the product stands on it, one block is awake.** Phone report and evening PDF are the biggest thing (rule 4; F2). They stand on a short running-bond wall. Today's Sky block is lowered into the top course when the report is sent. The awake block sits on that course, eyes on the product.
3. **Every section has an art plate, chosen from one small cast:** the wall, the block, the coded product, real credited site photography, the photographed paper "before", the report seal. Nothing else (rule 35; art s4.1).
4. **One Sky unit per view, and it always means today.** This is the page's single colour rule and its quiet thread: the eye learns in the hero that blue means today, and every later section uses that meaning (FINAL.md; device README).
5. **Five crew moments, each a state with a word beside it:** awake (hero), sent (Try it, the one big celebration), reminded (owner), introduced ("Meet the crew."), asleep (close). Never on the PDF, price, records, founders or FAQ (F3, F4; BRIEF rule 36).
6. **"Meet the crew." gets a short band on home, after the product story and before the money.** The visitor has met one block three times; now the four are named by the report part they stand for. Playful dial up once, then the register turns grown-up (b8 s4 placement F; approved line).
7. **The only sequence on the page is the wall being laid**, because it shows "one report per day", which is the content (R5). Twice: the report parts in section 3, the count wall in section 7. Nothing else staggers.
8. **The count wall is the deliberate full-width break.** Tower B's 214 working days, edge to edge, one Sky block at the top. "Built one day at a time." stops being a slogan and becomes a picture (taste 4.3; t3 s5 row 6).
9. **The PDF is drawn like a technical sheet**, with mono callouts, the seal pressed once, and a ribbon of the week's units in its header. The artefact is the reference customer and the brand's best print object (rule 12; art 2.9).
10. **The founders are real people with real signatures.** The crew is never near them. Craft plus faces is the trust we have (rule 13; F1).
11. **The brand shows Klarable will grow without naming unbuilt products.** The mason's line, which in the device means "the day is not finished", runs on past the last block in the footer: more to build. The footer descriptor says operations software for construction, contracting and trading companies; Field is the first product (approved descriptor; device README).
12. **The machine layer reads the same facts.** Title, H1, definition line, H2s, schema and `llms.txt` say "Klarable Field, daily site report app". Art is labelled and never carries a fact (rule 40).

---

## 2. Why brand-first, and where it must stop

### What the evidence supports

- **Memory decides most B2B buying, later.** 95% of buyers are not in market today, and the most easily remembered brand gets bought (F7, Moderate). Klarable's Egyptian buyers arrive through Mohammed, WhatsApp and referrals (BRIEF 7.1). The page must leave something to remember and something to forward.
- **A distinctive asset is only useful if it is consistently tied to the brand.** Klarable's candidates: the wall with one Sky block, the see-through block, the Section wordmark (`brand/platform.md` s12). The category has no characters and no owned device (`insights.md`; BRIEF 4.2 point 9). The plan repeats one wall and one block everywhere, the same way, so they can become ours.
- **Craft is read as competence.** Attractive interfaces are judged more usable (F1, Strong), and "design look" was the top credibility cue in Fogg's study (rule 14). For a company with no customers, the finish of the page is part of the proof.
- **Characters help when they are part of the explanation and hurt when beside it.** Faces on explanatory graphics raise comprehension, d about 0.3 (Brom et al. 2018); spokescharacters raise liking but cut recall of facts when they drift from the message (Garretson and Burton 2005). Both via b8 R1 and R4.
- **Omar's own taste points here.** "The quiet wall with one block awake" won two of his pairwise votes; "inline glyph beats the big hero"; "the character leads the website" (2 Dec); then "unclear and mascot-focused" about the build that followed (`brand/taste.md`; t3 s1.4; taste 2.1).

### Where brand-first must stop

1. **The block never explains the pitch.** The H1, the definition line and the product carry the meaning (F4; rule 4).
2. **The block is never the biggest thing in the first screen** (F2; R3).
3. **No borrowed art in the hero, no mood art anywhere** (R7).
4. **No stagger outside the wall** (R5). No pins in the hero (R6).
5. **The brand never claims a fact.** "Built one day at a time." is a picture of what the product does; the plain sentence under it states the job (R11).
6. **The crew stays in the brand's written lanes:** never on the owner panel (R4), money, records, security, the PDF or the founders (`mascot-role.md` s3).

**The lesson from crew v3** (t3 s2.1): "the character leads" meant "the concept leads, through the character". It did not mean a new cast, louder colours or more props. This plan takes the concept further and the character smaller.

---

## 3. The brand spine: one working day, one course

The scroll is one day at one invented site (Tower B, New Cairo), told in time. Each section adds a block, so by the close the wall is complete and the site is closed for the night. Time is shown inside the art and product (mono stamps in captions and mocks), never as an eyebrow above a heading (rule 34).

| # | Section | Time in the day | What is laid | Buying situation it anchors (F7) |
| --- | --- | --- | --- | --- |
| 1 | Hero | The whole day, compressed | Today's Sky block lands | "I want to know what happened on my sites today" |
| 2 | Five places | Last night, 10 pm | Nothing: the pile has no wall | "I was surprised by a site again" |
| 3 | One report, five readers | 7:00 to the 28th | The report's parts, one unit each | "A new site starts" (no habit to break) |
| 4 | Try it | 17:40 | The visitor lays today's block | "Can I see it myself?" |
| 5 | The PDF | 17:42 | The week ribbon on the PDF | "The consultant asked for records" |
| 6 | Before anyone asks | 18:00 | The data wall, one Sky per site | "A site went quiet" |
| 7 | Built one day at a time | Day 214 of 540 | The count wall, edge to edge | "Month-end claim items cut for lack of evidence" |
| 8 | Meet the crew | After work | The four blocks on one course | (brand memory) |
| 9 | How it starts | Your first day | One block: your first site | "Can we afford to try?" |
| 10 | Records and founders | Every day after | A short, finished course under the founders' text | "Is my data safe? Who are these people?" |
| 11 | Questions | Any time | None | Leftover doubts |
| Close | Night | Wall complete, block asleep | "Who will I meet?" |
| Footer | Tomorrow | The mason's line runs on | "Will this company last and grow?" |

The story spine, in Pixar's form (b8 s6): every day, the owner chases his sites after dark. One day, the site engineer fills the report on his phone as the day goes. Because of that, it is sent before he leaves site. Because of that, the owner sees every site by evening. Until finally, he stops calling. Before anyone asks.

---

## 4. The art direction system (applies to every section)

### 4.1 Ground, colour, type

- White ground. Ink #1D2B45 text and buttons with white labels. No cream anywhere (R2).
- Sky #7AB3E0: one unit per view, always today. Never text, a character or a prop (rule 33).
- Deep #2D6AA3: links and focus rings only. Sun and coral: rare, on art. Coral dashed edge only for "Not sent yet" or "Missed".
- The wall's concrete in neutral greys on the website (`brand/taste.md` 2 Dec: neutral greys replace warm stone). The crew's face uses the same grey as laid units.
- IBM Plex Sans and Plex Mono only. Mono for data inside product objects and for captions under art. Sentence case. About seven sizes: H1 64/40 px, H2 44 to 48/30 px, lead 20 px, body 17 px at 1.55, caption 13 px mono (benchmarks s7).

### 4.2 The drawing sheet

The page borrows the language of the buyer's own documents: drawings and site reports.

- Every art piece sits in a `<figure>` with a Plex Mono `<figcaption>` under it, like a drawing title block: what it is, sample label, credit. Example: "Tower B, New Cairo. Sample site, invented data. 4 Dec 2026, 17:42." Captions go below, never above a heading (taste 2.13).
- The PDF and the owner panel carry 1 px leader callouts in mono (benchmarks finding 16).
- One left edge for titles and content. Hairlines only where a drawing would have one. Few separators (taste 4.3).

### 4.3 The cast, and where each may appear

| Cast member | Medium | Job | Where | Never |
| --- | --- | --- | --- | --- |
| The wall | Code (`wall.js`, `Wall.tsx`) | Brand world and the record; today's unit is Sky | Hero ground, section 3 course, section 6 data wall (stack bond), section 7 count wall, close, footer, OG images, PDF ribbon | Behind body text; as a texture with no today |
| The block (crew) | Code, ported from `crew.py`, v3 motion engine in 2D | A state made visible | Five moments (s6 below) | PDF, price, records, security, founders, FAQ, owner panel interior |
| The product | Live server HTML | Explanation | Hero, 3, 4, 5, 6, 7 | As an image, as video at launch |
| Site photography | Real, credited, graded (`photography/grade.py`) | "This is a real place" | Section 3 opener laid in units; founders | Text on top; people as the hero |
| The paper "before" | A real photographed still life on white | The problem | Section 2 | As page ground |
| The report seal | Graphic device on the PDF | "This page is the day's record" | Section 5, pressed once | Character; on data; imitating an official seal |
| One archival plate [Ask D8] | Met 432618, 1846 account book of hours, ink duotone | "People have always written down the day" | Section 2, beside the still life | Hero; mood |

### 4.4 Treatment

- Photos and the archival plate: ink duotone or the Klarable grade, one still print grain baked in, clean cuts along mortar lines (art s4).
- Image reveals: `clip-path: inset()` from bottom to top, like a course rising, once (art 6.1 idea 6).
- Art may be lowered into place by at most 24 px, finished by `animation-range: entry 0% cover 40%` (art 7.1).
- Text never sits on a photo. Type never crosses a mortar joint (device README).

### 4.5 One Sky per view: the audit

Each section below states where its one Sky unit is. Where two would meet in one viewport (for example the hero wall and a progress course in the nav), the second one shows stone until the first leaves the viewport. A Playwright check samples every 400 px of scroll at 390 and 1440 wide and counts Sky-filled elements in view. **[check]**

---

## 5. Navigation

**Desktop header** (sticky, compact, opaque white, 1 px bottom hairline so it has a visible edge on white):

- Left: the Section wordmark alone (company brand, FINAL.md). Links to `/`.
- Centre: three anchors: How it works (`#how-it-works`), Pricing (`#pricing`), Questions (`#questions`). Plus "Field" linking to `/field` once that page is rebuilt.
- Right: "Book a 30-minute demo" (small ink button, lighter than the hero button). On phones: "Book a demo" plus a menu button.

**The progress course** [Ask D-nav; default on, desktop and phone]: a 6 px running-bond course along the header's bottom edge, one unit per content section. As each section passes, its unit is laid (lowered 4 px, `duration-lay` 420 ms, once). The section in view is Sky; every laid unit before it is stone. Rules:

- Hidden over the hero and over the close, which carry their own Sky (one Sky per view).
- `aria-hidden`; the anchors are the real navigation.
- No motion under reduced motion: units appear laid.
- It is the brand concept turned into a reading aid: you are on today's block (benchmarks idea 9; DD's datum line).

**Never in the header**: the crew, a phone number, a second button, a chooser for language (English only).

---

## 6. Crew budget

| Moment | Section | State | Size (block height) | Motion | Word beside it |
| --- | --- | --- | --- | --- | --- |
| 1. Awake | Hero, on the top course of the wall | Neutral, then pleased for 600 ms when today's block lands | 40 px desktop, 28 px phone | Eyes open (blink), glance to the Sky block, small nod; follows the pointer only within about 200 px; stops within 5 s | None needed: the Sky block carries "Sent 17:42" in mono |
| 2. Sent | Try it, beside the phone | Sent (burst) | 56 to 72 px | The shipped hop and stomp, once, when the visitor presses Send | "Report sent. 17:42." |
| 3. Reminded | Before anyone asks, outside the owner panel at its edge | Focused, then pleased | 40 px | Turns toward the late site; on Remind, one small hop; the hole fills Sky | "Reminder sent to Warehouse 3" |
| 4. Introduced | Meet the crew | Neutral, each in its colour | 56 px | None on entry; on hover or tap, the one touched looks up (eyes only) | Each member's job in plain words |
| 5. Asleep | Close, on the finished wall | Drowsy, slit eyes | 40 px | None (still pose) | "Site closed for the night." in mono |

Rules (BRIEF rule 36; crew README; F3, F4):

- One crew engine instance runs at a time. Off-screen stages pause. Idle life stops within 5 seconds or on first scroll (rule 30).
- Resting gaze on the product or the headline, never at the visitor (b8 R6).
- Crew v3 is retired: one 1.90:1 body, option-14 see-through eyes with plain round pupils, members differ by colour only (stone, sun, deep, coral), never Sky, no 3D, no props (taste 4.7).
- Names (Closer, Counter, Planner, Chaser) stay internal (benchmarks C18). Public labels are jobs.
- Decorative instances `aria-hidden`; state-carrying ones have visible text beside them.

---

## 7. The page, section by section

Each section lists: its single job, the visitor's question, evidence, headline and sub (drafts need Omar unless marked approved), what is shown, phone composition, motion, CTA, how it serves BRANDING and COMMUNICATING, the Sky check and the word budget.

---

### Section 1. Hero `#top`

**Job.** Say what Klarable Field is, show it, offer the next step, and plant the brand's one image.

**Visitor question.** "What is this, is it real, and what do I do?"

**Evidence.** NN/g ten-second finding and 57%/74% attention above the fold and in two screens (rule 1, Strong). Prominence drives credibility (F2, Strong). Product as the biggest thing in the hero (rule 4; StatusCake +96%, Moderate). Inline glyph and quiet wall leans (`brand/taste.md`). Hero ruling R3. Live date in the product only (R14).

**Words (in this order, all plain HTML, full opacity at first paint).**

- H1 (keep): **Every site's daily report, on your phone by evening.**
- Definition line: "Klarable Field is a daily site report app for construction and contracting companies in Egypt." (94 characters; rule 3.)
- Two-seat line: "Your site engineer fills it in on his phone during the day. You get one signed PDF per site every evening." [signature confirmed against the build, claims register]
- Primary CTA: **Book a 30-minute demo**. Second door beside it, as a text link: "See a sample evening report (PDF)".
- Under the buttons, one line: "30 minutes with Omar or Mohammed, the founders." [add "On a call or at your office." only once confirmed]

**What is shown.**

- **Product (biggest):** the engineer's phone showing Tower B's report, and the evening PDF partly behind it, both live HTML with sample data (rule 4). The phone's typed entries use the Granola colour rule: what the engineer typed in ink at reduced weight ("46 on site", "pump late 40 min"), what Klarable formatted in full ink (rule 9 of BRIEF s9 idea 1).
- **Art (ground):** a short running-bond wall, about four courses high, under the phone and PDF, so the product stands on the record. Width: the right column on desktop, full width on phones.
- **Today:** the last unit of the top course is an empty slot at first paint. About 400 ms after the product paints, today's Sky unit is lowered into it at a 7 degree tilt, level before it touches, `ease-lay`, 420 ms. Yesterday's unit cures to stone (motion README principle 5). A mono caption sits under the wall: "Today, Thu 3 Dec 2026. Tower B sent 17:42. Sample site, invented data."
- **Crew:** the awake block on the top course, next to the Sky slot, at the wall's own course height (moment 1).
- **The live date** [R14]: server-rendered in Africa/Cairo, revalidated daily, the most recent working day in the Egyptian week (Sat to Thu). On a Friday, like today, the caption reads "Friday is the rest day in Egypt. Thursday's reports below." That one line says "we know your week" without a clock widget (benchmarks C13).

**Phone composition (375 x 667).** Header, H1 (40 px, three lines), definition line, two-seat line, the button full width with its bottom edge above 550 px (rule 37), the second door, then the product and wall peek in at the fold. The block appears only once the wall is in view.

**Motion.** Only the Sky unit and the block move. Text, buttons and the product never animate in. Hero settled by about 1 s; block idle stops by 5 s. Reduced motion: the Sky unit is already laid, the block is neutral and still.

**CTA.** Primary, centred under the copy on phones, left-aligned with the text column on desktop (the copy block is left-aligned with its paragraph; single centred CTAs apply to standalone rows).

**BRANDING.** The one image the visitor will remember: a phone report standing on a wall, with one blue block landing and one block awake. It is the brand's whole idea in one frame, done with engineered precision (F6's "sharp enough to feel like a serious tool").

**COMMUNICATING.** H1, definition line and product say what it is before the art says anything. The art then explains "one report per day, today is the blue one" without a word.

**Sky check.** The Sky unit in the hero wall. The nav progress course is hidden here.

**Words.** About 60.

**Option B for the five-second test** [Ask D1]: the block as an inline glyph at cap height before "daily report" in the H1 (Phantom pattern, b8 3.3), and no block on the wall. Test both on phones with 15 owners (s12).

---

### Section 2. Five places `#today`

**Job.** Name the status quo without contempt, and set up the record.

**Visitor question.** "Is this mess normal? Is it my problem?"

**Evidence.** Rule 10 (name the status quo, never lead with WhatsApp; Opteam owns that hook). Benchmarks finding 14 (name the mess, Moderate). Art: the paper still life is "the best-fitting" problem picture (art 6.1 idea 2). Insight 1 and 2 in `insights.md` (hypotheses).

**Words.**

- H2: **Today, the site's day lives in five places.**
- Plain line: "WhatsApp groups, voice notes, photos with no date, calls, and a sheet written at night. Keep WhatsApp for talking. Keep the record in Klarable."

**What is shown.**

- **Art (lead):** one photographed still life on white: a carbon-copy site diary with a few hand-written lines (invented: "Slab B3 pour tomorrow, 7 am"), a phone face-down with a cracked case avoided (canon 6: no defects), an Excel printout with a pen. Shot for real, as objects, no WhatsApp marks or green (rule 35). Caption: "The day's record today. Photographed for Klarable, invented content."
- **One gesture** [default: on scroll into view, once]: the still life is cut along a mortar line, and the right part rises as a single clean page: one row of Tower B's report in Klarable's layout. Clip-path from bottom to top. No crew.
- **Archival plate** [Ask D8; default on, as option B-lite from BRIEF s10]: beside the still life, smaller, the 1846 *Interior Decorator's Account Book of Hours Spent* (Met 432618, CC0), ink duotone, caption with title, maker, date, holder and "public domain". Plain line under it: "People have always written down the day." This is the one borrowed artwork on the page. The full four-plate history strip moves to its own article (s10).

**Phone.** Still life full width, the clean page under it, the plate as a small figure after the text.

**Motion.** One clip-path reveal. Reduced motion: both states shown side by side.

**CTA.** None.

**BRANDING.** Real photographed objects on white make the page feel made, not generated (F6). The plate adds a quiet, crafted culture moment that passes the record test (art 2.1).

**COMMUNICATING.** Every owner recognises his own evening. The line names the enemy as the scroll, not the app.

**Sky check.** None. The pile has no today. This absence is the point.

**Words.** About 50.

---

### Section 3. One report, five readers `#how-it-works`

**Job.** Show how one report is made on site and who uses it, so every seat in the buying group sees itself.

**Visitor question.** "Does it work like that? Will my engineers use it? What does my PM or technical office get?"

**Evidence.** Five seats, one story (rule 5; Gartner: group-relevant content raised consensus 20%, Moderate). The site engineer writes it (R12, 36 job ads). Representational animation helps (Höffler and Leutner, d = 0.40, Strong). Sticky rail, native scroll (benchmarks C5). t3 s5 row 2 (each finished part is a unit lowered into a short course).

**Words.**

- H2: **Your engineer fills in one report, on site, during the day.**
- Plain line: "Manpower, equipment, work done, photos, issues, tomorrow's plan and his signature. One report, the same shape, from every site."
- Five short beats, each an H3 with one sentence (these also serve the skimmer):
  - "7:00. The site engineer starts today's report." [copy yesterday only if it ships]
  - "14:00. He adds the slab pour and three photos as he walks the site." Privacy line under the photo step: "Photos go to your company's account only."
  - "17:42. He signs and sends it before he leaves."
  - "Evening. The owner reads it. Next morning, the consultant has it."
  - "The 28th. The technical office finds every day for the monthly payment claim." [only the parts that are true: find by date, export]
- Engineer's line, once: "His name is on the report the owner reads." (The anti-surveillance line goes in FAQ, s7 section 11.)

**What is shown.**

- **Opener (real place):** one site photograph laid in units (device job 5): the interim Luxor frame r13-01 (CC0) or the Cairo shoot when it exists, clipped by four or five unit shapes in a single course. Caption with credit. This is the page's only photo of a site.
- **Sticky rail (desktop):** left, the seven report parts as a list; right, the phone. As you scroll, the active part goes to full ink and the phone fills that part. Each finished part drops one small unit into a short course beside the phone (the wall being laid, the page's allowed sequence). The seventh unit, the signature, is lowered as the Sky unit: today's report is complete.
- **Five readers:** a simple line diagram under the rail: engineer, PM, owner, consultant, technical office, each a text label on the datum line, the report travelling left to right as a PDF icon. No faces (founders and readers are never blocks).
- **Crew:** none.

**Phone.** No pin. Seven steps stacked; each step has its phone state as a still with a caption; the course builds as each step enters view. The line diagram becomes a vertical list.

**Motion.** Scroll selects states, it does not scrub a film (taste 4.6). At most one pin [Ask D11] here on desktop, under about one extra viewport, captions repeated in plain HTML. Reduced motion: all seven states shown as stills, the course complete.

**CTA.** None (the next section is the hands-on door).

**BRANDING.** The concept becomes mechanics: parts become units, the last unit turns blue. The site photo cut into blocks shows the brand device holding a real place (Stripe's hidden-logo idea in masonry, benchmarks idea 12).

**COMMUNICATING.** The H3 list read alone tells the day. The PM, technical office and consultant each get a sentence about what they receive.

**Sky check.** The signature unit in the short course. The nav course shows stone while this unit is in view.

**Words.** About 130.

---

### Section 4. Try it `#try-it`

**Job.** Let the visitor prove the claim himself, and give the brand its one big emotion.

**Visitor question.** "Can I see it myself, without a sales call?"

**Evidence.** Interactivity is the active ingredient (Tversky, Morrison and Bétrancourt 2002, Strong). Keep and upgrade the live Try-it phone (BRIEF s6 "Keep"). Big moments need real celebration (`brand/taste.md` supervote). Celebration lives in the crew (motion README principle 8).

**Words.**

- H2: **Fill in a sample report yourself.**
- Plain line: "Four steps. The PDF on the right updates as you go."
- Method note under the demo: "Sample company and invented data. Times are illustrative."

**What is shown.**

- **Product:** phone on the left, the evening PDF on the right (side by side on desktop, PDF under the phone on phones). Four steps: people on site (a stepper with touch slop and `pan-y`, DialKit feel), work done (pick from two lines), a photo (pick one of three sample photos), sign. Each change updates the PDF in place with a 240 ms swap.
- **Send:** a big ink button. On press: scale 0.97, then the report is sent. The PDF gets its "Sent 17:42" stamp in mono (not the seal; the seal belongs to section 5). Under the phone, a single course of this week's units (Sat to Thu) lowers today's unit as Sky.
- **Crew (moment 2):** the block beside the course does the shipped Sent celebration (hop and stomp) once. "Report sent. 17:42." sits right under it (mascot-role s4: numbers right under it).
- **"Play again"** as a text button that resets.

**Phone.** Phone, then the PDF as a collapsed card that expands after Send, then the week course and the block. 44 px targets.

**Motion.** Only on the visitor's input. Reduced motion: the stamp appears, the unit appears laid, the block shows the "sent" pose still.

**CTA.** After the demo, centred on its own row: **Book a 30-minute demo**, with "See a sample evening report (PDF)" beside it.

**BRANDING.** The visitor lays today's block himself. The brand's moment becomes his action, which is the strongest memory the page can make.

**COMMUNICATING.** Cause and effect in one view: what the engineer types becomes what the owner reads.

**Sky check.** Today's unit in the week course after Send. Before Send, none.

**Words.** About 40.

---

### Section 5. The evening PDF `#daily-site-report`

**Job.** Show exactly what the owner gets, at full size, and let him keep it.

**Visitor question.** "What do I actually get every evening?"

**Evidence.** The PDF as reference customer and honest proof (rule 12; reviewers praise the report that "makes me look like the professional I believe I am", Moderate). Drawing-style callouts (benchmarks finding 16). Keyword H2 (SEO rule 7). Seal as graphic device only (R17; art 2.9).

**Words.**

- H2: **What goes into a daily site report.**
- Plain line: "Every evening, one signed PDF per site: manpower, equipment, work done, photos, issues, tomorrow's plan and the site engineer's signature."
- Synonyms, once: "Also called a site diary, a daily log or a DPR." (SEO rule 8.)
- The field list as plain text under the PDF (rule 40), and "Your client or consultant can get it too. You choose who." [if true]

**What is shown.**

- **Product (lead):** the sample PDF of Tower B at large size, live HTML styled as a printed page (A4 proportion, page number, print date, sample company logo, "Sample" marked calmly). Report ID in mono (DSR-2026-1129-B4).
- **Art on the product:**
  - The **week ribbon** in the PDF header: a single course of this week's units, today's in Sky (t3 s5 row 5). It is the brand printed on the product, and it travels with every PDF an owner forwards. [product decision: Ask D-ribbon]
  - The **seal** [Ask D-seal]: Klarable's own report seal (date, report ID in Plex Mono, signature line), pressed once when the PDF enters view: from scale 1.15, rotate at most 6 degrees, 380 ms, `ease-set`, no bounce, colour from a token. Never imitates a ministry or syndicate seal (canon 10).
  - **Callouts:** six mono labels with 1 px leaders: "Manpower: 46 on site", "Blockwork level 7: 82%", "Delay logged: pump 40 min late", "11 photos, each with its time" [only if photo time is kept], "Tomorrow's plan", "Signed by Eng. Hany, site engineer". Drawn once (240 ms each, no stagger beyond the leader draw; Omar's rule outranks the 80 ms spec in benchmarks s7).
- **Crew:** none. The PDF is something a client may see (`mascot-role.md` s3).

**Phone.** The PDF at full width, pinch-zoom allowed; callouts become a numbered list under it, numbers matching small ink dots on the page.

**Motion.** One seal press, one callout draw. Reduced motion: both shown at rest.

**CTA.** Centred row: **Book a 30-minute demo** and "Download the sample PDF". The download goes to `klarable.com/sample` (stable URL, clean OG preview for WhatsApp).

**BRANDING.** The print object carries the brand quietly: wordmark, week ribbon, seal, Plex. The PDF is where the brand lives in the owner's inbox every day.

**COMMUNICATING.** The keyword H2, the field list in text and the synonyms make this the section search engines and assistants quote. The owner sees his deliverable, not a promise.

**Sky check.** Today's unit on the ribbon.

**Words.** About 80.

---

### Section 6. Before anyone asks `#owner`

**Job.** Show the owner's evening: every site on one screen, and what happens when one is late.

**Visitor question.** "Can I see all my sites at once? What if one doesn't send?"

**Evidence.** Approved line (`approved-copy.md`). Data wall rules (device README job 2). Crew outside the owner panel (R4). The Remind moment as "the best moment on the current page" (t3 s2). Test line warning: no Egyptian source yet shows owners chasing by phone (R11).

**Words.**

- H2 (approved): **Before anyone asks.**
- Plain line: "See which sites have sent today's report, on one screen. Remind the ones that haven't." [Remind confirmed]
- Points as short plain sentences beside the panel: "4 of 5 Egyptian sites sent." "Riyadh sends on its own week." "Dubai is resting today." (sample data; work weeks per country, FINAL.md).

**What is shown.**

- **Product (lead):** the owner's evening panel (laptop on desktop, phone on phones), with the five sites from `sample.ts`. Inside the panel, a **data wall**: stack bond, one column per site, one row per working day of this week in that site's country. Today's row has one Sky unit per site that reported. Warehouse 3, Sokhna, shows a coral dashed hole labelled "Not sent yet" (due 18:00). Dubai Marina shows "Rest day".
- **Interaction:** a "Remind" button on the late row. Press: the reminder line appears ("Reminder sent to Warehouse 3"), and after a short beat the hole fills and the unit lands Sky with "Sent 18:06".
- **Crew (moment 3):** one block outside the panel, at its lower edge, sitting on a three-unit divider. It turns toward the late row; on Remind it does one small hop. It never enters the panel or touches a number (R4; FINAL.md).

**Phone.** Panel full width; the block sits under the panel, beside the divider.

**Motion.** Only on Remind. Reduced motion: the filled state appears with the reminder line.

**CTA.** None (next sections carry the record and the money).

**BRANDING.** The wall becomes a dashboard: the same unit, the same Sky meaning, now as data. A coral dashed hole is a brand-native way to show "missing" without red alarms.

**COMMUNICATING.** "4 of 5 sites sent" is readable in a second. The owner sees the one thing to do.

**Sky check.** The data wall's today row has one Sky unit per reporting site, which the device allows inside a data grid. The divider under the block has no Sky here (its last unit shows stone) to keep the view calm.

**Words.** About 60.

---

### Section 7. Built one day at a time `#record`

**Job.** Make the value of the record visible: every day kept, dated, findable, and what it backs at month end.

**Visitor question.** "Why does a daily record matter to me, beyond today?"

**Evidence.** Approved line. Records matter (SCL Protocol: records "must be generated contemporaneously"; *Walter Lilly v Mackay*, Strong, via buyers). Money is the buyer's pain (rule 9, Moderate). Never claim a legal effect (rule 19). Count wall rules (device README job 3). One full-width rhythm break (taste 4.3).

**Words.**

- H2 (approved): **Built one day at a time.**
- Plain line: "Every report is kept, dated and easy to find. Tower B is on day 214 of 540: that's 214 reports, one block each."
- Three facts in plain sentences, each only if true:
  - "Every report is dated, signed by your engineer and stamped with the time it was sent."
  - "Once signed, a report can't be quietly changed. Any edit is saved as a new version, with who and when."
  - "Your monthly payment claim, backed by every day's report." [only if the roll-up or export exists; else "Find any day in seconds, from any site."]
- One line from the safe bank: "Written today. There when it matters."

**What is shown.**

- **Art (lead, full width):** the count wall for Tower B, edge to edge across the viewport: 214 units, one per working day, running bond, laid bottom up. As you scroll into it, courses are lowered from the bottom (course stagger 140 ms, scroll-driven, so the wall is complete by the time it is fully in view). The top course ends with today's Sky unit and the mason's line running to the edge: the project is not finished.
- **Interaction** [only if "find any day" ships]: tap or hover any unit to dock a small report card beside the wall (never over it): date, people, one photo, "Open report". Only past dates relative to the sample day, all invented. [If find-any-day is not confirmed, the wall is static and a mono caption says "214 working days. Sample project."]
- Rest days are not units. A mono note under the wall: "Saturday to Thursday. Fridays are rest days in Egypt."
- **Crew:** none. Laid blocks have no faces (t3 s1.3).

**Phone.** The wall becomes a narrower block (about 10 units per course, 22 courses), still full width with 16 px gutters. The report card docks under the wall.

**Motion.** The wall laying is the page's second representational sequence, scroll-driven, native speed. Reduced motion: the wall stands complete.

**CTA.** None.

**BRANDING.** The single most ownable image on the page: a full-width wall built from one invented project's days. It turns the approved line into a literal picture, and it is the deliberate rhythm break that the live page lacks (t4 s5).

**COMMUNICATING.** "214 reports, one block each" makes the record concrete without fear words. The facts sit in text beside it.

**Sky check.** One Sky unit, at the top course's end.

**Words.** About 80.

---

### Section 8. Meet the crew `#crew`

**Job.** Close the product story with the brand's one playful high point, and give the visitor something to remember and forward.

**Visitor question.** Not asked aloud: "Who are these little blocks I keep seeing?"

**Evidence.** Approved line "Meet the crew." (won both pairs). Full cast once, after the message (b8 s4, placement F; Discord, Grok Bot line-ups). Characters raise liking (Garretson and Burton 2005, via b8) and Klarable is the only character in its category (`insights.md`). GitHub and NN/g: keep it out of serious topics and away from selling (F4; b8 R13).

**Brand-file conflict.** `crew/README.md` says the full crew appears together only on the "Meet the crew." page, and one crew moment per page. Omar's 2 Dec "character leads the website" overrides that file for the site. This band is the smallest honest reading of both: four members, once, on one course, each tied to a job. [Ask D-crew; fallback below]

**Words.**

- H2 (approved): **Meet the crew.**
- Plain line: "Each block stands for one part of the day's report."
- Four labels, one line each, plain:
  - stone: "Finishes the report."
  - sun: "Counts who's on site."
  - deep: "Plans tomorrow."
  - coral: "Reminds sites that haven't sent."
- A link: "Get the WhatsApp stickers" [only when the sticker download page exists] or "More about the crew" to `/crew`.

**What is shown.**

- **Crew (moment 4):** the four members laid on one short course, at 56 px block height, neutral, each with its label below in Plex Sans 15 px. Same face, own colour, no Sky (crew README).
- **Interaction:** hover (fine pointer) or tap a member: its eyes look up at the label; nothing else moves. No hop, no sound.
- **No product, no claims.** This is the brand's breathing space between the product story and the money.

**Phone.** Two by two, each on its own short course.

**Motion.** None on entry. Eyes only, on touch.

**CTA.** None.

**BRANDING.** The memory hook: the only construction software with a character, kept grown-up (canon 2) and tied to work. It gives LinkedIn, stickers and events one cast to reuse (`mascot-role.md` level 3).

**COMMUNICATING.** Every label is a product fact in plain words, so even the playful band repeats what the report contains.

**Sky check.** None. The crew is never Sky; the nav course carries this view's Sky.

**Words.** About 30.

**Fallback if Omar says no** [D-crew]: remove the band; the close shows the stone block asleep as today; the four live on `/crew`, linked from the footer.

---

### Section 9. How it starts, and how pricing works `#pricing`

**Job.** Answer "what does it cost to try, and what does it cost" on the open page, and turn the register to grown-up.

**Visitor question.** "What happens after I book? What will it cost me?"

**Evidence.** NN/g, State the Price: hiding price reads "evasive and untrustworthy" (rule 25, Strong). Say what happens next (rule 23; no construction page does it, BRIEF 4.2 point 5). At most two risk offers (rule 26; JOLT no-decision research, Moderate). No crew near money (F4; `mascot-role.md`).

**Words.**

- H2: **Start with one site. Pricing is per site, everyone included.** [if per-site pricing is adopted, P1; else "Start with one site. Here is how pricing works."]
- Three steps, each an H3 with a duration:
  1. "A 30-minute demo with the founders." [call or office, confirmed]
  2. "We set up your first site with your team." [duration confirmed]
  3. "Use it for about 30 days, then decide." [P2]
- **How pricing works** (open, plain server HTML, never an accordion), from the conversion copy bank: one price per active site per month [P1]; everyone on the site included, viewers never pay; in Egyptian pounds; [plus 14% VAT, accountant confirms]; no setup fee; monthly, stop any month; when the written price arrives ("in writing within one working day after the demo" only if kept). Target: a real founding price in EGP (R9).
- Risk line, identical everywhere: "One site first. Leave any time with every report."

**What is shown.**

- **Art (minimal, brand-native):** each step has a single unit beside its number, the third unit drawn with a mason's line running on: "your first site, then the next". Grey units only. No Sky in this section except the nav course.
- **No crew, no product mock.** A rounded grey container holds the pricing block, the one grey container style site-wide (rule 32).

**Phone.** Steps stacked; pricing block full width.

**Motion.** None.

**CTA.** Centred: **Book a 30-minute demo**, and under it "Questions first? Email contact@klarable.com".

**BRANDING.** Calm, exact, no tiers, no badges: the brand's restraint shows as honesty. The wall appears only as three plain units.

**COMMUNICATING.** Price and risk in plain text that assistants can quote (Forrester: agents struggle with JS-only pricing, via BRIEF rule 25).

**Sky check.** None in the section.

**Words.** About 120.

---

### Section 10. Your records, and who is behind Klarable `#about`

**Job.** Settle data worries and show the real people, signed.

**Visitor question.** "Where does my data go? Who are these people, and will they be here next year?"

**Evidence.** Data security is the region's top stated barrier (Procore MENA 2023, Moderate; rule 15). Show the people behind the site (Stanford, Strong; rule 13). Two-sided message: say "Klarable is new" once (rule 16, Strong). Founders never drawn as blocks (b8 s5 point 3). Origin line blocked until the transfer is signed (R18).

**Words.**

- H2: **Your records stay yours. Two founders set up every company.**
- Records block (only true statements; rule 15):
  - "Your reports, photos and PDFs belong to your company. Export everything, any time."
  - "Each company's records are kept apart. Only people you add can see them."
  - "We record the work, not the people." [No live location, ever: founders decide, BRIEF s11]
  - "Stored on [provider] in [region]." Link: "How we keep your records" to `/security`.
- Founders:
  - "Omar Sadek, product and engineering. He builds Klarable Field."
  - "Mohammed Shoukry, customers. He sets it up with your engineers, on your site." [confirm]
  - "You'll talk to us, not a sales team."
  - The one admission: "Klarable is new. So the founders set up every company themselves, and what you tell us decides what we build next."
  - Location line: "Cairo, Egypt. Egypt first, then the Gulf."

**What is shown.**

- **Real photos** of both founders, on a site or in an office, never studio grey, stock or AI (rule 13; D-photos). Each with name, role and a LinkedIn link.
- **Scanned real signatures** of both founders under the admission line [Ask D-sign; BRIEF s9 idea 16]. Signatures tie the founders to the brand's signed-report idea, honestly.
- **Art (ground):** a short finished course of grey units under the text block, no Sky, no faces (t3 s5 row 8). [Option C, 10x: a commissioned engraved tool plate (trowel, plumb line, level) in line art by a named Egyptian illustrator, credited "Drawn by", beside the founders (BRIEF s10 option C).]
- **No crew.**

**Phone.** Records block first, then founders stacked, photo above name.

**Motion.** None. Photos reveal with the course-rise clip-path, once.

**CTA.** None here (the FAQ and close follow).

**BRANDING.** Signed, named, local: the most grown-up register on the page. The restraint itself tells the 55-year-old owner the crew is a brand detail, not the company.

**COMMUNICATING.** Founders and market in text for people, Google's entity and assistants (SEO rule 10).

**Sky check.** None in the section; the nav course carries it.

**Words.** About 140.

---

### Section 11. Questions owners ask us `#questions`

**Job.** Clear leftover doubts in the buyer's words, and feed search and assistants quotable answers.

**Visitor question.** "What else should I know before I book?"

**Evidence.** BRIEF 5.5 (FAQ order of worry); NN/g, FAQs: "Questions should echo the real concerns people contact you about" (via plan-1, Strong). FAQ rich results gone since 7 May 2026 (BRIEF s1 recheck): FAQPage JSON-LD is for consistency, not snippets. Each answer opens with a self-contained sentence under 150 characters (SEO rule 12).

**Words.**

- H2: **Questions owners ask us.**
- Items in `<details>`, each with an `id`; first two open:
  1. How much does it cost? (open; restates the pricing floor)
  2. How do we start? (open)
  3. Who fills in the report, and how long does it take? [time only once measured]
  4. Who gets it? Do our clients or consultants need an account?
  5. Can we keep using WhatsApp?
  6. Is this to watch my engineers? ("No. It records the day's work under the engineer's name. It does not track anyone's location." [founders confirm])
  7. Where is our data, and is it ours?
  8. Does it work without signal? [only the true answer]
- Contact line: "Not answered here? Email contact@klarable.com. Omar or Mohammed replies the same working day." [reply time only once kept 9 in 10]

**What is shown.** Text only. No crew, no art (art s4.2: FAQ is a no-art section).

**CTA.** Centred: **Book a 30-minute demo**.

**BRANDING.** Plain, exact answers in the brand's voice ("Say what happened", `platform.md` s10).

**COMMUNICATING.** The visible questions match what buyers type and what assistants are asked.

**Sky check.** Nav course only.

**Words.** About 200 collapsed, about 60 visible.

---

### Close. Site closed for the night `#book`

**Job.** Ask once more, warmly, and end the day at rest.

**Visitor question.** "Who will I meet, and what happens now?"

**Evidence.** End where you began (benchmarks s5 row 10; Ramp and Mercury echo). End on rest (b8 s6 point 6). Final CTA and footer are one family (taste 4.3). Founders' faces at the close (rule 13).

**Words.**

- H2: **See it on your own sites in 30 minutes.**
- Plain line: "One site first. Leave any time with every report."
- CTA: **Book a 30-minute demo** (large, centred, own row). Second door: "See a sample evening report (PDF)".
- Under it: "Omar and Mohammed. Cairo."

**What is shown.**

- **Art (lead):** the wall from the hero, now wide and complete: the week's course is finished, today's Sky unit in place. Two small round founder photos sit above the CTA (faces, not blocks).
- **Crew (moment 5):** the stone block asleep on the top course (slit eyes), still pose. Mono caption: "Site closed for the night."
- **The chooser** opens from every CTA (rule 22): title "Talk to Omar or Mohammed." Rows: "Pick a time" (pooled calendar for both founders, loaded on click), email with copy button, WhatsApp only once a staffed company +20 number exists (R19). Desktop: a build-time QR of the `wa.me` link in phase 2.

**Phone.** H2, line, button, second door, then the wall and the sleeping block.

**Motion.** None. [Ask D-footer: if Omar wants life, the last Sky unit is lowered once and settles as the close enters view, then stops (art 2.7).]

**BRANDING.** The day ends where it began, with the same wall, now finished. The sleeping block is the brand's sign-off: a colleague whose day is done.

**COMMUNICATING.** The ask, who answers and the risk line, in one screen.

**Sky check.** The close wall's Sky unit. Nav course hidden.

**Words.** About 40.

---

### Footer

**Job.** Prove the company is registered and real, link the useful pages, and show the brand will grow.

**What it holds** (rule 14):

- Legal line: [legal name and form], [commercial registration], [tax card], [Cairo street address], [+20 phone when staffed], contact@klarable.com.
- Descriptor (approved): "Operations software for construction, contracting and trading companies." Then: "Klarable Field is our first product." Market: "Egypt first, then the Gulf."
- Links: Field, Sample report, Daily site report template, Guides, About, Meet the crew, Security, Privacy (English and Arabic), Terms, Credits, Last updated [date].
- **Growth device:** a full-width Section wordmark in ink as the last thing, sitting on the ground above a single grey course whose mason's line runs on past the last unit to the right edge, with the device's tick: the wall is not finished (device README). No product names for the CRM or technical-office app (approved-copy.md). [Ask D-grow]
- Credits line for the photographs and the archival plate, linking `/credits`.

Muted, slim on phones, same family as the close (taste 4.3). No crew. No Sky (the close above carries it).

---

## 8. CTA strategy

1. **One action, one label:** "Book a 30-minute demo" (phone header: "Book a demo"). Never "Contact us", "Get started", "Learn more" (rule 20).
2. **Placements, each after a doubt is answered:** header; hero; after Try it; after the PDF; after pricing; after the FAQ; the close. Seven in all, each tagged `data-cta` with its placement (BRIEF s14).
3. **The second door everywhere the first appears:** "See a sample evening report (PDF)" at hero, after Try it, after the PDF, at the close (rule 21). Plus the Try-it phone itself.
4. **The button opens one shared `<dialog>` chooser**, rendered once in the layout (rule 22; SEO rule 15).
5. **The crew is never next to a CTA** except the sleeping block at the close, which sits on the wall below the button, not beside it.
6. **No pressure devices:** no chatbot, bubble, exit modal, countdown, gift or gated sample (rule 24; R10).
7. **What happens next** is stated under the hero button and in section 9 (rule 23).

---

## 9. SEO and AI-assistant structure

### 9.1 Head

- `<title>`: `Klarable: daily site report app for construction companies` (58 characters; rule 39).
- Meta description: "Site engineers send the day's report from their phone. The owner gets a clean PDF every evening and every site on one screen. Egypt first, then the Gulf."
- `og:title` equals the title; `og:url`, `og:type`, `og:site_name` "Klarable", `og:locale` `en`.
- **OG image (brand-first):** 1200 x 630, white ground, the Section wordmark, the H1 in Plex, the PDF page standing on a short wall with today's Sky unit. Generated from `wall.js` so it always matches the page. No crew in the default OG image (crew README).
- Self-referencing canonical through `pageMeta()`; `<html lang="en">`.

### 9.2 Heading outline (one H1; the H2s tell the story alone)

1. H1: Every site's daily report, on your phone by evening.
2. H2: Today, the site's day lives in five places.
3. H2: Your engineer fills in one report, on site, during the day. (H3s: the five beats)
4. H2: Fill in a sample report yourself.
5. H2: What goes into a daily site report. (keyword H2)
6. H2: Before anyone asks. (approved; plain line under it)
7. H2: Built one day at a time. (approved; plain line under it)
8. H2: Meet the crew. (approved)
9. H2: Start with one site. Pricing is per site, everyone included.
10. H2: Your records stay yours. Two founders set up every company.
11. H2: Questions owners ask us.
12. H2: See it on your own sites in 30 minutes.

Read alone, the list says what it is, how it works, what you get, what it costs, who runs it and what to do. The three approved lines each carry a plain sentence underneath (R11). Mocks contain no heading tags (benchmarks rule 33).

### 9.3 Machine-readable facts

- Definition line and two-seat line in the first 150 words.
- The quotable sentence (buyers s9), placed as the first paragraph of section 5's text or in `llms.txt`: "Klarable Field is a daily site report app for construction and contracting companies in Egypt: the site engineer fills in the day's report on his phone and the owner gets one PDF per site every evening."
- Every fact in text, never only in art, animation, an accordion or the PDF (rule 40). Art `<figure>`s have real captions; product mocks are `role="img"` with a one-sentence label.
- The archival plate is a real `<img>` with alt "Interior Decorator's Account Book of Hours Spent, Jules-Edmond-Charles Lachaise, 1846, The Metropolitan Museum of Art" (art s5 rules).
- The count wall and crew are inline SVG, `aria-hidden`, with their meaning in nearby text.

### 9.4 Structured data on `/` (one `@graph`, from `entity.ts`)

- `WebSite` (name "Klarable", url, publisher `#org`).
- `Organization` (`@id https://klarable.com/#org`, logo PNG 512 x 512 of the wordmark, email, address Cairo EG, `areaServed` Egypt, `knowsAbout` ["daily site reports", "construction site records"], `founder` Omar Sadek and Mohammed Shoukry, sales `contactPoint`).
- `SoftwareApplication` stub for Klarable Field (name, description equal to the definition line, `applicationCategory` "BusinessApplication"; no `operatingSystem` until D-runs; no offers, rating or review).
- `WebPage` whose `name` equals the title.
- `FAQPage` generated from the same FAQ list once wording is final (no rich result expected).
- Never: price, rating, review, award, `SearchAction`, `LocalBusiness`, Klarna, `sameAs` to profiles that do not exist (BRIEF 7.3).

### 9.5 Anchors and internal links

`#how-it-works`, `#try-it`, `#daily-site-report`, `#owner`, `#record`, `#crew`, `#pricing`, `#about`, `#questions`, `#book`. Descriptive links in body text: "free daily site report format" to the template page, "what a daily site report is" to the guide, "see the full sample report" to `/sample`.

### 9.6 Speed (brand is also speed)

- H1 is the LCP element at full opacity in the first paint; lab LCP under 1.5 s at 4x CPU throttle (rule 38).
- The wall is SVG from `wall.js`, server-rendered; the count wall (214 units) is one SVG path per batch tone, not 214 nodes, to keep under 1,000 DOM nodes.
- Crew engine loads after the H1 and button, one instance at a time, paused off-screen.
- CSS scroll timelines inside `@supports`, static fallback; transform, opacity and clip-path only (rule 29).
- No video or third-party script in the first screen. Home JS at most 250 KB compressed.

---

## 10. Extra pages

Ranked for this angle: first the pages that make the brand checkable and forwardable, then search.

| Rank | URL | Job | Brand-first role | When |
| --- | --- | --- | --- | --- |
| 1 | `/sample` | The full sample evening report in HTML plus PDF download, stable URL, clean OG card | The brand's print object, forwardable on WhatsApp | Launch |
| 2 | `/field` | Klarable Field in depth: report parts, Drag the day explainer (taste 2.9, the other centrepiece), month-end beat | Product page on the same wall system | Launch (head fixes), rebuild after home |
| 3 | `/daily-site-report-template` | Free format: Excel, PDF with text layer, Word, Sheets; every field explained; no email gate | The format sheet carries the brand's layout and ribbon, so the free file is a brand object | Days 1 to 21 |
| 4 | `/guides/what-is-a-daily-site-report` | Definition, site diary, DPR | Plain, cited, Omar's byline | Days 1 to 21 |
| 5 | `/guides/a-short-history-of-the-daily-report` | The four-plate history strip from art s5 as an article: Meketre granary scribes (Met 545281) [Mohammed tests with owners first], the 1846 book of hours (Met 432618), Woolworth ironwork "made April 4th, 1912" (LoC 90715771), and today's Klarable report | The brand's culture story, indexable, linkable, without putting borrowed art on home | Days 22 to 60 [Ask D8] |
| 6 | `/crew` | "Meet the crew." in full: the four members, their jobs, states, the WhatsApp sticker pack download | `mascot-role.md` level 3: the place the crew may lead | Days 22 to 45 |
| 7 | `/about` | Founders, why Klarable, the dated "What we shipped" note, "Egypt first, then the Gulf." | Signed and dated; the mason's line motif | Launch |
| 8 | `/security` | What is in place today and what is planned; who sees what; export | No crew; drawn as a real settings panel (Dia pattern) | Before launch |
| 9 | `/privacy` (EN and AR), `/terms` | Legal, PDPL notice in Arabic | No crew | Before launch, blocker |
| 10 | `/credits` | Every photo and artwork: title, maker, holder, licence, download date | Craft signal and licence protection (art 6.1 idea 5) | Launch |
| 11 | `/brand` | A small press page: wordmark files, the wall rule, the block's do and don't, founders' photos, the one-paragraph description | Makes the brand easy to describe correctly for press, partners and assistants (one master record) | Days 22 to 60 [Ask] |
| 12 | `/demo` | The chooser as a page, for links from posts and email signatures | Same chooser, no form | Launch |
| 13 | `/compare/whatsapp-vs-daily-report-app` | "Keep WhatsApp for talking" in depth | Plain voice, no crew | Days 22 to 45 |
| Later | `/journal` (field notes) | Dated notes with a Cairo dateline: the study of how Egyptian sites write the daily report (BRIEF s9 idea 10), records and claims piece | Fresh, citable content in the brand's drawing-sheet style | When there is something real to say |

Never: city or country pages with swapped names, AI-written pages at volume (BRIEF 7.5).

---

## 11. How the page shows Klarable will grow

1. **The device does it.** The wall is a company asset, not a Field asset. The mason's line in the footer, and on the third unit in "How it starts", says "more to build" in the brand's own grammar.
2. **The words do it once.** Footer descriptor: "Operations software for construction, contracting and trading companies. Klarable Field is our first product." Schema `Organization.knowsAbout` stays general. No CRM or technical-office names until Omar names them (approved-copy.md).
3. **The crew does it, lightly.** Four members exist; the page says each stands for one part of the report. When the CRM and technical-office app arrive, each product can bring its member forward (`platform.md` s11: "each product gets a member of the family, introduced when that product ships"). Nothing on the page promises this.
4. **The wordmark does it.** The header carries "Klarable" alone, the company. "Klarable Field" appears in the words, never as a second logo in the header (FINAL.md).

---

## 12. Testing the brand-first page before launch

Cheap, no customers needed. Builds on BRIEF 13.2 and b8 8.5, with two brand tests added.

1. **Five-second test, three variants**, 15 Egyptian owners and PMs on their own phones: (A) this hero, block on the wall; (B) option B, glyph in the H1, no block on the wall; (C) the live hero. Ask at 5 s: what does it sell, who is it for, what would you do next; at 2 s: "How professional does it look, 1 to 7?" Bar: 12 of 15 say "daily site reports" or close (BRIEF 13.2). Kill rule: any variant where "kids", "game" or "toy" shows up in 3 or more answers loses (canon 2).
2. **Brand linkage test, next day.** Ask the same 15 people 24 hours later, unprompted: "Yesterday you saw a page for site reports. What do you remember about how it looked?" Then show the wall with the name masked and the block alone with the name masked, and ask which company each belongs to. This is a small version of the fame and uniqueness check from Romaniuk's distinctive-asset framework (F9, Weak until the book is read). Bar: at least a third name or describe the wall or block without help. If nobody does, the device is not yet doing its job and should be bigger in the hero, not more frequent elsewhere.
3. **Crew grown-up test:** show the "Meet the crew." band alone to five owners over 45. Ask: "Would you put this on your company's software?" (canon 2). If two or more say no, take the fallback (section 8 fallback).
4. **First-click test:** expect "See a sample evening report" or the product, not the block (BRIEF 13.2).
5. **Headings-only read-aloud** to an Arabic-first reader; every heading must survive Chrome Translate into Arabic (rule 6).
6. **Sky audit and crew audit in CI:** one Sky per view (s4.5), at most one moving crew instance at any scroll position, no crew inside sections 5, 9, 10, 11. **[check]**

---

## 13. What this plan changes relative to the BRIEF blueprint and plans 1 to 3

| Change | From | To | Why |
| --- | --- | --- | --- |
| Story spine | Sections as answers to doubts (plan 1), search facts (plan 3) | One working day; each section lays a block | The brand concept explains the product (t3 s5); F7 memory |
| Hero art | "Short wall strip beneath" | The wall as the product's plinth, Sky lands as the report is sent, block on the top course | Makes the concept the first image without making the block prominent (F2) |
| "Meet the crew." | Off home or optional (benchmarks C6 cuts it second) | A 30-word band after the record, before the money | Brand memory with a strict cut rule and fallback |
| Archival art | None by default (R7) | One plate in section 2; the full strip as an article | Culture moment that passes the record test, kept off the hero |
| PDF | Annotated PDF | Plus the week ribbon in its header | The brand travels with every forwarded report |
| Nav | Optional progress course | Default on, with Sky rules | The concept as a reading aid |
| Count wall | Wall of days, could fold into owner section | The page's full-width break, kept | Most ownable image; approved line made literal |
| Footer | Wordmark sign-off | Wordmark on a course with the mason's line running on | Shows growth without naming products |
| Section count | 10 content sections | 11 plus close (crew band added) | Crew band is about 30 words; total visible copy stays near 1,000 words. If it runs over, the band goes first (to `/crew`) |

Word budget: hero 60, five places 50, one report 130, try it 40, PDF 80, owner 60, record 80, crew 30, pricing 120, records and founders 140, FAQ visible 60, close 40: about 890 visible words before the collapsed FAQ.

---

## 14. Decisions this plan needs (defaults in brackets)

| # | Decision | Default |
| --- | --- | --- |
| D1 | Hero: block on the wall's top course, or inline glyph in the H1? | [Block on the wall; test both, s12] |
| D2 | Crew back to one canonical block, colour only | [Yes] |
| D4 | One block outside the owner panel | [Yes, never inside] |
| D-crew | "Meet the crew." band on home | [Yes, 30 words, with fallback to `/crew`] |
| D-nav | Progress course under the header | [On, hidden over hero and close] |
| D8 | One archival plate (1846 book of hours) in section 2; full strip as an article | [Yes to both; Mohammed tests the granary plate first] |
| D11 | One short pin in section 3 on desktop | [Yes, under one extra viewport; none on phones] |
| D12 | Wall laying as the only sequence (section 3 course, section 7 count wall) | [Yes] |
| D-seal | Report seal as a graphic device, one press | [Yes] |
| D-ribbon | Week ribbon in the real PDF header (product change) | [Yes, if the product team agrees] |
| D-sign | Founders' scanned signatures | [Yes, if both agree] |
| D-grow | Mason's line footer as the growth sign | [Yes] |
| D-footer | Still close, or one final Sky settle | [Still] |
| D-photos | Cairo shoot date and founder photos | [Schedule now; interim r13-01 until then] |
| P1, P2 | Pricing unit, founding price, pilot length | [Per active site, everyone included; one site about 30 days] |
| C1 | Every `CONFIRM` claim (copy yesterday, offline, find any day, Remind, photo time, versions) | [Off the page until cleared; each section names its fallback] |
| L1 | Legal footer facts, privacy (EN and AR), hosting region | [Supply before launch] |
| D-runs | How Field runs, for schema | [Omitted until known] |
| 10x | Commission an Egyptian engraver for the tool plate and trade line drawings (BRIEF option C) | [Yes, after launch] |

Brand files to update when Omar answers, so the next agent does not swing back: `brand/taste.md` (D1, D-crew, the hero verdict), `brand/FINAL.md` (a website section: white ground, crew budget, progress course), `brand/system/mascot-role.md` and `brand/handoff/crew/README.md` (the five website moments replace "none above the fold" and "one moment per page"), `brand/handoff/motion/README.md` (stagger limited to the wall).

---

## Sources

Fetched for this plan on 4 Dec 2026:

- NN/g, The Aesthetic-Usability Effect: https://www.nngroup.com/articles/aesthetic-usability-effect/
- NN/g, First Impressions Matter: https://www.nngroup.com/articles/first-impressions-human-automaticity/
- xAI, Designing Grok Bot: https://grok.com/news/designing-grok-bot
- GitHub brand, Mascots: https://brand.github.com/graphic-elements/mascots
- Ragged Edge, Granola: https://raggededge.com/partnerships/granola
- Sam Stephenson, Meet the new look Granola: https://www.granola.ai/blog/a-new-look-for-granola
- LinkedIn B2B Institute, The 95-5 rule: https://business.linkedin.com/advertise/resources/b2b-institute/b2b-research/trends/95-5-rule
- Charlie Deets, The strategy behind Dia's design: https://browsercompany.substack.com/p/the-strategy-behind-dias-design
- Ehrenberg-Bass Institute, distinctive assets service page (no definitions found): http://marketingscience.info/research-services/distinctive-assets

Carried from the BRIEF and syntheses (ratings as given there): NN/g How Long Do Users Stay and Scrolling and Attention; NN/g Tagline Blues, Photos as Web Content, State the Price, Scrolljacking 101; Höffler and Leutner 2007; Tversky, Morrison and Bétrancourt 2002; Brom, Stárková and D'Mello 2018; Garretson and Burton 2005; Sajjacholapunt and Ball 2014; Cerf, Frady and Koch 2009; Stanford Web Credibility Guidelines; WCAG 2.2 SC 2.2.2 and 2.3.3; Google Search Central (title links, Organization and software app structured data, JavaScript SEO, AI features); SCL Delay and Disruption Protocol; *Walter Lilly v Mackay* [2012] EWHC 1773; The Met Collection API objects 432618 and 545281; Library of Congress item 90715771. Full URLs in `docs/landing/BRIEF.md` s16.

Internal: `docs/landing/BRIEF.md`; `docs/landing/synthesis/{art,taste,benchmarks,seo,conversion,buyers}.md`; `docs/landing/research/taste/t3-brand-concept.md`; `docs/landing/research/benchmarks/b8-mascots-characters.md`; `brand/FINAL.md`, `brand/platform.md`, `brand/canon.md`, `brand/taste.md`, `brand/system/mascot-role.md`, `brand/discovery/insights.md`; `brand/handoff/{device,motion,crew,photography}/README.md`; `brand/handoff/copy/approved-copy.md`; `apps/website/src/lib/sample.ts`; `docs/landing/plans/plan-1.md` to `plan-3.md` (for contrast).
