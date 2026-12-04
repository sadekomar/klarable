# Home page copy, draft 2

Written 4 Dec 2026 for klarable.com `/`. Reader: Omar first, then the agent who builds.

Source files read in full or in their copy sections: `docs/landing/STRATEGY.md` (revision 2), every deep dive in `docs/landing/sections/` (0 to 5, 6.0 to 6.10, header, footer, including each harsh review), `synthesis/buyers.md`, `synthesis/taste.md`, and `brand/handoff/copy/approved-copy.md`. Outside sources re-fetched today are listed at the end.

Everything here is a draft for Omar except the lines marked **Approved**. Nothing here invents a customer, testimonial, number, logo or price.

---

## 0. The point first

1. **The page says one thing in ten seconds:** Klarable Field is a daily site report app. Your site engineers fill in the day on their phones. You get one clean PDF per site every evening.
2. **Every heading is a full sentence a second-language reader can parse.** No fragments in headings or leads, no idioms, articles kept. Microsoft's own guidance for machine translation says the same thing: "Limit your use of sentence fragments" and "Avoid idioms" (Strong for what Microsoft advises). The real Chrome Translate test in `sections/3.md` broke 8 of 28 strategy lines, and every failure was a fragment, an idiom or a noun with two meanings. This draft fixes all 8.
3. **Two approved lines stand verbatim:** "Before anyone asks." and "Built one day at a time." Each has a plain lead sentence under it that says the job alone, because the approved line does not survive translation on its own ("Built one day at a time." comes back in Arabic as roughly "I built one day at one time").
4. **Ten hero pairs are in section 3.** My test order: H1 (the build placeholder), H2 (names construction), H4 (splits the jobs in the headline itself). Omar picks (T2).
5. **Every unconfirmed fact carries a `[CONFIRM: ...]` mark and a fallback.** CI already fails a build that ships the word `CONFIRM` (STRATEGY 9.5), so nothing unconfirmed can go live by accident.
6. **Playful lives in small places.** The page voice is calm and exact. The play is in the Sent moment, the handwritten note, the sample's honesty ("Sample only. Nothing leaves this page.") and the crew. It never sits in a heading, a price or anything the owner forwards (buyers 5.6).

---

## 1. Rules this draft follows

| Rule | How it is applied | Source |
| --- | --- | --- |
| Sentence case, headings end with a full stop | Every H1, H2 and H3 below | Omar (taste 4.2); task brief |
| No em dashes | None in this file. Colons and commas only. CI greps for them | Omar (t1 M23) |
| No eyebrows, badges, numbers above headings | Category words live in the sentence under the H1 | Omar (t1 M40) |
| Short, plain sentences | 15 words or fewer for a first sentence, 20 as the hard cap | `sections/3.md` 5.1 |
| No fragments in headings or leads | Rewrites in section 2 below | Microsoft Style Guide (Strong for its advice); `sections/3.md` 5.2 |
| One word for one thing | "Daily site report", "site engineer", "owner", "PDF", "evening". Never "DSR", "dailies", "platform" | Microsoft; buyers 1.13 |
| "Delay" over "issue" in prose | "Issue" became قضية (also "court case") in the translation test | `sections/3.md` 5.2 |
| "Hany, the site engineer" in prose | "Eng. Hany" only inside the fenced mock, where the product prints it | `sections/3.md` 5.3 |
| 24-hour times | 17:42, never "5:42 pm" | `sections/3.md` 5.3 |
| British spelling, digits for numbers | "aluminium", "labourers", "30 days" | STRATEGY 3 |
| Gender | "your site engineer", "they", plurals. The sample names Hany, Nour and Mariam | STRATEGY 3 |
| Never written | "clarity", "Close the day" and its variants, "Work that shows", "track", "monitor", "GPS", "real time", "AI-powered", "platform", "seamless", "effortless", "in seconds", "legally binding", "tamper-proof", "PDPL compliant", "#1", "the only", "Replace WhatsApp", any statistic | approved-copy.md; STRATEGY 2.4; buyers 5.2 |
| `translate="no"` | Wraps "Klarable" and "Klarable Field" everywhere | `sections/3.md` 8.5 |

`[CONFIRM: x]` means the line ships only when a founder confirms x. `[x]` alone is a value to fill in. Each has a fallback next to it.

---

## 2. What this draft changes from STRATEGY revision 2

Most changes come from the deep dives' own reviews. I list them so Omar can revert any one.

| Where | STRATEGY rev 2 | Draft 2 | Why |
| --- | --- | --- | --- |
| Hero microcopy | "30 minutes with a founder. No slides." | Removed from the hero; a translation-safe line opens the chooser | Measured: costs 30 px the PDF needs at 360 x 667 (6.1). "No slides" breaks in translation (3.md) |
| Hero link | "See a sample evening report (PDF)" to the PDF | "See a sample evening report" to `/sample` | Raw PDFs lose visitors in WhatsApp's in-app browser (6.1) |
| Who H2 | "Made for contractors who run more than one site." | "Made for contractors with more than one site." | "Run" does not fit equipment rental (6.2) |
| Section 3 lead | "...what stopped work..." | "...the people, the equipment, the work done, any delays and tomorrow's plan." | "Stopped work" translated as "stopped working" (3.md) |
| Section 4 H2 | "Your site engineer fills in one report during the day." | "This is how a day on site becomes one report by evening." | Matches the nav label "How it works" and keeps "evening" in an H2; full sentence (6.4, adjusted here) |
| Section 7 H2 | "How it starts, and what it costs." | "Here is what it costs, and how it starts." | Price first: the visitor came from the "Pricing" link (6.7). Full sentence, not a fragment |
| Risk line | "One site first. Leave any time with every report." | "Start with one site. You can stop at any time and keep every report." | The original broke in translation (3.md) |
| Founders H3 | "Who makes Klarable" | "The people who make Klarable." | Came back as "That makes Clarabelle" (3.md) |
| FAQ H2 | "Questions owners ask us." | "Questions contractors ask us." | Arabic attached "owners" to the questions (3.md) |
| FAQ lead | "Short, honest answers..." | Shows honesty instead of claiming it | 6.9 review |
| Close H2 | "See it on your own sites in 30 minutes." | "See it on your own sites." | The call shows a sample day, not their sites; the button already says 30 minutes (6.10) |
| "Send this to your boss or partner" | Section 3 link | "Share this page" in section 3; "Send this page to your partner" at the close | The owner has no boss (6.3) |

Two H2s in this draft are now full sentences where STRATEGY had fragment-like noun phrases ("What goes into a daily site report." is a noun clause, and it passed the translation test, so it stays).

---

## 3. Hero: ten headline and sub pairs (T2)

### 3.1 The fixed parts

Every sub opens with the canonical sentence, verbatim from `entity.ts` (STRATEGY 2.1):

> Klarable Field is a daily site report app for construction, contracting and trading companies.

Every sub closes with the market line, at body size, verbatim: "Made in Cairo for Egypt first, then the Gulf."

The middle of each sub changes so the pair says each thing once (the 2.md review found the hero said "evening" and "daily report" twice in 40 words).

All pairs need the evening PDF to ship at launch `[CONFIRM: B6, evening PDF]`. Fallback for any pair: drop "by evening" or "every evening" and say "one clean PDF per site".

### 3.2 The ten pairs

**H1. Every site's daily report, in your hands by evening.** (9 words; the build placeholder)
> Klarable Field is a daily site report app for construction, contracting and trading companies. Your site engineers fill it in on their phones during the day. You get one clean PDF per site. Made in Cairo for Egypt first, then the Gulf.

**H2. Every construction site's daily report, by evening.** (7 words; names construction in the H1)
> Klarable Field is a daily site report app for construction, contracting and trading companies. Your site engineers fill it in on their phones. You get one clean PDF per site. Made in Cairo for Egypt first, then the Gulf.

**H3. One report per site, every evening.** (6 words; the shortest)
> Klarable Field is a daily site report app for construction, contracting and trading companies. Your site engineers fill in the day on their phones. You get it as one clean PDF. Made in Cairo for Egypt first, then the Gulf.

**H4. Your engineers fill in the day. You read it by evening.** (11 words; splits the jobs in the H1)
> Klarable Field is a daily site report app for construction, contracting and trading companies. Each site sends one clean PDF from the site engineer's phone. Made in Cairo for Egypt first, then the Gulf.

**H5. Know how every site's day went, by evening.** (8 words; the owner's need)
> Klarable Field is a daily site report app for construction, contracting and trading companies. Your site engineers fill in the report on their phones. You get one clean PDF per site. Made in Cairo for Egypt first, then the Gulf.

**H6. The day on every site, in one PDF by evening.** (10 words; names the artefact)
> Klarable Field is a daily site report app for construction, contracting and trading companies. Your site engineers fill it in on their phones during the day. You get one report per site. Made in Cairo for Egypt first, then the Gulf.

**H7. A clean report from every site, every evening.** (8 words; quality first)
> Klarable Field is a daily site report app for construction, contracting and trading companies. Your site engineers fill it in on their phones during the day. Each report arrives as a PDF. Made in Cairo for Egypt first, then the Gulf.

**H8. Each of your sites sends you its day by evening.** (10 words; warmest)
> Klarable Field is a daily site report app for construction, contracting and trading companies. Your site engineers write it on their phones. You get one clean PDF per site. Made in Cairo for Egypt first, then the Gulf.

**H9. Your site engineer writes it. You get it by evening.** (10 words; two short sentences, the trade's roles)
> Klarable Field is a daily site report app for construction, contracting and trading companies. Each site's day arrives as one clean PDF. Made in Cairo for Egypt first, then the Gulf.

**H10. Read every site's day tonight, without a single call.** (9 words; the status-quo contrast) `[Hypothesis: that owners chase sites by phone. Test in interviews before use.]`
> Klarable Field is a daily site report app for construction, contracting and trading companies. Your site engineers fill in the report on their phones. Every evening, you get one clean PDF per site. Made in Cairo for Egypt first, then the Gulf.

### 3.3 How they score

NN/g's two tests for a literal headline, from the strategy: would a rival say it, and would anyone claim the opposite. "Translation" is my read against the causes `sections/3.md` found (fragment, idiom, two-meaning word); only H1 and H3 were actually round-tripped there, and both passed.

| # | Says construction in H1 | Rival could say it | Opposite is real life | Translation risk | Repeats in pair | My rank |
| --- | --- | --- | --- | --- | --- | --- |
| H1 | No (sub and PDF do) | Yes, none leads with it | Yes | Passed the real test ("in your hands" became a natural Arabic idiom) | "daily report" twice, on purpose (search phrase) | 2 |
| H2 | Yes | Yes | Yes | Low; not yet tested | "construction" twice | 3 |
| H3 | No | Yes | Yes | Passed word for word | None | 4 |
| H4 | No | Less likely: it names who does what | Yes | Low: two full sentences | None | 1 |
| H5 | No | Yes | Yes | Medium: "how ... went" is a soft phrase | None | 6 |
| H6 | No | Yes | Yes | Low | None | 5 |
| H7 | No | Yes | Yes | Low; "clean" can read as "hygienic" | None | 7 |
| H8 | No | Less likely | Yes | Medium: "sends you its day" is a figure of speech | None | 8 |
| H9 | No | Less likely | Yes | Low, but "it" has no noun until the sub | None | 9 |
| H10 | No | Yes | Yes | Medium: "without a single call" is close to an idiom | None | 10, until interviews |

**My recommendation.** Five-second test H4 against H1, with H2 as the third arm if owners hesitate on "site" (the live audit found "site" read as "website", t4). H4 is the only headline that carries the whole job split before the sub is read: engineers write, you read, by evening. If T1 picks the character-led hero, H3 is the safest pair, because it leaves the most room for the art.

**Off the list on purpose.** "Before anyone asks." is approved, but it carries no facts and lives in section 5. "Close the day" and its variants are banned. "Daily site reports your engineers actually send." loses "actually" in translation and claims a habit nobody has measured.

### 3.4 The rest of the hero

| Element | Copy |
| --- | --- |
| Button | Book a 30-minute demo |
| Text link under it | See a sample evening report |
| Method note under the PDF (Plex Mono 13 px) | Sample company and invented data. |
| PDF readable lines (inside the fenced mock, from `sample-day.ts`) | Tower B, New Cairo · [weekday and date of the last working day] · 26 on site · Crane stopped 11:00 to 14:00 · Sent by Eng. Hany, 17:42 |

Never hard-code a weekday next to a date. STRATEGY's example "Wednesday 3 Dec" is wrong: 3 Dec 2026 is a Thursday.

Hero word count with H4: about 47 words visible. With H1: about 55.

---

## 4. Header

| Element | Copy | Note |
| --- | --- | --- |
| Wordmark accessible name | Klarable home | |
| Link 1 | How it works | To `#how-it-works` at launch; `/field` once it exists |
| Link 2 | Pricing | To `#pricing`; `/pricing` later |
| Link 3 | Questions | To `#questions`; `/questions` later |
| Link 4 | About | To `/about` |
| Button, desktop | Book a 30-minute demo | |
| Button, tablet and phone | Book a demo | The only place the short form is used |
| Menu button | Menu | Changes to "Close" when open |

Alternative for link 1, for a first-click test: "Daily site reports" (names the category in the bar itself).

**Phone menu answer lines** (grey, under each link; they answer the question before the tap):

| Link | Answer line |
| --- | --- |
| How it works | Your site engineer fills in the day. You get one PDF per site by evening. |
| Pricing | EGP [x] per active site a month. Everyone on the site is included. `[CONFIRM: B3 price; row does not ship without it]` |
| Questions | Installing, Arabic, signal and where your data is kept. `[list only topics whose answers exist]` |
| About | Omar Sadek and Mohammed Shoukry, in Cairo. |

Under a rule: "Sample evening report" · "Free daily site report format" with "No email needed." · "WhatsApp a founder" `[CONFIRM: B4 staffed number; absent, not greyed, until then]` · "contact@klarable.com".

Never in the header: "Contact us", "Get started", "Log in" (until Field has accounts), "Solutions", "Products", "New".

---

## 5. Who it's for `#who-its-for`

**H2:** Made for contractors with more than one site.

**Lead (13 + 9 words):** Klarable Field is made for contractors with two or more active sites. That includes subcontractors and equipment rental firms in Egypt.
`[CONFIRM: O12, the size band. When Mohammed confirms one, add "with [2 to 20] sites".]`

**Trades** (`<ul aria-label="Trades">`; name in Plex Sans, record words in Plex Mono 13 px):

| Trade | Record words |
| --- | --- |
| General contracting | Blockwork, pours |
| MEP | Cable trays, pipework |
| Aluminium and facades | Brackets, units |
| Finishing | Plaster, tiles |
| Steel structures | Erection, bolts |
| Equipment rental | Machine hours `[CONFIRM: B-W1, rental stays in scope]` |

**Not-for line:** Only one site, and you are there every day? You may not need Klarable yet. We are still happy to talk.

**Gulf line:** Working in the Gulf? We are in Egypt today. Email us and we will write when we open there.
Link "Email us": `mailto:contact@klarable.com?subject=Tell%20me%20when%20you%20open%20in%20the%20Gulf`.

Alt text for the six drawings: each is decorative (`alt=""`), because the trade name sits next to it as real text (W3C decision tree).

---

## 6. What goes into a daily site report `#daily-site-report`

**H2:** What goes into a daily site report.

**Lead (definition span, 117 characters):** A daily site report records one site's day: the people, the equipment, the work done, any delays and tomorrow's plan.

**Product line (straight after the lead):** Klarable Field gets it filled in on site and sends you one PDF per site every evening.

**Instruction line above the stage:** Change Tower B's day, then send it.

**Field list** (`<dl>`, plain text, one line each at 343 px):

| Term | Description |
| --- | --- |
| Site, date and weather | The site, the day, and any weather that slowed work. |
| Manpower | Who was on site, by trade. |
| Equipment | What ran, and for how many hours. |
| Work done | Progress on each item, like blockwork on level 7. |
| Photos | Taken on site and placed inside the report. `[+ "with the time" if CONFIRM: photo times]` |
| Delays | What stopped or slowed work, written the same day. |
| Tomorrow's plan | What the site does next. |
| Sent by | The engineer's name and the time they sent it. |

Note for the founders: the field is "Delays" here, not "Issues", for the translation reason in section 1. If the real PDF prints "Issues", the list must match the product. `[CONFIRM: the PDF's field label]`

**Under the list, one of** `[CONFIRM: O9, whichever is true]`:
- "Your logo and project details are on every page."
- "We match your consultant's format during setup."

Then: "A daily site report is also called a site diary, a daily log or a DPR." Link: "What is a daily site report?" (only when the guide is live).

**Stage microcopy** (inside the fenced mock unless noted):

| Place | Copy |
| --- | --- |
| Tabs | Manpower · Equipment · Delays · Photos |
| Phone header | Tower B, New Cairo · [weekday and date] |
| Caption under the phone, first state | Filled in during the day. Change anything. |
| Manpower total | 26 on site |
| Confirm control | Add to report |
| Send button | Send as Eng. Hany |
| Under Send | Sample only. Nothing leaves this page. |
| Phone, after Send | Report sent. 17:42 |
| Line under the stage, after Send | Tonight, the owner gets this PDF. There is one for every site. |
| Live region after Send | Report sent at 17:42. The PDF beside it is what the owner gets. |
| Reset | Start again |
| PDF footer | Sent by Eng. Hany, 17:42 · Page 1 of 3 |
| Method note, once under the stage | Sample company and invented data. |

The "Signed" label appears nowhere unless the product adds a signature and locks on sending `[CONFIRM: 5.2 "Signed"]`.

**CTA row:**
- Button (alone on its row): Book a 30-minute demo
- Microcopy under it: See it with one of your own sites.
- Text links: Download the sample (PDF, 3 pages) · Share this page
- Share fallback toast: Link copied.

---

## 7. How a day becomes a report `#how-it-works`

**H2:** This is how a day on site becomes one report by evening.

Alternative for Omar: "How a day on site becomes one report by evening." (6.4's line; reads as a noun clause and is likely fine in translation, but untested). The STRATEGY line "Your site engineer fills in one report during the day." passed translation and is the safer fallback.

**Lead (11 + 11 words):** With Klarable Field, your site engineer records the day on their phone. The owner, the office and the consultant read the same report.
`[If CONFIRM: outside delivery is false, drop "the consultant".]`

**Steps** (`<ol>`; the sample engineer is named, so "he" is used inside steps only):

1. 07:10. Hany, the site engineer, opens today's report for Tower B on his phone. `[+ "He opens it from a link. There is nothing to install." if CONFIRM: B5 browser]` `[+ "Yesterday's manpower is ready to copy." if CONFIRM: copy-yesterday]`
2. 10:20. He adds the people and the equipment: 26 on site, by trade, and the tower crane.
3. 11:00. Wind stops the crane. He writes it down now, with a photo. At 14:00 he notes that the crane is working again. `[If CONFIRM: in-app photos is false: "with a photo from his phone".]`
4. 17:42. Before he leaves the site, he sends it. His name and the time are on it. `[+ "Your PM can check it first." if CONFIRM: PM review]`
5. By evening, the owner has one PDF per site. The consultant gets the same report. `[Fallback if outside delivery is false: "The owner forwards it to the consultant."]`
6. At month end, the technical office finds any day for the monthly report. `[Fallback if find-any-day is false: "Every report is kept by date and site."]`

**Three doubt lines under the steps:**
- Klarable records the work: who sent it, when, and the photos. It does not track where people are. `[CONFIRM: O6 founder policy. Fallback: keep the first sentence only.]`
- Keep WhatsApp for talking. The reports stay with your company, even when people change jobs. `[CONFIRM: B7 reports belong to the company account. Fallback: "Keep WhatsApp for talking. Keep the record in Klarable."]`
- Working for a main contractor? Send them the same report that evening. `[Fallback: "Forward them the PDF that evening."]`

**Readers diagram labels** (hand-drawn, duplicated in HTML): Site engineer writes it → PM checks it `[or "PM reads it" if no PM review]` → Owner reads it by evening. Branches: Consultant · Main contractor · Technical office, at month end.

**Handwritten note** (one only, beside step 4, `aria-hidden`): sent from site

**Ruler tick names** (accessible names; only the time is drawn): Report opened · People and equipment · Crane stopped · Sent · Read by the owner · Found by the office

**End link** (ink text, optional, Q10): See it on one of your own sites. Book a 30-minute demo.

**Method note:** Sample company and invented data.

---

## 8. Before anyone asks. `#owner`

Ships as its own section only if Remind is real at launch (C9). Otherwise the panel folds into section 7 as a last still, and the approved line moves into that still's caption.

**H2 (Approved, verbatim):** Before anyone asks.

**Lead (20 words, quotable alone):** Klarable Field puts every site's daily report on one screen each evening, and shows which sites have not sent yet.

**Body (two sentences):** Open a site to read its report. If a site has not sent, tap Remind and its site engineer gets a nudge.
`[CONFIRM: Remind and the nudge. "Open a site" only if the owner view links to the report.]`

**Panel microcopy** (fenced mock):

| Place | Copy |
| --- | --- |
| Header | [weekday short and date] · 18:30 · 4 of 5 sites sent |
| Sent row | Tower B, New Cairo / Sent 17:42 · 26 people |
| Late row at rest | Clinic fit-out, Maadi / Not sent yet / Remind |
| Late row after press | Reminded 18:30 |
| Time jump | 22 minutes later |
| Late row after report | Sent 18:52 · 9 people |
| Header after | 5 of 5 sites sent |

Never in the panel: "Missed", "Late", "Overdue", "Failed", "Alert", a person's name on the late row.

**Outside the mock:**
- Hint at rest: Try it: press Remind.
- Status after press: Reminder sent to Clinic fit-out, Maadi.
- Status after report: Clinic fit-out, Maadi sent its report at 18:52. 5 of 5 sites sent.
- Reset: Reset sample
- After the report lands, one text link: See it with your own sites. Book a 30-minute demo.
- Method note: Sample company and invented data.

Held for interviews (Hypothesis): "No calls at night to ask how the day went."

---

## 9. Built one day at a time. `#record`

**H2 (Approved, verbatim):** Built one day at a time.

**Lead (19 words):** Klarable Field keeps every daily report by site and date, so the monthly progress report starts from real days.

If T3 rules the approved line out as a heading, the literal fallback is a full sentence (the STRATEGY fallback "Every daily report, kept by date." failed translation): "Klarable Field keeps every daily report by date."

**Body (true lines only, in this order; probably lines 1 and 4 at launch):**
1. Each report is written on the day, not rebuilt at month end. `[CONFIRM: the send time is recorded and printed; cut "on the day" if reports can be backdated]`
2. Changes after sending are saved as a new version, with who and when. `[CONFIRM: versions]`
3. At month end, your office opens any day on any site in two taps. `[CONFIRM: find-any-day; "two taps" only if counted]`
4. Months later, when someone asks about a day, the report is still there. `[CONFIRM: retention and export, B2. Ask first: it is the line an owner pays for.]`

Link (only when live): Why daily site records matter

**Inside the art** (Plex Mono, 13 px or larger):
- Wall label: Tower B, sample project. One block per working day, one course per month.
- Month marks: computed from the sample range ("Jun" to "Dec").
- Sky block leader: Latest report, [weekday short and date], sent 17:42

Never here: "evidence", "proof", "claims" in the lead, "protects", "court", "FIDIC", a clause number, "compliant", "tamper-proof", a day count, "today" on a sample.

**Alt text for the wall** (`role="img"`): "Drawing of a wall where each block is one daily report for Tower B, a sample project. The newest block is blue."

---

## 10. What it costs, and how it starts `#pricing`

The section does not ship without a number (C15). Every bracket here is a founder decision (B3, P1 to P6).

**H2:** Here is what it costs, and how it starts.

Alternative: "What it costs, and how it starts." (6.7's line; a noun clause like section 6's H2, probably fine, untested).

**Lead (10 + 6 words):** Klarable Field costs EGP [x] per active site per month. Everyone on that site is included.
`[Fallback only if the pricing study is not done: "Klarable Field starts at EGP [x] per site per month. Everyone on that site is included."]`

**Figure:** EGP [x]
**Under it:** per active site, per month

**Drawing labels** (inside the two-site art, mono): Tower B, sample. Reports sent this month. It counts. · Villa 4, sample, paused. No reports this month. It is free.

**The facts** (`<dl>`):
- **Active site:** A site counts in a month only if a report is sent from it. `[CONFIRM: P1]`
- **People:** There are no per-person fees. Engineers, foremen, PMs, owners and consultants all use it. `[CONFIRM: consultants]`
- **Tax:** Prices are in Egyptian pounds, before 14% VAT, with an e-invoice. `[CONFIRM: accountant]`
- **Term:** You pay monthly. There is no contract, no annual payment and no setup fee. `[CONFIRM: each clause]`
- **Paying:** Bank transfer or InstaPay. `[CONFIRM: true methods only]`
- **Price hold:** Your price is fixed for 12 months if you are one of our first companies. `[CONFIRM: P6, O3]`

**H3:** This is how it starts. (`<ol>`, `#how-it-starts`)
1. You talk with a founder for 30 minutes, on a call `[or on WhatsApp, if CONFIRM: B4]`. We reply the same working day.
2. A founder sets up one site with your engineers, on their own phones. Nobody is left alone with a new tool.
3. You use it for 30 days, then you decide. `[CONFIRM: P3, one of: "The first 30 days are free." / the true terms]`

**Risk line:** Start with one site. You can stop at any time and keep every report. `[CONFIRM: export. Fallback: "Start with one site." alone; "no contract" already sits in Term.]`

**CTA (alone on its row):** Book a 30-minute demo

**Two text doors under it:** WhatsApp a founder `[CONFIRM: B4]` · Send us a week of reports instead
**Under the second door (always visible):** No call is needed. We send them back as Klarable PDFs within [3] working days. `[CONFIRM: O23 founders can deliver]`

Never here: "Plans", "Most popular", "Contact sales", "Limited", "Save X%", a struck-through price, "From only", a countdown.

---

## 11. Your records stay yours. `#about`

**H2:** Your records stay yours.

**Lead (15 words):** Your reports belong to your company. Only your people see them, and you can take them all.
`[CONFIRM: T3 access, T6 export]`

**Ledger** (`<dl>`):

| Label | Sentence |
| --- | --- |
| Not on anyone's phone | Every report is saved to your company's account. A lost phone or a new engineer loses nothing. `[CONFIRM: T1]` `[+ "We back it up every day." if CONFIRM: T2]` |
| Only your people | Each company's reports are kept apart. Only people you add can open them. We never sell them. `[CONFIRM: T3, T5]` `[AI line, founders decide: "We do not train AI on them."]` |
| Where they are kept | On [provider] servers in [region]. `[CONFIRM: T4, plus the lawyer's transfer line in the lawyer's words]` |
| Take them all, any time | Download every report as a PDF `[and a spreadsheet]`. There is no fee and no request to make. `[CONFIRM: T6]` |
| If you leave, or we close | If you stop paying, you can still read your reports for [12 months]. If Klarable closes, you get at least [90 days] to download everything. `[CONFIRM: T7, T8]` |

Link under the ledger: How we look after your data (to `/security`, only when live)

**Export card:**
- Title: Tower B, sample site. Full export.
- Rows (mono): [n] daily reports, PDF · [n] site photos · 1 spreadsheet with every report
- Link: Download the sample export (ZIP, [size] MB) `[CONFIRM: T11]`
- Note: Sample company and invented data. These are the same files a customer gets.

**H3:** The people who make Klarable.

**Founders' lead:** Klarable is a software company in Cairo. Omar Sadek and Mohammed Shoukry founded it. `[Optional, once on the page: "Klarable is new, so we set up every company ourselves."]`

**Card 1** (whole card links to `/about#omar-sadek`):
- Omar Sadek
- Builds Klarable.
- `[CONFIRM: O26, Omar writes one experience line. Anonymised until the code transfer is signed. Shape only: "Has built field software used on Egyptian sites since [year]." Only if true.]`

**Card 2** (whole card links to `/about#mohammed-shoukry`):
- Mohammed Shoukry
- Sets up your sites with you.
- `[CONFIRM: O26, Mohammed writes his line, same rules.]`

**How to check us** (body face, grey): [Legal name] · Registered in Egypt · Commercial registration [number] · [Street], Cairo `[CONFIRM: B1]`

**Support line** (moved here from pricing): Something not working? Message a founder on WhatsApp. We answer within [hours] on [days]. `[CONFIRM: B4, O8]`

**Alt text:**
- Founder photos: "Omar Sadek" and "Mohammed Shoukry". The name and role are also real text beside the photo, so the alt stays short.
- No generated faces, no drawn blocks in place of founders. Fallback if photos are not ready: a type card (name, role, line).

---

## 12. Questions contractors ask us. `#questions`

**H2:** Questions contractors ask us.

**Lead (17 words):** What contractors ask before a demo, answered plainly, including what Klarable Field does not do yet.

All eight items open. Each answer is 40 words or fewer. Each first sentence after "Yes.", "No." or "Not yet." names Klarable Field or the report, so it reads well when quoted alone. Pick the true version and delete the other. "We will answer this on the call" is not allowed.

**Do my engineers need to install anything?** `#q-install` `[CONFIRM: B5]`
- If browser: No. Klarable Field opens from a link on the engineer's phone, Android or iPhone. There is nothing to download from an app store. They can add it to the home screen.
- If app: Yes, one free app. Klarable Field is on Google Play and the App Store. We set it up with your engineers on their own phones on day one.

**Can my engineers write in Arabic?** `#q-arabic` `[CONFIRM: B7, including Arabic in the PDF end to end]`
- If yes: Yes. Engineers write the Klarable Field report in Arabic, English or both. The evening PDF shows their words exactly as written.
- If no: Not yet. Klarable Field reports are in English today. Arabic is planned for [month]. Email us and we will tell you when it works. ("Email us": mailto, subject "Tell me when Arabic is ready")

**Does it work without signal?** `#q-signal` `[CONFIRM: 5.2 offline row]`
- If yes: Yes. The engineer can fill in the whole Klarable Field report with no signal. The report is saved on the phone and sends when signal comes back.
- If no: Not yet. Sending a Klarable Field report needs signal today. `[+ "What the engineer types is saved on the phone as they go." if CONFIRM: autosave]` Full offline use is planned for [month].

**What happens when a site engineer leaves?** `#q-leaves` `[CONFIRM: role removal]`
- Every report they sent stays with your company in Klarable Field, not on their phone. You remove their access and add the next engineer to the site. Past reports stay where they were, by date.

**How do I know the report is true?** `#q-true` `[CONFIRM: each clause; drop any that is false]`
- Every Klarable Field report shows who sent it and when. Photos taken in the app keep the time they were taken. A sent report is locked, and any change is saved as a new version, with who and when.

**Can my PM check the report before the client or consultant sees it?** `#q-pm` `[CONFIRM: PM review]`
- If yes: Yes. In Klarable Field, you can set a site so the PM reads and approves each report before it goes to the owner, the client or the consultant.
- If no: move the question to `/questions` and bring the best confirmed "yes" from the bench below into this slot.

**Why pay when there are free templates?** `#q-template`
- A template gives you the format. Klarable Field gets the report filled in on site, with photos, sent to you every evening and kept by date. Our daily site report format is free either way. (Link "daily site report format" to the format page.)

**Is our data stored in Egypt?** `#q-data` `[CONFIRM: B2 and the lawyer's PDPL line]`
- If in Egypt: Yes. Klarable stores your reports with [provider] in Egypt. Each company's records are kept apart, and only people you add can see them.
- If outside: No. Klarable stores your reports with [provider] in [country], [lawyer-confirmed basis in one plain clause]. Each company's records are kept apart. See how we protect your data.

**Bench for `/questions`** (or for a home slot when a home answer turns into "not yet"):
- Why not just use WhatsApp, Excel or a big construction app? Klarable Field does one job: one daily report per site, written by your site engineer and sent to you every evening. Keep WhatsApp for talking. Klarable keeps every day in the same shape, by date. (From 2.md option B, trimmed to 40 words.)
- What about Fridays and Ramadan hours? Klarable Field follows each site's working days, Saturday to Thursday by default. `[CONFIRM: D35]`
- Is there AI in it? `[CONFIRM: D34. Say plainly what is automated. The engineer always checks and sends.]`
- Do you work on government or military projects? `[Omar sets the policy, O30.]`

**Last line:** See all questions (only if `/questions` is live; never link to an empty page)

**CTA (alone on its row):** Book a 30-minute demo
**Under it:** Rather write first? WhatsApp a founder or email contact@klarable.com.
`[Until B4 is staffed: "Rather write first? Email contact@klarable.com. A founder replies the same working day." CONFIRM: reply time]`

---

## 13. Close `#book`

**H2 (largest after the H1):** See it on your own sites.

Alternative for Omar: "Spend 30 minutes with the two people who built it." (a rival cannot say it; loses "your sites"). I advise against STRATEGY's "...in 30 minutes.", because the call shows a sample day, not their sites.

**Signed line** (printed, signed by both founders, T8): "We will walk you through one sample day. Then we will look at how your sites report today."
(Split into two sentences from the chooser's line so neither runs past 15 words.)

**Under the photos:** Omar Sadek, product and engineering · Mohammed Shoukry, customers

**Button:** Book a 30-minute demo

**Text links:** See a sample evening report · Send this page to your partner
(Share fallback menu: Copy link · Email it · WhatsApp it, once B4 is live.)

Not at the close (each lives elsewhere once): the price, the three steps, the risk line, the email address.

**Alt text for the founders' round photos:** `alt=""`, because the names are real text directly below.

---

## 14. The chooser dialog and `/demo`

| Element | Copy |
| --- | --- |
| Title | Talk to Omar or Mohammed. |
| First line | A 30-minute call with a founder. We walk through one sample day. Then we look at how your sites report today. |
| Row 1 | WhatsApp · Message a founder now. `[CONFIRM: B4]` |
| Row 2 | Pick a time · Choose a slot that suits you, in Cairo time. |
| Row 3 | Email · contact@klarable.com · buttons "Write an email" and "Copy" |
| Copy toast | Email copied. |
| Question 1 | What kind of company are you? · General contractor · Subcontractor · Equipment rental · Other |
| Question 2 | How many active sites do you have? · 1 · 2 to 5 · 6 to 20 · More than 20 |
| Question 3 | How did you hear about us? · Search engine · ChatGPT or another AI assistant · LinkedIn · WhatsApp from someone · Omar or Mohammed · Other |
| Language line | We answer in Arabic or English. `[CONFIRM: D44]` |
| Close button name | Close |

**WhatsApp prefilled text** (URL-encoded; source tag reads as a sentence): "Hello, I would like to book a 30-minute demo of Klarable Field. (from the [placement] of the website)"
**Email subject:** Klarable Field demo request
**Email body starter:** Hello, I would like a 30-minute demo. Company: . Active sites: .

**Confirmation message** (after booking; also on `/demo`):
> Thank you. A founder will reply the same working day.
> Here is what happens next. We talk for 30 minutes. If it fits, we set up one site with your team. You use it for 30 days, then you decide.
> Bring your site engineer if you can.

`[CONFIRM: "same working day" is kept 9 times in 10 before it is a public promise.]`

---

## 15. Footer

**Company line (Approved descriptor plus one sentence):** Klarable makes operations software for construction, contracting and trading companies. Klarable Field, for daily site reports, is the first product.

**Link groups:**

| Klarable Field | Free resources | Company | Talk to us |
| --- | --- | --- | --- |
| How it works | Free daily site report format | About | contact@klarable.com |
| Sample evening report | What is a daily site report? | Security | WhatsApp a founder `[B4]` |
| Pricing | How to write a daily site report `[when live]` | Privacy | +20 [number] `[B4]` |
| Questions | | الخصوصية `[lang="ar" dir="rtl", when the Arabic notice exists]` | [Days and hours, Cairo time] `[CONFIRM: B8]` |
| | | Terms | |

**Legal plate** `[CONFIRM: B1; the plate does not ship until all facts exist]`: [Legal name and form] · Commercial registration [number] · Tax card [number] · [Street address], Cairo

**Sample note** (`data-nosnippet`): Mock-ups on this page use a sample company and invented data.

**Bottom line:** © [year, computed] [Legal name] · Page updated [hand-set date] · Credits · LinkedIn

No sign-off line. The wordmark is the sign-off.

---

## 16. Meta, Open Graph and share text

| Item | Copy | Length |
| --- | --- | --- |
| `<title>` | Klarable Field: daily site report app for contractors | 53 characters |
| Meta description | Site engineers send the day's report from their phones. The owner gets one PDF per site every evening. Made in Cairo for contractors in Egypt. | 142 characters |
| `og:title` | Same as the title | |
| `og:description` | Same as the meta description | |
| `og:site_name` | Klarable | |
| `og:type` / `og:locale` | website / en | |
| `og:url` | https://klarable.com/ | |
| `twitter:card` | summary_large_image | |

Both the title and the description carry the three fixed parts the strategy requires: "Klarable Field", "daily site report app" (or "report" plus "site engineers" in the description) and an audience word. Google advises "descriptive and concise text for your <title> elements" with the site name at the start or end, and calls a description "a short, relevant summary of what a particular page is about", with the most important words near the beginning because it truncates by device width. Both drafts follow that.

**Alternative title** (if Omar wants the category first): "Daily site report app for contractors | Klarable Field" (54 characters).

**OG image (1200 x 630) text:**
- Headline as live type: the chosen H1.
- Wordmark: Klarable
- Small label on the PDF: Sample
- Nothing else. The PDF on the wall carries "Tower B, New Cairo", "26 on site" and "Sent 17:42" as the picture.

**OG image alt** (`og:image:alt`): Sample evening daily site report for Tower B, New Cairo, standing on a short brick wall, with the Klarable wordmark.

**Share text** (Web Share API `text` field): Klarable Field: your site engineers fill in the day on their phones, and you get one PDF per site every evening.

---

## 17. Alt text and accessible names, all in one place

Rule: informative images get a short alt that gives their meaning; decorative images and images whose content is already in nearby text get `alt=""`; dense images get their content elsewhere on the page as text (W3C WAI decision tree). Sample mocks are `role="img"` with `aria-label` and `data-nosnippet`; the real facts sit outside the fence as prose.

| Object | Accessible text |
| --- | --- |
| Hero PDF | Sample evening report for Tower B, New Cairo, [weekday and date]: 26 people on site, tower crane stopped by wind from 11:00 to 14:00, sent by Hany, the site engineer, at 17:42. |
| Hero wall photograph | `alt=""` (decorative; credited on `/credits`) |
| Sky block, crew | `aria-hidden="true"` |
| Six trade drawings | `alt=""` (the trade name is real text beside each) |
| Section 6 phone and PDF stage | Sample daily site report for Tower B, New Cairo: 26 on site, tower crane stopped by wind from 11:00 to 14:00, sent at 17:42. |
| Section 7 stage | Sample day at Tower B: the site engineer's phone at [step time], [step name]. |
| Readers diagram | `alt=""`; its labels are duplicated as an HTML list |
| Section 8 owner list | Sample owner view, [weekday and date], 18:30. |
| Remind button | Remind Clinic fit-out, Maadi (visible label "Remind" comes first, WCAG 2.5.3) |
| Wall of days | Drawing of a wall where each block is one daily report for Tower B, a sample project. The newest block is blue. |
| Pricing two-site drawing | Two sample sites. Tower B sent reports this month, so it counts. Villa 4 is paused, so it is free. |
| Export card | Real text; no image |
| Founder photos (section 11) | Omar Sadek · Mohammed Shoukry |
| Founder photos (close) | `alt=""` (names are real text below) |
| Founder signatures | `alt=""` (the typed names follow) |
| Footer wordmark | `aria-hidden="true"` |
| WhatsApp link | WhatsApp a founder (opens WhatsApp) |
| Menu button | Menu / Close |

---

## 18. States, errors and small words

| Moment | Copy |
| --- | --- |
| Share cancelled | Nothing (no toast) |
| Link copied | Link copied. |
| Email copied | Email copied. |
| Calendar fails to load | The calendar did not load. Email contact@klarable.com and we will find a time. |
| WhatsApp on desktop | Scan this code with your phone to open WhatsApp. |
| Hash arrival on a question | Background tint for 1.6 s, no words |
| Reduced motion | No copy change; end states show |
| Sample PDF download button on `/sample` | Download the sample (PDF, 3 pages) |
| "Tell me when" mailto subjects | Tell me when Arabic is ready · Tell me when offline works · Tell me when you open in the Gulf |

Crew sticker lines ("On it.", "Sent it.", "Tea first.", "Rock solid.", "Much obliged.", "Clocking off.") stay on stickers and crew moments only. The Sent moment may show "Sent it." on the crew, outside the PDF, if T5 keeps a crew at Sent.

---

## 19. The skim read

What a visitor gets from the H1, the H2s and the buttons alone (H4 as the H1):

1. Your engineers fill in the day. You read it by evening.
2. Made for contractors with more than one site.
3. What goes into a daily site report.
4. This is how a day on site becomes one report by evening.
5. Before anyone asks.
6. Built one day at a time.
7. Here is what it costs, and how it starts.
8. Your records stay yours.
9. Questions contractors ask us.
10. See it on your own sites.
11. Book a 30-minute demo.

It tells the story in order: what, for whom, what is in it, how, control, the record, cost, trust, doubts, act. Lines 5 and 6 carry feeling, and their lead sentences carry the facts.

---

## 20. Questions for Omar

1. **T2, the headline:** test H4 against H1 (and H2 if "site" confuses)? Or pick now?
2. **T3:** keep "Before anyone asks." and "Built one day at a time." as H2s with plain leads under them? (They fail machine translation alone; the leads carry them.)
3. **Section 7 and 10 H2s:** accept the full-sentence versions ("This is how...", "Here is what it costs...") or keep the shorter noun clauses from the deep dives?
4. **"Delays" instead of "Issues"** as the field name in prose and tabs, if the product can match?
5. **FAQ H2:** "Questions contractors ask us." instead of "Questions owners ask us."?
6. **Close H2:** "See it on your own sites." or "Spend 30 minutes with the two people who built it."?
7. **Market line in the footer:** dropped there on purpose (it stays in the hero). Want it back?

Founder blockers for this copy (each line stays bracketed until answered): B1 legal facts, B2 hosting, B3 price, B4 WhatsApp number, B5 install, B6 evening PDF, B7 Arabic and company-owned reports, O6 tracking policy, O9 format line, O12 size band, O23 week-of-reports service, O26 experience lines, T1 to T11 data facts, P1 to P6 pricing rules.

---

## Sources

Re-fetched on 4 Dec 2026:

- Microsoft Style Guide, "Writing tips" (global content and machine translation): https://learn.microsoft.com/en-us/style-guide/global-communications/writing-tips. Quotes used: "Limit your use of sentence fragments", "Avoid idioms, colloquial expressions, and culture-specific references", "Include articles", "Use one word for a concept, and use it consistently". Strong for what Microsoft advises; Moderate as evidence of reader behaviour.
- Google Search Central, "Influencing title links": https://developers.google.com/search/docs/appearance/title-link. "Write descriptive and concise text for your <title> elements"; site name at the beginning or end. Strong for Google's own rules.
- Google Search Central, "Control your snippets": https://developers.google.com/search/docs/appearance/snippet. A description is "a short, relevant summary of what a particular page is about"; no length limit, truncated by device width. Strong.
- NN/g, Jakob Nielsen, "How Long Do Users Stay on Web Pages?": https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/. "To gain several minutes of user attention, you must clearly communicate your value proposition within 10 seconds." Moderate to Strong (large log study).
- W3C WAI, "An alt Decision Tree": https://www.w3.org/WAI/tutorials/images/decision-tree/. Empty alt for decorative images and for images whose content is in nearby text; a brief meaning for informative images. Strong (standards body).
- Open Graph protocol: https://ogp.me/. Required properties `og:title`, `og:type`, `og:image`, `og:url`. Strong (the spec).

Two NN/g pages cited by the strategy ("Tagline Blues", "State the Price") returned 404 at their old URLs today and a search did not find their new homes. Their points are carried from STRATEGY and the deep dives, not re-checked here.

Internal: `docs/landing/STRATEGY.md`; `docs/landing/sections/0.md` to `5.md`, `6.0.md` to `6.10.md`, `6-header.md`, `6-footer.md`; `docs/landing/synthesis/buyers.md`, `taste.md`; `brand/handoff/copy/approved-copy.md`. The translation test results are `sections/3.md` section 5.2 (Google Translate public endpoint, English to Arabic and back, 63 lines; Moderate as a screen, needs a native Egyptian read).
