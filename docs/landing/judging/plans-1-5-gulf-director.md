# Plans 1 to 5, judged by a skeptical Gulf project director

Written 4 Dec 2026. All five plans read in full (`docs/landing/plans/plan-1.md` to `plan-5.md`), checked against `docs/landing/BRIEF.md`.

The lens: I run delivery for a mid-size contractor with sites in Riyadh, Dubai and Cairo. I have sat through about 20 software demos this year. I skim. I have been burned by tools my engineers dropped in week three. I want three things in ten seconds: is this for a company like mine, will my people really use it, and who else trusts it. Where Klarable's Egypt-first strategy rightly limits what the page can say to me, I say so and do not mark it down twice.

Research limit, said once: the shared web-search budget for this run was spent before this track started. New checks below come from direct fetches of primary pages only. I could not fetch the Saudi PDPL text (SDAIA returned "Request Rejected"), so Gulf data-residency points below are my judgment as the buyer, not cited fact.

---

## 1. The verdict in eight lines

1. **These are not five plans. They are one plan in five jackets.** The same H1, title tag, meta description, definition line, CTA label, chooser, FAQ list (same 8 questions, same order), close headline, footer and JSON-LD. Roughly 80% of the H2s are word-for-word identical. The "angles" change the garnish, not the meal.
2. **That shared core is good.** The H1 "Every site's daily report, on your phone by evening." plus the definition line passes my ten-second test. The evening PDF as the honest stand-in for logos is the right idea. Open pricing logic is rare and earns respect.
3. **The shared core also has the same holes, so all five fail the same questions.** My consultant's format. Arabic for my foremen. Offline on a basement slab. Where my data sits. How long one report takes. Every plan parks each of these in a `[bracket]` or a `CONFIRM`.
4. **The definition line says "in Egypt". To a Gulf director that reads "not for you", and I close the tab.** Fine for the Egypt-first launch, but no plan gives the Gulf visitor a single honest door.
5. **Half of each page depends on features that may not exist.** Remind, find any day, locked versions, photo timestamps, no-account sharing, roll-up for payment claims. If the product cannot do them at launch, every plan collapses to hero, Try it, PDF, pricing, founders. Only plan 4 designs that collapse on purpose.
6. **Best single plan to build from: plan 3 (search and trust), with plan 1's conversion mechanics and plan 4's demo contract grafted in.** Plan 3 is the only one that starts from how real visitors arrive, and the only one that treats "who it is not for" as a full section.
7. **Riskiest plan: plan 5.** "Meet the crew." on a contractor's homepage is the exact failure the live hero already showed ("a kids' app, a game, or a design tool"). It also has the most art dependencies.
8. **"10x the resources" was answered with more polish, not more substance.** The 10x lists buy photo shoots, illustrators and films. None buys the things that would actually move me: real engineer interviews quoted with consent, a consultant-format library, an Arabic-in, English-out PDF, a measured minutes-per-report number from a pilot.

---

## 2. Scores

Scale 1 to 10. Harsh: 7 means "I would book a call", 9 means "best I have seen this year".

| Plan | Clarity | Conversion | Branding | SEO and AI | Feasibility | Mean |
| --- | --- | --- | --- | --- | --- | --- |
| 1 Conversion first | 7 | 8 | 6 | 6 | 7 | 6.8 |
| 2 Story first ("one site, one day") | 7 | 6 | 7 | 6 | 5 | 6.2 |
| 3 Search and trust first | 8 | 7 | 5 | 9 | 8 | 7.4 |
| 4 Demonstration first | 6 | 6 | 8 | 7 | 4 | 6.2 |
| 5 Brand first (wall and crew) | 5 | 5 | 7 | 6 | 5 | 5.6 |

---

## 3. Plan by plan

### Plan 1: conversion first (6.8)

**What works.**
- The objection ledger (D01 to D16) is the only real design rule across all five plans. "No section exists that does not own at least one doubt" is a test you can run on any future addition. Measurement is wired to it (`faq_open{id}`, `pricing_view`, "What almost stopped you from booking?").
- The chooser line "Bring your site engineer if you can. And tell us about one real site: we'll show you its report." This is the best sentence in all five plans. It turns a sales call into a fit check and defuses my biggest fear (engineers who will not use it).
- "Pricing" in the nav from the first second, and pricing before founders. Correct.
- The verified schema note: Google requires a price and a rating or review for the software-app rich result, so the `SoftwareApplication` node is an entity stub only. Correct, and saves someone a wasted afternoon.
- "Send this page to your partner" share rung. Cheap, measured, fits how decisions really get made between partners.

**What fails.**
- Seven CTA placements on a page with no proof is a lot of asking. Each one is justified, but the cumulative feel to a director who has seen 20 vendors is "salesy startup".
- The fit strip "2 to 20 active sites" is a guess in brackets. If the number is wrong, it disqualifies the very buyers you want. It needs Mohammed's interviews first.
- Branding is the weakest of the five: the plan is correct but it reads like a checklist. Nothing here would make me remember Klarable tomorrow.
- SEO is the BRIEF's default and nothing more. No thought about how a visitor lands mid-page from a snippet or an AI answer.
- Fit strip line "No training day needed" is a claim I would test on the call and probably catch.

### Plan 2: story first, one site, one day (6.2)

**What works.**
- It caught the most embarrassing live bug: Tower B shows 17, 26 and 46 people in three different files. One `sample-day.ts` with a CI check is mandatory, whichever plan wins. Plans 1, 3 and 5 still quote 46 people while plans 2 and 4 use 26; the plans themselves disagree.
- "Start at the end": the hero is the evening PDF, the scroll explains how it got there. That is the correct fix for the known failure of story pages.
- The story comprehension test ("retell the day in your own words"; if they retell the crew or the art, cut the art) is a real test, not a vanity one.
- Honest about evidence: it says it could not read van Laer's effect sizes and does not quote any.

**What fails.**
- "Before 7 am, yesterday is still in five places." is cute. I had to read it twice. The plain alternative is better and the plan knows it.
- The clock in the phone's status bar stepping from 07:10 to 16:30 is invisible to a skimmer. Nobody notices a status-bar clock. It is a designer's delight, not a buyer's.
- Feasibility is weak. The "10x" centrepiece is a commissioned five-frame photo series at a real Cairo site with written contractor permission. That is weeks of scheduling, and the plan's rhythm-break band depends on it.
- Conversion is soft: the story order pushes the price to section 8 of 10. A story keeps me reading; it does not make me book.
- The growth line "A CRM and a technical-office app come next" conflicts with FINAL.md ("not for the website yet"). The plan flags it, but every plan except 5 tries to sneak a product roadmap in somewhere.

### Plan 3: search and trust first (7.4)

**What works.**
- It starts from six real arrival paths (brand search, AI answer, category search, template search, WhatsApp forward, procurement check) and gives each one a landing spot. No other plan thinks about the visitor who lands mid-page.
- The lead-sentence rule: every H2 is followed by one self-contained sentence under 150 characters with a concrete subject, checked by script. Backed by Microsoft Advertising's guidance on AI answers ("self-contained" sentences; "Don't hide important answers in tabs or expandable menus").
- One entity record (`entity.ts`) feeding the page, schema, `llms.txt`, OG and LinkedIn, diffed in CI. That is how you stop five surfaces drifting.
- "Who it's for" as a full section, including "Not for: if you run one site and visit it every day" and "fits with what you have: Keep WhatsApp for talking. Your accountant keeps his system. Your planner keeps Primavera." This is the only place in all five plans that talks to me like a peer. A vendor who says who he is not for gets my respect.
- "How did you hear about us?" with a "ChatGPT or another AI assistant" option. The only first-party way to measure AI referrals. Free.
- `WebSite.alternateName: ["klarable.com"]` against the Klarna confusion. Cheap, correct (Google site-names doc).
- `/pricing` and `/questions` as their own URLs.

**What fails.**
- Branding is the weakest after plan 1. The plan says craft goes into "product objects, the type and one living block" and then spends almost no words on craft. Omar's first goal is branding. This plan treats it as a side effect.
- The `data-nosnippet` fence is clever but oversold. Google's robots-meta page (fetched today) lists `data-nosnippet` as valid on `span`, `div` and `section` and says the page-level `nosnippet` rule blocks AI Overviews and AI Mode. The `data-nosnippet` section itself says nothing about AI features. The plan admits this is a hypothesis; good. It must stay labelled that way.
- The H2 "Today, a site's day is spread across WhatsApp groups, voice notes and a sheet written at night." is 17 words. Too long for a heading; breaks the BRIEF's own 15-word rule.
- Folding the owner's evening into step 3 of "How it works" buries the strongest owner moment (Remind) inside a list.
- "Klarable Sales and Klarable Office" in the footer names unbuilt products. To me, that reads as a roadmap slide. Remove.

### Plan 4: demonstration first (6.2)

**What works.**
- The still-first contract is the most important engineering rule in any of the plans. "Most visitors will never touch a demo", so every demo's server-rendered default state must make the claim on its own. Backed by Gregor Aisch (fetched today): "the 85% of readers didn't ignore the graphic, they just didn't click the button", and "If some information is crucial, don't make the user click or hover to see it." Moderate evidence, but it is the right rule.
- The step list is the control, the keyboard path and the crawlable text at once. Elegant, and correct about Google ("Google Search does not interact with your page").
- Every demo names its honest fallback if a feature is `CONFIRM`. The only plan that designs for the product being less finished than the page.
- "Who sees what" permissions panel. Data is the region's top stated barrier (Procore MENA 2023). Showing the rules beats promising them. The plan rightly says "no demo is better than a demo that implies permissions we do not have."
- Demo-aware CTA tagging (`data-demo="try-sent"` passed into the calendar subject) and shareable demo states in the URL. Both cheap and smart.
- WCAG 2.5.7 handled properly: every drag has a tap alternative.

**What fails.**
- Eight demos is too many for two founders shipping a product at the same time. 30 KB and about 100 DOM nodes each, a commissioned site drawing, a paid engineer reviewer. Feasibility is the lowest of the five.
- "Drag the day" is a toy to me. A dial from 06:30 to 18:30 over a line drawing of a crane is beautiful and I will play with it once. It does not answer any question I have. Omar loved Alunaut's sun dial because the sun really moves shadows on a facade; here time does not change the product, it only reveals list items.
- The owner's-evening slider (16:00 to 21:00) is a second time dial on the same page. Two dials, two segmented controls, one signature pad: the page becomes a playground.
- Clarity drops because every section asks me to do something before I understand it. A skimmer sees controls, not claims.

### Plan 5: brand first, wall and crew (5.6)

**What works.**
- The brand linkage test, 24 hours later ("what do you remember about how it looked?", then show the masked wall and masked block). The only plan that measures whether the brand is doing its job. Smart, cheap.
- The week ribbon printed in the real PDF header, so the brand travels inside every report an owner forwards. Best brand idea in all five plans, because it lives in the product, not on the website.
- The Friday caption: "Friday is the rest day in Egypt. Thursday's reports below." One line that says "we know your week." (Checked: 4 Dec 2026 is a Friday, so the example is right.)
- The only plan that shows Riyadh and Dubai sites with their own work weeks in the owner panel. The only nod to me as a Gulf buyer.
- The count wall drawn as one SVG path per tone, not 214 nodes. Good engineering.
- One Sky per view as a CI audit.

**What fails.**
- "Meet the crew." on a contractor homepage. Four coloured blocks with eyes, named "Counts who's on site", "Plans tomorrow". I am 55, I run a 40-million-dollar project, and this is the moment I decide you are a toy. The live hero already failed this test. GitHub's own mascot rules, which the plan cites, say "Don't use mascots for serious topics." Site records are a serious topic.
- Five crew moments (awake, sent, reminded, introduced, asleep) is more crew than the brand file allows ("one crew moment per page"). The plan overrides the brand file with one Omar quote from 2 Dec, then cites his later "unclear and mascot-focused" verdict. It is arguing with its own evidence.
- "Tower B is on day 214 of 540: that's 214 reports, one block each." An invented number in the main copy. Labelled, but plain-sentence fake numbers are exactly what an AI answer will quote back as fact. Plan 3's fence is needed here more than anywhere.
- The owner panel says "Riyadh sends on its own week. Dubai is resting today." while the market line says Egypt first. Mixed signal: either you serve the Gulf or you do not.
- The archival 1846 account book is on by default. A museum plate on a contractor's page reads as a design agency's taste, not the buyer's.
- The progress course in the nav, on by default, with its own Sky rules and hide-over-hero logic. Complexity for a decoration.

---

## 4. What all five miss (the director's questions nobody answers)

These are the questions I ask in the first five minutes of every vendor call. If the page answered them, I would book.

1. **"Will it match my consultant's format?"** In the Gulf, the Engineer (the consultant) usually dictates the daily report format, and under FIDIC-style contracts the contractor's daily records of personnel and equipment are a contract duty (my reading of FIDIC 2017 Sub-Clause 6.10; not re-checked this session). Every plan puts this in a bracket or holds it for `/field`. It should be one plain line near the PDF: either "Your consultant's format, set up for you" or "Our format, and here is why consultants accept it". Pick the true one and say it.
2. **"Can my foremen write in Arabic?"** All five are English only, and Arabic input is held until true (BRIEF claims register). Right to hold it. But the page should say plainly what is true today: "The report is in English. Arabic input is [coming / not planned]." Silence reads as "no".
3. **"How long does one report take?"** Bracketed everywhere until measured. Right. But no plan makes measuring it the top priority. The BRIEF itself calls the pilot measurement plan "the honest path to the first real number on the page". That number is worth more than every illustrator in every 10x list.
4. **"Where is my data?"** "Stored on [provider] in [region]" in all five. For a Gulf owner, in-region hosting and a clear answer on government and semi-government project data is a gate, not a nice-to-have. Egypt-first can say "Hosted in [region]; Gulf hosting when we serve the Gulf." But say something.
5. **"Who else uses it?"** No customers, correctly not invented. But no plan turns that into an offer. A named, honest founding-partner programme ("the first companies get the founders on site and a fixed price for 12 months, and help decide what we build") converts "you are new" into a reason. Plans 1 and 3 have pieces of this ("what you tell us decides what we build next"); nobody frames it as the offer.
6. **"I'm in Riyadh. Is this for me?"** The definition line ends "in Egypt". No plan offers the Gulf visitor one honest door, such as one line in "Who it's for": "Working in Saudi Arabia or the UAE? We're not there yet. Email us and we'll tell you when." That captures demand without claiming presence.
7. **"What happens when it goes wrong?"** Support: who answers at 7 am on a Saturday when the engineer cannot send. Not one plan mentions support hours. For a two-founder company, the honest answer ("You WhatsApp Omar") is actually a selling point in Egypt.

---

## 5. Problems of process, not just plans

- **Five agents converged on one BRIEF.** The BRIEF has 40 rules and 20 rulings that fix the H1, CTA, colours, motion, FAQ order and page order. Five plans written inside that box cannot diverge. If Omar wants real alternatives, the next round must relax specific rulings per plan (for example, one plan allowed to lead with the Gulf, one allowed no crew at all, one allowed a single-screen page).
- **Every plan cites the same 15 sources through the BRIEF.** Fresh evidence per plan was 5 to 11 direct fetches. Fine for rules; thin for the claims that matter most (Egyptian and Gulf buyers), which the BRIEF itself rates as hypotheses until interviews land.
- **The real blocker is the product, not the page.** Count the `[bracket]` and `CONFIRM` items: Remind, find any day, versions, photo time, offline, no-account sharing, roll-up, office visits, setup time, Arabic, pricing unit, reply time, hosting region, legal entity. The page cannot be "world-class" while its central claims are in brackets. Ship the page in the shape plan 4's fallbacks describe, and grow it as features clear.

---

## 6. Best ideas to graft into the winner

Ranked by impact on Omar's two goals.

| # | Idea | From | Why |
| --- | --- | --- | --- |
| 1 | One canonical sample day in `sample-day.ts`, CI fails on any other number | Plan 2 (adopted by 4) | Fixes a live credibility bug (17 vs 26 vs 46 people) |
| 2 | Still-first contract: every demo's default state makes the claim with zero interaction | Plan 4 | Most visitors never interact (Aisch); also what crawlers see |
| 3 | Honest fallback named for every `CONFIRM` feature | Plan 4 | Lets the page ship before the product is finished |
| 4 | Lead-sentence rule under every H2, script-checked | Plan 3 | Visitors and assistants land mid-page |
| 5 | One entity record diffed in CI across title, H1, OG, JSON-LD, `llms.txt`, LinkedIn | Plan 3 | No drift between surfaces |
| 6 | "Who it's for", "not for" and "fits with what you have" as a full section | Plan 3 | Peer-to-peer tone; feeds AI recommendation prompts |
| 7 | Chooser line: "Bring your site engineer, and tell us about one real site" | Plan 1 | Turns a sales call into a fit check; defuses the engineer veto |
| 8 | Objection ledger as the rule for adding any section, wired to measurement | Plan 1 | Stops sprawl; tells you which doubt costs bookings |
| 9 | Week ribbon in the real PDF header | Plan 5 | Brand travels inside every forwarded report |
| 10 | "Who sees what" permissions panel, only if roles are real | Plan 4 | Shows the top regional barrier answered, not promised |
| 11 | "How did you hear about us?" with an AI-assistant option | Plan 3 | Only first-party measure of AI referrals |
| 12 | Brand linkage test 24 hours later; story retell test | Plans 5 and 2 | The only tests that measure memory and understanding, not just first glance |
| 13 | Demo-aware CTA tagging and shareable demo states in the URL | Plan 4 | Founders start the call where the visitor left off; partners see the same state |
| 14 | "Send this page to your partner" share rung | Plan 1 | Fits how owners decide on WhatsApp |
| 15 | `WebSite.alternateName: ["klarable.com"]`, `/pricing` and `/questions` URLs | Plan 3 | Klarna guard; pages assistants can fetch |
| 16 | Friday rest-day caption; country work weeks on `/field` | Plan 5 | "We know your week" in one line |
| 17 | `data-nosnippet` on invented sample data, labelled as a hypothesis for AI features | Plan 3 | Keeps fake numbers out of snippets; Google confirms it for snippets only |
| 18 | Count wall as one SVG path per tone | Plan 5 | Keeps the DOM budget |

**New, from this review (not in any plan):**

- One plain line on consultant formats beside the PDF, whichever answer is true.
- One plain line on language: what is true today about Arabic.
- One honest Gulf door in "Who it's for": "Working in Saudi Arabia or the UAE? Email us and we'll tell you when we're there."
- A founding-partner offer that turns "Klarable is new" into the reason to book now, with plain terms and no scarcity tricks.
- Make the pilot's minutes-per-report measurement the first 10x spend, ahead of photo shoots and illustrators.
- Say who answers when it breaks, and when.

**Cut from every plan:** "Meet the crew." on home (keep it on `/crew`); the archival plate by default; named unbuilt products anywhere on home; a second time dial; the progress course in the nav until a test proves it reads as navigation.

---

## Sources

Fetched for this review (4 Dec 2026):

- Google Search Central, robots meta tag and `data-nosnippet`: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag. `data-nosnippet` valid on `span`, `div`, `section`; page-level `nosnippet` "will also prevent the content from being used as a direct input for AI Overviews and AI Mode"; the `data-nosnippet` section does not mention AI features. Strong.
- Google Search Central, FAQPage structured data changelog: https://developers.google.com/search/docs/appearance/structured-data/faqpage. "This feature will no longer appear in Google Search starting May 7, 2026." Confirms the BRIEF's claim. Strong.
- Gregor Aisch, In Defense of Interactive Graphics: https://www.vis4.net/blog/in-defense-of-interactive-graphics/. Quotes in plan 4 confirmed word for word. Moderate.
- Tried and failed: SDAIA PDPL PDF (request rejected). Not cited.

Cited through the plans (not re-fetched): Microsoft Advertising on AI search answers; Google site names, Organization, software-app structured data; GitHub brand mascot guidelines; NN/g homepage, FAQ, accordion, sticky header, aesthetic-usability articles; Procore How We Build Now MENA 2023. URLs are in each plan's source list and BRIEF section 16.
