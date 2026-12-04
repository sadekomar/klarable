# Plans 1 to 5, judged by the SEO and AI-discoverability lead

Written 4 Dec 2026. All five plans read in full: `plans/plan-1.md` (conversion first), `plan-2.md` (story first), `plan-3.md` (search and trust first), `plan-4.md` (demonstration first), `plan-5.md` (brand first). Read against `BRIEF.md`, `synthesis/seo.md`, and fresh primary sources fetched today (listed at the end).

The judge's job here: will Google and Bing index and rank this page, and will assistants describe Klarable correctly? Branding and conversion are scored too, but through that lens. Scores are 1 to 10. Nobody gets a 9 or 10, because every plan ships with at least one avoidable AI-accuracy risk.

Limit, said once: the shared web-search budget was spent before this track ran (one search attempt, refused). All new evidence below comes from direct fetches of primary pages. No live search result page or AI answer was observed. Bing's webmaster blog timed out, so Bing's AI Performance report is cited from `synthesis/seo.md`, not re-checked.

---

## 1. The verdict in ten lines

1. **The five plans share one machine layer.** Same title, same H1, same definition line, nearly the same H2s, same JSON-LD graph, same FAQ. The SEO differences between them are small edges, not structure. That is fine: the BRIEF got the basics right.
2. **Plan 3 has the best search and AI layer by a wide margin.** It is the only plan with an entity record diffed in CI, a `WebSite.alternateName` guard against "Klarna", a fence around invented data, a "Who it's for" section an assistant can quote, a full open `/questions` page, and a first-party way to count AI referrals.
3. **Plan 5 has the worst.** It prints invented numbers ("Tower B is on day 214 of 540: that's 214 reports") and Gulf sites ("Riyadh sends on its own week. Dubai is resting today.") as plain body text. An assistant can lift both as facts about Klarable. It also spends four H2 slots on slogans and the crew.
4. **Every plan cites a Google page that no longer exists as cited.** Google merged "AI features and your website" into a new AI optimization guide on 2 Dec 2026. Update the citations. The new guide's mythbusting says no chunking, no rewriting for AI, no special files, no special schema. That trims some claims in plans 1 and 3.
5. **Every plan collapses six of eight FAQ answers.** Microsoft says "Don't hide important answers in tabs or expandable menus." Google's new "read more" deep-link guidance says keep content "immediately visible on the page" and avoid hiding it in expandable sections. The FAQ is about 200 words. Open it.
6. **No plan uses Google's new Generative AI reporting in Search Console** (added 1 Dec 2026: query groups that led to AI Overviews and AI Mode, and "impression share" of AI answers). All five lean on a hand-run 30-prompt panel. Use both.
7. **No plan has a real off-site entity plan.** Google grounds AI answers against "web results, data feeds, and the Knowledge Graph". A five-day-old company with no LinkedIn page, no directory listings and no third-party mention has nothing to be corroborated by. Plan 3 names LinkedIn, Crunchbase and G2 in one line and stops.
8. **The home page's keyword section is commodity content.** "What goes into a daily site report" is on every competitor's site. Google's guide asks for "unique, expert-led content that provides value beyond common knowledge". The non-commodity assets are the Egypt and Gulf format (Sat to Thu week, BOQ items, consultant signatures, VAT) and the original study. Every plan schedules those for later. With 10x resources, they start this week.
9. **Two plans tell assistants about products that do not exist.** Plan 3 prints "Klarable Sales and Klarable Office" in the footer and "A sales app and a technical office app come next". Plan 4 prints "A CRM and a technical-office app come next". Assistants will report these as Klarable products. Plan 3 breaks its own "never in the record" rule here.
10. **Build on plan 3's machine layer, plan 4's still-first demo contract, plan 2's single sample-day record, plan 1's objection ledger and CTA set.** Section 4 lists the grafts.

---

## 2. Scores

| Plan | Clarity | Conversion | Branding | SEO and AI | Feasibility |
| --- | --- | --- | --- | --- | --- |
| 1 Conversion first | 8 | 8 | 6 | 7 | 7.5 |
| 2 Story first | 7.5 | 7 | 8 | 6.5 | 6 |
| 3 Search and trust first | 8.5 | 7.5 | 5.5 | 8.5 | 8 |
| 4 Demonstration first | 7.5 | 7.5 | 8.5 | 7.5 | 5 |
| 5 Brand first | 6.5 | 6 | 8.5 | 5 | 5 |

How each axis was judged:

- **Clarity:** can a stranger name product, buyer and next step in 10 seconds, and do the H2s alone tell the story to a person and to a passage-extracting machine?
- **Conversion:** doubts answered in order, one action, second doors, price open, next step stated.
- **Branding:** crafted and ownable inside Omar's rules.
- **SEO and AI:** head, headings, facts in server HTML, entity consistency, schema hygiene, data fencing, supporting pages, measurement, and the risk that an assistant repeats something false.
- **Feasibility:** can two founders ship it fast at the BRIEF's speed budget without unconfirmed features or commissions that may slip?

---

## 3. Plan by plan

### Plan 1: conversion first

**What is good for search and AI**

- Fetched and applied Google's software app rule: `SoftwareApplication` needs `offers.price` plus a rating or review for the rich result, so the node is an entity label only. Correct and useful.
- Anchor per FAQ item (`#cost`, `#whatsapp`, ...). Good for deep links and WhatsApp answers.
- Footer growth line names no product: "Field is the first product. Egypt first, then the Gulf." Honest for assistants.
- Trade nouns in the fit strip ("MEP", "facades", "equipment rental") once, honestly.

**What is wrong**

- **No fence on invented data.** "46 on site", "pump late 40 min", "Sample: 214 days of reports" sit in mocks with only a caption. Nothing stops a snippet or an assistant quoting them.
- **The 46 vs 26 vs 17 head-count bug ships unnoticed** (it reads `sample.ts` without checking `copy.ts` and `v2/data.ts`). Inconsistent numbers on one page are exactly the "errors of all types" Stanford warns about, and they confuse extractors.
- **FAQ collapsed** (six of eight closed). See verdict line 5.
- **No `alternateName`**, no plan for the "Did you mean klarna" risk beyond "never mention Klarna".
- **Measurement has no AI channel.** No "How did you hear about us?", no Search Console AI report, no assistant panel in its own plan.
- **Supporting pages ranked by booking value only.** `/pricing` and `/questions` do not exist; template and guides arrive days 1 to 30. Fine for conversion, slow for search.
- `llms.txt` is listed as part of "the machine layer". Google: "Google Search itself doesn't use them" (AI optimization guide). Keep it, but it is a one-hour extra, not a layer.
- Keyword H2 left optional ("If Omar wants an exact keyword H2"). For the one search phrase that matters, that should be the default, not an option.

**Scores:** clarity 8 (fit strip is the best "is this for me" line in any plan), conversion 8 (ledger plus share rung), branding 6 (competent, unmemorable), SEO and AI 7, feasibility 7.5.

### Plan 2: story first

**What is good**

- **Found and fixed the sample-data bug** with one record in `lib/sample-day.ts` and a CI check that fails on any number not from it. This is the most important data-hygiene idea in the set, and it is also an AI-accuracy idea: one set of invented numbers, always labelled.
- Moves the KSA and UAE sample sites off home. Correct for entity accuracy: no implied Gulf presence.
- Time lives inside the product, not in eyebrows. Headings stay clean.
- "Keyword H2" handled as an H3 "What goes into a daily site report" plus the field list in plain text.
- The 10x film on YouTube is the only plan item aimed at the video results that AI Overviews often cite.

**What is wrong**

- **The section 2 H2, "Before 7 am, yesterday is still in five places."** reads as poetry to a person and means nothing to an extractor. The blueprint's "Today, the site's day lives in five places." is offered as an alternative; it should be the default.
- **Two slogan H2s** ("Before anyone asks.", "Built one day at a time.") plus one weak one. Each has a plain line under it, which saves it, but three of eleven headings carry no searchable meaning.
- **The growth line as an Ask** ("A CRM and a technical-office app come next") on home and footer. Same assistant risk as plan 3, softer.
- **No fence on invented data.** Status bar times and "Sent 17:42" are product data, but "Tower B this week: 130 person-days" is plain text.
- **The heaviest dependency on commissions:** a photo series, an illustrator, a film. None changes indexing. The plan correctly says the plumbing PR comes first, but the "10x" list is mostly art.
- FAQ collapsed; no AI referral counting.

**Scores:** clarity 7.5, conversion 7, branding 8, SEO and AI 6.5, feasibility 6.

### Plan 3: search and trust first

**What is good, and should be grafted**

- **The entity record** (`entity.ts`) with every field's page home, markup home and status, and a CI diff of title, H1 area, meta, `og:title`, `WebPage.name`, `llms.txt` first line and LinkedIn tagline. Brand search and assistant answers are year-one volume in Egypt (search demand is below Google Trends' floor, `synthesis/seo.md` finding 7). Consistency is the lever.
- **`WebSite.alternateName: ["klarable.com"]`.** Google's site-names page: "Your domain or subdomain needs to be in all lowercase" to work as the backup name. Cheapest guard against Klarna.
- **The sample fence** (`data-nosnippet` on mocks, set in server HTML). Today's re-check partly supports it: Google's new generative AI controls page says preview controls including `data-nosnippet` affect how content "appear[s] in Google Search results, including in AI Overviews and AI Mode". It does not say it blocks use as model input; only `nosnippet` and `max-snippet` get that wording. It does nothing for Bing, ChatGPT or Perplexity. So: graft it, but the visible "Sample company and invented data" label is the real defence.
- **"Who it's for", as a full H2 with "not for" and "fits with what you have".** This is the passage an assistant needs for "best daily site report app for a small contractor in Egypt". No other plan has it as a heading.
- **One fact, one open home, at most one echo.** The FAQ never holds a fact the body does not also state openly. This is the right answer to the accordion problem, even if the FAQ stays collapsed.
- **`/questions` with about 24 answers, all open, chunked by topic, with anchors.** NN/g's large-FAQ pattern and Google's "visible on load" rule in one page.
- **"How did you hear about us?" with "ChatGPT or another AI assistant".** The only first-party way to count AI referrals that pass no referrer.
- **Visible "Last reviewed" date** that only changes with content. Matches Google's attribution guidance: "Avoid changing a page's date unless the content has substantially changed."
- Full founder names in the hero microcopy. Small, real entity gain.
- Re-checked the live site by curl. Still true today: `/robots.txt`, `/sitemap.xml`, `/llms.txt` and `/sample` return 404; title "operations software for contractors"; no canonical, no JSON-LD; 325 KB HTML.

**What is wrong**

- **It names unbuilt products.** "Coming later: Klarable Sales and Klarable Office" in the footer and "A sales app and a technical office app come next, under the same name" in section 8. Its own entity record says never to put anything not on sale in the record. `brand/FINAL.md` says not on the website yet. Assistants will list them. Cut both; keep "Field is the first product".
- **It cites Google's "AI features" page as F2.** That page was merged into the AI optimization guide on 2 Dec 2026. The new guide's mythbusting: "There's no requirement to break your content into tiny pieces" and "You don't need to write in a specific way just for generative AI search." Plan 3's lead-sentence rule is still right for people, for snippets and for Bing (Microsoft explicitly asks for "Sentences that make sense even when pulled out of context"), but it should not be sold as a Google AI lever.
- **`/pricing` at launch with no price** risks a thin page. Ship it only with real content: the unit, who is included, currency, VAT, term, what happens after the demo, and later a worked example.
- **Section 4's definition is commodity.** Every competitor has a field list. The Egypt-specific bits (Sat to Thu, consultant sign-off, BOQ items) belong in it.
- **Branding is the weakest in the set.** Owner panel folded into a step, "Who it's for" is a text block with no art. A page this exact still needs the one memorable image.
- Still collapses six of eight home FAQ answers.

**Scores:** clarity 8.5, conversion 7.5, branding 5.5, SEO and AI 8.5, feasibility 8.

### Plan 4: demonstration first

**What is good**

- **The still-first contract is the best handling of interactive content for crawlers in any plan.** "Google Search does not interact with your page" (Google lazy-loading doc, fetched by the plan). Every demo's server-rendered default state makes the claim, and the step list is an `<ol>` of buttons whose captions are the crawlable text. Graft this as a rule for every interactive block.
- Islands load near the viewport, never on click. Correct per Google's lazy-loading guidance.
- Each demo is a `<figure>` with a method-note `<figcaption>`. Good for image search and for extractors.
- Adopts plan 2's sample-day record. No number drift.
- Fallback for every `CONFIRM` feature, so no demo implies a feature that does not exist. "No demo is better than a demo that implies permissions we do not have."
- "Who sees what" answers the data question with product. Strong for the person; the facts list beside it keeps it strong for machines.

**What is wrong**

- **Shareable demo states as query parameters** (`/?day=11:00#day`, `/?reader=client#records`). Shared in WhatsApp, these URLs get crawled. Google calls `rel="canonical"` "a strong signal", not a rule, and may pick its own canonical. Low risk, but avoid the problem: use the hash only (`#day-1100`) or keep parameters and verify in Search Console that no parameter URL is indexed. Also, Google's deep-link guidance warns that changing `window.location.hash` on load "breaks deep linking behavior". nuqs must never rewrite the hash.
- **Keyword heading is an H3 under section 5.** Fine for search, but plan 4 then spends H2s on "Your records stay yours." and "Two founders set up every company." while "who it's for" has no heading at all.
- **Growth line names a CRM and a technical-office app** in the footer. Same assistant risk.
- **Eight demos on a 250 KB budget** is the most fragile speed plan. Page experience is not a ranking trump card, but a slow page on a mid-range Android inside WhatsApp's browser is the first impression for Egypt's main arrival path.
- No AI referral counting; FAQ collapsed (though its link-backs from FAQ answers to demos are a nice touch).

**Scores:** clarity 7.5, conversion 7.5, branding 8.5, SEO and AI 7.5, feasibility 5.

### Plan 5: brand first

**What is good**

- Keyword H2 is a real H2: "What goes into a daily site report." with the field list and synonyms. The best keyword-heading decision in the set.
- The count wall is one SVG path per tone, not 214 nodes. Shows awareness of DOM budget.
- OG image generated from the same `wall.js`, so the share card matches the page.
- Does not name unbuilt products: "Klarable Field is our first product." Correct.
- `/brand` press page: one master description for press, partners and assistants. A good entity idea no other plan has.
- Its five-second test adds a next-day brand-recall test. Good, cheap.

**What is wrong, and it is serious for AI accuracy**

- **Invented numbers in plain body text.** "Tower B is on day 214 of 540: that's 214 reports, one block each." is a sentence, not a caption, and sits next to the approved H2. An assistant asked "how many reports has Klarable handled?" has a number to quote. Move it into a fenced, labelled caption or cut it.
- **Gulf sites in plain body text.** "4 of 5 Egyptian sites sent. Riyadh sends on its own week. Dubai is resting today." This implies customers in Riyadh and Dubai. `synthesis/seo.md` and the claims register say there are none, and `areaServed` is Egypt only. The page text would contradict the schema. Plan 2 already solved this: Egyptian sites only on home.
- **A dated hero caption in plain text** ("Today, Thu 3 Dec 2026. Tower B sent 17:42.") that changes daily. It is sample data, but unfenced, it is a page date changing every day. Google: "Avoid changing a page's date unless the content has substantially changed." Fence it.
- **Four H2s with no search meaning:** "Before anyone asks.", "Built one day at a time.", "Meet the crew.", plus slogans elsewhere. "Meet the crew." on the home page gives an extractor a chunk about mascots, and "Get the WhatsApp stickers" is a link with zero buyer intent.
- **The archival plate defaults on.** Credited and CC0, fine, but the alt text ("Interior Decorator's Account Book of Hours Spent, Jules-Edmond-Charles Lachaise, 1846") puts a 19th-century decorator's name into the page's entity soup. Small, but noise.
- The progress course is on by default, an extra DOM element on every view, for a reading aid not yet tested.

**Scores:** clarity 6.5, conversion 6, branding 8.5, SEO and AI 5, feasibility 5.

---

## 4. The best ideas to graft, ranked by effect on indexing and AI accuracy

1. **Plan 3's entity record with a CI diff** across title, H1 area, meta, `og:title`, `WebPage.name`, JSON-LD, `llms.txt` and LinkedIn tagline. One record, same day, everywhere.
2. **Plan 2's single sample-day record with a CI check**, extended: every invented number lives in fenced, labelled markup (`data-nosnippet` set in server HTML, plus the visible "Sample company and invented data"). No invented number ever appears in a plain body sentence. No Gulf sites on home.
3. **Plan 4's still-first demo contract:** the default state teaches with zero interaction, the step list is the crawlable text, islands load near the viewport.
4. **Plan 3's "Who it's for" H2** with company types, the site-count band, "not for" and "fits with what you have".
5. **Plan 5's real keyword H2** "What goes into a daily site report." (not an H3), with the Egypt and Gulf specifics added so it is not commodity content.
6. **Open the FAQ on home** (about 200 words) and add plan 3's all-open `/questions` page. Grounds: Microsoft's "Don't hide important answers in tabs or expandable menus" and Google's "read more" deep-link guidance.
7. **Plan 3's `WebSite.alternateName: ["klarable.com"]`.**
8. **Plan 3's "How did you hear about us?" with an AI-assistant option**, plus Google's new Generative AI report and Insights query groups in Search Console, plus Bing Webmaster AI Performance. Confirm in Search Console that the site is included in Search generative AI features (Google's attribution page lists this as an eligibility condition).
9. **Plan 1's per-FAQ anchors and plan 3's stable-anchor rule**, and plan 4's warning turned into a rule: no script may rewrite the hash on load.
10. **Plan 3's visible "Last reviewed" date** tied to `dateModified` and sitemap `lastmod`, changed only with content.
11. **Plan 1's footer growth line** ("Field is the first product. Egypt first, then the Gulf.") over plans 3 and 4's named future products.
12. **Plan 5's `/brand` press page** and **plan 3's founder full names in the hero microcopy.**
13. **Plan 1's verified schema note:** `SoftwareApplication` stays an entity stub, no `offers`, rating or review.

---

## 5. What none of the plans does, and what 10x resources should buy

Omar asked not to wrap up early. These are the search and AI moves missing from all five.

1. **An off-site corroboration plan, started this week.** Google says AI answers are "grounded in and checked against a range of reliable sources", including the Knowledge Graph. Build the places that can corroborate the entity record, each with the same canonical sentence: a LinkedIn company page and both founders' profiles linked with `sameAs`; Crunchbase; the Egyptian commercial registry facts printed in the footer; listings on the software directories assistants cite (Capterra, G2, GetApp) with no fake reviews; a GitHub organisation if anything is open-sourced (the template format could be). Measure: does an assistant asked "what is Klarable" stop guessing "Klarna" by day 60?
2. **Make the non-commodity asset now, not on day 60.** The original study, "How Egyptian sites write the daily report", from Mohammed's calls plus a structured survey of site engineers (method and counts shown). Paired with the reference format for Egypt and the Gulf (Sat to Thu, BOQ items, consultant signatures, Arabic and English PDF of the form). This is what Google calls "unique, expert-led content", and the empty slot `synthesis/seo.md` found: 0 of 11 strong English category pages mention Egypt, the Gulf or Arabic.
3. **A "read more" deep-link test.** Every H2 section opens with a visible plain sentence, no content hidden on load, anchors stable. Check in Search Console which sections earn deep links.
4. **A weekly entity-consistency crawl.** A script that fetches the home page, `/about`, `/pricing`, `llms.txt`, the LinkedIn page and directory listings, and diffs the canonical sentence and founder names. Assistants repeat what the web says most often.
5. **A short YouTube video per FAQ answer** (30 to 60 seconds, captions, filmed with Omar or Mohammed). Small specific videos are what AI Overviews often show (`synthesis/seo.md`, Weak to Moderate). Plan 2's film is one; make it a series.
6. **A wrong-answer playbook.** When an assistant says something false about Klarable (price, products, country), the fix is in Google's attribution page: update the page, request a recrawl, and correct the off-site source. Log each case.
7. **Bing first for AI.** Bing grounds Copilot and ChatGPT search. IndexNow on every deploy, Bing Webmaster AI Performance weekly, and the Microsoft content guidance applied as a checklist (self-contained sentences, no hidden answers, no core facts only in PDFs).

---

## 6. Shared defects to fix in whichever plan is built

| Defect | Plans | Fix | Evidence |
| --- | --- | --- | --- |
| FAQ answers collapsed | All | Open on home; all-open `/questions` | Microsoft Advertising, Oct 2025; Google snippet doc, "read more" deep links (added 20 Apr 2026) |
| Citing Google "AI features" page | 2, 3, 5 (and BRIEF) | Cite the AI optimization guide; drop chunking as a Google lever | Google Search Central updates, 2 Dec 2026 |
| No Search Console AI reporting | All | Add the Generative AI report and Insights query groups to measurement | Google AI optimization guide, updated 1 Dec 2026 |
| Invented numbers unfenced | 1, 2, 4, 5 | Fence with `data-nosnippet` in server HTML, visible label, no invented numbers in body sentences | Google gen-AI controls page; robots meta doc |
| Unbuilt products named | 3, 4 (2 as Ask) | Cut; keep "Field is the first product" | `brand/FINAL.md`; plan 3's own entity rule |
| Gulf sites in body text | 5 | Egyptian sites only on home | `areaServed` Egypt; claims register |
| `llms.txt` treated as a layer | 1, 2, 5 | Keep as a one-hour extra | Google: "Google Search itself doesn't use them" |
| No `alternateName` | 1, 2, 4, 5 | Add `["klarable.com"]` | Google site names doc |
| Hero date in visible text changing daily | 1, 2, 4, 5 | Fence the sample date; keep the page's own date hand-set | Google attribution page |
| Query-parameter demo states | 4 | Hash-only states, or verify no parameter URL is indexed | Google canonicalization doc |

---

## Sources

Fetched for this report, 4 Dec 2026:

- Google, Robots meta tag and `data-nosnippet`: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag ("do not add or remove the `data-nosnippet` attribute of existing nodes through JavaScript"; valid on `span`, `div`, `section`). Strong.
- Google, Control how your content is used for generative AI (added 24 Nov 2026): https://developers.google.com/search/docs/fundamentals/gen-ai-controls (`nosnippet` and `max-snippet` prevent use "as a direct input for AI Overviews and AI Mode"; `data-nosnippet` affects how content appears "including in AI Overviews and AI Mode"). Strong.
- Google, AI optimization guide (new 15 May 2026, absorbed the AI features page 2 Dec 2026): https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (mythbusting on llms.txt, chunking, rewriting, schema; Search Console Insights query groups and impression share; "unique, expert-led content"). Strong.
- Google, Attribution and factuality in Search generative AI features (added 24 Nov 2026): https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality ("grounded in and checked against a range of reliable sources"; "Avoid changing a page's date unless the content has substantially changed"; Generative AI performance report). Strong.
- Google, Snippets, "read more" deep links: https://developers.google.com/search/docs/appearance/snippet ("Make sure content is immediately visible on the page to a human"; removing the hash "breaks deep linking behavior"). Strong.
- Google, Site names: https://developers.google.com/search/docs/appearance/site-names (`WebSite` markup on the home page; lowercase domain as `alternateName`). Strong.
- Google, Consolidate duplicate URLs: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls (`rel="canonical"` is "A strong signal"). Strong.
- Google Search Central, Documentation updates log: https://developers.google.com/search/updates (FAQ rich result gone 7 May 2026, docs removed 15 Jun 2026; llms.txt clarified 15 Jun 2026; Search Console generative AI reporting 1 Dec 2026). Strong.
- Microsoft Advertising, Optimizing your content for inclusion in AI search answers (Oct 2025): https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers ("Don't hide important answers in tabs or expandable menus"; "AI systems may not render hidden content"; avoid "relying on PDFs for core information"). Strong for Bing and Copilot.
- Live klarable.com, by curl: `/` 200 (325 KB), `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/sample` 404, `/field` 200; title "Klarable: operations software for contractors"; no canonical, no JSON-LD.

Tried and not reachable: Bing Webmaster blog (timed out). Not cited.

Internal: `docs/landing/BRIEF.md`; `docs/landing/synthesis/seo.md`; `docs/landing/plans/plan-1.md` to `plan-5.md`.
