# S2. Getting found and recommended by AI assistants (GEO)

Track: generative engine optimisation. How ChatGPT, Perplexity, Gemini and Google AI Mode, Copilot and Claude find, choose and cite companies; llms.txt; AI crawler access; entity clarity; third-party mentions; and what a brand-new company with no customers can do in 90 days.

Research date: 4 Dec 2026. Read with: `s1-technical.md` (robots, sitemap, canonical, JSON-LD code, which this file does not repeat), `../conversion/c4-b2b-buying.md` section 2.6, `../competitors/k2-smb-tools.md` (competitors' llms.txt and schema), `../buyers/u3-records-claims.md` (the records and claims story we can be the definitive source on).

## How this was researched, and its limits

- The shared web-search budget was used up at the start of this track. No search ran. Every source below is a page I fetched directly and read (papers in full HTML, vendor docs in full). Where I could not fetch a page, I say so and do not cite it.
- I also tested the live site with curl: status codes, headings, and the response to each AI crawler's user agent.
- I could not query ChatGPT, Perplexity, Gemini, Copilot or Claude from this session. So there is **no baseline of what assistants say about "Klarable" today.** Section 9 gives the prompt panel to run by hand in week 1.

Evidence ratings used below:

- **A**: primary source from the engine or crawler owner about its own system (Google Search Central, Bing Webmaster blog, OpenAI, Anthropic, Perplexity, Apple docs).
- **B**: peer-reviewed or preprint research with a stated method (arXiv, KDD, EMNLP).
- **C**: large industry dataset with a stated method, but correlational and from a vendor that sells tools (Ahrefs, Profound, Cloudflare, Vercel, Pew is stronger and is marked B).
- **D**: my own test on the live site, or my inference.

---

## 1. The short version

1. **AI assistants mostly cite what others say about you, not what you say about yourself.** In the one study that measured it across engines, ChatGPT drew 93.5% and Claude 87.3% of their sources for well-known brands from third-party ("earned") pages; for software queries in the US, GPT-based search used 72.7% earned sources against Google's 45.4% (Chen et al. 2025, B). Ahrefs found branded web mentions correlate with AI Overview visibility at 0.664, three times the correlation of backlinks, 0.218 (C). For a company with zero mentions, this is the main job.
2. **But the engines can only cite pages they can read, and for a new niche the brand's own site is often the only source.** The GEO paper found that the low-ranked source gains most from good writing: adding citations, quotations and statistics lifted the fifth-ranked source's visibility by 98% to 115% (Aggarwal et al. 2024, B). Klarable will be that low-ranked source for a long time. Pages written to be quoted are our lever.
3. **The plumbing is missing today.** The live site returns 404 for `robots.txt`, `sitemap.xml` and `llms.txt`, and has no JSON-LD (D, also in S1). Every AI crawler I tested gets a 200 and the full text, which is good. The site is static, server-rendered HTML, which matters because none of the major AI crawlers run JavaScript (Vercel 2024, C).
4. **Allow every AI crawler, including training crawlers.** A marketing site has nothing to protect, and the model that has never read about Klarable cannot recommend it. Blocking `OAI-SearchBot`, `Claude-SearchBot` or `PerplexityBot` removes us from those engines' search answers (A). Keep "Search generative AI features" switched on in Google Search Console (A, new in 2026).
5. **llms.txt: ship it, expect little.** Google says Search ignores it (A). No engine owner has said it reads llms.txt for answers. It costs one file on a five-page site. Priority low, but do it in the same PR. Draft in section 5.
6. **Entity clarity is cheap and urgent.** "Klarable" is a new word one letter-cluster away from Klarna. Every assistant must see the same one-line fact everywhere: "Klarable is operations software for construction, contracting and trading companies in Egypt. Its first product, Klarable Field, sends the owner every site's daily report by evening." Same name, same sentence, on the site, JSON-LD, LinkedIn, Crunchbase, directories, founders' bios.
7. **Be the definitive source on one narrow thing nobody else covers well:** daily site reports for contractors in Egypt and the Gulf (what goes in one, why they win or lose delay claims, a free template). Vercel and the Chen paper both say a niche player wins by owning a narrow topic with deep, original material (C, B).
8. **Measure with real tools, not guesses:** Bing Webmaster Tools now has an AI Performance report that counts citations in Copilot and Bing AI answers (A, Feb 2026). Google Search Console shows query groups and impression share for AI Overviews and AI Mode (A). Add a fixed monthly prompt panel across six assistants.
9. **Do not game it.** Hidden prompt text and "strategic text sequences" work in lab tests (B) and break Google's spam policies. Fake reviews and invented numbers break Klarable's own rules. One exposure would cost more than all the gains.

---

## 2. How each assistant finds and picks sources

The common pattern: the assistant rewrites the user's question into several web searches ("query fan-out"), retrieves pages from a search index, reads the text of a few, and writes an answer that cites some of them. So there are three gates. **Be in the index. Be retrieved for the fan-out queries. Be the passage worth quoting.** Training data adds a fourth, slower path: what the model already "knows" without searching.

| Assistant | Index it searches | Crawler that decides inclusion | What we know about what it cites | Evidence |
| --- | --- | --- | --- | --- |
| Google AI Overviews and AI Mode | Google's own index, via "core Search ranking systems" | Googlebot. Page must be indexed and snippet-eligible, and the site must be "included in Search generative AI features in Search Console". `Google-Extended` does **not** control AI Overviews. | Same signals as Search. No special files or schema needed. Reddit, YouTube, Quora, LinkedIn, Gartner lead its citations. | A (Google), C (Profound) |
| Gemini app | Google Search for grounding | `Google-Extended` controls training and grounding in non-Search Gemini products | Most brand-friendly engine in Chen et al.: 25.1% of sources from brand sites for well-known brands, 21.2% for niche | A, B |
| ChatGPT search | OpenAI's index built by `OAI-SearchBot`, plus "other search providers" it partners with (OpenAI does not name them on its help page) | `OAI-SearchBot`. "Sites that are opted out of OAI-SearchBot will not be shown in ChatGPT search answers." Changes take about 24 hours. Host or CDN must also allow OpenAI's IP ranges. | Heaviest on earned media (93.5% for known brands). Wikipedia is its top cited domain (7.8%), then Reddit, Forbes, **G2 (1.1%)**, TechRadar. Near-zero overlap of sources across languages. | A, B, C |
| Copilot (Microsoft) | Bing index | `bingbot`, plus IndexNow for fast updates | Bing says accurate, current content matters "for inclusion and citation". Headings, tables and FAQ blocks help. Bing groups near-duplicate URLs and picks one. | A |
| Perplexity | Its own index from `PerplexityBot` | `PerplexityBot` ("allow PerplexityBot ... so your site appears in search results"). `Perplexity-User` fetches on demand and "generally ignores robots.txt". | More social and community sources: Reddit is top (6.6%), then YouTube, Gartner, Yelp, LinkedIn. 23.8% social sources for known brands. Somewhat fresher sources. | A, B, C |
| Claude | Its own search index from `Claude-SearchBot`; `Claude-User` fetches on demand | Blocking `Claude-SearchBot` "prevents our system from indexing your content for search optimization" | Heavily earned (87.3%). Most stable across languages of all engines tested; leans on English-language authority. Median source age 62 days in consumer electronics. | A, B |

Notes on the table:

- I could not confirm which third-party search provider ChatGPT or Claude use. A widely repeated claim says Claude's web search uses Brave; the TechCrunch article usually cited for it returned 404 when I fetched it, so I do not rely on it. The practical answer is the same either way: be indexed by Google, Bing, and each assistant's own bot.
- The Chen et al. numbers come from consumer verticals (cars, electronics, software, local services) in the US and Canada in August 2025. Construction software for Egypt is not in the sample. The direction (earned media dominates) is strong; the exact shares will differ for us.

### 2.1 What the GEO paper actually found (Aggarwal et al., KDD 2024, B)

The paper that named the field tested nine ways of rewriting a source page, on 10,000 queries (GEO-bench) against a GPT-3.5 answer engine, then on 200 queries against Perplexity.

| Rewrite | Visibility gain (word-count metric, GEO-bench) | On Perplexity | Use it on klarable.com? |
| --- | --- | --- | --- |
| Add quotations from credible people | +40.9% | +20.7% | Yes. Quote real people: the founders by name, and later real customers. Never invent a quote. |
| Add statistics | +30.6% | +8.7% (+37.2% on the subjective metric) | Yes, but only real, sourced numbers (public industry data, FIDIC/SCL facts from `u3`), never made-up product metrics. |
| Fluency | +28.0% | +7.9% | Yes. Plain, well-formed sentences. |
| Cite sources | +27.5% | +11.2% | Yes, on guide pages: link primary sources. |
| Technical terms | +17.6% | not reported in that table | Yes: the trade's real words (manpower, delay event, site diary, contemporary records, MEP, EPC). |
| Easy to understand | +14.0% | n/a | Yes. |
| Authoritative tone | +10.4% | +7.5% | Weak. Don't posture. |
| Unique words | +6.2% | -2.1% | No. |
| Keyword stuffing | **-8.3%** | -9.1% | No. It hurts. |

Two findings matter most for Klarable:

- **The gains flow to low-ranked sources.** For the source in fifth place, "cite sources" gave +115%, quotations +99.7%, statistics +97.9%. For the source in first place the same rewrites *lost* 20% to 30%. A new site starts at the bottom, so this is good news.
- **Combining fluency with statistics beat any single method by more than 5.5%.**

Limits the authors state: only two engines, both from 2023 and 2024; GPT-written tags; single-turn queries; engines change. Treat the ranking of methods as a guide, not a law.

### 2.2 Earned media and big-brand bias (Chen, Wang, Chen, Koudas, arXiv Sept 2025, B)

- For software queries, the share of earned (third-party) sources was 72.7% (US) and 74.2% (Canada) in GPT search, against 45.4% and 31.8% on Google. Brand-owned pages were 26.7% and 25.8% in GPT search, against 43.7% and 53.8% on Google. Social was near zero in GPT search.
- **Big-brand bias:** in a soft-drinks test, major brands took 56.3% of brand mentions in ChatGPT and 67.9% in Perplexity; niche brands 12.3% and 5.8%.
- The authors' advice for niche players: build "verifiable authority in one narrow niche" through deep expert content and specialty-press coverage; use YouTube and community discussion for Perplexity; let that grassroots authority carry over to the more conservative engines (Claude, ChatGPT).
- **Language:** GPT-style engines pulled local-language sources for non-English prompts, with near-zero overlap between languages; Claude stayed with English authority. "Build coverage in authoritative local-language media for each target market, not just translated pages." For Klarable this means: English is right for now (Claude, Gemini, Google), but Egyptian and Gulf buyers who ask ChatGPT in Arabic will get Arabic sources. An Arabic presence, starting with third-party Arabic coverage, belongs on the roadmap (S1 section 8 has the hreflang plan).
- **Structure:** comparison tables, pros and cons, explicit value statements and schema.org markup, so a model can "lift" reasons to recommend.

### 2.3 Off-site signals vs links (Ahrefs, May 2025, 75,000 brands, C)

Spearman correlation with how often a brand appears in Google AI Overviews:

| Factor | Correlation |
| --- | --- |
| Branded web mentions | 0.664 |
| Branded anchors | 0.527 |
| Branded search volume | 0.392 |
| Domain Rating | 0.326 |
| Referring domains | 0.295 |
| Backlinks | 0.218 |
| Number of pages on site | 0.17 |

Brands in the top quartile of mentions averaged 169 AI Overview mentions; the bottom two quartiles averaged 0 to 3. Correlation, not cause, and Ahrefs sells a mentions tracker. But it agrees with Chen et al. from a different angle: **being talked about beats being linked to, and beats having many pages.** A 5-page site with 40 genuine mentions will beat a 500-page site with none.

### 2.4 Where the clicks go (B and C)

- Pew Research (900 US adults, March 2025, browsing data, B): with an AI summary on the page, people clicked a normal result on 8% of visits, against 15% without one. Only 1% clicked a link inside the summary. AI summaries appeared on 60% of question-shaped searches and 53% of searches of 10 or more words.
- Ahrefs (300,000 keywords, April 2025, C): an AI Overview went with a 34.5% lower click-through for the top result.
- Vercel (June 2025, C): ChatGPT referred about 10% of new Vercel signups, up from 1% six months earlier. Tally reported AI search as its largest acquisition channel.
- Cloudflare (Jan to Jul 2025, C): Anthropic crawled 38,066 pages per referred visit in July, OpenAI 1,091, Perplexity 195, Google 5.4. 80% of AI crawling is for training.

What this means: AI answers will send few clicks, but the clicks are people who already have a shortlist. For a demo-led B2B product, **being named in the answer is the goal, the click is a bonus.** Gartner found 69% of B2B buyers still validate AI insights with a rep (in `c4`), so the demo call is where AI-sourced visitors confirm what they read.

---

## 3. Audit of klarable.com against this (4 Dec 2026, D)

| Check | Result | Verdict |
| --- | --- | --- |
| `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `Claude-SearchBot`, `PerplexityBot`, `bingbot` user agents | All get 200 and the full homepage text | Good. No Vercel bot block in the way. |
| Text in HTML without JavaScript | Yes. Static prerender; H1, sample report, FAQ all in raw HTML | Good. AI crawlers don't run JS. |
| `robots.txt` | 404 | Fix (S1 Fix 1). |
| `sitemap.xml` | 404 | Fix (S1 Fix 2). |
| `llms.txt` | 404 | Add (section 5). |
| JSON-LD | None | Fix (S1 Fix 5, plus section 6 here). |
| Canonical tags | None | Fix (S1 Fix 3). Bing says LLMs cluster near-duplicate URLs and may pick the wrong one. |
| Homepage H1 | "Every site's daily report, on your phone by evening." | Great for people. For machines, it never says "Klarable", "construction" or "software". The title and meta do. Add one plain "what it is" sentence high on the page (section 7). |
| Meta description | "Operations software for construction, contracting and trading companies." | Good category line, but no product, no place. |
| Mentions of Egypt / Cairo | Yes (sample data: New Cairo, Maadi, Obour) | Place appears only inside sample data. State the market as a fact. |
| Mentions of Saudi Arabia / UAE | None | Fine for now. Add only when true. |
| Visible FAQ | Yes, "Questions, answered." | Good. Keep as HTML. |
| Readable text weight | About 1,400 words on home, inflated by 11 copies of the contact dialog (S1) | Fix S1 Fix 8. Repeated boilerplate dilutes what gets quoted. |
| `/about` | "It started inside two working companies." Founders named. | Good bones for entity work. Needs plain facts: founded when, where based, founders' roles, link to LinkedIn. |
| Off-site presence | Not checked (no search). | Week-1 task: list every place "Klarable" appears. |

---

## 4. AI crawler access: the decision

**Recommendation: allow everything.** One `User-agent: *` / `Allow: /` rule, as in S1 Fix 1. Do not list bots one by one; that only creates ways to make mistakes.

Why allow even the training crawlers (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`)?

- Each vendor separates training from search. Blocking `GPTBot` does not remove us from ChatGPT search, and blocking `Applebot-Extended` does not remove us from Siri or Spotlight (A). So blocking training is a free choice, not a search penalty.
- But the model's built-in knowledge comes from training data. A model that has read klarable.com, our guides and our press can describe us even when it does not search. A marketing site has no proprietary content to protect.
- Google says it will support a shared `__usage_ai-training` robots signal from early 2027 (A). Revisit then; the answer for a marketing site will still be "allow".

What each bot does, for reference:

| Token | Owner | Purpose | If blocked |
| --- | --- | --- | --- |
| `OAI-SearchBot` | OpenAI | ChatGPT search index | Not shown in ChatGPT search answers |
| `GPTBot` | OpenAI | Training | Excluded from future training only |
| `ChatGPT-User` | OpenAI | Fetch when a user asks | robots.txt "may not apply" |
| `Claude-SearchBot` | Anthropic | Claude search index | Lower visibility in Claude search |
| `ClaudeBot` | Anthropic | Training | Excluded from future training |
| `Claude-User` | Anthropic | Fetch when a user asks | Claude can't read the page for that user |
| `PerplexityBot` | Perplexity | Perplexity index | Not surfaced in Perplexity |
| `Perplexity-User` | Perplexity | Fetch when a user asks | "Generally ignores robots.txt" |
| `Googlebot` | Google | Search, AI Overviews, AI Mode | Out of Google entirely |
| `Google-Extended` | Google | Training and grounding for non-Search AI | No effect on Search or AI Overviews |
| `bingbot` | Microsoft | Bing, Copilot | Out of Copilot |
| `Applebot` / `Applebot-Extended` | Apple | Siri, Spotlight, Safari / training | Extended only stops training |

Two more switches outside robots.txt:

- **Google Search Console, "Search generative AI features":** leave it on. Google requires it for AI Overviews and AI Mode, and it is the control for grounding there (A).
- **Vercel Firewall "Block AI Bots" rule:** make sure it stays off (Vercel offers it; our curl tests show it is off today).
- **No `nosnippet` or tight `max-snippet`** on any page. Google: "More restrictive permissions will limit how your content is featured in our AI experiences" (A).

---

## 5. llms.txt: verdict and draft

What it is: a Markdown file at `/llms.txt` proposed by Jeremy Howard in September 2024. One required H1, then an optional summary blockquote, free text, and H2 sections with link lists. Pages can also offer a clean `.md` version (A for the spec, llmstxt.org).

Evidence it helps: **weak.**

- Google: "It's completely fine if you decide to create and maintain LLMS.txt files", but Google Search ignores them (A).
- The spec page names no AI system that reads it at answer time. It notes that OpenAI, Anthropic and Google publish llms.txt for their developer docs, which is about coding agents reading docs, not about recommending vendors.
- Five of eight competitor sites in `k2` have one, several of them auto-generated by Yoast.

Verdict: add it in the S1 PR because it costs 20 lines and can only help an agent that does read it. It must say exactly what the page says. Do not build `.md` copies of pages; our HTML is already clean and static.

Draft (`apps/website/public/llms.txt`, update when facts change):

```markdown
# Klarable

> Klarable makes operations software for construction, contracting and trading companies, starting in Egypt. Its first product, Klarable Field, collects a daily site report from each site engineer on their phone and gives the owner or project manager every site's report, as a PDF and on one screen, by evening.

Klarable is a new company. It has no public customers, reviews or prices yet. Demos are booked by email at contact@klarable.com and take 30 minutes, at the customer's office or on a call. The website is in English.

Founders: Omar Sadek (product and engineering) and Mohammed Shoukry (customers).

## Products

- [Klarable Field](https://klarable.com/field): daily site reports. Each report covers people on site by trade, equipment, work done, deliveries, delays, safety, tomorrow's plan, photos and sign-off by the site engineer and project manager.
- [Klarable CRM](https://klarable.com/crm): planned.
- [Klarable Office](https://klarable.com/office): planned technical-office app.

## Company

- [About Klarable](https://klarable.com/about): who we are and how we work.
- [Home](https://klarable.com/): overview and sample daily report.
```

Rules: no claims that are not on the site; update the "planned" lines the day a product page changes; the summary sentence is the same one used in JSON-LD, meta and LinkedIn (section 6).

---

## 6. Entity clarity: make "Klarable" one unambiguous thing

An assistant has to decide what "Klarable" is from scattered text. A new coined word helps (few collisions) and hurts (no prior knowledge; models may "correct" it to Klarna, or guess it is fintech from "-able"). The fix is **consistency, repeated across independent places.**

### 6.1 The canonical fact set

Write these once, store them in `src/lib/copy.ts` (it already holds `DESCRIPTOR`), and use them verbatim everywhere:

| Field | Value (proposed) |
| --- | --- |
| Name | Klarable (always this spelling and case; never "KLARABLE", "Klarable.com" or "Klarable Inc" in copy) |
| Category line | Operations software for construction, contracting and trading companies |
| One-sentence definition | Klarable makes operations software for construction, contracting and trading companies in Egypt. Its first product, Klarable Field, gives owners every site's daily report by evening. |
| Product | Klarable Field: daily site report app |
| Who for | Owners, project managers and site engineers at contractors: EPC, MEP, aluminium and facades, equipment rental, trading |
| Where | Egypt first; Saudi Arabia and the UAE later (say "later" only on the about page) |
| Founders | Omar Sadek (product and engineering), Mohammed Shoukry (customers) |
| Contact | contact@klarable.com |
| Founded / based | Fill in when registration is final. Do not guess. |

### 6.2 JSON-LD additions on top of S1 Fix 5

S1 already drafts `WebSite` + `Organization` on the home page. For GEO, add:

- **`Organization.description`** = the one-sentence definition above, not just the category line.
- **`Organization.knowsAbout`**: `["daily site reports", "construction site diaries", "construction project records", "site engineer reporting"]`. Valid schema.org; Google does not use it, other systems may.
- **`Organization.founder`** as `Person` nodes with `jobTitle` and `sameAs` pointing to each founder's LinkedIn. Founders are part of the entity; assistants answering "who makes Klarable" need it.
- **`Organization.sameAs`**: LinkedIn company page, Crunchbase, X or Instagram if real. Add each only once it exists. This list is the single strongest disambiguation signal we control.
- **On `/field`: `SoftwareApplication`** with `name: "Klarable Field"`, `applicationCategory: "BusinessApplication"`, `operatingSystem: "Web, Android, iOS"` (only what is true), `publisher: {"@id": "https://klarable.com/#org"}`, `description`, `audience: {"@type": "BusinessAudience", "audienceType": "Construction and contracting companies"}`. **No `offers`, no `aggregateRating`, no `review`** until they are real. S1 is right that this earns no Google rich result; it still tells Bing, Copilot and other parsers what the product is, and Microsoft's Bing team recommends JSON-LD to "label content" for AI answers (A).
- **`WebSite.alternateName`**: none for now. Do not add "Klarable Field" as an alternate site name; it is a product.

Google's rule applies to all of it: structured data must match visible content (A). Every field above must also appear as readable text on the page.

### 6.3 Places that define the entity off-site (in order)

1. **LinkedIn company page** (name, the one-sentence definition, website, industry "Software Development", location, founders as employees). LinkedIn is a top-5 cited domain for both Google AI Overviews and Perplexity (Profound, C).
2. **Founders' LinkedIn profiles**: headline mentions "Klarable", current role linked to the company page.
3. **Crunchbase** organisation profile (free).
4. **Google Business Profile**: only if Klarable has a real office address customers can visit. Do not create one with a virtual address.
5. **Bing Places**: same rule. Bing says to register for location-based AI answers (A).
6. **Software directories** (section 8.2).
7. **Wikidata / Wikipedia: not yet.** Wikidata needs "serious and publicly available references"; Wikipedia's company guideline needs "significant coverage in multiple reliable secondary sources that are independent of the subject", and explicitly excludes press releases, funding and launch news, directory listings and "best of" lists (A-grade policy sources). Writing our own page would be a conflict of interest and would be deleted. Revisit after real independent press exists (12 months or more).

---

## 7. On-site content written to be cited

Principles, each tied to evidence:

- **Say what it is in plain words, near the top, in text.** Bing: assistants parse pages into pieces and do not read top to bottom; align title, H1 and description (A). The current H1 is a promise, not a definition. Keep the H1 (it is good branding and Omar's call), and add a plain definition line directly under or above it, for example: "Klarable Field is a daily site report app for construction and contracting companies in Egypt." This one sentence is what an assistant needs to quote.
- **Question-shaped headings with direct answers.** Bing recommends Q and A blocks with concise answers and descriptive H2s (A). Pew shows AI summaries fire on 60% of question searches (B). The FAQ should use the buyer's real questions: "What is a daily site report?", "What does Klarable Field cost?" (answer honestly: pricing is per company and agreed after a demo, if that is the policy), "Does it work without internet on site?", "Is it in Arabic?", "Who sees the reports?", "How is it different from WhatsApp and Excel?".
- **Tables for comparisons.** Bing (A) and Chen et al. (B) both name tables. A "Klarable Field vs WhatsApp groups vs Excel vs paper site diary" table is honest, useful, and exactly the "justification" content models lift. Do not build comparison tables against named competitors with claims we cannot verify.
- **Real quotes and real numbers only.** Quotations and statistics were the top GEO levers (B). Our honest sources: quotes from Omar and Mohammed by name ("We built it after watching site engineers retype the same report three times"), public facts from `u3` (SCL Protocol, FIDIC record-keeping, court cases on missing records), and later real customer quotes with permission. Never invent a customer, metric or testimonial.
- **No key facts only in images, canvas or animations.** Bing: AI systems may not render tabs, accordions or images; put critical information in HTML (A). The sample report on the homepage is already HTML text: keep it that way. The crew mascot and art carry no facts, which is correct.
- **No key facts only in PDFs.** Bing names PDFs as weak (A). The sample PDF can exist, but its content must also be on the page.
- **Freshness, honestly.** Bing: "Accurate and up to date content is important for inclusion and citation" (A). Show a real "last updated" date on guide pages, update `lastmod` only when content changes (S1), and ping IndexNow on change.

### 7.1 Become the definitive source on one narrow topic

Vercel's advice (C) and Chen et al.'s niche strategy (B) agree: pick a topic where nobody has the definitive page and publish it. For Klarable that topic is **the daily site report in Egyptian and Gulf construction.** Global vendors (Procore, Raken, Fieldwire) write for US contractors; nobody writes for an Egyptian MEP subcontractor.

Candidate pages, in order (each one real, useful and written by people who know the trade):

1. **"What goes in a daily site report"**: the sections, why each matters, with the Tower B sample as the worked example. Target fan-out queries like "daily site report format", "site diary template construction".
2. **"Daily site report template"**: a free, printable template (HTML page plus a PDF and an Excel download). Templates are classic link and mention magnets. Name it clearly; no email wall.
3. **"Why daily reports win or lose delay claims"**: from `u3`, citing the SCL Delay and Disruption Protocol and the English judgments on contemporary records, carefully sourced. This is the "cite sources + statistics" pattern the GEO paper rewards, on a topic owners care about.
4. **A glossary of 15 to 20 site-reporting terms** (manpower histogram, delay event, contemporary records, IR, MIR, NCR, look-ahead): one short definition each, on one page. Do not spin up a page per term; Google warns against scaled pages aimed at fan-out queries (A), and `k2` found a competitor's glossary pages empty and leaking JavaScript.
5. **Later, once real: original data.** A short survey of site engineers and owners in Egypt (with Mohammed's network) on how daily reports are done today. Original statistics are both a GEO lever (B) and the one thing journalists will cite (section 8). Publish method and sample size; never round up.

Keep these on klarable.com under `/guides/` so mentions and links build the brand domain. Four strong pages beat forty thin ones (Ahrefs: page count correlates at only 0.17).

---

## 8. Third-party mentions: the main lever, built honestly

The goal is that when an assistant searches "daily site report app Egypt" or "construction software Egypt", it finds **independent pages that name Klarable with the same description.** Ranked by expected value for a company with no customers:

### 8.1 Founder-led presence (weeks 1 to 12, no cost)

- **LinkedIn posts by Omar and Mohammed**, two a week, about site reporting problems they see, the build, and the guides. LinkedIn appears in Google AI Overview and Perplexity top sources (C). Posts by named founders also feed the "quotations" lever.
- **YouTube**: one 2-minute plain demo ("How a site engineer sends the daily report in Klarable Field"), titled and described with the canonical sentence. YouTube is a top-2 source for Google AI Overviews and Perplexity (C, and Pew B). Add a transcript.
- **Reddit and Quora: answer, don't advertise.** r/ConstructionManagers, r/civilengineering, r/Construction and Egyptian engineering groups. Answer questions about daily reports with real expertise; mention Klarable only when directly relevant, with a disclosure ("I'm building a tool for this"). Reddit is the top source for Perplexity and Google AI Overviews (C). Undisclosed promotion gets banned and screenshotted.

### 8.2 Listings that assistants actually cite (weeks 2 to 6)

- **G2**: ChatGPT's fourth most-cited domain overall (Profound, C). Create a free vendor profile for Klarable Field in the construction daily report / construction management categories, with the canonical description. Reviews come later, only from real users, never incentivised in ways that break G2's rules.
- **Capterra / GetApp / Software Advice** (one Gartner Digital Markets listing covers them): same. Note `c4` and earlier tracks found these sites block automated fetches (403), so this is a manual task.
- **Product Hunt**: a launch once Klarable Field can be tried or demoed end to end. One day of attention, a permanent page that names us.
- **Egyptian and MENA startup databases**: Crunchbase first; regional ecosystem directories (for example Wamda's and MAGNiTT's databases, if they accept pre-revenue companies; check terms).

### 8.3 Earned media (weeks 4 to 12 and beyond)

The Chen paper's single strongest finding is earned-media bias (B). Realistic targets for a pre-customer company:

- **Regional startup press** (Egyptian and MENA tech outlets such as Wamda, Enterprise, Disrupt Africa, MENAbytes, and Arabic-language outlets). The story is not "startup launches app" (Wikipedia calls that routine coverage, and editors agree); it is "why Egyptian contractors still run sites on WhatsApp" with the founders' view and, later, the survey data.
- **Construction trade press** in the Gulf and Egypt (for example Construction Week Middle East, Big Project ME, MEED, and Egyptian construction publications). Pitch expert pieces on records and claims, drawn from `u3`, bylined by Omar. Trade press is exactly the "specialty publications" the Chen paper recommends for niche players.
- **Podcasts** on MENA startups and construction tech: founders as guests; show notes name Klarable with the canonical line.
- **Industry events**: Egyptian and Gulf construction exhibitions; a talk or a stand produces event-page mentions and photos.
- **Partners**: universities' civil engineering departments, engineering syndicate events, accelerators. A real partnership page on their site is a strong independent mention.

Every pitch carries the same one-sentence definition and links to the same page, so each mention reinforces the entity rather than inventing a new description.

### 8.4 Arabic

GPT-style engines draw local-language sources for local-language prompts (B). The site stays English for now (decided), but **third-party coverage in Arabic does not need an Arabic site.** Pitch Arabic-language outlets and post founder content in Arabic on LinkedIn as well. When the Arabic site comes, follow S1 section 8.

---

## 9. Measurement

| What | Tool | Cadence |
| --- | --- | --- |
| Google indexing, AI Overview and AI Mode appearances | Search Console: indexing, query groups and impression share for AI features (A) | Weekly at first, then monthly |
| Copilot and Bing AI citations | Bing Webmaster Tools, AI Performance report: total citations, cited pages, grounding queries (A, public preview since Feb 2026; Topics view Oct 2026) | Monthly |
| AI referral visits | Analytics referrers: chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com, claude.ai | Monthly |
| Demo source | Ask on every demo booking: "How did you hear about us?" with "ChatGPT or another AI" as an option | Every booking |
| What assistants say | Prompt panel below, run by hand in ChatGPT, Perplexity, Gemini, Google AI Mode, Copilot and Claude; log answer, whether Klarable is named, whether the description is right, and which sources are cited | Week 1 baseline, then monthly |

Prompt panel (fixed wording, so months are comparable):

1. What is Klarable?
2. What is Klarable Field?
3. Who founded Klarable?
4. Daily site report app for construction companies in Egypt
5. Best software for daily site reports for contractors in Egypt
6. How can a construction company owner in Cairo see every site's daily progress?
7. Construction site diary app for MEP subcontractors
8. Alternatives to WhatsApp groups for site reports
9. Construction operations software Egypt
10. Daily report template for construction site
11. What should a daily site report include?
12. Why are daily site records important for delay claims?
13. Construction software startups in Egypt
14. Daily site report app for Saudi contractors (watch only; expect absence)
15. Repeat 4, 5 and 9 in Arabic.

Tools that automate this exist (Ahrefs Brand Radar, Profound, Semrush and others); at our size, a monthly hand run in a shared sheet is enough. Answers vary run to run, so record three runs per prompt for the key ones.

Realistic targets, not promises: by day 90, prompts 1 to 3 answered correctly by at least four of six assistants (they can search our own site); Klarable named for prompt 4 by at least one assistant; first non-zero line in Bing AI Performance.

---

## 10. The 90-day plan

### Days 1 to 14: plumbing and identity

- Ship S1's P0 PR (robots, sitemap, canonical, OG, JSON-LD) plus `llms.txt` (section 5) and the JSON-LD additions in 6.2.
- Add the plain definition sentence near the homepage H1 and to `/field`; add founding facts to `/about` when final.
- Fix the 11 duplicate dialogs (S1 Fix 8).
- Verify Search Console and Bing Webmaster Tools; submit the sitemap; confirm "Search generative AI features" is on; import into Bing from Search Console; set up IndexNow.
- Run the prompt panel baseline (section 9).
- Create LinkedIn company page and update founders' profiles; create Crunchbase profile. Fill `sameAs`.
- List every existing mention of "Klarable" on the web and fix any wrong description.

### Days 15 to 45: the definitive pages and listings

- Publish guide 1 ("What goes in a daily site report") and guide 2 (template), with real quotes from the founders and sourced facts.
- G2 and Gartner Digital Markets vendor profiles; Product Hunt page prepared.
- Record and publish the 2-minute YouTube demo with transcript.
- Founders begin two LinkedIn posts a week each; begin answering real questions on Reddit and Quora with disclosure.
- Draft the survey with Mohammed.

### Days 46 to 90: earned media

- Publish guide 3 (delay claims and records) and the glossary.
- Pitch 10 to 15 outlets (regional startup press, Gulf and Egyptian construction trade press, Arabic outlets) with an angle, not a launch announcement. One bylined expert article from Omar in trade press is the goal.
- Two podcast appearances.
- Field the survey; publish results when the sample is honest (if it takes past day 90, fine).
- Product Hunt launch if the product can be shown end to end.
- Re-run the prompt panel at day 45 and day 90; check Bing AI Performance and Search Console AI data; adjust which guides to write next from the grounding queries.

### After day 90

- First real customer: case study page (with permission, real numbers only), G2 review invitation, `Review` data only when real.
- Arabic site per S1 section 8.
- Revisit Wikidata only after several independent, substantial articles exist.

---

## 11. What not to do

| Tactic | Why not | Evidence |
| --- | --- | --- |
| Hidden text or "instructions to AI" on pages | Prompt-injection ranking attacks work in lab tests (Pfrommer et al., EMNLP 2024; Kumar and Lakkaraju 2024 "strategic text sequences"), and the authors themselves frame them as manipulation. Hidden text breaks Google's spam policies. Discovery would wreck the trust Goal 1 is about. | B, A |
| Keyword stuffing | Lowered visibility by 8% to 9% in the GEO paper | B |
| Many thin pages for every fan-out query or city | Google names this scaled content abuse | A |
| Fake reviews, invented customers, invented stats | Klarable's own rule; also G2 and Google policy violations | Policy |
| Paid "listicle" placements without disclosure | Wikipedia and most editors discount them; assistants increasingly weigh independence; undisclosed paid placement breaks advertising rules | A (Wikipedia policy) |
| Writing our own Wikipedia page | Conflict of interest; fails notability today; will be deleted | A (policy) |
| Blocking AI crawlers "to protect content" | Removes us from the answers we want to be in | A |
| Relying on llms.txt or schema alone | Google says neither is needed for AI features; earned mentions matter far more | A, B, C |

---

## 12. Open questions for Omar

1. Founding date, legal name and city to publish (for `/about`, JSON-LD, LinkedIn).
2. Can the founders commit to two LinkedIn posts a week each for 90 days? This is the cheapest earned signal we have.
3. Is a free, ungated daily-report template acceptable? It is the best mention magnet.
4. What is the honest public answer to "how much does it cost"? Assistants will be asked; silence invites guesses from competitors' pages.
5. Which Arabic outlets and trade publications does Mohammed already know people at?

---

## Sources

Primary, engine and crawler owners (A):

- Google Search Central, AI features and your website: https://developers.google.com/search/docs/appearance/ai-features
- Google Search Central blog, Top ways to ensure your content performs well in Google's AI experiences (John Mueller, 21 May 2025): https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search
- Google, Google-Extended: https://developers.google.com/crawling/docs/google-extended
- Google, common crawlers: https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers
- Google, Organization structured data: https://developers.google.com/search/docs/appearance/structured-data/organization
- Google, site names: https://developers.google.com/search/docs/appearance/site-names
- OpenAI, crawlers and user agents: https://developers.openai.com/api/docs/bots
- OpenAI Help, ChatGPT search: https://help.openai.com/en/articles/9237897-chatgpt-search
- Anthropic, Does Anthropic crawl data from the web: https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
- Perplexity, bots: https://docs.perplexity.ai/guides/bots
- Apple, About Applebot: https://support.apple.com/en-us/119829
- Bing Webmaster blog, Introducing AI Performance in Bing Webmaster Tools (10 Feb 2026): https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/
- Bing Webmaster blog, Keeping content discoverable with sitemaps in AI powered search (31 Jul 2025): https://blogs.bing.com/webmaster/2025/7/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search/
- Bing Webmaster blog, Does duplicate content hurt SEO and AI search visibility? (19 Dec 2025): https://blogs.bing.com/webmaster/2025/12/Does-Duplicate-Content-Hurt-SEO-and-AI-Search-Visibility/
- Microsoft Advertising blog, Optimizing your content for inclusion in AI search answers (Krishna Madhavan, 8 Oct 2025): https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers
- IndexNow FAQ: https://www.indexnow.org/faq
- llms.txt proposal (Jeremy Howard): https://llmstxt.org/
- Wikidata notability: https://www.wikidata.org/wiki/Wikidata:Notability
- Wikipedia, Notability (organizations and companies): https://en.wikipedia.org/wiki/Wikipedia:Notability_(organizations_and_companies)

Research (B):

- Aggarwal, Murahari, Rajpurohit, Kalyan, Narasimhan, Deshpande. GEO: Generative Engine Optimization. KDD 2024. https://arxiv.org/abs/2311.09735 (full text: https://arxiv.org/html/2311.09735v3)
- Chen, Wang, Chen, Koudas. Generative Engine Optimization: How to Dominate AI Search. arXiv, Sept 2025. https://arxiv.org/abs/2509.08919 (full text: https://arxiv.org/html/2509.08919v1)
- Kumar, Lakkaraju. Manipulating Large Language Models to Increase Product Visibility. arXiv 2024. https://arxiv.org/abs/2404.07981
- Pfrommer, Bai, Gautam, Sojoudi. Ranking Manipulation for Conversational Search Engines. EMNLP 2024. https://arxiv.org/abs/2406.03589
- Pew Research Center, Google users are less likely to click on links when an AI summary appears (22 Jul 2025): https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/

Industry data (C):

- Ahrefs, AI Overview brand correlation (Louise Linehan, 26 May 2025): https://ahrefs.com/blog/ai-overview-brand-correlation/
- Ahrefs, AI Overviews reduce clicks (Ryan Law, 17 Apr 2025): https://ahrefs.com/blog/ai-overviews-reduce-clicks/
- Profound, AI platform citation patterns (Jun 2025, updated Aug 2025): https://www.tryprofound.com/blog/ai-platform-citation-patterns
- Vercel, The rise of the AI crawler (17 Dec 2024): https://vercel.com/blog/the-rise-of-the-ai-crawler
- Vercel, How we're adapting SEO for LLMs and AI search (10 Jun 2025): https://vercel.com/blog/how-were-adapting-seo-for-llms-and-ai-search
- Cloudflare, The crawl-to-click gap (29 Aug 2025): https://blog.cloudflare.com/crawlers-click-ai-bots-training/

Tried and not used: TechCrunch on Claude and Brave Search (404 at the URL I had); Gartner 2024 press release on search volume (403). The generic web search tool was unavailable for this track (shared budget used up).
