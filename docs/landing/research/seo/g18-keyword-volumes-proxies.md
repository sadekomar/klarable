# G18. Keyword volumes and proxies for klarable.com

Track: S3, G1 and G9 ranked demand only from autocomplete. Find real or proxy search volumes for the core terms, in English and Arabic, for Egypt, Saudi Arabia, the UAE and the US. Re-rank the page plan. Say which Arabic word to use. Give Omar exact steps to pull Keyword Planner and Bing numbers.

Date: 4 Dec 2026. For Omar and the session that builds the pages.

---

## 0. What this run could and could not get

- **WebSearch: zero searches.** The shared budget for this turn (200 searches across all agents) was already spent when this track started. My first query came back "budget used up". So I could not look for blog posts or snippets that quote volumes. Nothing in this file comes from a search snippet.
- **Free keyword tools: no numbers.** I fetched Ahrefs' Keyword Generator, Ubersuggest, Semrush's Keyword Magic Tool, KeywordTool.io, WordStream's tool and SE Ranking's volume checker. None shows a volume in the page text without sign-in or JavaScript. WordStream returned 403, SE Ranking 404. The only numbers on KeywordTool.io are an illustrative "cold brew coffee" example. (Strong, for "not available")
- **Google Trends: it worked, slowly.** The explore API answered, then rate-limited (HTTP 429) after a few calls. I spaced requests 40 seconds apart with backoff of 2 to 8 minutes and got the comparisons in section 2. Each data point took several minutes. (Strong, for what Trends shows)
- **Keyword Planner and Bing Webmaster Tools** need Omar's own accounts. Section 6 is the step list.

So: **no absolute monthly volumes exist in this file.** There are relative numbers from Trends, plus one rough conversion to absolute scale (section 3), clearly labelled. Do not quote any number here as "searches per month".

### Evidence ratings

- **A**: primary source (Google or Microsoft documentation).
- **B**: direct observation this session (Trends numbers as returned).
- **C**: inference from B.
- **D**: rough estimate built from B plus outside data. Direction only.

---

## 1. The short version

1. **Every core term is tiny in Egypt.** On Google Trends' five-year weekly series for Egypt, plain "daily report" is at zero in 232 of 262 weeks. "daily site report", "construction daily report", "site diary", "تقرير يومي", "نموذج تقرير يومي" and "تقرير يومي مهندس موقع" are at zero in 257 to 262 of 262 weeks. Google says a 0 means "low volume". Egypt does not even appear in the country list for "daily site report" or "construction daily report", while the UAE, Qatar and Saudi Arabia do. (B; A for what 0 means)
2. **That changes the job of SEO, not the plan.** Egyptian buyers will not find Klarable through search volume in year one. They will find it through Mohammed Shoukry, WhatsApp and referrals. The site's search work in year one is: win the brand search, be the page an AI assistant quotes for "what is a daily site report", and catch the Gulf and global template traffic. (C)
3. **Worldwide, "daily site report" and "site diary" are the biggest construction phrases, about equal.** Five-year averages on one chart: daily site report 10, site diary 9, construction daily report 5, daily progress report 3, dpr format 2. "Site diary" is the steadiest (never zero). "Construction daily report" is the US phrase and is about half of "daily site report" worldwide. The generic "daily report format" and "daily report template" are equal to each other (7.2 vs 7.1) and steady every week. (B)
4. **"Daily report" by country, as a share of each country's searches:** US 29, UAE 16, Saudi 5, Egypt 2 (five-year average, one chart). Corrected roughly for the number of internet users, the three Middle East markets are about equal in raw searches, and the US is about 50 times any one of them. (B for the shares; D for the conversion)
5. **Arabic: "نموذج" is the word, in Egypt and Saudi Arabia.** Every Arabic related query Trends returned starts with it: "نموذج تقرير يومي عن سير العمل" (top in both countries, rising +170% in Egypt, +110% in Saudi Arabia) and "نموذج تقرير عمل يومي". Daftra, the one vendor with an Arabic page for this, also uses "نموذج" and no "صيغة" or "قالب". One trap: in Saudi Arabia "تقرير يومي عن سير العمل" is also a school exercise, so pair it with a site word. (B, small sample)
6. **Page plan moves.** Keep the template page at rank 2 and `/field` at 3. Move the definition page (`/guides/what-is-a-daily-site-report`) up to rank 2b, built at the same time as the template, and give "site diary" a full H2 there. Move the DPR template down. Keep the Gulf page at P2 but write it in English first. Push every Arabic page behind Keyword Planner numbers. Section 5 has the table.

---

## 2. What Google Trends returned (B)

All series are five years of weekly data (4 Dec 2021 to 4 Dec 2026, 262 weeks), web search, all categories, pulled 4 Dec 2026 through the explore and widget endpoints. "Average" is the five-year mean on that chart's 0 to 100 scale. "Zero weeks" counts weeks below Trends' display threshold. Only numbers on the same chart are comparable.

Google's own rules for reading these (A, https://support.google.com/trends/answer/4365533):
- "Each data point is divided by the total searches of the geography and time range it represents."
- "The resulting numbers are then scaled on a range of 0 to 100."
- "Trends only shows data for popular terms, so search terms with low volume appear as '0.'"
- Noise is most noticeable "on queries with low or no search interest".

### 2.1 Chart 1: English phrases, worldwide

| Term | 5-year average | Last 52 weeks average | Zero weeks of 262 |
| --- | --- | --- | --- |
| daily site report | 9.8 | 25.5 | 77 |
| site diary | 9.0 | 22.7 | 0 |
| construction daily report | 5.5 | 15.4 | 16 |
| daily progress report | 3.4 | 6.9 | 8 |
| dpr format | 1.5 | 3.4 | 110 |

Reading it (C):
- "Daily site report" and "site diary" are the two biggest phrases in the world for this job. "Site diary" is steady every week (UK, Australia, Malaysia, Gulf usage). "Daily site report" is spikier: 77 zero weeks means its volume sits near the threshold, then spikes.
- "Construction daily report" is half of "daily site report" worldwide. It is the US phrase, and the US is one country.
- All five rose a lot in the last 52 weeks (2 to 3 times the five-year mean). Some of that is real growth; some may be changes in Google's sampling. Treat the ratios between terms as the finding, not the growth.
- "dpr format" alone is small and noisy, as G1 and S3 predicted (the DPR Construction brand collides).

### 2.2 Chart 2: "daily report" in four countries

| Country | 5-year average | Last 52 weeks | Zero weeks of 262 |
| --- | --- | --- | --- |
| United States | 29.5 | 52.6 | 0 |
| UAE | 15.8 | 34.2 | 134 |
| Saudi Arabia | 5.0 | 15.4 | 196 |
| Egypt | 2.0 | 6.5 | 232 |

These are shares of each country's total searches, not raw counts. Section 3 converts them roughly.

### 2.3 Chart 3: five phrases in Egypt (English and Arabic)

| Term (Egypt) | 5-year average | Last 52 weeks | Zero weeks of 262 |
| --- | --- | --- | --- |
| daily report | 5.6 | 18.3 | 232 |
| تقرير يومي | 0.4 | 0.1 | 257 |
| site diary | 0.3 | 0.0 | 260 |
| construction daily report | 0.1 | 0.6 | 261 |
| daily site report | 0.0 | 0.0 | 262 |

Reading it (C): in Egypt, plain English "daily report" beats the Arabic "تقرير يومي" on Google, and every construction-specific phrase is below the threshold. The English "daily report" includes non-construction uses (school, hospital, sales), so it is a ceiling, not a construction number.

### 2.4 Chart 4: three Arabic phrases in Egypt

| Term (Egypt) | 5-year average | Zero weeks of 262 | Related queries Trends showed |
| --- | --- | --- | --- |
| تقرير يومي | 0.9 | 257 | (none returned) |
| نموذج تقرير يومي | 0.0 | 262 | Top and rising: "نموذج تقرير يومي عن سير العمل" (rising +170%) |
| تقرير يومي مهندس موقع | 0.0 | 262 | none (too little data) |

Reading it (C): even inside Egypt and inside Arabic, these phrases are near zero on the weekly chart. But Trends still had enough over five years to list a related query for "نموذج تقرير يومي". That related query, "daily work-progress report template", tells us how Egyptians phrase it: نموذج + تقرير يومي + عن سير العمل.

### 2.5 Charts 5 and 6: which countries search the English phrases

For each phrase alone, worldwide, Trends ranks countries by share of searches. Countries below the threshold are left out.

| Phrase | Countries listed, highest share first (value) | Egypt? |
| --- | --- | --- |
| daily site report | Ethiopia 100, Ghana 50, UAE 50, South Korea 50, Singapore 50, Qatar 50, Kenya 33, Nepal 33, Sri Lanka 16, US 16, Malaysia 16, Philippines 16, Saudi Arabia 16, Nigeria 16, Israel 16, Netherlands 16, Canada 16, Australia 16, Hong Kong 16, South Africa 16 | Not listed |
| construction daily report | Somalia 100, Ethiopia 87, St. Helena 62, South Korea 25, Uganda 25, Ghana 25, Myanmar 25, UAE 25, Qatar 25, Kenya 25, Singapore 25, Tanzania 25, Nepal 25, Philippines 25, Sri Lanka 25, Cambodia 12, US 12, Saudi Arabia 12, Malaysia 12, Nigeria 12, Canada 12 | Not listed |

Reading it (C):
- The UAE and Qatar sit in the top group for both phrases, Saudi Arabia in the lower group. Egypt is below the threshold for both.
- Small countries at the top (Ethiopia, Somalia, St. Helena) are an artefact: a few searches in a country with few total searches make a high share. Ignore the order at the top, read the presence.
- East Africa and South Asia (Ethiopia, Kenya, Ghana, Nepal, Sri Lanka) search these English phrases a lot. That is template traffic Klarable can catch with the English template page but will not convert. Do not build for it; do not be surprised by it in Search Console.

### 2.6 Chart 7: three Arabic phrases in Saudi Arabia

| Term (Saudi Arabia) | 5-year average | Last 52 weeks | Zero weeks of 262 |
| --- | --- | --- | --- |
| تقرير يومي | 2.0 | 0.5 | 254 |
| تقرير يومي مهندس موقع | 1.0 | 1.9 | 259 |
| نموذج تقرير يومي | 0.2 | 0.0 | 261 |

Related queries Trends returned for Saudi Arabia (top, with relative value):
- For "تقرير يومي": "نموذج تقرير يومي عن سير العمل" (100), "نموذج تقرير عمل يومي" (90), and a school exercise: "ندى موظفة مستجدة في مجال العمل، وترغب في كتابة تقرير يومي عن سير العمل. حدد للموظفة ندى مكونات التقرير الأساسية" (64; rising, "Breakout"). Rising: "نموذج تقرير يومي عن سير العمل" +110%.
- For "نموذج تقرير يومي": "نموذج تقرير يومي عن سير العمل" (100), "نموذج تقرير عمل يومي" (90).
- For "تقرير يومي مهندس موقع": none.

Reading it (C):
- Saudi Arabia shows the same shape as Egypt: all three phrases are below the threshold almost every week.
- **"نموذج" leads again.** Both related queries start with نموذج. Two markets, same word.
- **Collision found: "تقرير يومي عن سير العمل" is a school homework phrase in Saudi Arabia.** The "Nada, a new employee" line is a textbook exercise that students paste into Google. It is the fastest-rising query in the set. So "عن سير العمل" alone attracts students, not contractors. Pair it with a site word ("في الموقع", "مقاولات", "موقع البناء").
- "تقرير يومي مهندس موقع" is slightly alive in Saudi Arabia in the last year (3 non-zero weeks), unlike Egypt. Still tiny.

### 2.7 Chart 8: format vs template, and Arabic vs English, worldwide

| Term (worldwide) | 5-year average | Last 52 weeks | Zero weeks of 262 |
| --- | --- | --- | --- |
| daily site report | 9.8 | 25.5 | 77 |
| daily report format | 7.2 | 11.1 | 0 |
| daily report template | 7.1 | 12.6 | 0 |
| تقرير يومي | 0.5 | 0.4 | 168 |
| نموذج تقرير يومي | 0.0 | 0.1 | 256 |

Reading it (C):
- **"Format" and "template" are equal worldwide** (7.2 vs 7.1; template slightly ahead in the last year). Both are steady every week. So the title needs both words, as G9 says. "Format" first stays right for our markets because of S3's autocomplete evidence (the UAE puts "daily site report format" above "daily site report"), not because format is bigger worldwide.
- **"Daily site report" has a spiky series.** Its average (9.8) is lifted by spikes: it is at zero in 77 weeks while "daily report format" and "daily report template" never are. In a typical week the generic "daily report format/template" phrases are bigger. That is expected (they are broader and include non-construction uses). It also means the 9.8 vs 9.0 lead of "daily site report" over "site diary" in chart 1 is not solid: call them equal, with "site diary" the steadier one.
- **Arabic is small next to English, worldwide.** "تقرير يومي" averages 0.5 on the same chart where English format and template phrases average 7. Part of that is Trends' sampling for a smaller language. But it agrees with chart 3: even in Egypt, English "daily report" beats "تقرير يومي".

### 2.8 Charts not finished

Trends allowed about one request every five to ten minutes after the first few. These planned charts did not run before I stopped: which countries search "تقرير يومي"; software phrases worldwide ("construction daily report app", "construction daily report software", "daily report app", "site diary app"); "construction management software" vs Procore, Fieldwire and PlanRadar; related queries for English "daily report" in Egypt; "تقرير يومي" across Egypt, Saudi Arabia and the UAE. The raw results are in `data/g18-trends-raw.jsonl` and the script in `data/g18-trends.py` (space requests several minutes apart); section 6.5 says how to run them by hand. Chart 1 in four countries and charts for the UAE and US in Arabic (from the first, failed batch) are also missing.

---

## 3. A rough step from shares to raw scale (D)

Trends divides by each country's total searches. To compare raw searches across countries, multiply the share by something proportional to total Google searches. I use internet users from the World Bank (2024 internet use rate times 2025 population): Egypt 88.4M (74.6% of 118.4M), Saudi Arabia 37.0M (100% of 37.0M), UAE 11.5M (100% of 11.5M), US 323.6M (94.7% of 341.8M). Source: World Bank API, indicators IT.NET.USER.ZS and SP.POP.TOTL (https://api.worldbank.org/v2/country/EGY;SAU;ARE;USA/indicator/IT.NET.USER.ZS).

| Country | "daily report" share (5-yr) | Internet users | Share x users (index) | Relative to Egypt |
| --- | --- | --- | --- | --- |
| Egypt | 2.0 | 88.4M | 175 | 1.0 |
| Saudi Arabia | 5.0 | 37.0M | 186 | 1.1 |
| UAE | 15.8 | 11.5M | 182 | 1.0 |
| US | 29.5 | 323.6M | 9,540 | 55 |

What it says, with heavy caveats: raw "daily report" searches in English are about the same size in Egypt, Saudi Arabia and the UAE, and the US is roughly 50 times any one of them. The method assumes every internet user searches Google the same amount, which is false (desktop use, Google's share and search habits differ). Use it only to say "the three home markets are the same order of size, and all are small next to the US". (D)

What it does not give: a monthly count. No public source tied any of these terms to an absolute number this session. Keyword Planner will (section 6).

---

## 4. The table the brief asked for

"Volume" here is what was observed. Where it says "below Trends threshold", Google itself calls that "low volume". No row has a monthly search count, because none could be sourced.

| Term | Market | Volume or range | Source | Date | Strength |
| --- | --- | --- | --- | --- | --- |
| daily site report | Worldwide | Trends 9.8 (5-yr avg), largest of 5 English phrases | Google Trends explore, chart 1 | 4 Dec 2026 | B |
| site diary | Worldwide | Trends 9.0, steady, never zero | Trends chart 1 | 4 Dec 2026 | B |
| construction daily report | Worldwide | Trends 5.5, about half of "daily site report" | Trends chart 1 | 4 Dec 2026 | B |
| daily progress report | Worldwide | Trends 3.4 (includes school and hospital forms) | Trends chart 1 | 4 Dec 2026 | B |
| dpr format | Worldwide | Trends 1.5, noisy (110 zero weeks) | Trends chart 1 | 4 Dec 2026 | B |
| daily site report | UAE, Qatar | In the top share group (50 of 100) | Trends country map, chart 5 | 4 Dec 2026 | B |
| daily site report | Saudi Arabia, US | Lower share group (16 of 100) | Trends chart 5 | 4 Dec 2026 | B |
| daily site report | Egypt | Below Trends threshold (not listed; 262 of 262 zero weeks in chart 3) | Trends charts 3 and 5 | 4 Dec 2026 | B |
| construction daily report | UAE, Qatar | Share 25 of 100 | Trends chart 6 | 4 Dec 2026 | B |
| construction daily report | Saudi Arabia, US | Share 12 of 100 | Trends chart 6 | 4 Dec 2026 | B |
| construction daily report | Egypt | Below threshold (261 of 262 zero weeks) | Trends charts 3 and 6 | 4 Dec 2026 | B |
| daily report | US / UAE / Saudi / Egypt | Share 29.5 / 15.8 / 5.0 / 2.0 | Trends chart 2 | 4 Dec 2026 | B |
| daily report | Egypt vs Saudi vs UAE, raw | About equal raw size; US about 55 times each | Trends chart 2 x World Bank internet users | 4 Dec 2026 | D |
| site diary | Egypt | Below threshold (260 of 262 zero weeks) | Trends chart 3 | 4 Dec 2026 | B |
| تقرير يومي | Egypt | Below threshold most weeks (257 of 262 zero); smaller than English "daily report" in Egypt | Trends charts 3 and 4 | 4 Dec 2026 | B |
| نموذج تقرير يومي | Egypt | Below weekly threshold; enough over 5 years for one related query | Trends chart 4 | 4 Dec 2026 | B |
| نموذج تقرير يومي عن سير العمل | Egypt | Top related query of "نموذج تقرير يومي", rising +170% | Trends chart 4, related queries | 4 Dec 2026 | B |
| تقرير يومي مهندس موقع | Egypt | Below threshold every week; no related queries | Trends chart 4 | 4 Dec 2026 | B |
| تقرير يومي | Saudi Arabia | Below threshold most weeks (254 of 262 zero) | Trends chart 7 | 4 Dec 2026 | B |
| نموذج تقرير يومي | Saudi Arabia | Below threshold (261 of 262 zero); related: "نموذج تقرير يومي عن سير العمل", "نموذج تقرير عمل يومي" | Trends chart 7 | 4 Dec 2026 | B |
| تقرير يومي مهندس موقع | Saudi Arabia | Below threshold (259 of 262 zero), slightly up in last 52 weeks | Trends chart 7 | 4 Dec 2026 | B |
| تقرير يومي عن سير العمل | Saudi Arabia | Rising, but driven by a school exercise ("ندى موظفة مستجدة...") | Trends chart 7, related queries | 4 Dec 2026 | B |
| daily report format | Worldwide | Trends 7.2, steady, equal to "template" | Trends chart 8 | 4 Dec 2026 | B |
| daily report template | Worldwide | Trends 7.1, steady; slightly ahead of "format" in last 52 weeks (12.6 vs 11.1) | Trends chart 8 | 4 Dec 2026 | B |
| تقرير يومي | Worldwide | Trends 0.5 on the chart where English format/template are 7 | Trends chart 8 | 4 Dec 2026 | B |
| نموذج تقرير يومي | Worldwide | Trends 0.0 (256 of 262 zero weeks) | Trends chart 8 | 4 Dec 2026 | B |
| construction daily report app / software | All four | Not measurable in Trends at weekly level for our markets; S3 autocomplete confirms the phrases exist | S3 autocomplete; Keyword Planner needed | 4 Dec 2026 | C |
| construction daily report template / format / excel / pdf | All four | No volume; autocomplete puts "template excel" first in EG, SA, AE (S3) | S3 autocomplete | 4 Dec 2026 | C |
| برنامج تقارير يومية مقاولات | Egypt, Saudi | Not run (budget spent on higher-value charts); expect below threshold, like the shorter phrases above | none | 4 Dec 2026 | C |
| construction management software egypt | Egypt | No autocomplete suggestions (S3); not run in Trends | S3 | 4 Dec 2026 | C |

---

## 5. What moves in the S3, G1 and G9 page plan

G9 section 7 is the current list. Here is what the Trends data changes. Copy still needs Omar's approval in `copy/approved-copy.md`.

| G9 rank | Page | Move | Why |
| --- | --- | --- | --- |
| 1 | `/` (brand + daily site report app) | **Stay 1** | Brand is still the only search a new domain wins fast. In Egypt, the brand search after a sales call or a WhatsApp forward is the main search that will ever happen. Put "daily site report" in the title as planned. |
| 2 | `/daily-site-report-template` | **Stay 2. Keep "format" and "template" both in the title; add "site diary" once** | "Daily site report" is one of the two largest construction phrases worldwide, and the UAE and Qatar are in its top share group. "Format" and "template" are equal worldwide (chart 8), so both stay. Mention "site diary" in one H2 or the FAQ, because it is as big as "daily site report" worldwide. |
| 5 | `/guides/what-is-a-daily-site-report` | **Up to 2b: build with the template page (P0, not P1)** | With volume this low in Egypt, the second-best path to a buyer is an AI assistant answering "what is a daily site report / site diary / DPR" and citing us. It is one short page. Retitle: `What is a daily site report? Site diary and DPR explained` (57 characters), since "site diary" now has measured weight. |
| 3 | `/field` | **Stay 3** | The money page. Software-intent phrases were too small to chart, as expected; that does not lower the page, it lowers how much traffic to expect from it. |
| 4 | `/guides/how-to-write-a-daily-site-report` | **Stay 4** | Informational, AI-quotable, Omar's byline. Same reasoning as 2b. |
| 6 | `/templates/daily-progress-report-dpr` | **Down to 8** | "dpr format" is the smallest and noisiest phrase measured (110 zero weeks worldwide). "daily progress report" is only a third of "daily site report" and is polluted by school forms. Cover DPR inside the template page and the definition page first; split it out only when Search Console shows DPR queries. |
| 7 | `/templates/daily-manpower-report` | **Up to 6** | Not measured here, but S3 found it is the first suggestion in Saudi ("manpower report format excel"), and it is a different document. With DPR down, it takes the slot. Confirm in Keyword Planner. |
| 8, 9 | WhatsApp vs app, Excel vs app | **Stay** | Not measurable in Trends. They sell to people who already know the job; their value is conversion and AI answers, not volume. |
| 10 | `/glossary` | **Stay** | |
| (P2) | Gulf page | **Stay P2, English first** | The UAE and Qatar show far more share for every English phrase than Egypt or Saudi Arabia. When the Gulf page comes, it should be English, aimed at the UAE and Qatar first. |
| (later) | `/ar` template page | **Hold until Keyword Planner** | Arabic phrases are below threshold even inside Egypt, and English "daily report" beats "تقرير يومي" in Egypt. An Arabic page is still right for trust and for the consultant who prefers Arabic, but not for search volume yet. When it ships, its phrase is `نموذج تقرير يومي` (section 5.1). |
| (none) | Country pages ("construction management software egypt") | **Still do not build** | No autocomplete (S3), not chartable. Confirms 7.10 in S3. |

### 5.1 Which Arabic word: نموذج, صيغة, قالب, or "format"

- **Use نموذج.** It starts every Arabic related query Trends returned in both Egypt and Saudi Arabia ("نموذج تقرير يومي عن سير العمل", "نموذج تقرير عمل يومي"), and it is the word in Daftra's page title and H1 ("نموذج تقرير يومي لمهندس الموقع"; the page uses no صيغة or قالب). (B for these sightings; the sample is small)
- **Add "عن سير العمل" only with a site word.** It is how the related queries phrase it, in both countries. But in Saudi Arabia the same words are a school exercise ("ندى موظفة مستجدة... تقرير يومي عن سير العمل"), so alone they pull students. Use `نموذج تقرير يومي عن سير العمل في الموقع` or `...لمشروع مقاولات`.
- **Keep "Excel" and "PDF" in Latin letters** in the Arabic title, as Daftra does ("Word - Docs - PDF") and as G1's draft does.
- **Draft Arabic title (for when `/ar` ships, needs a native read):** `نموذج تقرير يومي عن سير العمل بالموقع (Excel وPDF مجانًا)`. H1: `نموذج التقرير اليومي لموقع المقاولات`. The site words keep the students out. This updates G1 7.3.
- **In English, "format" first, "template" second, both in the title**, as G9 already says. Worldwide the two are equal on Trends (chart 8), so neither can be dropped; "format" leads because S3's autocomplete shows it is the local word in the UAE, Egypt and Saudi Arabia.
- **Avoid "مهندس موقع" as the main phrase.** "تقرير يومي مهندس موقع" had zero data every week. Use it in a subheading, not the title.

---

## 6. Exact steps for Omar: real numbers once the site is verified

Do these in one sitting, about 90 minutes. Put every number in one sheet with columns: term, market, language, source, range or number, date pulled.

### 6.1 Google Keyword Planner (free; about 45 minutes)

What Google says it shows (A, https://support.google.com/google-ads/answer/3022575): "Avg. monthly searches" is "the average number of times people have searched for a keyword and its close variants based on the month range as well as the location and Search Network settings you selected". By default it is "averaged over a 12-month period" and counted "regardless of language". "Your search volume statistics are rounded." Basic features need you to "complete your account setup by entering your billing information" (https://support.google.com/google-ads/answer/7337243). Keywords with very low volume "may not be discoverable or forecastable".

Steps:
1. Go to ads.google.com and sign in with the Google account that will own Klarable's ads (use contact@klarable.com or a founders' account, not a personal one).
2. If it pushes you into "create your first campaign", look for **"Switch to Expert Mode"** at the bottom, then **"Create an account without a campaign"**. Set country Egypt, time zone Cairo, currency EGP or USD. Add billing details when asked (Google's page says billing is required for basic Keyword Planner features). You do not have to run an ad.
3. Open **Tools** (wrench icon) > **Planning** > **Keyword Planner** > **"Get search volume and forecasts"**.
4. Paste the list in 6.3 (English) in one go. Click **Get started**.
5. At the top of the results, set:
   - **Locations**: remove the default, add **Egypt** only.
   - **Language**: **All languages** for the first pass (Google counts searches "regardless of language" anyway), then repeat with **Arabic** for the Arabic list.
   - **Search networks**: **Google** (not "Google and search partners").
   - **Date range**: the last 12 full months.
6. Click the **"Historical metrics"** tab. Download (top right) > **.csv**. Name it `kp-egypt-en-2026-12.csv`.
7. Change **Locations** to **Saudi Arabia**, download again. Then **United Arab Emirates**, then **United States**. Same names with the country.
8. Paste the Arabic list (6.3). Repeat steps 5 to 7 with Egypt, Saudi Arabia and UAE.
9. Optional, for ideas: **"Discover new keywords"**, enter `daily site report`, `construction daily report`, `تقرير يومي`, set Egypt, download the idea list. Do the same for UAE. Any phrase above the "0 to 10" band that is not in our list goes to the sheet.
10. **Ranges vs numbers:** an account with no ad spend usually sees wide bands such as "10 to 100" or "100 to 1K" instead of exact numbers. That is widely reported but not stated on the Google pages I read (C). Bands are enough to rank pages. If Omar wants exact numbers, a small search campaign (a few days, a few hundred EGP, on "daily site report app") usually unlocks them; decide that later.
11. **Do not add the country to the keyword** ("daily report egypt"). Use location targeting instead; Google's own guidance says not to include a location in the keyword when you use location targeting (https://support.google.com/google-ads/answer/9247190).

### 6.2 Bing Webmaster Tools, Keyword Research (free; about 30 minutes)

I could not load Bing's help page for this tool (three URLs returned 404), so these steps come from how the tool has worked, not from a quoted page. Check them against the screen. (C)

1. Verify klarable.com in Bing Webmaster Tools first. The fastest way is **"Import from Google Search Console"** on bing.com/webmasters once Search Console is verified (S1 and G1 2.3 have the order). Otherwise add a DNS TXT record at the registrar.
2. In the left menu open **Keyword Research**.
3. Type the first phrase from 6.3. Set **Country/Region**: Egypt; **Language**: English; **Device**: All; **Date range**: the longest offered (it has been 6 months).
4. Read **Impressions** (Bing searches) and the trend line. Open the **Related keywords** and **Questions** tabs and export them (Download).
5. Repeat for Saudi Arabia and UAE. Then Arabic with language Arabic.
6. Expect very small numbers or none: Bing is a small share of search in Egypt and the Gulf. Its value is a second opinion on phrasing ("format" vs "template", "site diary" vs "daily site report"), and its data also matters because Bing's index feeds several AI assistants (S2).

### 6.3 The lists to paste

**English (paste as is):**
```
daily site report
daily site report format
daily site report template
daily site report app
daily site report format in excel
construction daily report
construction daily report template
construction daily report template excel
construction daily report format
construction daily report pdf
construction daily report app
construction daily report software
daily report app for construction
site diary
site diary app
site diary template
daily progress report
daily progress report format for construction site
dpr format
dpr format for construction site
daily manpower report format
manpower report format excel
how to write a daily site report
what is a daily site report
construction daily log
daily report format
daily report template
daily report whatsapp
construction management software
construction management software uae
construction management software egypt
construction software saudi arabia
procore alternatives
```

**Arabic:**
```
تقرير يومي
نموذج تقرير يومي
نموذج تقرير يومي عن سير العمل
نموذج تقرير يومي excel
نموذج تقرير يومي لمهندس الموقع
تقرير يومي مهندس موقع
تقرير يومي موقع
التقرير اليومي للموقع
تقرير انجاز يومي
برنامج تقارير يومية
برنامج تقارير يومية مقاولات
برنامج مقاولات
برنامج متابعة المواقع
يومية الموقع
صيغة تقرير يومي
قالب تقرير يومي
```
The last two are there to settle the نموذج vs صيغة vs قالب question with numbers.

### 6.4 Google Search Console (from week 4 after the pages are live)

1. **Performance** > **Search results**. Set date to the last 28 days, then 3 months.
2. Add filter **Country** = Egypt; read the **Queries** tab. Repeat for Saudi Arabia, UAE, US.
3. Clicks are "the number of times a user clicked your site from Google Search results", impressions are "how many times your site appeared in Search results" (A, https://support.google.com/webmasters/answer/7576553). Queries with impressions but position 8 to 30 are the next edits. These replace every Trends number in this file.

### 6.5 Google Trends, by hand, if Omar wants more charts

The website works in a browser even when scripts get 429. Open trends.google.com/explore, set **Past 5 years** (short ranges show more zeros), and compare at most five terms per chart. Useful charts not finished here: "daily report format" vs "daily report template" in the UAE and Saudi Arabia; "تقرير يومي" in Egypt vs Saudi vs UAE; "procore" vs "planradar" vs "fieldwire" in the UAE.

---

## 7. What to tell people about demand (plain)

- "Search demand for daily-report software in Egypt is below what Google Trends can measure. Klarable's first customers will come from sales and referrals, not Google."
- "In the Gulf and worldwide, people search 'daily site report' and 'site diary' about equally; the template and definition pages are our search doors."
- "Real monthly numbers come from Keyword Planner and Search Console. Until then, no page is ranked by volume."

---

## 8. Sources

- Google Trends, explore and widget endpoints, pulled 4 Dec 2026 (charts in section 2): https://trends.google.com/trends/explore
- Google Trends Help, "FAQ about Google Trends data": https://support.google.com/trends/answer/4365533
- Google Ads Help, Keyword Planner search volume and forecasts: https://support.google.com/google-ads/answer/3022575
- Google Ads Help, "Use Keyword Planner" (billing needed for basic features): https://support.google.com/google-ads/answer/7337243
- Google Ads Help, best practices for finding new keywords (location in keywords): https://support.google.com/google-ads/answer/9247190
- Google Search Console Help, Performance report: https://support.google.com/webmasters/answer/7576553
- World Bank API, internet users and population: https://api.worldbank.org/v2/country/EGY;SAU;ARE;USA/indicator/IT.NET.USER.ZS and https://api.worldbank.org/v2/country/EGY;SAU;ARE;USA/indicator/SP.POP.TOTL
- Daftra template page (title, H1, word choice): https://www.daftra.com/templates/نموذج-تقرير-يومي-لمهندس-الموقع
- Tried, no numbers visible: https://ahrefs.com/keyword-generator, https://ubersuggest.com/en, https://www.semrush.com/analytics/keywordmagic/, https://keywordtool.io/, https://www.wordstream.com/keywords (403), https://seranking.com/free-tools/keyword-search-volume.html (404); Bing Webmaster help pages for Keyword Research (404).
- Repo: `docs/landing/research/seo/s3-keywords-content.md`, `g1-search-demand-serp.md`, `g9-serp-observed.md`, `docs/landing/research/competitors/g10-arabic-serp-playstore.md`.
