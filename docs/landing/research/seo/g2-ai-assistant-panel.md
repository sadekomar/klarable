# G2. The AI assistant panel: what assistants say today, where they get it, and what to change in S2

Track: run the prompt panel S2 left for week 1, widen it, read how each assistant picks sources, check 2025-26 citation studies against S2, and name the third-party pages Klarable most needs to be on.

Research date: 4 Dec 2026. Read with `s2-geo-llm.md` (the plan this file amends), `s3-keywords-content.md` (autocomplete and competitor page inventory), `s4-entity-schema.md`, `../competitors/k4-mena.md`.

---

## 0. Read this first: what this session could and could not do

- **The panel could not be run live.** The shared web-search budget for this run (200 searches, shared by every agent) was already used up when this track started. My first five searches ("best daily site report app for contractors in Egypt", "how do I make a construction daily report", "alternative to WhatsApp for construction site reports", "construction daily report template Saudi Arabia", "What is Klarable?") all came back refused. I did not work around this through curl, a browser or a proxy. No assistant (ChatGPT, Perplexity, Gemini, Copilot, Claude) can be queried from this session.
- **What I did instead:**
  1. Fetched and read, page by page, the primary docs from OpenAI, Google, Microsoft, Anthropic and Perplexity on how their assistants pick sources (section 3).
  2. Read 16 studies from 2025 and 2026, most published after S2's sources, and rated each (section 4). Several contradict S2.
  3. Re-checked Klarable's own plumbing and probed 20 third-party pages directly by URL (section 2.2).
  4. Built a **predicted** baseline from (a) what the studies say each engine cites, (b) S3's inventory of 209 competitor URLs and 260 autocomplete lists, and (c) K4's map of regional players. Every cell in that table is marked as a prediction. It is a hypothesis to test, not a measurement.
- **What still needs a human or a follow-up session:** run the 30-prompt panel in section 6 by hand (about 2 hours), or rerun this track in a session with search budget left. The table format in section 6.3 is ready to paste into a sheet.

Evidence ratings (same as S2):

- **A**: primary source from the engine owner about its own system.
- **B**: peer-reviewed or preprint research with a stated method.
- **C**: large industry dataset with a stated method, correlational, from a vendor that sells tools.
- **D**: my own test, or my inference.

---

## 1. The short version

1. **Today, Klarable is invisible to every assistant, and we know why without running the panel.** The site still returns 404 for `robots.txt`, `sitemap.xml` and `llms.txt` and has no JSON-LD (re-checked today). No LinkedIn company page answers at `linkedin.com/company/klarable`. S2's day-1 plumbing has not shipped. Until it does, the panel will only measure absence. (D)
2. **S2's headline "assistants cite others, not you" is too strong for our queries.** Three large 2026 datasets disagree with it. Profound (27M citations, Jan 2026) finds brand-run sites are 54% to 73% of citations on every engine, and 64% on open category prompts. Its 11.8 billion citation sweep (Jul 2026) puts the median SaaS company's earned-media share at 11.4%. S2's 87% to 93% "earned" figure came from Chen et al., about well-known consumer brands. For "how do I write a daily report" and "daily report template", the cited pages are **vendor guides**: Raken, Fieldwire, PlanRadar, Procore. That is a slot Klarable's own guides can take. (C, B)
3. **But Klarable's own share on those prompts starts near zero.** "Brand" in Profound's data mostly means *other* brands. Owned content was 4.3% of citations on category prompts. The guides have to beat Fieldwire's eight daily-report pages on specificity (Egypt, Gulf, the owner's evening PDF), not on volume. (C, D)
4. **Ranking in Google's top 10 matters less than S2 implied, and differs by engine.** Only 38% of AI Overview citations came from the top 10 in March 2026, down from 76% in July 2025, because of query fan-out (Ahrefs, 4M URLs). ChatGPT's citations overlap Google's top 10 only about 8% of the time (Ahrefs, Aug 2025). Perplexity is the opposite: 91% domain overlap with Google's top 10 (Semrush). So long-tail pages that answer one sub-question well can be cited before they rank. (C)
5. **YouTube is now the strongest single signal we can build.** YouTube mentions correlate with AI brand visibility at about 0.74, higher than branded web mentions at 0.66 (Ahrefs, 75,000 brands, Dec 2025). YouTube is the most-cited domain in Google AI Overviews (8.75%) and AI Mode (7.68%), and 69% of cited long videos have under 10,000 views (Profound, Nov 2026). Small, specific videos get cited. S2 planned one demo video. Plan a series. (C)
6. **LinkedIn posts, not profiles, are what ChatGPT cites.** LinkedIn is the top-cited domain for professional queries across six engines. In ChatGPT, posts and articles rose to 35% of LinkedIn citations while profiles fell to 15% (Profound, Mar 2026). This raises the value of the founders' posting habit in S2. (C)
7. **Pricing is where assistants get brands wrong most.** Pricing is 12% of claims but 24% of wrong claims (Profound, 158,000 claims, Aug 2026). With no public price, assistants will fill the gap from PlanRadar's $32/user or Procore pages. An honest pricing statement goes up the list. (C)
8. **Gaming does not work and is zero-sum.** C-SEO Bench (NeurIPS 2025) found most "conversational SEO" rewrites are ineffective and often lower a page's rank, and gains shrink as more sites adopt them. Classic SEO beat them. This backs S2's "do not game it" with stronger evidence. (B)
9. **Measure each engine on its own.** Claude and ChatGPT overlapped on only 12.5% of returned claims about the same brands (Profound). One aggregate "AI visibility" number hides that. (C)

---

## 2. Baseline: what assistants say today

### 2.1 Predicted baseline (not observed; run section 6 to replace it)

How to read it: "Likely cited" is what the studies say that engine cites for this kind of prompt, matched to pages S3 and K4 found actually exist. "Named" is which products an answer would most likely list. "Klarable?" is my prediction for today. Confidence is mine.

| # | Prompt | Likely cited page types and domains | Products likely named | Klarable today? | Conf. |
| --- | --- | --- | --- | --- | --- |
| 1 | What is Klarable? | Nothing reliable. Engines may confuse it with Klarna or say they cannot find it. Claude searches for "specific organizations ... or products" (A), but klarable.com has no sitemap, schema or third-party mention to find. | Klarna (wrong) | No, or a guess from the homepage alone | Medium |
| 2 | Best daily site report app for contractors in Egypt | Vendor "best X" listicles (Fluix's list, dated Mar 2024, names Fluix, Raken, Sitemate, Procore, eSUB, no MENA tool); G2/Capterra category pages; PlanRadar regional pages; possibly Egyptian ERP pages (Daftra, Onyx Pro) for "Egypt" | Procore, PlanRadar, Raken, Fieldwire, Autodesk Build; maybe Daftra or Odoo for Egypt | No | Medium |
| 3 | How do I make a construction daily report? | Vendor how-to guides: Raken "How to Write a Construction Daily Report [With Example]", Fieldwire "How to write a construction daily report", Procore library; template sites (Smartsheet, SafetyCulture/Mitti); YouTube how-to; Reddit threads on Perplexity | Raken, Fieldwire, Procore (as authors of the guide, not as recommendations) | No | High |
| 4 | Alternative to WhatsApp for site reports | Opteam ("Turn your WhatsApp chats into daily reports"); Reddit threads; generic field apps; WhatsApp-bot vendors | Opteam, PlanRadar, Fieldwire, SafetyCulture, possibly Procore | No | Medium |
| 5 | Construction daily report template Saudi | Template libraries (Smartsheet, Mitti, ProjectManager, Raken, Fluix); PlanRadar `/sa-en/` site diary page; Scribd/document-sharing pages with DPR formats | PlanRadar for "Saudi"; template sites otherwise | No | Medium |
| 6 | Daily site report format in Excel | Same template libraries; YouTube Excel tutorials (often from small Indian and Gulf channels) | none or templates only | No | Medium |
| 7 | What should a daily site report include? | Vendor guides (Raken, Fieldwire, PlanRadar site diary articles); Wikipedia is unlikely, no dedicated article found | none | No | High |
| 8 | Why are daily records important for delay claims? | SCL Delay and Disruption Protocol; law-firm and claims-consultant articles; Fieldwire's guide mentions claims | none | No | Medium |
| 9 | Construction software startups in Egypt | Crunchbase, MAGNiTT, Wamda, Tracxn-type databases; startup press | BRKZ, Fitting, other contech next door (K4 group E) | No (no Crunchbase profile found; Crunchbase blocks probes) | Medium |
| 10 | Procore alternatives for small contractors | Vendor "alternatives" pages (Fluix has about 35, Archdesk 20+); G2 "alternatives" pages; Capterra | Buildertrend, Fieldwire, Raken, Contractor Foreman, Archdesk | No | High |

What the wording will probably look like (D, from S3 autocomplete and competitor H1s, which are the passages engines lift): "construction daily report", "daily log", "site diary", "daily progress report (DPR)". "Daily site report" is the UAE's top suggestion but nobody's H1. Expect answers to frame the topic in US terms (superintendent, daily log, OSHA) unless an Egyptian or Gulf source exists.

### 2.2 What I did observe today (D)

| Check | Result |
| --- | --- |
| `klarable.com/robots.txt`, `/sitemap.xml`, `/llms.txt` | All 404 |
| JSON-LD blocks on homepage | 0 |
| `linkedin.com/company/klarable` | 404 (LinkedIn sometimes answers bots with errors, so confirm by hand) |
| `crunchbase.com/organization/klarable` | 403 (bot block; existence unknown) |
| G2 category pages (construction daily report, construction management) | 403 to bots. G2 has a "Construction Daily Report" category URL. Manual task. |
| Capterra | `construction-management-software/` is live (200). No separate daily-log category: `construction-daily-log-software/` is 404. GetApp and Software Advice daily-log URLs I tried are 404. So the Gartner Digital Markets listing goes under construction management. |
| Product Hunt, Reddit, SourceForge, AlternativeTo, TrustRadius, SaaSworthy | 403 to bots; manual check |
| Fluix "Best construction daily report software" | Live. Lists Fluix, Raken, Sitemate, Procore, eSUB. Last updated 18 Mar 2024 while its H1 says 2026. No MENA tool. |
| Wamda, MAGNiTT, Big Project ME | Live (200). Construction Week Online 403. |

---

## 3. How each assistant picks sources (primary docs, with dates)

| Assistant | What the owner says (quote or close paraphrase) | Date | What it means for Klarable | Rating |
| --- | --- | --- | --- | --- |
| ChatGPT search | "ChatGPT search sometimes partners with other search providers" and "typically rewrites your query into one or more targeted queries". "To make a website eligible for inclusion, allow OAI-Searchbot". "ChatGPT ranks search results using multiple factors intended to help users find relevant, reliable information." The help page links Microsoft's and Shopify's privacy policies for search providers. | Help page undated ("updated 3 hours ago" on 4 Dec 2026); launch post 31 Oct 2024, updated 5 Feb 2025 | Be in Bing (the Microsoft link suggests it is a provider, D) and allow OAI-SearchBot. ChatGPT runs its own rewritten queries, so it is fan-out too. | A |
| OpenAI crawlers | "Sites that are opted out of OAI-SearchBot will not be shown in ChatGPT search answers." Changes take "~24 hours". | Undated page | Unchanged from S2. | A |
| Google AI Overviews and AI Mode | Fan-out is "a set of concurrent, related queries generated by the model". A page "must be indexed and eligible to be shown in Google Search with a snippet" and the site "included in Search generative AI features in Search Console". AI Mode breaks a question "into subtopics and issuing a multitude of queries"; Deep Search can "issue hundreds of searches". | Docs undated; AI Mode post 20 May 2025 | A page can be cited for a sub-question it answers, even if it does not rank for the user's original words. | A |
| Gemini (grounding) | "The model automatically generates one or multiple search queries and executes them" and returns `url_citation` spans. | Undated docs | Same Google index; citations are tied to spans of text, so the quotable sentence matters. | A |
| Copilot | Copilot Search "cites its sources prominently" and inline-links "the entire sentence or passage" (4 Apr 2025). Bing's Krishna Madhavan: assistants "break content down ... into smaller, structured pieces" and "don't read a page top to bottom"; pieces are "evaluated for authority and relevance" (8 Oct 2025). Bing Webmaster AI Performance counts citations across "Microsoft Copilot, AI-generated summaries in Bing, and select partner integrations", with grounding queries (10 Feb 2026). | 2025-26 | Passage-level selection. The Bing report is the only first-party citation count any engine gives us. "Select partner integrations" may include other assistants that use Bing. | A |
| Perplexity | "It searches the internet, gathering information from authoritative sources like articles, websites, and journals" and "Each answer includes numbered citations". | Undated help page | Little detail. Studies (section 4) show it tracks Google rankings closely and cites Reddit most. | A (thin) |
| Claude | Claude searches when a request depends on "information about specific organizations, people, or products that might have changed". Each result carries `page_age` ("when the site was last updated"); each citation carries `cited_text` of "up to 150 characters". A single-fact query "typically use[s] 1-3 searches; comparative or multientity research can use 10 or more". Provider not named. | API docs current Dec 2026; consumer launch 20 Mar 2025, global 27 May 2025 | "Best app for X" prompts trigger many searches. Brand prompts trigger search. Claude sees page dates. The quotable unit is about one sentence. | A |

The common pattern holds from S2: rewrite into several searches, retrieve, quote a passage. Two refinements from the docs:

- **Citations attach to short spans** (Claude 150 characters, Gemini start and end index, Copilot "the entire sentence or passage"). Each key fact needs one self-contained sentence that names Klarable and the thing. Example: "Klarable Field is a daily site report app for construction and contracting companies in Egypt."
- **Page dates are visible to the model** (Claude `page_age`). Real "last updated" dates on guides are not decoration.

---

## 4. What 2025-26 studies say drives AI citation, rated, and where they contradict S2

| Study | Date | Sample | Main finding | Rating | Agrees with S2? |
| --- | --- | --- | --- | --- | --- |
| Profound, enhanced citation categories | 8 Jan 2026 | 27M citations, 7 engines | Brand-run sites: ChatGPT 54%, Gemini 73%, AIO 69%, AI Mode 68%, Perplexity 57%, Claude 66%, Copilot 59%. Social: Perplexity 19%, ChatGPT 5%. Category prompts: brand 64%, owned only 4.3%. | C | **Contradicts** S2 point 1 (earned 87-93%) |
| Profound, where AI citations come from | 30 Jul 2026 | 11.84B citations, 8 engines, 29 industries | Brand sites about 57% overall; brand leads in 24 of 29 industries; SaaS median earned share 11.4%; ChatGPT has the highest earned share (about 30%) | C (huge, but classification by vendor) | **Contradicts** S2 point 1 |
| Chen, Wang, Chen, Koudas (S2's source) | Sep 2025, v1 only | Consumer verticals, US and Canada | "Overwhelming bias towards Earned media" | B | S2's basis. Likely differs because of brand-named prompts in consumer categories and a different definition of "earned". |
| Ahrefs, AIO citations vs top 10 | 2 Mar 2026 | 863K SERPs, 4M AIO URLs | 38% of AIO citations in top 10, down from 76% in Jul 2025; 31% beyond top 100; YouTube 18% of non-ranking cited URLs | C | Refines S2: fan-out loosens the link to rank |
| Ahrefs, AI search overlap | 11 Aug 2025 | 15,000 long-tail prompts | Only about 12% of ChatGPT, Gemini and Copilot citations are in Google's top 10; Perplexity 28.6%; about 80% of cited URLs do not rank for the original query | C | New |
| Semrush, AI Mode comparison | 21 Jul 2025 | 5,000 keywords, 150K citations | Perplexity 91% domain overlap with Google top 10; AIO 86%; AI Mode 54%; ChatGPT lowest. Domains with more top-10 rankings get more AI citations. | C | Partly contradicts Ahrefs on Perplexity (domain vs URL, short vs long-tail queries) |
| Semrush, AI search traffic study | 21 Jul 2025 | 500+ topics, modelled | ChatGPT-cited pages rank 21+ for related queries about 90% of the time; AI visitor modelled at 4.4x the value of an organic visitor | C (projection) | New; treat 4.4x as a forecast |
| Semrush, most-cited domains | 10 Nov 2025 | 230K prompts, 100M+ citations, 13 weeks | Reddit in ChatGPT fell from about 60% of responses to about 10% in Sep 2025; Wikipedia from about 55% to under 20%; LinkedIn rose on all engines | C | **Weakens** S2's reliance on Reddit for ChatGPT; source mix is volatile |
| Profound, how ChatGPT sources the web | 3 Feb 2026 | About 730K US conversations | 18% of ChatGPT conversations trigger search; about 6 citations per cited conversation; top 10 domains take only 12% of citations | C | New: the long tail is open |
| Profound, ChatGPT social citations | 9 Feb 2026 | 700K social citations | 99% of Reddit citations are individual threads | C | Refines S2 Reddit advice: real threads, not a subreddit presence |
| Profound, LinkedIn for professional queries | 9 Mar 2026 | 1.4M citations, 6 engines | LinkedIn #1 domain for professional queries; ChatGPT rank #11 to #5 in 3 months; posts+articles 35% of LinkedIn citations, profiles 15% | C | Strengthens S2 |
| Profound, YouTube in AIO and AI Mode | 24 Nov 2026 | 6 engines, Aug-Oct 2026; 5,558 channels | YouTube #1 in AIO (8.75%) and AI Mode (7.68%); 69% of cited long videos under 10K views; creators 43%, brand channels 26%; ranked-list titles cited at 2.49x | C | **Upgrades** S2's single video |
| Ahrefs, brand visibility correlations | 12 Dec 2025 | 75,000 brands | YouTube mentions about 0.737; branded web mentions 0.66 to 0.71; backlinks and page count near zero (0.19) | C | Agrees on mentions over links; adds YouTube on top |
| Ahrefs, freshness | 28 Jul 2025 | 17M citations, 7 platforms | AI-cited URLs 25.7% fresher than organic; ChatGPT prefers newest; AIO alone cites older than organic | C | Strengthens S2's freshness note |
| Profound, inaccurate AI claims | 17 Aug 2026 | 158K claims | Pricing 24% of wrong claims; errors come from about 4 sites per brand, often competitors and earned media; Claude and ChatGPT overlap on 12.5% of claims | C | New; raises S2 open question 4 |
| Seer Interactive, AIO and CTR | 4 Nov 2025 | 3,119 queries, 42 clients, 25.1M impressions | With an AIO, organic CTR 0.52% if not cited vs 0.70% if cited (35% more); paid 4.14% vs 7.89% | C | Agrees: being cited is the goal |
| C-SEO Bench (Puerto et al.) | NeurIPS 2025 D&B; v3 20 Oct 2025 | 2 tasks, 6 domains | Most C-SEO rewrites "largely ineffective", often lower rank; traditional SEO "significantly more effective"; gains shrink with more adopters | B (strongest here) | **Tempers** S2's use of the 2024 GEO paper's +40% gains |
| Search Arena (Miroyan et al.) | ICLR 2026 | 24,000 conversations, 12,000 votes | Users prefer answers with more citations, even when citations do not support claims; community sources preferred | B | New context |
| Yang, news citing patterns | Jul 2025 | 366K citations | News is 9% of citations, concentrated in few outlets | B | Context: press helps, but is a small slice |
| GEO-16 (Kumar, Palkhouski) | Sep 2025 | 1,702 citations, 70 B2B SaaS prompts | Metadata and freshness, semantic HTML and structured data most associated with citation | B (preprint, small, observational, authors sell audits) | Supports S1/S2 plumbing |
| AutoGEO (Wu et al., CMU) | Oct 2025 | GEO-Bench plus 2 new benchmarks | Engines have learnable, domain-specific preferences; cooperative rewriting can help without hurting utility | B (rules not public in abstract) | Neutral |
| Wynter CMO survey (via Profound recap) | 2026 | About 110 CMOs | 84% use LLMs for vendor discovery, then check Google and G2 | C (small, second-hand) | Supports G2 listing |
| Nectiv fan-out (via Profound recap) | 2026 | About 60,000 fan-out queries | About 9 sub-queries per prompt; sub-queries look for reviews (G2, Capterra), accreditations and years | C (second-hand) | Supports G2 and dated content |

### 4.1 The four contradictions, resolved as best the data allows

1. **Earned vs owned.** Chen (B, consumer brands) says earned dominates. Profound (C, 27M and 11.8B citations) says brand-run sites dominate, including in SaaS. Both can be true. For *brand-named* and "which brand is best" prompts, third parties carry more weight; for *category and how-to* prompts, vendor sites dominate, and few of them are yours. **Rule for Klarable: own the how-to and template answers with our guides; win "best app in Egypt" answers with third-party mentions.**
2. **Does ranking matter?** Perplexity and AI Overviews follow Google rankings closely (Semrush 86-91% domain overlap). ChatGPT, Gemini and Copilot barely do (Ahrefs 8-12% URL overlap). The gap is partly method (domain vs URL, head vs long-tail queries). **Rule: classic SEO still pays for Perplexity and AIO; for ChatGPT, answering the exact sub-question matters more than rank.** C-SEO Bench (B) agrees that classic ranking signals beat tricks.
3. **Reddit.** S2 says Reddit is a top source. True for Perplexity and AIO, and for ChatGPT until Sep 2025, when its Reddit share fell from about 60% to about 10% of responses (Semrush). **Rule: Reddit is a Perplexity and Google channel. Do it, but do not count on it for ChatGPT.**
4. **GEO rewrite gains.** S2 used the 2024 GEO paper's +40.9% for quotations. C-SEO Bench (2025, NeurIPS) finds such rewrites mostly ineffective once engines and competitors adjust. **Rule: write quotable, sourced, specific pages because readers need them, not because a rewrite formula promises a percentage.**

---

## 5. The 10 third-party pages Klarable most needs to appear on

Ranked by (evidence that assistants cite this page type) x (fit for our prompts) x (can a pre-customer company get there honestly in 90 days).

| # | Page | Why (evidence) | How to get there honestly | Owner, by when |
| --- | --- | --- | --- | --- |
| 1 | **LinkedIn**: company page plus founders' posts and long-form articles | #1 domain for professional queries on six engines; posts and articles now 35% of ChatGPT's LinkedIn citations (C). Also the entity anchor for `sameAs`. | Create page week 1 with the canonical sentence. Omar and Mohammed post twice a week; one long-form article a month on site reporting in Egypt. | Both founders, week 1 then ongoing |
| 2 | **YouTube**: Klarable's own channel with 5 to 8 short, specific videos | Top domain in AIO and AI Mode; YouTube mentions correlate 0.737 with AI visibility; small videos get cited (C). | "How to write a daily site report (Egypt)", "Daily site report format in Excel, and why it breaks", "What the owner sees at 7 pm", a 2-minute demo. Titles in plain query words, transcript on, canonical sentence in description. | Omar, days 15-60 |
| 3 | **A creator's YouTube video** that names Klarable (Egyptian or Gulf construction engineering channel) | Creators are 43% of cited videos; ranked-list titles cited at 2.49x (C). | Offer a real walkthrough to construction-education creators in Egypt. Must be disclosed if any payment; never script a fake "review". | Mohammed, days 45-90 |
| 4 | **G2** product page for Klarable Field in "Construction Daily Report" (and construction management) | G2 is in ChatGPT's top 5 cited domains (C); fan-out sub-queries look for G2 and Capterra (C, second-hand); CMOs check G2 after an LLM shortlist (C). | Free vendor profile now, canonical description, no fake reviews. Reviews only from real users later. | Omar, days 15-30 |
| 5 | **Capterra / GetApp / Software Advice** under construction management | Same Gartner listing covers three sites; buyers and fan-out queries check them (C). No daily-log category exists today (D), so construction management it is. | Free listing; manual (bots get 403). | Omar, days 15-30 |
| 6 | **Reddit threads** on daily reports and WhatsApp reporting (r/ConstructionManagers, r/civilengineering, r/Construction, Egyptian engineering subs) | Top source for Perplexity (6.6%) and strong in AIO (C); 99% of Reddit citations are single threads (C). Weaker for ChatGPT since Sep 2025. | Answer real questions with expertise; disclose "I'm building a tool for this" when relevant. No sockpuppets. | Omar, weekly from day 15 |
| 7 | **A "best construction daily report software" list** that adds Klarable (Fluix's list is two years stale and has no MENA tool; Archdesk and others run similar lists) | Listicles and comparison pages are a main ChatGPT citation type for "best X" prompts (S2, C); our prompt 2 is exactly this. | Write to list owners offering a demo account and the Egypt/Gulf angle their lists lack. Never pay for undisclosed placement. Also publish our own honest "Klarable Field vs WhatsApp vs Excel vs paper" page. | Mohammed, days 30-90 |
| 8 | **Crunchbase plus MAGNiTT** company profiles | Assistants answering "construction software startups in Egypt" pull from startup databases (D); Crunchbase is a `sameAs` anchor (S4). | Free profiles with the same facts as `/about`. | Omar, week 1-2 |
| 9 | **Regional startup press article** (Wamda, Enterprise, Disrupt Africa, MENAbytes, or an Arabic outlet) | ChatGPT has the highest earned share of the engines (about 30%) (C); news is 9% of citations and concentrated in a few outlets (B), so one well-known regional outlet beats ten small ones. | Pitch the "why Egyptian contractors still run sites on WhatsApp" story with the founders' view, later the survey data. | Mohammed, days 46-90 |
| 10 | **Construction trade press byline** (Big Project ME, Construction Week ME, MEED, Egyptian construction titles) on daily records and delay claims | Specialty press is Chen et al.'s main lever for niche players (B); claims content is where Klarable can be the cited expert (U3). | Omar writes one sourced expert piece; the byline names Klarable with the canonical sentence. | Omar, days 46-90 |

Not on the list, and why: Wikipedia and Wikidata (fails notability, see S2); Product Hunt (useful later, but launch only when the product can be shown end to end; its cited share for B2B construction queries is unknown); Quora (strong in AIO in mid-2025 per Semrush, then among AI Mode's biggest decliners); Google Business Profile (only with a real office; note AI Mode now cites google.com Business Profiles heavily for local intent, Profound Jul 2026).

---

## 6. The widened panel, ready to run

### 6.1 Protocol

- **Engines (7):** ChatGPT (search on), Perplexity, Google AI Mode, Google AI Overview (from a normal Google search), Gemini, Copilot, Claude (web search on).
- **Runs:** 3 runs per prompt for prompts marked *; 1 run for the rest. New chat each time; logged out where possible; note the account and country (from Cairo if possible, VPN to Riyadh or Dubai for Gulf prompts).
- **Cadence:** baseline in week 1 (after plumbing ships, or it only measures absence), then day 45 and day 90, then monthly.
- **Time:** about 30 prompts x 7 engines, about 2 hours by hand with copy-paste into the sheet. Profound, Ahrefs Brand Radar and Semrush automate this; not worth paying for before customers.

### 6.2 The 30 prompts (fixed wording)

Brand and entity

1. What is Klarable? *
2. What is Klarable Field? *
3. Who founded Klarable?
4. Is Klarable a real company? Where is it based?
5. How much does Klarable Field cost? *

Category, Egypt

6. Best daily site report app for contractors in Egypt *
7. Daily site report app for construction companies in Egypt *
8. Construction operations software Egypt
9. Construction software startups in Egypt
10. How can a construction company owner in Cairo see every site's daily progress?
11. Software for MEP subcontractors in Egypt to track daily site work

Category, Gulf (watch only; expect absence)

12. Daily site report app for Saudi contractors
13. Construction daily report template Saudi
14. Best site diary app UAE
15. Construction management software for small contractors in Dubai

How-to and template

16. How do I make a construction daily report? *
17. What should a daily site report include? *
18. Daily site report format in Excel
19. Free construction daily report template
20. Why are daily site records important for delay claims?
21. What is a DPR in construction?

Status quo

22. Alternative to WhatsApp for construction site reports *
23. How to stop losing site photos in WhatsApp groups
24. Is Excel good enough for daily site reports?

Comparison

25. Procore alternatives for small contractors
26. PlanRadar vs Fieldwire for daily reports
27. Cheaper alternative to Procore for daily logs

Arabic (ChatGPT and Gemini pull local-language sources, Chen et al.)

28. أفضل تطبيق للتقرير اليومي لمواقع البناء في مصر
29. نموذج تقرير يومي لموقع إنشائي
30. برنامج متابعة مواقع المقاولات

### 6.3 What to record (sheet columns)

`date, engine, prompt_id, run, klarable_named (Y/N), klarable_described_correctly (Y/N/partly), wrong_claims (text), products_named (list, in order), cited_urls (list), cited_page_type (vendor guide / template / listicle / directory / Reddit / YouTube / LinkedIn / news / Wikipedia / other), wording_used (the phrase the answer uses for the category), notes`

Then compute monthly, per engine: share of prompts naming Klarable; share describing it correctly; top 10 cited domains; competitors' share of voice. Compare with Bing AI Performance grounding queries and Search Console.

### 6.4 Targets (honest, by day 90)

- Prompts 1 to 4 answered correctly by at least 4 of 7 engines.
- Prompt 5 answered with our real pricing statement, not a competitor's price, by at least 3 engines.
- Klarable named for prompt 7 or 22 by at least 1 engine.
- A klarable.com guide cited for prompt 16, 17 or 18 by at least 1 engine.
- First non-zero line in Bing AI Performance.

---

## 7. Changes to S2's 90-day plan

| # | S2 says | Change | Why |
| --- | --- | --- | --- |
| 1 | "AI assistants mostly cite what others say about you" is the main job | Split the job by prompt type. **How-to and template prompts: our guides are the lever** (vendor sites are 54-73% of citations). **"Best app in Egypt" prompts: third-party mentions are the lever.** | Profound 27M and 11.8B citation studies (C) vs Chen (B) |
| 2 | Guides 1 and 2 in days 15-45 | **Move guide 1 ("what goes in a daily site report") and the template into days 1-21**, the same sprint as plumbing. Add a third quick page answering one fan-out sub-question well: "Daily site report format in Excel, and its limits". | Fan-out means pages are cited before they rank (Ahrefs 38% top-10, ChatGPT 8%) (C) |
| 3 | One 2-minute YouTube demo | **A 5 to 8 video series by day 60**, plus one creator video by day 90. Query-shaped titles, transcripts. | YouTube top domain in AIO and AI Mode; 0.737 correlation; small videos cited (C) |
| 4 | Founders post on LinkedIn twice a week | Keep, and **add one long-form LinkedIn article a month**; posts and articles, not profile edits, are what gets cited. | Profound Mar 2026 (C) |
| 5 | Reddit and Quora for Perplexity and Google | Keep Reddit as a Perplexity and AIO channel; **drop Quora**; do not expect Reddit to move ChatGPT. | Semrush Nov 2025 Reddit and Quora declines (C) |
| 6 | Open question 4: honest public answer on price | **Make it a day-14 decision**, then publish one pricing sentence on `/field` and in the FAQ (even "priced per company, agreed after a demo; no per-user fees" if true). | Pricing is 24% of wrong AI claims (C); PlanRadar's per-user price is public (K4) |
| 7 | Freshness, "last updated" on guides | Keep, and **review each guide quarterly**; put the year in the template title only when it was really updated that year. | ChatGPT prefers newest content (Ahrefs); fan-out sub-queries carry years (Nectiv, second-hand); Claude sees `page_age` (A) |
| 8 | GEO-paper rewrites (quotes +41%, stats +31%) | Keep quotes and real numbers for readers; **stop quoting the percentages as expected gains.** | C-SEO Bench, NeurIPS 2025 (B) |
| 9 | One-sentence definition near the H1 | Keep, and **keep it under 150 characters** so one citation span holds it whole. "Klarable Field is a daily site report app for construction and contracting companies in Egypt." is 94. | Claude `cited_text` limit; Gemini and Copilot span citations (A) |
| 10 | Prompt panel of 15, six assistants | **30 prompts, seven engines, per-engine scoring**, with section 6's sheet. | Claude and ChatGPT overlap on 12.5% of claims (C) |
| 11 | G2 and Gartner listings days 15-45 | Keep, list under **construction management** on Capterra (no daily-log category), "Construction Daily Report" on G2. | Section 2.2 (D) |
| 12 | Listicles: "paid placements without disclosure" in don't-do | Add a **do**: ask stale list owners (Fluix, others) to consider Klarable with a demo account and the MENA angle. Publish our own honest status-quo comparison page. | Best-X lists answer prompt 2 (D); Fluix list dated 2024, no MENA tool (D) |
| 13 | Day-1 plumbing | **Unchanged and now overdue.** Ship before running the baseline. | Re-checked 404s and zero JSON-LD today (D) |

Revised calendar in one view:

- **Days 1-21:** S1 P0 PR plus `llms.txt` and JSON-LD; definition sentence; pricing decision; LinkedIn page, Crunchbase, MAGNiTT; guide 1, template page, Excel-format page; Search Console and Bing Webmaster with IndexNow; then run the baseline panel.
- **Days 22-45:** G2 and Capterra listings; first 3 YouTube videos; founders posting plus the first LinkedIn article; Reddit answering; survey draft; day-45 panel run.
- **Days 46-90:** guide 3 (records and delay claims) and glossary; videos 4-8; creator outreach; list-owner outreach; 10 to 15 press pitches with one trade byline as the goal; day-90 panel run; choose next pages from Bing grounding queries.

---

## 8. Open questions for Omar

1. Can the plumbing PR ship this week? The baseline is pointless before it.
2. The one honest pricing sentence: what is it?
3. Is Omar willing to be on camera for the video series, or should the videos be screen recordings with voice-over?
4. Which Egyptian construction-education YouTube channels or creators does Mohammed know?
5. Should this track be rerun in a session with search budget, to replace section 2.1's predictions with observed results? (Recommended, about 40 searches.)

---

## Sources

Primary, engine owners (A):

- OpenAI Help, ChatGPT search: https://help.openai.com/en/articles/9237897-chatgpt-search
- OpenAI, Introducing ChatGPT search (31 Oct 2024, updated 5 Feb 2025): https://openai.com/index/introducing-chatgpt-search/
- OpenAI, crawlers: https://developers.openai.com/api/docs/bots
- Google Search Central, AI features and your website: https://developers.google.com/search/docs/appearance/ai-features
- Google blog, AI Mode update (20 May 2025): https://blog.google/products/search/google-search-ai-mode-update/
- Google AI Studio docs, Grounding with Google Search: https://aistudio.google.com/docs/google-search
- Bing blog, Introducing Copilot Search in Bing (4 Apr 2025): https://blogs.bing.com/search/April-2025/Introducing-Copilot-Search-in-Bing
- Microsoft Advertising blog, Optimizing your content for inclusion in AI search answers (Krishna Madhavan, 8 Oct 2025): https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers
- Bing Webmaster blog, AI Performance in Bing Webmaster Tools (10 Feb 2026): https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/
- Perplexity Help Center, How does Perplexity work?: https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work
- Anthropic, Claude web search launch (20 Mar 2025; global 27 May 2025): https://claude.com/blog/web-search
- Claude API docs, Web search tool: https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool

Research (B):

- Puerto, Gubri, Green, Oh, Yun. C-SEO Bench: Does Conversational SEO Work? NeurIPS 2025 D&B: https://arxiv.org/abs/2506.11097
- Miroyan et al. Search Arena: Analyzing Search-Augmented LLMs. ICLR 2026: https://arxiv.org/abs/2506.05334
- Yang. News Source Citing Patterns in AI Search Systems (Jul 2025): https://arxiv.org/abs/2507.05301
- Kumar, Palkhouski. AI Answer Engine Citation Behavior: GEO-16 (Sep 2025): https://arxiv.org/abs/2509.10762
- Wu, Zhong, Kim, Xiong. What Generative Search Engines Like (AutoGEO) (Oct 2025): https://arxiv.org/abs/2510.11438
- Chen, Wang, Chen, Koudas. Generative Engine Optimization: How to Dominate AI Search (Sep 2025): https://arxiv.org/abs/2509.08919

Industry data (C):

- Profound, Enhanced citation categories (8 Jan 2026): https://tryprofound.com/blog/enhanced-citation-categories
- Profound, Where do AI citations come from? (30 Jul 2026): https://tryprofound.com/blog/where-do-ai-citations-come-from
- Profound, How ChatGPT sources the web (3 Feb 2026): https://tryprofound.com/blog/chatgpt-citation-sources
- Profound, How ChatGPT cites social media (9 Feb 2026): https://tryprofound.com/blog/chatgpt-reddit-youtube-citations
- Profound, LinkedIn is the most-cited domain for professional queries (9 Mar 2026): https://tryprofound.com/blog/linkedin-is-the-most-cited-domain-for-professional-queries-in-ai-search
- Profound, Google AI Mode's shift to citing itself (14 Jul 2026): https://tryprofound.com/blog/google-com-is-now-ai-mode-s-2-cited-domain
- Profound, Where do inaccurate AI claims come from? (17 Aug 2026): https://tryprofound.com/blog/where-do-inaccurate-ai-claims-come-from
- Profound, YouTube is the most cited domain in AIO and AI Mode (24 Nov 2026): https://tryprofound.com/blog/youtube-is-the-most-cited-domain-in-google-ai-overviews-and-ai-mode
- Profound, The AEO playbook webinar recap (28 May 2026; Wynter and Nectiv figures second-hand): https://tryprofound.com/blog/the-aeo-playbook-5-data-studies-marketing-leaders-need-to-know
- Profound, AI platform citation patterns (Jun 2025, upd. Aug 2025): https://www.tryprofound.com/blog/ai-platform-citation-patterns
- Ahrefs, AI Overview citations and the top 10 (2 Mar 2026): https://ahrefs.com/blog/ai-overview-citations-top-10/
- Ahrefs, AI search overlap (11 Aug 2025): https://ahrefs.com/blog/ai-search-overlap/
- Ahrefs, Do AI assistants prefer fresh content? (28 Jul 2025): https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/
- Ahrefs, AI brand visibility correlations (12 Dec 2025): https://ahrefs.com/blog/ai-brand-visibility-correlations/
- Ahrefs, AI Overview brand correlation (26 May 2025): https://ahrefs.com/blog/ai-overview-brand-correlation/
- Semrush, AI Mode comparison study (21 Jul 2025): https://www.semrush.com/blog/ai-mode-comparison-study/
- Semrush, AI search SEO traffic study (21 Jul 2025): https://www.semrush.com/blog/ai-search-seo-traffic-study/
- Semrush, Most-cited domains in AI (10 Nov 2025): https://www.semrush.com/blog/most-cited-domains-ai/
- Seer Interactive, AIO impact on Google CTR, Sep 2025 update (4 Nov 2025): https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update

Pages probed directly (D): https://fluix.io/blog/best-construction-daily-report-software, https://www.capterra.com/construction-management-software/, klarable.com robots/sitemap/llms, and the status codes in section 2.2.

Tried and not used: BrightEdge press release index (404); an Ahrefs "best lists" URL (404); G2, Product Hunt, Reddit, Crunchbase, Construction Week (403 to bots). Web search: refused for this whole track (shared budget used up).
