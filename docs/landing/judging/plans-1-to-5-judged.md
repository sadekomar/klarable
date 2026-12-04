# Five landing page plans, judged

Written 4 Dec 2026. Judge's stance: a conversion-rate reviewer who has read `docs/landing/BRIEF.md` (rules 1 to 40, rulings R1 to R20, blueprint, claims register) and `synthesis/conversion.md`, `seo.md`, `buyers.md`. All five plans were read in full: `plans/plan-1.md` (conversion first), `plan-2.md` (story first), `plan-3.md` (search and trust first), `plan-4.md` (demonstration first), `plan-5.md` (brand first).

Scores are 1 to 10. A 10 means "nothing to fix before it ships". Nobody gets one.

---

## 1. The verdict in ten lines

1. **All five plans are the same page.** Each one follows BRIEF section 8 almost section for section: same H1, same definition line, same H2 list, same CTA label, same FAQ. The "angles" change emphasis, not structure. That is good news (the evidence converges) and bad news (nobody pushed past the brief).
2. **Plan 1 is the safest booking machine.** Plan 3 is the best machine-readable page. Plan 4 is the best craft. Plan 2 has the best story and the best truth discipline. Plan 5 has the most memorable brand ideas and the most risk.
3. **Build from plan 1's skeleton, plan 2's sample day, plan 3's machine layer, plan 4's demo contract, and two or three of plan 5's brand devices.** Section 4 lists the grafts.
4. **The biggest shared risk is product truth, not design.** Nearly every showpiece depends on a feature still marked `CONFIRM`: Remind, find any day, locked versions, photo time, no-account sharing, export after leaving, roles, the evening PDF itself. No plan starts with a feature audit. If half the showpieces ship in fallback, the page loses its middle.
5. **The hero is overloaded in every plan.** H1, definition line, a second "who" line, button, second door, microcopy and a method note: about 60 words, plus an animated phone, a PDF, a wall and a living block. "Evening" appears three times. Merge the second line into the definition line or cut it.
6. **The hero breaks "one moving thing per screen" in plans 1, 2, 3 and 5.** Shorthand resolving, "Sent", PDF sliding forward, the Sky block landing and the block waking are four or five moving things. Plan 4's "still first, dwell to play" is the only hero that obeys the rule.
7. **Plan 1 ships with a known data bug.** It uses 46 people from `sample.ts` without noticing the live site shows 17, 26 and 46 for the same site. Plans 3 and 5 repeat it. Plan 2 found and fixed it; plan 4 adopted the fix.
8. **Three plans name unbuilt products on the page.** Plan 3 ("Klarable Sales and Klarable Office" in the footer), plan 4 ("A CRM and a technical-office app come next") and, as an Ask, plan 2. `brand/FINAL.md` and the approved copy say not on the website yet. Plan 5 gets this right.
9. **Plan 5 puts Riyadh and Dubai sites in the owner demo.** That implies Gulf customers and a Gulf presence the claims register says do not exist. Plan 2 explicitly moves Gulf sites off home. Fix it.
10. **None of the plans has a measurement plan that fits the traffic.** At launch this page will see tens of visits a week. Plan 1 alone says "no A/B tests until about 500 conversions a month". The real learning loop is qualitative: five-second tests, call notes, "what almost stopped you". Make that the plan, not an afterthought.

---

## 2. Scores

| Plan | Clarity | Conversion | Branding | SEO and AI | Feasibility | Mean |
| --- | --- | --- | --- | --- | --- | --- |
| 1 Conversion first | 8 | 8.5 | 6.5 | 7.5 | 7.5 | 7.6 |
| 2 Story first | 8 | 7.5 | 8.5 | 7 | 6.5 | 7.5 |
| 3 Search and trust first | 8 | 7.5 | 5.5 | 9 | 8 | 7.6 |
| 4 Demonstration first | 7.5 | 7.5 | 9 | 7.5 | 5 | 7.3 |
| 5 Brand first | 6.5 | 6 | 8.5 | 6.5 | 5.5 | 6.6 |

How the axes were judged:

- **Clarity:** does a stranger name the product, buyer and next step in 10 seconds (NN/g, https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/), and does the H2 list alone tell the story?
- **Conversion:** are doubts answered in the order they bite, is there one action with low-risk second doors, is price on the open page, is what happens after booking stated?
- **Branding:** does it look crafted and ownable within Omar's rules (white ground, one Sky per view, no stagger, no eyebrows, crew small)?
- **SEO and AI:** title, definition span, keyword heading, facts in server HTML, entity record, schema hygiene, pages beyond home.
- **Feasibility:** can two founders ship it at Lighthouse 100 without unconfirmed features, a code transfer, or a photo shoot that may not happen?

---

## 3. Plan by plan

### Plan 1: conversion first (mean 7.6)

**What is strong**

- **The objection ledger (D01 to D16)** is the best design rule in the set. Every section must own a doubt, with one home and at most one echo. It is how future additions should be judged.
- **The ladder of yeses** (read, open sample, try, share, read price, open chooser, book) is the right model for a cautious, cash-funded buyer. Each rung is measured.
- **The fit strip** under the hero answers "is this for giants?" before the scroll. Buyers s5.1 asks for it; the BRIEF blueprint forgot it.
- **"Bring your site engineer, and tell us about one real site"** in the chooser turns the demo into a fit check and pre-empts the engineer's quiet veto. Cheap, smart.
- **"Send this page to your partner"** (Web Share API, copy fallback) serves the buying group on WhatsApp. Gartner's +20% consensus finding supports content for the whole group (Moderate).
- **No CTA in story sections**, and a placement table with `data-cta` tags. Disciplined.
- **Honest about traffic:** no A/B tests until about 500 conversions a month.

**What is weak**

- **Uses 46 people from `sample.ts`** without catching the 17/26/46 mismatch. The taste checklist calls it a gate.
- **The hero has four or five moving things** (shorthand settles, "Sent", PDF slides to the front, Sky block lands, block awake). Rule 29 says one per screen.
- **The fit strip adds a fourth text block to the first screen.** On a 375 x 667 phone, H1, definition, sub, button, microcopy, second door and the fit strip cannot all sit above about 550 px. Say where it falls.
- **"[No training day needed.]"** in the fit strip is an unmeasured claim. Drop it.
- **Wall caption "Sample: 214 days of reports"** next to a coral "missed day" hole reads as a score on the engineer. Plan 4 caught this; plan 1 did not.
- **Branding is the weakest of the craft plans.** It lists showpieces but gives no quality bar beyond the BRIEF. Nothing here would make a designer stop scrolling.

**Scores:** clarity 8, conversion 8.5, branding 6.5, SEO and AI 7.5, feasibility 7.5.

### Plan 2: story first (mean 7.5)

**What is strong**

- **The canonical sample day** in one file (`lib/sample-day.ts`), with a CI check that fails any mock printing a number not in it. This fixes a real live bug and is the single most important engineering idea in the set.
- **Egypt sites only on home.** Gulf work weeks move to `/field`. Correct under the claims register.
- **The day clock lives inside the phone's status bar**, not as mono labels above headings. It keeps the no-eyebrow rule and still makes time pass.
- **The story comprehension test:** five people scroll, then retell the day. "If they retell the crew or the art instead of the product, cut art." This is the right kill rule.
- **Honest about the evidence:** it cites van Laer et al. 2014 but refuses to quote effect sizes it could not read, and says Méndez and Such found scrollytelling does not raise comprehension.
- **The one-day photo series** (first light to empty site at night, one named photographer) is the strongest "real place" asset in any plan, and feeds the rhythm break, the close, the OG image and LinkedIn.
- Flags the growth line as an **Ask** against FINAL.md instead of just shipping it.

**What is weak**

- **The hero sequence runs about 6 seconds.** A 6-second animation in the first screen competes with the 10-second reading window. Cut it to the plan 4 approach: a correct still at paint, play on dwell.
- **"Before 7 am, yesterday is still in five places."** is a poetic H2 that fails the Chrome Translate test more easily than "Today, the site's day lives in five places." The plan admits this and offers a test. Default to the plain one.
- **"Nile Line Contracting (sample)"** is a plausible real company name. Use "Sample company" or a name checked against the Egyptian commercial register.
- **The photo series needs a real private site and the contractor's written permission.** With no customers, who lends a site? And `klarable/CLAUDE.md` forbids Alunaut or Argonaut material until the transfer is signed. Feasibility drops.
- **Seven CTA placements plus three crew moments plus a pinned stage plus a photo band** is a lot of page for 950 words. It stays inside R8, but only just.
- SEO is the BRIEF's machine layer and no more. No `alternateName`, no `data-nosnippet`, no `/pricing` URL.

**Scores:** clarity 8, conversion 7.5, branding 8.5, SEO and AI 7, feasibility 6.5.

### Plan 3: search and trust first (mean 7.6)

**What is strong**

- **The best fresh evidence in the set.** Microsoft Advertising on AI answer inclusion ("Don't hide important answers in tabs or expandable menus"; "consistent alignment between title, H1, and description"), Google site names, Organization data, helpful content, featured-snippet scroll-to-text, Stanford credibility, NN/g trustworthiness. All primary, all quoted.
- **The lead-sentence rule:** every H2 opens with a self-contained sentence under 150 characters with a concrete subject. With a CI check. Because Google scrolls visitors to the snippet sentence, each section must stand alone.
- **`WebSite.alternateName: ["klarable.com"]`** is the cheapest guard against "Did you mean klarna", taken straight from Google's site-name doc.
- **`data-nosnippet` on sample mocks** so a snippet never quotes "46 people on site" as a Klarable fact. I re-fetched the Google page: the attribute is valid on `span`, `div` and `section`; the page-level `nosnippet` covers AI Overviews and AI Mode, but the element-level attribute's AI coverage is not stated. Plan 3 rates this as a hypothesis, which is correct.
- **"Who it's for" with a "not for" line** and "fits with what you have" (keep WhatsApp, your accountant keeps his system, your planner keeps Primavera). This is what an assistant needs to recommend Klarable to the right buyer.
- **"What goes into a daily site report"** as a real H2 with a `<dl>` field list and the synonyms, merged with the PDF. The template seeker gets a definition and a link to the free format in one tap.
- **"How did you hear about us?" with a "ChatGPT or another AI assistant" option.** The only first-party way to count AI referrals that pass no referrer.
- `/pricing` as its own URL, `/questions` with about 24 answers chunked by topic, a visible "Last reviewed" date, "How to check us" line.

**What is weak**

- **The H2s are too long.** "Today, a site's day is spread across WhatsApp groups, voice notes and a sheet written at night." is 17 words. Section 3's H2 is two sentences. Omar wants short headlines; NN/g scanning favours front-loaded short ones. Keep the content, cut the headings.
- **The owner's evening is folded into a list item.** The Remind moment, "the best moment on the current page", becomes step 3 of an `<ol>`. That trades the strongest conversion beat for SEO word budget.
- **Branding is the weakest.** No section has a quality bar. "Pile becomes a page" is drawn, not photographed. It reads like excellent documentation, not a Granola page.
- **"Coming later: Klarable Sales and Klarable Office"** in the footer breaks the approved-copy rule and invents product names. Not flagged as an Ask.
- **"Not for: if you run one site"** is honest but may cut the firm that starts with one site and grows. Test the line with Mohammed's calls first.
- **Uses 46 people** from `sample.ts`. Same data bug as plan 1.
- Four nav links plus a button and a phone menu. Fine, but "About" in a five-day-old company's nav sends people to the thinnest page on the site.

**Scores:** clarity 8, conversion 7.5, branding 5.5, SEO and AI 9, feasibility 8.

### Plan 4: demonstration first (mean 7.3)

**What is strong**

- **The demonstration contract.** Twelve rules, several automated: claim then proof; still first and the still teaches; one object per stage; real numbers from one record; named discrete states; the step list is both the control and the crawlable text; single-pointer alternative to every drag (WCAG 2.2 SC 2.5.7, quoted from W3C); touch never traps scroll; budget per island (30 KB, about 100 DOM nodes). This is the best engineering-quality spec in the set.
- **"Most people never interact."** Aisch's NYT finding (about 85% did not click) and Hohman et al. in Distill are the right counterweight to a demo-heavy page. The answer, judging each demo by its still in a five-second test rather than by engagement rate, is exactly right.
- **"Google Search does not interact with your page"** (Google lazy-loading doc), so every state caption is server HTML. Correct and important.
- **Hero dwell to play:** a correct still at paint, plays once only if the visitor stays 4 seconds. The only hero in the set that obeys "one moving thing" and keeps LCP clean.
- **No missed-day hole on the wall of days**, because a gap reads as surveillance of the engineer. The coral hole lives only in the owner demo, where it means "not sent yet". Sharp.
- **Demo-aware CTA tagging** (`data-demo=try-sent` into the calendar UTM and email subject) so founders open the call from what the visitor saw.
- **Shareable demo states in the URL** so an owner can send a partner the exact state on WhatsApp.
- **Honest fallbacks for every demo** (D3-lite, facts list without the "who sees what" panel). And a build order that ships plumbing first.
- **A paid Egyptian site engineer as accuracy reviewer.** Accuracy is the delight Omar praised.

**What is weak**

- **Scope.** Eight demos, two heavy, a commissioned drawing, a dial, a signature pad, two time sliders. For two founders with no product shipped, this is the plan most likely to slip past launch or ship half in fallback.
- **"Drag the day" as the home centrepiece goes against the BRIEF**, which ranks it 15th and puts it on `/field`. A dial over a site drawing with a crane is also the idea closest to Alunaut's curtain wall, which the BRIEF parks as "not for v1". The plan says never Alunaut's code or drawings, but the look-alike risk stays.
- **Two time sliders** (D3 and D6) on one page is repetition, not rhythm.
- **Four demos depend on unconfirmed features** (Remind, find any day, roles, locked versions). The "who sees what" panel is a lovely idea that may not be true at launch.
- **No fit or "who it's for" statement** anywhere on home. The demo-first visitor learns how, not whether it is for him.
- **The footer names "a CRM and a technical-office app"**, against FINAL.md.
- **URL state for demos** creates many crawlable query URLs. The canonical handles it, but add `noindex` logic or keep states in the hash.

**Scores:** clarity 7.5, conversion 7.5, branding 9, SEO and AI 7.5, feasibility 5.

### Plan 5: brand first (mean 6.6)

**What is strong**

- **Clear about where brand-first must stop.** Six rules: the block never explains the pitch, never the biggest thing, no borrowed art in the hero, no stagger outside the wall, the brand never claims a fact, crew stays in its lanes. Good self-discipline on paper.
- **The week ribbon in the PDF header.** The brand travels in every forwarded report, inside the owner's inbox, every evening. The best brand idea in the set, because it rides on the product.
- **The brand linkage test, 24 hours later.** Ask what they remember, then show the wall and the block with the name masked. A small version of a distinctive-asset check. No other plan tests memory; for a 95%-out-of-market buyer (LinkedIn B2B Institute, Moderate) memory is the point.
- **The "kids, game, toy" kill rule** on the five-second test, tied to the exact failure of the live hero.
- **The site photo cut into wall units** and **the mason's line running past the last block in the footer** as the growth sign without naming products. Ownable, quiet, correct under the approved copy.
- **"Is this to watch my engineers?"** as a FAQ item. Buyers s5.5 ranks it sixth; plans 1 to 4 bury it in body lines.
- **The Sky audit in CI** (count Sky elements every 400 px at two widths). A real check for a real rule.
- Lists the brand files to update when Omar answers. Prevents the next agent swinging back.

**What is weak**

- **"Meet the crew." as a home section** against Omar's latest verdict on the live build, "unclear and mascot-focused", and against the crew README's "one moment per page". Five crew moments is the most of any plan. The fallback is good; the default is wrong. Default the band off.
- **The archival plate defaults on** in section 2. R7 makes it an Ask with "none" as the v1 default.
- **The progress course defaults on.** Another moving element on every screen, and an extra Sky to police. Default off until tested, as plans 2 to 4 do.
- **Riyadh and Dubai sites in the owner demo** ("Riyadh sends on its own week", "Dubai is resting today") imply Gulf customers. The claims register allows only "Egypt first, then the Gulf." Remove them.
- **The hero caption on a Friday** ("Friday is the rest day in Egypt. Thursday's reports below.") adds a sentence to an already full first screen on one day in seven.
- **The data wall shows one Sky unit per reporting site**, which stretches "one Sky per view" past its meaning. Argued, not settled.
- **11 content sections**; the crew band delays the price section by one more scroll.
- **Uses 46 people** and a report ID format (DSR-2026-1129-B4) different from plan 2's (KLR-TB-date). The one-record rule is not applied.
- The weakest conversion plan: fewer explicit objection answers, "Klarable is new. Why trust it?" dropped from the FAQ, and the brand beats sit between the product and the money.

**Scores:** clarity 6.5, conversion 6, branding 8.5, SEO and AI 6.5, feasibility 5.5.

---

## 4. The best ideas to graft, ranked

Build the page from plan 1's order and CTA system. Then add:

| # | Idea | From | Why |
| --- | --- | --- | --- |
| 1 | One canonical sample day in `lib/sample-day.ts`, CI fails any mock number not in it; Egypt sites only on home | 2 (adopted by 4) | Fixes the live 17/26/46 bug; every plan's showpieces depend on it |
| 2 | Still-first demo contract: the server still must teach alone; step list is control plus crawlable text; tap alternative to every drag; 30 KB and about 100 nodes per island | 4 | Most visitors never interact; Google never clicks; WCAG 2.5.7 |
| 3 | Hero dwell to play: correct still at paint, plays once after 4 s | 4 | The only hero that keeps one moving thing and a clean LCP |
| 4 | Objection ledger as the rule for adding anything | 1 | Stops sprawl; every section must own a doubt |
| 5 | Lead-sentence rule with CI (self-contained, under 150 characters, concrete subject) | 3 | Snippet scroll-to-text and AI passage citing |
| 6 | `WebSite.alternateName: ["klarable.com"]` | 3 | Cheapest Klarna guard, from Google's own doc |
| 7 | `data-nosnippet` on sample mocks, server-rendered | 3 | Keeps invented numbers out of snippets (AI coverage a hypothesis) |
| 8 | "What goes into a daily site report" as the keyword H2 with a `<dl>` field list, synonyms once, link to the free format | 3 (also 5) | The definition span on home; template-seeker exit |
| 9 | Fit statement right under the hero, with "fits with what you have" (WhatsApp, accountant, Primavera) | 1 and 3 | Assistants recommend by fit; owners self-qualify |
| 10 | Chooser line "Bring your site engineer, and tell us about one real site" | 1 | Pre-empts the engineer veto; turns the demo into a fit check |
| 11 | "Send this page to your partner" share rung, measured | 1 | Buying group decides on WhatsApp |
| 12 | Demo-aware CTA tags into calendar UTM and email subject | 4 | Founders start the call from what the visitor saw |
| 13 | "How did you hear about us?" with an AI-assistant option | 3 | Only first-party count of AI referrals |
| 14 | Week ribbon in the real PDF header | 5 | Brand rides inside every forwarded report |
| 15 | No missed-day hole on the wall of days; coral only for "Not sent yet" in the owner view | 4 | Avoids a surveillance read |
| 16 | Phone status-bar clock as the story clock | 2 | Time passes without eyebrows |
| 17 | Mason's line running on in the footer as the growth sign; no product names | 5 | Growth shown without breaking the approved copy |
| 18 | "Is this to watch my engineers?" as a visible FAQ item | 5 | Answers objection 6 in the buyer's words |
| 19 | Tests: story retell (plan 2), still test per demo (plan 4), 24-hour brand linkage with masked name and "kids/game/toy" kill rule (plan 5) | 2, 4, 5 | Qualitative loop fits launch traffic |
| 20 | `/pricing` and `/questions` (about 24, chunked, all open) as their own URLs with "Last reviewed" | 3 | Assistants fetch pricing; NN/g large-FAQ pattern |
| 21 | Paid Egyptian site engineer as accuracy reviewer of the sample day and every caption | 4 | Accuracy is what Omar praises most |
| 22 | One-day photo series, if a site can be lent honestly | 2 | The strongest "real place" asset, reused across OG, LinkedIn and the close |

**Do not graft:** "Meet the crew." on home (5); Drag the day as the home centrepiece (4: keep it for `/field`); Gulf sites in the owner demo (5); named future products in the footer (3, 4); the 6-second hero sequence (2); the progress course on by default (5); "[No training day needed.]" (1); 17-word H2s (3).

---

## 5. What all five missed (the "do more" list)

1. **A product-truth audit before design.** List every feature each showpiece needs, mark it shipped, in build or not started, and design the page around what will be true on launch day. Today the page's middle could be 60% fallback.
2. **A hero diet.** Write the first screen in 35 words, not 60. Candidate: H1; one line "Klarable Field is a daily site report app for construction companies in Egypt. Your engineers fill it in; you get one PDF per site every evening."; button; "See a sample report". Put the founders line in the chooser.
3. **A first-screen mock that reads at 360 px.** Every plan says "key fields readable on a phone" and none specifies minimum type size inside the mock. Set it (for example 12 px Plex Mono floor at 360 px) or show fewer fields.
4. **The forwarded-link path as a first-class page.** Most Egyptian first visits come from a WhatsApp link (buyers s5.5). `/sample` is that page, and no plan designs it beyond "stable URL, OG card". It needs its own hero, CTA and a "who made this" strip.
5. **A WhatsApp in-app browser test plan with real devices.** Mentioned, never specified: which phones, which Android versions, what passes.
6. **Reply-time operations.** The page promises "same working day". Nobody defines who answers on Fridays, how the pooled calendar avoids double booking, or what the confirmation email says.
7. **A launch-day minimum page.** If legal facts, privacy (EN and AR), hosting region and pricing unit are not supplied, what ships? A one-screen holding page that is still indexable and honest would beat a delayed launch.
8. **Arabic-first readers in every test, not only the headings read-aloud.** The buyer reads English as a second language. Run the five-second test in English with Arabic-first owners, and record the words they use.

---

## Sources

Read in full: `docs/landing/plans/plan-1.md` to `plan-5.md`; `docs/landing/BRIEF.md` sections 0 to 10 and the claims register.

Re-fetched for this review (4 Dec 2026):

- Google Search Central, robots meta tag and `data-nosnippet`: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag (attribute valid on `span`, `div`, `section`; page-level `nosnippet` covers AI Overviews and AI Mode; element-level AI coverage not stated). Strong.
- NN/g, Scrolljacking 101: https://www.nngroup.com/articles/scrolljacking-101/ ("we advise against including important content inside of a scrolljack section"; mobile issues "exacerbated"). Strong.

Carried from the plans and the BRIEF, not re-fetched: NN/g dwell time (https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/); W3C SC 2.5.7; Google lazy-loading doc; Aisch, In Defense of Interactive Graphics; Hohman et al., Distill 2020; Microsoft Advertising on AI answers; Google site names and Organization docs; LinkedIn B2B Institute 95-5; Gartner 2025; Chili Piper benchmark.
