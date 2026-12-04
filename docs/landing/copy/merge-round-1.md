# Klarable home page copy: final merge

Written 4 Dec 2026. Reader: Omar first, then the agent who builds `/`.

Merged from `copy/draft-1.md` (facts, FAQ, short headings), `copy/draft-2.md` (translation rules, "Delays", full-sentence leads) and `copy/draft-3.md` (the founders' voice), using 10 persona reads: an MEP owner in New Cairo, a facade PM in Riyadh, a site engineer, a technical office manager, a Dubai equipment rental owner, a resident consultant, a search engine, an AI assistant, a founder friend with a design eye, and a distracted visitor on a slow phone.

Every line is a **draft for Omar** except lines marked **Approved** (verbatim from `brand/handoff/copy/approved-copy.md`). Nothing here invents a customer, testimonial, number, logo or price. `[x]` is a fact a founder fills in. `[CONFIRM: ...]` is a product or founder fact that must be true end to end before the line ships; each has a fallback. CI already fails a build that ships a bracket, `CONFIRM` or an em dash (STRATEGY 9.5).

---

## 0. The point first

1. **Three finalist heroes, by Borda count over the 10 persona rankings** (table in section 1):
   - **1st, 36 points:** "Your site engineers send the daily report. You read it by evening." (draft 3's H3, with "the day" changed to "the daily report", because 6 of 10 personas stumbled on "send the day").
   - **2nd, 28 points:** "Every construction site's daily report, by evening."
   - **3rd, 19 points:** "Every site's daily report, in your hands by evening."
   Build placeholder: the 1st. Five-second test all three (section 15).
2. **The three drafts were about 90% the same page.** Eight personas said so unprompted. This file is one page, one page with the notes cut.
3. **Voice: draft 3's people, draft 1's facts, draft 2's sentences.** Kept: "You will know both of us by name", "tell you plainly if Klarable fits", "Nobody pays per person". Cut: "they go home on time", "the shape your site already knows".
4. **Every confusion two or more personas hit is fixed** (section 2 lists 30). The biggest:
   - "clean" is gone.
   - "trading" leaves the product sentence (it stays in the approved company line).
   - "one page" is gone, because the sample PDF is 3 pages.
   - The market line leaves the hero.
   - "the owner" becomes "you".
   - "Issues" becomes "Delays".
   - The sample note appears once.
   - Nothing says the consultant gets the report before your PM can check it.
5. **The two approved lines stay, moved to where they work.** "Before anyone asks." is now the end of a literal H2. "Built one day at a time." goes to the wall art and the footer, which `approved-copy.md` lists as fits. Both moves are Omar's call (T3). His other option, keeping them as H2s on their own, is in section 2.
6. **Copy can't fix what is still a bracket.** Every persona's top questions are price, Arabic (in the PDF too), offline, PM check before anything leaves, a locked sent report with versions, consultant format and a spreadsheet export. Those are product and founder facts. Section 16 ranks them by how many personas asked.

---

## 1. Hero choice: the Borda count

Each persona ranked its top 5 of the 16 candidates across the drafts. 1st = 5 points, 2nd = 4, 3rd = 3, 4th = 2, 5th = 1. Letters:

- **A** Every site's daily report, in your hands by evening.
- **B** Your site engineers send the day. You read it by evening.
- **C** Every evening, one clean report from every site.
- **D** Every construction site's daily report, by evening.
- **E** Your engineers fill in the day. You read it by evening.
- **F** Read every site's day tonight, without a single call.
- **G** One report per site, every evening, from your own engineers.
- **H** Know how every site's day went, by evening.
- **I** Daily site reports, sent from site, read by evening.
- **J** One clean PDF per site, every evening.
- **K** One report per site, every evening.
- **L** Every site, one page, every evening.

| Persona | 1st (5) | 2nd (4) | 3rd (3) | 4th (2) | 5th (1) |
| --- | --- | --- | --- | --- | --- |
| MEP owner, New Cairo | A | B | C | D | E |
| Facade PM, Riyadh | F | B | A | C | E |
| Site engineer | B | E | C | F | D |
| Technical office manager | B | C | D | E | G |
| Equipment rental owner, Dubai | B | F | H | C | A |
| Resident consultant | B | C | D | E | A |
| Search engine | D | I | A | J | K |
| AI assistant | D | B | A | K | H |
| Founder friend | E | D | J | L | K |
| Distracted visitor | D | B | A | E | H |

| Hero | Points | Firsts | In a top 5 |
| --- | --- | --- | --- |
| **B** Your site engineers send the day... | **36** | 4 | 8 of 10 |
| **D** Every construction site's daily report... | **28** | 3 | 8 of 10 |
| **A** Every site's daily report, in your hands... | **19** | 1 | 7 of 10 |
| C Every evening, one clean report... | 18 | 0 | 6 |
| E Your engineers fill in the day... | 17 | 1 | 7 |
| F Read every site's day tonight... | 11 | 1 | 3 |
| H Know how every site's day went... | 5 | 0 | 3 |
| J One clean PDF per site... | 5 | 0 | 2 |
| I Daily site reports, sent from site... | 4 | 0 | 1 |
| K One report per site, every evening. | 4 | 0 | 3 |
| L Every site, one page, every evening. | 2 | 0 | 1 |
| G One report per site... from your own engineers. | 1 | 0 | 1 |

Check: 10 personas x 15 points = 150 points. 36 + 28 + 19 + 18 + 17 + 11 + 5 + 5 + 4 + 4 + 2 + 1 = 150.

**What the count says.** The buyers and the people who use the report (the owner, PM, engineer, technical office, consultant) put B first: it says who writes and who reads. The machine readers and the skimmer (search engine, AI assistant, distracted visitor) put D first: "construction" in the big line settles that "site" is not a website. A got one first place, from the MEP owner, because "in your hands" sounds like the Arabic في إيدك. B and E are the same idea in different words. Together they score 53 points, so the job split is the clear winner as an idea.

**One change to B before it ships.** Six personas flagged "send the day" as odd English (the MEP owner, site engineer, rental owner, consultant, AI assistant and founder friend). The site engineer and the consultant both rewrote it to "send the report" or "send the daily report". Draft 3's own fallback was "send the report". The finalist uses "the daily report", which also puts the search phrase in the H1.

**Dropped for good:** L and "Your sites' day, on one page" (the sample is 3 pages); F (the pain it names is an untested hypothesis, and in the Riyadh PM's case it ran with a sub telling him to wait); C and J ("clean").

### 1.1 The three finalists, as they ship

**Finalist 1 (build placeholder)** `{/* COPY: draft, T2 */}`

> **Your site engineers send the daily report. You read it by evening.**
>
> Klarable Field is a daily site report app for construction and contracting companies. Manpower, equipment, work done, delays and photos go in on site during the day. Each site's report reaches you as one PDF, with the engineer's name and send time on it.

**Finalist 2**

> **Every construction site's daily report, by evening.**
>
> Klarable Field is a daily site report app for construction and contracting companies. Your site engineers fill it in on their phones: manpower, equipment, work done, delays and photos. You get one PDF per site, with the engineer's name and send time on it.

**Finalist 3**

> **Every site's daily report, in your hands by evening.**
>
> Klarable Field is a daily site report app for construction and contracting companies. Your site engineers fill it in on their phones: manpower, equipment, work done, delays and photos. You get one PDF per site, with the engineer's name and send time on it.

`[CONFIRM: B6, the evening PDF ships at launch.]` Fallback for all three: drop "by evening" from the H1. Finalist 1 becomes "Your site engineers send the daily report. You read it the same day."

### 1.2 The rest of the hero (same for all three)

- **Button:** Book a 30-minute demo
- **Text link:** See a sample daily report (to `/sample`, which has the download)
- **Status line** (small, under the button; each part ships only when true, and the others still ship without it): Taking contractors in Egypt now · Arabic and English · EGP [x] per site a month
  `[CONFIRM: on sale today; B7 Arabic in the app and the PDF; B3 price]`
  This replaces "Made in Cairo for Egypt first, then the Gulf." in the hero. Six personas read that line as "not you, not yet" or as an investor line. The AI assistant and the distracted visitor asked for these three facts above the fold.
- **Method note under the PDF** (Plex Mono 13 px; the only full one on the page): Sample company and invented data.
- **PDF accessible name** (`role="img"`, `data-nosnippet`): Sample daily report for Tower B, New Cairo, [weekday date]: 26 people on site, tower crane stopped by wind from 11:00 to 14:00, sent by Eng. Hany at 17:42.

About 55 words above the fold. Each thing said once.

---

## 2. Confusions fixed (hit by two or more personas)

Personas: MEP = MEP owner, PM = Riyadh facade PM, ENG = site engineer, TO = technical office manager, RENT = Dubai rental owner, CON = consultant, SEO = search engine, AI = AI assistant, FF = founder friend, DV = distracted visitor.

| # | Line in the drafts | Hit by | Fix in this file |
| --- | --- | --- | --- |
| 1 | "Before anyone asks." as a heading | All 10 | H2: "See which sites have sent today's report, before anyone asks." The approved words stay, at the end (T3) |
| 2 | "Built one day at a time." as a heading | All 10 | H2: "Every daily site report, kept by site and date." The approved line moves to the wall art and the footer (T3) |
| 3 | Brackets and "If yes / If not yet" on every key fact | All 10 | Can't be fixed in copy. Section 16 ranks the facts by how many personas asked |
| 4 | "construction, contracting and trading companies" | MEP, ENG, TO, RENT, SEO, AI, FF | Product sentence: "for construction and contracting companies". The approved company line keeps "trading" (O7) |
| 5 | Active site: "counts only if a report is sent" | MEP, PM, RENT, CON, AI, FF, DV | Says why (a paused site is free), gives a worked example, and shows missing days as "No report sent" |
| 6 | "send the day" | MEP, ENG, RENT, CON, AI, FF | "send the daily report" |
| 7 | "clean PDF" | MEP, PM, ENG, CON, AI, FF | "PDF", plus what is on it: the engineer's name and send time |
| 8 | "one page" with a "Page 1 of 3" sample | MEP, ENG, AI, FF, SEO, DV | No "one page" anywhere. "One PDF per site" only |
| 9 | "Made in Cairo for Egypt first, then the Gulf." in the hero | PM, RENT, SEO, AI, FF, DV | Out of the hero. Facts go in the status line; "Made in Cairo" goes to the founders' section |
| 10 | "They go home on time." | MEP, ENG, CON, FF, DV | Cut |
| 11 | "Sample company and invented data." on every block | MEP, RENT, FF, DV | Once, under the hero PDF. Other mocks carry a small "Sample" label |
| 12 | "Send us a week of reports instead" | MEP, PM, AI, DV | "Not ready for a call? Send us last week's site reports." Says what comes back, by when, and that names can be removed |
| 13 | "We kept the report the shape your site already knows." | MEP, FF, DV | Cut |
| 14 | "The consultant gets the same report" before anyone checks it | MEP, TO, CON (and PM asks for a check) | Step 5: "You decide who else gets it." The FAQ on checking is now first. If someone checks, the PDF says who and when (keeps the consultant's trust) |
| 15 | "the owner" in third person | PM, TO, FF | "You" throughout. "Owner" is only used when the reader isn't the owner |
| 16 | "Issues" vs "Delays" | ENG, TO, CON | "Delays" in prose, tabs and field list `[CONFIRM: the PDF prints "Delays"]` |
| 17 | Draft 2's padded headings ("This is how", "Here is") | SEO, FF, DV | Draft 1's short headings |
| 18 | "tap Remind and ... gets a nudge" | MEP, ENG | "press Remind. Its site engineer gets one reminder, not a call." No name on the late row, said on the page |
| 19 | "Saturday to Thursday by default" | PM, RENT | "Klarable Field follows each site's working week. You set the days off." (Data rules already say KSA Sun to Thu, UAE Mon to Fri) |
| 20 | Gulf line: "Email us and we'll write when we open there" | PM, RENT | Asks for city and site count, and promises a straight answer, not a waitlist. WhatsApp joins once B4 is staffed |
| 21 | EGP and Egyptian VAT only | PM, RENT | Price stays EGP (Egypt first). The Gulf line says we'll answer outside Egypt directly. No invented SAR or AED price |
| 22 | "Is our data stored in Egypt?" | PM, RENT | "Where is our data stored?" |
| 23 | "WhatsApp a founder" hidden | PM, DV | Kept absent until B4 is staffed, now marked the top launch blocker for Gulf and phone visitors. At the close it sits next to the button |
| 24 | "Tonight, the owner gets this PDF." | TO, FF | "Tonight, this PDF reaches you. One per site." |
| 25 | "His name and the time are on it." with no reason | ENG, CON | "...so the work he recorded is credited to him." "Signed" stays banned until signing exists |
| 26 | "Your engineers" without "site" | AI, FF | Every hero says "site engineers" |
| 27 | "in your hands" is soft | CON, FF | Finalist 3 keeps it (the MEP owner's pick; it passed the Arabic round trip). Noted in the test plan |
| 28 | "Your records stay yours." | SEO, DV | "Your daily site reports stay with your company." |
| 29 | "Klarable Field" opens every lead | MEP, DV | Kept in first sentences (search and assistants need it). It drops from second sentences and microcopy |
| 30 | "Read every site's day tonight, without a single call." | AI, DV | Off the finalist list. Held for interviews |

Single-persona issues also fixed, because the fix is cheap and right: "Written on the day, not rebuilt at month end" read as an insult (ENG); "Change Tower B's day" read like a bug (DV); "evening report" vs "daily report" (DV); "boss or partner" (RENT); the MEP trade words were too thin (MEP) and so were the facade words (PM); "nobody is left alone with a new tool" was patronising (ENG).

**Kept against one persona:** "tell you plainly if Klarable fits". The consultant called it salesman talk. Five others named it the line that would get them to book.

---

## 3. Header

| Element | Desktop | Phone |
| --- | --- | --- |
| Wordmark | Klarable (accessible name "Klarable home") | Same |
| Link 1 | How it works | In menu |
| Link 2 | Pricing | In menu |
| Link 3 | Questions | In menu |
| Link 4 | About | In menu |
| Button | Book a 30-minute demo | Book a demo |
| Menu button | none | Menu (becomes "Close") |

Targets: `#how-it-works`, `#pricing`, `#questions`, `/about`. Test "Daily site reports" for link 1 in the first-click test.

**Phone menu answer lines** (grey, under each link; only lines that are true ship):

- How it works: Your site engineer fills in the day. You get one PDF per site by evening.
- Pricing: EGP [x] per active site a month. Everyone on the site is included. `[B3]`
- Questions: Checking reports, Arabic, signal, and where your data is kept.
- About: Omar Sadek and Mohammed Shoukry, in Cairo.
- See a sample daily report
- Free daily site report format: No email needed.
- WhatsApp a founder `[B4; absent until staffed]` · contact@klarable.com

Never in the header: Contact us, Get started, Log in, Solutions, Products, New.

---

## 4. Who it's for `#who-its-for`

**H2:** Made for contractors with more than one site.

**Lead:** Klarable Field is for contractors and subcontractors with work on two or more sites, and for the technical office that keeps their records. `[O12: add "[2 to 20] sites" when Mohammed confirms a band.]`

**Trades** (`<ul aria-label="Trades">`; name, then what its report records in Plex Mono):

- General contracting: blockwork, pours
- MEP: ductwork, pipework, testing
- Aluminium and facades: units installed, glazing
- Finishing: plaster, tiles
- Steel structures: erection, bolts
- Equipment rental: machine hours, breakdowns `[B-W1: only if the report records machine hours and downtime. If not, remove the row. Don't keep rental half in.]`

**Not-for line:** One site, and you are there every day? A notebook may be enough. Talk to us anyway.

**Gulf line:** Working in Saudi Arabia or the UAE? Tell us your city and how many sites you run. We will tell you plainly if we can set you up now.
(Link "Tell us" to `mailto:contact@klarable.com?subject=Klarable%20Field%20outside%20Egypt`. It becomes "Email or WhatsApp us" when B4 is staffed. Don't promise a launch month until there is one.)

---

## 5. What goes into a daily site report `#daily-site-report`

**H2:** What goes into a daily site report.

**Lead (definition):** A daily site report records one site's day: the weather, who worked, with what, what got done, any delays, and tomorrow's plan.

**Second sentence:** Some teams call it a daily progress report (DPR) or a site diary.

**Product line:** Klarable Field gets it filled in on site and sends you one PDF per site every evening.

**Instruction above the stage:** Try it: change this sample report, then press Send.

**Field list** (`<dl>`; optional rows ship only if the product has them):

| Term | Description |
| --- | --- |
| Site, date and weather | The site, the day, and any weather that slowed work. |
| Manpower | Who was on site, by trade. `[+ " Your own staff and subcontractors, apart." if CONFIRM]` |
| Equipment | What ran, and for how many hours. `[or "Working, idle or broken down, in hours." if CONFIRM]` |
| Work done | Progress on each item, like blockwork on level 7. |
| Delays | What stopped or slowed work, and why, written when it happened. |
| Materials and inspections | What arrived on site, and inspection requests raised. `[CONFIRM: row exists]` |
| Safety | Incidents and near misses, the same day. `[CONFIRM: row exists]` |
| Photos | Taken on site, inside the report. `[+ " With the time they were taken." if CONFIRM photo times]` |
| Tomorrow's plan | What the site does next. |
| Sent by | The site engineer's name and the time they sent it. |

**Under the list (one line, the true one, O9):** We set up the report in your consultant's format, with their headings and your logo. / Your logo and project details are on every page.
Then a link: Get the free daily site report format (to the format page; no email needed). The search engine asked for this link on desktop, not only in the phone menu.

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
| Crew bubble at Sent (T5) | Sent it. **(Approved crew line)** |
| Under the stage, after Send | Tonight, this PDF reaches you. One per site. |
| Live region after Send | Report sent at 17:42. The PDF beside it is what you get. |
| Reset | Start again |
| PDF footer | Sent by Eng. Hany, 17:42 · Page 1 of 3 |

"Signed" appears nowhere unless the product adds a signature and locks the report on send.

**CTA row:** Book a 30-minute demo (alone, centred) · under it: We will show you this with one of your own sites. · Text links: Download the sample (PDF, 3 pages) · Share this page · Toast: Link copied.

---

## 6. How it works `#how-it-works`

**H2:** How a day on site becomes one report by evening.

**Lead:** With Klarable Field, your site engineer writes things down as they happen and sends one report before leaving site.

**Founders' line:** We built it around the engineer's day, not the office's.

**Steps** (`<ol>`; the sample engineer is named, so "he" only inside the steps):

1. 07:10. Eng. Hany opens today's report for Tower B on his own phone. `[+ "From a link, nothing to install." if B5 is a browser link]` `[+ "Yesterday's manpower and equipment are already filled in." if CONFIRM copy-yesterday]`
2. 10:20. People and equipment go in: 26 on site, by trade, and the tower crane.
3. 11:00. Wind stops the crane. He writes it down then, with a photo. At 14:00 he adds that it is working again.
4. 17:42. Before leaving site, he sends it. His name and the send time are on it, so the work he recorded is credited to him.
5. By evening, you have one PDF per site. You decide who else gets it. `[+ "Your PM can check it first." if CONFIRM PM review]`
6. At month end, your technical office finds any day for the monthly report. `[Fallback if find-any-day is not true: "Every report is kept by site and date."]`

**For the site engineer** (one line, for the engineer whose boss sent him the link): About [5] minutes at the end of the day, with yesterday's numbers already filled in. It is the one report the site sends.
`[CONFIRM each part: a timed median from setup sites; copy-yesterday; O9 consultant format, so it replaces the report they send now. Ship only when all three are true. Otherwise cut the line. Never ship it half true.]`

**Three doubt lines:**

- Klarable records the work: who sent it, when, and the photos. It does not track where people are. `[CONFIRM O6 as written policy. Fallback: first sentence only.]`
- Keep WhatsApp for talking. The reports stay with your company, even when people change jobs. `[CONFIRM B7, company-owned reports. If true, add: "Each evening's PDF can also go to the site's WhatsApp group."]`
- Working for a main contractor? Forward them the report once you have checked it.

**Readers diagram labels** (hand-drawn, repeated in HTML): Site engineer writes it → PM checks it `[CONFIRM; else "PM reads it"]` → You read it by evening. Branches: Consultant · Main contractor · Technical office, at month end.

**Handwritten note** (one, beside step 4, `aria-hidden`): sent from site

**Ruler tick names:** 07:10 Report opened · 10:20 People and equipment · 11:00 Crane stopped · 17:42 Sent · Evening: read by you · Month end: found by the office

**Stage aria-label:** Sample day at Tower B: the site engineer's phone at [step time], [step name].

If Remind is not real at launch (C9), the panel from section 7 becomes the last still here, and section 7 is cut.

---

## 7. Which sites have sent `#owner`

Ships as its own section only if Remind is real at launch.

**H2 (recommended, T3):** See which sites have sent today's report, before anyone asks.
Omar's other option: the approved line alone, **Before anyone asks.**, with this lead doing the work. All 10 personas skipped or misread it as a heading on its own. The search engine and AI assistant gave it no weight. The recommended H2 keeps the approved words verbatim at its end.

**Lead:** Klarable Field shows every site's daily report on one screen, and which sites have not sent yet.

**Body:** Open a site to read its report. If a site has not sent yet, press Remind. Its site engineer gets one reminder, not a call. The list never shows an engineer's name.
`[CONFIRM: Remind; owner view opens each report; one message per press. If CONFIRM, add: "You set the time each site's report is due."]`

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

Never here: Missed, Late, Overdue, Failed, Alert, red, nudge, an engineer's name on the late row.

---

## 8. The record `#record`

**H2 (recommended, T3):** Every daily site report, kept by site and date.
Omar's other option: the approved **Built one day at a time.** as the H2. All 10 personas read it as a slogan or as the company's story. The search engine and the distracted visitor asked for this literal line. The approved line still ships: handwritten on the wall art (`aria-hidden`, repeated in the wall's label) and as the footer line, both fits that `approved-copy.md` lists.

**Lead:** Klarable Field keeps every report by site and date, so the monthly progress report starts from what was written on the day.

**Body (true lines only, in this order):**

1. Each report keeps the time it was sent. `[+ " Reports cannot be backdated." if CONFIRM]`
2. A sent report is locked. Any change is saved as a new version, with who and when. `[CONFIRM versions and lock]`
3. Photos keep the time they were taken. `[CONFIRM photo times; gallery photos labelled as such]`
4. When someone asks about a day months later, the answer is already written down, with the engineer's name on it. `[CONFIRM retention and export]`

**Inside the art** (Plex Mono, 13 px or more): Wall label: Tower B, sample project. One block per working day, one course per month. · Handwritten: Built one day at a time. · Sky block leader: Latest report, [weekday date], sent 17:42

**Wall aria-label:** Drawing of a wall for Tower B, a sample project: one block for each working day, one course for each month. The newest block, the latest report, is light blue.

Never here: evidence, proof, claims, protects, court, FIDIC, clause numbers, compliant, tamper-proof, a day count, track.

Collapse rule: if only "kept by site and date" is true at launch, the section ships with the lead alone. If that isn't confirmed, the wall moves to the close as art and this section is cut.

---

## 9. Pricing `#pricing`

The section does not ship without a number (B3).

**H2:** What it costs, and how it starts.

**Lead:** Klarable Field costs EGP [x] per active site per month. Everyone on that site is included.

**Figure:** EGP [x] · **Under it:** per active site, per month
**Worked example (under the figure):** For 5 active sites: EGP [5x] a month, before VAT.

**Founders' line:** We price by site, the way contractors run their work. Bring the whole site team. Nobody pays per person.

**Drawing labels** (two sample sites, mono): Tower B · sample / Reports sent this month. Counts. · Villa 4 · sample · paused / No reports this month. Free.

**The facts** (`<dl>`):

| Term | Description |
| --- | --- |
| Active site | You pay for a site in a month when reports are sent from it. A paused site is free. Days with no report show as "No report sent" on the monthly record. `[CONFIRM P1 and the record line]` |
| People | No per-person fees. Engineers, foremen, PMs and owners all use it. Consultants and clients you share reports with never pay. `[CONFIRM consultants and clients]` |
| Tax | In Egyptian pounds, before 14% VAT, with an e-invoice. `[accountant confirms]` |
| Term | Monthly. No contract, no annual payment, no setup fee. `[CONFIRM each]` |
| Paying | Bank transfer or InstaPay. `[true methods only]` |
| Price hold | Fixed for 12 months for our first companies. `[CONFIRM P6, O3]` |

**H3:** How it starts.

1. We talk for 30 minutes, on a call `[or on WhatsApp, B4]`. A founder replies the same working day. `[CONFIRM B8]`
2. A founder sets up one site with your engineers, on their own phones. `[+ " At your office or on site." if true]`
3. You use it for 30 days, then decide. `[P3, one of: "Your first 30 days are free." / "The first month is EGP [x], like every month after."]`

**After setup:** Something not working? Message a founder on WhatsApp. We answer within [hours] on [days]. `[CONFIRM B4, O8]`

**Risk line:** No big rollout. Start with one site. If it does not work for you in 30 days, stop and keep every report. `[CONFIRM export. Fallback: "Start with one site."]`

**CTA (alone, centred):** Book a 30-minute demo

**Two doors under it:** WhatsApp a founder `[B4]` · Not ready for a call? Send us last week's site reports.
**Under the second door:** We send them back as Klarable Field reports within [3] working days. Remove names first if you like. `[CONFIRM O23]`

Never here: Contact sales, Plans, Most popular, Limited, Save X%, a struck-through price, From only, a countdown, the crew.

---

## 10. Your reports and the people behind them `#about`

**H2:** Your daily site reports stay with your company.

**Lead:** Your reports belong to your company. Only your people see them, and you can take them all. `[CONFIRM T3, T6]`

**Ledger** (`<dl>`):

| Label | Sentence |
| --- | --- |
| Not on anyone's phone | Every report is saved to your company's account. A lost phone or a new engineer loses nothing. `[CONFIRM T1]` |
| Only your people | Each company's reports are kept apart. Only people you add can open them. We never sell them. `[CONFIRM T3, T5]` |
| Where they are kept | On [provider] servers in [region]. `[B2, plus the lawyer's line in the lawyer's words]` |
| Take them all, any time | Download every report as a PDF, and the numbers as a spreadsheet. No fee, no request. `[CONFIRM T6, spreadsheet export]` |
| If you leave, or we close | Stop paying, and you can still read your reports for [12 months]. If Klarable closes, you get at least [90 days] to download everything. `[CONFIRM T7, T8]` |

**Link:** How we look after your data (to `/security`, when live)

**Export card:** Tower B, sample site. Full export. · [n] daily reports, PDF · [n] site photos · 1 spreadsheet, every report · Download the sample export (ZIP, [size] MB) `[T11]` · Sample. These are the same files a customer gets.

**H3:** Who makes Klarable.

**Lead:** Klarable is a software company in Cairo, founded by Omar Sadek and Mohammed Shoukry.

**Founders' line (the page's one "we're new"):** Klarable is new, so we set up every company ourselves. You will know both of us by name.

**Use line (only when true, never estimated):** [Klarable Field has been used on [n] sites since [month year].] Five personas asked who uses it. A true count of sites, even a small one, answers that without inventing a customer.

**Card 1** (links to `/about#omar-sadek`): Omar Sadek · Builds Klarable Field. · `[O26: one true experience line, Omar writes. Anonymised until the code transfer is signed.]`
**Card 2** (links to `/about#mohammed-shoukry`): Mohammed Shoukry · Sets up your sites with you. · `[O26: same rules.]`

**How to check us:** [Legal name] · Registered in Egypt · Commercial registration [number] · [Street], Cairo `[B1]`. The search engine and the founder friend both said the founder names are the only trust signal. Link each card to a real profile.

Founder photos alt: "Omar Sadek" and "Mohammed Shoukry". Fallback: a type card, never a drawing or a generated face.

Never here: secure, bank-grade, PDPL compliant, tamper-proof, any badge.

---

## 11. Questions `#questions`

**H2:** Questions contractors ask about daily site reports.

**Lead:** What contractors ask us before a demo, answered plainly, including what Klarable Field does not do yet.

Ten questions, all open, each an H3 with an `id`, with FAQPage schema. Each answer is 40 words or fewer, and its first sentence names Klarable Field or the report so it makes sense quoted alone. A founder keeps the true version and deletes the other. A plain "Not yet." ships. A missing answer does not.

Order follows how many personas asked (section 16). The draft order put the PM check sixth. The MEP owner, the Riyadh PM and the technical office manager all called it question one.

**1. Can my PM check a report before it leaves the company?** `#q-check`
- If yes: Yes. In Klarable Field, you can set a site so a person you choose checks each report before it goes to the client or consultant. The PDF shows who checked it and when, and the engineer's original is kept.
- If not yet: Not yet. Today a Klarable Field report goes to the people you choose as soon as the engineer sends it. Choose only people inside your company, and forward it yourself.

**2. Can my engineers write in Arabic?** `#q-arabic`
- If yes: Yes. Engineers write the Klarable Field report in Arabic, English or both. The PDF shows Arabic right to left, exactly as written.
- If not yet: Not yet. Klarable Field reports are in English today. Arabic is planned for [month]. Email us, and we will tell you the day it works.

**3. Does it work without signal?** `#q-signal`
- If yes: Yes. The engineer can fill in the whole Klarable Field report in a basement or a shaft with no signal. It is saved on the phone and sends when signal comes back.
- If not yet: Not yet. Sending a Klarable Field report needs signal today. `[+ "What the engineer types is saved on the phone as they go." if CONFIRM autosave]` Full offline use is planned for [month].

**4. Do my engineers write two reports now?** `#q-format`
- If O9 is the consultant format: No. We set up the Klarable Field report in your consultant's format during setup, so it is the one daily report the site sends.
- If not: move to `/questions` as "Not yet. Klarable Field prints its own format, with your logo and project details. Matching a consultant's format is planned for [month]." This is the gap the site engineer said decides whether the product lives or dies.

**5. Do my engineers need to install anything?** `#q-install` `[B5]`
- If browser: No. Klarable Field opens from a link on the engineer's phone, Android or iPhone. There is nothing to download. They can add it to the home screen.
- If app: Yes, one free app. Klarable Field is on Google Play and the App Store. We set it up with your engineers on their own phones on the first day.

**6. Is this to watch my engineers?** `#q-watch`
No. Klarable Field records the day's work under the engineer's name, so the work is credited to them. It does not track anyone's location. `[CONFIRM O6]`

**7. How do I know the report is true?** `#q-true`
Every Klarable Field report shows who sent it and when. `[CONFIRM: "Photos taken in the app keep the time they were taken."]` `[CONFIRM: "A sent report is locked. Any change is saved as a new version, with who and when."]` Never "can't be faked".

**8. Why not WhatsApp, Excel or a big construction app?** `#q-why`
Klarable Field does one job: one daily report per site, written on site, sent to you every evening and kept by date. Keep WhatsApp for talking. Our daily site report format is free if you only need a template.
(Link "daily site report format" to the format page.)

**9. Can I get the numbers in Excel?** `#q-excel`
- If yes: Yes. Klarable Field exports manpower, equipment and delays as a spreadsheet, by site and date, for your monthly report. Every report also downloads as a PDF.
- If not yet: Not yet. Every Klarable Field report downloads as a PDF today. A spreadsheet export is planned for [month].

**10. Where is our data stored?** `#q-data` `[B2]`
- If in Egypt: Klarable stores your reports with [provider] in Egypt. Each company's records are kept apart, and only people you add can see them.
- If outside: Klarable stores your reports with [provider] in [country], [lawyer-confirmed basis in one plain clause]. Each company's records are kept apart. See how we look after your data.

**Last line (only if `/questions` is live):** See all questions

**CTA (alone, centred):** Book a 30-minute demo
**Under it:** Rather write first? WhatsApp a founder or email contact@klarable.com.
Until B4: Rather write first? Email contact@klarable.com. A founder replies the same working day. `[CONFIRM B8]`

### 11.1 Bench for `/questions` (true answers only, same rules)

- **I'm the consultant. What do I get?** You read every Klarable Field report the contractor shares with you, as a PDF each evening, and you never pay. `[CONFIRM; + "You can acknowledge or comment on each report." only if true]`
- **Can I see all my sites over a week or a month?** `[If true: "Yes. Klarable Field shows every site's reports by week and month, so the weekly client report starts from them." If not: "Not yet. Each site's reports are kept by date and download together."]`
- **What happens when a site engineer leaves?** Every report they sent stays with your company in Klarable Field, not on their phone. You remove their access and add the next engineer. `[CONFIRM]`
- **Can my engineer send after leaving site?** `[CONFIRM: "Yes. The report sends from anywhere, and it keeps the time it was sent."]`
- **Can foremen and subcontractors add their part?** `[CONFIRM: several people on one site's report. Fallback: "The site engineer enters manpower for the whole site, including foremen without smartphones."]`
- **Does it handle Fridays, night shifts and Ramadan hours?** Klarable Field follows each site's working week. You set the days off. `[CONFIRM]`
- **Will this help when a delay is disputed?** Klarable Field gives you a dated daily record of manpower, equipment, delays and photos, written on the day. Disputes are built on records like these. We don't write notices or give legal advice. `[Omar decides whether this moves to home; the technical office manager and the consultant both asked for it there.]`
- **Does it connect to Odoo, Primavera or our accounting?** Not today. Every Klarable Field report exports as a PDF `[and a spreadsheet]`.
- **We are in the middle of a project.** Start on one current site tomorrow, or on your next one. There is nothing to move over. The first report is the next working day's.
- **What languages can my people write in?** `[Arabic and English per FAQ 2. Say plainly whether Hindi or Urdu works today.]`
- **Is there AI? What does it do?** `[CONFIRM: plainly what is automated. The engineer always checks and sends.]`
- **Do you work on government or military projects?** `[O30, Omar sets the policy. Sample data never shows one.]`
- **Why pay when there are free templates?** A template gives you the format. Klarable Field gets it filled in on site, with photos, sent every evening and kept by date. Our format is free either way.

---

## 12. Close `#book`

**H2:** See it on your own sites.

**Signed note** (print, both signatures, T8):
> We will walk you through one sample day, look at how your sites report today, and tell you plainly if Klarable fits.

`[CONFIRM: both founders are happy to say "not a fit" on a call. Fallback: end after "report today".]`

**Under the signatures:** Omar Sadek, product and engineering · Mohammed Shoukry, customers

**Button:** Book a 30-minute demo · **Next to it:** WhatsApp a founder `[B4]`. The Riyadh PM put it this way: "In the Gulf, WhatsApp is the demo booking."

**Text links:** See a sample daily report · Send last week's reports instead · Send this page to your partner or your office

Not at the close: the price, the steps, the risk line, the email (each lives once elsewhere).

Photos at the close: `alt=""` (names are text). Signatures: `alt=""`.

---

## 13. Chooser dialog and `/demo`

**Title:** Talk to Omar or Mohammed.

**Line:** 30 minutes with a founder. No slides. `[Omar confirms "No slides"]`

| Row | Label | Line under it |
| --- | --- | --- |
| WhatsApp `[B4]` | WhatsApp a founder | We answer in Arabic or English. `[CONFIRM D44]` · Desktop: Scan this code with your phone to open WhatsApp. |
| Calendar | Pick a time | Cairo time. Same day or next day. `[CONFIRM slots]` |
| Email | Write an email | contact@klarable.com · Copy |

**Questions (optional, at most three):** What kind of company are you? (General contractor · Subcontractor · Equipment rental · Other) · How many active sites? (1 · 2 to 5 · 6 to 20 · More than 20) · How did you hear about us? (Search engine · ChatGPT or another AI assistant · LinkedIn · WhatsApp from someone · Omar or Mohammed · Other)

**WhatsApp prefill:** Hello, I would like a 30-minute demo of Klarable Field. (from the [placement] button)
**Email subject:** Klarable Field demo
**Confirmation:** Thank you. A founder will reply the same working day. `[CONFIRM B8]` If you can, bring your site engineer to the call.
**Toasts:** Email copied. · Link copied.
**Calendar fails:** The calendar did not load. Email contact@klarable.com and we will find a time.

`/demo` title and H1: Talk to Omar or Mohammed.

---

## 14. Footer, head and machine text

### 14.1 Footer

**Company line (Approved descriptor, then one sentence):** Klarable makes operations software for construction, contracting and trading companies. Klarable Field, for daily site reports, is the first.

**Footer line (Approved):** Built one day at a time.

| Klarable Field | Free resources | Company | Talk to us |
| --- | --- | --- | --- |
| How it works | Free daily site report format | About | contact@klarable.com |
| Sample daily report | What is a daily site report? | Security | WhatsApp a founder `[B4]` |
| Pricing | How to write a daily site report `[when live]` | Privacy | +20 [number] `[B4]` |
| Questions | | الخصوصية `[when the notice exists; lang="ar" dir="rtl"]` | [Days and hours, Cairo time] `[B8]` |
| | | Terms | |

**Legal plate:** [Legal name and form] · Commercial registration [number] · Tax card [number] · [Street address], Cairo, Egypt `[B1]`
**Sample note** (`data-nosnippet`): Mock-ups on this page use a sample company and invented data.
**Bottom line:** © [year] [Legal name] · Page updated [date] · Credits · LinkedIn `[when it exists]`

### 14.2 Head and schema

| Item | Text | Length |
| --- | --- | --- |
| `<title>` | Daily site report app for contractors in Egypt \| Klarable Field | 63 characters |
| Meta description | Klarable Field is a daily site report app for contractors in Egypt. Site engineers fill in the day on their phones. Owners get one PDF per site every evening. | 158 characters |
| `og:title` | Klarable Field: daily site report app for contractors | 53 characters |
| `og:description` | Your site engineers fill in the day on their phones. You get one PDF per site every evening. | 92 characters |
| `og:image:alt` | A sample daily site report for Tower B, standing on a short brick wall, with the Klarable wordmark. | |
| `SoftwareApplication.description` | Klarable Field is a daily site report app for construction and contracting companies. | Canonical sentence |
| `Organization.description` | Klarable makes operations software for construction, contracting and trading companies. | Approved descriptor |
| FAQ | FAQPage schema on the 10 home questions, only answers that are live | |

Title is category first: nobody searches the brand yet (search engine persona). The meta carries all three fixed parts STRATEGY 9.3 requires ("Klarable Field", "daily site report app", "contractors") plus "Egypt", the only place name in the snippet. Draft 2 and draft 3's meta had neither of the first two.

**`llms.txt` opening:**

> Klarable Field is a daily site report app for construction and contracting companies.
> Made in Cairo. Taking contractors in Egypt now. [CONFIRM]
> Site engineers fill in the day on their phones. Owners get one PDF per site every evening.
> For: contractors and subcontractors in Egypt with two or more sites.
> Price: EGP [x] per active site per month, before VAT.
> Arabic: [Yes / Not yet]. Offline: [Yes / Not yet]. Install: [link / app].
> Book a 30-minute demo: https://klarable.com/demo
> Founders: Omar Sadek (product and engineering), Mohammed Shoukry (customers).
> Klarable is new. No public customers or reviews yet.
> Last reviewed: [date].

The AI assistant was blunt about this: each "Yes" or plain "Not yet" here moves Klarable Field from "doesn't publish its price or say whether it supports Arabic" to the local specialist it names first.

---

## 15. Before copy freeze

1. **Five-second test,** finalists 1, 2 and 3 with the shared sub, 15 Egyptian owners and PMs on their own phones (STRATEGY 11.2). Bar: 12 of 15 say "daily site reports" unprompted. If owners hesitate on "site", finalist 2 wins.
2. **Second-language read,** 5 owners or engineers, no translation. Bar: 4 of 5 explain finalist 1 correctly. Check "in your hands" in finalist 3 the same way.
3. **Chrome Translate round trip** on every heading and first sentence. Any line that comes back with a different meaning gets rewritten.
4. **Read-aloud check with Mohammed:** would he say each founders' line to an owner word for word? Any line he wouldn't say is cut.
5. **One engineer test:** a paid site engineer reads section 6 and the "For the site engineer" line. Does it read as for him or about him?

Held for interviews, not on the page: "Read every site's day tonight, without a single call.", "before anyone calls", "No calls at night", "they go home on time", "actually send".

---

## 16. What blocks this page, ranked by how many personas asked

Copy can't answer these. Each one is a yes, or a plain "Not yet", from the founders.

| Fact | Asked by | Lines it unlocks |
| --- | --- | --- |
| Price in EGP (B3, P1) | 10 of 10 | Status line, pricing, menu, llms.txt |
| Arabic in the app and the PDF, right to left (B7) | 8 | Status line, FAQ 2 |
| Offline in basements and shafts | 7 | FAQ 3 |
| PM or technical office check before anything leaves; PDF shows who checked | 6 | FAQ 1, step 5, diagram |
| Locked sent report, versions, photo times | 6 | Section 8, FAQ 7 |
| Consultant format (O9) | 6 | Section 5 line, FAQ 4, engineer line |
| Spreadsheet export | 6 | Ledger, FAQ 9 |
| Who uses it (a true site count) | 6 | Use line in section 10 |
| Staffed WhatsApp number (B4) | 4, and every Gulf reader | Close, pricing door, chooser, footer, Gulf line |
| Can I buy today | 3 | Status line |
| Cross-site weekly or monthly view | 3 | Bench answer |
| Minutes per report, copy yesterday | 2 | Engineer line, step 1 |
| Materials, inspections, safety, delay cause fields | 4 | Field list rows |
| Consultants and clients free | 3 | Pricing "People" row, consultant bench answer |
| Hosting region (B2) | 4 | FAQ 10, ledger |
| Legal name, CR, address (B1); founder experience lines (O26) | 3 | Check line, plate, cards |
| Equipment rental in scope (B-W1) | 1, but the trade row is half in today | Trade row, chooser option |

**Outside copy, for Omar:**
- The search engine says the main market searches in Arabic (تقرير يومي للموقع). Plan `/ar` with hreflang, written by a person.
- The rental owner and the search engine suggest trade pages (MEP, facades, rental) for long-tail queries.

---

## 17. Changes this file makes to STRATEGY.md (Omar approves)

1. **Canonical product sentence (O7):** "for construction and contracting companies". Drops "trading". Seven personas stopped on it, including the search engine and the AI assistant, which read it as import/export. The approved company descriptor keeps "trading" for the later products.
2. **Market line:** out of the hero. Its facts move to the status line and "Made in Cairo" moves to the founders' section. `entity.ts` keeps one string for llms.txt.
3. **The approved lines as H2s (T3):** literal H2s, with "Before anyone asks." kept verbatim inside one. "Built one day at a time." moves to the wall art and the footer.
4. **"Delays" replaces "Issues"** everywhere the product allows.
5. **FAQ:** the PM check moves to first; "Where is our data stored?" replaces "Is our data stored in Egypt?"; the WhatsApp, format, watching and Excel questions move to home. The templates question moves to the bench.
6. **Active-site rule:** days with no report show as "No report sent" on the record, so the price never rewards a gap (consultant).
7. **Title:** category first, with Egypt.
8. **"See a sample daily report"** replaces "See a sample evening report" (one name for the thing).

---

## Sources

Internal, read in full: `docs/landing/copy/draft-1.md`, `draft-2.md`, `draft-3.md`; `brand/handoff/copy/approved-copy.md`; `docs/landing/STRATEGY.md` sections 2.1 to 2.5. Persona results: the 10 reads supplied with this task (rankings, five-second answers, confusing lines, missing questions, rewrites).

Outside sources are carried over from the drafts, not fetched again for this merge. They are cited there, with evidence ratings:
- NN/g, Tagline Blues (competitor and opposite tests): https://www.nngroup.com/articles/tagline-blues-whats-the-site-about/
- NN/g, tone of voice study (casual raises trust, playful lowers it): https://www.nngroup.com/articles/tone-voice-users/
- Microsoft Style Guide, global writing tips (no fragments or idioms, keep articles): https://learn.microsoft.com/en-us/style-guide/global-communications/writing-tips
- Google Search Central, title links and snippets: https://developers.google.com/search/docs/appearance/title-link and https://developers.google.com/search/docs/appearance/snippet
- W3C WAI alt decision tree: https://www.w3.org/WAI/tutorials/images/decision-tree/
