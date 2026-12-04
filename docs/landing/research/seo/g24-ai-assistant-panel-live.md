# G24. AI assistant panel, live attempt

Track: observe what AI answer engines cite today for Klarable's category, compare with G2's predicted baseline, name the 10 most cited pages and what makes them citable, then rank what Klarable should build first.

Date: 4 Dec 2026, 12:20 to 12:50 UTC. Read after `g2-ai-assistant-panel.md` and `g17-serp-panel-observed.md`.

Evidence ratings (same scale as G2):
- **A**: primary source from the engine owner (carried over from G2, not re-fetched).
- **B**: observed in this session, from a live page or raw HTML.
- **C**: inference from B, or a third-party study.
- **D / UNOBSERVED**: not seen. Prediction only.

---

## 0. Headline

1. **No AI answer was observed. Zero of 6 prompts on zero engines.** Perplexity returned HTTP 403. Bing Copilot Search and Brave "Ask" returned an empty shell (the answer streams in by JavaScript). You.com returned a sign-in page. DuckDuckGo returned a bot challenge. I did not try to get past any of them. (B)
2. **WebSearch was already spent.** My first WebSearch call returned "this turn's web search budget is used up (limit: 200 ... shared by every agent in it)". The tool said not to work around it. So Google AI Overviews could not be checked for any prompt. This is the fifth SERP or assistant track to hit this (G1, G9, G10, G17, now G24). (B)
3. **What I did get: two live Brave Search result pages and their "People also ask" citations**, fetched before the budget notice arrived, plus a direct read of 27 live category pages: their structure, dates, schema, `llms.txt` and AI-bot rules. Brave's index is a search backend that feeds some assistants. That makes it a partial proxy, not an assistant panel. (B for the pages, C for the proxy claim)
4. **G2's correction holds on what I could see.** On Brave, 9 of the top 10 results for "best construction daily report app" are pages run by software vendors. Each vendor's list ranks itself first. For "construction daily report app", 8 of the top 12 are vendor pages and 4 are app-store listings. No review site, no publisher, no G2 or Capterra page made the top 12 of either. (B, n=2 queries, one engine)
5. **No English category page mentions Egypt, Saudi Arabia, the UAE, the Gulf or Arabic.** I checked the 11 strongest English pages. Zero mentions. The only regional pages are PlanRadar's Saudi and UAE site-diary pages (last modified March and September 2023) and Daftra's Arabic template. A prompt with "Egypt" or "Saudi" in it has almost nothing current to cite. That is Klarable's opening. (B)
6. **Build order:** (1) `llms.txt` plus the one-sentence definition; (2) a daily site report guide with a worked example; (3) a free template page with Excel and PDF; (4) the only honest English comparison of daily report apps for Egypt and the Gulf; (5) a definitions page; then WhatsApp, delay-records and owner guides. Exact titles in section 6.

---

## 1. What I tried, engine by engine

| Engine | URL tried | Result | Rating |
| --- | --- | --- | --- |
| Perplexity | `perplexity.ai/search?q=best+construction+daily+report+app` | HTTP 403 | B |
| Bing Copilot Search | `bing.com/copilotsearch?q=...` | Loads. "AI Mode" shell with tabs and disclaimers. No answer text, no sources. | B |
| You.com | `you.com/search?q=...&tbm=youchat` | Sign-in prompt only | B |
| Brave "Ask" | `search.brave.com/ask?q=...` | Shell with "AI-generated answer. Please verify critical facts." and no answer | B |
| Brave Search with summary | `search.brave.com/search?q=...&summary=1` | Organic results loaded. The AI summary label is present, the summary text is not (loaded later by script). A second plain request got HTTP 429, so I stopped. | B |
| DuckDuckGo (Bing-backed) | `html.duckduckgo.com/html/?q=...` | Bot challenge (pick the ducks). Not attempted. | B |
| Bing organic | `bing.com/search?q=...` by plain request | Bing served a degraded result set ("Best Buy", dictionaries). Not usable. | B |
| Google AI Overviews | not tried | WebSearch budget spent; fetching google.com directly would be a workaround. | UNOBSERVED |
| ChatGPT, Claude, Gemini | not tried | Need login; G2 already noted no assistant access. | UNOBSERVED |

**Lesson for the next run (C):** answer engines do not serve answers to a plain fetch. A real panel needs a person in a browser, or a paid tracker (Profound, Peec, Otterly, Bing Webmaster AI Performance once Klarable is verified there). Section 8 gives the 20-minute manual protocol.

---

## 2. Per-prompt results

Date for every row: 4 Dec 2026.

| # | Prompt | Engine | Answer summary | Cited URLs and owner type | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | construction daily report app | Brave Search (organic + PAA) | No AI text captured. PAA answers: "What is construction daily report software?" from Mitti; "What are daily reports in construction?" and "Why are daily reports important?" both from Raken's feature page. | PAA: `mitti.com/apps/construction-daily-report-software` (vendor), `rakenapp.com/features/daily-reports` (vendor, cited twice). Top 12: constructiondailyreports.com (vendor), rakenapp.com (vendor), busybusy.com (vendor), play.google.com (store), mitti.com (vendor), apps.apple.com x3 (store), constructiondailyreporting.com (vendor), snappii.com (vendor), constructiondailyreports.com again, crewconsole.com (vendor list). No Reddit or discussion block. | **B** (Brave only). AI answer UNOBSERVED. |
| 1 | same | Perplexity, Copilot, You.com | Blocked or empty | none | UNOBSERVED |
| 2 | best daily report software for contractors (I ran "best construction daily report app") | Brave Search | AI summary present, text not captured | Top 10: lilachbullock.com (marketing blog, the only non-vendor), ingenious.build (vendor), goaudits.com (vendor, audit software), smartbarrel.io (vendor), crewconsole.com (vendor), constructionlogs.com (template site run by DailyBuild, a vendor), buildlogapp.com (vendor), constructiondaily.app (vendor), contractorforeman.com (vendor), mitti.com (vendor). Every title carries "2026" or a number. | **B** for results. AI answer UNOBSERVED. |
| 2 | same | Google AIO, Perplexity, Copilot | none | none | UNOBSERVED |
| 3 | daily site report template | all engines | none | none | UNOBSERVED. Strongest candidates read directly in section 3. |
| 4 | تقرير يومي لمهندس الموقع | all engines | none | none | UNOBSERVED. Daftra's template page is live with this exact H1 (B). |
| 5 | construction software Egypt | all engines | none | none | UNOBSERVED |
| 6 | site diary app Saudi Arabia | all engines | none | none | UNOBSERVED. PlanRadar `/sa-en/product/site-diary/` is live, titled "Digital Site Diary for efficient reporting", last modified 2 Mar 2023 (B). |

---

## 3. The 10 pages most likely to be cited, and what makes them citable

"Most cited" could not be measured. This ranking uses what I could observe: presence in the two Brave result sets, Brave PAA citations, G2's earlier observations, and the page's own structure. Treat the order as a **proxy (C)**. The page facts in the table are **B** (raw HTML, read today).

| # | Page | Owner | Seen where | Structure (from HTML) | Date signals |
| --- | --- | --- | --- | --- | --- |
| 1 | [mitti.com/apps/construction-daily-report-software](https://mitti.com/apps/construction-daily-report-software) "9 best construction daily report software of 2026" | Vendor (Mitti, the renamed SafetyCulture; `safetyculture.com` checklist URLs now redirect to `mitti.com`) | Brave #5 and #10, PAA definition citation | List of 9 tools, 1 table, a "What is..." definition H2, "Daily report or site diary?", FAQPage schema with 6 questions, 2,100 words | Published 2 Aug 2024, `dateModified` 27 Nov 2026 |
| 2 | [rakenapp.com/features/daily-reports](https://www.rakenapp.com/features/daily-reports) | Vendor | Brave #2, two PAA citations | Feature page with FAQPage schema, VideoObject, 2,300 words, 33 lists | Modified 2 Nov 2026 |
| 3 | [crewconsole.com/top-8-construction-daily-report-apps/](https://www.crewconsole.com/top-8-construction-daily-report-apps/) | Vendor | In both Brave sets | 8 tools as H3s, a "Comparison Table" H2, "Choosing the right app for..." by use case | 23 Nov 2025; site has `llms.txt` |
| 4 | [constructionlogs.com/post/best-construction-daily-report-software-2026-guide](https://www.constructionlogs.com/post/best-construction-daily-report-software-2026-guide) | Template site run by DailyBuild | Brave #6 | Side-by-side table, criteria list, 5-question FAQ, 950 words | Published 31 Mar 2026; `llms.txt` lists every template with a one-line description; robots explicitly allows GPTBot, ClaudeBot, PerplexityBot |
| 5 | [fieldwire.com/blog/construction-daily-report/](https://www.fieldwire.com/blog/construction-daily-report/) "How to write a construction daily report..." | Vendor (Hilti) | Predicted by G2; not in Brave top 12 | "What is..." H2, 7 numbered how-to steps, "defensible record for disputes and claims" section, FAQPage (5 questions incl. "Are construction daily reports legally required?"), 3,100 words | Published 22 Jun 2026 |
| 6 | [rakenapp.com/blog/create-a-construction-daily-report-example](https://www.rakenapp.com/blog/create-a-construction-daily-report-example) "How to Write a Construction Daily Report [With Example]" | Vendor | Predicted by G2 | Definition, "Step 1" to "Step 7" H3s, a complete example, downloadable example PDF, "Who creates the daily report?" | Published 18 Jan 2025, modified 4 Sep 2026 |
| 7 | [mitti.com/checklists/operations/construction-daily-report](https://mitti.com/checklists/operations/construction-daily-report) "Free Construction Daily Report Templates, PDF" | Vendor | Predicted by G2 (template prompts) | Definition, "What to include", "How to fill out", best practices, FAQPage, PDF downloads | Published 18 Oct 2018, modified 20 Jul 2026 |
| 8 | [fluix.io/blog/best-construction-daily-report-software](https://fluix.io/blog/best-construction-daily-report-software) "5 Best Construction Daily Report Software for Site Managers in 2026" | Vendor | Observed live by G2 | 5 tools ranked "Best for...", 1 table, FAQ, Fluix ranks itself #1 | Visible "Mar 18, 2024" but JSON-LD `dateModified` now 30 Nov 2026. G2 saw the old date; the schema date has since been bumped without visible change. |
| 9 | [rakenapp.com/construction-template-library/construction-daily-report-template](https://www.rakenapp.com/construction-template-library/construction-daily-report-template) "Free Construction Daily Report Template for Excel" | Vendor | Predicted by G2 | Short Q&A H2s ("What is... used for?", "How do I use...", "Who can use..."), 1 table, FAQPage | No date in markup |
| 10 | [busybusy.com/construction-daily-reports/](https://busybusy.com/construction-daily-reports/) | Vendor | Brave #3 | SoftwareApplication with AggregateRating and Review schema, FAQ, download links; publishes a Markdown copy of every page through `llms.txt` | No date |

**Regional pages that hold geo prompts by default** (B for page facts, C for their likely role):
- [daftra.com/templates/نموذج-تقرير-يومي-لمهندس-الموقع](https://www.daftra.com/templates/نموذج-تقرير-يومي-لمهندس-الموقع): exact-match Arabic H1, "What is", "Why it matters", "Elements", "How to make", "Who benefits" H2s, 1,600 words, no schema, no date. Daftra's `llms.txt` is an empty file.
- [planradar.com/sa-en/product/site-diary/](https://www.planradar.com/sa-en/product/site-diary/) (modified 2 Mar 2023) and [planradar.com/sa/product/site-diary/](https://www.planradar.com/sa/product/site-diary/) (Arabic, modified 15 Sep 2023). Product pages, no FAQ, no table.
- [planradar.com/ae/سجلات-الموقع-الرقمية-مشاريع-البناء/](https://www.planradar.com/ae/سجلات-الموقع-الرقمية-مشاريع-البناء/): Arabic article, 6 Jan 2026, the freshest regional page found.
- [capterra.com/construction-management-software/](https://www.capterra.com/construction-management-software/): visible "December 4, 2026", ItemList schema, 10,600 words, no MENA mention. Not in either Brave top 12.

### 3.1 What these pages share (B, counted across the 10)

| Trait | Count of 10 | Why it matters for citation |
| --- | --- | --- |
| A "What is a construction daily report (software)?" H2 with a 1 to 2 sentence answer | at least 5 | The definition is the passage engines lift. Brave's PAA lifted exactly this from Mitti. |
| FAQ section, mostly with FAQPage schema | 8 | Q&A pairs are short, self-contained spans. Citations attach to spans of about 150 characters (Claude) or a sentence (Copilot), per G2 section 3 (A). |
| Numbered steps or a ranked list | 7 | Lists map onto "how do I" and "best X" prompts. |
| A comparison table | 5 | Answers to "best X" compress into tables. Every "best" page in the Brave set had one. |
| A downloadable template or example (PDF, Excel) | 5 | Template prompts cite the page that has the file. |
| Machine-readable modified date in 2026 | 7 | Claude sees `page_age` (G2, A). One vendor bumps the schema date with no visible change, which suggests the industry believes dates matter (C). |
| "2026" or a count in the title | 4 | But every Brave result for the "best" query had one. |
| Mentions Egypt, Saudi, UAE, Gulf, Middle East or Arabic | **0 of 11 English pages** | No English page covers the geography Klarable sells into. |
| `llms.txt` present (real file, not empty) | 3 of the 7 domains behind these 10 pages (Construction Logs, Crew Console, BusyBusy). Raken, Fieldwire, Fluix, Mitti have none. PlanRadar has one in the regional set. | No evidence it changes citations (S2, C). It is cheap, and the top citers do fine without it. |
| AI crawlers blocked | Opteam blocks GPTBot and ClaudeBot (`Disallow: /`). Opteam owns the "WhatsApp chats into daily reports" angle, so assistants that respect robots cannot read it. | Leaves the WhatsApp-replacement prompt open (C). |

What I would not copy: Fluix's bumped schema date with a stale visible date. Google says dates should reflect real updates (Search Central, byline dates guidance, A from earlier tracks). It is also a trust risk if a person notices.

---

## 4. G2's predicted baseline vs what was seen

| G2 prompt | G2 prediction | What G24 saw | Verdict |
| --- | --- | --- | --- |
| 2. Best daily site report app in Egypt | Vendor listicles (Fluix), G2/Capterra, PlanRadar regional pages | For the non-geo "best" query, vendor listicles dominate (9 of 10 on Brave). Fluix not in Brave's top 10; Mitti, Crew Console, Construction Logs are. G2/Capterra absent from top 10. Egypt version UNOBSERVED. | **Mostly confirmed** on owner type; **wrong on the leading pages** (Mitti, Crew Console, Construction Logs, Ingenious, not Fluix) and **too generous to review sites**. (B, one engine) |
| 3. How do I make a construction daily report? | Raken, Fieldwire, Procore guides; templates; YouTube; Reddit on Perplexity | Raken and Fieldwire guides exist and are well structured. Procore's daily-log URL G2 cited is now 404 (`procore.com/daily-log`). Brave showed a Videos block (YouTube, Raken) but no Reddit block. | **Partly confirmed.** Drop Procore from the expected set until a live Procore guide is found. (B) |
| 5. Template Saudi | Template libraries, PlanRadar `/sa-en/` | PlanRadar `/sa-en/` site diary is live and dated 2023. | Plausible, UNOBSERVED in an answer. |
| 7. What should a daily report include? | Vendor guides | 4 of the 10 pages have an explicit "What to include" H2 or FAQ question (Mitti x2, Fieldwire x2, Construction Logs). | Plausible, page-level support B. |
| G2 correction: brand-run sites take most citations on category prompts (Profound, 64%) | | 17 of 22 Brave results across both queries were vendor pages, 4 were app stores, 1 was an independent blog. | **Supported** (B, small sample). |
| G2 rule: "own the how-to answers with our guides; win 'best in Egypt' with third-party mentions" | | Third parties barely appear even on the "best" query. The "best" answers are vendor-written lists. | **Amend:** a well-made Klarable comparison page can compete for "best ... in Egypt and the Gulf" directly, because no one else has written one. Third-party listings still matter for brand prompts and for trust. (C) |

New finding G2 did not predict: **app-store listings take 4 of the top 12 for "construction daily report app"** on Brave (B). If engines draw on the same results, a Play Store listing is a citable page (C).

---

## 5. Why this matters for Klarable (C)

- Category answers in English are written from US vendor pages, in US words: superintendent, daily log, jobsite, OSHA. A site engineer in Cairo or Riyadh asking an assistant gets an answer about Raken and Procore with no local fit.
- Engines answer geo prompts by fanning out into sub-queries (G2 section 3, A). A sub-query like "daily site report app Egypt" currently finds no English page made for it. The first good one has little competition.
- The citable unit is a short passage. Klarable needs exact sentences that name the thing and the place, for example: "Klarable Field is a daily site report app for construction and contracting companies in Egypt and the Gulf. The site engineer fills the report on a phone, and the owner gets a PDF every evening."

---

## 6. What to build first, ranked

Ranking rule: (how many target prompts it can answer) x (how empty the slot is today) / (effort). No numbers, prices or customers are claimed in any of these.

| Rank | Asset | Exact title | Prompts it serves | Must contain (from section 3.1) | Effort |
| --- | --- | --- | --- | --- | --- |
| 1 | `/llms.txt` and the definition sentence on home and `/field` | n/a | all brand prompts, "what is Klarable" | See section 7. Also: robots.txt allowing OAI-SearchBot, GPTBot, ClaudeBot, Claude-SearchBot, PerplexityBot, Bingbot; sitemap; Organization and SoftwareApplication JSON-LD (all still 404 or missing per G17). | Hours |
| 2 | Guide | **How to Write a Daily Site Report: What to Include, a Worked Example, and a Free Template** | 1, 3, G2 #3, #7 | Definition H2 in the first screen; 9 numbered sections matching the product (project and date, weather, manpower by trade, equipment, work done by area, materials delivered, photos, issues and delays, tomorrow's plan, sign-off); a complete invented example from an Egyptian site; FAQ (5 to 7 Qs); visible "Last updated" date; author byline (Omar Sadek). | 2 to 3 days |
| 3 | Template page | **Daily Site Report Template: Free Excel and PDF for Contractors** | 3, G2 #5, #6 | Real .xlsx and .pdf files; a table that explains every field; "How to fill it in" steps; a "move it to your phone" section linking to Field. Offer a bilingual Arabic and English PDF version of the form as a download, since the site is English but the form is used in Arabic (needs Omar's OK; the page itself stays English). | 1 to 2 days |
| 4 | Comparison | **Best Daily Site Report Apps for Contractors in Egypt and the Gulf (2026)** | 2, 5, 6, G2 #2, #10 | Clear criteria up front (works offline, Arabic interface for the site, English PDF for the owner, WhatsApp sharing, local pricing and support, data hosting); a comparison table; each tool's real strengths (Procore, PlanRadar, Fieldwire, Raken, Mitti, Daftra, Opteam, and "WhatsApp plus Excel" as the honest status quo); Klarable listed with a plain "we make this" disclosure; FAQ; method and date. Verify every competitor fact on their own site the week it ships. | 3 to 4 days |
| 5 | Definitions page | **Daily Site Report, Site Diary, Daily Log and DPR: What Is the Difference?** | 1, 6 (site diary), G2 #7 | One short definition per term, a table, which term each market uses (UK and Gulf "site diary", US "daily log", India and Gulf "DPR"), FAQ. Mitti already has a "Daily report or site diary?" H2; nobody owns the full four-way table. | 1 day |
| 6 | Guide | **How to Replace WhatsApp Groups for Site Reports Without Losing Your Team** | G2 #4 | Why WhatsApp fails as a record (lost photos, no structure, no daily PDF); a step-by-step switch; what to keep in WhatsApp. The main competitor on this angle (Opteam) blocks AI crawlers. | 1 to 2 days |
| 7 | Guide | **Daily Site Records and Delay Claims: What to Write Down Every Day** | G2 #8 | Cite the SCL Delay and Disruption Protocol and the records clauses of FIDIC contracts from primary text (verify clause numbers before publishing); a checklist table. No legal advice claim. | 2 days |
| 8 | Guide | **What a Construction Company Owner Should Expect From a Daily Site Report** | owner-side prompts | The owner's view: what to look for in the evening PDF, red flags, how to compare sites. Matches Klarable's buyer. | 1 day |
| 9 | Hub | **Daily Site Reports: Guides and Templates for Contractors** | internal linking | Links 2 to 8; short intro with the definition. | Hours |

Write each one in the standard form the top pages share: definition first, numbered steps, one table, FAQ at the end, real dates, named author. Keep passages self-contained, so any one sentence can be quoted alone.

### 6.1 Third-party listings, ranked

| Rank | Listing | Why | Status today |
| --- | --- | --- | --- |
| 1 | Google Play (and App Store if Field ships as an app) | 4 of 12 Brave results for the app query were store listings (B). | Decision for Omar: only if Field ships as a store app. |
| 2 | Bing Webmaster Tools and Google Search Console | Bing's AI Performance report is the only first-party citation count (G2, A). Without Bing, Copilot and ChatGPT search see nothing. | Not set up (G17, B). |
| 3 | LinkedIn company page and founder profiles | Entity confirmation for "What is Klarable?"; crawlable links for discovery. | 404 per G2 (B, confirm by hand). |
| 4 | Capterra / GetApp / Software Advice (construction management) | Gartner Digital Markets; Capterra's own `llms.txt` describes its category pages to LLMs (B). No separate daily-log category exists. | Not listed. Needs a live product. |
| 5 | G2 "Construction Daily Report" category | Category exists; blocks bots. | Manual. |
| 6 | Crunchbase, MAGNiTT, Wamda | Startup prompts (G2 #9). | Not listed. |
| 7 | Product Hunt | One-time launch; low priority for this buyer. | Later. |

Do not chase inclusion in competitor listicles (Mitti, Crew Console, Construction Logs, Fluix). They are vendors who rank themselves first and have no reason to add Klarable.

---

## 7. `llms.txt` draft for klarable.com

Only facts that are true today. Add guide links as each ships.

```markdown
# Klarable

> Klarable makes operations software for construction, contracting and trading companies in Egypt and the Gulf. Its first product, Klarable Field, is a daily site report app: the site engineer fills the day's report on a phone, and the owner or project manager gets a PDF every evening plus a dashboard.

Klarable was founded by Omar Sadek (product and engineering) and Mohammed Shoukry (customers). Planned products: a CRM and a technical-office app. The website is in English.

## Products
- [Klarable Field](https://klarable.com/field): daily site reports covering manpower, equipment, work done, photos, issues, tomorrow's plan and sign-off.

## Guides
- (add each guide from section 6 here, with a one-line description)

## Contact
- Book a 30-minute demo: contact@klarable.com
```

Evidence that `llms.txt` changes citations is weak (S2, C). Of the category leaders, Raken, Fieldwire, Fluix and Mitti have none (B). Ship it because it costs an hour, not because it moves rankings.

---

## 8. How to run the real panel (manual, 20 minutes, after items 1 to 3 ship)

Answers vary by session, so run each prompt twice and keep both.

1. Signed-out browser, US and Egypt locations if possible (VPN only if Omar agrees).
2. Engines: Google (AI Overview and AI Mode), Bing Copilot, Perplexity, ChatGPT search, Claude, Gemini.
3. Prompts: the 6 in section 2, plus "what is Klarable", "daily site report app Egypt", "best app to replace WhatsApp for site reports".
4. Record per answer: date, engine, location, products named, every cited URL, owner type (vendor, Klarable, review site, publisher, forum, video, store).
5. Paste into a copy of section 2's table. Repeat at day 45 and day 90.

If a tool budget is the blocker again, this has to be done by a person. Five agent tracks have now failed to observe a SERP or an answer for the same reason (B).

---

## 9. Open questions for Omar

1. Will Field ship to Google Play? Store listings take a third of the results for the app query.
2. Is a bilingual Arabic and English PDF template acceptable as a download, with the page itself in English?
3. Is a Klarable-written comparison page that includes Klarable acceptable, with a clear disclosure? It is the biggest open slot.
4. Can someone run section 8 by hand once robots, sitemap and `llms.txt` are live?

---

## Sources

Observed this session (B), 4 Dec 2026:
- Brave Search: `https://search.brave.com/search?q=construction+daily+report+app` and `https://search.brave.com/search?q=best+construction+daily+report+app&summary=1`
- Blocked or empty: `https://www.perplexity.ai/search?q=best+construction+daily+report+app` (403), `https://www.bing.com/copilotsearch?q=best+construction+daily+report+app` (shell), `https://you.com/search?q=best+construction+daily+report+app&tbm=youchat` (sign-in), `https://search.brave.com/ask?q=best+construction+daily+report+app+for+contractors` (shell), `https://html.duckduckgo.com/html/?q=construction+daily+report+app` (challenge)
- Pages read: all URLs in section 3, plus [Raken sitemap](https://www.rakenapp.com/sitemap_index.xml), and `/llms.txt` and `/robots.txt` on mitti.com, rakenapp.com, fieldwire.com, fluix.io, contractorforeman.com, planradar.com, constructionlogs.com, crewconsole.com, buildlogapp.com, constructiondaily.app, busybusy.com, daftra.com, opteam.ai, ingenious.build, smartbarrel.io, capterra.com, klarable.com
- 404 today: `procore.com/daily-log`, `klarable.com/llms.txt`

Carried over from G2 (A and C): engine documentation (OpenAI, Google Search Central, Microsoft Bing, Perplexity, Anthropic) and the Profound citation studies. See `g2-ai-assistant-panel.md` sections 3 and 4 for URLs and quotes.
