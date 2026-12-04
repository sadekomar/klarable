# SEO synthesis: how klarable.com gets found, understood and recommended

Synthesis of the ten SEO research files, written 4 Dec 2026:

- `research/seo/s1-technical.md` (technical SEO, Next.js 16.4, Core Web Vitals, hreflang plan)
- `research/seo/s2-geo-llm.md` (how AI assistants find and cite companies; 90-day plan)
- `research/seo/s3-keywords-content.md` (keywords from 260 autocomplete lists, competitor inventory, page map)
- `research/seo/s4-entity-schema.md` (entity record, exact JSON-LD, off-site profiles)
- `research/seo/g1-search-demand-serp.md` (indexing state, 44-query panel with predictions)
- `research/seo/g2-ai-assistant-panel.md` (2025-26 citation studies, 30-prompt panel)
- `research/seo/g9-serp-observed.md` (second SERP attempt; brand collision check)
- `research/seo/g17-serp-panel-observed.md` (third SERP attempt; keep/drop rules per page)
- `research/seo/g18-keyword-volumes-proxies.md` (Google Trends volumes, Arabic word choice)
- `research/seo/g24-ai-assistant-panel-live.md` (Brave SERPs, 27 category pages read, build order)

All ten were read in full. I re-checked the live site for this synthesis (4 Dec 2026, curl): `/robots.txt` and `/sitemap.xml` still 404; home `<title>` "Klarable: operations software for contractors"; meta description is still the 73-character descriptor; zero JSON-LD; no canonical; 11 `<dialog>` elements and 61 inline `<svg>` in 325 KB of HTML; live H1 is "Every site's daily report, on your phone by evening."; the phrase "Klarable Field is a daily site report app" appears nowhere in the page text. Nothing from S1's P0 list has shipped.

No customer, number, price, logo or review is invented here. Draft copy lines need Omar's approval in `copy/approved-copy.md` before they ship.

---

## How to read the ratings

**Evidence** (merged from the ten files' scales):

- **Strong**: primary rule or documentation from the engine or framework itself (Google Search Central, Bing Webmaster blog, OpenAI, Anthropic, Next.js docs, schema.org), or a peer-reviewed study (C-SEO Bench, NeurIPS 2025).
- **Moderate**: data observed directly (live site checks, Google Trends charts, competitor HTML, two Brave result pages), or a large industry dataset with method stated (Profound, Ahrefs, Semrush, Seer).
- **Weak**: one small or second-hand dataset, a correlation, a preprint by people who sell audits.
- **Hypothesis**: a prediction or inference not yet observed.

**Impact for the Klarable home page**: High (decides whether Klarable gets indexed, understood in one glance, or named by an assistant), Medium, Low.

### The biggest limit, said once

**Six tracks tried to observe a live search result page or an AI answer, and none could** (G1, G9, G17, G24, and S2 and G2 for assistants). Every time, the shared web-search budget of 200 per turn was already spent, and answer engines do not serve answers to a plain fetch. So:

- **No Google or Bing top 10 was observed for any query.** Every difficulty score and SERP-feature claim is a prediction (Hypothesis).
- **No AI assistant answer was observed.** The only observed search data is two Brave result pages and their "People also ask" citations (G24), and the Google Trends charts (G18).
- **No absolute monthly volume exists.** Trends gives relative shares only.

The fix is a person, not another agent: a 45-minute phone check of 15 queries from Cairo, a 20-minute assistant panel, and Keyword Planner (section 11). Until then, treat every ranking prediction below as a hypothesis with a written keep/drop rule.

---

## 1. The answer in sixteen lines

1. **Klarable is invisible to every search engine and assistant today, and the cause is plumbing, not content.** The domain was registered on 29 Nov 2026. There is no robots.txt, no sitemap, no canonical, no JSON-LD, no Search Console or Bing Webmaster property (DNS holds only SPF). Ship S1's P0 PR and verification before anything else. (Strong, High)
2. **Bing is as urgent as Google.** Common Crawl's latest crawl ended before the domain existed, so no model knows Klarable from training. For months, assistants can find it only through live search: Bing for ChatGPT search and Copilot, Google for Gemini and AI Overviews, plus each assistant's own crawler. (Strong for the mechanism, Moderate for the Common Crawl dates; High)
3. **Allow every crawler, including AI training crawlers.** One `User-agent: * / Allow: /` rule. Blocking `OAI-SearchBot`, `Claude-SearchBot` or `PerplexityBot` removes us from their answers; a marketing site has nothing to protect from training. Keep Search Console's "Search generative AI features" on and the Vercel "Block AI Bots" rule off. (Strong, High)
4. **The home page must say what Klarable is, in text, in one sentence under 150 characters.** The H1 is a promise and never says "Klarable", "construction" or "software". Assistants cite spans of about one sentence (Claude: up to 150 characters). Add: "Klarable Field is a daily site report app for construction and contracting companies in Egypt." (94 characters). Keep the H1. (Strong for the span mechanism, High)
5. **The home title should name the job and the product word people search.** `Klarable: daily site report app for construction companies` (58 characters). Title, H1 area, `og:title` and first paragraph must agree, or Google rewrites the title. (Strong for title rules, Hypothesis for exact wording; High)
6. **"Daily site report" is the right main phrase.** Worldwide it ties with "site diary" as the largest phrase for this job, about twice "construction daily report" (Trends). It is the Egypt, Gulf, UK and India word, and no vendor uses it in a title or H1 (25 vendor page heads checked). (Moderate, High)
7. **In Egypt, search demand for this job is below what Google Trends can measure.** Every construction phrase, English or Arabic, is at zero in 257 to 262 of 262 weeks. Egyptian buyers will come through Mohammed Shoukry, WhatsApp and referrals. Search work in year one is: own the brand query, be the page assistants quote, and catch Gulf and worldwide template traffic. (Moderate, High for expectations)
8. **People search for the document before the software.** All ten Google suggestions for "construction daily report" are about the paper (template, excel, format, pdf). Outside the US, "template excel" and "format" lead. The biggest door is a free, ungated template page, linked from home. (Moderate, Medium for home; High for the site)
9. **For how-to and template prompts, vendor pages are what assistants cite; for "best app in Egypt", nobody has written the page.** Vendor sites are 54% to 73% of AI citations in 2026 datasets; on Brave, 17 of 22 results for two category queries were vendor pages, and 0 of 11 strong English category pages mention Egypt, Saudi Arabia, the UAE, the Gulf or Arabic. That empty slot is Klarable's opening. (Moderate, High)
10. **Third-party mentions still decide brand and trust answers.** Branded web mentions and YouTube mentions correlate with AI visibility far more than backlinks or page count. LinkedIn (posts and articles, not profiles) and YouTube (small, specific videos) are the two strongest off-site channels for a company with no customers. (Moderate for correlation, Medium)
11. **Do not game it.** Most "conversational SEO" rewrites are ineffective and often lower rank (C-SEO Bench, NeurIPS 2025). Hidden text, keyword stuffing, doorway pages and invented reviews break Google policy and Klarable's own rules. Write specific, sourced, quotable pages because readers need them. (Strong, High)
12. **Structured data is hygiene and disambiguation, not a ranking lever.** Ship one connected graph (`WebSite`, `Organization`, founders, `SoftwareApplication` for Field) built from the same constants the page prints. No price, rating or review markup. FAQ rich results are gone since May 2026; keep the FAQ as visible HTML. (Strong, Medium)
13. **"Klarable" sits next to "Klarna".** No other `klarable` domain resolves on six TLDs, so the brand query should be easy to own, but Google may offer "Did you mean klarna". Defence: `WebSite` name markup, `og:site_name`, one master record copied verbatim everywhere, and `sameAs` to real profiles. Never mention Klarna. (Moderate, High)
14. **The homepage HTML is heavy and the LCP sits on the line.** 325 KB raw, about 1,461 DOM nodes, 11 copies of the contact dialog, and a lab LCP of 2.46 s caused by our own fade-in. Fix with a transform-only hero entrance and one shared dialog. CWV are a tiebreaker for ranking, but the 11 dialogs also dilute the text assistants read. (Strong for thresholds, Moderate for measurements; Medium)
15. **Arabic waits.** The site stays English. Arabic phrases are below threshold even in Egypt, and English "daily report" beats "تقرير يومي" there. When `/ar` ships, the word is "نموذج" and the first page is the template. Daftra already owns the exact Arabic phrase. (Moderate, Low for the home page now)
16. **Measure with first-party tools.** Search Console (including AI feature data), Bing Webmaster AI Performance (the only first-party citation count), a fixed monthly prompt panel per engine, and "How did you hear about us?" on every demo. (Strong for the tools, Medium)

---

## 2. Contradictions between the files, and how they resolve

| # | Topic | What the files say | Resolution | Why |
| --- | --- | --- | --- | --- |
| 1 | Earned vs owned sources | S2: assistants mostly cite third parties (Chen: 87% to 93% earned). G2: Profound's 27M and 11.8B citation sets say brand-run sites are 54% to 73%. G24: 17 of 22 Brave results were vendor pages. | **Split by prompt type.** How-to, template and definition prompts: our own guides are the lever. "Best app" and "What is Klarable" prompts: third-party mentions and listings decide. | Chen studied brand-named consumer prompts; Profound covers category prompts and SaaS. G24's observation supports Profound for our queries. |
| 2 | Chase "best X" listicles? | G2: ask stale list owners (Fluix) to add Klarable. G24: those lists are vendors ranking themselves first; do not chase them. | **Write our own honest comparison page instead** (rank 6 in section 6). A polite one-time email to a list owner is cheap, but plan nothing around it. | G24 observed the lists; G2 inferred. |
| 3 | Comparison against named competitors | S2: no tables against named competitors with unverifiable claims. S3: alternatives pages at P2. G24: "Best daily site report apps for contractors in Egypt and the Gulf" is the biggest open slot. | **Allowed, with rules**: every competitor fact checked on that vendor's own site the week it ships, dated, Klarable listed with a plain "we make this" disclosure, each tool's real strengths stated. Omar decides. Not on the home page. | All three agree on honesty; they differ on timing. The open slot is observed (Moderate). |
| 4 | Home page H1 | S3 and G1 quote "Before anyone asks." S1 quotes "Every site's daily report, on your phone by evening." | **The live H1 is "Every site's daily report, on your phone by evening."** (checked today; `HERO_HEADLINE` in `copy.ts`). S3's note is stale. The H1 already says "daily report"; it still lacks "Klarable", "app" and "construction", so the definition line is still needed. | Live check. |
| 5 | Home title wording | S3: `Klarable: daily site reports for construction companies`. G1, G9, G17: `Klarable: daily site report app for construction companies`. | **Use G1's** (58 characters). | "App" is the word in software searches and tells a visitor it is a product. |
| 6 | Template page lead word | S3: "template" first. G1, G9, G18: "format" first, both words in the title. | **"Format" first, "template" second, both in the title.** | Worldwide the two are equal (Trends 7.2 vs 7.1); "format" is the UAE's first suggestion and the local word in Egypt and the Gulf. |
| 7 | Definition page | S3: inside the glossary. G1: own page, P1. G18 and G24: build with the template, P0. | **Own page, P0**, built in the same sprint as the template. | With Egyptian volume near zero, an assistant quoting our definition is the second-best path to a buyer. One clean answer on one URL. |
| 8 | DPR template rank | G9 and G17: rank 6. G18: down to 8. | **Down.** Cover DPR inside the template and definition pages; split it out only when Search Console shows DPR queries. | "dpr format" is the smallest, noisiest phrase measured (110 zero weeks) and collides with DPR Construction. |
| 9 | Arabic | G1: "the open field", measure now, Arabic template first when `/ar` ships. G17: Daftra owns the exact phrase. G18: below threshold even in Egypt; hold behind Keyword Planner. | **Hold.** Measure in Keyword Planner first. When it ships, use "نموذج", pair "عن سير العمل" with a site word, and aim to be the better answer (Excel file plus filled sample plus the evening PDF), not the first. | G18 and G17 are observed; G1's openness was inferred from one PlanRadar page. |
| 10 | FAQ markup | S3: FAQ block with FAQPage markup on home. S1: FAQ rich result retired in 2026, keep FAQ as HTML. S4: optional, generate from the visible list. G24: 8 of 10 most citable pages carry FAQPage schema. | **Visible FAQ in HTML: yes. FAQPage JSON-LD: generate it from the same list once wording is final.** Expect nothing from Google; it costs nothing; other parsers may read it. | Google stopped showing FAQ rich results on 7 May 2026 and removed the docs on 15 June 2026 (S4 has the precise dates; S1's "15 June" is the docs removal). |
| 11 | One-sentence definition length | S2 and S4 propose: "Klarable makes operations software for construction, contracting and trading companies in Egypt. Its first product, Klarable Field, sends the owner every site's daily report by evening." G2: keep the key sentence under 150 characters. | **Keep it as two sentences, each self-contained and under 150 characters.** The whole is 185 characters, too long for one citation span. The product sentence on the home page is the 94-character one. | Claude's `cited_text` limit and span-level citation in Gemini and Copilot (Strong). |
| 12 | Organization.description | S2: use the one-sentence definition. S4: use `DESCRIPTOR` until the definition is approved and visible. | **S4's rule.** Markup never says what the page does not. | Google: "Don't mark up content that is not visible" (Strong). |
| 13 | `operatingSystem` on Field | S2: "Web, Android, iOS". S4: only what is true; Omar must say how Field runs. | **Leave it out until Omar confirms.** Pick `WebApplication` if it runs in the browser. | Never claim what is not true. |
| 14 | SoftwareApplication on `/field` | S1: only if Omar wants it. S2 and S4: ship it, no offers or ratings. | **Ship it.** The Rich Results Test will flag a missing rating; that is expected and has no ranking effect. | Labels the product for Bing, Copilot and other parsers (Microsoft, Moderate). |
| 15 | Logo file | S1: `klarable-mark-512.png`. S4: `klarable-logo-512.png`. | **Use S4's name and spec**: ink symbol on white, 512x512 PNG, also the avatar on every profile. | One file, one name. |
| 16 | Reddit and Quora | S2: Reddit and Quora for Perplexity and Google. G2: ChatGPT's Reddit share fell from about 60% to about 10% in Sep 2025; Quora declined in AI Mode. | **Reddit for Perplexity and Google only; drop Quora.** Disclosed answers to real threads, no promotion. | Semrush Nov 2025 (Moderate). |
| 17 | GEO rewrite percentages | S2 cites +40.9% for quotations, +30.6% for statistics (Aggarwal 2024). G2: C-SEO Bench finds such rewrites mostly ineffective. | **Keep real quotes, real sourced numbers and cited sources because readers need them. Stop quoting the percentages as expected gains.** | NeurIPS 2025 benchmark is the stronger, later evidence. |
| 18 | Does ranking matter for AI? | S2 implies rank leads to citation. G2: only 38% of AIO citations come from the top 10 (Mar 2026); ChatGPT overlaps Google's top 10 about 8% to 12%; Perplexity tracks Google closely. | **Classic SEO still pays for Perplexity and AI Overviews. For ChatGPT and Gemini, answering one exact sub-question well matters more than rank.** So long-tail pages can be cited before they rank. | Method differences (domain vs URL, head vs long tail) explain part of the gap. |
| 19 | YouTube | S2: one 2-minute demo. G2: a series of 5 to 8 short videos plus one creator video. | **A series.** | YouTube is the top cited domain in AIO and AI Mode; 69% of cited long videos have under 10,000 views (Profound, Nov 2026; Moderate). |
| 20 | Template page is "highest volume" | S3 (from autocomplete breadth). G18: below threshold in Egypt. | **True worldwide and in the Gulf, not in Egypt.** Expect template traffic from the UAE, Qatar, Saudi Arabia, East Africa and South Asia. Build for the Gulf; do not be surprised by Ethiopia in Search Console. | Trends country lists (Moderate). |
| 21 | Gulf in copy and markup | G24 drafts "Egypt and the Gulf" in `llms.txt`. S4: `areaServed` is Egypt only until a Gulf customer exists. Approved line: "Egypt first, then the Gulf." | **Markup: Egypt only. Copy: the approved line "Egypt first, then the Gulf."** The definition sentence says Egypt. | Do not claim a market before it is true. |

---

## 3. Findings ranked by evidence and impact for the home page

| # | Finding | Evidence | Impact | Source |
| --- | --- | --- | --- | --- |
| 1 | Nothing invites indexing: no robots, sitemap, canonical, JSON-LD, Search Console or Bing property; domain 5 days old | Strong (live checks, re-checked today) | High | S1, G1, G9, G17 |
| 2 | Google: crawling takes "a few days to a few weeks"; a crawl request does not guarantee inclusion; `site:` is not a reliable index check, use URL Inspection | Strong | High (sets launch timing) | G1 (Google docs) |
| 3 | `WebSite` markup on the home page is the strongest signal for the site name; `og:site_name`, `<title>` and headings also count | Strong | High (Klarna risk) | S1, S4, G1 |
| 4 | `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `bingbot` decide inclusion in each assistant's answers; none of the AI crawlers runs JavaScript; our static HTML is readable | Strong (vendor docs) / Moderate (Vercel data) | High | S1, S2 |
| 5 | Assistants cite short spans; Bing says assistants "don't read a page top to bottom" and pick pieces; Claude sees `page_age` | Strong | High | S2, G2 |
| 6 | The H1 and title disagree today; Google builds title links from title, H1, `og:title` and prominent text, and may rewrite | Strong | High | S1 |
| 7 | "Daily site report" and "site diary" are the largest phrases worldwide, roughly equal; "construction daily report" is about half | Moderate (Trends) | High (title and copy) | G18 |
| 8 | No vendor uses "daily site report" in a title or H1 (25 page heads) | Moderate | High | S3, G9 |
| 9 | Egypt: all construction phrases below Trends threshold; UAE and Qatar in the top share group; three home markets roughly equal in raw "daily report" searches, US about 50 times larger | Moderate (shares), Weak (raw conversion) | High (expectations) | G18 |
| 10 | Category pages that get cited share: a "What is..." H2 with a 1 to 2 sentence answer, FAQ, numbered steps, a table, a downloadable file, a real 2026 modified date | Moderate (27 pages read, 10 analysed) | High (page template) | G24 |
| 11 | No English category page mentions Egypt, Saudi Arabia, the UAE, the Gulf or Arabic (0 of 11) | Moderate | High (positioning) | G24 |
| 12 | Vendor sites are 54% to 73% of AI citations; owned content only 4.3% on category prompts (mostly other vendors) | Moderate | High | G2 |
| 13 | Branded web mentions (0.66) and YouTube mentions (0.74) correlate with AI visibility; backlinks and page count near 0.2 | Weak to Moderate (correlation, tool vendor) | Medium | S2, G2 |
| 14 | Pricing is 12% of AI claims about brands but 24% of wrong claims; silence invites competitors' prices | Moderate | Medium (FAQ line) | G2 |
| 15 | Keyword stuffing lowers AI visibility; most C-SEO rewrites don't work | Strong | Medium (what not to do) | S2, G2 |
| 16 | Lab LCP 2.46 s on `/` (sub-line fades in after 600 ms; opacity-0 elements excluded from LCP); 1,461 DOM nodes; 11 dialogs | Moderate (one lab run) / Strong (thresholds) | Medium | S1 |
| 17 | Google does not index inline SVG or CSS images as images; key facts must be HTML text, not images, canvas, accordions or PDFs | Strong | Medium (art direction) | S1, S2 |
| 18 | Collisions: "DPR" (DPR Construction), "daily progress report" (school forms), "site report" (Netcraft), "construction app" (apprenticeships), "تقرير يومي عن سير العمل" (Saudi school exercise) | Moderate | Medium | S3, G18 |
| 19 | Country-named software searches ("construction software egypt") return no suggestions; only the UAE shows a little | Moderate | Medium (no country pages) | S3 |
| 20 | App-store listings take 4 of the top 12 for "construction daily report app" on Brave | Moderate (one engine, one query) | Low now (decision on Play Store) | G24 |
| 21 | AI summaries cut clicks (Pew: 8% vs 15%; 1% click a summary link); being cited lifts CTR (Seer: 0.70% vs 0.52%) | Strong (Pew) / Moderate (Seer) | Medium (goal is being named, not the click) | S2, G2 |
| 22 | `llms.txt`: Google ignores it; no engine says it reads it; 3 of the 7 leading domains have one | Strong (Google) / Moderate | Low | S1, S2, G24 |

---

## 4. Rules for the home page

These are the concrete rules the home page build must follow. Rules marked (copy) need Omar's approval.

### 4.1 Words in the head

1. **Title** (copy): `Klarable: daily site report app for construction companies` (58 characters). Brand first, then the job and the product word. Never "construction management software"; it is the wrong shelf and the most contested phrase.
2. **Meta description** (copy), one or two sentences naming Field, the outcome and the market, for example: "Site engineers send the day's report from their phone. The owner gets a clean PDF every evening and every site on one screen. Egypt first, then the Gulf." (153 characters; Google sets no length cap.)
3. **`og:title` equals the title. Add `og:url`, `og:type`, `og:site_name` ("Klarable") and `og:locale`.** Two of the four required OG properties are missing today; LinkedIn and WhatsApp previews read them, and that is where Egyptian contractors will share the link.
4. **Self-referencing canonical, set per page through a `pageMeta()` helper, never in the root layout.** Next merges metadata shallowly; a canonical in the layout would point every page at home.
5. **`<html lang="en">`** stays. No hreflang until Arabic pages exist.

### 4.2 Words on the page

6. **Keep the H1** (brand call). Directly under it, in plain HTML text, the definition line (copy): "Klarable Field is a daily site report app for construction and contracting companies in Egypt." It must render at full opacity at first paint.
7. **One H2 carries the job phrase** (copy), for example "A daily site report app built for contractors" or "What goes into a daily site report". Leaders put the keyword in the title and an H2, not always the H1.
8. **Say the synonyms once, honestly**: "Also called a site diary, a daily log or a DPR." One sentence catches the four phrase families without stuffing.
9. **Say the market as a fact in text**, not only inside sample data: the approved line "Egypt first, then the Gulf." and "Cairo" in the footer.
10. **Name the founders in text** with roles (Omar Sadek, product and engineering; Mohammed Shoukry, customers). Assistants answering "who makes Klarable" need it, and it is part of the entity.
11. **The sample report stays HTML text** (Tower B, New Cairo). It is the most concrete proof on the page and it is readable by every crawler. Label it sample data. Never as an image.
12. **FAQ in visible HTML, question-shaped, buyer's real words.** Include at least: "What is a daily site report?", "How much does Klarable Field cost?" (one honest pricing sentence, decided by day 14), "Does it work without signal on site?", "Is it in Arabic?", "Who sees the reports?", "How is it different from WhatsApp and Excel?". Each answer opens with a self-contained sentence under 150 characters.
13. **Descriptive internal links** to `/field`, the template page and the definition page: "free daily site report format", not "learn more". Real `<a href>`, never buttons.
14. **No key fact only in art, animation, accordion, tab or PDF.** The crew and props carry no facts. Text inside images is never acceptable for anything that should be read or indexed.
15. **One copy of the contact dialog in the layout**, not 11. Repeated boilerplate dilutes what assistants read and looks spammy to text extractors.
16. **Fresh and honest dates.** Sitemap `lastmod` set by hand when content changes; never `new Date()`.

### 4.3 Structure and speed

17. **Hero text paints at first render.** Animate the entrance with `transform` only; keep the per-word rise on the H1 if Omar loves it, but no opacity-0 start on the headline, sub-line or CTA row. Target lab LCP under 1.5 s on a 4x-throttled phone.
18. **Render the crew once** (no hidden desktop and phone duplicates), or mount it on the client after hydration with a sized placeholder. `content-visibility: auto` on long lower sections. Target under 1,000 DOM nodes and under 150 KB raw HTML.
19. **Pause the crew's animation loop** when the hero is off-screen and while a dialog is open (INP risk on mid-range Android).
20. **Stay static.** No `cookies()` or `headers()` in pages; metadata is then in `<head>` for every bot.
21. **Real art used sensibly, for search too**: if one illustration should appear in image search or shares, export it as PNG or WebP and place it as an `<img>` with real alt text. Decorative inline SVG stays `aria-hidden`.

### 4.4 Structured data on `/`

22. One `@graph`: `WebSite` (`name: "Klarable"`, `url`, `publisher`), `Organization` (`@id https://klarable.com/#org`, logo PNG 512x512, `email`, `address` Cairo EG, `areaServed` Egypt, `knowsAbout`, `founder` stubs, `contactPoint` sales email), a `SoftwareApplication` stub for Field, and `WebPage` whose `name` equals the live `<title>`. Code is in S4 sections 6 and 7.
23. **Built from the same constants the page prints** (`copy.ts`, `products.ts`, a new `entity.ts`). Null facts are dropped. A build script fails on placeholders, on `aggregateRating`/`review`, and on a title mismatch.
24. **Never ship**: price, rating, review, award, `SearchAction`, `LocalBusiness`, `alternateName: "Klarable Field"`, any mention of Klarna, `sameAs` to profiles that do not exist yet.

---

## 5. Site-wide plumbing (ship this week, in this order)

**PR A** `feat(website): robots, sitemap, canonical, OG, JSON-LD, llms.txt` (about 350 lines, no design change)

- `src/lib/site.ts` with `SITE_URL`, `SITE_NAME`, `pageMeta()`; every `page.tsx` uses it.
- `app/robots.ts`: one `*` allow rule plus the `Sitemap:` line. Do not block `/_next/`.
- `app/sitemap.ts`: real pages with hand-set `lastModified`.
- `/about` gets its own title ("About Klarable: the team behind Klarable Field", 46 characters) and description. Product titles keep `title.absolute`.
- `src/lib/entity.ts`, `src/lib/schema.ts`, `components/site/json-ld.tsx`: home, `/about` (`AboutPage` plus full `Person` nodes) and `/field` (`SoftwareApplication`, `BreadcrumbList`) graphs. No `SoftwareApplication` for CRM or Office until they are sold.
- `public/llms.txt`: the short draft (G24 section 7, with S2's "no public customers, reviews or prices yet" line). Low priority, one hour.
- Logo PNG at `public/brand/logo/klarable-logo-512.png`.
- `scripts/check-jsonld.mjs` after `next build` in CI.

**PR B** `perf(website): LCP and HTML weight`: hero transform-only entrance, one shared dialog, crew rendered once, `content-visibility`, `/field` hero image `loading="eager" fetchPriority="high"` with a static import.

**By hand (Omar, one sitting)**

1. Search Console Domain property by DNS TXT in Cloudflare; submit the sitemap; URL Inspection and "Request indexing" for `/` and `/field` only.
2. Bing Webmaster Tools: "Import from Google Search Console"; submit the sitemap; turn on IndexNow (key file plus a post-deploy ping).
3. Confirm "Search generative AI features" is on; confirm Vercel "Block AI Bots" is off.
4. Rich Results Test and validator.schema.org on `/`, `/about`, `/field` (expect "Software App: missing rating", which is fine).
5. LinkedIn company page (`linkedin.com/company/klarable`) and both founders' profiles; add the URLs to `sameAs`; show a LinkedIn link under each founder on `/about`.
6. Day 7 and day 14: URL Inspection on both URLs, then the brand checks (B1 to B4 in section 11).
7. PSI on `/` and `/field` after PR B. Optional: `@vercel/speed-insights` for real-user vitals from Egypt.

---

## 6. The page plan beyond home (final ranking)

Merged from S3, G1, G9, G17, G18 and G24. Titles under about 60 characters; title, H1, `og:title` and first paragraph agree. Every guide follows the shape cited pages share: definition first, numbered steps, one table, FAQ at the end, a real "last updated" date, Omar's byline, and an invented Egyptian sample site.

| Rank | URL | Primary phrase | Title (draft) | H1 (draft) | When | Keep / drop rule once a SERP is observed |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | site-wide | get indexed | PR A, PR B, verification | | Now | Always first |
| 1 | `/` | Klarable; daily site report app | `Klarable: daily site report app for construction companies` | Keep H1; definition line under it | Now | If "Did you mean klarna" shows, strengthen brand signals before anything else |
| 2 | `/daily-site-report-template` | daily site report format | `Daily site report format and template (free Excel, PDF)` | `Daily site report format, free to download` | Days 1 to 21 | Keep if the top 10 for "daily site report format" is mostly Scribd, PDFs, forums, YouTube and blogs; drop a rank if 5+ big-vendor or library pages carry the exact phrase |
| 2b | `/guides/what-is-a-daily-site-report` | what is a daily site report; site diary; DPR | `What is a daily site report? Site diary and DPR explained` | `What is a daily site report?` | Days 1 to 21 | Keep if no single strong definition page holds the top 5 |
| 3 | `/field` | daily site report app | `Daily site report app for construction \| Klarable Field` | Keep `The daily site report, sent before anyone leaves site.` | Now (head fixes) | Keep if app stores and small vendors show; expect little traffic either way |
| 4 | `/guides/how-to-write-a-daily-site-report` | how to write a daily site report | `How to write a daily site report (with a filled example)` | `How to write a daily site report` | Days 1 to 30 | Keep if thin blogs or videos hold the top 5 |
| 5 | `/compare/whatsapp-vs-daily-report-app` | daily report whatsapp | `WhatsApp daily reports vs a daily report app` | `Daily reports on WhatsApp, or in an app?` | Days 22 to 45 | Low cost; keep. The main rival on this angle (Opteam) blocks AI crawlers |
| 6 | `/compare/daily-site-report-apps` | best daily site report app Egypt / Gulf | `Best daily site report apps for contractors in Egypt` (trim of G24's 65-character draft) | `Daily site report apps for contractors in Egypt and the Gulf` | Days 22 to 60, if Omar agrees | Facts verified on each vendor's site that week; disclosure; method and date shown |
| 7 | `/templates/daily-manpower-report` | daily manpower report format in excel | `Daily manpower report format (free Excel template)` | `Daily manpower report format` | Days 46 to 90 | Keep if uploads and video hold the top 10 |
| 8 | `/compare/excel-vs-daily-report-app` | daily site report excel | `Excel daily site reports vs an app: when to switch` | `Excel or an app for daily site reports?` | Days 46 to 90 | |
| 9 | `/guides/daily-site-records-and-delay-claims` | daily records, delay claims | `Daily site records and delay claims: what to write down` | same idea | Days 46 to 90 | Cite the SCL Protocol and FIDIC from primary text; no legal advice |
| 10 | `/glossary` | site terms | `Construction site terms, explained \| Klarable` | `Construction site terms, explained` | Days 46 to 90 | One page, 30 to 40 terms; split a term only when Search Console shows demand |
| 11 | `/templates/daily-progress-report-dpr` | dpr format for construction site | `DPR format for construction sites (free Excel template)` | `Daily progress report (DPR) format for construction sites` | When Search Console shows DPR queries | |
| later | Gulf page (English, UAE and Qatar first) | daily site report app UAE | | | When real Gulf features exist | One page for the Gulf, never city-swapped copies |
| later | `/ar` template page | نموذج تقرير يومي | `نموذج تقرير يومي عن سير العمل بالموقع (Excel وPDF مجانًا)` (needs a native read) | `نموذج التقرير اليومي لموقع المقاولات` | After Keyword Planner | |

**Do not build**: country pages for Egypt or Saudi Arabia; "construction management software" pages; one template page per format word; AI-written filler at volume. Google calls the first and third doorway abuse and the last scaled content abuse (Strong).

**Files on the template page**: a real `.xlsx` (no macros, clean tabs, Excel first because our markets ask for Excel first), a PDF with a text layer at a stable descriptive URL, Word and Google Sheets. No email gate: a gated file cannot be read by search engines or assistants. Optional "email me the Excel".

---

## 7. Entity and off-site plan (90 days)

**The master record** (`src/lib/entity.ts`, copied character for character to every surface): Name "Klarable"; website `https://klarable.com`; category line (approved `DESCRIPTOR`); definition in two sentences once approved and visible; product "Klarable Field"; Cairo, Egypt; contact@klarable.com; founders and roles in the same order everywhere; logo PNG. Legal name, founding date, street address and phone stay out until Omar supplies real values. A field is added everywhere on the same day, or nowhere.

| Window | Do | Owner | Evidence for it |
| --- | --- | --- | --- |
| Days 1 to 14 | PR A, PR B, Search Console, Bing, IndexNow; definition line; pricing sentence decided; LinkedIn page and founders' profiles; Crunchbase; reserve handles (X, Instagram, YouTube, TikTok, Facebook, GitHub) without adding them to `sameAs` | Omar, session | Strong (plumbing), Moderate (LinkedIn citations) |
| Days 1 to 21 | Template page with files; definition page; how-to guide started; baseline prompt panel run once the plumbing is live | Omar writes, session builds | Moderate |
| Days 22 to 45 | G2 vendor profile ("Construction Daily Report"); Capterra/GetApp/Software Advice under construction management (no daily-log category exists); first 3 YouTube videos; founders post twice a week plus one LinkedIn article a month; disclosed Reddit answers; WhatsApp page; day-45 panel | Omar, Mohammed | Moderate |
| Days 46 to 90 | Delay-claims guide; glossary; videos 4 to 8; one creator video (disclosed if paid); 10 to 15 press pitches with an angle ("why Egyptian contractors still run sites on WhatsApp"), one trade-press byline by Omar; survey of site engineers drafted with Mohammed; day-90 panel | Omar, Mohammed | Moderate (B for specialty press as the niche lever) |
| Not yet | Google Business Profile, Bing Places, Apple Business Connect (only with a staffed, signed Cairo office); Wikidata and Wikipedia (only after independent press, never by us); Product Hunt (only when Field can be shown end to end) | | Strong (platform rules) |

Video titles use plain query words and carry the canonical sentence and a transcript: "How to write a daily site report (Egypt)", "Daily site report format in Excel, and why it breaks", "What the owner sees at 7 pm", a 2-minute demo.

---

## 8. Ideas worth doing with ten times the resources

Each one is honest, fits the brand rules, and targets a slot the research found empty. All are Hypothesis until measured.

1. **Publish the reference daily site report for Egypt and the Gulf.** A free, openly licensed format (Excel, PDF, Google Sheets, and a bilingual Arabic and English PDF version of the form for the site, page in English) with every field explained: manpower by trade, equipment hours, work against BOQ items, materials received, delays with cause and duration, instructions received, tomorrow's plan, signatures of site engineer, PM and consultant, the Sat to Thu week. Positioned as a standard, not a lead magnet. It is the thing other people link to and assistants quote. (Needs Omar's OK on the bilingual PDF.)
2. **Show the evening PDF as an indexable page.** Nobody shows "this is what the owner gets at 7 pm" (S3). A sample PDF page in HTML plus a downloadable PDF, invented site, labelled sample data. It is proof, art and an SEO asset at once.
3. **Worked examples by trade, only where the document really differs.** A filled day for an MEP subcontractor, an aluminum facade installer and an equipment-rental site. Each is a section of the template page with its own anchor, not a separate thin page, unless Search Console later shows distinct demand.
4. **Original data, honestly gathered.** A short survey of site engineers and owners in Egypt (Mohammed's network) on how daily reports are done today: WhatsApp, Excel, paper, time spent, who reads them. Publish method and sample size, never round up. Original numbers are the one thing journalists and assistants cite and competitors cannot copy.
5. **The records-and-claims explainer as Omar's expert piece.** Sourced from the SCL Delay and Disruption Protocol and FIDIC record clauses (verify clause numbers), connecting the daily report to the monthly payment claim, which no competitor does. Run it as a trade-press byline and a guide on klarable.com.
6. **A free "format builder" page.** Pick your trades, equipment and signatories, download a tailored Excel daily report. Useful, linkable, and it shows how Field thinks. Keep it a static, crawlable page with the explanation in HTML; the tool is an extra.
7. **A YouTube series filmed on real sites with permission**, short and specific, plus Arabic voice-over versions. Small, specific videos are what AI Overviews cite.
8. **A quarterly human-run visibility panel.** 15 phone searches from Cairo and a UAE exit, 30 prompts across 7 engines, logged in one sheet. It is the only way to see what this research could not.
9. **Pricing sentence as content.** One honest line on `/field` and in the FAQ (for example "priced per company, agreed after a demo; no per-user fees", only if true). It prevents assistants from filling the gap with PlanRadar's per-user price.
10. **A Play Store listing, if Field ships as an app.** Store listings took a third of the results for the app query on Brave.

---

## 9. What not to do

| Don't | Why | Evidence |
| --- | --- | --- |
| Hidden text, "instructions to AI", strategic text sequences | Manipulation; breaks Google spam policy; one exposure wrecks trust | Strong |
| Keyword stuffing, repeated synonyms | Lowers AI visibility; against Google policy | Strong |
| Country or city pages with swapped names; one page per format word | Doorway abuse | Strong |
| Many thin AI-written pages for fan-out queries | Scaled content abuse | Strong |
| Fake reviews, invented customers or stats, rating markup | Google review policy (Jul 2026 update) and Klarable's own rule | Strong |
| Bumping `dateModified` with no visible change (as one competitor does) | Google says dates must reflect real updates; trust risk | Strong |
| Blocking AI crawlers | Removes us from the answers we want | Strong |
| Auto-redirect by language or IP | Googlebot crawls mostly from the US and would never see other versions | Strong |
| Hreflang before Arabic pages exist | Hreflang to a 404 is worse than none | Strong |
| GBP with a virtual office | Ineligible; suspension leaves a bad trail | Strong |
| Our own Wikipedia or Wikidata item | Fails notability; conflict of interest | Strong |
| Paid listicle placement without disclosure | Advertising rules; editors and assistants discount it | Moderate |
| Ranking any page by "volume" before Keyword Planner | No absolute volume exists yet | Moderate |

---

## 10. Measurement

| What | Tool | Cadence |
| --- | --- | --- |
| Indexing | Search Console and Bing URL Inspection (not `site:`) | Day 7, day 14, then monthly |
| Queries, impressions, positions | Search Console Performance, filtered by country (Egypt, Saudi Arabia, UAE, US); queries at position 8 to 30 are the next edits | Weekly from week 4 |
| AI citations | Bing Webmaster AI Performance (citations, cited pages, grounding queries); Search Console AI feature data | Monthly |
| AI referrals | Referrers: chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com, claude.ai | Monthly |
| What assistants say | G2's 30-prompt panel, 7 engines, scored per engine; 3 runs for key prompts | Baseline after plumbing, day 45, day 90, then monthly |
| Demo source | "How did you hear about us?" with "ChatGPT or another AI" as an option | Every booking |
| Real-user vitals | Vercel Speed Insights, Egypt and Gulf | Monthly |

**Honest day-90 targets**: brand prompts ("What is Klarable?", "What is Klarable Field?", "Who founded Klarable?") answered correctly by at least 4 of 7 engines; the pricing prompt answered with our sentence by at least 3; a klarable.com guide cited for a how-to or template prompt by at least 1 engine; the first non-zero line in Bing AI Performance; klarable.com first for "klarable" on Google and Bing.

---

## 11. Open gaps and how to close them

| Gap | Close it with | Who, time |
| --- | --- | --- |
| No observed SERP for any query | Phone check of 15 queries in a signed-out window from Cairo, then once with a UAE exit, using G17's sheet: B1 "klarable", "daily site report format", "daily site report template", "construction daily report template excel", "daily site report app", "construction daily report app", "how to write a daily site report", "what is a daily site report", "dpr format for construction site", "daily manpower report format in excel", and the four Arabic core queries. Record PAA questions (they become FAQ items), AI Overview citations, video packs | Omar or Mohammed, 45 minutes |
| No observed AI answer | G24's 20-minute manual panel, after the plumbing ships | Omar, 20 minutes |
| No absolute volume | Keyword Planner per country and per language with G18's two paste lists; Bing Keyword Research after verification | Omar, 90 minutes |
| If an agent should run the SERP panel | It must run alone in a fresh turn, before any other research agent; 48 queries fit one budget. Its results are US-based and show no PAA or AIO | Orchestrator |
| Words buyers actually say | Mohammed logs the words on the first 10 calls: "daily report", "site report", "DPR", "تقرير يومي", "يومية" | Mohammed |

---

## 12. Decisions Omar owns

1. Approve the home title, meta description, definition line and the H2 (section 4).
2. The honest public pricing sentence (by day 14).
3. How Klarable Field runs (browser, Android, iOS) and whether the app has English (decides `operatingSystem` and `inLanguage`).
4. Legal name, founding date, address, phone: supply real values or leave them out.
5. Founders' LinkedIn URLs, and OK to show them on `/about`; whether `sadekomar.com` links to Klarable.
6. Who adds the Search Console and Bing TXT records in Cloudflare, this week.
7. Whether a Klarable-written comparison page that includes Klarable is acceptable, with disclosure.
8. Whether a bilingual Arabic and English PDF of the form is acceptable as a download on an English page.
9. Whether Omar appears on camera for the video series.
10. Whether Field ships to Google Play.
11. Whether CRM and Office count as on sale (decides their `SoftwareApplication` nodes).
12. Optional: hold `klarable.ai` and `klarable.app`; a trademark check on "Klarable" in Egypt and the GCC (WIPO Global Brand Database).

---

## 13. Key sources

Primary, engines and frameworks (Strong):

- Google, Title links: https://developers.google.com/search/docs/appearance/title-link
- Google, Site names: https://developers.google.com/search/docs/appearance/site-names
- Google, Snippets: https://developers.google.com/search/docs/appearance/snippet
- Google, Consolidate duplicate URLs: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Google, Sitemaps overview and build: https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview, https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Google, Ask Google to recrawl: https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
- Google, `site:` operator: https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site
- Google, Organization structured data: https://developers.google.com/search/docs/appearance/structured-data/organization
- Google, Software app structured data: https://developers.google.com/search/docs/appearance/structured-data/software-app
- Google, General structured data guidelines: https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- Google, Search Central updates log (FAQ rich result removal, breadcrumbs, review guideline): https://developers.google.com/search/updates
- Google, AI features and your website: https://developers.google.com/search/docs/appearance/ai-features
- Google, Creating helpful content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google, Spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Google, Core Web Vitals: https://developers.google.com/search/docs/appearance/core-web-vitals
- Google, Image SEO: https://developers.google.com/search/docs/appearance/google-images
- Google, Localized versions and multi-regional sites: https://developers.google.com/search/docs/specialty/international/localized-versions, https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites
- Google Business Profile guidelines: https://support.google.com/business/answer/3038177
- Google Trends data FAQ: https://support.google.com/trends/answer/4365533
- Google Ads, Keyword Planner volumes: https://support.google.com/google-ads/answer/3022575
- web.dev, LCP: https://web.dev/articles/lcp; DOM size: https://web.dev/articles/dom-size-and-interactivity
- Bing Webmaster blog, sitemaps in AI search: https://blogs.bing.com/webmaster/2025/7/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search/
- Bing Webmaster blog, AI Performance report: https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/
- Microsoft Advertising, content for AI search answers: https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers
- OpenAI crawlers: https://developers.openai.com/api/docs/bots; ChatGPT search help: https://help.openai.com/en/articles/9237897-chatgpt-search
- Anthropic crawlers: https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler; web search tool: https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool
- Perplexity bots: https://docs.perplexity.ai/guides/bots
- Next.js metadata, robots, sitemap, JSON-LD: https://nextjs.org/docs/app/api-reference/functions/generate-metadata, https://nextjs.org/docs/app/guides/json-ld
- schema.org Organization, SoftwareApplication: https://schema.org/Organization, https://schema.org/SoftwareApplication
- Wikidata notability: https://www.wikidata.org/wiki/Wikidata:Notability

Research (Strong to Moderate):

- Puerto et al., C-SEO Bench, NeurIPS 2025: https://arxiv.org/abs/2506.11097
- Aggarwal et al., GEO, KDD 2024: https://arxiv.org/abs/2311.09735
- Chen et al., GEO: How to Dominate AI Search, 2025: https://arxiv.org/abs/2509.08919
- Pew Research, clicks with AI summaries, Jul 2025: https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/

Industry data (Moderate to Weak, correlational, tool vendors):

- Profound, enhanced citation categories (Jan 2026): https://tryprofound.com/blog/enhanced-citation-categories
- Profound, where AI citations come from (Jul 2026): https://tryprofound.com/blog/where-do-ai-citations-come-from
- Profound, LinkedIn for professional queries (Mar 2026): https://tryprofound.com/blog/linkedin-is-the-most-cited-domain-for-professional-queries-in-ai-search
- Profound, YouTube in AIO and AI Mode (Nov 2026): https://tryprofound.com/blog/youtube-is-the-most-cited-domain-in-google-ai-overviews-and-ai-mode
- Profound, inaccurate AI claims (Aug 2026): https://tryprofound.com/blog/where-do-inaccurate-ai-claims-come-from
- Ahrefs, AIO citations and the top 10 (Mar 2026): https://ahrefs.com/blog/ai-overview-citations-top-10/
- Ahrefs, AI brand visibility correlations (Dec 2025): https://ahrefs.com/blog/ai-brand-visibility-correlations/
- Semrush, most-cited domains in AI (Nov 2025): https://www.semrush.com/blog/most-cited-domains-ai/
- Seer Interactive, AIO and CTR (Nov 2025): https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update

Observed this research run (Moderate): Google Trends charts (G18); Brave Search result pages for "construction daily report app" and "best construction daily report app" (G24); 27 category pages and their robots and `llms.txt` (G24); 25 vendor page heads (S3, G9); 260 autocomplete lists (S3); live klarable.com checks (S1, G1, G9, G17, and this synthesis); Verisign RDAP and Cloudflare DNS (G1, G9).
