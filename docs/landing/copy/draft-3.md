# Klarable home page copy: draft 3 (the founders' voice)

Written 4 Dec 2026. Reader: Omar first, then the agent who builds `/`.

Every line here is a **draft for Omar**, except lines marked **Approved** (verbatim from `brand/handoff/copy/approved-copy.md`). Nothing here invents a customer, testimonial, number, logo or price. Square brackets hold a fact a founder must supply. `CONFIRM` marks a product or founder fact that must be true end to end before the line ships; each one has a fallback. CI already fails a build that ships `CONFIRM`, a bracket or an em dash (STRATEGY 9.5).

Built from: `docs/landing/STRATEGY.md` (revision 2), every deep dive in `docs/landing/sections/` (copy drafts and their harsh reviews), `synthesis/buyers.md`, `synthesis/taste.md`, `brand/handoff/copy/approved-copy.md`, `brand/platform.md` section 10 (voice) and `brand/verbal.md`. Drafts 1 and 2 exist; this one takes a different school on purpose, so Omar can compare voices, not just words.

---

## 0. The point first

1. **This draft sounds like two people, not a company.** The headings stay literal and plain. Under them, the page talks the way Omar or Mohammed would talk to an owner over tea: "we" for the two founders, "you" for the owner, short sentences, trade words, no sales talk.
2. **Each section has two layers.** The H2 and its first sentence are literal and name Klarable Field, so search engines, assistants and a skimmer all get the fact. The second line is the human one, in the founders' voice. That keeps the machine rules (STRATEGY 9.5) and the warmth in one place without either one losing.
3. **Play lives in small places only.** The Sent moment, the sample's honesty ("Sample only. Nothing leaves this page."), one handwritten note and the founders' signatures. Never in a heading, a price, the data block or anything the owner forwards. NN/g found a playful tone made an insurance brand less trusted (section 1).
4. **Ten hero pairs are in section 3.** My test order: **H1 against H3 against H9.** H1 is the strategy's build placeholder. H3 ("Your site engineers send the day. You read it by evening.") is this draft's new idea: it splits the jobs inside the headline and says who does what. H9 names construction, for the "site means website" risk.
5. **Four calls I made against STRATEGY, each flagged where it happens:** pricing H2 puts cost first ("What it costs, and how it starts."), as `sections/6.7.md` argues; close H2 drops "in 30 minutes" (the call cannot show their own sites, `sections/6.10.md`); a short signed founders' note replaces the close lead; FAQ lead stops calling our own answers "honest".
6. **One fact to keep fixed:** the sample date. 3 Dec 2026 is a Thursday, not a Wednesday. This file never prints a weekday next to a date; it writes `[weekday date]`, which `sample-day.ts` fills.

---

## 1. Why this voice, and the evidence for it

The brief asked for the school of warm founder voice for practical builders: Basecamp, Jobber, plain trade talk. Here is what that school does, what the evidence says about it, and where I stop short of copying it.

| What the school does | Example (fetched 4 Dec 2026) | What the evidence says | Strength | What this draft takes |
| --- | --- | --- | --- | --- |
| A founder speaks in first person | Basecamp's home page carries a letter from Jason Fried: "20 years ago we were in the same boat." "We'd be honored to have you as a customer." ([basecamp.com](https://basecamp.com/)) | No controlled study of founder letters on B2B pages found. Stanford's credibility guidelines say show the real people behind a site (cited in STRATEGY 6.8) | Weak for the letter as a device; Moderate for showing real people | A short signed note at the close, true facts only. **No origin story**: we have no "20 years ago", and the Alunaut and Argonaut story is off the page until the code transfer is signed (taste 4.10) |
| Casual, conversational tone in a serious field | Basecamp and Jobber both talk like a colleague | NN/g tested 4 pairs of nearly identical pages on 100 US adults. A casual bank beat a formal one on friendliness (+0.7), trust (+0.3) and desirability (+0.4) on a 5-point scale. A *playful* insurance page was friendlier but **less trusted** (-0.3). Trust was the strongest predictor of desirability, about 52% of its variance against about 8% for friendliness ([NN/g, tone of voice](https://www.nngroup.com/articles/tone-voice-users/)) | Moderate: one study, fictional brands, US sample, small effects | Conversational, yes. Jokes, no. Warmth comes from plain words and real people, not humour |
| Talk to the trade in its own words | Jobber: "Made for the field", "Less busywork, more billables", "You've got this, and we've got your back." ([getjobber.com](https://www.getjobber.com/)) | Buyers synthesis: use "daily site report", "site engineer", "manpower", "consultant"; avoid "platform", "dailies", "punch list" (buyers 1.13, Moderate) | Moderate | Trade words throughout. Jobber's idioms ("got your back", "billables") fail for second-language readers, so none here |
| Clear before clever | Mailchimp's voice guide: "it's always more important to be clear than entertaining." "If you're unsure, keep a straight face." ([Mailchimp](https://styleguide.mailchimp.com/voice-and-tone/)) | NN/g Tagline Blues: a tagline "must explain what the company does and what makes it unique among competitors." Two tests: "Would it work just as well for competitors?" "Would any company ever claim the opposite?" ([NN/g](https://www.nngroup.com/articles/tagline-blues-whats-the-site-about/)) | Moderate (expert guidance from usability work) | Every H1 candidate is scored on both tests (section 3) |
| Short, plain sentences | Basecamp: "Tell me if this sounds about right." | Microsoft's style guide for global readers and machine translation: "Write short, simple sentences." "Include articles." "If necessary for clarity, include verbs in short headings." "Avoid idioms, colloquial expressions, and culture-specific references." "Limit your use of sentence fragments." ([Microsoft Style Guide](https://learn.microsoft.com/en-us/style-guide/global-communications/writing-tips)) | Strong for what Microsoft advises; Moderate as evidence of reader effect | Headings are full sentences with a verb. Articles kept. No idioms. Fragments only in microcopy labels |
| Active voice, who does what | Jobber, Basecamp | Digital.gov plain language guide: "Active voice makes it clear who should do what." ([digital.gov](https://digital.gov/guides/plain-language/writing)) | Moderate (official guidance) | Every step says who acts: "your site engineer", "you", "we" |
| Headlines end with a full stop | Granola: claim headlines end with a full stop ("Effortless notes, enhanced instantly."), labels do not ([granola.ai](https://www.granola.ai/)) | House rule (task brief, Omar) | Omar | All headings end with a full stop. Button labels and links do not |

What I do **not** take from the school: Jobber's counts ("over 400,000 service pros") and Basecamp's "famously straightforward" (we have nothing to count and no fame yet); "all-in-one platform" (banned word); Fried's "Hey there" opener (reads as a salesman to a stranger in a second language); any line that implies a past we cannot show.

**The voice in three rules** (from `brand/platform.md` section 10, kept):

1. **Say what happened.** Facts first. "4 of 5 sites sent." Not "visibility".
2. **Give credit.** The engineer's name is on the report. Copy credits them, never watches them.
3. **Laugh at the chaos, never at people.** On this page that means: no laughing at all near money, data or the owner's data. The chaos joke lives in the crew, not the copy.

**Words we use:** daily site report, site engineer, owner, project manager (PM), consultant, technical office, manpower, equipment, work done, photos, issues, tomorrow's plan, sent, kept by date, record, set up, we, you.

**Words we never use on home:** platform, solution, seamless, effortless, in seconds, real time, live, AI, automatically (unless true), evidence, lawsuit, protects your claims, legally binding, tamper-proof, compliant, secure (as a badge), track, monitor (people), GPS, clarity, dailies, punch list, "replace WhatsApp", "Close the day" and its variants, "Work that shows", Klarna, "trusted by", "join".

**Who "we" is.** "We" always means Omar Sadek and Mohammed Shoukry, the two founders. It is true today. When Klarable hires, "we" still works. "I" appears only inside the signed note, and only if Omar wants one founder to speak.

---

## 2. Header

| Element | Desktop | Phone | Note |
| --- | --- | --- | --- |
| Wordmark | "Klarable" (SVG), accessible name "Klarable home" | Same | Links to `/` |
| Link 1 | How it works | In menu | To `#how-it-works` on home (`/field` once it exists) |
| Link 2 | Pricing | In menu | To `#pricing` |
| Link 3 | Questions | In menu | To `#questions` |
| Link 4 | About | In menu | To `/about` |
| Button | Book a 30-minute demo | Book a demo | Opens the chooser; `/demo` without JavaScript |
| Menu button | none | Menu | Becomes "Close" when open |

**Phone menu** (each link with one grey answer line under it, so the menu itself explains the product):

| Link | Answer line |
| --- | --- |
| How it works | Your site engineer fills in the day. You get one PDF per site by evening. |
| Pricing | EGP [x] per active site a month. Everyone on the site included. `[B3]` |
| Questions | Installing, Arabic, signal, and where your data is kept. |
| About | Omar Sadek and Mohammed Shoukry, in Cairo. |
| See a sample evening report | (none) |
| Free daily site report format | No email needed. |
| WhatsApp a founder `[B4]` · contact@klarable.com | (none) |

Fallbacks: the Pricing answer line does not ship without the number. The WhatsApp link is absent, not greyed out, until a staffed +20 number exists (B4). The Questions line lists only topics whose answers are live.

Never in the header: "Contact us", "Get started", "Log in" (no accounts yet), "Solutions", "Products", any badge or "New".

---

## 3. Hero `#top`

### 3.1 Recommended build (placeholder until Omar picks, T2)

**H1** `{/* COPY: draft, T2 */}`
> Every site's daily report, in your hands by evening.

**Sub** (one paragraph; canonical sentence verbatim, then the jobs, then the market line)
> Klarable Field is a daily site report app for construction, contracting and trading companies. Your site engineers fill in the day on their phones. Every evening, you get one clean PDF per site. Made in Cairo for Egypt first, then the Gulf.

**Button:** Book a 30-minute demo

**Text link under it:** See a sample evening report (to `/sample`, which has the PDF download)

**Method note under the PDF** (Plex Mono 13 px): Sample company and invented data.

About 60 words. Each thing said once. No microcopy line in the hero (it costs the 30 px the PDF's "Sent by" line needs at 360 x 667; it moves to the chooser, `sections/6.1.md`).

`[B6]` If the evening PDF does not ship at launch: sentence 3 becomes "Each report becomes one clean PDF per site." and the H1 drops "by evening".

### 3.2 Ten headline and sub pairs

All ten are literal. Each passes NN/g's opposite test, because "a report a week late, or never" is real life on sites, so "by evening" says something. On the rival test, Raken could say several of these, but none of about 90 vendor pages leads with the evening report (BRIEF 4.2). "Says construction?" matters because "site" alone can read as "website" (t4 audit).

The canonical sentence stays in every sub, word for word, because it is the span assistants lift. The job line changes so the sub never repeats its H1.

**Subs used below**

- **S1:** Klarable Field is a daily site report app for construction, contracting and trading companies. Your site engineers fill in the day on their phones. Every evening, you get one clean PDF per site. Made in Cairo for Egypt first, then the Gulf.
- **S2:** Klarable Field is a daily site report app for construction, contracting and trading companies. Manpower, equipment, work done, photos and issues go in during the day. One clean PDF per site comes out every evening. Made in Cairo for Egypt first, then the Gulf.
- **S3:** Klarable Field is a daily site report app for construction, contracting and trading companies. Each site sends one report from the engineer's phone, with photos and their name on it. Made in Cairo for Egypt first, then the Gulf.
- **S4:** Klarable Field is a daily site report app for construction, contracting and trading companies. We set it up with your team, on your engineers' own phones. Made in Cairo for Egypt first, then the Gulf. `[CONFIRM: founders set up every first site]`

| # | H1 | Sub | Words | Says construction? | Voice note | Risk |
| --- | --- | --- | --- | --- | --- | --- |
| H1 | Every site's daily report, in your hands by evening. | S1 | 9 | No; sub and PDF do | Neutral, owner's view | "In your hands" is a light idiom; test that it translates. STRATEGY candidate A, build placeholder |
| H2 | One report per site, every evening. | S1 | 6 | No | Plainest of all | Drops "daily"; the sub carries it. STRATEGY candidate B |
| **H3** | **Your site engineers send the day. You read it by evening.** | S2 | 11 | No | **The founders' voice: two people, two jobs, said to the owner** | Two sentences in an H1. 11 words, one over the H2 cap (H1 has no cap, max 14 a line). "Send the day" is unusual English; test it with second-language readers. Fallback wording: "Your site engineers send the report. You read it by evening." |
| H4 | Know how every site's day went, by evening. | S3 | 8 | No | Warm, owner's worry | "Went" is soft; a rival could say it |
| H5 | Every evening, one clean report from every site. | S3 | 8 | No | Calm, a promise | Repeats "every"; reads as a rhythm, which some will like |
| H6 | The day on site, written down and sent by evening. | S1 | 10 | Half ("on site") | Trade talk | Says nothing about who reads it; S1 does |
| H7 | Daily site reports, filled in on site, read by evening. | S4 | 10 | Half | Lists the path | Passive; "who" moves to the sub. Weaker for second-language readers (Microsoft: active voice) |
| H8 | One report per site, every evening, from your own engineers. | S4 | 10 | No | Founders' honesty: your people, not ours | "Your own engineers" may read as "we don't send people", which is fine and true |
| H9 | Every construction site's daily report, by evening. | S1 | 7 | **Yes** | Neutral | Settles "site" inside the H1. STRATEGY candidate E. Test against H1 |
| H10 | See every site's day before anyone calls. | S1 | 7 | No | Owner's relief | **Test line only.** "Before anyone calls" assumes owners are chased by phone, which no Egyptian source shows yet (buyers 12). It also echoes the approved "Before anyone asks." two sections down. Use only if interviews back it, and then retire one of the two |

Not offered: "Daily site reports your engineers actually send." ("actually" claims engineers do not send today; no Egyptian evidence), anything with "clarity", "Close the day" variants, "on your phone" (whose phone?).

**Test order:** H1, H3 and H9 in the five-second test with 15 Egyptian owners and PMs (STRATEGY 11.2): "What does this company do? Who is it for? What would you do next?" If owners hesitate on "site", H9 wins. If H3 is read correctly by 4 of 5 second-language readers, it is the strongest line here, because the owner sees both jobs before reading the sub. Then put the top two in a paired message test (STRATEGY 14) with S1.

### 3.3 Hero accessible names

- PDF figure (`role="img"`, `data-nosnippet`): "Sample evening report for Tower B, New Cairo, [weekday date]: 26 people on site, tower crane stopped by wind from 11:00 to 14:00, sent by Eng. Hany at 17:42."
- Wall photo behind the PDF: decorative, `alt=""`; credited on `/credits`.
- Sky block on the wall strip: `aria-hidden="true"`.

---

## 4. Who it's for `#who-its-for`

**H2:** Made for contractors with more than one site.

**Lead (literal):** Klarable Field is for contractors, subcontractors and equipment rental firms in Egypt with work on two or more sites.
`[Site band only when Mohammed confirms it, O12: "...with work on [2 to 20] sites."]` `[Rental only if B-W1 keeps it.]`

**Trades** (`<ul aria-label="Trades">`; name in Plex Sans 600, what its report records in Plex Mono 13 px):

- General contracting: blockwork, pours
- MEP: trays, pipework
- Aluminium and facades: brackets, units
- Finishing: plaster, tiles
- Steel structures: erection, bolts
- Equipment rental: machine hours

**Not-for line (founders' voice):** Only one site, and you are on it every day? You may not need us yet. We are still happy to talk.

**Gulf line:** Working in the Gulf? We are in Egypt today. Email us, and we will write when we open there.
(Link "Email us" to `mailto:contact@klarable.com?subject=Tell%20me%20when%20you%20open%20in%20the%20Gulf`. Becomes "Email or WhatsApp us" once B4 is staffed.)

About 60 words. No CTA. Why "you are" and not "you're": contractions are warm, but full forms are easier for second-language readers and for Chrome Translate. I keep contractions out of body copy on this page; they stay in microcopy only where space is tight. Omar may prefer contractions for warmth; it is a global swap.

---

## 5. What goes into a daily site report `#daily-site-report`

**H2:** What goes into a daily site report.

**Lead (the definition span, 134 characters):** A daily site report records one site's day: the weather, who worked, with what, what got done, what stopped work, and tomorrow's plan.

**Product line (straight after):** Klarable Field gets it filled in on site and sends the owner one PDF per site every evening.

**Founders' line (one, quiet, grey):** We kept the report the shape your site already knows. Nothing new to learn, just nothing lost.
`[CONFIRM: the field order matches common Egyptian practice. Check with the paid site engineer who reads the sample, STRATEGY 5.1.]` Fallback: cut the line.

**Instruction above the stage:** Change Tower B's day, then send it.

**Field list** (`<dl>`, plain text):

| Term | Description |
| --- | --- |
| Site, date and weather | The site, the day, and any weather that hit work. |
| Manpower | Who was on site, by trade. |
| Equipment | What ran, and for how many hours. |
| Work done | Progress on each item, like level 7 blockwork. |
| Photos | Taken on site, inside the report. `[+ "with the time" if CONFIRM photo times]` |
| Issues | What stopped or slowed work, written the same day. |
| Tomorrow's plan | What the site does next. |
| Sent by | The site engineer's name and the time they sent it. |

**Under the list:** `[O9, the true one:]` Your logo and project details on every page. / We match your consultant's format during setup.
Then: Also called a site diary, a daily log or a DPR. Link: What is a daily site report?

**Method note (once, under the stage):** Sample company and invented data.

### 5.1 Stage microcopy

| Place | Text |
| --- | --- |
| Tabs | Manpower · Equipment · Issues · Photos |
| Phone header | Tower B, New Cairo · [weekday date] |
| Caption, first state | Filled in during the day. Change anything. |
| Manpower total | 26 on site |
| Confirm control | Add to report |
| Send button | Send as Eng. Hany |
| Under Send | Sample only. Nothing leaves this page. |
| Sent, on the phone | Report sent. 17:42 |
| Crew bubble at Sent (T5) | Sent it. **Approved crew line** (crew moments only) |
| Line under the stage, after Sent | Tonight, the owner gets this PDF. One per site. |
| Live region after Send | Report sent at 17:42. The PDF beside it is what the owner gets. |
| Reset | Start again |
| PDF footer | Sent by Eng. Hany, 17:42 · Page 1 of 3 |
| Mock `aria-label` | Sample daily site report for Tower B, New Cairo: 26 on site, tower crane stopped by wind from 11:00 to 14:00, sent by Eng. Hany at 17:42. |

Why "Add to report", not "Done": it says where the change goes, which is the claim the demo proves.
Words to avoid here: "Signed" (unless 5.2 allows), "today", "live", "real-time", "AI", "automatically", "trial", "free" next to Send.

### 5.2 CTA row

- Button, alone on its row, centred: **Book a 30-minute demo** (`data-cta="pdf"`)
- Microcopy under it: We will show you this with one of your own sites.
  (Founders' voice for STRATEGY's "See it with one of your own sites." True: the founder can fill the view with the prospect's site name on the call, STRATEGY 7.5.)
- Text links: Download the sample (PDF, 3 pages) · Share this page
- Share fallback toast: Link copied.

---

## 6. How a day becomes a report `#how-it-works`

**H2:** How a day on site becomes one report by evening.
(10 words. Matches the nav label "How it works". STRATEGY's "Your site engineer fills in one report during the day." is the alternative.)

**Lead (literal, 135 characters):** With Klarable Field, your site engineer writes things down as they happen, sends one report before leaving site, and everyone reads it.

**Founders' line:** We built it around the engineer's day, not the office's. They write as they go, and they go home on time.
`[Second sentence is a Hypothesis about effect; keep only if the diary study supports it. Fallback: "We built it around the engineer's day, not the office's."]`

**Steps** (`<ol>`; times from the sample day; the sample engineer is "he" because he is named):

1. 07:10. Eng. Hany opens today's report for Tower B on his own phone. `[+ "from a link, no app store" if B5 is a browser link]` `[+ "Yesterday's manpower is ready to copy." if CONFIRM copy-yesterday]`
2. 10:20. People and equipment go in: 26 on site, by trade, and the tower crane.
3. 11:00. Wind stops the crane. He writes it down now, with a photo. At 14:00 he adds that it is back.
4. 17:42. Before leaving site, he sends it. His name and the time are on it. `[+ "Your PM can check it first." if CONFIRM PM review]`
5. By evening, the owner has one PDF per site. The consultant gets the same report. `[Fallback if outside delivery is not true: "The owner forwards it to the consultant."]`
6. At month end, the technical office finds any day for the monthly report. `[Fallback if find-any-day is not true: "Every report is kept by date and site."]`

**Three doubt lines** (short, under the steps):

- **The engineer's doubt:** Klarable records the work: who sent it, when, and the photos. It does not track where people are. `[CONFIRM O6 as written founder policy. Fallback: keep the first sentence only.]`
- **WhatsApp:** Keep WhatsApp for talking. The reports stay with your company, even when people change jobs. `[True only when reports belong to the company account, B7. Fallback: "Keep WhatsApp for talking. Keep the record in Klarable."]`
- **Subcontractors:** Working for a main contractor? Send them the same report that evening. `[Fallback if outside delivery is not true: "Forward them the PDF that evening."]`

**Handwritten note** (T8 layer, one only, beside step 4, `aria-hidden`): sent from site

**Ruler tick names** (buttons; time drawn, name in `aria-label`): 07:10 Report opened · 10:20 People and equipment · 11:00 Crane stopped · 17:42 Sent · Evening Read by the owner · Month end Found by the office

**Readers diagram labels** (hand-drawn, text repeated in HTML): Site engineer writes it → PM checks it `[CONFIRM; else "PM reads it"]` → Owner reads it by evening. Branches: Consultant · Main contractor · Technical office, at month end.

**End link** (one, quiet, optional for Omar, Q10): See it on one of your own sites: book a 30-minute demo.

**Stage `aria-label`:** Sample day at Tower B: the site engineer's phone at [step time], [step name].

Method note: Sample company and invented data.

Words to avoid: track, monitor, GPS, live location, real time, in seconds, seamless, any minutes figure, "signed" unless 5.2 allows.

---

## 7. Before anyone asks. `#owner`

Ships as its own section only if Remind is real at launch (C9). Otherwise the owner panel folds into section 6 as its last still, with the same lead.

**H2:** Before anyone asks. **(Approved, verbatim; T3)**

**Lead (literal, 113 characters):** Klarable Field puts every site's daily report on one screen each evening, and shows which sites have not sent yet.

**Body (one line):** Open a site to read its report. If one has not sent, tap Remind, and its site engineer gets a nudge.
`[CONFIRM Remind and the nudge. "Open a site" only if the owner view links to the report.]`

**Founders' line (held for interviews, Hypothesis):** You hear about the day from the report, not from a call at 10 at night.
Ship only if interviews show owners chase sites by phone (buyers 12). Otherwise cut.

**Hint (visible, outside the live region):** Try it: press Remind.

**Panel microcopy** (inside the fenced mock):

| Place | Text |
| --- | --- |
| Header | [weekday date] · 18:30 · 4 of 5 sites sent |
| Sent row | Tower B, New Cairo / Sent 17:42 · 26 people |
| Other sent rows | Villa 12, Sheikh Zayed / Sent 16:58 · 14 people · Warehouse 3, Sokhna / Sent 17:15 · 19 people · Office block, Obour / Sent 17:30 · 22 people |
| Late row, at rest | Clinic fit-out, Maadi / Not sent yet / Remind |
| Late row, after press | Reminded 18:30 |
| Time jump | 22 minutes later |
| Late row, after report | Sent 18:52 · 9 people |
| Header, after | 5 of 5 sites sent |

**States:**

| Element | Text |
| --- | --- |
| Remind button accessible name | Remind Clinic fit-out, Maadi |
| Status, state 1 | Reminder sent to Clinic fit-out, Maadi. |
| Status, state 2 | Clinic fit-out, Maadi sent its report at 18:52. 5 of 5 sites sent. |
| Reset | Reset sample |
| After the report lands (text link) | See it with your own sites: book a 30-minute demo |
| List `aria-label` | Sample owner view, [weekday date], 18:30 |

Never here: "Missed", "Late", "Overdue", "Failed", "Alert", red, or an engineer's name on the late row.

Method note: Sample company and invented data.

---

## 8. Built one day at a time. `#record`

**H2:** Built one day at a time. **(Approved, verbatim; T3)**

**Lead (literal, 20 words):** Klarable Field keeps every daily report by site and date, so the monthly progress report starts from real days.

**Body (true lines only, at most 45 words, in this order):**

1. Written on the day, not rebuilt at month end. `[CONFIRM: send time recorded and printed on the PDF; reports cannot be backdated]`
2. `[CONFIRM versions:]` Changes after sending are saved as a new version, with who and when.
3. `[CONFIRM find-any-day:]` At month end, your office opens any day, on any site.
4. `[CONFIRM retention and export, B2; ask first, it is the line an owner pays for:]` Months later, when someone asks about a day, it is still there.

**Link (only when the guide is live):** Why daily site records matter

**Inside the art** (Plex Mono, at least 13 px):

- Wall label: Tower B, sample project. One block per working day, one course per month.
- Month marks on the storey rod: computed from the sample range.
- Sky block leader: Latest report, [weekday date], sent 17:42

**Wall `aria-label`:** Drawing of a wall for Tower B, a sample project: one block for each working day, one course for each month. The newest block, the latest report, is light blue.

Never here: evidence, proof, claims, protects, court, FIDIC, any clause number, compliant, tamper-proof, a day count, "today" on a sample, track.

Collapse rule (STRATEGY 6.6): if no body line is true at launch except "kept by date", the section still ships with the lead alone. If the founders cannot confirm "kept by date", the wall moves to the close as art and this section is cut.

---

## 9. What it costs, and how it starts `#pricing`

**Flag:** STRATEGY's H2 is "How it starts, and what it costs." I follow `sections/6.7.md` and put cost first: visitors arrive here from the header's "Pricing" link, looking for a number. Omar picks.

**H2:** What it costs, and how it starts.

**Lead (literal):** Klarable Field costs EGP [x] per active site per month, with everyone on that site included. `[B3]`
(Fallback only if the pricing study is not done: "Klarable Field starts at EGP [x] per site per month, with everyone on that site included." No version without a number ships.)

**Figure:** EGP [x]
**Under it:** per active site, per month

**Drawing labels** (two sample sites in the wall's own blocks, mono): Tower B · sample / Reports sent this month. Counts. · Villa 4 · sample · paused / No reports this month. Free. `[CONFIRM P1, the active-site rule]`

**Founders' line (one, under the figure):** We price by site because that is how you run your business. Bring the whole site team. Nobody pays per person.
`[CONFIRM: no per-person fees, everyone included]`

**The facts** (`<dl>`):

| Term | Description |
| --- | --- |
| Active site | A site counts in a month only if a report is sent from it. `[CONFIRM P1]` |
| People | Engineers, foremen, PMs, owners and consultants all use it. `[confirm consultants]` |
| Tax | In Egyptian pounds, before 14% VAT, with an e-invoice. `[accountant confirms]` |
| Term | Monthly. No contract, no annual payment, no setup fee. `[confirm each]` |
| Paying | Bank transfer or InstaPay. `[true methods only]` |
| Price hold | Fixed for 12 months for our first companies. `[P6, O3]` |

**H3:** How it starts. (`<ol>`, `#how-it-starts`)

1. We talk for 30 minutes, on a call `[or on WhatsApp, B4]`. A founder replies the same working day. `[CONFIRM B8]`
2. We set up one site with your engineers, on their own phones, so nobody is left alone with a new tool. `[+ "at your office or on site" if true]`
3. You use it for 30 days, then decide. `[P3, one of: "Your first 30 days are free." / "The first month is EGP [x], like every month after."]`

**Risk line:** Leave any time with every report. `[CONFIRM export. Fallback: drop the line; "No contract" is already in Term.]`

**CTA (centred, alone on its row):** Book a 30-minute demo (`data-cta="pricing"`)

**Two text doors under it:** WhatsApp a founder `[B4]` · Send us a week of reports instead

**Under the second door:** No call needed. Send them by email, and we send them back as Klarable PDFs within [3] working days. `[CONFIRM O23]`

Never here: "Contact sales", "Plans", "Most popular", "Limited", "Save X%", a strikethrough price, "From only", a countdown, the crew, Sky, founder handwriting.

---

## 10. Your records stay yours `#about`

**H2:** Your records stay yours.

**Lead (15 words):** Your reports belong to your company. Only your people see them, and you can take them all. `[CONFIRM T3, T6]`

**Ledger** (`<dl>`; label in ink, sentence in grey):

| Label | Sentence |
| --- | --- |
| Not on anyone's phone | Every report is saved to your company's account. A lost phone or a new engineer loses nothing. `[CONFIRM T1]` |
| Only your people | Each company's reports are kept apart. Only people you add can open them. We never sell them. `[CONFIRM T3, T5]` |
| Where they are kept | On [provider] servers in [region]. `[B2, plus the lawyer's transfer line in the lawyer's words]` |
| Take them all, any time | Download every report as PDF `[and a spreadsheet]`. No fee, no request. `[CONFIRM T6]` |
| If you leave, or we close | Stop paying, and you keep read-only access for [12 months]. If Klarable closes, you get at least [90 days] to download everything. `[CONFIRM T7, T8]` |

**Link:** How we look after your data (to `/security`)

**Export card** (the section's picture):

- Title: Tower B, sample site. Full export.
- Rows (mono): [n] daily reports, PDF · [n] site photos · 1 spreadsheet, every report
- Link: Download the sample export (ZIP, [size] MB) `[T11]`
- Method note: Sample company and invented data. Same files a customer gets.

**H3:** Who makes Klarable.

**Lead:** Klarable is a software company in Cairo, founded by Omar Sadek and Mohammed Shoukry.

**Founders' line (the honest "we're new", said once on the page):** Klarable is new, so we set up every company ourselves. You will know both of us by name. `[CONFIRM: founders set up every first site]`

**Card 1** (whole card links to `/about#omar-sadek`)
- Omar Sadek
- Builds Klarable Field.
- `[O26: one true experience line, Omar writes. Anonymised until the code transfer is signed. Shape only: "Has built field software used every day on Egyptian sites since [year]." Only if true.]`

**Card 2** (whole card links to `/about#mohammed-shoukry`)
- Mohammed Shoukry
- Sets up your sites with you.
- `[O26: one true experience line, Mohammed writes, same rules.]`

**How to check us** (body face, grey, one line): [Legal name] · Registered in Egypt · Commercial registration [number] · [Street], Cairo `[B1]`

Fallback if photos are not ready: a clean type card (name, role, line). Never a drawn block, never a generated face.

Never here: secure, bank-grade, military-grade, PDPL compliant, tamper-proof, any badge.

---

## 11. Questions owners ask us `#questions`

**H2:** Questions owners ask us.

**Lead:** What contractors ask us before a demo, answered plainly, including what Klarable Field does not do yet.
(Flag: STRATEGY's lead calls the answers "honest". Calling yourself honest is a claim; saying "not yet" in the answers proves it. Omar may keep STRATEGY's line.)

Eight answers, all open, each an H3 with an `id`. Each answer is 40 words or fewer. Each first sentence after "Yes.", "No." or "Not yet." names Klarable Field or the report, so it makes sense pasted alone. A founder picks the true version and deletes the other before launch. "We'll answer this on the call" is never an answer.

### Do my engineers need to install anything? `#q-install`
- If a browser link: No. Klarable Field opens from a link on the engineer's phone, Android or iPhone. There is nothing to download from an app store. They can add it to the home screen.
- If an app: Yes, one free app. Klarable Field is on Google Play and the App Store. We set it up with your engineers on their own phones on the first day. `[CONFIRM founders set up]`

### Can my engineers write in Arabic? `#q-arabic`
- If yes: Yes. Your engineers can write the Klarable Field report in Arabic, English or both. The evening PDF shows their words exactly as written. `[CONFIRM RTL in the PDF, end to end]`
- If not yet: Not yet. Klarable Field reports are in English today. Arabic is planned for [month]. Email us, and we will tell you the day it works. (Link "Email us" to a mailto with subject "Tell me when Arabic is ready".)

### Does it work without signal? `#q-signal`
- If yes: Yes. The engineer can fill in the whole Klarable Field report with no signal. It is saved on the phone and sends when the signal comes back.
- If not yet: Not yet. Sending a Klarable Field report needs signal today. `[+ "What the engineer types is saved on the phone as they go." if CONFIRM autosave]` Full offline use is planned for [month].

### What happens when a site engineer leaves? `#q-leaves`
Every report they sent stays with your company in Klarable Field, not on their phone. You remove their access and add the next engineer to the site. Past reports stay where they were, by date. `[CONFIRM role removal]`

### How do I know the report is true? `#q-true`
Every Klarable Field report shows who sent it and when. `[CONFIRM: "Photos taken in the app keep the time they were taken."]` `[CONFIRM: "A sent report is locked. Any change is saved as a new version, with who and when."]` Never write "can't be faked".

### Can my PM check the report before the client sees it? `#q-pm`
- If yes: Yes. In Klarable Field, you can set a site so the PM reads and approves each report before it goes to the owner, the client or the consultant.
- If not yet: move this to `/questions` ("Not yet. Today the report goes to the people you choose as soon as the engineer sends it.") and put the best confirmed bench answer here.

### Why pay when there are free templates? `#q-template`
A template gives you the format. Klarable Field gets it filled in on site, with photos, sent to you every evening and kept by date. Our daily site report format is free either way. (Link "daily site report format" to the format page.)

### Is our data stored in Egypt? `#q-data`
- If in Egypt: Yes. Klarable stores your reports with [provider] in Egypt. Each company's records are kept apart, and only people you add can see them.
- If outside: No. Klarable stores your reports with [provider] in [country], [lawyer-confirmed basis in one plain clause]. Each company's records are kept apart. See how we look after your data.

**Last line (only if `/questions` is live):** See all questions

**CTA (centred, alone on its row):** Book a 30-minute demo (`data-cta="faq"`)

**Under it:** Rather write first? WhatsApp a founder or email contact@klarable.com.
Until B4 is staffed: Rather write first? Email contact@klarable.com. A founder replies the same working day. `[CONFIRM B8]`

### 11.1 Bench for `/questions` (pick only true answers)

- **We already use WhatsApp. Why change?** Keep WhatsApp for talking. Klarable Field is for the record: one report per site per day, in the same shape, as a PDF every evening, and easy to find a year later.
- **Will my engineers actually use it?** We set up the first site with your engineers, on their phones. Their name is on every report they send. `[+ "Yesterday's manpower copies in one tap." if CONFIRM]`
- **You are new. Will you be here next year?** Yes, we are new. We are two founders, named on this page. If you ever leave, you keep every report. `[CONFIRM export]`
- **Is this to watch my engineers?** No. Klarable Field records the day's work under the engineer's name. It does not track anyone's location. `[CONFIRM O6]`
- **Does it connect to Odoo, Primavera or our accounting?** Not today. Every Klarable Field report exports as a PDF `[and a spreadsheet]`.
- **We are in the middle of a project.** Start on your next site, or on one current site from tomorrow. There is nothing to move over: the first report is the next working day.
- **Do you work on government or military projects?** `[O30, Omar sets the policy]`
- **Is there AI? What does it do?** `[CONFIRM: plainly what is automated and what is not. The engineer always checks and sends.]`
- **What about Fridays and Ramadan hours?** Klarable Field follows each site's working days, Saturday to Thursday by default. `[CONFIRM]`

---

## 12. Close `#book`

**H2 (largest after the H1):** See it on your own sites.
(Flag: STRATEGY's "See it on your own sites in 30 minutes." promises what a 30-minute call cannot do, which is show their own sites; that happens at setup. "30-minute" lives on the button, `sections/6.10.md`.)

Alternative, in the founders' voice: **Thirty minutes with the two people who make it.** (No big rival can say it. Loses "your sites".)

**Signed note** (replaces the lead; print, ink, 17 to 19 px; both signatures under it, T8):
> We will walk you through one sample day. Then we will look at how your sites report today, and tell you plainly if Klarable fits.

(Builds on the chooser's own sentence, STRATEGY 7.4, so it is a promise we already keep. The last clause, "tell you plainly if Klarable fits", is the founders' voice: it gives the owner permission to say no, which a stranger needs before booking. `[CONFIRM: Omar and Mohammed are happy to say "not a fit" on a call.]` Fallback: end after "report today.")

**Under the signatures:** Omar Sadek, product and engineering · Mohammed Shoukry, customers

**Button:** Book a 30-minute demo (`data-cta="close"`)

**Text links:** See a sample evening report · Send this page to your boss or partner

Not at the close (each lives elsewhere): the price, the three steps, the risk line, the email address (the footer shows it).

**Founder photo alt text:** "Omar Sadek" and "Mohammed Shoukry" (the name is the useful fact; their roles are in the text beside them).
**Signature images:** `alt=""` (the typed names sit right under them).
**Complete wall:** decorative, `aria-hidden`; no caption (section 8 already says it).

---

## 13. Chooser dialog and `/demo`

**Title:** Talk to Omar or Mohammed.

**Line:** 30 minutes with a founder. No slides. `[Omar confirms "No slides"]`
(The close's signed note now says what the call contains, so the chooser says only what it is, `sections/6.10.md` 6.5.)

**Rows:**

| Row | Label | Line under it |
| --- | --- | --- |
| WhatsApp `[B4]` | WhatsApp a founder | We answer in Arabic or English. `[CONFIRM D44]` |
| Calendar | Pick a time | Cairo time. Same day or next day. `[CONFIRM slots]` |
| Email | Write an email | contact@klarable.com · Copy |

**Questions (at most three, all optional):**

- What kind of company are you? General contractor · Subcontractor · Equipment rental · Other
- How many active sites? 1 · 2 to 5 · 6 to 20 · More than 20
- How did you hear about us? Search engine · ChatGPT or another AI assistant · LinkedIn · WhatsApp from someone · Omar or Mohammed · Other

**WhatsApp prefilled text:** Hello, I would like a 30-minute demo of Klarable Field. (from [placement])
**Email prefilled subject:** Klarable Field demo (from [placement])

**After booking (confirmation screen):**
> Thank you. A founder will reply the same working day. `[CONFIRM B8]` If you can, bring your site engineer to the call.

**Copy toast:** Email copied.
**Close button accessible name:** Close

---

## 14. Footer

**Company line (Approved factual descriptor, then one product line):**
> Klarable makes operations software for construction, contracting and trading companies. Klarable Field, for daily site reports, is the first.

**Link groups:**

| Klarable Field | Free resources | Company | Talk to us |
| --- | --- | --- | --- |
| How it works | Free daily site report format | About | contact@klarable.com |
| Sample evening report | What is a daily site report? | Security | WhatsApp a founder `[B4]` |
| Pricing | How to write a daily site report `[when live]` | Privacy | +20 [number] `[B4]` |
| Questions | | الخصوصية `[when the Arabic notice exists; lang="ar" dir="rtl"]` | [Days and hours, Cairo time] `[B8]` |
| | | Terms | |

**Legal plate:** [Legal name and form] · Commercial registration [number] · Tax card [number] · [Street address], Cairo `[B1]`

**Sample note** (`data-nosnippet`): Mock-ups on this page use a sample company and invented data.

**Bottom line:** © [year] [Legal name] · Page updated [date] · Credits · LinkedIn

No sign-off line. The wordmark is the sign-off. No "Made with love in Cairo": the address already says Cairo, and "love" is the kind of line this voice avoids.

---

## 15. Head, social and machine text

| Item | Text | Length |
| --- | --- | --- |
| `<title>` | Klarable Field: daily site report app for contractors | 53 characters |
| Meta description | Site engineers send the day's report from their phones. The owner gets one PDF per site every evening. Made in Cairo for contractors in Egypt. | 142 characters |
| `og:title` | Klarable Field: daily site report app for contractors | Same as title |
| `og:description` | Your site engineers fill in the day on their phones. You get one clean PDF per site every evening. | 98 characters, readable in a WhatsApp preview |
| `og:site_name` | Klarable | |
| OG image text (live type on the image) | The H1 Omar picks, the wordmark, and "Sample" small on the PDF | |
| OG image `og:image:alt` | A sample evening site report for Tower B, standing on a short brick wall, with the Klarable wordmark. | |
| `SoftwareApplication.description` | Klarable Field is a daily site report app for construction, contracting and trading companies. | Canonical sentence, verbatim |
| `Organization.description` | Klarable makes operations software for construction, contracting and trading companies. | Approved descriptor |
| `llms.txt` first line | Klarable Field is a daily site report app for construction, contracting and trading companies. | Verbatim |
| `llms.txt` second line | Made in Cairo for Egypt first, then the Gulf. | Market line |

Why the OG description differs from the meta: the meta is for search, written in the third person so a snippet reads cleanly. The OG text is what an owner sees when a partner forwards the link in WhatsApp, so it talks to him ("your", "you"). Both carry the same facts. `[O7: Omar approves both.]`

---

## 16. Alt text and accessible names, in one list

| Object | Text | Rule |
| --- | --- | --- |
| Hero PDF | Sample evening report for Tower B, New Cairo, [weekday date]: 26 people on site, tower crane stopped by wind from 11:00 to 14:00, sent by Eng. Hany at 17:42. | `role="img"`, `data-nosnippet` |
| Hero wall photo | (empty) | Decorative |
| Sky block, crew | (empty) | `aria-hidden` |
| Trade drawings (section 4) | (empty) | Names are in the list text |
| Report stage (section 5) | Sample daily site report for Tower B, New Cairo: 26 on site, tower crane stopped by wind from 11:00 to 14:00, sent by Eng. Hany at 17:42. | Fenced |
| Day stage (section 6) | Sample day at Tower B: the site engineer's phone at [step time], [step name]. | Updates per step |
| Readers diagram | Who reads the report: the site engineer writes it, the PM checks it, and the owner reads it by evening. The consultant, the main contractor and the technical office also get it. | Text repeated in HTML; adjust "checks" per CONFIRM |
| Owner panel | Sample owner view, [weekday date], 18:30 | Rows speak for themselves |
| Wall of days | Drawing of a wall for Tower B, a sample project: one block for each working day, one course for each month. The newest block, the latest report, is light blue. | |
| Two-site pricing drawing | Two sample sites. Tower B sent reports this month, so it counts. Villa 4 sent none, so it is free. | `[CONFIRM P1]` |
| Export card | Sample full export for Tower B: daily reports as PDF, site photos, and one spreadsheet. | |
| Founder photos | Omar Sadek · Mohammed Shoukry | |
| Signatures | (empty) | Typed names below |
| Handwritten note | (empty) | `aria-hidden`; repeats step 4 |
| OG image | A sample evening site report for Tower B, standing on a short brick wall, with the Klarable wordmark. | |

---

## 17. The page's headings, read alone

A skimmer who reads only the headings should still get the story:

1. Every site's daily report, in your hands by evening. *(H1, placeholder)*
2. Made for contractors with more than one site.
3. What goes into a daily site report.
4. How a day on site becomes one report by evening.
5. Before anyone asks. *(Approved)*
6. Built one day at a time. *(Approved)*
7. What it costs, and how it starts.
8. Your records stay yours.
9. Questions owners ask us.
10. See it on your own sites.

Read alone, 5 and 6 are slogans; their lead sentences carry the facts (taste ruling 2.15). If T3 goes the other way, the literal versions are "See which sites have sent, before anyone asks." and "Every daily report, kept by date."

---

## 18. Where the founders' voice appears, counted

So Omar can judge whether the voice is too much or too little, here is every line that speaks as "we" to "you" beyond plain facts:

| Section | Line |
| --- | --- |
| 4 Who | Only one site, and you are on it every day? You may not need us yet. We are still happy to talk. |
| 5 Report | We kept the report the shape your site already knows. Nothing new to learn, just nothing lost. |
| 5 CTA | We will show you this with one of your own sites. |
| 6 How | We built it around the engineer's day, not the office's. |
| 7 Owner | You hear about the day from the report, not from a call at 10 at night. *(held for interviews)* |
| 9 Price | We price by site because that is how you run your business. Bring the whole site team. Nobody pays per person. |
| 10 Records | Klarable is new, so we set up every company ourselves. You will know both of us by name. |
| 12 Close | We will walk you through one sample day. Then we will look at how your sites report today, and tell you plainly if Klarable fits. |

Eight lines, one per section at most, none in a heading. Cut any of them and the page still works: the literal layer carries every fact.

---

## 19. Every `CONFIRM` and bracket, in one place

| Mark | Lines that depend on it | Owner |
| --- | --- | --- |
| B1 legal facts | Section 10 check line, footer plate | Founders |
| B2 hosting, region, lawyer line | Section 10 ledger, FAQ data | Founders, lawyer |
| B3 price, VAT, term, payment | Menu pricing line, section 9 | Founders |
| B4 staffed WhatsApp | Menu, section 9 door, FAQ CTA, chooser, footer | Founders |
| B5 install route | Step 1, FAQ install | Founders |
| B6 evening PDF at launch | Hero sub, H1 "by evening" | Founders |
| B8 reply time | Section 9 step 1, FAQ CTA fallback, chooser confirmation | Founders |
| O6 no location tracking | Section 6 doubt line, bench | Founders |
| O9 format line | Section 5 under the list | Founders |
| O12 site band | Section 4 lead | Mohammed |
| O23 week check | Section 9 second door | Founders |
| O26 experience lines | Section 10 cards | Omar, Mohammed |
| O30 government policy | Bench | Omar |
| P1, P3, P6 active site, first month, price hold | Section 9 | Founders |
| T1 to T8 data facts | Section 10 ledger | Founders, lawyer |
| Founders set up every first site | S4, section 10 founders' line, FAQ install (app) | Founders |
| Field order matches local practice | Section 5 founders' line | Paid site engineer |
| Remind and nudge | Section 7 | Product |
| Copy yesterday, PM review, outside delivery, find any day, versions, photo times, autosave, offline, Arabic | Sections 5 to 8, FAQ | Product |
| "Tell you plainly if it fits" | Close note | Omar, Mohammed |
| "No slides", "We answer in Arabic or English" | Chooser | Founders |
| "They go home on time" | Section 6 founders' line | Diary study |
| "Call at 10 at night" | Section 7 | Buyer interviews |

---

## 20. How to test this voice before copy freeze

1. **Five-second test** (STRATEGY 11.2) on H1, H3 and H9 with S1, 15 owners and PMs: "What does it do? For whom? What next?"
2. **Voice pair test**, the NN/g method applied to us: two versions of the same page, identical except that one has the eight founders' lines (section 18) and one has none. Rate friendliness, trust and "would you book a call" on 5-point scales. NN/g found trust drives desirability far more than friendliness, so the founders' lines stay only if trust does not drop.
3. **Chrome Translate check** into Arabic for every heading, lead and founders' line. Any line that comes back wrong in meaning is rewritten. H3 ("send the day") and H1 ("in your hands") are the two most at risk.
4. **Read-aloud check** with Mohammed: would he say each founders' line to an owner, word for word? Any line he would not say is cut.

---

## Sources

Fetched 4 Dec 2026:

- NN/g, "The Impact of Tone of Voice on Users' Brand Perception": https://www.nngroup.com/articles/tone-voice-users/ (Moderate: one study, 100 US adults, fictional brands)
- NN/g, "Tagline Blues: What's the Site About?": https://www.nngroup.com/articles/tagline-blues-whats-the-site-about/ (Moderate)
- Microsoft Style Guide, global communications writing tips: https://learn.microsoft.com/en-us/style-guide/global-communications/writing-tips (Strong for Microsoft's own advice)
- Digital.gov, plain language, writing for understanding: https://digital.gov/guides/plain-language/writing (Moderate, official guidance)
- Mailchimp content style guide, voice and tone: https://styleguide.mailchimp.com/voice-and-tone/ (practice guidance, Weak as evidence)
- Basecamp home page (founder letter): https://basecamp.com/ (practice example, Weak as evidence)
- Jobber home page: https://www.getjobber.com/ (practice example, Weak as evidence)
- Granola home page (heading punctuation): https://www.granola.ai/ (practice example, Weak as evidence)

Internal: `docs/landing/STRATEGY.md`; `docs/landing/sections/6-header.md`, `6.1.md` to `6.10.md`, `6-footer.md`; `docs/landing/synthesis/buyers.md`, `taste.md`; `brand/handoff/copy/approved-copy.md`; `brand/platform.md` section 10; `brand/verbal.md`.
