# G21. Arabic and regional apps: store, YouTube and Telegram search

Track: G8 and G10 found no Arabic-first daily-report app, but nobody searched the app stores, YouTube or Telegram. Search for Arabic and regional apps for site daily reports, contractor management and site diaries. Profile each find. Confirm or correct two claims: "Opteam is the only WhatsApp-based daily-report tool" and "no Arabic-first app exists". Check new MENA contech funding in 2025-26. Say what this changes for the positioning line, the `/ar` plan and the "compare to WhatsApp and Excel" section.

Date: 4 December 2026. Read after `k4-mena.md`, `g8-mena-arabic-long-tail.md` and `g10-arabic-serp-playstore.md`. This file does not repeat their profiles.

Evidence key (same as K4, G8, G10): **Strong** = copied from raw HTML, JS or a store page. **Medium** = read through WebFetch's summariser. **Inference** = my judgement. **Not observed** = could not check.

---

## 0. Read this first: the searches did not run, again

- **I sent 3 searches. All 3 came back "budget used up"** (limit 200 web searches per turn, shared by every agent in the run). The 3 were: `تطبيق تقرير يومي مقاولات`, `برنامج ادارة مشاريع مقاولات مصر تقرير يومي موقع`, `site:play.google.com تقرير يومي مقاولات موقع`.
- The tool said not to get around the limit through other search engines, store search boxes, YouTube search pages, proxies or archives. I followed that. **So no app-store search, no YouTube search and no Telegram search ran.** This is now the fourth track in a row (K4, G8, G10, G21) to hit the same wall.
- **What this means for the two claims:** they stay "not found", not "proven absent". This track adds more negative evidence (sections 2 and 3), but it cannot close the question. Section 7 is the exact protocol for a turn with budget. **Whoever plans the next run should give this track the first searches, before other tracks spend the budget.**

**What I did instead (direct navigation only, no search box):**

1. **Walked Apple's "You might also like" graph** inside the Egypt and Saudi App Stores, starting from 9 construction apps (PlanRadar, Fieldwire, Procore, Raken, Contractor Foreman, Mitti, Fonn, BIM 360, Planfred). 18 app pages, 74 distinct related apps.
2. Tried the same on **Google Play** (PlanRadar, Raken, Fieldwire pages in `hl=ar&gl=EG`). Play's server-rendered "similar apps" were unrelated consumer apps, as G8 found. Dropped.
3. **Probed 27 likely domains** for Arabic daily-report products (Arabic words in Latin letters: taqreer, taqrir, moqawil, binaa, yawmiya, mashroo3 and so on) and read the live ones, including their JavaScript bundles where the site is a single-page app.
4. Re-read **Opteam** (English and `/ar/`), **Tashyeed** and **Ishraf** for changes since K4 and G8.
5. Read **Wamda's construction, contech and proptech tag pages** (40 articles dated 2025-26) and opened the three that G8 had not covered.

---

## 1. The short version

1. **Still no Arabic-first daily-report app found.** The App Store related-app graph in Egypt and Saudi, from 9 construction apps, held 74 apps. **Not one has an Arabic name.** All are US, UK, German, Nordic or Australian tools. If a regional Arabic daily-report app had real iOS traction, it would likely show up next to PlanRadar in the Saudi store. It does not. (Strong for the list; Inference for the meaning)
2. **Opteam is still the only WhatsApp-based daily-report tool found for the region.** Its H1 is unchanged: "Turn your WhatsApp chats into daily reports". New since K4: the English page now says "Ask questions and get analysis in your own language, Arabic included." Its `/ar/` page is still the old message (schedule data and AI, not WhatsApp). No app-store listing: there is "no app to install". (Strong for H1 and `/ar/`; Medium for the Arabic line)
3. **Two new names, neither a threat.**
   - **Taqreer** (`taqreer.app`, "تقرير"): a bilingual English and Arabic field-service platform ("Evidence-backed Field Operations"), for maintenance, inspection and technician work, not construction. Its contact number is a placeholder (`+966 50 123 4567`). Looks pre-launch. (Strong)
   - **Site Log** (`sitelog.app`, UK): a snagging app. "Walk the room. Talk in any language. Send the list in English." It lists Arabic among 37 languages, voice in, PDF out, £5.99 a month. Not daily reports, but it is the clearest public example of "speak your language, the owner gets a clean document". (Strong)
4. **Two corrections to earlier notes.** `binaa.app` ("بناء") is a Hebrew, Israeli app (`lang="he"`), not Arabic. `taqrir.app` ("تقارير المراقبين") is still only a login page; its meta description is "نظام متابعة التقارير اليومية للمراقبين" (a daily-report follow-up system for supervisors). Unknown owner, no store app. (Strong)
5. **Funding 2025-26: nothing new in daily reporting.** Of 40 Wamda articles on construction, contech and proptech dated 2025-26, the only daily-report player is still **Opteam** (pre-seed, January 2025). New check: **Kuadra** (Egypt, founded 2025, acquired by and then funded by Edafa VC, July 2026) does tenders, procurement, work packages and bid evaluation. The article does not mention daily reports, site diaries or WhatsApp. It is the one Egyptian contech startup to watch, because it sells to the same contractors. (Medium)
6. **What this changes:** almost nothing in direction, a little in wording. Keep the positioning. Do not claim "the first" or "the only" Arabic or WhatsApp tool on the page: the evidence is "not found", and Opteam already owns "WhatsApp into daily reports" in English. Section 6 has the details.

---

## 2. App Store related-app graph (Egypt and Saudi)

**Method.** I opened each app's page in the `eg` and `sa` stores and collected every linked app. Apple builds this list from co-downloads and category. Arabic app names show as Arabic, percent-encoded slugs in the URL (for example `%D8%AA...`). (Strong)

**Seeds (9):** PlanRadar (id720159081), Fieldwire (780165517), Procore (374930542), Raken (747582049), Contractor Foreman (1239787613), Mitti by SafetyCulture (499999532), Fonn (1229059264), BIM 360 (1261062351), Planfred (1581604572).

**Result: 74 distinct related apps, zero with an Arabic slug.** The only non-ASCII slug is German (`bau-mängel`). PlanRadar's related list is identical in Egypt, Saudi and UAE except one German app. (Strong)

The related list includes several tools that do the daily report in other markets: **Bau-Tagebuch** (German "construction diary"), **SmartDok** (Norway), **Svenn** (Norway), **Site Audit Pro**, **Site Report Pro**, **HammerTech**, **Breadcrumb**, **Next Field**, **Catenda Site**, **Clearstory**. None is regional. (Strong)

**What this means (Inference).** In the Saudi and Egyptian iOS stores, the construction-app neighbourhood is fully foreign. Combined with G10's numbers (PlanRadar has 37 ratings in Egypt and 25 in Saudi), the iOS market for this job in the region is small and served by imports. It does not rule out an Android-only Arabic app, which is the platform most Egyptian site engineers use (common claim, not checked). Play's similar-apps data could not be used (section 0).

---

## 3. Domain probes and what is live

27 domains probed on 4 December 2026. Only the live, relevant ones are listed. (Strong unless marked)

| Domain | What it is | Country | Languages | Daily site report? | WhatsApp? | Notes |
|---|---|---|---|---|---|---|
| opteam.ai | AI project controls over WhatsApp, P6 sync | UAE and Canada | English; Arabic `/ar/` (old message) | Yes | Yes, core | See section 4.1 |
| taqreer.app | Field-service tasks, reports, evidence | Likely Saudi (placeholder +966 number) | English and Arabic (in the JS bundle) | Generic "dynamic reporting", not construction | No | Pre-launch look |
| taqrir.app | "تقارير المراقبين" login page | Unknown | Arabic | Says "التقارير اليومية للمراقبين" | No | No public product page |
| tashyeed.app | Contracting company ERP | Saudi (K4) | Arabic | **No.** Zero uses of "تقرير يومي" or "التقارير اليومية"; only "سجل حضور يومي" (daily attendance) | No | Unchanged since K4 |
| ishraf.app | Project, contract, supplier and expense tracking | Saudi (WhatsApp `+966550221119`) | Arabic | No (G8) | Contact only | Unchanged |
| siteday.app | Daily production log for US sitework contractors (Fuorix) | US | English | Yes | No | H1 "The day gets logged from the trench. Under 90 seconds. No signal needed." (Medium) |
| sitelog.app | Voice snagging list, PDF | UK | 37 languages incl. Arabic | No (snags) | No | £5.99 a month or £47.99 a year |
| binaa.app | Hebrew app with Clerk login | Israel | Hebrew | Unknown | No | Not Arabic; drop |
| konn.tech | Design and construction technology | Jordan (G8) | English | No | No | Unchanged |

Dead, parked or blocked: mqawil.com, mokawil.com, moqawel.com, moqawil.com (blocked), bonyan.app (suspended), mashroo3.com (for sale), sitediary.app, taqreeryomi.com, raqeeb.app, mosharee.com, mokawel.app, maqawil.app, taqarir.app, yawmiya.app, dailysitereport.com. `tqarir.com` is AI vehicle inspection. `sitereport.app` is an English Android snagging app. (Strong)

**What this means (Inference).** The obvious Arabic product names for this job are not taken by a live construction daily-report product. That is weak evidence (good products often have odd names), but it agrees with K4, G8 and G10.

---

## 4. Profiles in the requested format

Brand score uses K4's scale: 1 = template, generic, unclear; 5 = crafted, specific, consistent, trustworthy at first glance. Judged from markup and copy only. Installs and ratings: none of these has a store listing that I could find, so "none found" means no link from the vendor's own site and no appearance in the related-app graph.

### 4.1 Opteam (re-check)

- Country: UAE and Canada ("Waterloo & Dubai", K4). Languages: English page; Arabic `/ar/` page; product answers "in your own language, Arabic included". (Medium)
- Price: none public. Installs: none (no app by design). WhatsApp: core. Last update: page live and changed since K4 (new hero subline). Footer year not in the fetched content.
- Hero: "Turn your WhatsApp chats into daily reports" / "Opteam runs project controls through WhatsApp, which your site teams already use." / "There's no app to install and no training." (Medium)
- `/ar/` still: title "برنامج إدارة وتتبع مشاريع البناء المدعوم بالذكاء الاصطناعي - أوبتيم", H1 "حول بيانات مشاريعك الإنشائية لأداة ذكاء اصطناعي خاصة بشركتك". No WhatsApp in the Arabic H1. (Strong)
- New award line: "AI Proptech of the Year" from Baku ID. Logos unchanged: ALEC, Dar, Al Ghurair, DAMAC, Dutco. (Medium)
- **Brand score: 3.5** (unchanged). Sharp English H1; Arabic page still lags; proof is logos and initials.

### 4.2 Taqreer (new)

- Country: likely Saudi (Inference from a placeholder +966 number). Languages: English and Arabic strings ship in the bundle ("تقرير يحل هذه التحديات", "احصل على شرح شخصي لتقرير"). (Strong)
- Price: none. Installs: none found. WhatsApp: none. Last update: unknown.
- Hero: "Evidence-backed Field Operations" / "Transform your field service business with unified task scheduling, dynamic reporting, and verifiable evidence capture—all in one platform." (Strong)
- Sectors named: facility maintenance, inspection, technician services. Not construction. (Strong)
- **Brand score: 1.5.** Generic SaaS copy ("Six compelling reasons..."), placeholder phone, no company name.
- Watch item only: the name "Taqreer" is the Arabic word for "report", so it may show up on Arabic brand searches near ours.

### 4.3 Taqrir, "تقارير المراقبين" (re-check)

- Arabic login page, `lang="ar" dir="rtl"`, meta description "نظام متابعة التقارير اليومية للمراقبين". No owner, price, app or WhatsApp. **Brand score: 1.** Possibly an internal tool for one client. (Strong)

### 4.4 Site Log (new, outside the region, useful pattern)

- Country: UK. Languages: 37, Arabic included. Price: £5.99 a month or £47.99 a year; "Free to start". WhatsApp: none. (Strong)
- Hero: "Walk the room. Talk in any language. Send the list in English." Meta: "Take one photo, tap each item and say what is wrong in your own language. Site Log writes the numbered list in English, or any of 37 languages, and builds the PDF." (Strong)
- **Brand score: 3.5.** Very clear job and promise in one line; plain public price.
- Why it matters: it shows that "speak in Arabic, the owner gets a clean English PDF" is a real, sellable promise. Klarable Field could say the same for the daily report, and no regional tool says it.

### 4.5 SiteDay (new, US, useful pattern)

- Country: US (Fuorix). English only. No price, no WhatsApp. (Medium)
- Hero: "The day gets logged from the trench. Under 90 seconds. No signal needed." / "A foreman confirms crew, machine hours, quantities and photos on a phone." H2 "What the office and the owner see." (Medium)
- **Brand score: 3.5.** Concrete, time-boxed promise; names the owner as reader, like our plan.
- Why it matters: it is the closest English page to Klarable's own message (foreman fills it fast, owner reads it). Our page must be at least this concrete: a time, a list of fields, and the reader named.

---

## 5. Funding 2025-26: new checks

Source: Wamda tag pages `/tag/contech`, `/tag/construction`, `/tag/proptech`, read 4 December 2026. 40 articles dated 2025-26. G8 covered the construction ones. The new ones checked here:

| Company | Country | Date | Round | Does daily reports? | Source |
|---|---|---|---|---|---|
| Kuadra | Egypt (founded 2025, Ahmed Salem) | 20 July 2026 | Undisclosed, led by Edafa VC, which acquired Kuadra in June 2026 | **No.** Tender analysis, procurement, work-package allocation, bid evaluation | [Wamda](https://www.wamda.com/2026/07/kuadra-raises-funding-expand-ai-powered-construction-management) (Medium) |
| estaie | UAE | 1 April 2026 | 7-figure pre-seed, PlusVC and Orbit Ventures | No (extended-stay booking) | [Wamda](https://www.wamda.com/2026/04/estaie-secures-7-figure-pre-seed-led-plus-vc) (Medium) |
| eVoost AI | UAE (Abu Dhabi) | 18 May 2026 | €2M, First Drop VC | No (home-sales forecasting for developers) | [Wamda](https://www.wamda.com/2026/05/uae-based-evoost-ai-expands-globally-2-2m-funding-round) (Medium) |

The rest of the 2025-26 list is procurement and materials credit (BRKZ, Buildnow, Builtop, Fitting, Project Suppliers), workforce sensing (WakeCap and its Trackfy and Frontline deals), robotics (Buildroid), bid evaluation (TruBuild), and rental or real-estate proptech (Aamar, Keyper, Takeem, Stake, Property Finder, Rize, Jozo, Ghanem, Byit, Rela, Mznil). (Strong for the list of titles)

**Conclusion (Inference, from Strong data):** the only funded regional company that does daily reports is still Opteam. Wamda only covers announced rounds; an unannounced angel round would not show here.

---

## 6. What this changes

### 6.1 The two claims

| Claim | Verdict after G21 | Strength |
|---|---|---|
| "Opteam is the only WhatsApp-based daily-report tool for the region" | **Holds, as "the only one found".** Still not proven: WhatsApp Business catalogues, Facebook groups and Telegram were not searched. | Medium |
| "No Arabic-first daily-report app exists" | **Holds, as "none found".** iOS evidence is now stronger (empty Arabic neighbourhood in the Egypt and Saudi stores). Android and Play search are still unchecked. Closest Arabic things: Taqrir (login page only) and Taqreer (field service, not construction). | Medium for iOS; Not observed for Android |

### 6.2 Positioning line

- **Do not write "the first" or "the only"** (Arabic, WhatsApp, or Egypt) anywhere on the page or in metadata. The evidence is "not found", and a single Android app would make the claim false. It also reads as a startup cliché. (Inference)
- **Do not lead with WhatsApp in the H1.** Opteam already owns "Turn your WhatsApp chats into daily reports" in English, with GCC logos. If Klarable leads with WhatsApp too, it looks like a copy of a funded competitor. (Inference)
- **Lead with the owner's evening PDF.** SiteDay's "What the office and the owner see" and Site Log's "send the list in English" show that the reader and the finished document are the strongest promise. That matches Klarable's planned line and nobody in the region says it. Keep the time and the field list concrete, like SiteDay's "Under 90 seconds". Only state a time once we have measured it. (Inference)

### 6.3 The `/ar` plan

- G10's plan stands: the first `/ar` page should be the best Arabic answer to "نموذج تقرير يومي لمهندس الموقع" (template plus a filled sample plus the finished owner PDF), because Daftra already ranks with a template page.
- **New point: the product promise can be "اكتب بالعربي، والمالك يستلم PDF مرتب".** Site Log proves the language bridge sells. The Arabic page should show the same report filled in Arabic and the PDF the owner gets, in Arabic or English. (Inference)
- **Brand name watch:** "Taqreer" and "Taqrir" are taken as product names. Do not use "تقرير" alone as a product or app name in Arabic. Keep "Klarable Field" with an Arabic description line. (Inference)
- Still needed before writing Arabic copy: real search results (section 7). Nothing here says who ranks.

### 6.4 "Compare to WhatsApp and Excel" section

- Unchanged: the real competitor is still the WhatsApp group plus an Excel or Word sheet (G8). No app was found that a small Egyptian contractor would already know.
- **Add one honest line about "AI over WhatsApp" tools** without naming Opteam: some tools read the site's WhatsApp chats; Klarable gives the engineer a short form that fills the whole report in a few minutes, so nothing is missed. Name it only if a prospect asks. Do not attack it: it targets big GCC contractors with Primavera P6, a different buyer. (Inference)
- Do not include a row for "regional apps" in the table. There is none worth naming, and naming Tashyeed or Ishraf would teach visitors about products that do not do the job.

---

## 7. Protocol for the turn with search budget (run first)

Use with G10 section 8; this adds the store, YouTube and Telegram part. Record the top 10 per query: name, URL, country, languages, installs or ratings, last update, WhatsApp use, hero line.

**Google Play (via web search `site:` only, not the Play search box, unless the budget rule allows it):**
1. `site:play.google.com تقرير يومي موقع`
2. `site:play.google.com تقارير المواقع مقاولات`
3. `site:play.google.com "daily report" construction Egypt OR Saudi`
4. `site:play.google.com مهندس موقع`

**App Store:**
5. `site:apps.apple.com تقرير يومي مقاولات`
6. `site:apps.apple.com "daily report" construction Arabic`

**Arabic web and YouTube:**
7. `تطبيق تقرير يومي مقاولات`
8. `برنامج ادارة مشاريع مقاولات مصر`
9. `برنامج تقارير يومية للمواقع الانشائية`
10. `site:youtube.com شرح برنامج تقرير يومي مهندس موقع`
11. `site:youtube.com برنامج ادارة مشاريع مقاولات شرح`

**English regional:**
12. `site daily report app Egypt`
13. `contractor app Saudi daily report`
14. `construction daily report WhatsApp bot`
15. `WhatsApp construction progress report Middle East startup`

**Telegram and groups:**
16. `t.me مهندسين مدني تقرير يومي`
17. `قناة تليجرام مهندس موقع نماذج`

**Funding:**
18. `contech Egypt 2026 funding construction app`
19. `Saudi construction startup daily report raises 2026`
20. spare, for following one strong lead.

Then, for every app found, open its Play page in `hl=ar&gl=EG` and its App Store record via Apple's lookup API by ID (G10 method), and score it on K4's scale.

---

## 8. Sources

- Opteam: https://opteam.ai/ and https://opteam.ai/ar/ (fetched 4 Dec 2026)
- Taqreer: https://taqreer.app/ and its bundle `/assets/index-DGS3k5bl.js`
- Taqrir: https://taqrir.app/
- Tashyeed: https://tashyeed.app/
- Ishraf: https://ishraf.app/
- SiteDay: https://siteday.app/
- Site Log: https://sitelog.app/
- Binaa: https://binaa.app/
- App Store pages (eg, sa, ae): https://apps.apple.com/sa/app/id720159081 and the eight other seed IDs listed in section 2
- Google Play pages: https://play.google.com/store/apps/details?id=com.defectradar&hl=ar&gl=EG, `com.raken`, `net.fieldwire.app`
- Wamda tags: https://www.wamda.com/tag/contech, https://www.wamda.com/tag/construction, https://www.wamda.com/tag/proptech
- Wamda articles: Kuadra, estaie, eVoost AI (links in section 5)
