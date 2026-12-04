# G1. Search demand and who ranks today (Google and Bing, EN and AR, Egypt, KSA, UAE)

Track: close the gap S1, S2 and S3 left. They ran with almost no web search. This track was meant to record the live top 10 in Google and Bing for 40+ priority queries in English and Arabic, the SERP features, any AI Overview citations, public volume signals, and whether klarable.com is indexed. Then turn that into a ranked page list with exact titles and H1s, and say what changes in S3.

Date: 4 Dec 2026. Read after `s3-keywords-content.md`, `s1-technical.md` and `s2-geo-llm.md`. This file does not repeat them.

---

## 0. Read this first: what this run could and could not observe

I have to be plain about this, because the track's whole point was observed rankings.

- **No live result pages were observed.** The session's shared web-search budget (200 searches per turn, shared by every agent in the run) was already spent when this track started. My first search, `site:klarable.com`, came back "budget used up". Every later search did too.
- **Fetching Google and Bing result pages directly was not possible.** A direct request to Bing returned a page that said "There are no results for daily site report app" (a bot response, not a real result). Google returned its JavaScript redirect stub. A follow-up attempt was refused by the session's permission system as scraping. I did not try to get around that, and the search tool's own rules forbid routing searches through proxies, readers or archives.
- **So there is no observed top-10 table in this file.** I did not invent one. Section 4 gives the full 44-query panel with a **prediction** for each query (labelled as such, based on S3's 209 competitor URLs and 260 autocomplete lists), and section 5 gives the exact protocol to fill in the real top 10 in about three hours by hand, or in minutes with a SERP API.

What I could do, and did:

1. Checked klarable.com's indexability today from the live site, its DNS and the domain registry (section 2). This is the most important new finding.
2. Read Google's own pages on the `site:` operator, recrawl timing, site names, Keyword Planner volumes and Google Trends sampling (section 6), so the volume plan rests on primary sources.
3. Read PlanRadar's Arabic Saudi site-diary page, the only big vendor S3 found with Arabic Gulf pages, to see which Arabic words it targets (section 3).

Evidence ratings, same as S3:
- **A**: primary source from the search engine itself.
- **B**: data I collected this session (live site, DNS, RDAP, a competitor page).
- **C**: my inference from A, B and S3's data. A prediction, to be checked.

If Omar wants the observed SERPs from an agent rather than by hand, a follow-up message starts a fresh search budget. Section 5.3 lists the queries in the order to run them so the first 50 searches cover the most value.

---

## 1. The short version

1. **klarable.com is almost certainly not indexed yet, and could not be.** The domain was registered on **29 Nov 2026**, five days ago (Verisign RDAP, B). The site has no `robots.txt`, no `sitemap.xml`, no canonical tags, and **no Google or Bing verification record in DNS** (the only TXT record is SPF) (B). No search engine has been told the site exists. Nothing else in this file matters until that is fixed. Do S1's fixes 1 to 3, 10 and 11 this week.
2. **Do not use `site:` to judge indexing.** Google says `site:` "doesn't necessarily return all the URLs that are indexed" and points to the URL Inspection tool instead (A). Indexing check = Search Console URL Inspection plus Bing Webmaster Tools URL Inspection, not a search box.
3. **Expect days to weeks, not hours.** Google: "Crawling can take anywhere from a few days to a few weeks", and requesting a crawl "does not guarantee that inclusion in search results will happen instantly or even at all" (A). Plan the launch of the template page and guide so they are live and submitted before any outreach.
4. **Arabic is the open field, and the biggest vendor in it uses the wrong words.** PlanRadar's Saudi Arabic page is titled "سجلات رقمية لمواقع الإنشاءات لتقارير فعالة" with H1 "السجلات الرقمية لمواقع الإنشاءات". It never says "تقرير يومي" (daily report) and never says "سجل الموقع اليومي" (B). That backs K4's finding that "التقرير اليومي للموقع" is unclaimed in vendor titles. The site stays English for now, but the Arabic phrase set should be measured now and should shape the first Arabic page when `/ar` ships.
5. **Volumes still need Keyword Planner.** Google Trends cannot help here: it "only shows data for popular terms" and shows low-volume terms as 0 (A). Every phrase in our set is niche B2B. Keyword Planner volumes are rounded, combine close variants, and count searches "regardless of language" by default (A), so set the language filter to English and to Arabic in separate runs. Section 6 has the exact steps.
6. **The ranked page list barely changes from S3, with three changes** (section 7): a short **"What is a daily site report?"** definition page moves up to P1 (it is the page an AI Overview would quote, and S3 buried it in the glossary); **"daily site report format"** becomes the template page's lead phrase alongside "template" (the UAE's first suggestion, and the word Egypt and the Gulf use); and the home title should carry "app", the word the searcher uses for software.
7. **Difficulty, predicted:** the English software head terms ("construction daily report software", "construction daily report app") are hard for a new domain (Procore, Raken, Fieldwire, PlanRadar, G2, Capterra). The "daily site report" and "format" terms are medium. The Arabic terms are probably easy to medium, but the results are likely held by forum posts, Scribd and PDF uploads, and YouTube, which means low-quality pages a good page can beat (C, to be checked first).

---

## 2. Is klarable.com indexed? (B, A)

### 2.1 What the live site and registry say today

| Check | Result | What it means |
| --- | --- | --- |
| Domain registration (Verisign RDAP) | Registered **2026-11-29T09:31:27Z**; last changed 2026-12-04 | Five days old. Google and Bing may not have discovered it at all. If the name was held before, its history is gone; treat it as brand new. |
| DNS name servers | Cloudflare (`bailey`, `noah`) | Fine. |
| DNS TXT records | Only `v=spf1 include:_spf.mx.cloudflare.net ~all` | **No `google-site-verification` and no Bing record.** Search Console and Bing Webmaster Tools are not set up by DNS. |
| Verification meta tags in `<head>` of `/` and `/field` | None | Not set up by HTML either. |
| `/robots.txt` | 404 | Crawling is allowed (a 404 robots file means "no rules"), but there is no `Sitemap:` line. |
| `/sitemap.xml` | 404 | No sitemap to submit. |
| `/llms.txt` | 404 | Optional (S2). |
| Canonical on `/` and `/field` | None | S1 fix 3 not shipped yet. |
| `meta robots` / `X-Robots-Tag` | None | Good: nothing blocks indexing. |
| `<title>` of `/` | "Klarable: operations software for contractors" | Unchanged since S1 and S3. |
| `<title>` of `/field` | "Klarable Field: daily site reports" | Unchanged. |
| Extra `<title>` strings in the HTML | "Klarable", "Klarable Field", "Klarable CRM", "Klarable Office" | These appear after the head, most likely as SVG `<title>` elements inside inline logos. Harmless for the title link, since Google reads the head `<title>`, but worth a look when S1's HTML weight fix is done. |

**Conclusion (C):** nothing prevents indexing, and nothing invites it. With no inbound links, no sitemap and no Search Console property, discovery depends on Google or Bing finding a link somewhere. For a five-day-old domain that is unlikely. I could not run `site:klarable.com` (section 0), and Google says it would not be conclusive anyway (2.2).

### 2.2 How to check properly (A)

- Google on `site:`: it "doesn't necessarily return all the URLs that are indexed under the prefix specified in the query". If a URL does not show, use the URL Inspection tool "to make sure the URL can be indexed", and submit it there. Source: https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site
- Google on timing: "Crawling can take anywhere from a few days to a few weeks." There is "a quota for submitting individual URLs", and asking again for the same URL does not speed it up. "Requesting a crawl does not guarantee that inclusion in search results will happen instantly or even at all." Source: https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
- Google on site names: the name shown in results "takes into account content from a site's home page and references to it that appear on the web". `WebSite` structured data on the home page "carries the most weight", and `og:site_name`, `<title>` and headings also count. Source: https://developers.google.com/search/docs/appearance/site-names. This matters because "Klarable" sits near "Klarna" (S2). Without `WebSite` markup and `og:site_name` (both missing, S1), Google may show "klarable.com" or a guess as the site name.

### 2.3 Do this week, in this order

1. Ship S1's PR 1 (robots, sitemap, canonical, `WebSite` + `Organization` JSON-LD, full OG tags).
2. Add `klarable.com` as a **Domain property** in Search Console with a DNS TXT record in Cloudflare. Submit `https://klarable.com/sitemap.xml`. Inspect and request indexing for `/` and `/field` only (quota).
3. Bing Webmaster Tools: "Import from Google Search Console". Submit the sitemap there too. Turn on IndexNow (S1 fix 11).
4. Get two or three real links that a crawler follows: the LinkedIn company page website field, Omar's and Mohammed's LinkedIn profiles, the GitHub org if public. S2 has the full list. Links are how a new domain gets discovered.
5. Day 7 and day 14: URL Inspection on both URLs. Then run the brand panel in 5.2 (searches for "Klarable", "Klarable Field").

---

## 3. Arabic: what the one big vendor targets (B)

PlanRadar is the only global vendor in S3 with Arabic Gulf pages (`/sa/`, `/ae/`). I read `https://www.planradar.com/sa/product/site-diary/` in full.

| Element | Text |
| --- | --- |
| Title line | سجلات رقمية لمواقع الإنشاءات لتقارير فعالة ("digital records for construction sites for effective reports") |
| H1 | السجلات الرقمية لمواقع الإنشاءات ("digital construction site records") |
| H2s | جمع المعلومات الصحيحة / توفير الوقت والتخلص من الأعمال الورقية / تقارير بسيطة وسريعة / لمحة سريعة عن فوائد استخدام منصة PlanRadar / رقمنة سير العمل في أقل من 10 دقائق / ابدأ الآن في 4 خطوات بسيطة |
| Word for "site diary" | سجلات الموقع ("site records"), never "يومية الموقع" or "سجل يومي" |
| Word for "daily report" | Not used. Nearest: "تقارير عن الموقع" and "الأحداث اليومية في الموقع" |

**What it means (C).** The words a site engineer in Egypt or the Gulf types are, from S3's brief and K4: "تقرير يومي", "تقرير يومي موقع", "نموذج تقرير يومي", "التقرير اليومي لمهندس الموقع", "برنامج تقارير يومية". PlanRadar's page is a translation of an English product page ("digital site diary" became "digital records"). It targets none of those words in its title or H1. So for Arabic, the vendor competition on the exact phrase is thin. The real competition is probably free-file pages (forum posts, Scribd, document-sharing sites, Excel downloads on Arabic engineering blogs) and YouTube tutorials. That is a prediction. Section 5 checks it first.

**What this does not change.** The site is English only (FINAL.md and the brief). This finding goes into the Arabic plan (S1 section 8) and into the measurement panel now, so when `/ar` ships, the first Arabic page is the template page with the right words (section 7.3).

---

## 4. The 44-query panel, with predictions

How to read it:
- **Market**: where to check it (Google `gl` and Bing market).
- **Predicted page types in the top 10**: T = template or file download, S = software vendor page, B = blog or guide, L = "best software" list or review site (G2, Capterra), V = video, F = forum, Q&A or document-sharing (Scribd, Reddit, Quora, Arabic engineering forums), D = dictionary or generic, X = collision (an unrelated meaning, S3 3.3).
- **Predicted SERP features**: PAA = People Also Ask, VID = video pack, IMG = image pack, AIO = AI Overview, ADS = paid ads on top.
- **Predicted difficulty for a new domain**: 1 easy, 2 medium, 3 hard, 4 very hard.
- **Our page**: which page targets it (section 7).

Everything in columns 3 to 5 is **C, a prediction**, built from S3's competitor footprint (who has pages for this phrase, and how many), S3's autocomplete (which markets suggest it), and general SERP patterns. None of it was observed. Section 5 replaces it with observations.

### 4.1 English, software intent (8)

| # | Query | Market | Predicted page types | Predicted features | Difficulty | Our page |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | daily site report app | EG, SA, AE, global | S (PlanRadar, Raken, Fieldwire, Archdesk), L, a few app-store listings | ADS, PAA, maybe AIO | 2 | `/field` |
| 2 | construction daily report software | AE, SA, global | S (Procore, Raken, Fieldwire), L (G2, Capterra, Fluix list) | ADS, PAA, AIO likely | 4 | `/field` |
| 3 | construction daily report app | AE, SA, global | S, L, app-store listings | ADS, PAA | 3 | `/field` |
| 4 | site diary app | AE, global | S (PlanRadar, Archdesk, Raken), L, UK and Australian vendors | ADS, PAA | 3 | `/field` (synonym H2) |
| 5 | daily progress report app construction | AE, SA, EG | S, B (Indian vendors such as Powerplay), T | PAA | 2 | `/field` |
| 6 | best construction daily report app | global, AE | L, B (Fluix, Capterra), V | PAA, AIO likely, VID | 3 | none now; later a fair list page is risky with no customers |
| 7 | site engineer daily report app | EG, SA | B, T, S, V | PAA, VID | 2 | `/field` (role section) |
| 8 | construction management software uae | AE | L, S (local resellers and ERPs), D | ADS, local pack possible | 3 | none (S3: wrong shelf); Gulf page later |

### 4.2 English, template and format intent (12)

| # | Query | Market | Predicted page types | Predicted features | Difficulty | Our page |
| --- | --- | --- | --- | --- | --- | --- |
| 9 | daily report format excel | EG, SA, AE | T (Smartsheet, ProjectManager, Excel template sites), V, F | IMG, VID, PAA | 3 (generic, not construction-only) | template page, as secondary |
| 10 | daily site report format | AE (1st suggestion), EG, SA | T, F (Scribd, PDF uploads), B (Indian blogs), V | IMG, PAA, VID | 2 | **template page, lead phrase** |
| 11 | daily site report format in excel | EG, SA, AE | T, V, F | IMG, VID | 2 | template page |
| 12 | daily site report template | all | T (Mitti, Raken, Fieldwire, Smartsheet), F | IMG, PAA | 3 | template page |
| 13 | construction daily report template excel | EG, SA, AE (1st suggestion) | T (Raken, Smartsheet, ProjectManager, Mitti), V | IMG, PAA, VID | 3 | template page |
| 14 | construction daily report template free download | EG, SA, AE | T | IMG | 3 | template page |
| 15 | construction daily report example | all | B (Raken, Fieldwire), T, F, IMG | IMG, PAA | 2 | how-to guide (filled example) |
| 16 | dpr format for construction site | EG, SA, AE | B and T from Indian sites, F (Scribd), V; DPR Construction collisions low here | IMG, VID, PAA | 2 | DPR template page |
| 17 | daily progress report format for construction site excel | EG, SA, AE | T, F, V | IMG, VID | 2 | DPR template page |
| 18 | daily manpower report format in excel | SA, AE, EG | T, F, V (Indian and Gulf uploads) | VID, IMG | 1 to 2 | manpower template page |
| 19 | site diary template | AE, global | T (PlanRadar, Smartsheet), UK sites | IMG, PAA | 3 | template page (synonym) |
| 20 | daily equipment log sheet | AE, SA | T (generic), F | IMG | 2 | equipment log template (P2) |

### 4.3 English, informational intent (8)

| # | Query | Market | Predicted page types | Predicted features | Difficulty | Our page |
| --- | --- | --- | --- | --- | --- | --- |
| 21 | what is a daily site report | all | B (vendor blogs), D | AIO very likely, PAA | 2 | **new: definition page** |
| 22 | how to write a daily site report | all | B (Fieldwire, Raken), V | AIO likely, PAA, VID | 2 to 3 | how-to guide |
| 23 | what should be in a construction daily report | all | B, T | AIO very likely, PAA | 3 | how-to guide |
| 24 | site diary vs daily report | AE, global | B (UK and Australian blogs, PlanRadar) | AIO likely, PAA | 2 | definition page (comparison section) |
| 25 | what is a dpr in construction | EG, SA, AE | B (Indian blogs), X (DPR Construction brand) | AIO, PAA, knowledge panel for the company | 2 | glossary + DPR template |
| 26 | site engineer daily report | EG, SA | B, T, V, F | VID, PAA | 2 | how-to guide (role section) |
| 27 | daily report whatsapp | EG, SA, AE | X (generic WhatsApp tips), B | PAA | 1 | WhatsApp vs app page |
| 28 | daily report for payment claim construction | EG, SA, AE | B (claims consultants), F | PAA | 1 | how-to guide section; later its own guide (U3) |

### 4.4 Arabic (16)

Query in Arabic, then a plain English gloss. Markets: Google `hl=ar` with `gl=eg`, `gl=sa`, `gl=ae`; Bing `mkt=ar-sa`, `ar-ae`, `ar-eg`.

| # | Query | Gloss | Predicted page types | Predicted features | Difficulty | Our page (when `/ar` exists) |
| --- | --- | --- | --- | --- | --- | --- |
| 29 | تقرير يومي موقع | site daily report | F (forums, Scribd), T (Excel and Word uploads), V | VID, IMG, PAA | 1 to 2 | Arabic template page |
| 30 | تقرير يومي مهندس موقع | site engineer daily report | V (YouTube how-tos), F, T | VID, IMG | 1 to 2 | Arabic template page |
| 31 | نموذج تقرير يومي | daily report form or template | T (generic, many fields, not only construction), F | IMG, VID | 2 (broad) | Arabic template page, secondary |
| 32 | نموذج تقرير يومي موقع انشاءات | daily report template, construction site | T, F, V | IMG, VID | 1 | Arabic template page |
| 33 | نموذج تقرير يومي excel | daily report template Excel | T, V | IMG, VID | 2 | Arabic template page |
| 34 | برنامج تقارير المواقع | site reports software | S (few; PlanRadar Arabic), F, L in Arabic | ADS maybe | 1 to 2 | Arabic `/field` |
| 35 | برنامج تقرير يومي للمواقع | daily report program for sites | S, V, F | VID | 1 | Arabic `/field` |
| 36 | تطبيق تقرير يومي | daily report app | S (generic apps, HR and sales), X | ADS | 2 | Arabic `/field` |
| 37 | التقرير اليومي للموقع | the site daily report | F, T, B | PAA | 1 | Arabic template page or guide |
| 38 | كيفية كتابة تقرير يومي لمهندس الموقع | how to write a site engineer's daily report | V, B, F | VID, AIO possible | 1 | Arabic guide |
| 39 | تقرير العمالة اليومي | daily manpower report | T, F | IMG | 1 | Arabic manpower template |
| 40 | يومية الموقع | site diary | F, D, mixed meanings | none special | 1 to 2 | Arabic glossary |
| 41 | سجل الموقع اليومي | daily site log | F, S (PlanRadar uses "سجلات الموقع") | none special | 1 | Arabic `/field` (synonym) |
| 42 | تقرير انجاز يومي | daily progress report | T, F, V (Gulf usage) | IMG, VID | 1 to 2 | Arabic DPR template |
| 43 | برنامج ادارة مشاريع المقاولات | contracting project management software | S (local ERPs in Egypt and KSA), L, ADS | ADS heavy | 3 | none (wrong shelf, as in English) |
| 44 | مستخلص مقاول | contractor's payment claim | B, T, V, F (Egyptian usage) | VID, IMG | 2 | Arabic guide later (U3 claims story) |

### 4.5 Brand (4, run weekly after verification)

| # | Query | Engine | What to record |
| --- | --- | --- | --- |
| B1 | klarable | Google EG, AE; Bing | Is klarable.com #1? Does Google offer "Did you mean klarna"? Site name shown? |
| B2 | klarable field | Google, Bing | `/field` ranks? Sitelinks? |
| B3 | klarable daily site report | Google, Bing | Any page ranks? |
| B4 | "klarable.com" | Google, Bing | Any third-party mentions indexed (LinkedIn, directories)? |

---

## 5. How to get the real top 10, fast and clean

### 5.1 By hand (about 3 hours for the 44 queries in one engine and market)

1. **Use a clean browser profile** (a new Chrome profile or a private window), signed out. Personal history skews results.
2. **Location.** Best: a phone or laptop in Cairo, plus a UAE and a Saudi VPN exit. Next best: Google's `gl` and `hl` parameters, for example `https://www.google.com/search?q=daily+site+report+format&gl=ae&hl=en&num=10`, and Bing's `cc` and `setlang`, for example `https://www.bing.com/search?q=daily+site+report+format&cc=AE&setlang=en`. Parameters change the market, not the city, so local packs and some features differ from a real phone.
3. **Arabic**: `hl=ar` and the Arabic query; on Bing, `setlang=ar`.
4. **Record per query** in a sheet with these columns: date, engine, market, language, query, positions 1 to 10 (URL, domain, page type T/S/B/L/V/F/D/X), ads on top (count), AI Overview (yes/no; cited domains in order), PAA questions (copy all visible, then click two to expand more), video pack (channels), image pack (yes/no), forum or Reddit block (yes/no), "Things to know" or other features.
5. **Mobile and desktop differ.** Do the 15 most important queries on a phone too. The site engineer searches on a phone.
6. **Bing matters twice**: ChatGPT search and Copilot draw on it (S2). Record Bing's Copilot answer box, if one shows, and which sites it cites.

### 5.2 With a SERP API (minutes, repeatable)

Pay-per-query SERP APIs (DataForSEO, SerpApi, Bright Data and others) accept a location (city level: Cairo, Riyadh, Dubai), a language and a device, and return the top 10 plus PAA, AI Overview text and its cited links as JSON. 44 queries x 2 languages where it applies x 3 markets x 2 engines is a few hundred calls. Check each vendor's current price and terms before buying; I did not verify prices this session. A monthly re-run of the same panel turns this file into a rank tracker.

### 5.3 If an agent runs it with a fresh search budget

Run in this order, so the first 50 searches answer the biggest questions:
1. Brand: B1, B2 (Google and Bing). Answers "are we indexed?"
2. The four P0 phrases, Google AE and EG: #10 daily site report format, #1 daily site report app, #22 how to write a daily site report, #21 what is a daily site report.
3. The Arabic core: #29, #30, #32, #34, #37. Answers "is Arabic really this open?"
4. The P1 template phrases: #16, #18, #13, #12.
5. The rest.

Note: the agent's search tool searches from the US. Its results for Egypt and Gulf queries are not localized. Treat its top 10 as "global English", and still do the Cairo and UAE checks by hand for the top 15.

### 5.4 How to score difficulty from what you see

For each query, after recording the top 10:

| Signal in the top 10 | Score |
| --- | --- |
| 5+ results are big vendors' dedicated pages or G2/Capterra lists with the exact phrase in the title | 4, very hard |
| 3 to 4 dedicated vendor or template-library pages; the rest blogs | 3, hard |
| Mostly blogs, Indian or local sites, Scribd, PDFs, forum threads, YouTube | 2, medium |
| Mostly off-topic, thin, old (2018 and before) or wrong-language pages; no page has the exact phrase in the title | 1, easy |
| AI Overview present | Clicks drop for everyone (S2: Ahrefs measured a 34.5% lower CTR for the top result). Still worth ranking, because the AIO cites from the top results. Note who it cites. |
| Video pack in the top 3 | A short screen-recorded video of the filled template or the app earns a second slot. |

A new domain with no links should start where the score is 1 or 2, then climb.

---

## 6. Volume signals: what each source can and cannot tell us (A)

| Source | What it gives | Limits (quoted) | Use for |
| --- | --- | --- | --- |
| **Google Keyword Planner** (free with an Ads account) | "Average monthly searches": "the average number of times people have searched for a keyword and its close variants" | Figures depend on "location and Search Network settings you selected"; counted "regardless of language" by default; averaged over 12 months; "rounded"; multi-location numbers "might not add up as you'd expect"; historical stats "only shown for exact matches". "Keywords with very low search volumes ... aren't discoverable or forecastable." Sources: https://support.google.com/google-ads/answer/3022575 and https://support.google.com/google-ads/answer/7337243 | The main volume source. Run Egypt, Saudi Arabia, UAE separately; English and Arabic separately. Accounts with no ad spend often see broad ranges (for example "100 to 1K") rather than a number; a small test campaign usually unlocks finer figures. That last point is widely reported but not stated on the pages I read, so treat it as C. |
| **Google Trends** | Relative interest, 0 to 100 | "only a sample of Google searches are used"; each point "is divided by the total searches of the geography and time range"; "Trends only shows data for popular terms"; low volume shows as 0; noise is most visible on "queries with low or no search interest". Source: https://support.google.com/trends/answer/4365533 | Comparing two or three phrases inside one country ("daily report" vs "site diary" vs "DPR" in UAE; "تقرير يومي" vs "daily report" in Egypt). Not for absolute volumes. Expect zeros for most of our long phrases. The earlier 429s were rate limits; space requests a minute apart if scripted, or just use the website by hand. |
| **Bing Webmaster Tools, Keyword Research** (free, needs a verified site) | Bing query impressions by country and language, with related keywords | I could not load Bing's help page for it this session (404), so I do not quote its limits. Bing's share in Egypt and the Gulf is small, so numbers will be tiny. | A second opinion on which phrasing wins, and the only free Bing data. Available as soon as Bing verification (2.3) is done. |
| **Google Search Console** | Real impressions, clicks and position per query, for our own pages | Only after we are indexed and showing | The real source from week 4 on. Replace every estimate here with it. |
| **Third-party tools** (Ahrefs, Semrush, Similarweb, Keywords Everywhere) | Modeled volume and difficulty scores | Their numbers are models built from clickstream and Keyword Planner, and are weakest for small countries, Arabic and niche B2B terms. Label them "third-party estimate" wherever they are quoted. | A quick first pass if Omar already pays for one. Not worth buying for this alone. |
| **Autocomplete** (S3) | Which phrasings are common enough to suggest | Not volume | Already done in S3. |

**One more volume signal we already hold (C):** competitor investment. S3 counted 62 PlanRadar URLs and 8 Fieldwire daily-report URLs. Vendors with ad budgets and rank trackers build pages where volume is. That ranks topics, not countries.

---

## 7. Target pages, ranked, with exact title and H1

Rules for every line below (S1 and Google title-link guidance): title under about 60 characters; title, H1, `og:title` and the first paragraph agree; the phrase appears once naturally, not stuffed. Copy needs Omar's approval in `copy/approved-copy.md`. The site is English only, so the Arabic block (7.3) is for when `/ar` ships.

### 7.1 Ranked list (English, now)

| Rank | URL | Primary phrase | Why this rank | Title (exact) | H1 (exact) |
| --- | --- | --- | --- | --- | --- |
| 1 | `/` | Klarable (brand) + daily site report app | Brand queries are the only ones a 5-day-old domain can win in weeks. The home page must also say the job in one glance (goal 2). | `Klarable: daily site report app for construction companies` | Keep Omar's brand line if he wants it, but then the first line under it must be: `Klarable Field is a daily site report app for construction companies.` If he is open to changing the H1: `Every site's daily report, in your inbox by evening.` |
| 2 | `/daily-site-report-template` | daily site report format / template | Highest volume family (S3), predicted medium difficulty for "format" (#10, #11), the doorway for the person who lives in Excel today | `Daily site report format and template (free Excel, PDF)` | `Daily site report format, free to download` |
| 3 | `/field` | daily site report app | The money page. Predicted medium for "daily site report app" (#1), hard for "construction daily report software" (#2) | `Daily site report app for construction \| Klarable Field` | Keep: `The daily site report, sent before anyone leaves site.` Add H2: `A daily site report app built for contractors in Egypt and the Gulf` |
| 4 | `/guides/how-to-write-a-daily-site-report` | how to write a daily site report | Informational, AIO-likely (#22, #23), Omar's byline wins on expertise | `How to write a daily site report (with a filled example)` | `How to write a daily site report` |
| 5 | `/guides/what-is-a-daily-site-report` (**new, P1**) | what is a daily site report; site diary vs daily report; daily log; DPR | The page an AI Overview or assistant quotes for the definition (#21, #24, #25). S3 put this in the glossary; a short page of its own gives one clean, quotable answer and one URL to cite. | `What is a daily site report? Also called a site diary or DPR` | `What is a daily site report?` |
| 6 | `/templates/daily-progress-report-dpr` | dpr format for construction site | Gulf and India phrasing, predicted medium (#16, #17), collisions keep big vendors away | `DPR format for construction sites (free Excel template)` | `Daily progress report (DPR) format for construction sites` |
| 7 | `/templates/daily-manpower-report` | daily manpower report format in excel | Predicted easy to medium (#18), first suggestion in Saudi (S3) | `Daily manpower report format (free Excel template)` | `Daily manpower report format` |
| 8 | `/compare/whatsapp-vs-daily-report-app` | daily report whatsapp | Predicted easy (#27); names the real status quo (K6, U1) | `WhatsApp daily reports vs a daily report app` | `Daily reports on WhatsApp, or in an app?` |
| 9 | `/compare/excel-vs-daily-report-app` | daily site report excel | Medium; Fieldwire has one piece; ours is fairer and local | `Excel daily site reports vs an app: when to switch` | `Excel or an app for daily site reports?` |
| 10 | `/glossary` | site terms definitions | Supports 4 to 7 with internal links; low volume each | `Construction site terms, explained \| Klarable` | `Construction site terms, explained` |

Rank 2 above rank 3 is deliberate: in the first six months the template page is more likely to earn impressions and links than the product page, and it links to `/field` with descriptive anchor text.

### 7.2 Meta descriptions for the top five (draft)

- `/`: "Site engineers send the day's report from their phone. The owner gets a clean PDF every evening and every site on one screen. For contractors in Egypt and the Gulf."
- `/daily-site-report-template`: "A free daily site report format in Excel, PDF and Word, with a filled sample. Manpower by trade, equipment, work done, photos, issues, tomorrow's plan, signatures."
- `/field`: "Site engineers fill the day on their phone: manpower, equipment, work done, photos, issues, tomorrow's plan, signature. The owner gets a PDF the same evening."
- `/guides/how-to-write-a-daily-site-report`: "Step by step, from a site engineer's view: what to record, how to write delays and instructions, and what the consultant expects. With a filled example."
- `/guides/what-is-a-daily-site-report`: "A daily site report is the day's record of a construction site. What goes in one, who signs it, and how it differs from a site diary, a daily log and a DPR."

The first sentence of the definition page should be a clean, quotable definition, written by Omar, for example: "A daily site report is the record of one day on a construction site: who worked, which equipment ran, what was done, what went wrong, and what happens tomorrow, signed by the site engineer." That sentence is what assistants lift (S2).

### 7.3 Arabic, for when `/ar` ships (draft, needs a native Egyptian and Gulf read)

| Rank | URL | Primary phrase | Title | H1 |
| --- | --- | --- | --- | --- |
| 1 | `/ar/namozag-taqrir-yawmi` (or an Arabic slug; decide in S1 section 8) | تقرير يومي موقع / نموذج تقرير يومي | `نموذج تقرير يومي لموقع الإنشاءات (Excel وPDF مجانًا)` | `نموذج التقرير اليومي للموقع` |
| 2 | `/ar/field` | برنامج تقارير المواقع / تطبيق تقرير يومي | `Klarable Field: برنامج التقرير اليومي للمواقع` | `التقرير اليومي للموقع، يصل قبل أن يغادر أحد الموقع` |
| 3 | `/ar/guides/...` | كيفية كتابة تقرير يومي لمهندس الموقع | `كيف تكتب التقرير اليومي لمهندس الموقع (مع مثال)` | `كيف تكتب التقرير اليومي للموقع` |

Arabic first because section 3 suggests the exact phrases are unclaimed by vendors. Confirm with 5.3 step 3 before investing.

---

## 8. What changes in S3

| S3 section | S3 says | Change |
| --- | --- | --- |
| 1, point 9; 2.2 | No volumes, no live SERPs | Still true after this run. The search budget was spent before G1 began. Section 4 here is the query panel to observe, and 5 is the protocol. Do not treat S3 or G1 difficulty scores as measured. |
| 1, point 8 (P0 list) | Fix titles; template page; how-to guide | **Add a P0 before all of it: get indexed.** The domain is 5 days old with no Search Console, no Bing, no sitemap and no robots (G1 2.1). Ship S1 PR 1 and verification first. |
| 7.1 home title | `Klarable: daily site reports for construction companies` | `Klarable: daily site report app for construction companies`. "App" is the word in the software searches (S3 3.1 I) and tells a visitor in one word that this is a product, not a service. Keep under 60 characters. |
| 7.3 template page | Title `Free daily site report template and format (Excel, PDF)`; H1 `Daily site report template` | Lead with **format**: title `Daily site report format and template (free Excel, PDF)`, H1 `Daily site report format, free to download`. S3's own data shows "format" is the UAE's first suggestion and the Egypt and Gulf word; "template" is the US word. Both stay in the title. |
| 7.5 glossary | "What is a site diary / daily log / DPR" answers live in the glossary hub | Pull the main definition into its own P1 page, `/guides/what-is-a-daily-site-report`, with the site diary, daily log and DPR comparisons. The glossary keeps short entries that link to it. Reason: one quotable answer on one URL is what AI Overviews and assistants cite (S2), and "what is" queries are the most AIO-prone (S2: Pew, AI summaries on 60% of question searches). |
| 2.2, 10.5 Arabic | Out of scope until an Arabic site exists | Keep the site English. But **measure Arabic now** (queries 29 to 44) and plan the Arabic template page as the first `/ar` page. New evidence: PlanRadar's Arabic Saudi page does not use "تقرير يومي" anywhere (G1 3). |
| 10.1 volumes | Keyword Planner and Bing, English | Run Keyword Planner per country **and per language** (it counts "regardless of language" by default, A). Skip Google Trends for absolute numbers; it zeroes low-volume terms (A). Use it only to compare two or three phrasings within one country. |
| 10.2 manual SERP check | Top 15 phrases by hand | Use G1's 44-query panel and record sheet (5.1), including AI Overview citations and Bing's Copilot box. Re-run monthly. |
| 8 head tags table | as listed | Replace the rows for `/` and `/daily-site-report-template` with G1 7.1, add the new definition page, add H1s to every row (S3 had titles only). |

Everything else in S3 stands: one template page for all formats (doorway policy), no country pages, no "construction management software" page, competitor-alternatives pages at P2.

---

## 9. Open questions for Omar

1. Who owns the Google account for Search Console and Ads? Keyword Planner needs an Ads account; Search Console needs DNS access in Cloudflare.
2. Can someone in Cairo (Omar) and someone with a UAE or Saudi line do the 15-query phone check once? Half an hour each.
3. Is a SERP API subscription for a monthly panel acceptable, or by hand only?
4. Will the home H1 stay "Before anyone asks."? If yes, the line under it carries the job (7.1).
5. Which Arabic words does Mohammed hear on calls: "تقرير يومي", "تقرير الموقع", "يومية", "DPR"? That decides the Arabic titles more than any tool.

---

## 10. Sources

Primary search-engine sources read in full this session (A):
- Google, `site:` search operator: https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site
- Google, Ask Google to recrawl your URLs: https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
- Google, Site names in Google Search: https://developers.google.com/search/docs/appearance/site-names
- Google Ads Help, Keyword Planner search volume statistics: https://support.google.com/google-ads/answer/3022575
- Google Ads Help, Keyword Planner data limits: https://support.google.com/google-ads/answer/7337243
- Google Trends Help, how Trends data is adjusted: https://support.google.com/trends/answer/4365533

Data collected this session (B):
- klarable.com live HTML of `/` and `/field`, and status of `/robots.txt`, `/sitemap.xml`, `/llms.txt` (curl, 4 Dec 2026, 10:37 GMT)
- DNS TXT and NS for klarable.com (Cloudflare DNS over HTTPS)
- Verisign RDAP for klarable.com: https://rdap.verisign.com/com/v1/domain/klarable.com
- PlanRadar Saudi Arabic site diary page: https://www.planradar.com/sa/product/site-diary/

Tried and not available:
- WebSearch: shared per-turn budget of 200 already used by other agents; no query ran.
- Direct Google and Bing result pages: bot response or redirect stub; further attempts refused by the session's permission system.
- Bing Webmaster help pages on Keyword Research: 404 at the URLs tried.

Earlier Klarable research relied on: `s1-technical.md`, `s2-geo-llm.md`, `s3-keywords-content.md`, and through them K1, K4, K6, U1, U2, U3.
