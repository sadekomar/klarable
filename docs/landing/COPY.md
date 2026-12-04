# Klarable home page copy: final

Written 4 Dec 2026, revised the same day after round 2. Reader: Omar first, then the agent who builds `/`.

Round 1 merged `copy/draft-1.md`, `copy/draft-2.md` and `copy/draft-3.md` with 10 persona reads. Round 2 put the merged page and its three finalist heroes in front of the same 10 personas: an MEP owner in New Cairo, a facade PM in Riyadh, a site engineer, a technical office manager, a Dubai equipment rental owner, a resident consultant, a search engine, an AI assistant, a founder friend with a design eye, and a distracted visitor on a slow phone. This file is the result. The round 1 file is kept at `copy/merge-round-1.md` for the record.

**What the persona reads are, said once (critic round 1).** The 10 personas are simulated reads written by AI agents, not interviews with real owners, engineers or consultants. Their rankings and quotes are a useful desk check and are rated **Hypothesis**. They do not replace the five-second test with 15 real Egyptian owners and PMs (section 1.3), which still decides the H1, and the quotes below never appear on the page or in a pitch as buyer words.

Every line is a **draft for Omar** except lines marked **Approved** (verbatim from `brand/handoff/copy/approved-copy.md`). Nothing here invents a customer, testimonial, number, logo or price. `[x]` is a fact a founder fills in. `[CONFIRM: ...]` is a product or founder fact that must be true end to end before the line ships; each has a fallback. CI already fails a build that ships a bracket, `CONFIRM` or an em dash (STRATEGY 9.5).

Personas are referred to as MEP, PM (Riyadh facade PM), ENG (site engineer), TO (technical office manager), RENT (Dubai rental owner), CON (resident consultant), SEO (search engine), AI (AI assistant), FF (founder friend) and DV (distracted visitor).

---

## 0. The point first

1. **Final hero: "Your site engineers send the daily report. You read it by evening."** It won round 2 with 45 of 150 points, 6 first places, and a place in all 10 top fives. Every persona who writes, reads, buys or checks the report put it first (simulated reads; see above).
2. **Its sub changes to finalist 2's sub.** Nine of 10 personas flagged finalist 1's passive "go in on site during the day". The new sub names who does the work and says "on their phones".
3. **Runner-up for the A/B test: "Every construction site's daily report, by evening."** 41 points, first with all three machine and skim readers. The test has to be designed for tiny traffic (section 1.3): a five-second test decides before launch, and a live split only runs once the page has the visitors to read it.
4. **The real fixes are under the hero.** Round 2's loudest notes were not about the headline:
   - "Taking contractors" reads oddly. It becomes "Available in Egypt now".
   - "Start with one site. Nobody pays per person. Stop within 30 days and keep every report." moves up to sit right under the hero (MEP: "that sentence does more work than the headline").
   - The Gulf gets a plain answer: Egypt only today.
   - Equipment rental leaves the home page. The product does not serve a rental company yet, and a row "for show" hurt more than it helped (RENT).
   - "Fill in the day" is gone from the meta, the share card, the menu and `llms.txt`.
   - Lines that sounded defensive or like HR are cut: "credited to him", "The list never shows an engineer's name", "not the office's".
   - "Not yet" answers are grouped in one honest list instead of being spread through the FAQ.
5. **A phone line or WhatsApp is the most wanted door, but not a launch blocker** (critic round 2: Omar's brief is "email now, WhatsApp later"). Five personas said they would not book a 30-minute calendar slot with a company they don't know. The MEP owner, the Riyadh PM, the rental owner and the skimmer would each send one message. Until B4 is staffed, a phone number answered by a founder ships next to the button.
6. **Copy still can't fix what is a bracket.** Price, Arabic, offline, the PM check, the lock on sent reports and the spreadsheet export decide whether the MEP owner, the technical office manager and the AI assistant act. Section 16 ranks them again.

---

## 1. Hero choice

### 1.1 Round 2 Borda count

Each persona ranked its top 5. 1st = 5 points down to 5th = 1. Letters:

- **F1** Your site engineers send the daily report. You read it by evening.
- **D** Every construction site's daily report, by evening.
- **A** Every site's daily report, in your hands by evening.
- **E** Your engineers fill in the day. You read it by evening.
- **I** Daily site reports, sent from site, read by evening.
- **C** Every evening, one clean report from every site.
- **G** One report per site, every evening, from your own engineers.
- **K** One report per site, every evening.

| Persona | 1st (5) | 2nd (4) | 3rd (3) | 4th (2) | 5th (1) |
| --- | --- | --- | --- | --- | --- |
| MEP owner, New Cairo | A | F1 | D | E | C |
| Facade PM, Riyadh | F1 | D | A | E | C |
| Site engineer | F1 | E | D | A | C |
| Technical office manager | F1 | D | I | G | A |
| Equipment rental owner, Dubai | F1 | D | E | A | C |
| Resident consultant | F1 | D | I | A | G |
| Search engine | D | I | F1 | A | K |
| AI assistant | D | F1 | A | E | C |
| Founder friend | F1 | D | E | A | K |
| Distracted visitor | D | F1 | A | E | C |

| Hero | Points | Firsts | In a top 5 |
| --- | --- | --- | --- |
| **F1** Your site engineers send the daily report... | **45** | 6 | 10 of 10 |
| **D** Every construction site's daily report... | **41** | 3 | 10 of 10 |
| **A** Every site's daily report, in your hands... | **25** | 1 | 10 of 10 |
| E Your engineers fill in the day... | 18 | 0 | 7 |
| I Daily site reports, sent from site... | 10 | 0 | 3 |
| C Every evening, one clean report... | 6 | 0 | 6 |
| G One report per site... from your own engineers. | 3 | 0 | 2 |
| K One report per site, every evening. | 2 | 0 | 2 |

Check: 10 x 15 = 150. 45 + 41 + 25 + 18 + 10 + 6 + 3 + 2 = 150.

Round 1 for comparison: F1 (then "send the day") 36, D 28, A 19. Fixing "the day" to "the daily report" lifted F1 by 9 points. D also gained (13 points) as weaker candidates dropped out. A gained least.

### 1.2 The pick, and why

**Final H1:** Your site engineers send the daily report. You read it by evening.

Why F1:

- **It is the only hero that says who does what.** PM: "the only one that sounds like my day". CON: it is "the only hero that says the report comes from the man on site, not from the office. For me that is the whole question of whether to trust it." TO and FF said the same.
- **The people who use the report chose it.** Owner-side buyers (PM, RENT), the writer (ENG), the user at month end (TO), the checker (CON) and the design eye (FF) all put it first. The MEP owner put it second and called it "fine for me".
- **Its weakness is fixed by the sub, not the H1.** SEO, AI and DV all said the H1 alone lacks "construction" and "app". The sub's first sentence carries both in its first 12 words, and the title carries the search phrase. SEO: "If you keep finalist 1, the sub has to carry 'construction' in its first five words ... That's the only reason it's acceptable." The canonical sentence does this.

Two rewrites of the H1 were offered and are **not** taken:

- SEO: "send the daily *site* report". It puts "site" twice in eight words, and the exact phrase already sits in the title, the sub's first sentence and the section 5 H2. A tested line beats a retouched one.
- DV: "fill in the daily report on their phones". DV worried the line reads as the status quo. The sub's first words ("Klarable Field is a daily site report app") answer that in the next line, and "send" is the verb the people who write it chose.

**The sub changes.** Finalist 1's "Manpower, equipment, work done, delays and photos go in on site during the day." was flagged by MEP, ENG, CON (indirectly), AI, FF and DV, and replaced by both TO and PM in their own rewrites. ENG: "Go in by themselves? I put them in." Finalist 2's sub replaces it.

**"By evening" stays.** PM noted that night shifts and Ramadan hours make "evening" loose. The Egyptian buyers read it as the end of the working day, which is the promise. Section 6 uses "before the shift ends" where the clock matters. `[CONFIRM: B6, the evening PDF ships at launch.]` Fallback: "Your site engineers send the daily report. You read it the same day."

### 1.3 The runner-up and the A/B test

**Runner-up (variant B):** Every construction site's daily report, by evening. Same sub, same everything else.

Why D: it scored 41, it was first with SEO, AI and DV, and second with five others. It puts the category word in the H1. It is the honest alternative: F1 wins on trust and the job split, D wins on category clarity at a glance. A ("in your hands") is out. It scored 25 and CON read the image as the record being handled ("a hand is how a PDF gets edited").

**The test, fitted to the traffic.** STRATEGY 11.1 says the page sees tens of visits a week at launch. A live split cannot read a booking rate at that volume:

- Evan Miller's rule of thumb is n = 16 p(1 - p) / d² visitors per variant (https://www.evanmiller.org/how-not-to-run-an-ab-test.html). For a 2% demo rate and a 1-point difference, that is about 3,100 visitors per variant. For a 30% "scrolled past the hero" rate and a 5-point difference, about 1,350. Evidence: Moderate (standard statistics, a practitioner's write-up).
- Stopping when it "looks significant" inflates false positives well beyond the stated 5% (same source). The sample size is fixed before the test starts.

So the test runs in two stages:

1. **Before launch, decides the H1:** the five-second test in STRATEGY 11.2, now F1 against D only, 15 Egyptian owners and PMs on their own phones, each seeing one variant first. Bar: 12 of 15 say "daily site reports" unprompted, and say who writes it. If F1 passes and D passes, F1 ships (it also wins on "who writes"). If only D passes, D ships. If owners read "site" as a website for F1, D ships.
2. **After launch, only when the numbers exist:** a 50/50 split on `/`, same URL, server-rendered, both variants served to crawlers by the same rule as people (no cloaking). Primary metric: `sample_open` or the scroll past section 4, whichever fires more, because bookings are too rare. Fixed sample: about 1,350 hero views per variant for a 5-point difference. Run it to the end, read it once, then remove the losing variant. Google's own guidance for tests: no cloaking, `rel="canonical"` on any alternate URL, 302 not 301, and no running a test "for an unnecessarily long time" (https://developers.google.com/search/docs/crawling-indexing/website-testing, Strong for Google's own rules). If traffic never reaches the sample in 12 weeks, the test is abandoned and the five-second result stands.

### 1.4 The hero, as it ships

> **Your site engineers send the daily report. You read it by evening.**
>
> Klarable Field is a daily site report app for construction and contracting companies. Your site engineers fill it in on their phones: manpower, equipment, work done, delays and photos. You get one PDF per site, with the engineer's name and send time on it.

`{/* COPY: final draft, variant A; variant B H1: "Every construction site's daily report, by evening." */}`

- **Button:** Book a 30-minute demo
- **Second action, next to the button:** WhatsApp a founder `[B4]`. Until B4 is staffed: Call +20 [number] `[a founder answers it in working hours; CONFIRM]`. If neither is true at launch, the button stands alone.
- **Text link:** See a sample daily report (to `/sample`, an HTML page that loads light; the PDF download there shows its size: "Download the PDF, 3 pages, [size] KB"). Critic round 1: the earlier label said "PDF" but linked to a page, which breaks the link's promise. DV: "On my data plan I won't tap an unknown-size PDF."
- **Status line** (small, under the actions; each part ships only when true): Available in Egypt now · Arabic and English · EGP [x] per site a month
  `[CONFIRM: on sale today; B7 Arabic in the app and the PDF; B3 price]`
  Fallback so it is never empty: "Free sample report, no email needed" plus whichever parts are true.
- **Method note under the PDF** (Plex Mono 13 px; the only full one on the page): Sample company and invented data.
- **PDF accessible name** (`role="img"`, `data-nosnippet`): Sample daily report for Tower B, New Cairo, [weekday date]: 26 people on site, tower crane stopped by wind from 11:00 to 14:00, sent by Eng. Hany at 17:42.

**Risk strip, right under the hero** (one line, body size, before section 4 on every screen; first thing after the fold on a phone):

> Start with one site. Nobody pays per person. Stop within 30 days and keep every report.

`[CONFIRM: price per site, export. Fallback: "Start with one site. Nobody pays per person." If B3 is not set, "Start with one site."]` This is the line the MEP owner said would make an ERP-burned buyer act, and FF named "Nobody pays per person" as a line to keep exactly. It now lives here once. The pricing section explains it and does not repeat it.

About 60 words above the fold on a phone (H1, sub, actions, status line). The risk strip sits just below.

---

## 2. Fixes

### 2.1 Round 2 fixes (two or more personas, or one with a cheap and right fix)

| # | Line in the round 1 merge | Hit by | Fix |
| --- | --- | --- | --- |
| 1 | Finalist 1's passive sub "go in on site during the day" | MEP, ENG, AI, FF, DV, PM and TO (in rewrites) | Finalist 2's sub |
| 2 | "fill in the day" in the menu, meta, og and `llms.txt` | ENG, SEO, AI | "fills in the daily report" or "fill it in" everywhere |
| 3 | "Taking contractors in Egypt now" | MEP, FF, SEO, RENT, PM | "Available in Egypt now" |
| 4 | Risk line buried in pricing | MEP (strongly), FF, DV | Risk strip under the hero |
| 5 | WhatsApp absent; email and a 30-minute calendar are the only ways | MEP, PM, RENT, DV, AI | WhatsApp next to the button once B4 is staffed; a founder's phone number until then. Top of section 16 |
| 6 | Gulf line asks for a mailto and a site count | PM, RENT, AI | "Klarable Field is for contractors in Egypt today. We are not selling in Saudi Arabia or the UAE yet." A month only when there is one. No "how many sites" |
| 7 | Equipment rental row on condition | RENT (it was his whole trade), SEO, AI | Row removed from home, and "Equipment rental" removed from the chooser. A rental page is an outside-copy idea for later (section 16) |
| 8 | "The list never shows an engineer's name." | PM, ENG, FF, DV | Cut. The late row in the mock still shows the site, not a person; that is a design choice, not a sentence |
| 9 | "so the work he recorded is credited to him" | ENG, CON, FF | Cut. "His name and the send time are on it." Nothing more |
| 10 | "We built it around the engineer's day, not the office's." | MEP | "We built it around the site engineer's day, so your office gets a report it can use as it is." |
| 11 | "Its site engineer gets one reminder, not a call." | MEP, ENG | "Klarable Field sends its site engineer one reminder." Plus "at the time you set" if true |
| 12 | Monitoring doubt line sounded defensive | MEP, ENG | Flat: "Klarable Field records who sent the report, when, and the photos. It does not follow anyone's location." |
| 13 | "Send us last week's site reports" | MEP | "Send us one old report with names removed." We send it back within [3] working days, so they see their own report in Klarable Field |
| 14 | "Sent it." crew bubble with no crew beside it | MEP, DV | Approved crew line, so it stays verbatim, but only with the crew drawing beside it (T5). Never as bare text |
| 15 | "one course per month" | DV | "one row per month" |
| 16 | "A notebook may be enough. Talk to us anyway." | FF, DV | "One site, and you are there every day? A notebook may be enough." Stop there |
| 17 | Section 7 H2 bolted on: "See which sites have sent today's report, before anyone asks." | MEP, FF, SEO | "See which sites have sent today's report. Before anyone asks." The approved line stands as its own sentence |
| 18 | Section 8 H2 reads like a filing cabinet; lock line is buried | TO, FF, CON | (Superseded in critic round 2 by "Every daily site report, kept by date. The first version always stays.") "Every daily site report, locked when sent and kept by date." if the lock is real; otherwise the round 1 H2. Correction line leads with "can still be corrected" |
| 19 | Step 3 pretends the engineer types through a crane stoppage | ENG | "He adds it with a photo, then or later in the day." |
| 20 | Step 4 "Before leaving site" | ENG, PM | "He sends it from site." Plus "or later, from home" if send-after-leaving is true |
| 21 | Lead "before leaving site" | PM | "before the shift ends" (night shifts, Ramadan) |
| 22 | Field list too thin for claims and trades | TO, CON, PM, MEP | Weather "recorded by the engineer, from when to when"; equipment "working, standby or broken down"; delays "from when to when"; manpower split by company if true |
| 23 | Trade rows: MEP and facades too thin | MEP, PM | MEP: pipework and ductwork, pressure tests, inspection requests. Facades: panels by elevation and floor, brackets, sealant, access |
| 24 | Sample day has no MEP moment | MEP | Step 4 added: "13:30. The MEP subcontractor's pressure test on the level 3 riser fails." |
| 25 | "Working for a main contractor? Forward them the report once you have checked it." | CON, MEP | "Working under a main contractor or a consultant? Share the site with them, and they get each report when it is sent." If not true, cut |
| 26 | FAQ 1 reads as a tool to tidy the record | CON | If yes: "The PDF shows who checked it and when, and anyone you share it with can open the engineer's original." |
| 27 | FAQ 1 assumes the reader is the owner | PM | "Can a PM or the technical office check a report before it is shared?" |
| 28 | FAQ 4 heading needs context | AI, MEP, PM | "Will my engineers still write the consultant's or main contractor's report too?" |
| 29 | FAQ 6 talks about the engineer, not to him | ENG | "Is this to watch site engineers?" Answer works for both readers |
| 30 | FAQ 8 "a big construction app": which? | AI | Names Procore as an example of a suite, without claims about it |
| 31 | Every FAQ answer opens with "Klarable Field" | FF, DV | Answers open "Yes." or "Not yet." The product is named once per answer |
| 32 | Five "Not yet" answers in a row | DV, FF, AI | One block, "What Klarable Field does not do yet", one line each. A month only when a founder will keep it (MEP: "'Planned for [month]' is exactly what they told me for 18 months") |
| 33 | Consultant and dispute questions parked on `/questions` | TO, CON (both rounds) | Both move to home as FAQ 11 and 12 |
| 34 | Active site wording | MEP, AI | "A site is billed for a month if at least one report is sent from it that month." Plus what one site means |
| 35 | Retention "[12 months]" after leaving | TO, CON | Founders set a period that covers a project plus its defects period. The bracket now says so |
| 36 | "Free daily site report format" | MEP | "Free daily site report template (Excel and PDF)" `[true formats]` |
| 37 | "Send this page to your partner" | MEP | "Send this page to your PM or your business partner" |
| 38 | `<title>` 63 characters | SEO | "Daily site report app for contractors in Egypt \| Klarable" (57) |
| 39 | Post-Send line only in the DOM after a click | SEO | Static in the HTML under the stage; the animation only reveals it |
| 40 | `#about` anchor on section 10 and `/about` in the header | SEO | Anchor becomes `#your-data` |
| 41 | "software" nowhere; "daily construction report" missing | SEO | Section 5 product line and second sentence carry them, once each |
| 42 | Section 5 and the "What is a daily site report?" guide chase one query | SEO | The guide owns the definition and the template queries. Home owns the app queries and links to the guide |
| 43 | FAQ H2 written for Google | FF | "Questions" (the lead carries the keyword) |
| 44 | `llms.txt` has a bracket and no comparison line | AI | No brackets ship. Adds "Replaces" and "How to try" lines |
| 45 | Pricing header link points nowhere if the section is cut | DV | The link is hidden until the section ships |
| 46 | "Change" read as a trap | ENG | Section 8 and FAQ 7 lead with "can still be corrected" |

### 2.2 Kept against one or two personas

- **"By evening" in the H1** against PM. The Egyptian buyers read it as intended; section 6 says "shift" where it matters.
- **"tell you plainly if Klarable fits"** against nobody this round. MEP, PM and FF all named it.
- **One PDF per site in the hero** against PM ("six PDFs is my problem"). The one-screen view is real only if section 7 ships. When it does, the sub may add "and every site on one screen" (PM's rewrite), only if that screen opens each report.
- **The report-for-the-claim words stay banned in section 8** (evidence, proof, court, FIDIC) against TO. The bench answer that TO asked for moves to home as FAQ 12, written without overclaiming. A software company saying its records win claims is a legal promise the founders can't keep.
- **A Hijri date, Urdu or Hindi input, ZATCA invoices, Gulf hosting** (PM, RENT). Gulf-market questions. The page now says plainly that Klarable is Egypt-only today, so it does not answer them.
- **Rental hero and per-machine pricing** (RENT). Not the product today.

### 2.3 Round 1 fixes still in force

The round 1 table (30 rows) is in `copy/merge-round-1.md`. In force: no "clean"; no "trading" in the product sentence; no "one page"; market line out of the hero; "you" not "the owner"; "Delays" not "Issues"; one sample note; "they go home on time" and "the shape your site already knows" cut (the first returns once, in the engineer line, at ENG's request, section 6); "Klarable Field" in first sentences. Superseded by round 2: rows 12 (send-us door), 18 (reminder and the no-name line), 20 (Gulf line), 25 ("credited").

---

## 3. Header

| Element | Desktop | Phone |
| --- | --- | --- |
| Wordmark | Klarable (accessible name "Klarable home") | Same |
| Link 1 | How it works | In menu |
| Link 2 | Pricing (hidden until section 9 ships) | In menu |
| Link 3 | Questions | In menu |
| Link 4 | About | In menu |
| Button | Book a 30-minute demo | Book a demo |
| Menu button | none | Menu (becomes "Close") |

Targets: `#how-it-works`, `#pricing`, `#questions`, `/about`.

**Phone menu answer lines** (grey, under each link; only lines that are true ship):

- How it works: Your site engineer fills in the daily report. You get one PDF per site by evening.
- Pricing: EGP [x] per site a month. Everyone on the site is included. `[B3]`
- Questions: Checking reports, Arabic, signal, and where your data is kept.
- About: Omar Sadek and Mohammed Shoukry, in Cairo.
- See a sample daily report
- Free daily site report template (Excel and PDF). No email needed. `[true formats]`
- WhatsApp a founder `[B4]` (until then: Call +20 [number]) · contact@klarable.com

Never in the header: Contact us, Get started, Log in, Solutions, Products, New.

---

## 4. Who it's for `#who-its-for`

**H2:** Made for contractors with more than one site.

**Lead:** Klarable Field is for contractors and subcontractors in Egypt with work on two or more sites, and for the technical office that keeps their records. `[O12: add "[2 to 20] sites" when Mohammed confirms a band.]`

**Trades** (`<ul aria-label="Trades">`; name, then what its engineers write down, in Plex Mono). Only what the report really records:

- General contracting: blockwork, pours, cranes
- MEP: pipework and ductwork done, pressure tests, inspection requests `[last item only if the inspections row exists]`
- Aluminium and facades: panels installed by elevation and floor, brackets, sealant, access
- Finishing: plaster, tiles
- Steel structures: erection, bolting

**Not-for line:** One site, and you are there every day? A notebook may be enough.

**Outside Egypt:** Klarable Field is for contractors in Egypt today. We are not selling in Saudi Arabia or the UAE yet. `[+ " We start there in [month]." only when a founder sets a month.]` Tell us your city and we will write when we do.
(Link "Tell us" to `mailto:contact@klarable.com?subject=Klarable%20Field%20outside%20Egypt`; "WhatsApp us" once B4 is staffed. AI: "A plain 'Egypt only today' is something I can quote.")

---

## 5. What goes into a daily site report `#daily-site-report`

**H2:** What goes into a daily site report.

**Lead (definition):** A daily site report records one site's day: the weather, who worked, with what, what got done, any delays, and tomorrow's plan.

**Second sentence:** Some teams call it a daily progress report (DPR), a site diary or a daily construction report.

**Product line:** Klarable Field is daily site report software: your engineers fill the report in on site, and you get one PDF per site every evening.

**Link under the lead:** Read the full guide: What is a daily site report? (to the guide page, which owns the definition query; ships only when the guide returns 200, critic round 3)

**Instruction above the stage:** Try it: change this sample report, then press Send.

**Field list** (`<dl>`; optional rows ship only if the product has them):

| Term | Description |
| --- | --- |
| Site, date and weather | Recorded by the engineer: the weather, and any wind, rain or heat that stopped work, from when to when. `[If weather is pulled from a source, say so instead.]` |
| Manpower | Who was on site, by trade. `[+ " Your own staff, labour supply and subcontractors, apart." if CONFIRM]` |
| Equipment | Each machine on site and its hours. `[or "Working, standby or broken down, in hours." if CONFIRM]` |
| Work done | Progress on each item, like 120 m² of blockwork on level 7. |
| Delays | What stopped or slowed work, from when to when, and why. `[+ " With a cause: another trade, material, approval, weather or access." if CONFIRM]` |
| Materials and inspections | What arrived on site, and inspection requests raised. `[CONFIRM: row exists]` |
| Safety | Incidents and near misses, the same day. `[CONFIRM: row exists]` |
| Photos | Taken on site, inside the report. `[+ " With the time they were taken." if CONFIRM photo times]` |
| Tomorrow's plan | What the site does next. |
| Sent by | The site engineer's name and the time they sent it. `[+ " Each report is numbered by site." if CONFIRM numbering]` |

**Under the list (one line, the true one, O9):** We set up the report in your consultant's or main contractor's format, with their headings and your logo. / Your logo and project details are on every page.
Then a link: Get the free daily site report template (no email needed). (Critic round 3: every template line on the page, here, in the menu, FAQ 8, the footer and the pricing doors, ships only when `/daily-site-report-template` is live. A link to a missing page is a trust leak and a crawl error.)

**Stage microcopy** (inside the fenced mock, small "Sample" label on the phone):

| Place | Text |
| --- | --- |
| Tabs | Manpower · Equipment · Delays · Photos |
| Phone header | Tower B, New Cairo · [weekday date] |
| Caption, first state | Filled in during the day. Change anything. |
| Manpower total | 26 on site |
| Confirm control | Add to report |
| Send button | Send as Eng. Hany |
| Under Send | Sample only. Nothing leaves this page. |
| Sent, on the phone | Report sent. 17:42 |
| Crew bubble at Sent (T5) | Sent it. **(Approved crew line; only with the crew drawing beside it)** |
| Under the stage (static HTML, revealed after Send) | Tonight, this PDF reaches you. One per site. |
| Live region after Send | Report sent at 17:42. The PDF beside it is what you get. |
| Reset | Start again |
| PDF footer | `[TB-0142 · if numbering]` Sent by Eng. Hany, 17:42 · Page 1 of 3 |

"Signed" appears nowhere unless the product adds a signature and locks the report on send.

**CTA row:** Book a 30-minute demo (alone, centred) · under it: We will show you this with one of your own sites. · Text links: Download the sample (PDF, 3 pages, [size] KB) · Share this page · Toast: Link copied.

---

## 6. How it works `#how-it-works`

**H2:** How a day on site becomes one report by evening.

**Lead:** With Klarable Field, your site engineer writes things down as they happen and sends one report before the shift ends.

**Founders' line:** We built it around the site engineer's day, so your office gets a report it can use as it is.

**Steps** (`<ol>`; the sample engineer is named, so "he" only inside the steps):

1. 07:10. Eng. Hany opens today's report for Tower B on his own phone. `[+ "From a link, nothing to install." if B5 is a browser link]` `[+ "Yesterday's manpower and equipment are already filled in." if CONFIRM copy-yesterday]`
2. 10:20. People and equipment go in: 26 on site, by trade, and the tower crane.
3. 11:00. Wind stops the crane. He adds it with a photo, then or later in the day. At 14:00 the crane is working again.
4. 13:30. The MEP subcontractor's pressure test on the level 3 riser fails. He notes it with a photo.
5. 17:42. He sends it from site. `[+ " Or later, from home." if CONFIRM send-after-leaving]` His name and the send time are on it.
6. By evening, you have one PDF per site. You choose who else gets it, by email `[or WhatsApp, if true]`. `[+ "Your PM can check it first." if CONFIRM PM review]`
7. At month end, your technical office pulls any day for the monthly report. `[or "exports the month's manpower, equipment and delays for every site as one spreadsheet." if CONFIRM export; fallback if find-any-day is not true: "Every report is kept by site and date."]`

The sample day (`lib/sample-day.ts`) gets the 13:30 event too, so the PDF, ruler and steps agree (STRATEGY 5.1).

**For the site engineer** (one line, for the engineer whose boss sent him the link): One report a day, in your consultant's format, with yesterday's numbers already in. It replaces the one you send now. Send it and go home.
`[CONFIRM each part: copy-yesterday; O9 consultant format, so it replaces the report they send now. Ship only when both are true. Otherwise cut the line. Never half true.]` ENG: the cut "go home" line "was the whole sales pitch" for him; it returns here only, where it is addressed to him.

**Three doubt lines:**

- Klarable Field records who sent the report, when, and the photos. It does not follow anyone's location. `[CONFIRM O6 as written policy. Fallback: first sentence only.]`
- Keep WhatsApp for talking. Every report is saved to your company's account, not left on one phone. `[CONFIRM company-owned reports. If true, add: "Each evening, the site's PDF can also go to its WhatsApp group." PM: "it's the line that sells me."]`
- Working under a main contractor or a consultant? Share the site with them, and they get each report when it is sent. `[CONFIRM sharing. If not true, cut the line. Never "forward it".]`

**Readers diagram labels** (hand-drawn, repeated in HTML): Site engineer sends it → You read it by evening, and so do the consultant and main contractor if you share the site. Optional step, drawn as a dotted gate before both: PM checks it first, and the PDF says who checked `[CONFIRM; else no gate]`. Then: Technical office, at month end.
(CON asked for the consultant on the same line as the owner. MEP asked for the check before the client. The gate shows both are settings.)

**Handwritten note** (one, beside step 5, `aria-hidden`): sent from site

**Ruler tick names:** 07:10 Report opened · 10:20 People and equipment · 11:00 Crane stopped · 13:30 Test failed · 17:42 Sent · Evening: read by you · Month end: used by the office

**Ruler hint** (phones, beside the ruler, until a tick is tapped): Tap a time.

**Stage aria-label:** Sample day at Tower B: the site engineer's phone at [step time], [step name].

If Remind is not real at launch (C9), the panel from section 7 becomes the last still here, and section 7 is cut.

---

## 7. Which sites have sent `#owner`

Ships as its own section only if Remind is real at launch.

**H2 (T3):** See which sites have sent today's report. **Before anyone asks.** (Approved, as its own sentence)
Omar's other option: the approved line alone as the H2, with this lead doing the work. Round 2 confirmed round 1: as a bare heading it reads as a riddle (MEP).

**Lead:** Klarable Field shows every site's daily report on one screen, and which sites have not sent yet.

**Body:** Open a site to read its report. If a site has not sent, press Remind. Klarable Field sends its site engineer one reminder. `[+ " at the time you set" if CONFIRM]`
`[CONFIRM: Remind; owner view opens each report; one message per press.]`

**Panel microcopy** (fenced mock, small "Sample" label):

| Place | Text |
| --- | --- |
| Header | [weekday date] · 18:30 · 4 of 5 sites sent |
| Sent rows | Tower B, New Cairo / Sent 17:42 · 26 people · Villa 12, Sheikh Zayed / Sent 16:58 · 14 people · Warehouse 3, Sokhna / Sent 17:15 · 19 people · Office block, Obour / Sent 17:30 · 22 people |
| Late row, at rest | Clinic fit-out, Maadi / Not sent yet / Remind |
| After press | Reminded 18:30 |
| Time jump | 22 minutes later |
| After the report lands | Sent 18:52 · 9 people |
| Header, after | 5 of 5 sites sent |

**Outside the mock:** Hint: Try it: press Remind. · Button name: Remind Clinic fit-out, Maadi · Status 1: Reminder sent to Clinic fit-out, Maadi. · Status 2: Clinic fit-out, Maadi sent its report at 18:52. 5 of 5 sites sent. · Reset sample · Link after state 2: See it with your own sites: book a 30-minute demo

Never here: Missed, Late, Overdue, Failed, Alert, red, nudge.

---

## 8. The record `#record`

**H2 (T3):** Every daily site report, kept by date. The first version always stays. `[if versions are real; otherwise: "Every daily site report, kept by site and date."]`
Critic round 2: the earlier H2 said "locked when sent" while line 2 says "a sent report can still be corrected". A skimmer reads that as a contradiction, and TO and CON care exactly about this. "Locked" may appear only in line 1 ("Reports cannot be backdated."), never next to the correction line.
Omar's other option: the approved **Built one day at a time.** as the H2. All 10 round 1 personas read it as a slogan; MEP repeated that in round 2 and said it is fine in the footer. It ships handwritten on the wall art (`aria-hidden`, repeated in the wall's label) and as the footer line.

**Lead:** When the consultant asks what happened on site on a day in March, you open that day's report: who was there, what ran, what stopped, and the photos, as written that evening.

**Body (true lines only, in this order):**

1. Each report keeps the time it was sent. `[+ " Reports cannot be backdated." if CONFIRM]`
2. A sent report can still be corrected. Each correction is saved as a new version with who changed it and when, and the first version is always kept beside it. `[CONFIRM versions and lock]`
3. Photos taken in the app keep the time they were taken. `[CONFIRM photo times; gallery photos labelled as such]`
4. Reports stay in your account for as long as your contracts need them, and download in one go, by date. `[CONFIRM retention and export]`

**Inside the art** (Plex Mono, 13 px or more): Wall label: Tower B, sample project. One block per working day, one row per month. · Handwritten: Built one day at a time. · Sky block leader: Latest report, [weekday date], sent 17:42

**Wall aria-label:** Drawing of a wall for Tower B, a sample project: one block for each working day, one row for each month. The newest block, the latest report, is light blue.

Never here: evidence, proof, claims, protects, court, FIDIC, clause numbers, compliant, tamper-proof, a day count, track.

Collapse rule: if only "kept by site and date" is true at launch, the section ships with the lead and line 1. If that isn't confirmed, the wall moves to the close as art and this section is cut.

---

## 9. Pricing `#pricing`

The section does not ship without a number (B3).

**H2:** What it costs, and how it starts.

**Lead:** Klarable Field costs EGP [x] per site per month. Everyone on that site is included.

**Figure:** EGP [x] · **Under it:** per site, per month
**Worked example (under the figure):** For 5 sites: EGP [5x] a month, before VAT.

**Founders' line:** We price by site, the way contractors run their work. Bring the whole site team.

**Drawing labels** (two sample sites, mono): Tower B · sample / Reports sent this month. Billed. · Villa 4 · sample · paused / No reports this month. Free.

**The facts** (`<dl>`):

| Term | Description |
| --- | --- |
| What a site is | One project location, like one building or one compound. Tell us how you split your work, and we will price it before the demo. `[CONFIRM P1 site rule and the pre-demo quote]` |
| When a site is billed | In any month when at least one report is sent from it. A paused or finished site costs nothing. Days with no report show as "No report sent" on the monthly record. `[CONFIRM]` |
| People | No per-person fees. Engineers, foremen, PMs and owners all use it. Consultants and clients you share reports with never pay. `[CONFIRM consultants and clients]` |
| Tax | In Egyptian pounds, before 14% VAT, with an e-invoice. `[accountant confirms]` |
| Term | Monthly. No contract, no annual payment, no setup fee. `[CONFIRM each]` |
| Paying | Bank transfer or InstaPay. `[true methods only]` |
| Price hold | Fixed for 12 months for our first companies. `[CONFIRM P6, O3]` |

**H3:** How it starts.

1. We talk for 30 minutes, on a call or on WhatsApp `[B4]`. A founder replies the same working day. `[CONFIRM B8]`
2. A founder sets up your first site with your engineers, on their own phones. `[+ " At your office or on site." if true]` `[+ " Each next site takes [time]." if known]`
3. You use it for 30 days, then decide. `[P3, one of: "Your first 30 days are free." / "The first month is EGP [x], like every month after."]`

**After setup:** Something not working? Message a founder on WhatsApp. We answer within [hours] on [days]. `[CONFIRM B4, O8]`

**CTA (alone, centred):** Book a 30-minute demo

**Two doors under it:** WhatsApp a founder `[B4]` · Not ready for a call? Send us one old report with names removed.
**Under the second door:** We send it back in Klarable Field's format within [3] working days, so you see your own report in it. `[CONFIRM O23]` (Reports received this way are never kept as samples, put in the repo or shown anywhere: `CLAUDE.md`, customers' data.)

Never here: Contact sales, Plans, Most popular, Limited, Save X%, a struck-through price, From only, a countdown, the crew.

---

## 10. Your reports and the people behind them `#your-data`

**H2:** Your daily site reports stay with your company.

**Lead:** Your reports belong to your company. Only your people see them, and you can take them all. `[CONFIRM T3, T6]`

**Ledger** (`<dl>`):

| Label | Sentence |
| --- | --- |
| Not on anyone's phone | Every report is saved to your company's account. A lost phone or a new engineer loses nothing. `[CONFIRM T1]` |
| Only your people | Each company's reports are kept apart. Only people you add can open them. We never sell them. `[CONFIRM T3, T5]` |
| Where they are kept | On [provider] servers in [region]. `[B2, plus the lawyer's line in the lawyer's words]` |
| Take them all, any time | Download every report as a PDF, and the numbers as a spreadsheet. No fee, no request. `[CONFIRM T6, spreadsheet export]` |
| If you leave, or we close | Stop paying, and you can still read and download your reports for [period]. If Klarable closes, you get at least [90 days] to download everything, as PDFs and a spreadsheet. `[CONFIRM T7, T8. TO and CON: claims run years after handover, so [period] should cover a project and its defects period. A founder picks a period Klarable can keep.]` |

**Link:** How we look after your data (to `/security`, when live)

**Export card:** Tower B, sample site. Full export. · [n] daily reports, PDF · [n] site photos · 1 spreadsheet, every report · Download the sample export (ZIP, [size] MB) `[T11]` · Sample. These are the same files a customer gets.

**H3:** Who makes Klarable.

**Lead:** Klarable is a software company in Cairo, founded by Omar Sadek and Mohammed Shoukry.

**Founders' line (the page's one "we're new"):** Klarable is new, so we set up every company ourselves. You will know both of us by name.

**Use line (only when true, never estimated):** [Klarable Field has been used on [n] sites since [month year].] Round 2: MEP, PM, RENT, AI and FF asked again ("give me one real number").

**Card 1** (links to `/about#omar-sadek` and a real profile): Omar Sadek · Builds Klarable Field. · `[O26: one true experience line, Omar writes. Anonymised until the code transfer is signed.]`
**Card 2** (links to `/about#mohammed-shoukry` and a real profile): Mohammed Shoukry · Sets up your sites with you. · `[O26: same rules.]`

**How to check us:** [Legal name] · Registered in Egypt · Commercial registration [number] · [Street], Cairo `[B1]`

Founder photos alt: "Omar Sadek" and "Mohammed Shoukry". Fallback: a type card, never a drawing or a generated face.

Never here: secure, bank-grade, PDPL compliant, tamper-proof, any badge.

---

## 11. Questions `#questions`

**H2:** Questions

**Lead:** What contractors ask us about daily site reports before a demo, answered plainly.

Twelve questions, all open, each an H3 with an `id`, with FAQPage schema (for machines and assistants; the rich result is gone, STRATEGY 9.1). Each answer is 40 words or fewer. Answers to yes-or-no questions open with "Yes.", "No." or "Not yet." (FAQ 7, 8, 11 and 12 are not yes-or-no questions and open with the fact). Every answer names Klarable Field once. A founder keeps the true version and deletes the other.

**The "not yet" rule.** A question whose true answer is "Not yet" does not ship as its own open answer. It moves to the block at the end of this section, one line each. A month appears only when a founder will stand by it. A missing answer never ships.

Order follows how many personas asked (section 16).

**1. Can a PM or the technical office check a report before it is shared?** `#q-check`
- If yes: Yes. In Klarable Field, a person you choose can check each report before it goes out. The PDF shows who checked it and when, and anyone you share it with can open the engineer's original.
- If not yet: to the not-yet block.

**2. Can my engineers write in Arabic?** `#q-arabic`
- If yes: Yes. Engineers write the Klarable Field report in Arabic, English or both, even in one field. The PDF prints Arabic right to left, next to English quantities.
- If not yet: to the not-yet block.

**3. Does it work without signal?** `#q-signal`
- If yes: Yes. The engineer can fill in the whole Klarable Field report in a basement, plant room or shaft. It is saved on the phone and sends when signal comes back.
- If not yet: to the not-yet block. `[If autosave is true, the block line adds: "What the engineer types is saved on the phone as they go."]`

**4. Will my engineers still write the consultant's or main contractor's report too?** `#q-format`
- If O9 is true: No. During setup we put the Klarable Field report in your consultant's or main contractor's format, so it is the one daily report the site sends.
- If not: to the not-yet block. ENG: "Everything depends on this."

**5. Do my engineers need to install anything?** `#q-install` `[B5]`
- If browser: No. Klarable Field opens from a link on the engineer's phone, Android or iPhone. They can add it to the home screen.
- If app: Yes, one free app. Klarable Field is on Google Play and the App Store. We set it up with your engineers on their own phones on the first day.

**6. Is this to watch site engineers?** `#q-watch`
No. Klarable Field records the day's work under the engineer's name. It does not track anyone's location. `[+ " Photos do not store where they were taken." only if true]` `[CONFIRM O6]`

**7. How do I know the report is true?** `#q-true`
Each Klarable Field report shows who sent it and when. `[CONFIRM: "Photos taken in the app keep the time they were taken."]` `[CONFIRM: "A sent report can be corrected, but each change is a new version, and the first is kept."]` Never "can't be faked".

**8. Why not WhatsApp, Excel or a suite like Procore?** `#q-why`
Klarable Field does one job: a daily report from each site, written on site, sent to you every evening and kept by date. It is not a project management suite. Keep WhatsApp for talking. Our template is free.
(38 words; critic round 3 cut it from 48 to meet the 40-word rule. Link "template" to the template page; the last sentence ships only when that page is live. No claims about Procore or anyone else.)

**9. Can I get the numbers in Excel?** `#q-excel`
- If yes: Yes. Klarable Field exports manpower, equipment and delays as a spreadsheet, for any dates and sites, for your monthly report or labour invoices.
- If not yet: to the not-yet block.

**10. Where is our data stored?** `#q-data` `[B2]`
- If in Egypt: With [provider] in Egypt. Klarable keeps each company's reports apart, and only people you add can see them.
- If outside: With [provider] in [country], [lawyer-confirmed basis in one plain clause]. Klarable keeps each company's reports apart.

**11. I'm the consultant. What do I get?** `#q-consultant`
Every Klarable Field report the contractor shares with you, as it is sent, at no cost. `[+ " Any later change is shown next to the original." if CONFIRM]` `[+ " You can mark each report seen or comment on it, with your name and time." if CONFIRM]`
`[CONFIRM sharing and free access. If sharing is not true, this question moves to the not-yet block.]` CON: "Each consultant who specifies it sells you five contractors."

**12. Will this help when a delay is disputed?** `#q-dispute`
Klarable Field gives you a dated daily record of manpower, equipment, delays and photos, written on the day. Disputes are argued over records like these. We don't write notices or give legal advice.
`[+ " Each later change is kept beside the first version." at the end of the first sentence, only if versions are real. Critic round 2: not "locked when sent", which reads against FAQ 7's correction line.]`

**What Klarable Field does not do yet** (H3, `#not-yet`; one line per true gap, ships only if there is at least one):

> - Checking a report before it is shared: not yet. Reports go to the people you choose when the engineer sends them.
> - Arabic: not yet. Reports are in English today.
> - Working without signal: not yet. Sending needs signal today.
> - Your consultant's format: not yet. Reports print in Klarable Field's format, with your logo and project details.
> - Spreadsheet export: not yet. Every report downloads as a PDF.
> - Connecting to other software: no. Reports download as PDF `[and a spreadsheet]`, and you don't need anything else.
>
> `[+ " From [month]." on any line only when a founder will keep the month.]`

The last line ships either way (MEP: "I want to be told plainly 'No, and you don't need it'"). The others ship only if true. If four or more lines are true at launch, the founders review launch timing with Omar (FF: "ship with at most two 'Not yet' answers").

**Last line (only if `/questions` is live):** See all questions

**CTA (alone, centred):** Book a 30-minute demo
**Under it:** Rather write first? WhatsApp a founder or email contact@klarable.com.
Until B4: Rather talk first? Call +20 [number] or email contact@klarable.com. A founder replies the same working day. `[CONFIRM B8]`

### 11.1 Bench for `/questions` (true answers only, same rules)

- **Can I see all my sites over a week or a month?** `[If true: "Yes. Klarable Field shows every site's reports by week and month." If not: "Not yet. Each site's reports are kept by date and download together."]`
- **What happens when a site engineer leaves?** Every report they sent stays with your company, not on their phone. You remove their access and add the next engineer. `[CONFIRM]`
- **Can my engineer send after leaving site?** `[CONFIRM: "Yes. The report sends from anywhere, and it keeps the real send time."]`
- **Can my engineer fix a report after sending?** `[CONFIRM: "Yes. Each fix is a new version. The first is kept, with who changed it and when."]`
- **Can foremen and subcontractors add their part?** `[CONFIRM: several people on one site's report. Fallback: "The site engineer enters manpower for the whole site, including foremen without smartphones."]`
- **I'm a subcontractor. Can my report sit under the main contractor's?** `[CONFIRM: shared site without seeing other sites.]`
- **Does it handle Fridays, night shifts and Ramadan hours?** Klarable Field follows each site's working week. You set the days off. `[+ "A night shift that runs past midnight belongs to the day it started." if true]` `[CONFIRM]`
- **Can my engineer use the laptop in the site office?** `[B5 true answer]`
- **Whose mobile data does it use?** `[True answer: rough data per report, photos included.]`
- **How long does setup take for several sites, and who does it?** A founder sets up your first site with your engineers. `[+ "Each next site takes [time], done by [us / your PM]." when known]`
- **We are in the middle of a project.** Start on one current site tomorrow, or on your next one. There is nothing to move over. The first report is the next working day's.
- **What languages can my people write in?** `[Arabic and English per FAQ 2. Say plainly: "Hindi and Urdu: not yet."]`
- **Is there AI? What does it do?** `[CONFIRM: plainly what is automated. The engineer always checks and sends.]`
- **Do you work on government or military projects?** `[O30, Omar sets the policy. Sample data never shows one.]`
- **Why pay when there are free templates?** A template gives you the format. Klarable Field gets it filled in on site, with photos, sent every evening and kept by date. Our template is free either way.

---

## 12. Close `#book`

**H2:** See it on your own sites.

**Signed note** (print, both signatures, T8):
> We will walk you through one sample day, look at how your sites report today, and tell you plainly if Klarable fits.

`[CONFIRM: both founders are happy to say "not a fit" on a call. Fallback: end after "report today".]`

**Under the signatures:** Omar Sadek, product and engineering · Mohammed Shoukry, customers

**Button:** Book a 30-minute demo · **Next to it, same weight on phones:** WhatsApp a founder `[B4]` (until then: Call +20 [number]). MEP: "'Email contact@' alone reads as a company that does not want to be called."

**Text links:** See a sample daily report · Send us one old report instead · Send this page to your PM or your business partner

Not at the close: the price, the steps, the risk line, the email (each lives once elsewhere).

Photos at the close: `alt=""` (names are text). Signatures: `alt=""`.

---

## 13. Chooser dialog and `/demo`

**Title:** Talk to Omar or Mohammed.

**Line:** 30 minutes with a founder. No slides. `[Omar confirms "No slides"]`

| Row | Label | Line under it |
| --- | --- | --- |
| WhatsApp `[B4]` | WhatsApp a founder | We answer in Arabic or English. `[CONFIRM D44]` · Desktop: Scan this code with your phone to open WhatsApp. |
| Phone `[until B4, or alongside it]` | Call a founder | +20 [number] · [days and hours], Cairo time |
| Calendar | Pick a time | Cairo time. Same day or next day. `[CONFIRM slots]` |
| Email | Write an email | contact@klarable.com · Copy |

On phones, WhatsApp (or Call) is the first row. On desktop, the calendar is.

**Questions (optional, at most three):** What kind of company are you? (General contractor · Subcontractor · Other) · How many active sites? (1 · 2 to 5 · 6 to 20 · More than 20) · How did you hear about us? (Search engine · ChatGPT or another AI assistant · LinkedIn · WhatsApp from someone · Omar or Mohammed · Other)

**WhatsApp prefill:** Hello, I would like a 30-minute demo of Klarable Field. (from the [placement] button)
**Email subject:** Klarable Field demo
**Confirmation:** Thank you. A founder will reply the same working day. `[CONFIRM B8]` If you can, bring your site engineer to the call.
**Toasts:** Email copied. · Link copied. · Number copied.
**Calendar fails:** The calendar did not load. Email contact@klarable.com and we will find a time.

`/demo` title and H1: Talk to Omar or Mohammed.

---

## 14. Footer, head and machine text

### 14.1 Footer

**Company line (Approved descriptor, then one sentence):** Klarable makes operations software for construction, contracting and trading companies. Klarable Field, for daily site reports, is the first.

**Footer line (Approved):** Built one day at a time.

| Klarable Field | Free resources | Company | Talk to us |
| --- | --- | --- | --- |
| How it works | Free daily site report template | About | contact@klarable.com |
| Sample daily report | What is a daily site report? | Security | WhatsApp a founder `[B4]` |
| Pricing | How to write a daily site report `[when live]` | Privacy | +20 [number] |
| Questions | | الخصوصية `[when the notice exists; lang="ar" dir="rtl"]` | [Days and hours, Cairo time] `[B8]` |
| | | Terms | |

**Legal plate:** [Legal name and form] · Commercial registration [number] · Tax card [number] · [Street address], Cairo, Egypt `[B1]`
**Sample note** (`data-nosnippet`): Mock-ups on this page use a sample company and invented data.
**Bottom line:** © [year] [Legal name] · Page updated [date] · Credits · LinkedIn `[when it exists]`

### 14.2 Head and schema

| Item | Text | Length |
| --- | --- | --- |
| `<title>` | Daily site report app for contractors in Egypt \| Klarable | 57 characters |
| Meta description | Klarable Field is a daily site report app for contractors in Egypt. Your site engineers fill it in on their phones. You get one PDF per site every evening. | 155 characters |
| `og:title` | Klarable Field: daily site report app for contractors | 53 characters |
| `og:description` | Your site engineers fill in the daily report on their phones. You get one PDF per site every evening. | 101 characters |
| `og:image:alt` | A sample daily site report for Tower B, standing on a short brick wall, with the Klarable wordmark. | |
| `SoftwareApplication.description` | Klarable Field is a daily site report app for construction and contracting companies. | Canonical sentence |
| `Organization.description` | Klarable makes operations software for construction, contracting and trading companies. | Approved descriptor |
| `Organization.sameAs` | Company LinkedIn, founders' profiles `[when they exist]` | |
| FAQ | FAQPage schema on the live home questions only, generated from the same array that renders them; never the "not yet" list (STRATEGY 9.7, revision 3) | |

The title keeps the category first; "Klarable Field" moves to the sub, `og:title` and the schema (SEO). The meta still carries the three fixed parts STRATEGY 9.3 requires ("Klarable Field", "daily site report app", "contractors") plus "Egypt", and now says "you", like the page. Google truncates titles by pixel width, not a fixed count (https://developers.google.com/search/docs/appearance/title-link), so 57 is a safer length, not a guarantee.

**`llms.txt`** (no bracket ships; each line is the true answer or is left out). Critic round 3: the earlier draft was loose lines. The llms.txt proposal (https://llmstxt.org/, a community proposal, not a standard; Google says it needs no such file, STRATEGY 9.1) asks for an H1 with the site name, a blockquote summary, optional detail, then H2 sections that list links as `[name](url): note`. Following it costs nothing and lets tools that do read the file parse it:

```markdown
# Klarable

> Klarable Field is a daily site report app for construction and contracting companies. Made in Cairo. Available to contractors in Egypt. Not sold in Saudi Arabia or the UAE yet.

- Site engineers fill in each site's daily report on their phones. You get one PDF per site every evening.
- For: contractors and subcontractors in Egypt with two or more sites.
- Replaces: daily reports sent over WhatsApp, Excel or paper. Not a full project management suite.
- Price: EGP [x] per site per month, before VAT. Everyone on a site is included.
- Arabic: [Yes / Not yet]. Offline: [Yes / Not yet]. Install: [link / app]. Spreadsheet export: [Yes / Not yet].
- How to try: a 30-minute demo or a WhatsApp message with a founder; no self-serve signup yet.
- Founders: Omar Sadek (product and engineering), Mohammed Shoukry (customers).
- Klarable is new. No public customers or reviews yet. [Used on [n] sites since [month year], only if true.]
- Last reviewed: [date].

## Pages

- [Home](https://klarable.com/): what Klarable Field is, who it is for, price, questions
- [Sample daily report](https://klarable.com/sample): a full sample report with invented data
- [About](https://klarable.com/about): the founders and the company's legal facts
- [Book a demo](https://klarable.com/demo): WhatsApp, phone, calendar or email

## Free resources

- [Daily site report template](https://klarable.com/daily-site-report-template): Excel and PDF, no email needed
- [What is a daily site report?](https://klarable.com/guides/what-is-a-daily-site-report): definition and fields
```

Only URLs that return 200 at deploy are listed, by the same rule as the sitemap (STRATEGY 9.8).

AI: "Ship a real EGP price, a plain Yes or Not yet on Arabic and offline, and a true site count in llms.txt, and Klarable becomes the local specialist I name first for this exact query. Fixing hero wording won't change my answer. Removing those brackets will."

---

## 15. Before copy freeze

1. **Five-second test, F1 against D** (section 1.3), 15 Egyptian owners and PMs on their own phones. Bar: 12 of 15 say "daily site reports" unprompted and name who writes it.
2. **Second-language read,** 5 owners or engineers, no translation. Bar: 4 of 5 explain F1 and its sub correctly.
3. **Chrome Translate round trip** on every heading and first sentence, including "Available in Egypt now" and the risk strip.
4. **Read-aloud check with Mohammed:** would he say each founders' line to an owner word for word? Any line he wouldn't say is cut.
5. **One engineer test:** a paid site engineer reads section 6, the engineer line and FAQ 6. Does it read as for him or about him?
6. **One MEP check:** an MEP site engineer reads the trade row and step 4. Any false note is fixed in `sample-day.ts`.
7. **One consultant check:** a resident engineer reads FAQ 1, FAQ 11 and the readers diagram. Does any line read as the contractor tidying the record?

Held for interviews, not on the page: "Read every site's day tonight, without a single call.", "before anyone calls", "No calls at night", "actually send".

---

## 16. What blocks this page, ranked by how many personas asked (both rounds)

Copy can't answer these. Each one is a yes, or a plain "Not yet", from the founders. Round 2 counts are out of 10.

| Fact | Round 2 | Lines it unlocks |
| --- | --- | --- |
| Price in EGP (B3, P1), and what one site means | 8 (MEP, PM, RENT, SEO, AI, FF, DV, CON) | Status line, risk strip, pricing, menu, `llms.txt` |
| Staffed WhatsApp or a founder's phone (B4) | 6 (MEP, PM, RENT, DV, AI, CON) | Hero second action, close, chooser, doors, footer |
| Lock on sent reports, versions, original kept | 5 (TO, CON, ENG, AI, FF) | Section 8 H2 and lines 2 and 3, FAQ 7, FAQ 11 |
| Arabic in the app and the PDF, mixed with English (B7) | 6 (MEP, ENG, TO, AI, FF, DV) | Status line, FAQ 2 |
| PM or technical office check, original visible to sharers | 5 (MEP, PM, ENG, CON, TO) | FAQ 1, step 6, diagram gate |
| Spreadsheet export for any dates and sites | 5 (MEP, TO, CON, RENT, AI) | Step 7, ledger, FAQ 9 |
| Consultant or main contractor format (O9) | 5 (MEP, PM, ENG, TO, CON) | Section 5 line, FAQ 4, engineer line |
| Offline in basements and shafts | 4 (MEP, ENG, AI, DV) | FAQ 3 |
| Who uses it (a true site count) | 5 (MEP, PM, RENT, AI, FF) | Use line, `llms.txt` |
| Sharing with consultant and main contractor, free | 3 (CON, TO, MEP) | Doubt line 3, FAQ 11, pricing "People" |
| Manpower split by company (own, labour supply, subs) | 3 (MEP, PM, TO) | Manpower row |
| Delay start and end times, cause | 3 (PM, TO, CON) | Delays row |
| Photo times; gallery marked; location on or off | 4 (TO, CON, ENG, MEP) | Photos row, FAQ 6, FAQ 7 |
| Retention period after leaving | 2 (TO, CON) | Ledger |
| Report numbering | 1 (TO) | Sent-by row, PDF footer |
| PDF into the site's WhatsApp group | 1 (PM, strongly) | Doubt line 2 |
| Copy yesterday; send after leaving site | 1 (ENG) | Step 1, step 5, engineer line |
| Legal name, CR, address (B1); founder lines (O26) | 3 (SEO, AI, FF) | Check line, plate, cards |

**A product decision only the founders can make (O6, sharpened):** location on photos. MEP and CON want it as a sign the report came from site. ENG reads it as tracking. Options: off always; on per company, and said on the page; or on, with the site shown and never the person's live position. The FAQ 6 and doubt-line wording follows the decision.

**Outside copy, for Omar:**
- `/ar` with hreflang, written by a person. SEO, FF and DV raised it again; the main market searches in Arabic. Omar's rule is an English site, so this is his call after launch (O31, STRATEGY 9.2 and 10), not a planned page.
- Trade pages for MEP and facades, for long-tail queries and for the trade detail MEP and PM asked for.
- An equipment rental page only if the product gains client sign-off on machine hours and a per-machine view (RENT). Until then, rental is not on the site.
- A "For consultants" section or page (CON) once sharing and acknowledgement are real.

---

## 17. Changes this file makes to STRATEGY.md

Applied in STRATEGY revision 3 (its section 16.3 lists them):

1. Hero H1 and sub are final (2.2, 6.1, T2), with D as the tested runner-up.
2. Measurement 11.1 and 11.2: the five-second test compares F1 and D; a fixed-sample live split runs only when traffic allows.
3. Equipment rental leaves the home page and the chooser.
4. Gulf line: Egypt only today, said plainly.
5. Hero gets a second action (WhatsApp, or a founder's phone until B4) and the risk strip.
6. The FAQ grows to 12, with a grouped "not yet" block.
7. Title shortened; section 10 anchor becomes `#your-data`.
8. `/ar` moves up in the extra-pages order. (Critic round 2: reverted to an Omar decision, O31; the English-site rule stands.)

---

## 18. Changelog

**Round 2 (4 Dec 2026):**

- Hero final: F1 with finalist 2's sub (45 points, 6 firsts, in all 10 top fives). Runner-up D (41) for a five-second test before launch and a fixed-sample live split after.
- Status line: "Taking contractors" to "Available in Egypt now", with a fallback so it is never empty.
- Risk strip added under the hero; "Nobody pays per person" moved there from pricing.
- Second hero action: WhatsApp, or a founder's phone until B4.
- Sample PDF link shows its size.
- Gulf line: Egypt only today; no site-count question.
- Rental removed from trades and chooser. MEP and facade trade rows rewritten to what their engineers write.
- Sample day: MEP pressure-test event at 13:30; step 3 and step 5 rewritten for how engineers work; "credited to him" cut.
- Lead uses "before the shift ends". Founders' line in section 6 no longer says "not the office's".
- Engineer line rewritten for him, with "Send it and go home."
- Doubt lines: flat location line; WhatsApp line no longer reads as "you go, the work stays"; "forward it once checked" replaced by sharing.
- Readers diagram: consultant on the same line as you; PM check as an optional gate.
- Section 7 H2 ends with the approved line as its own sentence; the no-name sentence cut; reminder line rewritten.
- Section 8: lock-aware H2; concrete lead; correction line leads with "can still be corrected"; retention line; "row" not "course".
- Field list: weather, equipment (standby), delays (from when to when, cause), manpower split, numbering, all conditional where needed.
- Pricing: "per site" everywhere; what a site is; when a site is billed; send-us door asks for one old report with names removed.
- Section 10 anchor `#your-data`; retention bracket explains the period; close-down export says the form.
- FAQ: 12 questions, H2 "Questions", answers open Yes, No or Not yet; FAQ 1, 4, 6, 8 headings rewritten; consultant and dispute questions moved to home; one "not yet" block, months only when kept, and a plain "No" on integrations.
- Bench: correction, subcontractor, night shift, laptop, data, setup time added.
- Close and chooser: phone row; WhatsApp first on phones; "partner" made specific.
- Head: title 57 characters; meta and og without "fill in the day"; `sameAs`; `llms.txt` without brackets, with "Replaces" and "How to try".
- Before-freeze tests: MEP and consultant checks added.
- Blockers re-ranked with round 2 counts; O6 location decision written out.

**Round 1 (4 Dec 2026):** three drafts merged; three finalists by Borda count; 30 confusions fixed. See `copy/merge-round-1.md`.

---

## Sources

Internal, read in full: the round 1 merge (`copy/merge-round-1.md`); `docs/landing/copy/draft-1.md` to `draft-3.md` (via round 1); `brand/handoff/copy/approved-copy.md` (approved lines, crew lines, no invented proof); `docs/landing/STRATEGY.md`. Persona results: the 10 round 2 reads supplied with this task.

Fetched for round 2:
- Google Search Central, "Minimize A/B testing impact in Google Search": no cloaking, `rel="canonical"` on test URLs, 302 not 301, don't run tests "for an unnecessarily long time". https://developers.google.com/search/docs/crawling-indexing/website-testing (Strong, Google's own rules)
- Evan Miller, "How Not To Run an A/B Test": fix the sample size in advance; n = 16 σ² / δ². https://www.evanmiller.org/how-not-to-run-an-ab-test.html (Moderate)
- Google Search Central blog, "Changes to HowTo and FAQ rich results" (Aug 2023): FAQ rich results "will only be shown for well-known, authoritative government and health websites". https://developers.google.com/search/blog/2023/08/howto-faq-changes (Strong). STRATEGY 9.1 records the later full removal.

Fetched for critic round 3:
- llms.txt proposal: an H1 with the site name (the only required part), a blockquote summary, optional detail, then H2 sections listing links as `[name](url)` with optional notes. https://llmstxt.org/ (Moderate: the proposal's own text; it is not a standard, and Google says it is not needed)
- The Open Graph protocol: `og:locale` is "Of the format `language_TERRITORY`. Default is `en_US`." https://ogp.me/ (Strong, the spec)

Carried from round 1 (cited there):
- NN/g, Tagline Blues: https://www.nngroup.com/articles/tagline-blues-whats-the-site-about/
- NN/g, tone of voice: https://www.nngroup.com/articles/tone-voice-users/
- Microsoft Style Guide, global writing tips: https://learn.microsoft.com/en-us/style-guide/global-communications/writing-tips
- Google Search Central, title links and snippets: https://developers.google.com/search/docs/appearance/title-link and https://developers.google.com/search/docs/appearance/snippet
- W3C WAI alt decision tree: https://www.w3.org/WAI/tutorials/images/decision-tree/
