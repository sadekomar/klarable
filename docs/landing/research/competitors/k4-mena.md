# K4. MENA, Egypt and Gulf players: who is already here, what they say, how strong they look

Track: local and regional construction software and contech in Egypt, Saudi Arabia, the UAE and the wider Gulf, plus the global tools that sell here in Arabic.
Fetched: 4 December 2026. Quotes are copied from the live pages on that date unless marked otherwise.

## How this was gathered, and its limits

- **No web search was available.** The shared search budget for this run (200 calls) was already used up when this track started. I did not query any search engine, store search or proxy. So I could not run the Arabic queries the brief asked for (تقرير يومي للموقع, برنامج إدارة مشاريع مقاولات, تطبيق تقارير المواقع) and I cannot say who ranks for them. Treat every "who owns this keyword" line below as untested.
- Instead I worked from (a) the vendor list already in `brand/research/06-market-culture.md` and `brand/discovery/insights.md`, (b) vendors I knew, and (c) direct probes of likely domains (about 120 URLs). Each hit was read straight from the vendor's own site: raw HTML via curl for titles, H1/H2, `lang`, JSON-LD and prices, and WebFetch (a small-model summariser) for longer page reads.
- This means the list is **not exhaustive**. Small Arabic-only apps that live mainly on Google Play, Facebook or WhatsApp catalogues are almost certainly missing. A follow-up with search is needed (see section 9).
- I read text and markup only, no screenshots. Visual judgements are limited to what the markup shows (site builder, structure, placeholders).

Evidence key: **Strong** = copied from raw HTML or JSON-LD. **Medium** = read through WebFetch's summariser. **Inference** = my judgement. **Unverified** = could not confirm.

---

## 1. The short version

1. **The closest regional competitor is Opteam (Dubai/Waterloo).** Its H1 is literally "Turn your WhatsApp chats into → daily reports". It sells to big GCC contractors with Primavera P6 (logos: ALEC, Dar, Al Ghurair, DAMAC, Dutco). It is project-controls software for planners, not a daily-report tool for a mid-size owner. But it has taken the plainest version of our promise, and it has taken WhatsApp. (Strong)
2. **PlanRadar is the only global field tool that is properly in Arabic and publicly priced here.** UAE and KSA sites in Arabic, $32 / $107 / $159 per user per month. Its global and Arabic headline is "Clarity at every step & quality in every outcome with AI" / "وضوح في كل خطوة". **That collides head-on with the "klar = clear" idea.** Klarable should not lead with "clarity" as a bare word. (Strong)
3. **In Egypt the real competitor is still "ERP with a contracting module", not a field app.** Daftra, Onyx Pro (Ultimate Solutions), Al Ameen, Edara and Odoo-through-partners all sell BOQ, مستخلصات (payment certificates) and project costing. None of them sells the daily site report. One Cairo Odoo partner, RWAD, lists 17 of its 28 Odoo references under "Construction & Renovation". (Strong / Medium)
4. **Nobody found sells "the owner gets a clean PDF of every site, every evening" to mid-size Egyptian or Gulf contractors.** The regional money has gone to procurement (BRKZ $31M, Fitting, TruBuild, Kuadra, ProTenders), workforce sensing (WakeCap) and tendering. Daily reporting for the SME owner is open. (Inference, from what was found; search would be needed to be sure.)
5. **Brand bar in the region is low to medium.** Arabic-native sites are text-heavy, template-built (Wix, WordPress/Elementor), with placeholder counters ("0%", "+0k") and English strings left on Arabic pages. Only WakeCap, ProTenders, TruBuild and Opteam read as crafted, and all four are English-first. **A bilingual-ready, crafted, specific site would stand out quickly.** (Inference)
6. **Local proof is thin even for the big players.** PlanRadar's Arabic site carries 12 case studies, all European (Austria, Germany, Croatia, Poland, Switzerland). Of its 7 customer stories, one is Expo 2020 and one is Shapoorji Pallonji. Klarable will also have no proof at launch; nobody else has much either. (Strong)

---

## 2. Map of the field

| Group | Players found | Sell daily site reports? | Arabic? | Public price? |
|---|---|---|---|---|
| A. Regional field / project-controls software | Opteam | Yes, via WhatsApp | Arabic page (older copy); AI answers "in your own language, Arabic included" | No ($0 "Offer" in schema, free trial) |
| B. Global field tools selling in the region in Arabic | PlanRadar, Oracle Aconex | PlanRadar: "site diary" (السجلات الرقمية). Aconex: site app inside a huge platform | Yes (both) | PlanRadar yes; Aconex no |
| C. Global field tools selling here in English | Procore (en-ae), Novade, Dalux, Asite, Buildots, HammerTech, Nomitech, RIB (Candy) | Procore, Novade, Dalux yes | No Arabic site found | Mostly no (see K1) |
| D. Arabic-native ERP / accounting with a contracting module | Daftra, Onyx Pro (Ultimate Solutions), Al Ameen ERP, Edara, Tashyeed, Odoo via partners (RWAD, Devurate), ERPNext via partners (ERPGulf), Zoho Projects (Arabic) | No (BOQ, payment certificates, costing, attendance) | Yes | Daftra, Tashyeed yes; others quote |
| E. Regional contech next door (not daily reports) | WakeCap, TruBuild, ProTenders, Procurified, BRKZ, Fitting, Sabbar, Kuadra, Elmawkaa, zBuilder, Muqawil (Saudi Contractors Authority) | No | Mixed | ProTenders yes |

---

## 3. Group A: Opteam, the one to watch

Site: https://opteam.ai/ (WordPress). Evidence Strong unless marked.

- `<title>`: "Opteam - Construction Project Management Software"
- H1: "Turn your WhatsApp chats into → daily reports"
- H2s: "Connect your schedule. Opteam does the daily updating." / "The tools a project controls team uses every week." / "What project teams say about Opteam."
- JSON-LD `SoftwareApplication` description: "AI project controls software for construction. Opteam connects to Primavera P6, checks the schedule around the clock and collects field progress over WhatsApp." Offer price "0" USD (free trial; no pricing page, `/pricing/` returns 404).
- How-it-works H1: "Upload the schedule once. Opteam keeps it current." H2s include "Your team replies on WhatsApp. Opteam updates the plan.", "The evidence is built before the dispute.", "The weekly report chase ends in week one."
- About page H1: "Civil engineers who love AI." Founders story, "A father and son.": Ahmed Hegazy (CEO, "over a decade in global enterprise software") and Dr. Tarek Hegazy (University of Waterloo professor, "more than 20 years researching AI for engineering"). "2 Offices · Waterloo & Dubai". Customers "contractors, consultants and developers across the GCC".
- Values copy that overlaps ours: "Nothing new to learn on site. Foremen already use WhatsApp, so that's where Opteam asks for updates. There's no app to install and no training week."
- Proof (Medium): logos ALEC, Dar, Al Ghurair, DAMAC, Dutco; awards from Big 5 Global ("Startup winner of the year") and Step; testimonials with first name and initial only ("Kamel R., Main contractor, UAE"). Two stat counters rendered as "0" when read, one visible figure "25–30%" schedule compression.
- Arabic page `/ar/` (Strong): title "برنامج إدارة وتتبع مشاريع البناء المدعوم بالذكاء الاصطناعي - أوبتيم", H1 "حول بيانات مشاريعك الإنشائية لأداة ذكاء اصطناعي خاصة بشركتك". It is an older message (schedule health, delay claims) and keeps an English H2: "Trust By Over 100+ Big Companies and Freelance". So the Arabic site lags the English one.
- Funding (from `06`): pre-seed led by Plus VC, January 2025.

**What it means for Klarable (Inference).**
- Opteam's buyer is a planner or project-controls manager at a large contractor who already runs P6. Klarable's buyer is the owner or PM of a 20 to 300 person company who gets reports by WhatsApp photo and Excel. Different buyer, but a Google or AI-assistant query like "daily site report app UAE" could surface both.
- Opteam has claimed "WhatsApp → daily report" as its hook. Klarable should not try to out-WhatsApp it in the headline. Klarable's distinct, ownable promise is the **output and the reader**: one clean, signed PDF per site, every evening, for the owner, plus the engineer's 5-minute phone form. Say "the owner's evening report", not "AI project controls".
- Keep "works next to WhatsApp" as a reassurance line (share the PDF into the group), not the hook.
- Their founder-story page is good practice: real names, real credentials, an office city. Klarable can match this with Omar and Mohammed and "built inside two working companies".

---

## 4. Group B: global tools that speak Arabic here

### 4.1 PlanRadar (planradar.com/ae/, /sa/, /ae-en/, /sa-en/)

Austrian, WordPress with WPML. Evidence Strong unless marked.

- Arabic `<title>` (UAE and KSA identical): "منصة PlanRadar لإدارة مشاريع البناء والتشييد، وإدارة العقارات والمنشآت". `lang="ar-AE"` / `ar-SA`. Meta description claims "أكثر من 120,000 مستخدم" (120,000 users) while the page body (Medium) says "أكثر من 200.000 مستخدم في أكثر من 75 دولة". Two different user counts on one page.
- Arabic H1: "منصة إدارة مشاريع البناء والعقارات".
- Headline, Arabic: "وضوح في كل خطوة." English (global and ae-en): **"Clarity at every step & quality in every outcome with AI"**. Supporting line: "clarity and your project stays protected. Secure, compliant, and fully ISO certified."
- Site diary page (Arabic): title "سجلات رقمية لمواقع الإنشاءات لتقارير فعالة", H1 "السجلات الرقمية لمواقع الإنشاءات", H2 "رقمنة سير العمل في أقل من 10 دقائق!". Note the term: PlanRadar says **السجلات الرقمية / سجل الموقع** (digital site records/diary), not **التقرير اليومي** (daily report).
- Pricing (UAE page, USD, per user per month, Strong): **Basic $32** (max 1 user), **Starter $107**, **Pro $159** (up to 10 users each), Enterprise on quote. "Annual – Save more than 10%". Unlimited free subcontractor and watcher accounts. A **4% "innovation fee"** on annual fees is explained in the Arabic FAQ. Currencies offered: USD, EUR, GBP, AUD. No AED, SAR or EGP.
- Translation gaps on the Arabic pricing page: English strings left in place, for example "30 Digital Plans per user", "1 BIM-Model per user", "Your benefits when using a Starter package". On the site-diary page: "Middle East & Africa", "Sorry, region not found." (Strong)
- Arabic content depth: about 90 Arabic blog posts across six sitemaps, 71 pages, 12 case studies, 7 customer stories. All 12 case studies are European projects. Customer stories include "bewunder-expo2020" and "shapoorji-pallonji". Regional logos on home (Medium): Amana Steel Buildings, National Central Cooling (Tabreed). No Egyptian customer found. No `/eg/` site (it redirects to a Swedish page).
- CTAs: "تجربة مجانية لمدة 30 يومًا", "احجز عرضًا توضيحيًا".

**What it means (Inference).**
- PlanRadar sets the **price anchor** a Gulf buyer will meet: about $32 for one user, $107 to $159 per user for teams. For an Egyptian SME paying in pounds, per-user dollar pricing is a real barrier. Klarable can win on a per-site or per-company price in local currency (when there is one; none is published yet, and none should be invented).
- **"Clarity" is taken** at the top of the most visible Arabic-speaking competitor. Klarable's name already carries "klar"; the page should prove clarity with the artefact (the PDF, the dashboard) instead of saying the word. Flag this to the brand work (`brand/platform.md`, `brand/canon.md`): any line built on "clear/clarity" needs to be specific enough not to read as PlanRadar's.
- PlanRadar is a defect, snagging and inspection tool first. Its daily report is one feature among many. Klarable can be "the daily report, done properly" without fighting PlanRadar on breadth.

### 4.2 Oracle Aconex (oracle.com/ae-ar/construction-engineering/aconex/)

- Arabic title: "برنامج إدارة مشروعات البناء من Aconex | Oracle الإمارات العربية المتحدة"; H1 "إدارة البناء لدى Aconex من Oracle". H2s cover document register, tenders, contracts, and "تطبيق متكامل واحد لمواقع العمل" (one integrated app for job sites). The Saudi page is English only. (Strong)
- Megaproject document control; known on Gulf giga-projects (from `06`). Not a competitor for an SME owner, but it is the name a Gulf PM already knows. (Inference)

---

## 5. Group C: global tools selling here in English only

| Vendor | Regional signal found | Arabic? | Notes |
|---|---|---|---|
| Procore | `/en-ae` locale. H1 "Construction Project Management Software", H2 "Together, we can build it all", "The #1 end-to-end construction management solution". `/ar-ae` returns 404. | No | Strong. Full profile in K1. |
| Novade (Singapore) | Aramco logo on home (Medium). "Digitise site diaries, daily reports, and construction logs." Claims 25 countries, 25,000 sites, 250,000 users. Plans: Free, Standard, Premium, Enterprise. | No (selector lists EN, FR, DE, ID, ZH, JA) | Medium |
| Dalux (Denmark) | Free version, BIM-led. `/ar/` redirects to Danish. | No | Strong |
| Asite (UK) | Gulf presence known; `/ar` and `/middle-east` 404. | No | Strong for the 404s; presence is [K] |
| Buildots, HammerTech, Nomitech, RIB (Candy, ccssa.com now redirects to rib-software.com) | Known in Gulf projects (Inference); no Arabic pages found. | No | RIB redirect Strong |

Takeaway (Inference): for the global field leaders, Arabic is either missing or a partial translation. Nobody found is Arabic-first in a daily-report product. This matches `brand/discovery/insights.md` ("Nobody is Arabic-native").

---

## 6. Group D: Arabic-native business software with contracting modules

This is what an Egyptian owner is most likely to have been pitched already. Evidence Strong unless marked.

### 6.1 Daftra / دفترة (daftra.com), Egypt and Saudi

- Home title "نظام ERP متكامل", H1 "نظام ERP متكامل لإدارة أعمالك". Organization schema: Arabic and English, "حلول ... لأكثر من 50 نشاط" (50+ business types).
- Public prices in JSON-LD (annual billing, USD per month): **Basic $20, Advanced $41.25, Premium $50**.
- Contracting page `/برنامج-إدارة-شركات-المقاولات/`: title "برنامج إدارة شركات المقاولات - دفترة". H2s: "اعرف ربحك الحقيقي في كل مشروع" (know your real profit per project), "تحكم كامل في كميات وخصومات المستخلصات" (full control of payment-certificate quantities and deductions), "استقبل المناقصات وجهّز جداول الكميات" (receive tenders, prepare BOQs), "أصدر المستخلصات وتابع ما نُفّذ وما تبقّى", "مشاريعك تحت السيطرة من أول مناقصة لآخر مستخلص" (your projects under control from the first tender to the last certificate). An English H2 "Grow With Daftra" sits on the Arabic page.
- No site reports, daily reports or site-engineer mobile flow on that page (Medium). Proof: eight case studies, none from construction (Medium). Compliance badges for ZATCA, UAE FTA and Egyptian e-invoicing.
- CTA: "ابدأ الاستخدام مجانًا" (start free), repeated.
- Brand (Inference): the most polished Arabic-native SaaS site found. Fake-but-realistic SAR invoice UI on the home page. It owns the Arabic phrase "برنامج إدارة شركات المقاولات" in its title. It is a generalist, so the contracting page is one of 50.

### 6.2 Onyx Pro / Ultimate Solutions (ultimate-erp.com), Egypt (Giza)

- Title "ERPاونكس برو| Ultimate Solutions | مصر". "تأسست Ultimate Solutions عام1993م" (founded 1993). Built on Wix.
- ONYX ERP page (Medium): includes "نظام المشاريع و المستخلصات" (projects and payment certificates system); no site-report module. Oracle database. Branch flags for Saudi Arabia, Oman, Libya, Algeria, Kenya, Tanzania and others. Main CTA "طلب عرض سعر" (request a quote). No prices.
- Brand (Inference): legacy enterprise vendor look. Long-established and trusted through resellers, weak on the web.

### 6.3 Al Ameen ERP / برنامج Erp الأمين (alameensoft.com), Egypt

- Title "برنامج Erp الأمين - أفضل برنامج لإدارة الشركات الكبيرة". WordPress 7.0 + Elementor. FAQPage schema. CTA "طلب عرض سعر". No contracting page found by URL guess (404). (Strong)
- Brand (Inference): classic Egyptian desktop-ERP vendor web presence.

### 6.4 Edara / إدارة (getedara.com), Egypt (parent: EDRAK Software)

- Title "إدارة | نظام ERP سحابي متكامل لإدارة نشاطك التجاري". H1 "خبرة سنوات، بين يديك في أيام." Pricing page exists (Basic, Pro, Ultimate; "وفّر 20%" yearly) but figures render in JS and were not captured. No contracting module seen. Low relevance. (Strong for what is quoted)

### 6.5 Tashyeed / منصة تشييد (tashyeed.app), probably Saudi

- Title "نظام إدارة شركات المقاولات | منصة تشييد | Tashyeed". H1 "إدارة شركة مقاولاتك بذكاء واحترافية من مكان واحد" (manage your contracting company smartly and professionally from one place). Meta description calls it "بناء (Benaa): منصة SaaS عربية متكاملة لإدارة شركات المقاولات".
- Price (Strong): **Professional 249 ر.س per month** ("الأنسب لمعظم شركات المقاولات"), 14-day free trial. Saudi mobile number; no company name, CR or address shown.
- Claims "100% Arabic RTL", "16+ integrated modules", plus unlabelled numbers (24 projects, 318 clients, 92% collection rate) that look like demo data (Medium). No daily site report, no mobile app mentioned.
- Brand (Inference): a small new entrant. Shows that an Arabic-first contracting SaaS at around $66/month exists. Two names (Tashyeed, Benaa) on one page is a red flag for trust.

### 6.6 Odoo through partners (Egypt and KSA)

- Odoo's own "General Contractor" industry page: "Construction toolkit for General contractor", apps Project, Sales Timesheet, CRM, Invoicing, Purchase; "Join 28 million happy users"; 15-day trial. (Medium)
- **RWAD**, Cairo (rwad-erp.com): "RWAD is an Odoo Silver Partner in Cairo. We implement, customize and support Odoo ERP for contracting, real estate, manufacturing and trading companies." (Strong, meta description). Odoo partner page lists **28 references, 17 in Construction & Renovation**, and workflows for "tenders, BOQs, payment certificates, and project management"; client Golden Five. (Medium)
- **Devurate** (devurate.com): "ERP Implementation Egypt & Saudi Arabia — Odoo Solutions". Logos include "BGE" (possibly Builders Group Egypt, named in `06`; unverified). (Strong title; Medium logos)
- **ERPGulf** (erpgulf.com): "ERPNext for Saudi and UAE | ERPNext للسعودية والإمارات", ZATCA and FTA e-invoicing. (Strong)

### 6.7 Zoho Projects (Arabic)

- `zoho.com/ar/projects/` title "Zoho Projects | برنامج إدارة المشاريع الرائد لفِرق ديناميكية"; H1 "تم إنشاء برنامج إدارة المشاريع لزيادة الإنتاجية ولتحسين التعاون...". Generic project management with Gantt and timesheets, fully Arabic. (Strong) Not construction-specific.

**What group D means (Inference).**
- In Egypt, the office side (BOQ, مستخلصات, costing, accounting) is crowded and cheap. Klarable Field should not pitch "manage your contracting company" or "from one place / من مكان واحد": three vendors already say that.
- None of them covers the site day. That is the gap: "what happened on site today", captured by the engineer, delivered to the owner. Klarable can position as the piece that **feeds** the ERP or Excel the company already has, not as another ERP.
- On the landing page, a short "Works with what you already use: Excel, your ERP, WhatsApp" line answers the obvious owner objection, without naming vendors.

---

## 7. Group E: regional contech next door

None of these sells daily site reports. They matter because they set the regional design bar, the investor story, and the words buyers hear.

| Company | Country | What it does (their words) | Language | Brand read | Evidence |
|---|---|---|---|---|---|
| WakeCap | KSA / UAE / USA | H1 "Six source systems. One source of truth." Sensor-based workforce and site intelligence. Case studies: Aramco Jafurah, BESIX, NEOM Oxagon ("SAR 8B+ in projected savings"). Offices Al Khobar, Dubai, San Francisco. "Aramco Approved Vendor", "Local Data Hosting". | English only | Strong, enterprise, crafted (Next.js) | Strong (H1), Medium (rest) |
| TruBuild | KSA (Gulf backers) | `<title>` "TruBuild \| Enterprise Procurement Intelligence"; H1 "Faster decisions. Predictable outcomes." ISO 27001, Deloitte Fast 50 ME Rising Star 2025, Google for Startups MENA 2026. Backers incl. Wa'ed (Aramco), DAR Ventures, Roshn. | English | Crafted, enterprise | Strong / Medium |
| ProTenders | UAE / GCC | H1 "Cities get built on ProTenders." Tendering platform. Public price: Pro from **$2,200/month for 5 projects**, billed yearly; "Bidding is always free." Logos DAMAC, ADCE, REEM Readymix. FAQPage schema. | English | Strong, confident copy | Strong / Medium |
| Procurified | UAE | "Helping automate bid exchange between Buyers, Sellers & Manufacturers in Construction." Empty `<title>`. | English | Weak | Strong |
| BRKZ / بركز | KSA | Arabic title "متجر مواد بناء ومعدات التشييد في السعودية..." Materials marketplace with deferred payment. $31M incl. $13M Series B (Sep 2026, from `06`). LocalBusiness and AggregateRating schema. | Arabic first | Commerce-grade | Strong |
| FITTING | KSA | H1 "منصة واحدة لكل مادة بناء تحتاجها" (one platform for every building material). "موثوق من +500 مورّد ومصنّع". Counters render "0%" and "+0k" (unfilled). | Arabic | Clean Next.js, but placeholder numbers | Strong / Medium |
| Sabbar / صبّار | KSA | H1 "المنصة المحلية الرائدة للتوظيف في السعودية". Workforce marketplace, "أكثر من مليون باحث عن عمل". | Arabic | Polished (Webflow + Next) | Strong |
| Kuadra | Egypt | AI for tenders and procurement; "Egypt's first unified AI-powered platform..."; founder Ahmed Salem; Edafa-led round (Jul 2026). **No website found** (kuadra.ai, .com, .net, .co, .app belong to unrelated companies). | n/a | Pre-launch | Medium (Wamda, Daily News Egypt) |
| Elmawkaa | Egypt | Materials quotation marketplace, Flat6Labs seed 2021, claimed 1,000+ suppliers, 4,500+ contractors, $1M+ GMV. **elmawkaa.com does not resolve today.** Likely dormant or renamed. | n/a | n/a | Medium (Wamda 2021); Strong for DNS failure |
| zBuilder | Egypt | BIM and AI construction management (directory listing, from `06`). zbuilder.com returns an empty page. | n/a | n/a | Unverified |
| Muqawil / مقاول | KSA (Saudi Contractors Authority) | Government contractor registry and services. Site blocked by Cloudflare to both tools. | Arabic | Government | Unverified |
| Makers (Flat6Labs) | Egypt | Contech pre-accelerator with SIAC and Dar Al-Handasah. Page live. | English | n/a | Strong (page exists) |

Pattern (Inference): regional VC money in contech has gone to **procurement and materials** (BRKZ, Fitting, TruBuild, Kuadra, ProTenders, Procurified, Elmawkaa) and to **giga-project sensing** (WakeCap). The daily operating record of an SME contractor has no regional champion.

---

## 8. Patterns across the region, and what Klarable should do with them

### 8.1 Words and claims already taken here

| Taken by | Line | Do instead (Inference) |
|---|---|---|
| PlanRadar | "Clarity at every step" / "وضوح في كل خطوة" | Show clarity with the artefact: the evening PDF, a real-looking report page. Avoid "clarity" as the headline noun. |
| Opteam | "Turn your WhatsApp chats into daily reports"; "no app to install" | Lead with the owner's evening report. Keep WhatsApp as a sharing detail. Do not claim "no app". |
| Tashyeed, Daftra, FITTING, Aconex | "من مكان واحد" / "منصة واحدة" / "one platform" / "one place" | Avoid "one platform" and "all-in-one". Klarable Field does one job. |
| WakeCap, TruBuild | "One source of truth", "Predictable outcomes" | Avoid enterprise abstractions. Use site words: manpower, equipment, work done, photos, issues, tomorrow. |
| Opteam, TruBuild, Kuadra, PlanRadar | "AI-powered", "AI project controls" | Don't lead with AI (already a cliché in `insights.md`). Mention it only where it does a visible job, if at all. |
| Procore | "#1" | Never claim rank. |

### 8.2 Proof

- Every regional player leans on big logos (ALEC, DAMAC, Aramco, NEOM) or on numbers. Several show broken or placeholder numbers (FITTING "+0k", Opteam counters "0", PlanRadar 120,000 vs 200,000 on one page). (Strong)
- Klarable has no customers yet and must not invent any. The honest substitutes the region rarely uses (Inference): real founders with names and faces, "built inside two working contracting companies" (only once the code transfer and naming rules in the repo CLAUDE.md allow saying so), a real sample report built from invented data and clearly labelled as a sample, and a plain "what happens in the 30-minute demo".

### 8.3 Language and SEO (all Inference; rankings untested)

- The site is English-only by decision. That is fine for the Gulf, where every competitor above leads in English. It concedes Arabic search in Egypt to Daftra, Tashyeed and PlanRadar for now.
- Keyword ownership seen in titles: Daftra and Tashyeed own "برنامج/نظام إدارة شركات المقاولات" (contracting company management software). PlanRadar uses "السجلات الرقمية لمواقع الإنشاءات" (digital site records). **No vendor found uses "التقرير اليومي للموقع" (daily site report) in a title.** If search confirms that, it is the Arabic phrase to own when an Arabic page is added later.
- English terms to own now: "daily site report", "site daily report app", "construction daily report Egypt", "daily site report UAE / Saudi". In English, Opteam owns "WhatsApp daily reports"; PlanRadar says "site diary".
- Structured data is weak locally: only Daftra, ProTenders and Opteam publish useful `SoftwareApplication`, `Offer` or `FAQPage` schema. Clean `Organization`, `SoftwareApplication` and `FAQPage` markup on klarable.com would already be above the regional norm.

### 8.4 Price anchors a buyer may have seen (do not publish ours until real)

| Vendor | Price | Unit | Evidence |
|---|---|---|---|
| Daftra | $20 / $41.25 / $50 | per account per month, annual | Strong (JSON-LD) |
| Tashyeed | 249 SAR (about $66) | per company per month, "Professional" | Strong |
| PlanRadar | $32 (1 user) / $107 / $159 | per user per month, plus 4% innovation fee | Strong |
| ProTenders | from $2,200 | per month for 5 projects | Medium |
| Opteam, Onyx Pro, Al Ameen, Odoo partners, WakeCap, TruBuild, Aconex, Procore | quote only | | Strong |

### 8.5 Brand strength scores (Inference)

Scale 1 to 5: 1 = template site, generic, unclear; 5 = crafted, specific, consistent, trustworthy at first glance. Judged from markup and copy only, no screenshots.

| Vendor | Score | Why |
|---|---|---|
| WakeCap | 4 | Specific outcomes from named giga-projects, clear H1, offices listed, enterprise polish. English only. |
| ProTenders | 4 | Confident, concrete copy, public price, FAQ schema. |
| Opteam | 3.5 | Sharp H1 and founder story; weak proof (initials, zero counters), Arabic page out of date. |
| TruBuild | 3.5 | Polished, credible backers; no customers named, abstract message. |
| PlanRadar (Arabic) | 3 | Real localisation and pricing, but leftover English, European-only cases, two user counts. |
| Daftra | 3 | Best Arabic-native SaaS site; generalist; no construction proof. |
| BRKZ, Sabbar | 3 | Commerce-grade Arabic sites; not our category. |
| FITTING | 2.5 | Clean build; placeholder "0" counters hurt trust. |
| Tashyeed | 2 | Clear Arabic copy and price; two names, no company identity, demo-looking numbers. |
| Onyx Pro (Ultimate Solutions) | 2 | Long history, Wix site, quote-only, generic ERP. |
| Al Ameen, Edara | 2 | Template ERP sites; contracting not a focus. |
| Procurified | 1.5 | Empty `<title>`. |

**The gap Klarable can own (Inference):** no one in the region combines (a) one specific job (the daily site report), (b) the owner as the named reader, (c) a crafted, character-led, warm brand, and (d) Egypt-first understanding. The nearest on (a) is Opteam, built for big-contractor planners. The nearest on (c) is nobody.

---

## 9. What I could not do, and what to do next

1. **Run the Arabic and English searches** (تقرير يومي للموقع, برنامج إدارة مشاريع مقاولات, تطبيق تقارير المواقع, برنامج مستخلصات, "daily site report app Egypt", "construction software Saudi") on Google and Bing, and record the top 10 for each. Needed before any SEO claim. Blocked: search budget used up.
2. **Google Play sweep** for Arabic site-report and مستخلصات apps (installs, ratings, last update). Many Egyptian tools live only there. Not done (store search counts as search).
3. **Find Kuadra's site** and check zBuilder and Elmawkaa status (LinkedIn, Wamda follow-ups).
4. **Saudi Contractors Authority (Muqawil)** and Etimad: Cloudflare blocked both tools; check by hand whether Muqawil offers any project or reporting tools to registered contractors (that would be a free competitor in KSA).
5. **Odoo partner sweep**: count Egyptian Odoo partners with construction references (RWAD alone has 17). This sizes the "customised Odoo" competitor.
6. **Screenshots** of Opteam, PlanRadar /ae/, Daftra contracting page, WakeCap and Tashyeed for a visual benchmark board.
7. Brand team: review the "clarity" collision with PlanRadar before locking any headline or tagline that uses clear/clarity/وضوح.

## 10. Side note outside the track

- **SiteDay** (siteday.app, United States, by Fuorix): "Field production software for sitework contractors... A foreman logs crew, equipment hours, quantities and photos in under 90 seconds, offline. The owner sees every job against plan the same evening." (Strong, meta description). That is almost Klarable Field's promise in English, aimed at US 10 to 75 person sitework firms, with no self-serve signup and demo data only (Medium). Worth a look by whoever owns the global track (K1/K2), and another reason not to rely on "the owner sees it every evening" alone as a unique claim in English.

## Sources (all fetched 4 December 2026)

Regional field and project controls
- https://opteam.ai/ , https://opteam.ai/how-it-works/ , https://opteam.ai/about/ , https://opteam.ai/ar/

Global tools in Arabic
- https://www.planradar.com/ , https://www.planradar.com/ae/ , https://www.planradar.com/sa/ , https://www.planradar.com/ae-en/ , https://www.planradar.com/ae-en/pricing/ , https://www.planradar.com/ae/pricing/ , https://www.planradar.com/ae/product/site-diary/ , https://www.planradar.com/ae/sitemap_index.xml
- https://www.oracle.com/ae-ar/construction-engineering/aconex/ , https://www.oracle.com/sa/construction-engineering/aconex/

Global tools in English
- https://www.procore.com/en-ae , https://www.procore.com/en-ae/about , https://www.novade.net/en/ , https://www.dalux.com/ , https://www.asite.com/ , https://buildots.com/ , https://www.hammertech.com/en-us/ , https://www.nomitech.com/ , https://www.rib-software.com/en/

Arabic-native ERP and contracting
- https://www.daftra.com/ , https://www.daftra.com/برنامج-إدارة-شركات-المقاولات/
- https://www.ultimate-erp.com/ , https://www.ultimate-erp.com/onyxerp
- https://alameensoft.com/ , https://getedara.com/ , https://getedara.com/pricing.ar.html
- https://tashyeed.app/
- https://www.odoo.com/industries/construction/general-contractor , https://www.odoo.com/partners/rwad-16320234 , https://www.rwad-erp.com/ , https://devurate.com/ , https://app.erpgulf.com/en
- https://www.zoho.com/ar/projects/

Regional contech next door
- https://www.wakecap.com/ , https://trubuild.io/ , https://www.protenders.com/ , https://procurified.com/ , https://brkz.com/ar , https://brkz.com/en , https://fitting.sa/ , https://sabbar.com/ , https://flat6labs.com/program/makers-contech-entrepreneurship-innovation-program/
- https://www.wamda.com/en/2026/07/kuadra-raises-funding-expand-ai-powered-construction-management , https://www.dailynewsegypt.com/2026/07/12/kuadra-to-launch-first-unified-ai-platform-for-egypts-construction-sector/
- https://www.wamda.com/ar/2021/10/contech-startup-elmawkaa-raises-figure-seed-round
- Earlier funding facts reused from `brand/research/06-market-culture.md` (BRKZ, TruBuild, Fitting, Opteam, Procurified, ProTenders, zBuilder).

Side note
- https://siteday.app/

Checked and not relevant or dead: kuadra.ai / .com / .net / .co / .app (unrelated companies), elmawkaa.com (no DNS), zbuilder.com (empty), bunyan.sa (training company), mrkoon.com (no DNS), moqawil.app (Algerian invoicing), muqawil.org (blocked), qoyod.com (403 to curl).
