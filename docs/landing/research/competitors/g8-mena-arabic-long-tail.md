# G8. MENA and Arabic long tail: small apps, ERP add-ons, WhatsApp bots, Excel sellers

Track: close the gap K4 left. Find every daily-report, site-diary and contractor-management product aimed at Egypt, KSA, UAE, Qatar, Kuwait and Jordan, including Arabic-only apps, Egyptian ERP add-ons, WhatsApp bots and big Excel-template audiences. Record their promise in their own words, price, languages, installs, rating, ranking and a brand score. Check 2025-26 Gulf contech funding. Name the real alternative a small Egyptian contractor weighs Klarable against, and what the page must say about it.

Date: 4 December 2026. Read after `k4-mena.md`. This file does not repeat K4's profiles of Opteam, PlanRadar, Daftra, Tashyeed, Onyx, Al Ameen, Edara or WakeCap except where there is new data.

---

## 0. Read this first: what this run could and could not do

Be clear on this before using anything below.

- **No keyword search ran. Again.** The shared web-search budget for this run (200 searches per turn, shared by every agent) was already spent when this track started. All five of my first searches (Arabic and English) came back "budget used up". K4, K6 and G1 hit the same wall. So **none of the Arabic or English keyword queries the brief asked for were run**, and **I cannot say who ranks for "نموذج تقرير يومي" or any other phrase.** Every ranking statement in this file is either "not observed" or a labelled prediction.
- **No Google Play store search ran.** Play's search box is a search engine, so using it would get around the budget rule. I did not. K4 made the same call.
- **What I did instead (all direct navigation, no search box):**
  1. Read **Google Play app pages** by known package ID (installs, rating, review count, last update), using IDs linked from vendors' own sites.
  2. Tried a **bounded crawl of Play's "similar apps" links** from Arabic business apps in the Egypt store (Daftra, Jisr, Dopay; 70 pages). It drifted into consumer apps (banks, groceries, rail) and found **zero** construction or daily-report apps. Play's related-app graph is not a substitute for store search.
  3. Crawled the **Odoo Apps store's own category pages** ("Industries", 43 pages, and "Project", 174 pages; 4,303 module URLs) and filtered for construction, site and daily-log modules. This was the richest source: it is where Egyptian and Gulf Odoo developers sell add-ons.
  4. Read **Wamda's own tag pages** (`/tag/construction`, `/tag/contech`, `/tag/proptech`, three pages each) for every regional contech and proptech deal it lists, then read the relevant articles.
  5. **Probed about 90 likely domains** (Arabic product names such as ishraf, taqrir, mostakhlas, binaa, plus vendor names from Wamda).
  6. Browsed **Khamsat** (the biggest Arab gig marketplace) and **Officena** (a large Arabic Microsoft Office forum) by category, to size the Excel-template and freelancer channel.
- **Blocked or not reachable:** MAGNiTT (403), arab-eng.org (Cloudflare), excel-egy.com (Cloudflare), Saudi Contractors Authority / Muqawil (Cloudflare), MENAbytes (no connection), AtarCloud, Ayen and Project Suppliers sites (Cloudflare). Crunchbase News was not tried (it needs search to find relevant articles).
- **YouTube channels and Telegram groups: not found.** Both need search to discover. I did not guess channel names. This is the biggest hole in this file (see section 9).

Evidence key (same as K4): **Strong** = copied from raw HTML, JSON-LD or a store page. **Medium** = read through WebFetch's summariser. **Inference** = my judgement. **Not observed** = could not check.

---

## 1. The short version

1. **The long tail is thin, not hidden.** After walking every channel I could reach without search, I found **no Arabic-language mobile app on Google Play that sells the daily site report to contractors**, and no Arabic-first daily-report SaaS with a public price. The Arabic market for this exact job is served by **free Excel and Word files, WhatsApp, and cheap one-off customisation**, not by apps. That fits K4's guess and G1's prediction. It is still a "not found", not a "proven absent": store search and keyword search are needed to close it. (Inference, from Strong data)
2. **The real long tail is Odoo add-ons.** The Odoo Apps store lists **about 300 construction modules** for Odoo 19 and 20, and **at least 14 of them sell a daily site log or site diary**, priced **$9.80 to $237.77 one-off** (one bundle at $4,548). Most authors are Indian; two are Gulf (Code Experts, Bahrain; Taqnix, Saudi) and one module manual is Arabic and Egyptian-authored (Samy's FIDIC payment-claims engine). Purchase counts are tiny where shown (1 to 42). (Strong)
3. **Taqnix (Saudi) is the closest small regional product found.** An Odoo module ($49) plus a free, open-source offline Flutter app for foremen, with an Arabic translation. Its promise: **"The project office sees labor, equipment and material against the budget the same day."** That is close to Klarable's "the owner sees the day" idea. With SiteDay (US, K4 side note) saying "the owner sees every job against plan the same evening", **"same day / same evening" is not a unique claim.** Klarable has to win on the artefact and the reader, not on timing alone. (Strong)
4. **The one Arabic "construction platform" found, Ishraf (اشراف, Saudi number), does not do daily reports.** It promises "تابع مشاريعك، عقودك، مورديك، ومصروفاتك من مكان واحد" (track your projects, contracts, suppliers and expenses from one place). No price, no app, no company name. Another "من مكان واحد" player, after Tashyeed, Daftra and FITTING. (Medium)
5. **WhatsApp bots for construction: only Opteam.** No other WhatsApp-based daily-report product aimed at the region was found. (Not observed beyond Opteam; search needed.)
6. **Funding 2025-26: nobody new is moving into daily reports.** Wamda's construction and contech tags list 2025-26 deals in procurement and materials credit (BRKZ, Buildnow $9.7M, Builtop $11M, Fitting, Project Suppliers, Kuadra), workforce sensing and planning (WakeCap $28M Series A, plus Trackfy and Frontline acquisitions), robotics (Buildroid) and equipment (Tenderd). The only daily-report player funded is still **Opteam** (pre-seed, Plus VC, January 2025). **The SME owner's daily record remains unfunded in the region.** (Strong for deals; Inference for the gap)
7. **The real alternative for a small Egyptian contractor is "WhatsApp + an Excel sheet + the ERP the accountant already pays for".** The Excel sheet costs nothing (forum downloads) or **$5 to $50** (a Khamsat freelancer builds a custom one), and the accounting side is Daftra at $20 to $50 a month, a local ERP, or a cracked copy shared on forums. Klarable's page must beat that on effort and on the result the owner sees, not on features. Section 7 says how. (Strong for prices; Inference for the conclusion)

---

## 2. Map of the long tail

| Group | Players found this run | Sell a daily site report? | Arabic? | Public price? |
|---|---|---|---|---|
| A. Arabic-only or Arabic-first apps and SaaS | Ishraf (اشراف), Taqrir (تقارير المراقبين, login page only), Tashyeed (K4) | Ishraf no; Taqrir unclear (generic "daily report" login); Tashyeed no | Yes | No (Tashyeed yes, K4) |
| B. Odoo add-ons sold to the region | Taqnix (KSA), Code Experts (Bahrain), Samy (Egypt-authored manual), plus ~11 Indian and other daily-log modules | Yes, many | Taqnix yes; Samy manual yes; others no | Yes, one-off $9.80 to $237.77 |
| C. Egyptian and Saudi ERP / HR / payroll next door | Daftra (contracting page), Microtec, Mezan, Enerpize (IZAM), Jisr, Dopay | No | Yes | Daftra yes (K4) |
| D. WhatsApp bots for construction | Opteam (K4) | Yes | Partial | No |
| E. Excel-template and freelancer channel | Khamsat gigs, Officena forum, cracked contractor software posts | Templates and custom sheets, not software | Yes | $5 to $50 per custom sheet; forum files free |
| F. Field-service tools with Arabic names | Taqreer (taqreer.app) | Field-service reports, not construction | English UI copy | No |
| G. 2025-26 funded regional contech | BRKZ, Buildnow, Builtop, Fitting, Project Suppliers, Kuadra, WakeCap, Tenderd, Buildroid, TruBuild, Opteam | Only Opteam | Mixed | Mostly no |

---

## 3. Group A: Arabic-only and Arabic-first products

### 3.1 Ishraf / اشراف (ishraf.app)

- Title "اشراف - منصة إدارة مشاريع البناء" (construction project management platform). `lang="ar"`. (Strong)
- Promise: "تابع مشاريعك، عقودك، مورديك، ومصروفاتك من مكان واحد." (Track your projects, contracts, suppliers and expenses from one place.) (Medium)
- Features (Medium): إدارة المشاريع (projects and progress to handover), السجل المالي (expenses and payments per project), إدارة الموردين (suppliers and subcontractors), جولات التفتيش (inspection rounds: quality notes and defects with photos), إدارة الوثائق (documents), إدارة العقود (contracts and dues).
- "يعمل من المتصفح على جميع الأجهزة" (runs in the browser on all devices): **no mobile app**. **No daily report.** No price, no company name, no address. The only contact is a WhatsApp link to a **Saudi number (+966)**. Footer "© 2026". Content links "مراحل أعمال العظم" (structural-frame stages) and "كيف تُبنى الفلة؟" (how is a villa built?) suggest it also targets villa owners building their own home. (Medium; Saudi origin is Inference from the number)
- Ranking: not observed.
- **Brand score 1.5.** Clean Arabic copy, but anonymous, no proof, no price, and a visible generic error string on load.

### 3.2 Taqrir / تقارير المراقبين (taqrir.app)

- Arabic login page only: "أدخل الرقم الوظيفي وكلمة المرور لتسجيل تقريرك اليومي" (enter your employee number and password to file your daily report). Meta description "نظام متابعة التقارير اليومية للمراقبين" (system to follow observers' daily reports). (Strong / Medium)
- No marketing page, no company, no country, no price. "Observers" (مراقبين) could be site supervisors or school invigilators; the page does not say.
- **Not a competitor in the market**, but evidence that someone in the Arab world built an internal "daily report for supervisors" tool and put it on a public domain. Custom builds like this are part of the long tail. (Inference)
- **Brand score: n/a** (internal tool).

### 3.3 Domains probed that turned out empty or unrelated

taqreer.app (field-service SaaS, section 6), binaa.app (Hebrew placeholder), bunyan.app (house rent and bills), bonyan.app (suspended), muqawalat.com (for sale), moqawil.app (Algerian invoicing for freelancers, French), mashroo3.app (an investment site), yawmia.app (a French prayer-day app). About 25 other Arabic-name guesses (mostakhlas, taqreer variations, rasd, raqeeb, ishrafy, mohandsi, daftaryomi and so on) did not resolve. (Strong)

**What group A means (Inference).** The few Arabic-first products that exist sell "manage your contracting company from one place" (Tashyeed, Ishraf) to Saudi buyers, without the daily report and without an app. Nobody found sells "the engineer fills the day's report on a phone; the owner gets the PDF" in Arabic. This is still the open lane K4 described.

---

## 4. Group B: Odoo add-ons, the real long tail

Method: walked every page of the Odoo Apps store categories "Industries" (43 pages, 840 modules) and "Project" (174 pages, 3,463 modules), then filtered the module names for construction, site, daily-log and contract terms. About 300 construction-related modules came back. I then read the 23 that sell a daily log, site diary or site execution feature. Prices are the store's USD list price, one-off, per Odoo version. The number after "Third Party" on the store page appears to be the download or purchase count; it shows only when above zero. (Strong unless marked)

### 4.1 Daily log and site diary modules

| Module (store title) | Author (origin) | Price | Downloads/purchases shown | Notes |
|---|---|---|---|---|
| Construction Jobsite Reporting and Punch List (with offline mobile app) | **Taqnix (Saudi Arabia)** | $49.00 | not shown | Offline Flutter app, Arabic translation, see 4.2 |
| Project Site Monitoring | **Code Experts IT Solutions (Bahrain, GCC partner)** | $9.80 | not shown | Odoo 17 |
| Construction Site Daily Log - Site Diary, Daily Report, Weather, Manpower | Barakat (Abdalrahman Barakat; country not stated) | $71.54 | not shown | Arabic description and keywords; "No printed PDF report: the daily report is sent by e-mail" (Medium); author link points to a claude.ai artifact page |
| Site Daily Report | Techsnas | free | 17 | Odoo 16 to 20 |
| Bithost Construction - Site Execution | Zhost Consulting (India) | free | 38 | Part of a 14-module suite |
| AwoSite: Construction Site Daily Log, Crew Man-Hours & A4 Progress Report Studio | AwoScan (Turkey) | free | 1 | Turkish product site, "ıslak imzalı A4 saha tespit tutanağı" (wet-signed A4 site record) |
| Construction Daily Logs - Site Logbook, Project Daily Activity & Reporting | Probuse (India) | $237.77 | 42 | The most-bought daily log found |
| Construction Daily Site Solution - Log Diary | Probuse (India) | $4,548.25 | not shown | Bundle |
| Construction Daily Logs | Cerevantix | $218.04 | not shown | |
| Site Diary, Weather & Delay Record | projectuser-gl | $108.47 | not shown | |
| Construction Site Management: Site Diary, RFI, Punch List, Inspections and Safety | AminiTech | $179.00 | not shown | |
| Construction Site Management: Daily Site Reports, RFIs, Change Orders, Punch List and Site Dashboard | NEXT GESTION | $9.86 | not shown | |
| Daily Progress Report - DPR | Ishan Incubator (India) | $33.70 | not shown | Uses the Gulf and Indian term "DPR" |
| Project Daily Log | KoderXpert (India) | $33.78 | not shown | |

Related Egypt and Gulf-relevant modules: "FIDIC Construction, Subcontracting & Progress Claims (IPC) Engine" by Samy_Sensei, $975.17, with an Arabic field manual "دليل المستخدم الميداني باللغة العربية (عقود الفيديك والمستخلصات)" and "المستخلصات الجارية (IPC)" in the body; the author's link page lists Egypt. "Construction Payment Certificates Solution" (Probuse, $312.27). Neither does daily reports. (Medium)

### 4.2 Taqnix, the closest small regional product

- Taqnix (taqnix.com): "Mobile Apps, Odoo ERP and Custom Software". Saudi Arabia mentioned 19 times on the home page, Riyadh twice. (Strong)
- Store title "Construction Jobsite Reporting and Punch List (with offline mobile app)". Promise line: **"The project office sees labor, equipment and material against the budget the same day."** Sections "For the foreman", "For the project office", "Documented and tested", "The companion Flutter app for iPhone and Android". (Medium)
- Daily report covers weather, delays by category, crews by subcontractor and trade (regular and overtime), machine meter readings, idle time, breakdowns, fuel, photos and a finger signature. Printable report includes weather, crews, machines, delays, deliveries, photos and signatures. Arabic translation and an English and Arabic illustrated guide. Mobile app is "free and open source under the MIT licence", source on GitHub. (Medium)
- Ranking, installs: not observed (the app is distributed from GitHub, not found on Play).
- **Brand score 2.5.** Specific, honest, field-literate copy (crew hours by trade, meter readings, idle time). But it lives inside the Odoo store, needs an Odoo install and an IT partner, and has no brand presence a contractor owner would meet.

**What it means (Inference).** Taqnix's field list is almost the same as Klarable Field's form. The difference Klarable can claim is not the fields; it is **no Odoo, no IT partner, no setup project**: the engineer opens a phone form, the owner gets a finished PDF. Klarable's page should make "nothing to install on your side, nothing to configure" concrete, because every Odoo route requires a partner.

### 4.3 What group B means

- In Egypt, K4 found that a Cairo Odoo partner (RWAD) has 17 construction references out of 28. Odoo is a real path for mid-size contractors, and a daily-log add-on costs **$10 to $240 once**, plus partner time. That sets a low price anchor in the owner's head for "the software part". (Inference)
- Purchase counts are tiny (1 to 42). Odoo daily-log add-ons exist but few companies use them. The barrier is not price; it is that nobody fills them in on site. (Inference; matches K6's review themes on data loss and slow apps)
- Klarable should not mention Odoo by name on the page. It should say "works next to the system your accountant already uses" (K4 already recommends this).

---

## 5. Groups C and D: ERP, HR and payroll next door; WhatsApp bots

### 5.1 Arabic business apps on Google Play (installs and ratings)

Read from each app's Play page, Egypt or UAE store, 4 December 2026. (Strong)

| App | Developer | What it is | Installs | Rating | Reviews | Updated |
|---|---|---|---|---|---|---|
| Daftra Accounting (com.daftra.app) | IZAM (Egypt) | Accounting / ERP, has a contracting page | 500K+ | 4.8 | 1.69K | 19 Nov 2026 |
| Daftra ESS attendance (com.izam.attendance_mobile) | IZAM | Staff attendance | 10K+ | 4.8 | 200 | 17 Nov 2026 |
| Enerpize (com.enerpize.app) | IZAM | English-market twin of Daftra | 5K+ | 5.0 | 44 | 29 Nov 2026 |
| Jisr HR (ess.android) | Jisr (Saudi) | HR and payroll, KSA | 500K+ | 4.6 | 42.9K | 17 Nov 2026 |
| dopay (com.dopay.retail) | Dopay (Egypt) | Digital payroll for workers | 50K+ | 3.7 | 312 | 1 Dec 2026 |
| dopay business (com.dopay.business) | Dopay | Employer side | 5K+ | 3.5 | 27 | 12 Nov 2026 |
| Odoo (com.odoo.mobile) | Odoo S.A. | ERP client | 1M+ | 4.2 | 5.08K | 2 Sep 2026 |
| Zoho Projects (com.zoho.projects) | Zoho | Generic PM, Arabic UI | 500K+ | 4.5 | 3.8K | 24 Nov 2026 |

For scale, the global field apps from K1 and K6: PlanRadar 1M+ (4.8, 3.38K reviews), Fieldwire 1M+ (4.3), Procore 1M+ (4.0), Mitti by SafetyCulture 1M+ (4.9, 26K), Raken 100K+ (4.5). These are worldwide numbers; Play does not show per-country installs. (Strong)

**What it means (Inference).**
- The Arabic apps with real install bases are **accounting, HR and payroll**, not site reporting. A small Egyptian owner is likely to already have Daftra or similar on his phone, and Dopay if he pays labour digitally. Klarable is a new kind of app for him, not a replacement for any of these.
- **Dopay's voice is a useful local reference.** Its Egyptian Arabic H1s, "الطريقة الأذكى لدفع المرتبات" and "قبّض موظفينك بطريقة سهلة وسريعة" (pay your staff the easy, fast way), and its "construction" mentions (18 on the home page) show that an Egyptian B2B tool speaking plainly to employers of site labour already exists. Useful for brand voice when an Arabic site comes. (Strong for copy; Inference for use)
- Daftra's contracting page has **zero** mentions of "تقرير يومي" and zero of "الموقع" (site). Its H2s are all office-side: "اعرف ربحك الحقيقي في كل مشروع", "تحكم كامل في كميات وخصومات المستخلصات", "دورة مقاولات متكاملة في نظام واحد". It mentions WhatsApp twice (support links). (Strong)
- Microtec (Saudi, "أنظمة ERP معتمدة ... ميكروتيك") and Mezan (Saudi accounting) show no contracting or construction link on their home pages. (Strong)

### 5.2 WhatsApp bots for construction

- **Opteam** remains the only product found that turns WhatsApp messages into daily reports (K4, section 3).
- No other WhatsApp-first construction reporting product aimed at the region was found by domain probes. Search is needed to rule out small bots sold through WhatsApp Business catalogues or Facebook. (Not observed)

---

## 6. Group E and F: the Excel and freelancer channel, and field-service lookalikes

### 6.1 Khamsat (khamsat.com), the largest Arab gig marketplace

- Category pages "Quantity surveying" (حصر الكميات) and "Data dashboards" carry many Excel gigs for contractors: "سأقوم بحصر كميات مشروعك وإعداد جدول BOQ بصيغة Excel" (I will take off your project's quantities and prepare a BOQ in Excel), "حصر كميات شقتك أو فيلتك من الأوتوكاد في جدول إكسل مفصل", "تسعير جدول كميات مشروع مقاولات مع تحليل أسعار مفصّل", "كتابة تقارير هندسية", plus many "Excel dashboard" gigs. (Strong)
- **Price: gigs start at $5.00**, with add-ons to $10, $20 and $50 on the three gigs read. (Strong)
- No gig titled for a daily site report template appeared on the first three pages of those categories. (Strong for what was seen; not exhaustive)
- **What it means (Inference):** in the Arab world, "software" for a small contractor often means **a custom Excel file made by a freelancer for $5 to $50**. That is the price the owner compares a monthly subscription against.

### 6.2 Officena (officena.net), Arabic Office forum

- The Excel forum alone holds **365.8k posts**; the Access forum 259.3k. The "Project management" sub-forum holds 542 posts. (Strong, forum index)
- Its most recent project-management thread (29 November 2023, follow-up 1 December 2023) shares **"برنامج حسابات شركات المقاولات المتكامل The Fastest 2023 مع الكراك"**: a cracked copy of a contractor accounting program with modules for BOQ and payment claims (المقايسات والمستخلصات), subcontractor claims, equipment and labour rental, stores, banks and payroll. No daily site report module. No replies from other members. (Medium)
- **What it means (Inference):** two things. First, a large Arabic audience learns and swaps Excel tools in forums; that is where the free daily-report template lives. Second, **cracked desktop software is a live alternative** for the office side in Egypt. Klarable should not compete on price against free; it competes on "the report arrives without anyone chasing it".

### 6.3 Template sites and YouTube channels ranking for "نموذج تقرير يومي"

- **Not observed.** Finding these needs keyword search or YouTube search. G1 predicts the Arabic results for "تقرير يومي موقع", "تقرير يومي مهندس موقع" and "نموذج تقرير يومي excel" are held by forum posts, Scribd and PDF uploads, Excel template blogs and YouTube how-tos, with video and image packs. That stays a prediction. (Inference)

### 6.4 Taqreer (taqreer.app): a lookalike name, a different market

- "Taqreer - Evidence-backed Field Operations". Copy from its app bundle: "Transform your field service business with unified task scheduling, dynamic reporting, and verifiable evidence capture" followed by "all in one platform" (the original joins them with a dash). Problems it names: "Manual reports result in poor data quality and compliance issues", "Time-consuming manual report distribution to clients". Industries: facility maintenance, inspection, technician dispatch. Has an Arabic line "تقرير يحل هذه التحديات". (Strong)
- Not construction. But **"Taqreer" (تقرير, "report") is taken as a product name**, which matters if Klarable ever names an Arabic feature. **Brand score 2** (generic SaaS template, "all in one platform", "TRUSTED BY FIELD SERVICE LEADERS" with no names).

---

## 7. The real alternative, and what the page must say about it

### 7.1 Who the small Egyptian contractor actually weighs Klarable against

Ranked by how likely it is to be in his head when he lands on klarable.com (Inference, built on Strong data in sections 3 to 6, K4, `brand/platform.md` and `brand/discovery/insights.md`):

1. **"What we do now": WhatsApp group + photos + an Excel or Word sheet the engineer fills at night.** Cost: zero, or $5 to $50 once for a freelancer's custom sheet. Effort: hidden (the engineer's evening, the owner's phone calls). This is the real competitor. Every other option is far behind.
2. **The ERP the accountant already uses** (Daftra at $20 to $50 a month, an Odoo partner build, Onyx or Al Ameen, or a cracked desktop program). It handles BOQ and مستخلصات. It does not capture the site day. He will ask "does this replace it?" The answer is no.
3. **A one-off custom build** (an Odoo daily-log add-on for $10 to $240 plus partner fees, or an in-house tool like Taqrir). Rare at his size.
4. **A global app** (PlanRadar at $32 to $159 per user per month in USD; Procore, Fieldwire). Seen as expensive and foreign; PlanRadar's Egypt-store Play reviews include Arabic complaints about bugs (K6).
5. **A regional startup** (Opteam, Tashyeed, Ishraf). Unlikely to be known to a small Egyptian owner today. Opteam targets big GCC contractors with P6.

### 7.2 What the page must say

These are content requirements, written so they hold without customers, numbers or prices (none exist yet).

1. **Name the alternative in his words, once, early.** For example: "Today the day's report is WhatsApp photos, voice notes and an Excel sheet someone writes at night." Do not mock it; it works, and he built it. (C6 and G6 already lean this way.)
2. **Show the result side by side.** On the left, a busy WhatsApp group screenshot (invented site, invented names). On the right, the clean, signed one-page PDF. This is the single strongest visual for this buyer, and no competitor in the region shows it. (Inference)
3. **"Keep WhatsApp."** Say the PDF lands in the group he already uses. Opteam owns "turn WhatsApp into reports"; Klarable's line is "the report arrives where you already look". (K4)
4. **"It does not replace your accounting system."** One line: "Klarable Field records the site day. Your accountant keeps the system he has." This answers the ERP objection and avoids the crowded "من مكان واحد / one platform" claim (Tashyeed, Ishraf, Daftra, FITTING, Taqreer all use it).
5. **Beat Excel on effort, concretely.** Name the fields the engineer taps through (manpower, equipment, work done, photos, issues, tomorrow's plan, signature) and how long it takes, only once that time is measured in real use. Don't claim minutes before then.
6. **Beat Odoo add-ons on setup.** "No IT project. No partner. Your engineer opens a link on his phone." Only if true at launch.
7. **Do not lead with "same day" or "same evening" alone.** Taqnix ("the same day") and SiteDay ("the same evening") already say it. Lead with the reader and the artefact: **the owner's evening report, one per site, signed.**
8. **Price section without a price.** Say how pricing works (for example per site or per company, in local currency) only once decided. Until then, "We'll show you pricing in the demo" plus what the demo covers. The buyer's anchors are $5 Excel, $20 to $50 ERP and $32+ per user PlanRadar; whatever Klarable charges, frame it per site per month, not per user, if that is the model.
9. **Arabic, honestly.** The site is English only. If the PDF and the engineer's form work in Arabic at launch, say so plainly on the page ("Your engineers can fill the report in Arabic"), because no competitor's daily report is Arabic-first. If not, say nothing.
10. **A free sample report (PDF) with invented data**, labelled "Sample". It is the honest answer to the free-template culture: give the template-seeker something better than a blank sheet, and it is the asset G1 says the Arabic template page should be built around later.

---

## 8. Funding watch, 2025-26 (from Wamda's construction, contech and proptech tags)

All Strong unless marked; article dates as published by Wamda.

| Date | Company | Country | Deal | What it does | Moving into daily reports? |
|---|---|---|---|---|---|
| Jan 2025 | Opteam | UAE (and Waterloo) | Pre-seed, led by Plus VC | AI project controls; WhatsApp to daily reports (K4) | **Yes, already there** |
| Feb 2025 | BRKZ | KSA | $17M Series A | Materials procurement | No |
| Feb 2025 | Buildnow | KSA | $9.7M, led by STV | Buy-now-pay-later for building materials (site H1: "اشترِ موادك الآن وادفع لاحقًا") | No |
| Apr 2025 | TruBuild | KSA | $1M seed | Procurement intelligence | No |
| May 2025 | WakeCap | KSA / UAE | $28M Series A, led by UP.Partners, with Graphene Ventures | "sensor-powered project intelligence and controls platform"; workforce, safety, productivity and "progress tracking" | No daily reports mentioned; big-project sensing (Medium) |
| Sep 2025 | Fitting | KSA | $500K pre-seed | Materials platform | No |
| Oct 2025 | BRKZ | KSA | $30M debt, Stride Ventures | Procurement | No |
| Nov 2025 | Builtop | KSA | $11M, led by TAM Capital | "digital procurement startup", "pay-later" trade credit for contractors and suppliers; site H1 "كل ما يحتاجه مشروعك... في منصة واحدة" | No (Medium) |
| Nov 2025 | Buildroid AI | US, piloting in UAE | $2M pre-seed, led by Tim Draper | BIM plus digital-twin robotics; block-laying robot piloted "on live job sites in the UAE" | No (Medium) |
| Nov 2025 | WakeCap acquires Trackfy | Latin America | Acquisition | Workforce tracking | No |
| Jun 2026 | WakeCap acquires Frontline | Singapore | Acquisition | AI planning; WakeCap calls the result "an integrated intelligence platform that links project plans with real-time field execution data" | Closer to field data, but for giga-projects (Medium) |
| Jul 2026 | Kuadra | Egypt | Undisclosed, led by Edafa Venture Capital | Tender analysis, spec extraction, procurement, work packages, bid evaluation; founded 2025 by Ahmed Salem | No; Wamda's headline says "construction management", the body describes tendering (Medium) |
| Aug 2026 | Fitting | KSA | $1.1M seed | Materials | No |
| Sep 2026 | BRKZ | KSA | $31M | "AI-powered construction procurement" | No |
| Oct 2026 | Project Suppliers | KSA | $1M pre-seed, angels | Supplier and buyer platform; RFQ tracking "and generate reports"; cash-flow tools for construction and MEP suppliers | No (Medium) |
| 2024, for context | Tenderd | UAE | $30M Series A (Jun 2024), led by A.P. Moller Holding | "AI-Powered Fleet and Equipment Management Software" | No, but relevant to equipment-rental buyers |
| Oct 2024, for context | Ayen acquires Elmawkaa | KSA buys Egypt | Seven-figure SAR deal | Elmawkaa's materials-quotation marketplace folded into Ayen's property inspection and appraisal platform | No; explains K4's finding that elmawkaa.com no longer resolves |

**Reading (Inference).** Two years of Gulf contech money went to procurement and materials credit (about seven deals), giga-project sensing and planning (WakeCap and its two acquisitions), robotics and equipment. **Nobody funded in 2025-26 besides Opteam sells the daily site report, and nobody targets the SME owner.** The most likely future entrant is **WakeCap moving down-market** (it now owns planning plus field data) or **Opteam adding a PDF owner report**. Neither is visible today. Kuadra is the Egyptian name to watch, because Wamda already calls it "construction management". MAGNiTT and Crunchbase News were not checked (blocked or needing search).

---

## 9. Brand scores (1 to 5)

Scale as in K4: 1 = template, generic, unclear; 5 = crafted, specific, consistent, trustworthy at first glance. Judged from markup and copy only, no screenshots. (Inference)

| Product | Score | Why |
|---|---|---|
| Dopay | 3.5 | Plain, confident Egyptian Arabic; clear job; real app with 50K+ installs. Not our category. |
| Builtop | 3 | Clean Arabic site, funded; generic "one platform" headline. |
| Taqnix (Odoo module) | 2.5 | Most field-literate copy found in the long tail; no brand outside the Odoo store. |
| Tenderd | 3.5 | Polished, awards, FAQ; enterprise and English only. |
| Taqreer | 2 | Generic field-service SaaS template, "all in one platform", anonymous "trusted by". |
| Barakat (Odoo module) | 2 | Clear fields, Arabic keywords; no PDF, author site is an AI artifact page. |
| Ishraf | 1.5 | Anonymous, no price, no proof, error text on load. |
| Probuse and other Indian Odoo vendors | 1.5 | Keyword-stuffed titles ("Construction Daily Logs - Site Logbook, Project Daily Activity & Reporting"), template listings. |
| Officena cracked-software posts, Khamsat gigs | n/a | Channels, not brands. |

**The bar in the Arabic long tail is low.** The best small products (Taqnix, Dopay) win on specific, plain copy, not on design. A crafted, specific Klarable site would be the best-looking product in this lane by a wide margin. (Inference)

---

## 10. What is still open, and how to close it

1. **Run the keyword queries** (needs a fresh search budget; ask Omar to send a follow-up or raise `CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION`). In this order: `نموذج تقرير يومي موقع انشائي excel`, `تقرير يومي مهندس موقع`, `تطبيق تقرير يومي للموقع`, `برنامج تقارير يومية للمواقع`, `برنامج متابعة مواقع المقاولات`, `تقرير انجاز يومي`, `daily site report app Egypt`, `daily report app Saudi construction`, `construction daily report app UAE`, `site diary app Qatar`. Record the top 10, the video and image packs and any AI Overview. G1 section 5 has the full protocol.
2. **Google Play store search** in the Egypt, Saudi and UAE stores (`hl=ar`) for: تقرير يومي, يومية الموقع, مستخلصات, مقاولات, مهندس موقع, site diary, daily report construction. Record installs, rating, last update and developer country for every construction hit. This is the one check most likely to change section 1.
3. **YouTube**: find the top three Arabic channels for "تقرير يومي مهندس موقع" and "مستخلصات"; record subscribers and the view count of the top daily-report video. These are the template-seller audiences the brief asked about, and potential partners for a free sample report.
4. **Telegram**: public channels sharing Excel templates for site engineers (t.me/s/ pages are readable once names are known).
5. **Facebook groups** (مهندسين مواقع, مكاتب فنية): biggest Egyptian site-engineer groups and what they share. Needs a logged-in browser; ask Omar.
6. **Muqawil (Saudi Contractors Authority)**: check by hand whether it offers any free reporting tool to registered contractors. Cloudflare blocked both tools again.
7. **Kuadra**: find its site once it launches; watch for any field or daily-report feature.
8. **MAGNiTT and Crunchbase News**: one pass for 2025-26 MENA contech once search is back.

---

## 11. Sources

All fetched 4 December 2026.

**Regional products**
- Ishraf: https://ishraf.app
- Taqrir: https://taqrir.app
- Taqreer: https://taqreer.app (and its app bundle /assets/index-DGS3k5bl.js)
- Taqnix: https://taqnix.com
- Code Experts: https://www.code-experts.co
- Builtop: https://builtop.com
- Buildnow: https://buildnow.sa
- Tenderd: https://tenderd.com
- Dopay: https://dopay.com
- Daftra contracting page: https://www.daftra.com/برنامج-إدارة-شركات-المقاولات/
- Microtec: https://www.microtec.com.sa
- Mezan: https://mezan.sa
- Jisr: https://www.jisr.net
- Konn Technologies: https://konn.tech
- WakeCap: https://wakecap.com

**Odoo Apps store** (category pages https://apps.odoo.com/apps/modules/category/Industries/browse and https://apps.odoo.com/apps/modules/category/Project/browse, all pages)
- https://apps.odoo.com/apps/modules/20.0/taqnix_construction_jobsite
- https://apps.odoo.com/apps/modules/17.0/codex_project_site_monitoring
- https://apps.odoo.com/apps/modules/19.0/barakat_site_daily_log
- https://apps.odoo.com/apps/modules/20.0/tx_site_daily_report
- https://apps.odoo.com/apps/modules/19.0/bithost_construction_site_execution
- https://apps.odoo.com/apps/modules/18.0/awosite_fieldlog_studio
- https://apps.odoo.com/apps/modules/20.0/construction_daily_logs
- https://apps.odoo.com/apps/modules/20.0/construction_daily_site_log_diary_solution
- https://apps.odoo.com/apps/modules/20.0/cerevantix_construction_daily_logs
- https://apps.odoo.com/apps/modules/19.0/emy_site_diary
- https://apps.odoo.com/apps/modules/20.0/aminitech_construction_site
- https://apps.odoo.com/apps/modules/19.0/ng_construction_site
- https://apps.odoo.com/apps/modules/20.0/ii_daily_progress_report
- https://apps.odoo.com/apps/modules/20.0/kx_project_daily_log
- https://apps.odoo.com/apps/modules/20.0/fidic_construction_engine
- https://apps.odoo.com/apps/modules/20.0/construction_ipc_payment_certificate_solution

**Google Play** (app pages)
- https://play.google.com/store/apps/details?id=com.daftra.app
- https://play.google.com/store/apps/details?id=com.izam.attendance_mobile
- https://play.google.com/store/apps/details?id=com.enerpize.app
- https://play.google.com/store/apps/details?id=ess.android
- https://play.google.com/store/apps/details?id=com.dopay.retail
- https://play.google.com/store/apps/details?id=com.dopay.business
- https://play.google.com/store/apps/details?id=com.odoo.mobile
- https://play.google.com/store/apps/details?id=com.zoho.projects
- https://play.google.com/store/apps/details?id=com.defectradar
- https://play.google.com/store/apps/details?id=net.fieldwire.app
- https://play.google.com/store/apps/details?id=com.procore.activities
- https://play.google.com/store/apps/details?id=com.raken
- https://play.google.com/store/apps/details?id=com.safetyculture.iauditor

**Excel and freelancer channel**
- Khamsat categories: https://khamsat.com/engineering/quantity-surveying , https://khamsat.com/data/data-dashboards ; gigs https://khamsat.com/engineering/quantity-surveying/4507863 , https://khamsat.com/business/data-dashboards/4514049 , https://khamsat.com/business/data-dashboards/4350628
- Officena forum index: https://www.officena.net/ib/
- Officena thread: https://www.officena.net/ib/topic/121667-برنامج-حسابات-شركات-المقاولات-المتكامل-the-fastest-2023-مع-الكراك/

**Funding (Wamda)**
- Tag pages: https://www.wamda.com/tag/construction , https://www.wamda.com/tag/contech , https://www.wamda.com/tag/proptech
- https://www.wamda.com/2025/01/uae-based-contech-opteam-raises-pre-seed-round-led-plus-vc
- https://www.wamda.com/2025/02/brkz-closes-17-million-series-a-bolster-presence-saudi-arabia
- https://www.wamda.com/2025/02/buildnow-secures-9-7-million-investment-led-stv
- https://www.wamda.com/2025/04/saudi-contech-trubuild-secures-1-million-seed-round
- https://www.wamda.com/2025/05/wakecap-closes-28-million-investment-expand-ai-driven-construction-solutions
- https://www.wamda.com/2025/09/saudi-contech-fitting-raises-500000-pre-seed-digitise
- https://www.wamda.com/2025/10/saudi-arabia-brkz-lands-30-million-debt-stride-ventures
- https://www.wamda.com/2025/11/tam-capital-leads-11-million-round-saudi-construction-fintech-builtop
- https://www.wamda.com/2025/11/buildroid-emerges-stealth-2-million-pre-seed-investment
- https://www.wamda.com/2025/11/wakecap-acquires-trackfy-expand-latin-america
- https://www.wamda.com/2026/06/wakecap-acquires-frontline-builds-end-end-construction-intelligence-platform
- https://www.wamda.com/2026/07/kuadra-raises-funding-expand-ai-powered-construction-management
- https://www.wamda.com/2026/08/saudi-contech-fitting-raises-1-1-million-seed-fuel-expansion
- https://www.wamda.com/2026/09/brkz-secures-31-million-scale-ai-powered-construction-procurement
- https://www.wamda.com/2026/10/saudi-project-suppliers-raises-1-million-pre-seed
- https://www.wamda.com/2024/06/tenderd-secures-30-million-series-a-led-ap-moller
- https://www.wamda.com/2024/10/ayen-acquires-elmawkaa-seven-figure-deal
- https://www.wamda.com/2021/10/meet-konn-technologies-jordanian-startup-bringing-innovation-construction
- https://www.wamda.com/2024/01/omani-contech-innotech-wins-500000-beban-tv

**Repo files used**: `docs/landing/research/competitors/k4-mena.md`, `k6-reviews-mining.md`, `g3-reviews-forums.md`, `docs/landing/research/seo/g1-search-demand-serp.md`, `brand/platform.md`, `brand/discovery/insights.md`.
