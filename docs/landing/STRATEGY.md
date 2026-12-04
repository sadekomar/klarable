# Klarable home page: the final strategy

Revision 3, 4 Dec 2026: the copy is final in `COPY.md` after two persona rounds; this revision carries the plan changes those rounds forced (section 16.3). Revision 2, written 4 Dec 2026. Revision 1 went through three red teams the same day: one read as a competitor (`judging/strategy-red-team.md`), one as a behavioural scientist (`judging/strategy-redteam-behavioural.md`), one as Omar (`judging/strategy-red-team-omar.md`). This revision fixes every attack it accepts. The changelog at the end (section 16) lists each attack, what changed, and the few that were rejected, with reasons.

Nothing here invents a customer, testimonial, number, logo or price. Anything in [brackets] must be true before it ships. Every `CONFIRM` stays off the live page until Omar clears it. Copy in this file is a draft for Omar unless it is marked **Approved** (verbatim from `brand/handoff/copy/approved-copy.md`).

Evidence scale (the BRIEF's), applied strictly this time: **Strong** (peer-reviewed and on point, large primary research, an official statement of a platform's own rules, or measured on our site), **Moderate** (one good study, expert guidance from usability studies, a vendor dataset, consistent practice), **Weak** (single case, vendor blog, data from a very different buyer), **Omar** (his recorded words; outranks research on taste), **Hypothesis** (ours, untested with an Egyptian buyer). A source we have not read is not cited.

---

## 0. Read this first (one screen)

**What the page is.** One English scroll page that tells an owner of a contracting firm, in ten seconds, that Klarable Field is a daily site report app: his site engineers send the daily report from their phones, and he reads one PDF per site by evening. Then it lets him try it, shows him his evening, says what it costs, and asks for a 30-minute call with a founder (or a WhatsApp message or phone call, or one old report sent for a free check).

**Revision 3 (critic round 1):** the final words are in `COPY.md`. Where this file and `COPY.md` disagree on a line of copy, `COPY.md` wins. The list below uses the final headings.

**The page, top to bottom.**

1. Hero: "Your site engineers send the daily report. You read it by evening.", the defining sub, the button with WhatsApp (or a founder's phone) beside it, the evening PDF on a short wall, then the risk strip.
2. Who it's for: one line, five small hand-drawn trades, the not-for line, and "Egypt only today".
3. What goes into a daily site report: tap a field, the phone fills it, the PDF updates. The first thing you can touch.
4. How a day becomes a report: a short scroll story from 07:10 to the evening PDF, and who reads it.
5. Which sites have sent: the owner's evening, every site on one screen (only if Remind is real).
6. The record: the wall of days, the page's one full-width moment.
7. What it costs, and how it starts: the price in pounds, then three steps.
8. Your reports stay with your company, and who makes Klarable: data facts, export card, founder cards.
9. Questions: twelve open answers, plus one grouped "not yet" list.
10. Close: book, with the founders' faces, the wall complete.

**What I need from Omar first (ten taste calls, each with two phone mocks).** Hero: product or character (T1). Headline pick (T2). Approved lines as headings (T3). Where "Meet the crew." lives (T4). How big the Sent moment is (T5). The wall's stagger (T6). Headline type (T7). The human art layer (T8). Home explainer (T9). The sleeping block (T10). Section 13.1.

**What I need from the founders (one 45-minute decision session).** Price in pounds, how Field installs, the WhatsApp number, hosting region, which `CONFIRM` features can be true in two weeks. Section 13.2.

**What ships first.** Plumbing and one sample day this week; buyer interviews and the photo day start the same week, in parallel; the page is built after Omar's taste answers are written into the brand files. Section 12.

**What changed in revision 2.** A no-call path and a staffed WhatsApp number at launch; a real price at launch; the hero shows only what the product does today; the sample day is never "from the future"; real art (photos, a handmade layer) is a launch blocker; Omar's taste calls are questions, not rulings; approved lines are used verbatim; 24 new buyer doubts; evidence labels corrected.

---

## Contents

0. Read this first
1. The decision in fifteen lines
2. Positioning and the one sentence
3. Message hierarchy
4. Conflicts settled
5. Global systems (sample day, product words, demo contract, type, layout and stages, motion, crew and art)
6. The page, section by section (with a phone wireframe)
7. Doors, CTA and demo flow
8. Objection map
9. SEO and AI plan
10. Extra pages, by priority
11. Measurement plan
12. Launch: the truth sprint, the launch page, build order, quality bar
13. Questions for Omar and the founders
14. What ten times the resources buys
15. Sources
16. Changelog: red-team attacks accepted and rejected

Appendix A: labels used in this file.

---

## 1. The decision in fifteen lines

1. **Every section owns a doubt a buyer has**, in the order he feels it (plan 1's ledger). That is also the rule for adding or cutting anything later. The ledger now has 45 doubts (section 8).
2. **Machine layer: plan 3, whole**, with fixes. One entity record diffed in CI, a self-contained lead sentence under every H2, a "Who it's for" section with "not for", stable anchors, `/pricing`, `/questions`.
3. **Truth first: one sample day** (`lib/sample-day.ts`) feeds every mock, the PDF, the OG image and the HTML. It always shows **the last completed working day**, never "today", so no visitor sees a report sent in the future (section 5.1). Gate zero.
4. **The hero shows only what the product does today.** No auto-formatting, week ribbon or seal in any mock until the founders confirm the real PDF prints it (section 5.2).
5. **Still first.** Every demo's server-rendered still makes the claim alone; its step list is the control and the crawlable text (Aisch: about 85% of NYT readers did not click, Weak for B2B; Google does not interact, Strong).
6. **Four showpieces, each with a quality bar:** Try it with the PDF (3), the day becoming a report (4), the owner's evening (5), the wall of days (6). Each is prototyped in Paper, given a motion pass and scored against a named benchmark before it ships (section 12.4).
7. **Real art is a launch blocker,** not a later extra: founder photos, a photographed still life of how sites keep records today, a real wall texture behind the hero PDF, and one handmade layer (founder handwriting or a commissioned Egyptian illustrator, Omar picks in T8). Grey containers are for data panels only.
8. **Four doors, one primary.** Book a 30-minute demo (primary); WhatsApp a founder (staffed +20 number, strongly wanted at launch; a founder's phone until then; critic round 2: Omar's brief is "email now, WhatsApp later", so if neither is staffed the page launches with email and the button stands alone, `COPY.md` 1.4); send us one old report with names removed and get it back as a Klarable PDF (no call); download the free template. The page says plainly why setup starts with a person (section 7).
9. **A price in Egyptian pounds at launch**, or a "from" figure, set after a short pricing study. A pricing heading with no number does not ship (section 6.7).
10. **Approved lines verbatim.** "Before anyone asks." and "Built one day at a time." are used word for word: the first as its own sentence at the end of the section 7 H2, the second handwritten on the wall art and in the footer (`COPY.md` 7, 8; T3 asks Omar to confirm). The hero H1 is final in `COPY.md` 1.4, with a tested runner-up; the five-second test decides (critic round 3: this line still said "placeholder").
11. **The hero says one thing once:** headline, one sub that defines and splits the jobs, button and second action, status line. About 60 words on a phone (revision 3, measured in `COPY.md` 1.4; revision 2 said 35, which the final copy does not meet). The risk strip sits just below.
12. **The hero moves once:** only the last Sky block lands (420 ms, settled by 600 ms). The dwell-to-play sequence is cut; the send sequence plays in section 3 when the visitor sends.
13. **The engineer gets an answer, not a slogan:** how Field installs, what it costs his phone, that the record stays with the company when people change, and that it records work, not people [`CONFIRM`].
14. **"New" is answered, not sold.** Named founders, their relevant experience, a registered company, export at any time and a read-only period if Klarable ever stops. The founding offer is two risk removers (founders set up your first site; price fixed for 12 months), not "a say in what we build".
15. **Interviews before copy freeze.** 25 to 30 scripted buyer interviews, a pricing study and paired message tests run in weeks 1 to 3, alongside the build, and gate the hypothesis lines (section 14).

---

## 2. Positioning and the one sentence

### 2.1 The canonical sentence (used verbatim on every surface)

> **Klarable Field is a daily site report app for construction and contracting companies.**

Revision 3: "trading" is dropped from the product sentence (persona reads: Field does not serve trading or rental firms yet; the company line keeps "trading"). Used as the hero sub's first sentence, in `SoftwareApplication.description`, the first line of `llms.txt`, the LinkedIn tagline and Crunchbase.

**The market line** is a separate, fixed sentence: "Made in Cairo. Available to contractors in Egypt. Not sold in Saudi Arabia or the UAE yet." Revision 3 drops "then the Gulf": a future market is a promise the page cannot keep yet, and it contradicted the "Egypt only today" line. It is the only string that changes when the Gulf opens, and it changes everywhere at once from `entity.ts`.

Why one sentence: assistants and snippets lift spans of about one sentence; Microsoft asks for sentences "that make sense even when pulled out of context" (Microsoft Advertising blog, Oct 2025: Moderate, the platform's own advice in a blog post). Consistent title, H1 and description help both people and machines (same source, Moderate).

### 2.2 What it does, split by job (the hero line)

> **Your site engineers send the daily report. You read it by evening.** (H1, final after round 2 of the persona reads: 45 of 150 Borda points, first with 6 of 10. Runner-up for the test: "Every construction site's daily report, by evening.")
>
> Klarable Field is a daily site report app for construction and contracting companies. Your site engineers fill it in on their phones: manpower, equipment, work done, delays and photos. You get one PDF per site, with the engineer's name and send time on it.

[True only when the evening PDF ships at launch: B6.] Revision 3: "fill in the day", "clean" and "trading" are gone from this line and from every machine surface. The full hero is `COPY.md` 1.4.

### 2.3 Positioning statement (internal, not page copy)

For owners of contracting and specialist subcontracting firms in Egypt that run more than one site, who learn each site's day from scattered WhatsApp messages and calls, Klarable Field is the daily site report app that puts one report per site, written and sent by the site engineer, in the owner's hands every evening, and keeps every day on record for the monthly report.

**What a rival cannot copy in a week** (this is the position; the words alone are not):

1. **Made for how Egyptian sites run:** Saturday to Thursday by default, the consultant's format, EGP pricing per site, Egyptian payment methods, Egyptian trades and units in the field lists. [Each item ships only when true.]
2. **Set up by the founders, on your engineers' own phones,** in person or on a call. Rivals sell seats; we start one site with you.
3. **The report is the product, made to look professional.** The strongest praise in about 5,400 field-app reviews is the report that makes the sender "look professional" (internal review study, Moderate).
4. **[Arabic in, English out]** if the founders build it (B7, section 14): the engineer writes in Arabic or mixed, the owner and consultant get English. Nobody in the regional set sells this (k4, Moderate). Strongest line in the region if true.

**Honest about the white space.** Raken already emails daily reports automatically ("automated email notifications", rakenapp.com, fetched by the competitor red team). So "the evening PDF" is a gap in how rivals talk, not a gap in what they can build. It stays our lead message because nobody leads with it (about 90 vendor pages, BRIEF 4.2, Moderate) and "daily site report" ties as the largest search phrase with no vendor in a title or H1 (Moderate). The moat is points 1 to 4.

### 2.4 What we never position against

Not WhatsApp ("Keep WhatsApp for talking. Keep the record in Klarable."). Not "clarity" (PlanRadar owns it in English and Arabic; the word never appears in our copy, alt text, OG text or captions). Not "construction management software" (Procore's category). Not fear or lawsuits. Not "no app" unless it is true (Opteam owns it, k4).

### 2.5 Company and product

The company is the wordmark and the look; the words sell Klarable Field. "Klarable makes operations software for construction, contracting and trading companies." (approved factual descriptor) lives in the footer, `/about` and `Organization.description`. No next-product names on the site.

### 2.6 The Klarna problem

Assistants and search engines may confuse "Klarable" with Klarna. We do not name Klarna anywhere on the site (it would tie the two in every index). Instead: the same name, sentence and founders on every surface; `/about` gives a pronunciation line ("Klarable, said KLAR-uh-bul") [Omar confirms]; brand queries are watched in Search Console and Bing; Omar decides whether to register common misspellings (O25). Target: no "did you mean Klarna" on Google or Bing by day 60.

---

## 3. Message hierarchy

| Level | Message | Where it lands | Time to land |
| --- | --- | --- | --- |
| 1. What | A daily site report app: engineers fill it in, the owner gets one PDF per site every evening | Hero headline, hero line, PDF | 10 seconds |
| 2. For me? | Contractors and subcontractors with more than one site, in Egypt (Egypt only today) | Section 2 | First scroll |
| 3. What I get | Every field a site report needs, in one PDF. Try it yourself | Section 3 | Screen 3 |
| 4. How | The engineer fills it in during the day; owner, PM, consultant and office read the same report; the record stays with the company | Section 4 | Middle |
| 5. Control | See which sites have sent, before anyone calls | Section 5 | Middle |
| 6. Money | Every day kept by date, ready for the monthly progress report (no claim words on the page; FAQ 12 answers disputes without overclaiming) | Section 6 | Late middle |
| 7. Risk and cost | One site first, a price in pounds, leave with every report | Section 7 | Late |
| 8. Trust | Your records stay yours; two named founders who have built this before set you up | Section 8 | Late |
| 9. Act | Book 30 minutes, or WhatsApp a founder, or send us one old report | Every CTA, close | Any time |

Tone: the trade's plain English at about grade 6, sentences of 15 words or fewer, digits for numbers, British spelling, no idioms in headings, every heading survives Chrome Translate into Arabic, and every line is read by owners who read English as a second language (section 11). Evidence for short, plain copy: NN/g's 1997 study found concise, scannable and objective writing together raised usability 124%, concise alone 58% (one lab study, US readers, a tourism site: Moderate). The direction is safe; the number is not a forecast.

Gender: copy says "your site engineer", "they" and plurals. The sample includes a woman (section 5.1).

---

## 4. Conflicts settled

Rulings on taste are now questions for Omar (section 13.1). This table keeps only rulings that rest on facts, rules or evidence.

| # | Conflict | Ruling | Evidence |
| --- | --- | --- | --- |
| C1 | Head count 46, 26 or 17 across the live files | **26**, the only record broken down by trade. CI compares by field | Stanford: "Avoid errors of all types" (2002 guidelines, Moderate) |
| C2 | Fit strip in the hero vs a full section | **A short band after the hero** (one line, one "not for" line, six trade drawings); full fit detail on `/questions` and `llms.txt` | Buyers s5.1 (Moderate); Omar red team: no text wall after the hero |
| C3 | Long literal H2s vs slogan H2s | **Literal H2s of ten words or fewer, except the two approved lines, which stand verbatim** with a literal lead sentence under them (T3) | NN/g: people read at most about 28% of words (2008 log data, Moderate); approved-copy rule (Omar) |
| C4 | Hero motion | **One landing block, settled by 600 ms. No dwell-to-play** (most phone visitors scroll within 4 s, so it was mostly unseen) | Omar (BRIEF rule 29); web.dev on LCP (Strong) |
| C5 | Rough-to-clean text | **Not in the hero. In section 3 only if auto-formatting is a real feature** (B7) | Product truth rule |
| C6 | Drag the day on home | **On `/field` only.** Home keeps a short scroll explainer in section 4 (T9 asks Omar) | Taste synthesis 2.9; four judges on effort |
| C7 | Crew in the hero and "Meet the crew" band | **Taste call T1 and T4.** Build both hero variants; the five-second test with owners breaks a tie | Omar 2 Dec (`brand/taste.md`: "the character leads the website"); the "kids' app" read is one internal AI audit (Hypothesis) |
| C8 | Missed-day hole on the wall | **No hole.** "Not sent yet" only in the owner panel, for the shown day | Two judges: a hole reads as a score on the engineer |
| C9 | Owner view: own section or folded | **Own section if Remind is real at launch; else a panel at the end of section 4** | Without Remind it is a list (competitor red team) |
| C10 | Home FAQ collapsed or open | **Open, twelve answers (revision 3), with one grouped "not yet" list.** Google's "immediately visible" rule covers "read more" deep links only (Strong for that feature); the main reasons are NN/g (content most need stays open, Moderate) and Microsoft ("Don't hide important answers in tabs or expandable menus", Moderate) | Re-read |
| C11 | Does `data-nosnippet` cover AI grounding? | **Probably; fence anyway, it is cheap.** Google's generative AI controls page lists `data-nosnippet` to "exclude a specific passage on a page from being used for grounding", but its robots section names `nosnippet` and `max-snippet` for AI Overviews and AI Mode. Ambiguous, not settled | Moderate |
| C12 | Shareable demo states | **Hash only** (`#try-sign`). No script rewrites the hash | Google snippet doc (Strong) |
| C13 | Naming next products in the footer | **No names** | Approved-copy rule |
| C14 | The one full-width break | **The wall of days (section 6)**, art-directed with texture, not a flat diagram. If section 6 has no true claim at launch, the wall moves to the close as art and section 6 is cut | Omar (BRIEF rule 32); competitor red team on art outliving claims |
| C15 | Pricing heading | **"What it costs, and how it starts."** (revision 3: the number first, per `sections/6.7.md`). Ships only with a number | NN/g State the Price (Moderate) |
| C16 | Timeline headings | **Time lives in the product** (status-bar clock in section 4) | Omar's no-eyebrow rule |
| C17 | WhatsApp at launch | **Strongly wanted, not a blocker (critic round 2).** Omar's brief says email now, WhatsApp later. A company +20 number, staffed by a named founder, with hours, ships when ready; a founder's phone is the stopgap. Never published unstaffed. Email-only launch is allowed (`COPY.md` 1.4) | BRIEF R19; 7 of 19 regional vendors sell on WhatsApp (Moderate) |
| C18 | `llms.txt` | **One-hour extra.** Google ignores it; others may read it | Google AI optimization guide (Strong) |
| C19 | Lead-sentence rule | **For people, snippets and Bing; not a Google lever** | Google: "There's no requirement to break your content into tiny pieces" (Strong) |
| C20 | Time-aware hero, Friday caption | **Off** (BRIEF R14). The sample's "last working day" rule is not time-aware copy; it only keeps the sample honest | BRIEF R14 |
| C21 | Gartner rep-free data vs a founder call | **The call stays primary; the no-call doors exist because some buyers will not call strangers, not because of Gartner.** Gartner's 67% is not re-verified (403) and comes from large Western firms | Weak for this buyer |
| C22 | "No location tracking" vs owners who want control | **Answer the owner's real need, proof of the work, without tracking people** (timed in-app photos, sender name and time, versions) [`CONFIRM`]. Test both framings in interviews before the FAQ line ships | Behavioural red team; u5 O7 (owners search "monitor", "track") |

---

## 5. Global systems

### 5.1 The canonical sample day (gate zero)

`apps/website/src/lib/sample-day.ts`. Every mock, `/sample`, `/sample.pdf`, the OG image and the HTML captions read from it.

| Field | Value (all invented; one page-level note says so, see rule 10 in 5.3) |
| --- | --- |
| Company | "Sample company" |
| Site | Tower B, New Cairo |
| Date | **The last completed Egyptian working day** (Saturday to Thursday), computed in Africa/Cairo at build, page revalidated daily at 00:05 Cairo. Shown as weekday and date ("Wednesday 3 Dec"). Never "today". On Saturday morning it shows Thursday |
| Site engineer | Eng. Hany (writes and sends) |
| Project manager | Eng. Nour (reviews) [if PM review ships; else named only] |
| Technical office | Eng. Mariam (finds the day at month end) |
| Weather | "Clear; strong wind from 11:00." No temperature (a fixed temperature is false half the year) |
| Manpower | 26: steel fixers 8, carpenters 6, masons 7, labourers 5 |
| Equipment | Tower crane, concrete pump |
| Work done | Blockwork level 7; slab formwork level 8; rebar fixing level 8 |
| Delays | Wind stopped the tower crane, 11:00 to 14:00. 13:30: the MEP subcontractor's pressure test on the level 3 riser fails (revision 3, `COPY.md` 6 step 4) |
| Photos | 11 [times shown only if the product records them] |
| Tomorrow | Pour slab level 8 at 07:00, pump booked |
| Sent | 17:42 by Eng. Hany |
| Report ID | `TB-0142`, only if report numbering ships; otherwise no ID anywhere |
| Owner view | Same day. Villa 12, Sheikh Zayed (16:58, 14 people); Warehouse 3, Sokhna (17:15, 19); Office block, Obour (17:30, 22); Clinic fit-out, Maadi (not sent). "4 of 5 sites sent". Because the day is complete, every time shown is in the past |
| Wall | One block per working day of Tower B up to the shown day; the last block is Sky |

**Rules.** Egyptian private sites only on home; no state, army or real developer sites. A paid, practising Egyptian site engineer reads the day before build. **[check]** `scripts/check-sample.mjs` fails if any mock prints a count, time, ID or site name not in the record, if any shown time is later than "now" in Cairo for the shown date, or if the date is a Friday. The boundary is tested at 23:59 and 00:01 Cairo, and from a Gulf time zone.

### 5.2 Product words and features the mocks may show

A mock may show only what the real product does on launch day. This table is the source of truth; the build reads it.

| Word or feature | Meaning on the page | Status | If not true at launch |
| --- | --- | --- | --- |
| **"Sent by"** | The engineer's name and the time they sent the report | True when Field records sender and time | Must be true to ship |
| **"Signed"** | Used only if the engineer adds a signature (drawn or typed) and the report locks on sending. Never next to "payment" or "claim". Never implies legal effect | `CONFIRM` (B7) | Say "sent by Eng. Hany, 17:42" |
| Locked after sending, edits saved as versions | "Changes after sending are saved as a new version, with who and when." | `CONFIRM` | Line removed |
| Auto-formatting (rough to clean) | The engineer's shorthand tidied into clean lines | `CONFIRM` | Mocks show typed fields only |
| Week ribbon in the PDF header | Product change (O13) | `CONFIRM` | Not in any mock |
| Report seal on the PDF | Product change (O14) | `CONFIRM` | Not in any mock |
| Photo times | "Taken in the app, with the time" | `CONFIRM` | "Photos inside the report" |
| PM review before sending | "Your PM can check it before it goes out." | `CONFIRM` | Not shown |
| Remind | One tap reminds a late site | `CONFIRM` | Section 5 folds into section 4 |
| Find any day | Tap a day, see its report | `CONFIRM` | Not shown |
| Offline drafts | "Fill it in without signal; it sends when you're back online." | `CONFIRM` | FAQ says "Field needs signal to send today. [Offline is planned for (month).]" |
| Arabic input | Engineer writes in Arabic | `CONFIRM` | FAQ answers plainly |
| Outside delivery | Consultant gets it without an account | `CONFIRM` | Not shown |
| Export | Every report, any time, as PDF [and spreadsheet] | `CONFIRM` (must be true for the risk line) | Risk line changes |

The hero and section 3 mocks are rendered from this table: a feature off here is off in the mock.

### 5.3 The demo contract

1. **Claim, then proof.** H2 states the claim; one line says what to do; then the stage.
2. **Still first, and the still teaches.** Test: five seconds, still only, 4 of 5 strangers name the claim.
3. **One object per stage.** Stages vary in tone (section 5.5); grey containers hold data panels only.
4. **Real order, real numbers**, from `sample-day.ts`; only features true in 5.2.
5. **Named, discrete states of two to four words.** Nothing scrubs a film. (Tversky, Morrison and Bétrancourt 2002, a review in a learning context: animation rarely beats an equivalent still; interactivity "may" help. Moderate. We read it as: the still must carry the claim.)
6. **The step list is the text; the control looks like a control.** A visible `<ol>` or `<dl>` in server HTML carries the words for crawlers and screen readers. Each item also shows a visible tap affordance (a button chip with an icon and "Try"), because text that looks like a list does not look tappable (NN/g, "Beyond Blue Links", 2015, Moderate). **[check]** each caption exists in server HTML; the first-click test measures discovery (section 11).
7. **No drag required** (WCAG 2.2 SC 2.5.7). **[check]** tap-only run.
8. **Touch never traps scroll.** `touch-action: pan-y`, 6 px slop.
9. **One moving thing per screen.** Reduced motion shows the end state.
10. **One method note per screen at most.** A Plex Mono caption "Sample company and invented data." under the first mock in each section, and one page-level note in the footer. Not under every object.
11. **Fenced data.** Mocks are `role="img"` with a one-sentence `aria-label` and `data-nosnippet`, set in server HTML. Field names and real facts sit outside the fence in prose (C11).
12. **Honest fallback** for each `CONFIRM`; the fallback still passes rule 2.
13. **Budget.** At most 30 KB compressed JS and about 100 DOM nodes per island; loaded one viewport early; CLS 0; INP under 200 ms on a 4x-throttled mid-range Android.
14. **Shareable states use the hash only.**

### 5.4 Type (starting values; Omar picks the headline face in T7)

| Role | Font, weight | Desktop / phone | Line height | Tracking | Notes |
| --- | --- | --- | --- | --- | --- |
| H1 and close H2 | T7 option: Plex Sans 600, Plex Serif 500, or a slab display cut | 64 / 40 px | 1.05 | -0.02em | LCP element; max 14 words a line |
| Hero line | Plex Sans 400 | 20 / 17 px | 1.45 | 0 | Ink, max 60ch |
| H2 | Plex Sans 600 | 40 / 28 px | 1.15 | -0.015em | Ten words or fewer |
| Lead sentence | Plex Sans 400 | 19 / 17 px | 1.5 | 0 | First line under every H2 |
| Body | Plex Sans 400 | 17 / 16 px | 1.55 | 0 | 60 to 70ch |
| H3, step label | Plex Sans 600 | 17 / 16 px | 1.4 | 0 | Sentence case |
| Data and captions | Plex Mono 400 | 13 / **13** px | 1.4 | 0 | 13 px floor on phones; tested on a real mid-range Android |

Seven roles. No em dashes, sentence case, no eyebrows or badges. Handwriting (T8) appears in at most three places: the sender's name on the sample PDF, the founders' names at the close, and one note in section 4. **[check]** em dash grep, title-case check, contrast check, 13 px floor.

### 5.5 Layout system and the sequence of stages

The live-site audit's complaint was "same grey card on white, alternating sides, no climax" (t4). Revision 1 repeated it. Now each section has its own stage, planned as a sequence.

**Grid and spacing.** 12 columns, max content width 1200 px, measure 680 px for text; phone gutter 16 px; section padding 128 / 80 px (desktop / phone); spacing scale 4, 8, 12, 16, 24, 32, 48, 80, 128; radius 2 px for paper and PDF, 12 px for UI panels and buttons; image ratios 3:2 for photos, 1:1.414 for the PDF. Ground is cream #F8F2E8 per `brand/FINAL.md` [Omar confirms: the taste synthesis also discusses white; one ground site-wide].

| # | Section | Stage | Tone |
| --- | --- | --- | --- |
| 1 | Hero | The PDF standing on a short wall strip, in front of a real photograph of a Cairo blockwork or formwork wall, toned to the palette | Photo, warm |
| 2 | Who it's for | Six small hand-drawn trades on the ground, one line | Drawing, light |
| 3 | Daily site report | A drawing sheet with real line work behind the phone and the PDF | Paper, technical |
| 4 | Day to report | The phone on the ground; status-bar clock; a hand-drawn line diagram of who reads it | Open, airy |
| 5 | Owner | One grey panel (the only grey container on the page) | Data |
| 6 | Wall of days | Full width, edge to edge, textured blocks, a real string line with a slight sag | The climax |
| 7 | Starts and costs | Ink ground, cream text: the one dark section | Dark, calm |
| 8 | Records and founders | Real photos of the founders on a site or in an office; the still life of today's records | Photo, human |
| 9 | Questions | Plain text on the ground | Quiet |
| 10 | Close | The wall complete, founders' faces, the button alone on its row | Rest |

### 5.6 Motion budget

Native scroll always; no smooth-scroll library, parallax, horizontal strip or pin in v1. UI 100 to 250 ms; `duration-lay` 420 ms; hero settled by 600 ms. Press 0.97 on everything clickable; hover is a tint on fine pointers only. **Image reveal is used once**, for the close photograph, not site-wide (Omar M27, M37: no entrance animation as a habit). Scroll-linked effects use CSS `animation-timeline` inside `@supports` and `prefers-reduced-motion: no-preference`. The wall stagger is the one exception to "no staggered entrances" if Omar agrees (T6). Crew idle stops within 5 s (WCAG 2.2.2).

### 5.7 Art and crew budget

**Art at launch (blockers, section 12):** founder photos (O19); a photographed still life on cream of how sites keep records today (carbon-copy site diary, a phone full of photos, a printout, a notebook; one afternoon, no site permission needed); a real wall texture shot in Cairo for the hero; the handmade layer Omar picks in T8; the textured wall of days. **Later:** the Cairo one-day site series (O18), a 60-second film.

| Section | Art | Crew |
| --- | --- | --- |
| 1 Hero | PDF on wall strip, real wall photo behind | T1: one block on the strip (A) or the block large beside the product (B) |
| 2 Who | Six trade drawings (handmade layer) | None |
| 3 Report | Drawing sheet; the PDF; the phone | The one Sent celebration (T5), outside the PDF |
| 4 Day | Phone; hand-drawn readers diagram | None |
| 5 Owner | Grey panel | One block outside the panel reacts to Remind [if real] |
| 6 Wall | Full-width textured wall | None; laid blocks have no faces |
| 7 Costs | None | None |
| 8 Records, founders | Founder photos; still life | None |
| 9 Questions | None | None |
| 10 Close | Wall complete; dusk photo when the site series exists | T10: block asleep, or none |

Never: stock, AI images or AI faces (a values rule, Omar and brand; Nightingale and Farid 2022 show people cannot tell synthetic faces from real ones, Strong for that point only), 3D, gradients, hard hats as props, WhatsApp logo or green. **[check]** Sky audit (one Sky unit per viewport slice) and crew audit (at most one moving crew instance at any scroll position).

---

## 6. The page, section by section

**Revision 3:** the job, visitor question, stage, evidence and CTA placement below still hold. The copy inside each item is revision 2 and is kept for the record; the shipping words, headings and anchors are in `COPY.md`. Where they differ, `COPY.md` wins. Stale words to ignore here: "clean", "fill in the day", "trading" in the product line, equipment rental, "a week of reports", "then the Gulf", "any claim", "eight" questions.

### 6.0 Phone wireframe (375 x 667 screens, about 13 in total)

```
Screen 1   [header: wordmark . Book a demo . menu]
           H1 (3 lines, placeholder until T2)
           Hero line (4 lines)
           [ Book a 30-minute demo ]
           See a sample evening report (PDF)
           +-------------------------+   <- PDF top at ~470 px
           | Tower B, New Cairo      |
           | Wed 3 Dec  26 on site   |
           | Sent by Eng. Hany 17:42 |
Screen 2   |  (PDF on wall strip,    |
           |   wall photo behind)    |
           +-------------------------+
           Who it's for: one line + 6 trade drawings + not-for line
Screen 3-4 What goes into a daily site report
           [Try: Manpower] [Try: Equipment] [Try: Work done] ...
           phone fills -> PDF updates -> Send -> Sent moment
           [ Book a 30-minute demo ]  Download sample . Send to your boss
Screen 5-6 How a day becomes a report: 07:00 . 10:20 . 11:00 . 14:05 . 17:42
           who reads it (hand-drawn diagram) . records stay with the company
Screen 7   Before anyone asks.  [grey panel: 4 of 5 sites sent . Remind]
Screen 8   Built one day at a time.  [full-width wall of days]
Screen 9   How it starts, and what it costs. (ink ground)  price . 3 steps
           [ Book ]  WhatsApp a founder . Send us a week of reports
Screen 10  Your records stay yours. . Who makes Klarable (photos)
Screen 11-12 Questions owners ask us (8 open)
Screen 13  Close: faces . [ Book a 30-minute demo ] . footer
```

A Paper frame of this strip, at 390 px and 1440 px, is the first design deliverable (section 12.3). Revision 3: the strip above is revision 2. Build from `COPY.md`: risk strip after screen 1, five trades, clock 07:10 . 10:20 . 11:00 . 13:30 . 17:42, twelve questions, "one old report" door, and the measured strip in `sections/6.0.md`.

### 0. Header

- **Job:** keep the actions and the buyer's three questions one tap away.
- **Visitor question:** "Where do I act? Is the price hidden?"
- **Content:** wordmark (to `/`) · How it works (`#how-it-works`) · Pricing (`#pricing`) · Questions (`#questions`) · About (`/about`) · button "Book a 30-minute demo" (phone: "Book a demo" plus a menu with the same links, "WhatsApp a founder" and "Free daily site report format"). Fixed, compact, opaque, 1 px bottom edge, no hide-on-scroll. `scroll-padding-top: 5rem`.
- **Evidence:** NN/g sticky headers (Moderate); NN/g State the Price (Moderate); WCAG 2.4.11.

### 1. Hero `#top`

- **Job:** look well made in the first 50 ms; say what it is, for whom and the next step within 10 seconds; earn enough trust in the first screen to scroll. On a 375 x 667 phone and a 1366 x 768 desktop.
- **Visitor question:** "What is this, is it real, and what do I do?"
- **Content:**
  - **Revision 3: superseded by `COPY.md` 1.4.** H1 "Your site engineers send the daily report. You read it by evening." with the sub in 2.2, button plus a second action (WhatsApp, or a founder's phone until B4), the status line "Available in Egypt now · Arabic and English · EGP [x] per site a month", and a risk strip under the hero: "Start with one site. Nobody pays per person. Stop within 30 days and keep every report." The text below is revision 2, kept for the record.
  - H1: **[Omar's pick, T2.]** Candidates, all literal and each passing NN/g's two tests (would a rival say it; would anyone claim the opposite):
    - A: "Every site's daily report, in your hands by evening."
    - B: "One report per site, every evening."
    - C: "Your sites' day, on one page by evening."
    - D: "Daily site reports your engineers actually send." [only after interviews support "actually"]
    - Build placeholder: candidate A with a `{/* COPY: draft */}` marker. A replaces revision 1's "on your phone", which made people ask whose phone.
  - Hero line (one, defines and splits the jobs): "Klarable Field is a daily site report app for construction, contracting and trading companies. Your site engineers fill in the day on their phones; every evening you get one clean PDF per site." Then, in the same paragraph at body size: "Made in Cairo for Egypt first, then the Gulf."
  - Button: "Book a 30-minute demo". Text link under it: "See a sample evening report (PDF)".
  - Microcopy (one line, under 40 characters): "30 minutes with a founder. No slides." [Omar confirms "No slides".]
  - About 50 words in total, each thing said once.
- **What is shown:** the evening PDF, full page, standing on a short running-bond wall strip, in front of a real photograph of a Cairo wall, toned to the palette. Readable at the top: "Tower B, New Cairo", "Wednesday 3 Dec", "26 on site", "Crane stopped 11:00 to 14:00, open", "Sent by Eng. Hany, 17:42", one photo. Only features true in 5.2. Crew per T1. One method note under the PDF.
- **Phone budget (375 x 667, unmeasured until the Playwright check runs with real fonts at 375 and 360 px):** header 56; padding 24; H1 three lines 144; gap 12; hero line about five lines at 17 px, 125; gap 20; button 48 (bottom edge about 429); microcopy 24; link 24; gap 20. PDF top at about 497 px, so about 170 px of PDF shows: site, date, people and sent line at 13 px or larger. **[check]** fails if those three lines are not above 667 px at 360 px width.
- **Interaction:** first paint is the end state; only the last Sky block on the strip is lowered (420 ms, done by 600 ms). No dwell sequence. Block follows the pointer within about 200 px only if T1 picks the character-led hero; idle stops within 5 s.
- **CTA:** primary (`hero`) plus the sample.
- **Evidence:** NN/g: value proposition within 10 seconds (Moderate) and most viewing in the first screen (Moderate); NN/g Tagline Blues: literal headline (Moderate); aesthetic judgement as early as 50 ms (NN/g First Impressions on Lindgaard 2006, Moderate; it measures appeal, not trust, so section 11 adds a trust question); real UI over a cartoon, StatusCake +96% trial signups (one case, no sample size: Weak); the live hero read as "a kids' app, a game, or a design tool" (one internal AI audit, `t4-current-audit.md` line 78: Hypothesis, to be tested in 11.2).

### 2. Who it's for `#who-its-for`

- **Job:** let the right buyer rule themselves in and the wrong one out, in one glance.
- **Visitor question:** "Is this for a company like mine?"
- **H2:** **Made for contractors who run more than one site.**
- **Lead sentence:** "Klarable Field is made for contractors, subcontractors and equipment rental firms in Egypt with more than one active site." [Number band only when Mohammed confirms one, O12.]
- **Revision 3:** equipment rental leaves the home page and the chooser (the rental owner's read: the product has no client sign-off on machine hours and no per-machine view, and a row on condition hurt more than it helped). Five trades. Gulf line: "Klarable Field is for contractors in Egypt today. We are not selling in Saudi Arabia or the UAE yet." A month only when a founder sets one. Final copy in `COPY.md` section 4.
- **Content (about 45 words, revision 2):** six hand-drawn trades with labels: general contracting, MEP, aluminium and facades, finishing, steel, equipment rental. One line: "One site that you visit every day? You may not need it yet, but we're happy to talk." One line: "Working in Saudi Arabia or the UAE? Message us and we'll tell you when we're there."
- **Moved out:** "Fits with what you have" (Primavera, accountant) and the language line go to the FAQ and `/questions`, where they answer the question directly.
- **Proof:** saying who it is not for (NN/g FAQs: "openly acknowledge limitations", Moderate).
- **CTA:** none.
- **Evidence:** buyers s5.1 (Moderate); assistants recommend by fit (Hypothesis); 0 of 11 category pages name Egypt (Moderate). Whether one-site firms are a poor fit is a market question for Mohammed (O12); the chooser keeps a "1 site" option.

### 3. What goes into a daily site report `#daily-site-report`

The first thing the visitor can touch, at screen 3. The keyword section, the deliverable and the hands-on demo in one place. Showpiece 1.

- **Job:** define the report, list its fields in text, show the evening PDF, and let the visitor fill one.
- **Visitor question:** "What exactly is in it, what do I get, and can I see it without a call?"
- **H2:** **What goes into a daily site report.**
- **Lead sentence:** "A daily site report records one site's day: who worked, with what, what got done, what stopped work, and tomorrow's plan."
- **Content (about 140 words):**
  - Field list as a `<dl>`, seven items, each with a visible "Try" chip:
    - Manpower: "Who was on site, by trade: masons, steel fixers, carpenters, labourers."
    - Equipment: "What ran and for how long, like a tower crane's hours."
    - Work done: "Progress on each item, like blockwork on level 7."
    - Photos: "Taken on site, inside the report." [+ "with the time" when true]
    - Issues: "What stopped or slowed work, written the day it happened."
    - Tomorrow's plan: "What the site does next."
    - Sent by: "The site engineer's name and the time they sent it." ["Signed" only when 5.2 allows.]
  - Under the list: "Every evening, Klarable Field turns these into one PDF per site." Then the one true format line [Omar picks, O9]: "Your logo and project details on every page." or "We match your consultant's format during setup." Synonym line, once: "A daily site report is also called a site diary, a daily log or a DPR."
  - "What it adds over a spreadsheet" line: "A template gives you the format. Klarable gets it filled in on site, with photos, sent by evening, and kept by date." (Answers "why not the free template"; also printed on the template page.)
- **What is shown:** the PDF full size on a drawing sheet, live HTML with a text layer, Plex Mono callouts on 1 px leaders ("26 on site", "Crane stopped 11:00 to 14:00, open", "Sent by the site engineer, 17:42", "Page 1 of 3"). Beside it (below on phone) the engineer's phone. **Still:** the finished report. **Try it:** tap a field; the phone fills it [shorthand resolving to clean lines only if auto-formatting is true]; the PDF updates in place. Last state "Send". On send: the page's one Sent celebration (size per T5), "Report sent. 17:42" in mono, the last block laid on the strip. Reset link. Hash states `#try-manpower` to `#try-send`. Optional 45 to 60 s screen recording of the real app, poster, click to play, captions, transcript open.
- **CTA:** "Book a 30-minute demo" (`pdf`), alone on its row, microcopy "See it with one of your own sites." Text links: "Download the sample (PDF)", "Send this to your boss or partner" (Web Share API, falls back to copy link; serves both the engineer and the partner), "Get the free daily site report format".
- **Evidence:** review praise for "look professional" (Moderate); Aisch's 85% did not click (news readers, a talk: Weak for B2B), so the still carries it; category pages that get cited share a "what is" heading, a list and a download (seo synthesis, Moderate); Microsoft: avoid "relying on PDFs for core information" (Moderate), so the fields are HTML; Daftra's Arabic template has six fields and no photos or tomorrow's plan (competitors, Moderate). The Try-it's value for conversion is untested (Hypothesis); section 11 measures discovery.

### 4. How a day becomes a report `#how-it-works`

Showpiece 2: the home page's scroll explainer (T9).

- **Job:** show the product across one day, who reads the report, and settle the engineer's and the owner's doubts.
- **Visitor question:** "How does it work on a real site? Will my engineers use it? Is it to watch them? Is it true?"
- **H2:** **Your site engineer fills in one report during the day.**
- **Lead sentence:** "With Klarable Field, the site engineer records the day on their phone, and the owner, office and consultant read the same report."
- **Content (`<ol>`, five steps, about 130 words), each with a time from the sample day:**
  1. "07:10. The engineer opens Klarable Field [on their own phone, from a link: no app store] and starts the day." [Wording per B5.]
  2. "10:20. People, equipment and work go in as the day goes. Photos are taken in the app."
  3. "17:42. Before leaving, they send it. Their name and the time are on it." [+ "Your PM can check it first." if true.]
  4. "By evening, the owner opens one PDF per site. Next morning, the consultant has it."
  5. "At month end, the technical office finds any day for the monthly report." [if find-any-day ships; else "Every day is kept by date and site."]
  - Engineer and owner line: "Klarable records the work: who sent it, when, and the photos taken in the app. It doesn't track where people are." [`CONFIRM` founder policy, O6; tested in interviews, C22.]
  - WhatsApp line: "Keep WhatsApp for talking. The record stays in Klarable, with your company, even when people change jobs." [The second half is true when reports belong to the company account: B7.]
  - Subcontractor line: "Report to your main contractor the same evening."
  - Handwritten note (T8 layer), one only, beside step 3: "sent before the bus".
- **What is shown:** desktop: a sticky rail of the report's parts beside the phone; as each step enters, its part goes ink and the phone fills it; the status-bar clock steps through 07:10, 10:20, 11:00, 14:05, 17:42. Native scroll, no pin. A hand-drawn line diagram after step 5: engineer to PM to owner; consultant, main contractor and technical office as branches. Phone: five stills with captions, each still a distinct frame, not a list. If Remind is not real at launch, the owner panel appears as a sixth still here and section 5 is cut (C9).
- **CTA:** none.
- **Evidence:** 36 job ads name the site engineer as the writer (Moderate); field-app reviews: tools "chosen by the boss" and tools that "add steps" get dropped (k6, Moderate); engineer-veto hypothesis (u5 O7, Hypothesis); Méndez and Such (CHI 2026, privacy policies, about 45 per cell): scrollytelling gave higher engagement, lower cognitive load and equal comprehension (Moderate), so a short scroll story costs nothing in understanding; the HTML captions are for crawlers and the many who skim; NN/g Scrolljacking 101 (Moderate) for no pin.

### 5. Which sites have sent `#owner` (H2 in `COPY.md` 7)

Showpiece 3. Ships as its own section only if Remind is real at launch (C9).

- **Job:** show the owner the evening: every site in one view, and what happens when one is late.
- **Visitor question:** "Can I see all my sites at once? What if one doesn't send?"
- **H2:** **Before anyone asks.** (Approved, verbatim; T3.)
- **Lead sentence:** "Each evening, the owner sees every site's report on one screen, and which sites have not sent yet."
- **Content (about 40 words):** "4 of 5 sites sent" in the panel; "Remind the late site with one tap."
- **What is shown:** the owner panel, the only grey container on the page, with the five sample sites. Clinic fit-out, Maadi: coral dashed slot, "Not sent". Press Remind: the block outside the panel reacts (T1 and synthesis D4); the slot fills and lands Sky; NumberFlow takes "4 of 5" to "5 of 5". Hash `#owner-remind`.
- **CTA:** none.
- **Evidence:** t3: the Remind hop is "the best moment on the current page" (Omar); BRIEF R4 (no faces on owner data). That owners chase sites by phone is a Hypothesis; the interviews (section 14) test it before copy freeze.

### 6. The record `#record` (revision 3 H2 in `COPY.md` 8; the claim words in the lead below are banned there)

Showpiece 4, the page's one full-width moment.

- **Job:** connect the daily report to the monthly report and to money, calmly and truthfully.
- **Visitor question:** "Why does a daily record matter? What happens a year from now?"
- **H2:** **Built one day at a time.** (Approved, verbatim; T3.)
- **Lead sentence:** "Klarable Field keeps every daily report by date, ready for the monthly progress report and any claim."
- **Content (about 60 words), true lines only:** "Written the day it happened, not rebuilt at month end." [+ "Changes after sending are saved as a new version, with who and when." if true.] [+ "Find any day in seconds." if true.] Link: "Why daily site records matter" (the guide, once live).
- **What is shown:** the wall of days, full width: one block per working day of Tower B, running bond, laid bottom up as it scrolls in (T6), with real concrete-grey tones, mortar depth and a string line with a slight sag, art-directed by the illustrator in T8, built in code. The last block is Sky. Label inside the art, in mono: "Tower B, sample project: one block per working day." No day count in a sentence, no holes. If find-any-day ships: tap a block, that day's report docks beside the wall.
- **Collapse rule:** if neither versions nor find-any-day is true at launch, the section still ships only if the founders confirm the "kept by date" line; otherwise the wall moves to the close as art and this section is cut. The wall never runs without a claim beside it.
- **CTA:** none.
- **Evidence:** FIDIC Red Book (1999 and 2017) asks for contractor records of personnel and equipment (cl. 6.10), monthly progress reports (cl. 4.21 / 4.20) and sends the monthly payment statement with the progress report (cl. 14.3), so "the daily report feeds the monthly report, which feeds the monthly payment" (u3 section 3; clause text from secondary quotation, check against a licensed copy: Moderate); FIDIC is common on larger work in Egypt (u3, Moderate). The SCL Protocol's "contemporaneous records" stays for the guide, not home. The wall's motion is brand motion, Omar's taste, not learning research.

### 7. What it costs, and how it starts `#pricing`

- **Job:** remove the cost and risk of trying, in the open, with a number.
- **Visitor question:** "What does it cost? What do the first 30 days cost? Why do I need a call? What happens after I book?"
- **H2:** **How it starts, and what it costs.**
- **Lead sentence:** "Klarable Field costs [EGP x] per active site per month, with everyone on that site included." [B3. Fallback only if the pricing study is not done: "From EGP [x] per site per month." No version without a number ships.]
- **Content (about 140 words):**
  - How it starts (`<ol>`, `#how-it-starts`):
    1. "We talk for 30 minutes, on a call or on WhatsApp. A founder replies the same working day."
    2. "We set up one site with your team, on your engineers' own phones." [+ "at your office or on site" if true]
    3. "You use it for 30 days, then decide. [The first 30 days cost (B3).]"
  - Why it starts with a person (one line): "We set up your first site with you, so your engineers aren't left alone with a new tool."
  - How pricing works (open `<dl>`): unit; "People who only read reports never pay."; "In Egyptian pounds, before 14% VAT" [accountant confirms]; term [monthly, no annual prepay, by default]; payment methods [B3: e.g. bank transfer, InstaPay, card; only true ones]; "No setup fee" [confirm]; price hold [B3: fixed for 12 months, or the rule if EGP moves].
  - Founding offer [only if the founders commit, O3]: "Our first companies get a founder to set up their first site, and a price fixed for 12 months." No slot count, no deadline.
  - Risk line (this is its one home): "One site first. Leave any time with every report." [export `CONFIRM`]
  - Support line [O8]: "Something not working? Message a founder on WhatsApp. We answer within [hours] on [days]."
- **What is shown:** the one dark section (ink ground, cream text). Small founder faces beside step 1.
- **CTA:** "Book a 30-minute demo" (`pricing`), alone on its row. Under it: "WhatsApp a founder" and "Send us a week of your reports instead" (section 7.4).
- **Evidence:** NN/g State the Price: hiding price reads as "evasive and untrustworthy" (Moderate); transparent pricing is buyers' first wish four years running (TrustRadius 2026, vendor survey, Moderate); 9 of 16 regional SMB tools show a number, none per site (Moderate); PlanRadar prints $32, $107 and $159 per user per month, Fieldwire has a $0 plan (both fetched by the competitor red team); pricing is the most often wrong fact in AI answers about brands (Profound, Moderate); 90.7% of Egyptian firms' investment comes from internal cash (World Bank Enterprise Survey 2020, Moderate), which argues for monthly billing and no prepay; two-sided messages that name a doubt and refute it are more persuasive (O'Keefe; Eisend meta-analyses, Strong).

### 8. Your reports stay with your company `#your-data` (revision 3 anchor and H2, `COPY.md` 10)

- **Job:** answer data, lock-in and "will you vanish" with true facts, then show the two founders as real, experienced people.
- **Visitor question:** "Where does my data go? Can I leave? Who are these people? What if they stop?"
- **H2:** **Your records stay yours.**
- **Lead sentence:** "Your company owns its reports, chooses who sees them, and can export every one at any time." [`CONFIRM` export]
- **Content (about 150 words):**
  - Records: "Each company's records are kept apart. Only people you add can see them." "Reports belong to your company, not to the engineer's phone." "Stored with [provider] in [region]." [B2: plus the true PDPL transfer line once the lawyer confirms it.] "Never sold or used for anything else." "If you stop, or if Klarable ever stops, you can read and export your reports for [period]." Link: "How we look after your data" (`/security`, "in place today" and "planned").
  - H3 **Who makes Klarable** (`#founders`), lead: "Klarable is a software company in Cairo, founded by Omar Sadek and Mohammed Shoukry." Two cards: real photo, full name, role, and **one line of relevant experience each** [O26, Omar writes it; anonymised until the code transfer is signed, e.g. "has built field software used daily on Egyptian sites since [year]"]. LinkedIn links with `rel="me"` once profiles exist.
  - How to check us: "[Legal name] is registered in Egypt, commercial registration [number]." (B1.)
- **What is shown:** founder photos; the still life of today's records (carbon copy, printout, phone) as a quiet second image. Who-sees-what panel only once roles exist.
- **CTA:** none.
- **Evidence:** data security is the top stated barrier to construction tech in MENA (Procore How We Build Now MENA 2023, vendor survey, Moderate); Egypt PDPL fully enforceable since 1 Nov 2026 (A&O Shearman, not re-checked: Moderate until a lawyer confirms); Stanford: show the people and their expertise (2002, Moderate); NN/g: real staff photos are studied, stock ignored (Moderate); Google: trust is "most important" and it helps when "it's clear who created it" (Strong); named founders lower the fear of a scam; export and a read-only period lower the fear of a failed startup (behavioural red team, Hypothesis).

### 9. Questions `#questions`

- **Job:** answer the doubts the body has not answered, in the buyer's words, with lines people and assistants can quote.
- **Visitor question:** "What about the thing I still worry about?"
- **Revision 3:** twelve questions, H2 "Questions", answers open "Yes.", "No." or "Not yet."; true gaps are grouped in one "What Klarable Field does not do yet" block instead of separate open answers; the consultant and the disputed-delay questions move to home. Final copy in `COPY.md` section 11.
- **H2:** **Questions owners ask us.**
- **Lead sentence:** "Short, honest answers to the questions contractors ask before a demo."
- **Content:** eight items, all open, each an H3 with an `id`, each answer opening with a self-contained sentence under 150 characters, at most 40 words. None repeats a body answer. Each answer is the true one. "We'll answer this on the call" is not allowed: until a founder confirms an answer, the row says "not yet" plainly, or the next true doubt takes its place.
  1. `#q-install` Do my engineers need to install anything? [B5: "No. They open a link on their phone." / "Yes, a free app for Android and iPhone." / the true answer]
  2. `#q-arabic` Can my engineers write in Arabic? [True answer, plainly: "Yes, and the PDF ..." or "Not yet. Reports are in English today; Arabic is planned for (month)."]
  3. `#q-signal` Does it work without signal? [5.2 offline row; "not yet" said plainly if so]
  4. `#q-leaves` What happens when a site engineer leaves? "The reports stay with your company. You remove their access and add the next engineer to the site." [`CONFIRM`]
  5. `#q-true` How do I know the report is true? "Each report shows who sent it and when, and photos taken in the app [with their time]. [Changes after sending are saved as versions.]" [`CONFIRM`]
  6. `#q-pm` Can my PM check the report before the owner or consultant sees it? [True answer]
  7. `#q-template` Why not just use a free template? "A template gives you the format. Klarable gets it filled in on site, with photos, sent every evening, and kept by date. Our format is free either way."
  8. `#q-data` Is our data stored in Egypt? [B2: "Stored with (provider) in (region)." plus the lawyer-confirmed PDPL line]
  - Last line: "See all questions" to `/questions` (about 30 at launch; section 10).
- **CTA:** "Book a 30-minute demo" (`faq`). Under it: "Questions first? WhatsApp a founder or email contact@klarable.com."
- **Evidence:** NN/g FAQs: real concerns, frank answers, rewrite in buyers' words (Moderate); Microsoft: don't hide answers in expandable menus (Moderate); FAQ rich result gone since 7 May 2026, so this is for people and assistants.

### 10. Close `#book`

- **Job:** ask once more, with the faces of who they will meet, and end at rest.
- **Visitor question:** "Who will I meet, and what happens when I click?"
- **H2 (largest after the H1):** **See it on your own sites in 30 minutes.**
- **Lead sentence:** "Book 30 minutes with Omar Sadek or Mohammed Shoukry, or message one of them on WhatsApp."
- **Content (about 25 words):** the price line from section 7, once.
- **What is shown:** founders' round photos above the button; the button alone on its row; the founders' names in their own handwriting (T8); the wall complete, last block Sky; crew per T10. When the Cairo series exists, its dusk frame of an engineer with a phone sits here, revealed once (the one image reveal).
- **CTA:** primary (`close`). Text links: "See a sample evening report (PDF)", "Send this page to your boss or partner".
- **Evidence:** end where you began (Ramp, Mercury, Granola benchmarks, Moderate).

### Footer

- **Job:** prove a registered, reachable company; hand off to useful pages.
- **Content:** company line (approved factual descriptor) plus "Klarable Field, for daily site reports, is the first." (revision 3; no "then the Gulf") · Klarable Field links · Free resources (format, what is a daily site report, how to write one; live at launch, section 10) · Company: About, Security, Privacy (English and Arabic), Terms, Credits, LinkedIn · Legal: [legal name and form], CR [number], tax card [number], [street address], Cairo; contact@klarable.com; WhatsApp [+20 number]; "Last reviewed [date]" (hand-set) · the page-level sample note: "Mock-ups on this page use a sample company and invented data." · the wordmark standing on one course whose string line runs on past the last block (a visual only; no copy explains it).
- **Evidence:** NN/g homepage guideline: corporate information in one distinct area (Moderate); Egypt PDPL Arabic notice (B2); Google: "Avoid changing a page's date unless the content has substantially changed" (Strong).

**Page totals:** about 1,050 visible words before the FAQ, about 330 in the open FAQ. Phone length cap: 14 screens at 375 x 667. **[check]** Playwright fails above 14 x 667 px.

---

## 7. Doors, CTA and demo flow

### 7.1 One primary action, three side doors

| Door | Label | For whom | At launch |
| --- | --- | --- | --- |
| Primary | "Book a 30-minute demo" | The ready owner or PM | Yes |
| WhatsApp | "WhatsApp a founder" | The owner who will not email strangers; one quick question | **Strongly wanted (B4); not a launch blocker after critic round 2** (Omar's brief: email now, WhatsApp later). Revision 3: it sits next to the hero button and the close button, first row in the chooser on phones. Until it is staffed, "Call +20 [number]", answered by a founder, takes its place. Five persona reads said they would message or call, not book a calendar slot |
| No-call check | "Send us one old report" (revision 3: one report, names removed; the MEP owner would not send a stranger a week of client reports) | The buyer who will not book a call yet | Yes if the founders can deliver within [3] working days (O23 promoted); by WhatsApp or email, no call needed; we send them back as Klarable PDFs |
| Free format | "Get the free daily site report format" | Not ready, or the engineer researching | Yes (template ships at launch, section 10) |
| Self-serve trial | "Start one site free" | The buyer who wants to try alone | **When onboarding works without a founder** (O27). Until then the page says why setup starts with a person (section 6.7) |

"Book a demo" only in the compact phone header. Never "Contact us", "Get started", "Learn more", "Talk to sales".

**The engineer's path.** Section 3's "Send this to your boss or partner", the free format, and FAQ items 1 to 4 written for the engineer too.

**The not-ready visitor.** At launch: the free format (ungated), the WhatsApp door, and a mailto "Tell me when [Arabic / the Gulf / offline] is ready" with a prefilled subject, in the matching FAQ answers and the Gulf line. A one-field list signup comes only after the Arabic privacy notice is live and Omar agrees (O28).

### 7.2 Placements (each after a doubt is gone)

| Tag | Where | Follows the removal of | Side doors under it |
| --- | --- | --- | --- |
| `header` | Sticky header | Always there | WhatsApp in the phone menu |
| `hero` | Section 1 | What is it, is it real | Sample PDF |
| `pdf` | After section 3 | What do I get, can I try it | Download; send to boss or partner; free format |
| `pricing` | After section 7 | Cost and risk | WhatsApp; send us one old report |
| `faq` | After section 9 | Leftovers | WhatsApp; email |
| `close` | Section 10 | All | Sample; send this page |

### 7.3 Small steps on the way (a hypothesis, not a law)

Read the headline, open the sample PDF, fill a sample report, send it to a partner, read the price, book. Each step is an event (section 11). This is a design bet (Hypothesis); foot-in-the-door effects are small and conditional (Burger 1999 meta-analysis, as summarised by the behavioural red team; not re-read here), so no step is a trick and no step is gated.

### 7.4 The chooser (one native `<dialog>`, and `/demo` without JavaScript)

- Title: "Talk to Omar or Mohammed."
- Line: "30 minutes. We walk through one sample day, then look at how your sites report today."
- Rows: **WhatsApp** (staffed +20 number; prefilled text with the source tag; desktop QR) · **Pick a time** (pooled calendar for both founders, Africa/Cairo, same and next-day slots, some early evenings, loaded on click) · **Email** (full address, "Write an email" and "Copy").
- Questions, at most three: company type; active sites (1, 2 to 5, 6 to 20, more than 20); "How did you hear about us?" (Search engine · ChatGPT or another AI assistant · LinkedIn · WhatsApp from someone · Omar or Mohammed · Other).
- "Bring your site engineer if you can" lives in the confirmation message, not on the page (it raises the cost of booking).
- Demo-aware tags: placement plus `+try` if the visitor sent a sample report.

Evidence: the pooled calendar is a US habit (Chili Piper, 2.9M submissions, US mid-market, observational: Weak for Egyptian owners); it stays as one of three rows, and the channel split (11.5) shows whether owners use it. Three clear options are not overload (conversion s2, Moderate).

### 7.5 After the booking (a promise made on the page and kept)

1. A founder replies the same working day; **internal target: within one working hour** (HBR 2011, Oldroyd and others, US inbound leads: contact within an hour about 7x more likely to qualify; paywalled, not re-read: Weak here, but it sets the direction). Public promise stays "same working day" until it is kept 9 times in 10.
2. The 30 minutes: one sample day, then how their sites report today. The founder can fill the section 3 view with the prospect's site name (never stored without consent).
3. If it fits: one site, 30 days, then decide.

The same three steps appear in section 7, on `/demo` and in the confirmation message.

### 7.6 Never

A form on home other than the chooser, a chatbot, a floating WhatsApp bubble, exit-intent or timed modals, countdowns, "slots left", a gated sample, template or video, an inline calendar embed.

---

## 8. Objection map

Each doubt has one home and at most one echo. A new section ships only if it owns a doubt here. "Call" means the answer is given on the demo and in `/questions`, by design.

### 8.1 Rows kept from revision 1, with corrected evidence

| # | Doubt | Who | Home | Echo | Answer in one line | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| D01 | What is this? Is it for me? | All | 1 Hero | 2 | Headline plus hero line | NN/g 10 s (Moderate) |
| D02 | Is it real or a concept? | Owner, PM | 1 Hero | 3 | Readable product, only true features | StatusCake (Weak) |
| D03 | Is it for big firms? | Owner | 2 Who | 7 | More than one site, owner-run | Buyers s5.1 (Moderate) |
| D04 | We already use WhatsApp | All | 4 How | Close (WhatsApp door) | Keep WhatsApp for talking; the record stays with the company | BRIEF rule 10 |
| D05 | My engineers won't use it | Owner | 4 How | 7 (we set it up) | Opens from a link [B5]; founders set it up on their phones; name and time on their report | k6 reviews (Moderate) |
| D06 | Is this to watch me? | Engineer | 4 How | None | Records the work, not where people are [`CONFIRM`] | u5 O7 (Hypothesis) |
| D07 | Can I see it without a call? | Owner, PM | 3 Try it | 7 (week check) | Fill a sample; send us one old report | Hypothesis |
| D08 | What exactly do I get? | Owner, consultant | 3 PDF | Hero | Full sample PDF, ungated | Reviews (Moderate) |
| D09 | Will it match my consultant's format? | PM | 3 (format line) | /questions | The true format line | Buyers s8 |
| D10 | Can I see all sites at once? | Owner | 5 Owner | Hero | 4 of 5 sent, Remind | t3 (Omar) |
| D11 | Why does a record matter to my money? | Owner, office | 6 Record | None | Kept by date, ready for the monthly report | FIDIC via u3 (Moderate) |
| D12 | What does it cost? | Owner | 7 Pricing | Close | EGP per site per month, everyone included | NN/g (Moderate) |
| D13 | Where is my data? Can I leave? | Owner | 8 Records | FAQ 8 | Yours, apart, exportable | Procore MENA (Moderate) |
| D14 | You're new. Will you vanish? | Owner | 8 Records | 7 | Export any time; read-only period if Klarable stops; registered company; experienced founders | Two-sided refutation (O'Keefe, Eisend: Strong) |
| D15 | Is this a registered company? | Owner, procurement | Footer | 8 | Legal facts printed | Stanford (Moderate) |
| D16 | What happens after I click? | All | 7 steps | Chooser | Three steps, same working day | g23 gap (Moderate) |
| D17 | Can my engineers write in Arabic? | Owner, engineer | FAQ 2 | /questions | The true answer, plainly | Daftra 1-star reviews on a false language claim (Moderate) |
| D18 | Who answers when it breaks? | Owner | 7 support line | /questions | A founder on WhatsApp, stated hours | Hypothesis |
| D19 | Do you work in Saudi or the UAE? | Gulf buyer | 2 Who | /about | Not yet; message us | Gulf judge |
| D20 | Does it work without signal? | Engineer | FAQ 3 | /field | The true answer, "not yet" said plainly | k6 review themes (Moderate) |
| D21 | How long does one report take? | Owner, engineer | /field, once measured | None | No figure until the diary study measures it | BRIEF rule 17 |

### 8.2 New rows (from the three red teams)

| # | Doubt | Who | Home | Answer in one line (only when true) |
| --- | --- | --- | --- | --- |
| D22 | Do my engineers install an app? | Owner, engineer | FAQ 1; step 1 in 4 | The true install answer (B5) |
| D23 | What does it cost my engineer: data, storage, an old phone? | Engineer | /questions | Photos are compressed [x MB a day]; works on Android [version] and up [`CONFIRM`] |
| D24 | Can my PM check it before it goes out? | Owner, PM | FAQ 6 | The true answer |
| D25 | What if the engineer gets it wrong after sending? | Owner, PM | 6 Record (version line) | Changes saved as versions, with who and when [`CONFIRM`] |
| D26 | What if my engineer quits? | Owner | FAQ 4 | Reports stay with the company; access moves to the next engineer |
| D27 | Several engineers, shifts or subcontractors on one site? | PM | /questions | The true answer [`CONFIRM`]; the sample stays one engineer |
| D28 | Does it link to my BOQ and the monthly payment claim (mostakhlas)? | Owner, office | 6 Record (lead) | Kept by date for the monthly report today; BOQ quantities [planned / not planned] |
| D29 | Can I get a weekly or monthly summary? | Owner | /questions | The true answer; a weekly roll-up is a product question (O29) |
| D30 | Is our data stored in Egypt, and is that legal? | Owner, procurement | FAQ 8 | Provider, region and the lawyer-confirmed PDPL transfer line (B2) |
| D31 | Do you work on government or military projects? | Owner | /questions | The true policy [Omar sets, O30]; the page never shows such sites |
| D32 | Why not just use your free template? | Owner | 3 (adds-over line) | FAQ 7 |
| D33 | Why not PlanRadar, Fieldwire or Raken? | Owner who knows them | /questions; later `/compare` | Made for Egyptian sites (Sat to Thu, EGP per site, local payment, consultant format), set up by the founders, priced per site, not per user [each only when true] |
| D34 | Is there AI? What does it do? | Owner | /questions | Plainly what is automated and what is not; the engineer always checks and sends [`CONFIRM`] |
| D35 | What about Fridays and Ramadan hours? | PM | /questions | Reports follow the site's working days, Saturday to Thursday by default [`CONFIRM`] |
| D36 | How do I pay, and for how long am I tied in? | Owner, accountant | 7 Pricing | Monthly, the true payment methods, no annual prepay (B3) |
| D37 | Will my consultant accept this as the official daily report? | PM, owner | /questions; 3 format line | The true answer; consultant formats are a product lever (section 14) |
| D38 | Is the 30-day start free? | Owner | 7 step 3 | The true terms (B3) |
| D39 | Will the price hold when the pound moves? | Owner | 7 Pricing | Fixed for 12 months in EGP, or the stated rule (B3) |
| D40 | What happens to my data if Klarable shuts down? | Owner | 8 Records | Read and export for [period] (D14) |
| D41 | How do I know the report is true? | Owner | FAQ 5 | Sender and time, in-app photos, versions [`CONFIRM`] |
| D42 | Can I try it without booking a call? | Owner | 7 doors | Try the sample; send us a week; WhatsApp; self-serve when ready |
| D43 | Who are the founders, and have they done this before? | Owner | 8 Founders | One true experience line each (O26) |
| D44 | Can I ask in Arabic? | Owner | Chooser | "We answer in Arabic or English." [only if true] |
| D45 | Is this the same as Klarna? | Anyone | Off-page (2.6) | Entity consistency; pronunciation on `/about` |

---

## 9. SEO and AI plan

### 9.1 What changed this week (re-checked 4 Dec 2026; dates as reported by earlier tracks, quotes verified by the competitor red team)

- Google's "AI features and your website" page now redirects to the **AI optimization guide**. Its mythbusting: "You don't need to create new machine readable files, AI text files, markup, or Markdown"; "There's no requirement to break your content into tiny pieces"; "there's no special schema.org markup you need to add"; "Focus on developing unique, expert-led content" (quotes verified, Strong for what Google says).
- **Generative AI reporting in Search Console**: AI query groups and impression share (reported 1 Dec 2026; date not shown on the fetched page).
- **Attribution and factuality**: only pages "indexed and eligible to appear in Search with a snippet" can be supporting links (Strong).
- **Generative AI controls**: lists `data-nosnippet` for excluding a passage from grounding, while the robots section names `nosnippet` and `max-snippet` (C11: Moderate, ambiguous). We fence the sample anyway.
- Snippet doc: "read more" deep links need content "immediately visible on the page to a human" (Strong for that feature only).

So the Google plan is plain: indexed, crawlable, accurate, visible, well-sectioned, original. The lead-sentence rule stays for people and Bing.

### 9.2 What English-only costs (said once, so it is a choice)

Omar's rule is an English site, and it stands. The cost to goal 2: Egyptian engineers and many owners search in Arabic ("تقرير يومي للموقع", "برنامج إدارة شركات المقاولات"), and Daftra, Tashyeed, PlanRadar and Opteam answer them (k4 lines 200 to 201; g10, g21). An English page will not rank for those queries, and assistants answering in Arabic will cite Arabic pages first (Hypothesis). What we do within the rule: the Arabic privacy notice (legal), an Arabic-speaking WhatsApp door if true (D44), the canonical sentence translated consistently on Arabic directory listings [if Omar agrees], and an `/ar` template page as an Omar decision after launch (O31).

### 9.3 Head

| Item | Value |
| --- | --- |
| `<title>` | `Daily site report app for contractors in Egypt \| Klarable` (57 characters; revision 3, `COPY.md` 14.2) |
| Meta description | "Klarable Field is a daily site report app for contractors in Egypt. Your site engineers fill it in on their phones. You get one PDF per site every evening." (155 characters) |
| `og:title` / `og:description` | "Klarable Field: daily site report app for contractors" / "Your site engineers fill in the daily report on their phones. You get one PDF per site every evening." |
| `og:site_name` | Klarable |
| Canonical | Self-referencing via `pageMeta()` per page |
| `og:type`, `og:locale` | `website`, `en_GB` (critic round 3: the Open Graph spec wants `language_TERRITORY`, default `en_US`, https://ogp.me/; the copy uses British spelling) |
| OG image | 1200 x 630: the evening PDF on the wall strip, wordmark, headline as live type, "Sample" small. Readable at WhatsApp thumbnail size |
| `<html lang>` | `en` |
| Robots | `index, follow`; `data-nosnippet` on sample mocks only |

**Same words rule, made precise.** The canonical sentence is identical on every surface that carries it. The title and meta are short forms and must contain the three fixed parts: "Klarable Field", "daily site report app" and an audience word from the approved list (contractors; construction, contracting and trading companies). `entity.ts` holds the sentence, the market line and the allowed short forms; CI diffs against them.

### 9.4 Heading outline

Revision 3, from `COPY.md` (the build reads this list):

- H1: Your site engineers send the daily report. You read it by evening.
- H2: Made for contractors with more than one site.
- H2: What goes into a daily site report.
- H2: How a day on site becomes one report by evening.
- H2: See which sites have sent today's report. Before anyone asks. (only if Remind is real)
- H2: Every daily site report, kept by date. The first version always stays. (critic round 2: replaces "locked when sent", which contradicted the body line "a sent report can still be corrected"; if versions are not real: "Every daily site report, kept by site and date.")
- H2: What it costs, and how it starts. (only with a number)
- H2: Your daily site reports stay with your company.
- H3: Who makes Klarable.
- H2: Questions
- H2: See it on your own sites.

The two approved H2s do not tell the story alone; their lead sentences do, and both lead sentences are literal and self-contained. If T3 goes the other way, the literal versions are "Before anyone asks, see which sites have sent." and "Every daily report, kept by date." Search words appear once each where they read naturally (C-SEO Bench, NeurIPS 2025: keyword rewrites mostly ineffective, Strong).

### 9.5 Page rules (CI checks, tiered)

**Blocks a PR (fast, under one minute):** lead sentences under 150 characters, not starting "It" or "This"; sample fence and `check-sample.mjs` (including the time rule); stable anchors; no split text in headings; same-words diff against `entity.ts`; no `CONFIRM`, `TODO`, `REPLACE_`, `lorem`, stray braces, `aggregateRating`, `review`, `offers`; one H1; em dash grep; 13 px floor.

**Nightly, reported, not blocking:** Lighthouse (target 100 in four categories), React Doctor, LCP and INP lab runs at 4x throttle, page height cap, Sky and crew audits, broken links, `sameAs` reachability.

Speed targets: H1 is the LCP at full opacity; lab LCP under 1.5 s; field LCP under 2.5 s p75; CLS 0; INP under 200 ms; home JS at most 250 KB compressed; under 1,000 DOM nodes; **HTML at most 60 KB gzipped, with the whole first screen (header, hero copy, button, PDF top) inside the first 14.6 KB of the gzipped stream**. This replaces revision 1's "150 KB HTML" and the taste synthesis's "14.6 KB for all HTML and CSS", which a 1,400-word page with inline SVG mocks cannot meet.

### 9.6 The entity record (`src/lib/entity.ts`)

| Field | Value | Status |
| --- | --- | --- |
| Name | Klarable | Ready |
| Site name fallback | klarable.com (`WebSite.alternateName`) | Ready |
| Company line | Klarable makes operations software for construction, contracting and trading companies. | Approved descriptor |
| Canonical product sentence | Klarable Field is a daily site report app for construction and contracting companies. | Omar approves (O7) |
| Market line | Made in Cairo. Available to contractors in Egypt. Not sold in Saudi Arabia or the UAE yet. | Omar approves |
| What it does | Your site engineers fill it in on their phones. You get one PDF per site every evening. | True when the PDF ships (B6) |
| Arabic name | [Arabic spelling of Klarable, Omar picks] as `Organization.alternateName` and on Arabic directory listings | Omar decides (helps Arabic brand queries) |
| Short forms | Title and meta per 9.3 | Omar approves |
| Market | `areaServed: Egypt` | Ready |
| Founders | Omar Sadek, product and engineering; Mohammed Shoukry, customers | LinkedIn URLs needed |
| Contact | contact@klarable.com; WhatsApp [+20] | B4 |
| Pricing | [EGP per active site per month, before VAT] | B3 |
| Legal facts | [supplied] | B1 |
| Last reviewed | Hand-set | Never `new Date()` |

Never in the record: customer, user or site counts; ratings, reviews, awards; "Klarna"; a Gulf address.

### 9.7 JSON-LD on `/` (one `@graph`, generated from `entity.ts`; bracketed fields dropped until supplied)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://klarable.com/#website",
      "name": "Klarable",
      "alternateName": ["klarable.com"],
      "url": "https://klarable.com/",
      "inLanguage": "en",
      "publisher": { "@id": "https://klarable.com/#org" }
    },
    {
      "@type": "Organization",
      "@id": "https://klarable.com/#org",
      "name": "Klarable",
      "legalName": "[legal name, once printed in the footer]",
      "url": "https://klarable.com/",
      "logo": "https://klarable.com/logo-512.png",
      "description": "Klarable makes operations software for construction, contracting and trading companies.",
      "email": "contact@klarable.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "[street, once supplied]",
        "addressLocality": "Cairo",
        "addressCountry": "EG"
      },
      "areaServed": { "@type": "Country", "name": "Egypt" },
      "knowsAbout": ["daily site reports", "site diaries", "construction site records"],
      "founder": [
        {
          "@type": "Person",
          "@id": "https://klarable.com/about#omar-sadek",
          "name": "Omar Sadek",
          "jobTitle": "Co-founder, product and engineering",
          "sameAs": ["[LinkedIn URL, once live]"]
        },
        {
          "@type": "Person",
          "@id": "https://klarable.com/about#mohammed-shoukry",
          "name": "Mohammed Shoukry",
          "jobTitle": "Co-founder, customers",
          "sameAs": ["[LinkedIn URL, once live]"]
        }
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "sales",
        "email": "contact@klarable.com",
        "telephone": "[+20 WhatsApp number, once staffed]",
        "availableLanguage": ["en"]
      },
      "sameAs": ["[LinkedIn company page, once live]"],
      "taxID": "[tax card number, once printed]",
      "foundingDate": "[registration date]"
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://klarable.com/field#app",
      "name": "Klarable Field",
      "applicationCategory": "BusinessApplication",
      "description": "Klarable Field is a daily site report app for construction and contracting companies.",
      "url": "https://klarable.com/field",
      "publisher": { "@id": "https://klarable.com/#org" }
    },
    {
      "@type": "WebPage",
      "@id": "https://klarable.com/#webpage",
      "url": "https://klarable.com/",
      "name": "Daily site report app for contractors in Egypt | Klarable",
      "description": "Klarable Field is a daily site report app for contractors in Egypt. Your site engineers fill it in on their phones. You get one PDF per site every evening.",
      "isPartOf": { "@id": "https://klarable.com/#website" },
      "about": { "@id": "https://klarable.com/field#app" },
      "dateModified": "[hand-set Last reviewed date]"
    }
  ]
}
```

Notes. `availableLanguage` adds `"ar"` only when a founder answers in Arabic (D44). `SoftwareApplication` is an entity label; no `offers` or ratings (Google's software-app rich result needs both, which we will not fake). `WebApplication` if Field runs in the browser (B5). **`FAQPage`: yes, revision 3 (critic round 1 settles the BRIEF, STRATEGY and COPY conflict).** Google shows no FAQ rich result and needs no markup, so it does nothing there. Bing's Fabrice Canel reportedly said on stage at SMX Munich (March 2025) that schema helps Microsoft's LLMs understand content (https://www.seroundtable.com/schema-llms-copilot-bing-microsoft-39093.html; secondhand, no transcript: Weak), and Bing grounds Copilot and ChatGPT search. Cost is near zero if the node is generated from the same array that renders the visible questions, so it cannot drift. Only questions shown on the page; never the "not yet" list as Q and A. `SoftwareApplication.url` points to `/field`; if `/field` is not live at launch, use `https://klarable.com/` and move it when the page ships (a 404 `@id` URL is a trust leak). `scripts/check-jsonld.mjs` (PR-blocking) fails on brackets left in output, banned types and a `WebPage.name` different from `<title>`. The nightly `sameAs` check treats 200, 301, 302, 403 and 999 as reachable (LinkedIn answers bots with 999 or 403) and only fails on 404 or a DNS error.

### 9.8 Machine files and plumbing (this week)

1. **PR A** `feat(website): robots, sitemap, canonical, OG, JSON-LD, llms.txt`: `lib/site.ts` with `pageMeta()`, `app/robots.ts`, `app/sitemap.ts` (hand-set `lastModified`), `lib/entity.ts`, `lib/schema.ts`, `json-ld.tsx`, `app/sitemap.ts` lists only URLs that return 200 at deploy (`/` at first; `/sample`, `/about`, `/demo`, `/privacy`, `/terms`, the template and the guide as each ships; never `/field` or `/pricing` before they exist; critic round 2), an IndexNow key file in `public/` plus a post-deploy ping of changed URLs to `api.indexnow.org` (IndexNow asks the site to host "a text key file at the root directory of your host", https://www.indexnow.org/documentation, Strong for the protocol; so it is code, not only a by-hand step), `public/llms.txt` (canonical sentence, market line, who it is for and not for, pricing once set, how to book, founders, canonical URLs, "No public customers or reviews yet.", last reviewed), 512 px logo, the fast CI scripts.
2. **PR B** `feat(website): one sample day`: `lib/sample-day.ts` with the last-working-day rule, `lib/product-truth.ts` (the table in 5.2), replace 17/26/46, `check-sample.mjs`.
3. **PR C** `perf(website): LCP and HTML weight`.
   `app/robots.ts` allows everything and names the search and assistant crawlers explicitly as allowed (Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Claude-User), so a later blanket rule or a Vercel firewall default cannot block them by accident. Training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot) are Omar's call (O32); default allow, since a new brand gains from being known.
4. **By hand (Omar):** Search Console Domain property; submit `sitemap.xml` there and in Bing Webmaster Tools (Bing can import the Search Console site); URL Inspection and Request indexing for `/` on launch day, then inspection on days 7 and 14; confirm inclusion in Search generative AI features; IndexNow; Vercel "Block AI Bots" off; search `klarable` and `site:klarable.com` on Google and Bing on day 3 (critic round 3: sitemap submission and the launch-day request were missing).
5. **Before the title freezes (critic round 3):** check what Egyptian buyers type in English. Pull Google Keyword Planner (location Egypt) and Bing Keyword Research for "daily site report", "daily report construction", "daily progress report", "DPR", "site diary" and "construction daily report app". Volumes will be tiny or zero; the point is which wording leads. If "daily progress report" or "DPR" clearly beats "daily site report", tell Omar before launch, since the title, H2 and entity record all use one phrase. Interview transcripts (14.1) are the better source; note the words owners use unprompted. Evidence: Hypothesis until checked.

### 9.9 Off-site corroboration

Each place uses the canonical sentence word for word.

1. LinkedIn company page and both founders' profiles, linked both ways.
2. Crunchbase organisation and founder entries.
3. The commercial registry facts in the footer and `Organization` on the same day.
4. **Software directories (Capterra, G2, GetApp) only after three real customers can be invited to review.** An empty profile tells people and assistants "no customers".
5. **Egypt and the region, where buyers are:** a talk or article for Egyptian construction and engineering media; the Egyptian Engineers Syndicate's channels [if open to companies]; university construction-management departments (the free format as a teaching resource); Arabic YouTube and Facebook engineering groups, where the founders explain the daily report in Arabic [Omar decides, within the English-site rule]. Hypothesis: these are where an assistant finds a Cairo company mentioned.
6. Founders posting on LinkedIn twice a week; five to eight short videos with transcripts (Ahrefs: branded web mentions and YouTube mentions correlate with AI visibility more than backlinks; correlational, Weak to Moderate).

Target: by day 60, an assistant asked "what is Klarable" answers with our sentence.

---

## 10. Extra pages, by priority

| P | URL | Job | Phrase | When |
| --- | --- | --- | --- | --- |
| 1 | `/privacy` (English and Arabic), `/terms` | Legal, PDPL | | Launch blocker |
| 1 | `/sample`, `/sample.pdf` | The evening report as an indexable page and a PDF with a text layer; the WhatsApp-forward landing page | daily site report example | Launch |
| 1 | `/demo` | The chooser as a page, works without JavaScript | Klarable demo | Launch |
| 1 | `/about` | Founders, photos, experience, Cairo, legal facts, pronunciation, how to check us | who founded Klarable | Launch |
| 1 | `/security` | Provider and region, PDPL transfer basis, who sees what, export, retention, "in place today" and "planned" | Klarable security | Launch |
| 1 | `/daily-site-report-template` | **Moved to launch.** The reference format for Egyptian sites: real `.xlsx`, PDF with text layer, Word, Sheets; every field explained; Saturday to Thursday week; the "what Klarable adds" line; no gate | daily site report format | Launch |
| 1 | `/guides/what-is-a-daily-site-report` | **Moved to launch.** Definition; vs site diary, daily log, DPR; field table; Omar's byline | what is a daily site report | Launch |
| 2 | `/pricing` | The pricing block, terms, pricing questions | Klarable pricing | Launch, once B3 sets the price (no price exists yet) |
| 2 | `/questions` | About 30 at launch (all 45 doubts that have true answers), chunked, all open | long-tail questions | Launch |
| 2 | `/field` | Every confirmed feature, the engineer's flow, Drag the day after a paper test, how it runs | Klarable Field features (critic round 2: home owns "daily site report app"; `/field` must not compete for it, `COPY.md` 2.1 row 42) | Launch, then grows |
| 3 | `/guides/how-to-write-a-daily-site-report` | Numbered steps, a filled example, byline | how to write a daily site report | Days 1 to 30 |
| 3 | `/compare/whatsapp-vs-daily-report-app` | Honest, no mockery | daily report WhatsApp | Days 22 to 45 |
| 4 | `/guides/daily-site-records-and-claims` | FIDIC and the SCL Protocol from primary text, lawyer-checked, no legal advice | daily site records delay claims | Days 46 to 90 |
| 4 | `/changelog`, `/credits`, `/brand` | Dated shipping notes; art credits; press kit | | With content |
| Later | `/research/how-egyptian-sites-write-the-daily-report` | The study from the interviews, method and sample shown | press and assistant citations | When the interviews end |
| Omar (O31) | `/ar` (home in Arabic, hreflang pair) | Only if Omar lifts the English-site rule (9.2, O31); until then not planned. Written by a person, not translated by machine; three simulated persona reads said an English-only page misses most of the Egyptian market's searches | تقرير يومي للموقع | Omar decides after launch (critic round 2: revision 3 had it as "first page after launch", which contradicted the English-only rule) |
| 3 | `/mep`, `/facades` | Trade pages with the trade's own report detail (MEP: inspection requests, pressure tests; facades: panels by elevation, access) | MEP daily site report | Days 30 to 60, only with true fields |
| Later | `/compare/daily-site-report-apps`, one Gulf page, a rental page | Only when real; Omar decides. Rental only when client sign-off on machine hours exists | | |

Never: city or country doorway pages, AI-written pages at volume, pages for unbuilt products.

---

## 11. Measurement plan

### 11.1 Fit the plan to the traffic

At launch the page sees tens of visits a week. No A/B tests at launch. **Revision 3:** the hero has a named runner-up ("Every construction site's daily report, by evening."). It is tested in the five-second test before launch (11.2). A live 50/50 split on `/` runs only when traffic allows a fixed sample, set before it starts: about 1,350 hero views per variant to see a 5-point change in sample opens or scroll past section 4 (n = 16 p(1 - p) / d², Evan Miller). Same URL, both variants served to crawlers by the same rule as people, read once at the end, losing variant removed; abandoned after 12 weeks if the sample is not reached (Google Search Central, website testing, Strong). Detail in `COPY.md` 1.3. The real loop is qualitative: the pre-launch tests, call notes and four questions asked of every lead. Events are wired so the numbers exist when traffic does.

### 11.2 Before launch

| Test | Who | Bar | Kill rule |
| --- | --- | --- | --- |
| Product-truth audit | Omar, against the build and `product-truth.ts` | Every claim true, `CONFIRM` or cut | Any claim not true end to end is off |
| Desk test on every headline | Copy owner | Passes NN/g's two tests | Rewrite |
| Five-second test, H1 "Your site engineers send the daily report..." against "Every construction site's daily report, by evening." (revision 3) | 15 Egyptian owners and PMs, each sees one H1 first | 12 of 15 say "daily site reports" unprompted and name who writes it | If only the runner-up passes, it ships; if owners read "site" as a website, the runner-up ships |
| Five-second test, both hero variants (T1) | 15 Egyptian owners and PMs on their own phones; 2 s appeal, 5 s and 10 s purpose, **10 s trust ("Would you let this company keep your site records?" 1 to 7)**, **"Is this a real company's report?"** | 12 of 15 say "daily site reports" unprompted; median trust 5 or more; 12 of 15 say "sample" or "example" | "Kids", "game" or "toy" in 3 or more answers: that variant loses |
| Still test per showpiece | 5 people per still | 4 of 5 name the H2's claim | The showpiece becomes a plain figure |
| Try-it discovery | In the first-click and retell tests | 2 of 5 or more find the Try chips unprompted | Under 2 of 5: stronger button affordance, retest |
| Story retell | 5 people scroll the full phone page, then retell | 4 of 5 name who writes it, when it is sent, who reads it | If they retell crew or art, cut art |
| Wall as traction | Same 5: "What did the wall tell you?" | Fewer than 2 say usage or customers | 2 or more: relabel the wall in the art, retest |
| Second-language read | 5 owners who read English as a second language, no Chrome Translate | 4 of 5 explain the product correctly | Rewrite the failing lines |
| Headings read aloud | An Arabic-first reader; Chrome Translate on every H2 | Story survives | Rewrite |
| Real-phone pass | Mid-range Android at 4x throttle, WhatsApp in-app browser, 200% text, tap only, keyboard, screen reader, reduced motion | All pass | Fix before launch |
| Realism review | Paid site engineer reads the sample day | No false note | Fix the record |

The brand-linkage test from revision 1 is dropped from the launch gate: its source (Romaniuk) was never read. It may return after launch if someone reads the source.

### 11.3 On the page (events)

`cta_open{source}`, `chooser_row{whatsapp|calendar|email|copy}`, `booking_completed{source}`, `whatsapp_open{source}`, `week_check_open`, `sample_open`, `sample_download`, `template_download`, `share{source}`, `try_engaged`, `try_complete`, `owner_remind`, `wall_day_opened`, `pricing_view` (5 s in view), `faq_anchor_landed{id}`, `scroll_depth{section}`.

**Tool.** A cookieless analytics tool (Vercel Web Analytics with custom events, or Plausible) so no consent banner sits over the hero and no personal data leaves Egypt without the PDPL check (B2). Events carry no names, phone numbers or site names. Omar picks the tool in week 1.

**Section decisions.** No flat cut rule. Reach falls with position on every page, so pricing and FAQ would fail any flat threshold while serious buyers read them. Instead, for each section compare (a) its reach against the expected position curve and (b) its reach among visitors who later booked. A section that bookers skip and that underperforms its position is a candidate to move or cut, discussed with Omar. Session recordings only after a PDPL and Core Web Vitals check.

### 11.4 Every lead (the main instrument)

Ask and log the words exactly: "How did you hear about us?", "What almost stopped you from booking?", "What did you look for and not find?", "Who else will decide with you?" Rewrite `/questions` and the home FAQ in buyers' words after the first 20 calls, then each quarter.

### 11.5 Weekly founders' dashboard

Time to first reply against the one-hour internal target (the number to watch most), channel split (WhatsApp, calendar, email, week check), booked, showed, fit, how they heard, and show rate by whether the engineer came.

### 11.6 Search and AI

- URL Inspection on days 7 and 14 for `/`, `/sample`, `/about`, `/field`, `/pricing`, the template and the guide.
- Search Console by country; generative AI report, AI query groups, impression share.
- Bing Webmaster AI Performance.
- **A fixed prompt panel.** Method: 30 prompts drawn from the interviews' own words (15), Search Console queries after 30 days (10) and brand checks (5), written down before the baseline is taken, run in 7 engines at baseline, day 45 and day 90, each answer scored on three facts (what Field is, the founders, the price model). Targets are set **after** the baseline, not before.
- Brand: "klarable" first on Google and Bing by day 30; no "did you mean klarna" by day 60.
- Trust leaks in nightly CI: broken link, console error, placeholder, "Last reviewed" older than 90 days.

---

## 12. Launch: the truth sprint, the launch page, build order, quality bar

### 12.1 The two-week truth sprint

Revision 1 treated each `CONFIRM` as a fallback, so the launch page was the thin page. Now each is a build task with an owner and a date, decided in the founders' session (13.2).

| Feature | What it unlocks on the page | Owner | Decide by |
| --- | --- | --- | --- |
| How Field installs (B5) | FAQ 5, step 1, D05, D22 | Omar | Day 2 |
| Export (PDF, spreadsheet) | Risk line, D13, D14, D40 | Omar | Week 1 |
| Reports owned by the company account | WhatsApp line, D26 | Omar | Week 1 |
| Sender name and time, lock on send | "Sent by", D25, D41 | Omar | Week 1 |
| Remind | Section 5 as its own section | Omar | Week 2 |
| Photo times | Photos line, D41 | Omar | Week 2 |
| Versions after sending | Section 6 line, D25 | Omar | Week 2 |
| Offline drafts | FAQ 3 | Omar | Say "not yet" if later |
| Find any day | Section 6 tap, step 5 | Omar | Week 2 |
| PM review | Step 6, FAQ 1 | Omar | Say "not yet" if later |
| Arabic input | FAQ 2, D17 | Omar | Say "not yet" with a month if later |
| Auto-formatting, week ribbon, seal | Section 3 motion, PDF header | Omar | Off unless built |

### 12.2 What ships at launch

| Section | Ships as | If a dependency fails |
| --- | --- | --- |
| 1 Hero | Placeholder or picked headline; true PDF fields; wall photo; crew per T1 | Second line changes if the evening PDF is not ready (B6) |
| 2 Who | One line, five trade drawings (rental removed in revision 3), not-for and Egypt-only lines | None |
| 3 Report | Full Try-it, PDF, Sent moment, format line | Mocks drop features not true |
| 4 Day | Seven steps with true wording (`COPY.md` 6); owner panel as step 6 if Remind is not real | Lines in brackets drop |
| 5 Owner | Own section with Remind | Folded into 4 |
| 6 Record | Wall with a true claim beside it | Wall moves to the close; section cut |
| 7 Costs | Price in EGP, three steps, payment, doors | **Blocks launch** (B3) |
| 8 Records | Provider, region, PDPL line, founders with photos and experience | **Blocks launch** (B1, B2, O19, O26) |
| 9 Questions | Twelve true answers; true gaps in one "not yet" list (silence not allowed) | Founders review launch timing if four or more "not yet" lines (`COPY.md` 11) |
| 10 Close | Faces, handwriting, wall complete | None |

### 12.3 Build order (parallel tracks)

| Week | Build | Research (section 14) | Craft |
| --- | --- | --- | --- |
| 1 | PR A plumbing; PR B sample day and product truth; founders' decision session; Omar's taste session with phone mocks for T1 to T10 | Recruit; first 10 interviews; pricing study starts | Paper wireframe strip at 390 and 1440; brief the illustrator or set up handwriting capture (T8); book the still-life and wall-texture shoot; founder photos |
| 2 | Write Omar's answers into `brand/taste.md`, `FINAL.md`, `mascot-role.md` and the motion README; type and layout tokens; components | Interviews 11 to 20; paired message tests | Shoot day; trade drawings; three Sent-moment levels prototyped (T5) |
| 3 | Hero, sections 3 and 4 (showpieces 1 and 2); template and guide pages | Interviews 21 to 30; price set; copy freeze for hypothesis lines | Wall art direction; DialKit motion pass on a phone |
| 4 | Sections 2, 5, 6, 7, 8, 9, close, footer; `/sample`, `/demo`, `/about`, `/security`, `/privacy`, `/terms`, `/pricing`, `/questions`, `/field` | Moderated test on owners' phones (11.2) | Scoring rounds (12.4) |
| 5 | Fix; launch | Diary study continues (two weeks from week 4) | Final round |

### 12.4 Quality bar for each showpiece (the hill climb)

Each showpiece is built, recorded into Paper as video, scored, critiqued and rebuilt, at least three rounds, until it beats its benchmark on every line. Omar scores the last round on his phone.

| Showpiece | Benchmark it must beat | Scored on (1 to 5 each) |
| --- | --- | --- |
| 1 Try it with the PDF | Granola's home: product UI shown on textured art | Claim in the still; feel of the tap; PDF update clarity; Sent moment; speed on a mid-range Android |
| 2 Day to report | devouringdetails.com's interactive explanations | Every frame readable alone; clock and report in sync; no pin; captions in HTML; calm |
| 3 Owner's evening | The live site's Remind hop (Omar's "best moment") | One gesture; number change; crew restraint; data legibility; reduced-motion end state |
| 4 Wall of days | Linear's full-bleed brand moments | Texture; laying rhythm; label honesty; scale on phone; fits the brand device rules |

Each round: screenshots at 1440 and 390, Omar's taste checklist (BRIEF section 6) re-read and audited, and the list of play moments checked: press states, Try chips, the Sent moment, Remind, NumberFlow, the block's gaze (T1), the close (T10). At most five play moments on the page.

---

## 13. Questions for Omar and the founders

### 13.1 Taste questions for Omar (first; each with two or three phone mocks)

| # | Question | Options | Build default until answered |
| --- | --- | --- | --- |
| T1 | Hero: does the product lead or the character? | A: PDF leads, one block on the wall strip. B: the block big and alive beside the product, as written 2 Dec ("the character leads the website ... Aave or Grok Bot") | Build both; A shown until Omar picks; the five-second test (11.2) breaks a tie |
| T2 | Hero headline | **Revision 3:** two persona rounds picked "Your site engineers send the daily report. You read it by evening." (`COPY.md` 1.2) | That line; the five-second test can still swap in the runner-up |
| T3 | Approved lines as H2s verbatim, with literal lead sentences? | Yes / literal H2s instead | Yes (approved-copy rule) |
| T4 | Where does "Meet the crew." live? | A crew block on `/about` / a small band on home / the crew page later | `/about` |
| T5 | How big is the Sent moment? | Three prototyped levels, all under a second, once per visit | The middle level |
| T6 | Is the wall being laid the one exception to "no staggered entrances"? | Yes / no (the wall appears built) | Yes |
| T7 | Headline type | Plex Sans 600 / Plex Serif / a slab display cut for H1 and close only | Plex Sans 600 |
| T8 | The human art layer | A: founders' handwriting (signature, close, one note). B: a commissioned Egyptian illustrator for trades, still life drawings and the wall. C: both. Plus one mock of the archival-plate option, for a yes or no | C if the budget allows; A at minimum |
| T9 | Home explainer | "The report builds as the day goes" on home (default) / Drag the day on home | Explainer on home; Drag the day on `/field` |
| T10 | The sleeping block at the close ("Site closed for the night") | Keep / no crew at the close | Keep, subject to the T1 test |

### 13.2 Blocking: one decision session with the founders

Ten items, one 45-minute session in week 1, each with a default so the build never waits.

| # | Question | Default |
| --- | --- | --- |
| B1 | Legal name and form, CR, tax card, street address, founding date | Supply before launch |
| B2 | Hosting provider and region; privacy policy (English and Arabic) and terms with a lawyer; **the PDPL basis for any transfer outside Egypt** (cross-border rules need a lawyer's reading; not researched here) | Supply before launch |
| B3 | Price per active site per month in EGP (after the pricing study), VAT wording, monthly term, payment methods, cost of the first 30 days, and what happens to a fixed price if the pound moves (fixed in EGP, or indexed) | A number ships; no number, no launch |
| B4 | A company +20 WhatsApp number, which founder carries it each day, and the hours | Staffed before launch if possible; otherwise a founder's phone, or email only (Omar's brief) |
| B5 | How Field runs and installs (browser link, Android, iPhone, Play Store) | Needed for FAQ 5 and schema |
| B6 | Does the evening PDF ship at launch, by email? | Yes; if not, the hero line changes |
| B7 | The truth-sprint table (12.1): what is true by week 2 | Off until true |
| B8 | Reply time kept 9 times in 10; support hours | "Same working day" in public; one hour internally |
| O6 | No location tracking, ever, as written policy? And how the owner's need to verify is met | Yes; "proof of the work" framing, tested in interviews |
| O7 | Approve the canonical sentence, market line, title, meta and headings (9.4) | As drafted |

### 13.3 Before or soon after launch

| # | Question | Default |
| --- | --- | --- |
| O3 | Founding offer: founders set up, price fixed 12 months (no "say in what we build") | On if B3 allows a fixed price |
| O8 | Support promise wording | From B8 |
| O9 | The format line: "your logo on every page" or "we match your consultant's format" | Whichever is true |
| O12 | Site-count band; are one-site firms a fit? (Mohammed) | "More than one site", "1" kept in the chooser |
| O13, O14 | Week ribbon and seal in the real PDF | Product changes; off the page until built |
| O18 | Cairo one-day site series: which contractor lends a site with written permission, under an invented name, without Alunaut or Argonaut material | Schedule; not a launch blocker |
| O19 | Founder photos on a site or in an office | **Launch blocker** |
| O21 | Next product names, for `/about` only | Not named on home |
| O22 | A disclosed comparison page | Later |
| O23 | The no-call check: can the founders turn one old report (names removed) into a Klarable PDF within [3] working days? | Yes at launch if they can |
| O25 | Register common misspellings of klarable.com? | Omar decides |
| O26 | **One true experience line per founder**, anonymised until the code transfer is signed | Omar writes; launch blocker for section 8 |
| O27 | Self-serve "Start one site free": when can onboarding work without a founder? | After launch |
| O28 | A one-field list signup after the Arabic privacy notice is live? | Off at launch; mailto instead |
| O29 | Weekly or monthly roll-up for owners | Product question; FAQ says the truth |
| O30 | Policy on government and military projects | Omar sets |
| O31 | An `/ar` template page within the English-site rule? | After launch, Omar decides |
| O32 | Let AI training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot) read the site? | Allow; search and assistant crawlers are always allowed (9.8) |

---

## 14. What ten times the resources buys

Revision 1 put buyer voice "first in value" but after the build in time, and deferred all craft. Now research and craft run in parallel with the build from week 1, and both feed the launch page.

### 14.1 Research (weeks 1 to 5, before copy freeze)

1. **25 to 30 scripted interviews** through Mohammed and paid recruiting: owners, PMs, site engineers, technical office and consultants, with a fixed script so answers can be counted. Tests the hypothesis lines ("before anyone asks", owners chasing sites by phone, "records stay with the company"), the tracking stance (C22), the founding offer wording, consultant acceptance (D37) and Arabic.
2. **A pricing study** with 30 or more owners (Van Westendorp price-sensitivity questions plus a simple choice between two price shapes) before B3 sets the EGP price.
3. **Paired message tests** of the four contested lines (tracking, "new", "before anyone asks", the monthly-report line), 30 or more owners each.
4. **A moderated test of the built page** with 8 to 10 owners on their own phones, think-aloud, plus the tests in 11.2.
5. **A two-week diary study**: 3 to 5 engineers fill the real product daily. Measures minutes per report (D21), drop-off and data use (D23). The only honest path to the first number on the page.
6. **One evening shadow** of a site engineer from 18:00 until the report is sent, and three to five real blank templates from contractors and consultancies.
7. **A consultant-format library.** If most formats share a shape, "matches your consultant's format" becomes a true line and a product feature.
8. **Pilot measurement** agreed with the first companies from day one (minutes per report, reports sent by evening, owner opens, consent to publish).

### 14.2 Product levers that change the page

1. **Arabic in, English out**, the strongest line in the region if built (2.3 point 4).
2. **No-install access** from a link, if technically sound, answers Opteam's pitch without claiming "no app" falsely.
3. **Remind, versions, export, find any day** in the two-week sprint.
4. **A weekly owner roll-up** (D29).
5. **WhatsApp into the report** (the engineer forwards photos or notes from WhatsApp into the day's report), if the founders choose it; it would answer "just use WhatsApp" with the product, not the words.

### 14.3 Craft (launch blockers marked)

1. **Founder photos** (launch blocker).
2. **The still life and the wall texture**, one shoot day (launch blocker).
3. **The handmade layer** (T8): founder handwriting at minimum (launch blocker), a commissioned Egyptian illustrator if the budget allows, credited, process filmed.
4. **Four showpieces at the quality bar** in 12.4, with a DialKit motion pass Omar tunes by feel on a phone.
5. **The Cairo one-day site series and a 60-second film** of the same day with the real app (after launch unless a site says yes early).
6. **A paid site engineer** as standing accuracy reviewer.

### 14.4 Search assets at launch

The reference daily site report format and the "what is" guide ship at launch (section 10); the original study follows the interviews.

---

## 15. Sources

Ratings follow the scale at the top. "Not re-checked" means no track could re-open it this week.

### Re-fetched this week

- Google Search Central, Minimize A/B testing impact in Google Search (fetched for revision 3): https://developers.google.com/search/docs/crawling-indexing/website-testing (Strong)
- Evan Miller, How Not To Run an A/B Test (fetched for revision 3): https://www.evanmiller.org/how-not-to-run-an-ab-test.html (Moderate)
- Google, AI optimization guide (quotes verified): https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (Strong for what Google says)
- Google, Control how your content is used for generative AI: https://developers.google.com/search/docs/fundamentals/gen-ai-controls (Strong as a statement; the `data-nosnippet` reading is ambiguous: C11)
- Google, Attribution and factuality in Search generative AI features: https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality (Strong)
- Google Search Central documentation updates: https://developers.google.com/search/updates
- Google, Snippets and "read more" deep links: https://developers.google.com/search/docs/appearance/snippet (Strong, for that feature only)
- Opteam home page ("Turn your WhatsApp chats into daily reports"; "Start free trial"; "Arabic included"): https://opteam.ai/
- Fieldwire pricing ($0 Basic plan): https://www.fieldwire.com/pricing/
- PlanRadar UAE pricing ($32, $107, $159 per user per month; 30-day trial, no card): https://www.planradar.com/ae-en/pricing/
- Raken daily reports ("automated email notifications"): https://www.rakenapp.com/features/daily-reports
- Granola home page: https://www.granola.ai/ and Ragged Edge, Granola brand case: https://raggededge.com/partnerships/granola (reference for craft, not evidence of conversion)
- NN/g, Concise, scannable and objective (124% combined, 58% concise; 1997): https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/ (Moderate)
- NN/g, Beyond Blue Links: Making Clickable Elements Recognizable (2015): https://www.nngroup.com/articles/clickable-elements/ (Moderate)
- NN/g, First Impressions Matter: https://www.nngroup.com/articles/first-impressions-human-automaticity/ (Moderate; aesthetics, not credibility)
- NN/g, How Long Do Users Stay on Web Pages?: https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/ (Moderate)
- Tversky, Morrison and Bétrancourt 2002, Animation: can it facilitate?: https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf (Moderate; review, learning context)
- Méndez and Such, CHI 2026: https://arxiv.org/html/2603.04367 (Moderate; one study, privacy policies)
- Nightingale and Farid 2022, PNAS: https://pmc.ncbi.nlm.nih.gov/articles/PMC8872790 (Strong for "people cannot tell"; no "scandal" finding)
- Conversion Rate Experts, StatusCake: https://conversion-rate-experts.com/statuscake-landing-page-win-report/ (Weak; one case, no sample size)
- HBR 2022, Stop losing sales to customer indecision (Dixon and McKenna): https://hbr.org/2022/06/stop-losing-sales-to-customer-indecision (Moderate; vendor data from US sales calls)

### From the plans and judges (fetched there)

- Microsoft Advertising, Optimizing your content for inclusion in AI search answers (Oct 2025): https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers (Moderate; the platform's advice, in a blog)
- Google, Site names: https://developers.google.com/search/docs/appearance/site-names (Strong)
- Google, Organization structured data: https://developers.google.com/search/docs/appearance/structured-data/organization (Strong)
- Google, Software app structured data: https://developers.google.com/search/docs/appearance/structured-data/software-app (Strong)
- Google, Robots meta tag and data-nosnippet: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag (Strong)
- Google, Creating helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content (Strong)
- Stanford Web Credibility Guidelines (2002): https://credibility.stanford.edu/guidelines/index.html (Moderate, dated)
- NN/g, Trustworthiness in Web Design; FAQs Still Deliver Great Value; Accordions on Desktop; Sticky headers; Top 10 Guidelines for Homepage Usability; About Us information; Photos as Web Content; State the Price; Tagline Blues; Scrolljacking 101 (all Moderate: expert guidance from usability studies)
- GitHub brand, Mascots: https://brand.github.com/graphic-elements/mascots (practice)
- xAI, Designing Grok Bot: https://grok.com/news/designing-grok-bot (practice; Omar's reference)
- W3C, WCAG 2.2 SC 2.5.7: https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html (Strong, standard)
- MDN, animation-timeline: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline
- Aisch, vis4.net (about 85% of NYT readers did not click; a talk about news graphics): Weak for B2B
- Höffler and Leutner 2007 meta-analysis: https://www.leibniz-ipn.de/en/research/publications/instructional-animation-versus-static-pictures-a-meta-analysis (Strong for instructional animation; not used for the wall)

### Carried from the BRIEF, not re-checked this week

Gartner rep-free (67%) and buying-group research (Weak for this buyer); Chili Piper mid-market benchmark (Weak for this buyer); HBR 2011, Oldroyd and others (paywalled, Weak here); O'Keefe and Eisend two-sided message meta-analyses (Strong); Procore How We Build Now MENA 2023 (Moderate); A&O Shearman on Egypt PDPL (Moderate until a lawyer confirms); World Bank Enterprise Survey Egypt 2020 (Moderate); TrustRadius 2026 (Moderate); Profound (Moderate); Ahrefs (Weak to Moderate); C-SEO Bench, NeurIPS 2025 (Strong); Lindgaard 2006; web.dev LCP (Strong); SCL Delay and Disruption Protocol (for the guide). **Removed:** Ein-Gar, Shiv and Tormala 2012 (the blemishing effect reverses under careful decisions, per Stanford GSB's summary, so it does not fit this buyer); Romaniuk (never read); *Walter Lilly v Mackay* (English delay law; not for home).

### Internal

`docs/landing/BRIEF.md`; `docs/landing/plans/plan-1.md` to `plan-5.md`; `docs/landing/judging/*.md` (including the three red teams); `docs/landing/synthesis/*.md`; `docs/landing/research/buyers/u3-records-claims.md` (FIDIC chain), `u5-personas-jtbd.md` (O7), `g12-egypt-engineer-voice.md`; `docs/landing/research/competitors/k4-mena.md`; `docs/landing/research/taste/t4-current-audit.md`; `brand/FINAL.md`, `brand/taste.md`, `brand/handoff/copy/approved-copy.md`, `brand/system/mascot-role.md`.

Limit, said once: no live search result or AI answer has been observed for Klarable, and no Egyptian or Gulf buyer has been heard in their own words. The web-search budget was spent before this revision, so no new sources were searched; one new page (NN/g clickable elements) was fetched directly. Egypt's PDPL cross-border rules were not researched and go to a lawyer (B2).

---

## 16. Changelog: red-team attacks accepted and rejected

Sources: CR = competitor red team (`judging/strategy-red-team.md`), BR = behavioural red team (`judging/strategy-redteam-behavioural.md`), OR = Omar red team (`judging/strategy-red-team-omar.md`).

### 16.1 Accepted and fixed

| Attack | Fix in revision 2 | Where |
| --- | --- | --- |
| CR A1: the only way in is a founder call; rivals offer free plans and trials | Four doors: demo, staffed WhatsApp, the no-call week check, the free format; self-serve trial when onboarding works (O27); the page says why setup starts with a person | 1.8, 6.7, 7.1 |
| CR A2: no answer to Opteam's "no app"; D05 unanswered; O20 open | Install answer is a blocker (B5) with FAQ 1 and step 1; D05 rewritten; "records stay with the company" loss frame; no false "no app" claim; WhatsApp-into-report as a product lever | 6.4, 6.9, 8, 13.2, 14.2 |
| CR A3: every promise rests on two founders; D14 answered with the risk; founding offer off | D14 now answered with export, read-only period, registered company and experience; founding offer on if a fixed price is possible; support via WhatsApp with stated hours | 6.8, 8, 13.3 |
| CR A6: mocks show unconfirmed features; "signed" undefined next to payment claims | Product-truth table drives every mock; rough-to-clean out of the hero; ribbon and seal off until built; "signed" defined and kept away from payment and claims; "sent by" by default | 5.2, 6.1, 6.6 |
| CR, BR, OR: sample day dated today but "Sent 17:42"; "4 of 5" at all hours; fixed 24°C | Sample always shows the last completed working day; CI fails on any future time; temperature dropped | 5.1 |
| CR A4, BR 2.4: pricing section with no number | Price in EGP is a launch blocker after a pricing study; heading ships only with a number | 6.7, 13.2 B3, 14.1 |
| CR A5, OR 8.2: English-only gives up Arabic search and the Arabic pitch | Cost stated plainly; Arabic FAQ answered directly; Arabic in, English out raised to a product lever; Arabic WhatsApp and `/ar` template as decisions | 9.2, 6.9, 14.2 |
| CR A7: evening-PDF white space is wording, Raken already emails | Positioning rebuilt on what a rival cannot copy quickly; Raken acknowledged | 2.3 |
| CR A8, A9: offline dropped if unknown; hosting and PDPL not objections | Silence is banned: "not yet" said plainly; data location and PDPL transfer are a FAQ row and a blocker | 6.9, 8.2 D30, 13.2 B2 |
| CR A10, BR 1.1: crew in the hero; "kids' app" called measured | "Measured" relabelled Hypothesis (one AI audit); crew in hero is taste call T1 with both variants tested on 15 owners | 4 C7, 6.1, 11.2, 13.1 |
| Evidence inflation (CR 3, BR 1.3 to 1.13): Microsoft blog, C11, C10, StatusCake, Chili Piper, HBR, Gartner, Romaniuk, World Bank, Méndez, Tversky, Höffler, Nightingale, NN/g, Stanford, 124% | Every label re-rated to the doc's own scale; Romaniuk and Walter Lilly removed; 124% corrected to combined, 58% concise; Höffler no longer cited for the wall; Nightingale for detection only; World Bank used for billing shape, not the ladder; HBR sets a one-hour internal target | Throughout; 15 |
| BR 1.2: Ein-Gar blemishing effect misapplied | Removed; D14 rests on two-sided refutation (Strong) with concrete risk removers | 1.14, 8, 15 |
| BR 1.6: 50 ms merges aesthetics and credibility | Hero job split: well made in 50 ms, trust in the first screen; 10 s trust question added | 6.1, 11.2 |
| CR 4, BR 3, OR 7: missing objections | 24 new rows (D22 to D45), eight FAQ items rebuilt from them | 8.2, 6.9 |
| CR 5: at launch, sections thin while art stays | Truth sprint turns `CONFIRM`s into tasks; collapse rules (section 5 folds into 4; the wall never runs without a claim); section 3 "Today" cut until interviews give a real line | 12.1, 12.2, 6.5, 6.6 |
| CR 7.1 to 7.3, OR 8.3: "in Egypt" locked into the canonical sentence; trading and rental left out; title, sentence and meta disagree | New canonical sentence with the company's audience words; market line separate; "same words" rule made precise with allowed short forms | 2.1, 9.3, 9.6 |
| CR 7.4: Klarna confusion untouched | Off-page plan: entity consistency, pronunciation on `/about`, brand-query watch, misspelling decision | 2.6 |
| CR 8, BR 4.1: email-only in a WhatsApp market; pooled calendar on US data; no engineer path; no capture | WhatsApp a launch blocker; calendar rated Weak and kept as one row with channel tracking; "send to your boss or partner"; free format and mailto "tell me when" for the not-ready | 7.1, 7.4, 11.5 |
| CR 10: ten blockers, heavy CI, unreachable thresholds, interviews last | Blockers decided in one session with defaults; CI split into PR-blocking and nightly; `sameAs` accepts 999 and 403; flat thresholds replaced; interviews in weeks 1 to 3 before copy freeze | 13.2, 9.5, 9.7, 11.3, 12.3 |
| CR 11, OR 5.8: gendered copy, no women, internal metaphors, slogan H2 | "Their" and plurals; Eng. Nour and Eng. Mariam in the sample; no copy explains the string line; section 7's colon H2 replaced by the approved line verbatim (T3) | 3, 5.1, footer, 6.6 |
| CR 2.8, BR 1.16, OR 5.6: "five places", "Photos lose their date" | Removed with section 3 | 6 |
| CR 2.11: two rules for the reply promise | One rule: "same working day" in public, one hour internally | 7.5 |
| CR 2.12, OR 8.4: empty directory profiles | Only after three real reviews can be invited | 9.9 |
| CR 6.1 to 6.4: hero ambiguity, repetition, optimistic budget, names | Headline candidates avoid "your phone"; one hero line; budget recomputed and flagged unmeasured with a CI check at 360 px; names moved from hero microcopy to the chooser and close | 6.1 |
| CR 6.5, OR 6.10: dwell-to-play mostly unseen | Cut | 4 C4, 6.1 |
| CR 6.6, OR 6.8: method note under every mock | One per screen at most, plus one page note | 5.3 |
| CR 8.5, BR 4.6: "bring your site engineer" on the button path | Moved to the confirmation message | 7.4 |
| CR 9.2, OR 8.1: ranking pages ship after launch | Template and "what is" guide move to launch | 10 |
| CR 9.4: `availableLanguage` includes "ar" by default | Default `["en"]` | 9.7 |
| CR 9.6: day-90 targets with no baseline | Prompt-panel method defined; targets set after baseline | 11.6 |
| CR 9.7, OR 8.5: thin regional off-site plan | Egyptian media, syndicate, universities, Arabic video and groups added | 9.9 |
| BR 1.15: World Bank stat used for the ladder | Ladder labelled Hypothesis; stat used for billing | 7.3, 6.7 |
| BR 2.2: "not for one-site firms" vs "1 site" option | "Not for" line softened; "1" kept; market question to Mohammed | 6.2, O12 |
| BR 2.3, 3.1: tracking decided for the engineer; "is the report true?" missing | C22: proof of the work framing; D41; tested in interviews | 4, 6.4, 8 |
| BR 2.6: flat 30% cut rule | Replaced by position-curve and booker-reach comparison | 11.3 |
| BR 3.2 to 3.5, 3.8: pilot cost, engineer leaves, EGP devaluation, consultant acceptance, shutdown export | D38, D26, D39, D37, D40 and B3 | 8.2, 13.2 |
| BR 4.2: founders' expertise missing | One experience line each (O26), a launch blocker for section 8 | 6.8 |
| BR 4.3 to 4.5: Try-it affordance, wall as traction, sample as real | Visible Try chips; label inside the wall art; three tests with bars | 5.3, 6.6, 11.2 |
| BR 4.7: "a say in what we build" signals unfinished | Removed from the founding offer | 6.7, O3 |
| BR 4.8: English-second-language readers | Added as a test | 11.2 |
| BR 5.1: section 7 lead near "get paid faster"; English case law | Lead rewritten around the FIDIC chain (daily report, monthly progress report, payment statement); Walter Lilly dropped | 6.6 |
| BR 5.3: "Fits with what you have" is filler | Moved to `/questions` | 6.2 |
| BR 5.5: 10x bar too low | 25 to 30 interviews, pricing study, paired tests, moderated test, diary study | 14.1 |
| OR 1, 2.2 to 2.6: wrapping up early; craft deferred; showpieces shrank; small celebration; no hill climb | Real art as launch blockers; four named showpieces with benchmarks, rubric and minimum rounds; Sent moment size is T5 with three prototypes; craft runs in parallel from week 1 | 1.6, 1.7, 5.7, 12.3, 12.4, 14.3 |
| OR 2.1, 6.3: scroll explainer lost; hands-on proof too late | Explainer restored as section 4 (T9); Try-it moved up to screen 3 | 6.3, 6.4 |
| OR 3.1 to 3.7: no handmade layer; product on grey; type without character; flat wall; generic coded pile; play undefined; archival plate ruled off | Handmade layer (T8); product on photo and drawing stages; type as T7; wall art direction; coded pile replaced by a photographed still life; play moments listed and capped at five; archival plate mock put to Omar | 5.4, 5.5, 5.7, 6.6, 12.4, 13.1 |
| OR 4.1 to 4.6: taste calls ruled not asked | T1 to T10; image reveal used once | 13.1, 5.6 |
| OR 5.1, 5.2: approved lines rewritten; hero headline invented | Approved lines verbatim; headline is a marked placeholder with candidates for Omar | 6.1, 6.5, 6.6, 9.4 |
| OR 5.3 to 5.5: repetition; FAQ echoes body | Hero says each thing once; risk line, WhatsApp line and founder names each have one home; FAQ holds only new answers | 6, 6.9 |
| OR 5.9: Aconex name-drop | Removed | 6.2 |
| OR 6.1, 6.2, 6.4, 6.6, 6.7, 6.9: same grey container; text wall after hero; button row; 12 px; hero overload; no layout system | Stage sequence with one grey panel; Who band of one line plus drawings; button alone on its row; 13 px floor; hero is one object (phone moved to section 3); grid, spacing, radius and ratios specified | 5.4, 5.5, 6.1, 6.2, 6.10 |
| OR 6.5: empty slots | Bracketed facts in section 8 are launch blockers | 12.2 |
| OR 9.1, 9.2: unreadable on a phone; no picture | One-screen summary up front; phone wireframe; Paper strip as first design deliverable; label glossary in Appendix A | 0, 6.0, 12.3 |
| OR 9.3: HTML budget conflict | One budget: 60 KB gzipped, first screen in the first 14.6 KB | 9.5 |
| OR 9.4: brand files updated after the build | Omar's answers go into the brand files in week 2, before section builds | 12.3 |

### 16.2 Rejected or only partly accepted, with reasons

| Attack | Decision | Reason |
| --- | --- | --- |
| CR A1 in full: offer a self-serve free plan at launch like Fieldwire | **Partly.** No self-serve trial at launch | The product's onboarding needs a founder today, and a trial that strands engineers would cost more trust than it wins. The no-call week check, WhatsApp and the sample cover buyers who will not call; self-serve comes with O27. Gartner's rep-free data that would argue harder for self-serve is Weak for this buyer (C21) |
| CR A10 in full: take the block out of the hero | **Not decided by us** | Omar's recorded 2 Dec words say the character leads (`brand/taste.md`); the "kids' app" evidence is one AI audit. Both variants are built and tested on 15 owners (T1); Omar decides |
| CR 6.4: founder names in the hero are a cost | **Partly.** Names moved out of the hero microcopy, kept at the chooser and close | With zero customers, named people are among the few true trust signals (Stanford, Moderate); they belong where the visitor is about to act |
| CR 7.4: tackle Klarna on the page | **Rejected on the page; accepted off it** | Writing "Klarna" on the page ties the two names in every index and invites trademark trouble. The fix is entity consistency and brand-query monitoring (2.6) |
| CR 9.5: FAQPage schema is pointless | **Accepted, for a different reason** | Dropped because Google says no special markup is needed and the rich result is gone, not because it harms |
| CR 11 and OR: the string line in the footer is an internal metaphor | **Partly.** No copy explains it; the visual stays | It is a brand device, not a message; a visitor who does not decode it loses nothing |
| CR 11: the sleeping block reads as a toy | **Put to Omar (T10)** | A taste call; the five-second test will show if the crew reads as a toy |
| CR 8.4: a 30-minute demo is a big ask; offer 10 minutes | **Rejected for now** | No evidence on Egyptian owners either way; the WhatsApp door gives a lighter first step. The interviews ask about call length |
| CR 10.4: pre-launch tests need recruiting that has not happened | **Accepted as a risk, not a reason to drop tests** | Recruiting starts in week 1 with paid recruiting, alongside the interviews; if it slips, launch waits for at least the five-second and moderated tests |
| CR 2.9: excluding one-site firms is a guess | **Partly.** Softened and kept in the chooser | Saying who it is not for is a credibility signal (NN/g, Moderate); the hard cut is now Mohammed's market call (O12) |
| BR 2.5, OR 5.1 tension: approved lines verbatim vs literal H2s | **Approved lines win, with literal leads; Omar confirms in T3** | The approved-copy file says "use these verbatim" (Omar outranks research on taste); the lead sentences give machines and skimmers the literal claim |
| BR 5.4: section 6 H2 presupposes a behaviour | **Kept, gated** | It is Omar's approved line; the interviews test the behaviour before copy freeze, and the literal fallback is ready |
| OR 2.3: Cairo site photo day as a launch blocker | **Partly.** The still life, wall texture and founder photos are blockers; the site day is not | A real site needs a contractor's written permission and must avoid Alunaut and Argonaut material; launch should not depend on a third party. The other three need no permission |
| OR 3.3: type has no character | **Put to Omar (T7)**, Plex Sans stays the default | `brand/FINAL.md` sets stock Plex and shelves Klarable Sans; changing it is a brand decision, not a page decision |
| OR 6.2: cut "Who it's for" into two lines under the hero | **Partly.** It stays a short band after the hero, with drawings | Assistants and buyers need an explicit fit statement (buyers s5.1, Moderate); a band of one line plus art avoids the text wall without losing it |
| Several CR and BR items on CI weight | **Partly.** Gates kept, tiered | The gates protect truth (sample, product truth, fence) and speed; only slow checks moved to nightly |

### 16.3 Revision 3: what the persona rounds on the copy changed

Source: the 10 persona reads of the merged copy, round 1 and round 2 (`COPY.md` sections 1, 2, 16, 18).

| Change | Why | Where |
| --- | --- | --- |
| Hero H1 final; runner-up named for testing | Round 2 Borda: 45 against 41; the winner says who writes and who reads | 2.2, 6.1, 11.1, 11.2, 13.1 T2 |
| Hero sub names the engineer and the phone | 9 of 10 flagged the passive sub | 2.2 |
| Status line "Available in Egypt now"; risk strip under the hero | "Taking" read oddly; the MEP owner said the risk line does more than the headline | 6.1 |
| Second action next to every primary button | WhatsApp or a phone call is how Egyptian and Gulf buyers start | 7.1 |
| Equipment rental off the home page and chooser | The product does not serve rental yet | 6.2, 10 |
| Gulf line says "Egypt only today" | A mailto asking permission read as no; a plain line is quotable | 6.2 |
| FAQ: 12 questions and one grouped "not yet" block | Five separate "Not yet" answers read as an unfinished product; the consultant and dispute questions were asked twice | 6.9 |
| `/ar` and trade pages move up | The main market searches in Arabic; trade pages are where a new domain can rank | 10 |
| Title 57 characters; no "fill in the day" on machine surfaces; `#your-data` anchor | Search engine and AI assistant reads | 9.3 (via `COPY.md` 14.2) |
| Location on photos is a founder decision (O6) | The MEP owner and the consultant want it as a sign the report came from site; the engineer reads it as tracking | 13.2 O6 (via `COPY.md` 16) |

Not changed: the price stays in EGP and Egypt stays the only market; the claim words stay banned in the record section (the dispute question answers without overclaiming); "by evening" stays in the H1.

---

## Appendix A: labels used in this file

- **C1 to C22**: conflicts settled (section 4). **D01 to D45**: buyer doubts (section 8). **T1 to T10**: taste questions for Omar (13.1). **B1 to B8, O-numbers**: questions for the founders (13.2, 13.3).
- **Plans 1 to 5**: `docs/landing/plans/`. **Judges**: `docs/landing/judging/`. **BRIEF rules (R-numbers)**: `docs/landing/BRIEF.md`.
- **t3, t4**: taste research files in `research/taste/`. **u3, u5, g12**: buyer research files. **k4, k6**: competitor research files.
- **`CONFIRM`**: a feature or promise that stays off the page until the founders confirm it is true end to end.
- **Sky block**: the one light-blue block in the brand's wall device; it always marks the latest day.
- **Showpiece**: one of the four hands-on or moving demos held to the quality bar in 12.4.
