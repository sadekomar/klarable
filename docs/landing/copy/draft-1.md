# Klarable home page copy: draft 1

Written 4 Dec 2026. Reader: Omar first, then the agent who builds the page.

Every line here is a **draft for Omar**, except the lines marked **Approved** (verbatim from `brand/handoff/copy/approved-copy.md`). Nothing here invents a customer, testimonial, number, logo or price. Square brackets mark a fact that must be supplied before the line ships. `CONFIRM` marks a product or founder fact that must be true end to end before the line goes live; each has a fallback line beside it.

Built from: `docs/landing/STRATEGY.md` (revision 2, all of sections 0 to 9 and 13), the twelve section deep dives in `docs/landing/sections/` (copy drafts and harsh reviews), `synthesis/buyers.md`, `synthesis/taste.md`, `BRIEF.md` rules 1 to 26, and the brand files `approved-copy.md`, `taste.md`, `canon.md`, `verbal.md`.

---

## 0. The point first

1. **The page sells one thing in one sentence:** "Klarable Field is a daily site report app for construction, contracting and trading companies." It sits under the H1, in the meta, the schema and the footer, word for word.
2. **The hero splits the jobs:** your site engineers fill in the day on their phones; every evening you get one clean PDF per site. That is the 10-second answer.
3. **Every H2 is a plain statement**, ten words or fewer, ending in a full stop. Read alone, the H2s tell the whole story. The two approved lines ("Before anyone asks." and "Built one day at a time.") stand verbatim, each with a literal first sentence under it.
4. **One button label everywhere:** "Book a 30-minute demo". "Book a demo" only in the phone header.
5. **Ten hero options** are in section 3. My pick to test first: **H1 1 against H1 2** (the strategy's candidates A and E), both with sub S1.
6. **Five calls I made against the strategy file, each flagged:** the close H2 drops "in 30 minutes" (the call cannot show their own sites); section 4's H2 matches the nav ("How a day on site becomes one report by evening."); section 7's H2 puts cost first; the FAQ lead stops calling our answers "honest"; the meta description now carries "Klarable Field" and "daily site report app".
7. **One fact to fix in the strategy:** it shows "Wednesday 3 Dec" as the sample date. 3 Dec 2026 is a Thursday. This file never prints a weekday next to a date; it uses `[weekday date]`, which `sample-day.ts` fills.

---

## 1. Rules this copy follows

| Rule | Where it comes from | Evidence |
| --- | --- | --- |
| Sentence case. Headlines end with a full stop. | Omar (M36), task brief | Omar |
| No em dashes anywhere. | Omar (M23) | Omar |
| No eyebrow, badge, chip or numbered label above any heading. | Omar (M40: "Badges signify that something is AI generated") | Omar |
| Short, plain sentences: 15 words or fewer, about grade 6, digits for numbers, British spelling, no idioms in headings. | STRATEGY 3; BRIEF rule 6 | NN/g: concise text scored 58% higher in measured usability, objective (not promotional) 27% higher ([NN/g, 1997](https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/)), Moderate: one lab study, US readers. NN/g: "If your content is meant to appeal to an international audience, plain language is even more crucial" ([NN/g, 2017](https://www.nngroup.com/articles/plain-language-experts/)), Moderate |
| The H1 says what it is. Run two tests: would a rival say it, would anyone claim the opposite? | BRIEF rule 2 | NN/g Tagline Blues: a tagline "must explain what the company does and what makes it unique among competitors" ([NN/g](https://www.nngroup.com/articles/tagline-blues-whats-the-site-about/)), Moderate |
| The headline does most of the work. | Ogilvy school | Ogilvy, *Confessions of an Advertising Man* (1963): about five times as many people read the headline as the body. Practitioner claim, Weak as data, consistent with NN/g's finding that people read about 28% of words |
| Clarity before persuasion: test clarity, relevance, value, differentiation. | Wynter method | Wynter defines four dimensions, from "how well they understand it" to "why your offer is different" ([Wynter](https://www.wynter.com/post/message-testing)), practice guidance |
| No statistic, no time-saved figure, no legal effect. | BRIEF rules 17 to 19; buyers 5.2 | Strong (statute and case reading in buyers synthesis) |
| Ban list: platform, all-in-one, seamless, AI-powered, digital transformation, clarity, track or monitor (people), the first, the only, Close the day (and variants), Work that shows. | BRIEF rule 7; approved-copy banned list | Omar, Strong |
| "Your site engineer" and "they" in page copy. The sample's named engineer, Eng. Hany, is "he" only inside the sample. | STRATEGY 3 | House rule |
| One method note per screen: "Sample company and invented data." | STRATEGY 5.3 rule 10 | House rule |
| Each thing said once. | Omar (M34) | Omar |

**Words we use:** daily site report, site engineer, owner, project manager (PM), consultant, technical office, manpower, equipment, work done, photos, issues, tomorrow's plan, sent, kept by date, record, site diary (synonym, once).

**Words we never use on home:** platform, solution, dashboard (as a sell), seamless, effortless, in seconds, real time, live, AI, automatically (unless true), evidence, litigation, lawsuit, protects your claims, legally binding, tamper-proof, compliant, track, monitor (people), GPS, clarity, dailies, punch list, "replace WhatsApp", Klarna.

---

## 2. Header

| Element | Desktop | Phone |
| --- | --- | --- |
| Wordmark | Klarable (accessible name: "Klarable home") | Same |
| Link 1 | How it works | In menu |
| Link 2 | Pricing | In menu |
| Link 3 | Questions | In menu |
| Link 4 | About | In menu |
| Button | Book a 30-minute demo | Book a demo |
| Menu button | none | Menu (turns to "Close" when open) |

Link targets on home: `#how-it-works`, `#pricing`, `#questions`, `/about`. When `/pricing` and `/questions` exist, the links move to them and each page's H1 matches its label.

Alternative for link 1, to test in the first-click test: **Daily site reports** (names the category in the bar itself).

**Phone menu** (link in ink, one grey answer line under each; answers only when true):

- How it works: Your site engineer fills in the day on site. You get one PDF per site by evening.
- Pricing: EGP [x] per active site a month. Everyone on the site included. [B3; row ships only with the number]
- Questions: Installing, Arabic, signal, and where your data is kept. [only topics whose answers exist]
- About: Omar Sadek and Mohammed Shoukry, in Cairo.
- Sample evening report
- Free daily site report format: No email needed.
- WhatsApp a founder [B4; absent, not greyed, until staffed] · contact@klarable.com

Never in the header: Contact us, Get started, Log in (until Field has accounts), Customers, Products, Solutions, New.

---

## 3. Hero `#top`

### 3.1 Recommended build (placeholder until Omar picks the H1, T2)

**H1:** Every site's daily report, in your hands by evening. `{/* COPY: draft, T2 */}`

**Sub (S1):** Klarable Field is a daily site report app for construction, contracting and trading companies. Your site engineers fill in the day on their phones. Every evening, you get one clean PDF per site. Made in Cairo for Egypt first, then the Gulf.

**Button:** Book a 30-minute demo

**Text link under the button:** See a sample evening report

(Goes to `/sample`, the HTML page of the report with a download button. "(PDF)" moves to that button, because a raw PDF in WhatsApp's in-app browser often leaves the page.)

**Method note under the PDF (Plex Mono 13 px):** Sample company and invented data.

Word count: H1 9, sub 41, button and link 10. About 60 words. Each thing said once.

**Fallback if the evening PDF does not ship at launch (B6):** sub sentence 3 becomes "Each report becomes one clean PDF per site." and the H1 drops "by evening" (use H1 3 without "every evening", or "Every site's daily report, on one page.").

**Removed from the hero, kept for the chooser:** "30 minutes with a founder. No slides." [Omar confirms "No slides."]

### 3.2 Ten headline and sub variants

All pass the opposite test (a report a week late is real life, so "by evening" says something). The competitor test is noted: Raken could say several of these, but none of about 90 vendor pages leads with the evening report (BRIEF 4.2). "Says construction?" matters because "site" alone can read as "website" (t4 audit).

The canonical sentence stays in every sub, word for word. The jobs line changes so the sub never repeats the H1.

| # | H1 | Sub | Words (H1) | Says construction? | Rival could say it? | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Every site's daily report, in your hands by evening. | S1 (above) | 9 | No; sub and PDF do | Could; none does | Strategy candidate A. Fixes "on your phone" (whose phone?). Build placeholder |
| 2 | Every construction site's daily report, by evening. | S1 | 7 | **Yes** | Could; none does | Strategy candidate E. Settles "site" inside the H1. Test against 1 |
| 3 | One report per site, every evening. | S2: Klarable Field is a daily site report app for construction, contracting and trading companies. Your site engineers fill it in on their phones during the day. You get one clean PDF for each site. Made in Cairo for Egypt first, then the Gulf. | 6 | No | Could | Shortest. Loses "daily" in the H1; the sub carries it |
| 4 | Every site's daily report, on your phone by evening. | S1 | 9 | No | Could | The live H1 (BRIEF rule 2 fallback). Keep if 1 and 2 test no better |
| 5 | Your engineers write the day. You read it by evening. | S3: Klarable Field is a daily site report app for construction, contracting and trading companies. Each site sends one report from the engineer's phone. You get one clean PDF per site. Made in Cairo for Egypt first, then the Gulf. | 10 | No | Less likely | Two sentences in an H1: the job split moves up. "Site engineers" would be 11 words; "engineers" may read as office engineers. Test |
| 6 | One clean PDF per site, every evening. | S4: Klarable Field is a daily site report app for construction, contracting and trading companies. Your site engineers fill in the day's report on their phones, and it comes to you as a PDF. Made in Cairo for Egypt first, then the Gulf. | 7 | No | Could | Names the artefact the owner pays for. Risk: "PDF" sounds like a file, not software; the sub fixes it |
| 7 | Daily site reports, sent from site, read by evening. | S1 | 9 | Half ("site reports") | Could | Rhythm of three. Passive voice hides who; the sub names them. Weaker for second-language readers |
| 8 | Every site, one page, every evening. | S2 | 6 | No | Less likely | Most memorable. Least literal: "one page" can mean a web page. Test only as a stretch |
| 9 | Know every site's day by evening, before anyone calls. | S1 | 9 | No | Less likely | **Test line.** "Before anyone calls" assumes owners are chased by phone, which no Egyptian source shows yet (buyers C13). Also echoes the approved "Before anyone asks." two sections later, so it would say that twice. Use only if interviews back it, and then retire one of the two |
| 10 | Your sites' day, on one page by evening. | S2 | 8 | No | Less likely | Strategy candidate C. Warmer. "Sites' day" is hard in a second language. Lowest of the ten for clarity |

Not offered: strategy candidate D, "Daily site reports your engineers actually send." "Actually" claims a habit (that engineers do not send today) with no Egyptian evidence. Bring it back only if interviews say so.

**My order to test:** 1 vs 2 first (five-second test, 15 Egyptian owners and PMs, STRATEGY 11.2). If owners hesitate on "site", 2 wins. If 1 and 2 tie, 4 (the live line) stays, since it has history. 5 and 6 are the strongest new ideas; put them in a Wynter-style message test (section 13) with 1 and 2.

### 3.3 Hero accessible names

- PDF figure (`role="img"`, `data-nosnippet`): "Sample evening report for Tower B, New Cairo, [weekday date]: 26 people on site, tower crane stopped by wind from 11:00 to 14:00, sent by Eng. Hany at 17:42."
- Wall photograph behind the PDF: decorative, `alt=""`; credited on `/credits`.
- The Sky block and any crew: `aria-hidden="true"`.

---

## 4. Who it's for `#who-its-for`

**H2:** Made for contractors with more than one site.

**Lead:** Klarable Field is for contractors, subcontractors and equipment rental firms in Egypt with work on two or more sites. [When Mohammed confirms a band (O12): "...with work on [2 to 20] sites."]

**Trade labels under the six drawings** (label, then two record words in Plex Mono):

- General contracting: Blockwork, pours
- MEP: Trays, pipework
- Aluminium and facades: Brackets, units
- Finishing: Plaster, tiles
- Steel structures: Erection, bolts
- Equipment rental: Machine hours [only if the report covers machine hours; else drop the record words]

**Not-for line:** Only one site, and you're on it every day? You may not need Klarable yet. We're still happy to talk.

**Gulf line:** Working in the Gulf? We're in Egypt today. Email us and we'll write when we open there.
("Email us" opens `mailto:contact@klarable.com?subject=Tell me when you open in the Gulf`. Becomes "Email or WhatsApp us" once B4 is staffed.)

Drawing alt text: decorative group; the labels are real text. `<ul aria-label="Trades">`.

**Alternatives for Omar:** H2 "For contractors working on more than one site." (if "Made for" feels like a slogan). Not-for: "One site, and you're there every day? A notebook may be enough for now. Talk to us anyway." (warmer; test "notebook").

---

## 5. What goes into a daily site report `#daily-site-report`

**H2:** What goes into a daily site report.

**Lead (the definition, 134 characters):** A daily site report records one site's day: the weather, who worked, with what, what got done, what stopped work, and tomorrow's plan.

**Product line (straight after):** Klarable Field gets it filled in on site and sends the owner one PDF per site every evening.

**Instruction above the stage:** Change Tower B's day, then send it.

**Field list** (`<dl>`, one line each on a 343 px phone):

| Term | Description |
| --- | --- |
| Site, date and weather | Site, day, and any weather that hit work. |
| Manpower | Who was on site, by trade. |
| Equipment | What ran, and for how many hours. |
| Work done | Progress per item, like level 7 blockwork. |
| Photos | Taken on site, inside the report. [+ " With the time." only if photo times ship, `CONFIRM`] |
| Issues | What stopped or slowed work, the same day. |
| Tomorrow's plan | What the site does next. |
| Sent by | The engineer's name and the time sent. |

**Under the list (one of two, whichever is true, O9):** Your logo and project details on every page. / We match your consultant's format during setup. `CONFIRM`

**Synonym line:** Also called a site diary, a daily log or a DPR. [Link when live: What is a daily site report?]

**Stage microcopy (inside the fenced mock):**

| Place | Text |
| --- | --- |
| Tabs | Manpower · Equipment · Issues · Photos |
| Phone header | Tower B, New Cairo · [weekday date] |
| Caption under the phone | Filled in during the day. Change anything. |
| Manpower total | 26 on site |
| Confirm control | Add to report |
| Send button | Send as Eng. Hany |
| Under Send | Sample only. Nothing leaves this page. |
| Sent, on the phone | Report sent. 17:42 |
| Sent, under the stage | Tonight, the owner gets this PDF. One per site. |
| Live region after Send | Report sent at 17:42. The PDF beside it is what the owner gets. |
| After Sent | Start again |
| PDF footer | Sent by Eng. Hany, 17:42 · Page 1 of 3 |
| Method note | Sample company and invented data. |

"Signed" appears nowhere unless the engineer adds a signature and the report locks on send (`CONFIRM`, STRATEGY 5.2). Fallback is always "Sent by Eng. Hany, 17:42".

**CTA row:**
- Button (centred, alone): Book a 30-minute demo
- Under it: See it with one of your own sites.
- Text links: Download the sample (PDF, 3 pages) · Share this page
- Share fallback toast: Link copied.

**Mock aria-label:** "Sample daily site report for Tower B, New Cairo: 26 on site, tower crane stopped by wind from 11:00 to 14:00, sent by Eng. Hany at 17:42."

Why "Share this page", not "Send this to your boss or partner": the owner has no boss, and the plain verb reads faster. Why "Add to report", not "Done": it says where the change goes.

---

## 6. How a day becomes a report `#how-it-works`

**H2:** How a day on site becomes one report by evening.

(Changed from STRATEGY's "Your site engineer fills in one report during the day." It answers the nav label "How it works" and repeats the hero's promise. Omar picks; STRATEGY's line is the alternative.)

**Lead (135 characters):** With Klarable Field, your site engineer writes things down as they happen, sends one report before leaving site, and everyone reads it.

**Steps** (`<ol>`; the sample engineer is named, so "he" is used inside the steps):

1. 07:10. Eng. Hany opens today's report for Tower B on his own phone. [+ "From a link, no app store." if B5 is a browser link] [+ "Yesterday's manpower is ready to copy." if copy-yesterday ships, `CONFIRM`]
2. 10:20. People and equipment go in: 26 on site, by trade, and the tower crane.
3. 11:00. Wind stops the crane. He writes it down then, with a photo. At 14:00 he adds that it's back.
4. 17:42. Before leaving site, he sends it. His name and the time are on it. [+ "Your PM can check it first." if PM review ships, `CONFIRM`]
5. By evening, the owner has one PDF per site. The consultant gets the same report. [`CONFIRM` outside delivery. Fallback: "The owner forwards it to the consultant."]
6. At month end, the technical office finds any day for the monthly report. [`CONFIRM` find-any-day. Fallback: "Every report is kept by date and site."]

**Three lines under the steps:**

- Klarable records the work: who sent it, when, and the photos. It doesn't track where people are. [`CONFIRM` as written founder policy, O6. Fallback: keep the first sentence only.]
- Keep WhatsApp for talking. The reports stay with your company, even when people change jobs. [`CONFIRM` reports belong to the company account. Fallback: "Keep WhatsApp for talking. Keep the record in Klarable."]
- Working for a main contractor? Send them the same report that evening. [`CONFIRM` outside delivery. Fallback: "Working for a main contractor? Forward them the PDF that evening."]

**Readers diagram labels (hand-drawn, text repeated in HTML):** Site engineer writes it → PM reads it [or "PM checks it" if PM review ships] → Owner reads it by evening. Branches: Consultant · Main contractor · Technical office, at month end.

**Time ruler tick names (accessible names; only the time is drawn):** 07:10 Report opened · 10:20 People and equipment · 11:00 Crane stopped · 17:42 Sent · Evening: read by the owner · Month end: found by the office.

**Handwritten note (one, beside step 4, `aria-hidden`):** sent from site

**End link (optional, Omar keeps or cuts):** See it on one of your own sites: book a 30-minute demo.

**Stage aria-label:** "Sample day at Tower B: the site engineer's phone at [step time], [step name]."

**Method note:** Sample company and invented data.

If Remind is not real at launch (C9), add a seventh still here with the owner panel and its line from section 7, and cut section 7.

---

## 7. Before anyone asks. `#owner`

Ships as its own section only if Remind is real at launch.

**H2 (Approved, verbatim):** Before anyone asks.

**Lead (113 characters):** Klarable Field puts every site's daily report on one screen each evening, and shows which sites have not sent yet.

**Body:** Open a site to read its report. If one hasn't sent, tap Remind and its site engineer gets a nudge. [`CONFIRM` Remind and that the owner view opens each report.]

**Panel microcopy (fenced mock, all from `sample-day.ts`):**

| Place | Text |
| --- | --- |
| Header | [weekday date] · 18:30 · 4 of 5 sites sent |
| Sent row | Tower B, New Cairo / Sent 17:42 · 26 people |
| Other sent rows | Villa 12, Sheikh Zayed / Sent 16:58 · 14 people; Warehouse 3, Sokhna / Sent 17:15 · 19 people; Office block, Obour / Sent 17:30 · 22 people |
| Late row at rest | Clinic fit-out, Maadi / Not sent yet / Remind |
| After press | Reminded 18:30 |
| Time jump | 22 minutes later |
| After the report lands | Sent 18:52 · 9 people |
| Header after | 5 of 5 sites sent |

**Outside the mock:**

- Hint at rest: Try it: press Remind.
- Remind button name: Remind Clinic fit-out, Maadi
- Status, state 1: Reminder sent to Clinic fit-out, Maadi.
- Status, state 2: Clinic fit-out, Maadi sent its report at 18:52. 5 of 5 sites sent.
- Reset: Reset sample
- After state 2 (Omar decides, O-6.5b): See it with your own sites: book a 30-minute demo
- Method note: Sample company and invented data.

Never in this section: Missed, Late, Overdue, Failed, Alert, red, an engineer's name on the late row.

**If Omar rejects the approved line as a heading (T3):** "See which sites have sent, before anyone asks."

---

## 8. Built one day at a time. `#record`

**H2 (Approved, verbatim):** Built one day at a time.

**Lead (20 words):** Klarable Field keeps every daily report by site and date, so the monthly progress report starts from real days.

**Body (true lines only, in this order; at launch probably 1 and 4):**

1. Written on the day, not rebuilt at month end. [`CONFIRM` send time recorded and printed, and no backdating.]
2. Changes after sending are saved as a new version, with who and when. [`CONFIRM` versions.]
3. At month end, your office opens any day, on any site, in two taps. [`CONFIRM` find-any-day; count the taps.]
4. Months later, when someone asks about a day, it's still there. [`CONFIRM` retention and export. The line an owner pays for; confirm first.]

**Link (only when the guide is live):** Why daily site records matter

**Inside the art (Plex Mono, 13 px or more):**
- Wall label: Tower B, sample project. One block per working day, one course per month.
- Month marks: computed from the sample range (for example Jun to Dec).
- Sky block leader: Latest report, [weekday date], sent 17:42

**Wall aria-label:** "Drawing of a brick wall for the sample Tower B project. Each block is one working day's report; the top block is the latest."

**Never here:** evidence, proof, claims (in the lead), protects, court, FIDIC, clause numbers, compliant, tamper-proof, a day count, "today" on a sample, track.

**If T3 rules out the approved line:** "Every daily report, kept by date."

**Collapse rule:** if no line above is true at launch, the wall moves to the close as art and this section is cut. The wall never runs without a claim beside it.

---

## 9. What it costs, and how it starts `#pricing`

**H2:** What it costs, and how it starts.

(STRATEGY has "How it starts, and what it costs." The cost is the first doubt and the lead opens on the number, so I put it first. Either is fine; Omar picks.)

**Lead:** Klarable Field costs EGP [x] per active site per month, with everyone on that site included. [B3. Fallback only if the pricing study is not done: "Klarable Field starts at EGP [x] per site per month, with everyone on that site included." No version without a number ships.]

**Figure:** EGP [x]
**Under it:** per active site, per month

**Drawing labels (inside the art):** Tower B · sample / Reports sent this month. Counts. · Villa 4 · sample · paused / No reports this month. Free. [`CONFIRM` the active-site rule, P1]

**How pricing works** (`<dl>`, open):

- Active site: A site counts in a month only if a report is sent from it. [`CONFIRM` P1]
- People: No per-person fees. Engineers, PMs, owners and consultants all use it. [`CONFIRM` consultants]
- Tax: In Egyptian pounds, before 14% VAT, with an e-invoice. [accountant confirms]
- Term: Monthly. No contract, no annual payment, no setup fee. [`CONFIRM` each]
- Paying: [Bank transfer or InstaPay.] [only the true methods]
- Price hold: Fixed for 12 months for our first companies. [`CONFIRM` P6, O3]

**H3:** How it starts

1. A 30-minute call or WhatsApp with a founder. We reply the same working day. ["or WhatsApp" only when B4 is staffed]
2. A founder sets up one site with your engineers, on their own phones, so nobody is left alone with a new tool.
3. You use it for 30 days, then decide. [One of, founders pick: "Your first 30 days are free." / "The first month is EGP [x], like every month after. Stop any time."]

**Risk line:** Leave any time with every report. [`CONFIRM` export. Fallback: cut the line; "No contract" already says it.]

**CTA (centred, alone):** Book a 30-minute demo

**Two text doors under it:** WhatsApp a founder [B4] · Send us a week of reports instead

**Under the second door:** No call needed. We send them back as Klarable PDFs within [3] working days. [`CONFIRM` O23]

**Never here:** Contact sales, Plans, Most popular, Limited, Save X%, a struck-through price, From only, a countdown, the crew, Sky, handwriting.

---

## 10. Your records stay yours `#about`

**H2:** Your records stay yours.

**Lead (15 words):** Your reports belong to your company. Only your people see them, and you can take them all. [`CONFIRM` company ownership, access control and export]

**Ledger** (`<dl>`):

| Label | Sentence |
| --- | --- |
| Not on anyone's phone | Every report is saved to your company's account. A lost phone or a new engineer loses nothing. [`CONFIRM`] [+ "Backed up daily." only if true] |
| Only your people | Each company's reports are kept apart. Only people you add can open them. We never sell them. [`CONFIRM`] [Founders decide: "We don't train AI on them."] |
| Where they are kept | On [provider] servers in [region]. [B2; plus the lawyer's transfer line, in the lawyer's words only] |
| Take them all, any time | Download every report as PDF [and a spreadsheet]. No fee, no request. [`CONFIRM` export] |
| If you leave, or we close | Stop paying and you keep read-only access for [12 months]. If Klarable closes, you get at least [90 days] to download everything. [`CONFIRM` founder commitment] |

**Link:** How we look after your data (to `/security`)

**Export card (the section's picture):**
- Title: Tower B, sample site. Full export.
- Rows: [n] daily reports, PDF · [n] site photos · 1 spreadsheet, every report
- Link: Download the sample export (ZIP, [size] MB) [only when the file exists]
- Note: Sample company and invented data. Same files a customer gets.

**H3:** Who makes Klarable

**Founders' lead:** Klarable is a Cairo company, founded by Omar Sadek and Mohammed Shoukry. Klarable is new, so we set up every company ourselves.

(The second sentence is the page's one "we're new" line, said after the strong points, as what it buys the customer: BRIEF rule 16, two-sided messages, Strong. Omar may cut it.)

**Card 1 (whole card links to `/about#omar-sadek`):**
- Omar Sadek
- Builds Klarable.
- [O26: one true experience line, Omar writes. Shape: "Has built field software used every day on Egyptian sites since [year]." Anonymised until the code transfer is signed. Only if true.]

**Card 2 (whole card links to `/about#mohammed-shoukry`):**
- Mohammed Shoukry
- Sets up your sites with you.
- [O26: one true experience line, Mohammed writes, same rules.]

**How to check us (one line, body face):** [Legal name] · Registered in Egypt · Commercial registration [number] · [Street], Cairo [B1]

**Founder photo alt text:** "Omar Sadek, co-founder of Klarable, [on a site in Cairo / in the Klarable office]." Same shape for Mohammed Shoukry. Describe only what the photo shows.

**Never here:** secure, bank-grade, military-grade, PDPL compliant, tamper-proof, any badge.

---

## 11. Questions owners ask us `#questions`

**H2:** Questions owners ask us.

**Lead:** What contractors ask before a demo, answered plainly, including what Klarable Field does not do yet.

(Changed from STRATEGY's "Short, honest answers to the questions contractors ask before a demo." Calling our own answers honest is a claim a cold reader discounts; saying "not yet" shows it. Omar can revert.)

All eight open. Each H3 has an `id`. Each answer opens with a sentence that names Klarable Field or the report and makes sense pasted alone. At most 40 words. Pick the true version and delete the other. "We'll answer this on the call" is not allowed.

**1. Do my engineers need to install anything?** `#q-install` [B5]
- If browser: No. Klarable Field opens from a link on the engineer's phone, Android or iPhone, with nothing to download. They can add it to the home screen.
- If app: Yes, one free app. Klarable Field is on Google Play and the App Store. We set it up with your engineers on their own phones.

**2. Can my engineers write in Arabic?** `#q-arabic`
- If yes: Yes. Engineers write the Klarable Field report in Arabic, English or both, and the PDF shows their words as written. [`CONFIRM` right-to-left text in the PDF, end to end]
- If no: Not yet. Klarable Field reports are in English today. Arabic is planned for [month]. Email us and we'll tell you the day it works. ("Email us" opens a mailto with subject "Tell me when Arabic is ready".)

**3. Does it work without signal?** `#q-signal`
- If yes: Yes. The engineer can fill the whole Klarable Field report with no signal. It sends by itself when signal comes back.
- If no: Not yet. Sending a Klarable Field report needs signal today. [What the engineer types is saved on the phone as they go.] Full offline use is planned for [month]. [bracketed sentence only if autosave is true]

**4. What happens when a site engineer leaves?** `#q-leaves`
- Every report they sent stays with your company in Klarable Field, not on their phone. You remove their access and add the next engineer to the site. [`CONFIRM`]

**5. How do I know the report is true?** `#q-true`
- Every Klarable Field report shows who sent it and when. [Photos taken in the app keep the time they were taken.] [A sent report is locked; any change is saved as a new version, with who and when.] [`CONFIRM` each bracket; drop any that is not true. Never "can't be faked".]

**6. Can my PM check the report before the client or consultant sees it?** `#q-pm`
- If yes: Yes. In Klarable Field you can set a site so the PM approves each report before it goes to the owner, client or consultant.
- If no: move this to `/questions` ("Not yet. Today the report goes to the people you choose as soon as the engineer sends it.") and put the best confirmed "yes" from the bench here (copy yesterday, several engineers on one site, Saturday to Thursday week).

**7. Why pay when there are free templates?** `#q-template`
- A template gives you the format. Klarable Field gets it filled in on site, with photos, sent to you every evening and kept by date. Our daily site report format is free either way. (Link "daily site report format" to the format page.)

**8. Is our data stored in Egypt?** `#q-data` [B2]
- If in Egypt: Yes. Klarable stores your reports with [provider] in Egypt. Each company's records are kept apart, and only people you add can see them.
- If outside: No. Klarable stores your reports with [provider] in [country], [lawyer-confirmed basis in one plain clause]. Each company's records are kept apart. (Link: how we look after your data.)

**Last line (only if `/questions` is live):** See all questions

**CTA (centred, alone):** Book a 30-minute demo

**Under it:** Rather write first? WhatsApp a founder or email contact@klarable.com.
Until B4 is staffed: Rather write first? Email contact@klarable.com. A founder replies the same working day. [`CONFIRM` reply time kept 9 times in 10, B8]

### 11.1 Bench for `/questions` (true answers only; same rules)

Ready to use when the facts are confirmed. Not on home.

- **We already use WhatsApp. Why change?** Keep WhatsApp for talking. Klarable Field is for the record: one report per site per day, the same shape every time, a PDF every evening, easy to find a year later.
- **Will my engineers actually use it?** We set up the first site with your engineers, on their own phones. [Yesterday's manpower copies in one tap.] Their name and send time are on every report. [`CONFIRM` brackets]
- **Is this to watch my engineers?** No. Klarable Field records the day's work under the engineer's name. It doesn't track where anyone is. [`CONFIRM` O6]
- **Does it connect to Odoo, Primavera or our accounting?** Not today. Every Klarable Field report exports as PDF [and a spreadsheet].
- **We're in the middle of a project.** Start on one current site tomorrow, or on your next one. There is nothing to move over: the first report is the next working day's.
- **Will this help with payment claims and disputes?** Klarable Field gives you dated daily records with photos, sent the same day. Payment claims and disputes are built on records like these. It doesn't send formal notices for you, and we don't give legal advice.
- **Are the reports legally valid?** Each Klarable Field report records who sent it and when. How much weight a record carries depends on your contract and the tribunal. Ask your lawyer if you need a certified e-signature.
- **What about Fridays and Ramadan hours?** Klarable Field follows each site's working days, Saturday to Thursday by default. [`CONFIRM`]
- **Is there AI? What does it do?** [Plainly what is automated and what is not. The engineer always checks and sends. `CONFIRM`]
- **Do you work on government or military projects?** [Omar sets the policy, O30.]
- **Can I ask you in Arabic?** [Yes. We answer in Arabic or English. Only if true, D44.]

---

## 12. Close `#book`

**H2:** See it on your own sites.

(Changed from STRATEGY's "See it on your own sites in 30 minutes." The 30-minute call shows one sample day; seeing their own sites is the set-up after it. The button already says "30-minute".)

**Signed line (print, signed by both founders, T8):** We'll walk you through one sample day, then look at how your sites report today.

**Under the photos:**
- [signature] Omar Sadek, product and engineering
- [signature] Mohammed Shoukry, customers

**Button (centred, alone):** Book a 30-minute demo

**Text links:** See a sample evening report · Send this page to your boss or partner

(Here, unlike section 5, the "boss or partner" wording stays: by the close, the reader may be the PM or engineer who needs to forward it. Share fallback: "Copy link" and "Email it", plus WhatsApp once B4 is live.)

**Founder photo alt:** as section 10. If the same photos appear twice, the second pair is `alt=""` with the names in text.

Not at the close: the price, the three steps, the risk line, the email address. Each lives once elsewhere.

**Alternative H2 for Omar:** "Thirty minutes with the two people who built it." (No large rival can say it; loses "your sites".)

---

## 13. Chooser dialog and `/demo`

**Title:** Talk to Omar or Mohammed.

**Line:** 30 minutes with a founder. We walk through one sample day, then look at how your sites report today. [+ "No slides." if Omar confirms]

**Rows:**
- WhatsApp: Message on WhatsApp [B4] · desktop: Scan to open WhatsApp on your phone.
- Pick a time: Pick a time · under it: Cairo time. Same-day and next-day slots.
- Email: contact@klarable.com · buttons: Write an email · Copy

**Questions (optional, at most three):**
- What does your company do? (General contracting · Subcontracting · Equipment rental · Other)
- How many active sites? (1 · 2 to 5 · 6 to 20 · More than 20)
- How did you hear about us? (Search engine · ChatGPT or another AI assistant · LinkedIn · WhatsApp from someone · Omar or Mohammed · Other)

**Toast after Copy:** Email copied.

**WhatsApp prefilled text (source tag readable):** Hello, I'd like a 30-minute demo of Klarable Field. (from the [placement] button)

**Email subject (prefilled):** Klarable Field demo

**Close button name:** Close

**After booking, confirmation message (email or WhatsApp, not the page):** Thanks, we've got it. [Founder name] will reply the same working day. In 30 minutes we walk through one sample day, then look at how your sites report today. Bring your site engineer if you can.

`/demo` page title and H1: Talk to Omar or Mohammed.

---

## 14. Footer

**Company line:** Klarable makes operations software for construction, contracting and trading companies. Klarable Field, for daily site reports, is the first.

(The approved descriptor plus one clause. "Egypt first, then the Gulf" is not repeated here: the hero says it once and the address says Egypt. Omar can add it back.)

**Link groups:**

| Klarable Field | Free resources | Company | Talk to us |
| --- | --- | --- | --- |
| How it works | Free daily site report format | About | contact@klarable.com |
| Sample evening report | What is a daily site report? | Security | WhatsApp a founder [B4] |
| Pricing | How to write a daily site report [when live] | Privacy | +20 [number] [B4] |
| Questions | | الخصوصية [Arabic privacy notice, `lang="ar" dir="rtl"`, when it exists] | [Hours, Cairo time] [B8] |
| | | Terms | |

**Legal plate:** [Legal name and form] · Commercial registration [number] · Tax card [number] · [Street address], Cairo, Egypt [B1; no plate ships before these are real]

**Sample note (under the plate, `data-nosnippet`):** Mock-ups on this page use a sample company and invented data.

**Bottom line:** © [year] [Legal name] · Page updated [date, hand-set] · Credits · LinkedIn [when the company page exists]

WhatsApp link name: WhatsApp a founder (opens WhatsApp). Prefilled: Hello, I have a question about Klarable Field. (from the site footer)

No sign-off line. The wordmark is the sign-off.

---

## 15. Head, social and machine text

| Item | Copy | Length |
| --- | --- | --- |
| `<title>` | Klarable Field: daily site report app for contractors | 53 characters |
| Meta description (recommended) | Klarable Field is a daily site report app for contractors. Site engineers send the day from their phones. Owners get one PDF per site every evening. | 148 characters |
| Meta description (STRATEGY's, alternative) | Site engineers send the day's report from their phones. The owner gets one PDF per site every evening. Made in Cairo for contractors in Egypt. | 142 characters |
| `og:title` | Same as title | |
| `og:description` | Same as meta description | |
| `og:site_name` | Klarable | |
| OG image text (1200 x 630, live type) | The H1 Omar picks · "Klarable Field" · the evening PDF on the wall strip · "Sample" small on the PDF | Readable at WhatsApp thumbnail size |
| OG image alt (`og:image:alt`) | Sample evening report from Klarable Field, one PDF for one construction site's day. | |
| `WebPage.name` | Same as title (CI checks) | |
| `SoftwareApplication.description` | Klarable Field is a daily site report app for construction, contracting and trading companies. | Canonical sentence |
| `Organization.description` | Klarable makes operations software for construction, contracting and trading companies. | Approved descriptor |

Why I changed the meta: STRATEGY 9.3 says the title and meta must each carry "Klarable Field", "daily site report app" and an audience word. Its own meta has none of the first two. The recommended line has all three, and it still says who does what. It drops "Made in Cairo", which the page and schema carry.

**`llms.txt` opening (first lines):**

> Klarable Field is a daily site report app for construction, contracting and trading companies.
> Made in Cairo for Egypt first, then the Gulf.
> Site engineers fill in the day on their phones. The owner gets one clean PDF per site every evening.
> For: contractors, subcontractors and equipment rental firms in Egypt with more than one site.
> Price: [EGP x per active site per month, before VAT].
> Book a 30-minute demo: https://klarable.com/demo
> Founders: Omar Sadek (product and engineering), Mohammed Shoukry (customers).
> No public customers or reviews yet.
> Last reviewed: [date].

---

## 16. Alt text and accessible names, in one list

| Object | Text |
| --- | --- |
| Hero PDF | Sample evening report for Tower B, New Cairo, [weekday date]: 26 people on site, tower crane stopped by wind from 11:00 to 14:00, sent by Eng. Hany at 17:42. |
| Hero wall photo | `alt=""` (decorative; credited) |
| Sky block, crew, laid blocks | `aria-hidden="true"` |
| Trade drawings | Group decorative; labels are text |
| Section 5 mock | Sample daily site report for Tower B, New Cairo: 26 on site, tower crane stopped by wind from 11:00 to 14:00, sent by Eng. Hany at 17:42. |
| Section 6 stage | Sample day at Tower B: the site engineer's phone at [time], [step name]. |
| Readers diagram | Drawing: the site engineer writes the report, the PM reads it, the owner reads it by evening; the consultant, main contractor and technical office also get it. |
| Owner panel list | Sample owner view, [weekday date], 18:30 |
| Wall of days | Drawing of a brick wall for the sample Tower B project. Each block is one working day's report; the top block is the latest. |
| Export card | Real text, no alt needed |
| Founder photos | Omar Sadek, co-founder of Klarable, [what and where the photo shows]. Same for Mohammed Shoukry |
| Close photos (repeat) | `alt=""`; names are in text |
| Wordmark (header) | Klarable home |
| Wordmark (footer) | `aria-hidden="true"` |
| Menu button | Menu / Close |
| Remind button | Remind Clinic fit-out, Maadi |

---

## 17. The page's H2s, read alone

If this reads as a story, the spine works (BRIEF rule 8):

1. Every site's daily report, in your hands by evening. (H1, draft)
2. Made for contractors with more than one site.
3. What goes into a daily site report.
4. How a day on site becomes one report by evening.
5. Before anyone asks.
6. Built one day at a time.
7. What it costs, and how it starts.
8. Your records stay yours.
9. Questions owners ask us.
10. See it on your own sites.

Lines 5 and 6 lean on their lead sentences, as the strategy accepts (T3). Every line is ten words or fewer, ends with a full stop and uses words Chrome Translate handles (to check with an Arabic-first reader, STRATEGY 11.2).

---

## 18. How to test this copy before freeze

No A/B tests at launch traffic. Three cheap qualitative tests, in this order:

1. **Desk test (30 minutes):** NN/g's competitor and opposite tests on every H1 candidate and H2 (done above for the H1s).
2. **Five-second test (STRATEGY 11.2):** H1 1 vs H1 2, 15 Egyptian owners and PMs on their own phones. Bar: 12 of 15 say "daily site reports" unprompted.
3. **Message test, Wynter-style:** show the hero (H1 1, 2, 5, 6) and the H2 spine to 10 to 15 owners and PMs through Mohammed. Ask Wynter's open questions: "What do you think this is trying to say?" and "Are there any unclear parts?" Score clarity, relevance, value and difference ([Wynter](https://www.wynter.com/post/message-testing)). Note the exact words they use; rewrite in their words.
4. **Second-language read:** 5 owners who read English as a second language, no translation. Bar: 4 of 5 explain the product correctly. Any line that fails is rewritten, not explained.

Lines that wait for interviews before they can be used: H1 9 ("before anyone calls"), strategy candidate D ("actually"), "No calls at night to ask how the day went", "sent before the bus", any "you don't chase it" line.

---

## 19. Every `CONFIRM` and bracket, in one place

| Fact | Lines it unlocks | Owner |
| --- | --- | --- |
| Evening PDF ships at launch (B6) | Hero sub sentence 3, H1 "by evening" | Omar |
| How Field installs (B5) | FAQ 1, step 1 | Omar |
| Price, active-site rule, VAT, term, payment, first 30 days, price hold (B3, P1, P3, P6) | Section 9 lead and list, phone menu row | Founders, accountant |
| WhatsApp number and hours (B4, B8) | Every "WhatsApp a founder", footer, chooser row | Founders |
| Legal name, CR, tax card, address (B1) | Footer plate, section 10 check line | Founders |
| Hosting provider, region, PDPL line (B2) | FAQ 8, section 10 ledger row 3 | Omar, lawyer |
| Reports owned by the company account | Section 6 WhatsApp line, FAQ 4, section 10 row 1 | Omar |
| Export, read-only period, shutdown window | Risk line, section 10 rows 4 and 5, section 8 line 4 | Founders |
| No location tracking as written policy (O6) | Section 6 line 1, bench answer | Founders |
| Sender and time printed, no backdating | Section 8 line 1 | Omar |
| Photo times | Field list, FAQ 5 | Omar |
| Versions after sending | Section 8 line 2, FAQ 5 | Omar |
| Find any day | Step 6, section 8 line 3 | Omar |
| Remind | Section 7 exists | Omar |
| PM review | Step 4, FAQ 6, diagram label | Omar |
| Outside delivery to consultant or main contractor | Step 5, section 6 line 3 | Omar |
| Arabic input and PDF | FAQ 2 | Omar |
| Offline and autosave | FAQ 3 | Omar |
| Logo on PDF or consultant format (O9) | Section 5 format line | Omar |
| Week check in [3] working days (O23) | Section 9 second door | Founders |
| Same-working-day reply kept 9 in 10 | Step 1, FAQ CTA line, confirmation message | Founders |
| One experience line each (O26) | Founder cards | Omar, Mohammed |
| "No slides." | Chooser line | Omar |
| Signature and lock on send | Any use of "signed" | Omar |

---

## 20. Changes this draft proposes to STRATEGY.md

1. Section 5.1 example date "Wednesday 3 Dec": 3 Dec 2026 is a Thursday. Use `[weekday date]` in docs; `check-sample.mjs` asserts weekday and date match.
2. Hero: drop the microcopy line (moves to the chooser); split the hero line into two sentences; second door "See a sample evening report" goes to `/sample`.
3. Section 2 H2: "Made for contractors with more than one site." (rental firms do not "run" sites the same way).
4. Section 4 H2: "How a day on site becomes one report by evening." (matches the nav).
5. Section 7 (pricing) H2: "What it costs, and how it starts." (cost first, as the lead).
6. FAQ lead: drop "honest"; show it with "including what Klarable Field does not do yet".
7. FAQ 7 question: "Why pay when there are free templates?" (the doubt is the money).
8. Close H2: "See it on your own sites." (true; no repeat of "30-minute").
9. Meta description: add "Klarable Field" and "daily site report app" to meet STRATEGY's own same-words rule.
10. Section 3 CTA link: "Share this page" replaces "Send this to your boss or partner" (the close keeps the longer form).

Note for Omar, outside copy: STRATEGY 5.5 says the ground is cream; `brand/taste.md` (2 Dec) and `synthesis/taste.md` say white, "no cream". Nothing in this copy depends on it.

---

## Sources

Read in full or in the parts named, in the repo:

- `/root/repos/klarable/docs/landing/STRATEGY.md` (sections 0 to 13)
- `/root/repos/klarable/docs/landing/sections/6-header.md`, `6.1.md` to `6.10.md`, `6-footer.md` (copy drafts and reviews)
- `/root/repos/klarable/docs/landing/synthesis/buyers.md`, `synthesis/taste.md`
- `/root/repos/klarable/docs/landing/BRIEF.md` (rules 1 to 26, phrase bank, objections)
- `/root/repos/klarable/brand/handoff/copy/approved-copy.md`, `brand/taste.md`, `brand/canon.md`, `brand/verbal.md`

Fetched this session (4 Dec 2026):

- NN/g, "Tagline Blues: What's the Site About?": https://www.nngroup.com/articles/tagline-blues-whats-the-site-about/ (the competitor and opposite tests; Moderate, expert guidance)
- NN/g, "Concise, Scannable, and Objective: How to Write for the Web" (1997 study): https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/ (concise +58%, scannable +47%, objective +27%; Moderate, one lab study)
- NN/g, "The Myth of Plain Language" (8 Oct 2017): https://www.nngroup.com/articles/plain-language-experts/ (plain language helps experts and ESL readers; Moderate, qualitative study)
- Wynter, "Message testing": https://www.wynter.com/post/message-testing (clarity, relevance, value, differentiation; practice guidance)

Cited from print, not fetched:

- David Ogilvy, *Confessions of an Advertising Man* (1963): headline readership claim. Practitioner, Weak as data.

Tried and not reached: Copyhackers "clarity vs persuasion" (404); NN/g "writing for global audiences" (404). Not cited.
