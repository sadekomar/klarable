# G10. Arabic search results and app stores: who owns Arabic demand for the daily site report

Track: fill the gap left by G8 and K4, where no Arabic query ever ran. Run G1's 16 Arabic queries (G1 table rows 29 to 44) plus variants. Record who ranks. Check Google Play and the App Store for Arabic daily-report apps. Pin down the words engineers really use. Say what this means for a future `/ar` page and for the English page copy.

Date: 4 December 2026. Read after `k4-mena.md` and `g8-mena-arabic-long-tail.md`. Nothing here repeats those files unless there is new data.

---

## 0. Read this first: the searches did not run again

- **I ran 6 Arabic searches. All 6 came back "budget used up".** The shared limit for this run is 200 web searches per turn, across every agent. Other tracks had already spent it before this one started. The 6 were: تقرير يومي موقع, تقرير يومي مهندس موقع, نموذج تقرير يومي, نموذج تقرير يومي موقع انشاءات, نموذج تقرير يومي excel, برنامج تقارير المواقع.
- The tool said not to get around the limit through other search engines, store search boxes, autocomplete endpoints or proxies. I followed that. **So this file still cannot say who ranks first for any Arabic phrase.** Any ranking statement below is marked as a prediction.
- This is the third track in a row to hit this wall (K4, G8, now G10). **Running this track needs a fresh turn with search budget, or a raised `CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION`.** Section 8 is a ready-to-run protocol for that turn. It should be the first thing done, before any other track uses search.

**What I did instead (direct navigation only, no search box):**

1. Read the **XML sitemaps** of Arabic business-software vendors (Daftra, PlanRadar `/ae/` and `/sa/`, Wafeq, Mezan, Jisr, Edara, Onyx, and others) and filtered every URL for daily-report, site and contracting words. A sitemap shows which Arabic phrases a vendor has built a page for. It does not show rank.
2. Read the pages that matched (titles, H1, H2, word counts).
3. Looked up **App Store** apps by their numeric ID through Apple's lookup API, in the Egypt, Saudi and UAE stores. This gives each app's UI languages, rating and rating count per country.
4. Read **Google Play** app pages by package ID in the Arabic locale for Egypt (`hl=ar&gl=EG`).
5. Read the **Arabic UI strings** of the one open-source Arabic daily-report app found (Taqnix, Saudi), and the Arabic text of a second Odoo daily-log module (Barakat). These are the best evidence of the words a regional vendor chose for each field.
6. Browsed the Officena project-management forum (20 listing pages, 140 threads) and the Mostaql and Khamsat engineering categories.

**Blocked:** Wuzzuf and Bayt job listings (bot wall; I wanted Arabic job ads for vocabulary). GitHub API for the Taqnix repo (not enabled for this session; raw files worked).

Evidence key (same as K4 and G8): **Strong** = copied from raw HTML, XML, JSON or a store record. **Medium** = read through WebFetch's summariser. **Inference** = my judgement. **Not observed** = could not check.

---

## 1. The short version

1. **Who ranks: still not observed.** No Arabic search ran. (See section 0.)
2. **Daftra is the one vendor known to have built a page for the exact phrase.** `daftra.com/templates/نموذج-تقرير-يومي-لمهندس-الموقع`, title "نموذج تقرير يومي لمهندس الموقع Word - Docs - PDF", published 23 November 2025. It is a free download (no sign-up shown) with a call to action to Daftra's contracting software: "اشترك الآن في دفترة وتابع أداء المهندسين بكل سهولة". It sits in a library of **328 Arabic template pages**, next to "نموذج مستخلص مقاولات", "نموذج عرض سعر مقاولات" and "نموذج حساب تكلفة مشروع المقاولات". (Strong; publish date Medium.) **Prediction:** this page is one of the strongest vendor results for "نموذج تقرير يومي" phrases today. Daftra is an Egyptian accounting app with 500K+ Play installs. It is using the template-download play that G1 and G8 recommended for Klarable's first `/ar` page, and it already does it in Klarable's exact phrase. (Inference)
3. **PlanRadar now uses "التقارير اليومية" in Arabic, but not in its product title.** A UAE Arabic blog post has H1 "سجلات الموقع الرقمية: القضاء على فجوات التقارير اليومية في مشاريع البناء" (8 uses of "التقارير اليومية"). Its report-templates page has an H2 "سجلات الموقع والتقارير اليومية". The product page is still titled around "سجلات" (records). This corrects G1 a little: G1 said PlanRadar never says "daily report" in Arabic. It does, in a blog post and one H2. It still never says the singular "تقرير يومي" in a title. (Strong)
4. **No Arabic-first daily-report app was found on either store**, but the stores were not searched (section 0). Of the global field apps checked on the App Store, **only PlanRadar lists Arabic as an app language** (26 languages). Fieldwire, Procore, Raken, Novade and Buildertrend do not list Arabic, although their Play listings show Arabic text that may be Google's automatic translation. (Strong for App Store; Inference on Play)
5. **The iOS market for these apps in the region is tiny in ratings.** PlanRadar has 37 ratings in the Egypt App Store, 25 in Saudi, 27 in the UAE. Fieldwire has 2, 8 and 18; Procore 5, 9 and 17. Daftra, an accounting app, has 286 in Saudi alone. (Strong) Android is the main phone platform for site engineers in Egypt. That is a common claim, not checked here.
6. **Two Arabic word traps are now verified.**
   - **"يومية" alone means the accounting journal** to most Arabic business software: Daftra has "دفتر اليومية", "قيد اليومية", "نموذج يومية خزينة" and "نموذج يومية مخازن". A page that says only "يومية" will be read as accounting. (Strong)
   - **"الموقع" alone also means "the website".** The Officena forum files its downloads under "مكتبة الموقع" (the site's library). "تقرير يومي موقع" can read as "website daily report". Engineers make it clear with "مهندس الموقع", "موقع العمل" or "موقع البناء". (Strong for usage; Inference for the effect on search)
7. **The words regional vendors chose for the form are now on record** (section 5). The Saudi Taqnix app's Arabic UI calls the whole thing "تقارير الموقع اليومية" and the list screen "السجلات اليومية". It calls a filled day a "وردية" (shift), with "إرسال الوردية" as the submit button. The Barakat Odoo module lists its own search keywords as "يومية الموقع، تقرير يومي، سجل انشاءات، طقس، عمالة، معدات، سلامة، تقدم العمل، مقاولات". (Strong)
8. **What this means:** the Arabic phrase "تقرير يومي لمهندس الموقع" is not empty. An Egyptian vendor with a strong domain already owns a page built for it. Klarable's future `/ar` page cannot win only by being first. It has to be **the best answer**: a better template (Excel and PDF, filled sample, the full field list), plus the thing Daftra's page cannot show, which is the finished evening PDF the owner receives. (Inference)

---

## 2. G1's 16 Arabic queries: status

All 16 are **Not observed** for rank. The "Known pages built for it" column lists pages found by sitemap, not by search. G1's predicted result types are kept for the next run to test.

| G1 # | Query | G1 prediction | Known pages built for this phrase (found by sitemap) |
|---|---|---|---|
| 29 | تقرير يومي موقع | forums, Scribd, uploads, video | none exact |
| 30 | تقرير يومي مهندس موقع | YouTube, forums | **Daftra template page** (exact phrase, "لمهندس الموقع") |
| 31 | نموذج تقرير يومي | generic templates | Daftra "نموذج تقرير عمل يومي" (work report, not construction); Daftra "نموذج تقرير مبيعات يومي" |
| 32 | نموذج تقرير يومي موقع انشاءات | templates, forums, video | Daftra site-engineer template is the nearest |
| 33 | نموذج تقرير يومي excel | templates, video | Daftra's site-engineer page offers Word, Docs, PDF; **no Excel** (Medium). Daftra's work-report page offers Excel |
| 34 | برنامج تقارير المواقع | PlanRadar Arabic, forums | PlanRadar "تقارير رقمية للمشروع" product page |
| 35 | برنامج تقرير يومي للمواقع | software, video | none exact |
| 36 | تطبيق تقرير يومي | generic apps | none exact |
| 37 | التقرير اليومي للموقع | forums, templates, blogs | PlanRadar blog (uses "التقارير اليومية") |
| 38 | كيفية كتابة تقرير يومي لمهندس الموقع | video, blogs | Daftra template page has H2 "كيفية عمل نموذج تقرير يومي لمهندس الموقع؟" |
| 39 | تقرير العمالة اليومي | templates | Daftra "نموذج كشف حضور وغياب يومي" (attendance) is the nearest |
| 40 | يومية الموقع | forums, mixed meanings | Barakat Odoo module uses it as a keyword. **Trap:** "يومية" means journal in accounting (section 5) |
| 41 | سجل الموقع اليومي | forums, PlanRadar | PlanRadar "سجلات الموقع"; Taqnix "السجلات اليومية" |
| 42 | تقرير انجاز يومي | templates, Gulf usage | none found |
| 43 | برنامج ادارة مشاريع المقاولات | local ERPs, ads | Daftra "برنامج إدارة شركات المقاولات" and hub "إدارة مشاريع المقاولات"; Mezan "أفضل برنامج محاسبي لقطاع المقاولات"; Wafeq "محاسبة المقاولات" |
| 44 | مستخلص مقاول | blogs, templates, video | Daftra hub "مستخلص مقاولات" and template "نموذج مستخلص مقاولات"; Wafeq article on مستخلصات and e-invoicing |

The variants named in the brief were not run either: نموذج تقرير يومي موقع, تقرير يومي مهندس موقع excel, برنامج تقارير يومية للمقاولات, تطبيق متابعة المواقع الانشائية, plus Egyptian and Saudi phrasings. They are in the protocol in section 8.

---

## 3. Who is building for Arabic contractor demand (by sitemap and page reads)

This answers "who is trying to own it", not "who ranks". All Strong unless marked.

### 3.1 Daftra (Egypt; IZAM): the content leader

- Sitemaps: 328 template pages, 358 "hub" articles, 110 glossary entries, 18 calculators, 267 main pages (Arabic). English twins exist for templates, hub and glossary.
- Contractor and site pages found: templates "نموذج تقرير يومي لمهندس الموقع", "نموذج مستخلص مقاولات", "نموذج عرض سعر مقاولات", "نموذج حساب تكلفة مشروع المقاولات", "excel برنامج محاسبة مقاولات", "نموذج شهادة خبرة مهندس". Hubs "مستخلص مقاولات", "محاسبة المقاولات", "إدارة مشاريع المقاولات", "دراسة العطاءات عقود المقاولات", "خصم ضمان الأعمال", "أفضل برنامج محاسبة لشركات المقاولات". Product pages for contracting companies, equipment rental companies and landscaping.
- **The site-engineer template page:**
  - Title "نموذج تقرير يومي لمهندس الموقع Word - Docs - PDF". H1 the same phrase. H2s: "ما هو...؟", "ما أهمية...؟", "ما عناصر...؟", "كيفية عمل...؟", "كيف يُستخدم...؟", "من المستفيدين من...؟". This is a plain question ladder, built for search and AI answers.
  - Word counts on the page: "تقرير يومي" 10, "التقرير اليومي" 7, "مهندس الموقع" 19, "المعدات" 5.
  - Elements it lists (Medium): "تفاصيل المشروع", "الظروف الجوية", "الأعمال المنجزة", "الموارد المستخدمة", "عدد العمال", "التوقيعات". Six fields. **No photos, no issues, no tomorrow's plan.** Klarable Field's form is fuller.
  - Who it is for (Medium): "مالك المشروع", "المقاولون", "مدير مشروع البناء". The owner is named first.
  - Download: "حملها مجانًا من هنا" (free). Calls to action: "اشترك الآن في دفترة وتابع أداء المهندسين بكل سهولة", "سجل الآن مجانًا", and a link to "برنامج إدارة مشاريع المقاولات من دفترة". (Medium)
- **What it means (Inference).** Daftra's contracting software does not capture the site day (G8: its contracting page has zero "تقرير يومي"). The template is a lead magnet that sends a site-report searcher to an accounting product. That is a weak match between page and product. Klarable can make the same page and send the same searcher to a product that does the job. Still, Daftra's domain and its 328-page library mean Klarable should expect to compete with it, not to find the phrase empty.

### 3.2 PlanRadar (Austria): the only field-software vendor with Arabic pages for the term

- UAE Arabic sitemaps: 90 posts, 71 pages. Five URLs match report words.
- Blog "سجلات الموقع الرقمية في مشاريع البناء": H1 "سجلات الموقع الرقمية: القضاء على فجوات التقارير اليومية في مشاريع البناء". Meta description "...في القضاء على فجوات التقارير اليومية...". Counts: "التقارير اليومية" 8, "سجلات الموقع" 15, "يومية" 19.
- Blog "تقارير البناء: إنجاز مشاريع عالية الجودة تبعًا للجدول الزمني وفي حدود الميزانية": lists "التقارير اليومية" among report types.
- Product "نماذج التقارير الرقمية للبناء والمشاريع العقارية": H2 "سجلات الموقع والتقارير اليومية". Meta: "يُمكنك إنشاء سجل موقع البناء وتقارير العيوب...".
- Product "تقارير رقمية للمشروع: تقارير فورية من الموقع باستخدام PlanRadar".
- **What it means (Inference).** PlanRadar's Arabic team writes "سجلات الموقع" (site records) as the main term and "التقارير اليومية" (plural) as the secondary one. Both are translations from the English "site diary" and "daily reports". Neither uses the singular "التقرير اليومي لمهندس الموقع", the phrase an engineer would write on the document itself.

### 3.3 Arabic accounting SaaS in Saudi (Wafeq, Mezan): contractor accounting, not site reports

- Wafeq: "نموذج فاتورة مقاولات", "محاسبة المقاولات: التعريف والأهمية وأفضل الأدوات", and an article on مستخلصات المقاولات with e-invoicing and retentions under ZATCA (the Saudi tax authority).
- Mezan: feasibility-study articles for contracting companies (finishing works, electrical and plumbing, general contracting) and "أفضل برنامج محاسبي لقطاع المقاولات".
- Jisr, Edara, Onyx, Rewaa, Enerpize: no daily-report or site page found in the sitemaps read. Qoyod, Zoho Arabic and Tashyeed returned empty sitemaps.
- **What it means (Inference).** Arabic SaaS content in this space clusters around **money words** (مستخلص, فاتورة, محاسبة, دراسة جدوى). The **site-day words** (تقرير يومي, سجل الموقع) have one vendor page (Daftra) and one translated blog (PlanRadar). The field side of Arabic demand is far less contested than the office side.

### 3.4 Opteam Arabic page: unchanged

`opteam.ai/ar/` still carries the older message K4 recorded: H1 "حول بيانات مشاريعك الإنشائية لأداة ذكاء اصطناعي خاصة بشركتك", with the English H2 "Trust By Over 100+ Big Companies and Freelance" still in place. **No Arabic WhatsApp or daily-report message.** The English site's hook ("Turn your WhatsApp chats into daily reports") has not reached Arabic. (Strong)

### 3.5 Template sites, YouTube, Telegram, Odoo partners in search results

**Not observed.** These can only be found through search. G1's prediction stands: forum posts, Scribd and PDF uploads, Excel template blogs and YouTube how-tos, with video and image packs. The Officena project-management forum (140 threads read across 20 pages) has **no** daily-site-report thread. Its construction content is PM theory, FIDIC and EOT questions, plus a cracked contractor accounting program (G8). (Strong for Officena)

---

## 4. App stores

### 4.1 App Store, looked up by ID (Apple lookup API, 4 December 2026)

| App | Arabic in app languages? | Languages | Egypt rating (count) | Saudi rating (count) | UAE rating (count) | Price |
|---|---|---|---|---|---|---|
| PlanRadar | **Yes** | 26 | 5.0 (37) | 4.32 (25) | 4.74 (27) | Free |
| Fieldwire | No | 21 | 5.0 (2) | 4.5 (8) | 4.67 (18) | Free |
| Procore | No | 13 | 5.0 (5) | 4.0 (9) | 4.53 (17) | Free |
| Raken | No | 2 | none | 5.0 (3) | 4.86 (7) | Free |
| Novade | No | 6 | none | none | none | Free |
| Buildertrend | No | 1 | 5.0 (1) | 5.0 (2) | 5.0 (2) | Free |
| Daftra (accounting, for scale) | Yes | 2 | 4.31 (64) | 4.33 (286) | 4.64 (14) | Free |

(Strong. The SafetyCulture ID from its site did not return a record.)

### 4.2 Google Play, by package ID, Arabic locale, Egypt store

| App | Installs (worldwide) | Listing shows Arabic text? |
|---|---|---|
| PlanRadar (com.defectradar) | 1M+ | Yes: "وفر أكثر من 7 ساعات في الأسبوع في مشاريع البناء والعقارات..." |
| Fieldwire (net.fieldwire.app) | 1M+ | Yes |
| Procore (com.procore.activities) | 1M+ | Yes |
| Zoho Projects | 500K+ | Yes |
| Buildertrend | 500K+ | Yes, clumsy ("قم بمحاذاة فريقك. دفع النمو. اعجاب العملاء.") |
| Raken | 100K+ | Yes |
| Novade | 100K+ | Yes |
| Dalux | 100K+ | Yes |

(Strong for what the page served.) **Caution (Inference):** Play can show machine-translated listings to Arabic users, and Buildertrend's text reads like that. Arabic text on Play does not prove an Arabic app. The App Store language list is the better test, and there only PlanRadar has Arabic.

### 4.3 Arabic-first daily-report apps

- **On Play or the App Store: none found. Store search was not run.** G8's bounded crawl of Play's "similar apps" links found none either.
- **Off-store, found:** Taqnix's free MIT-licensed Flutter app (Saudi), Arabic and English, distributed through GitHub and sold as a $49 Odoo module (G8). Its Arabic app name is simply "الموقع" (The Site). Login subtitle: "تقارير الموقع اليومية والمخططات وقائمة الملاحظات" (daily site reports, drawings and the punch list). (Strong)
- Taqrir (taqrir.app), an internal "daily report for supervisors" login page (G8).
- **Conclusion (Inference, as in G8):** the Arabic daily site report is served by templates, WhatsApp and Odoo add-ons, not by a store app. That stays unproven until store search runs (section 8, step 3).

---

## 5. The vocabulary

### 5.1 Verified: seen on a regional vendor page, app UI or Arabic forum this run

| Word or phrase | Meaning | Where seen | Notes |
|---|---|---|---|
| تقرير يومي / التقرير اليومي | daily report | Daftra template (17 uses), Barakat keywords, Taqnix ("تقارير الموقع اليومية") | The core term |
| التقارير اليومية | daily reports (plural) | PlanRadar blog H1, template H2 | Vendor and blog register |
| نموذج تقرير يومي لمهندس الموقع | site engineer's daily report template | Daftra title and H1 | Exact searcher phrase, now taken by Daftra |
| مهندس الموقع | site engineer | Daftra (19 uses) | Use it; it also removes the "website" meaning |
| تقرير عمل يومي | daily work report | Daftra template | Generic, all industries |
| سجلات الموقع / سجل موقع البناء | site records, construction site log | PlanRadar | Translation of "site diary" |
| السجلات اليومية / سجل يومي | daily logs, a daily log | Taqnix UI, Barakat | Software register |
| يومية الموقع | site diary | Barakat keyword list | Seen once, from an Odoo author. Clashes with accounting "يومية" |
| سجل انشاءات | construction log | Barakat keyword list | Seen once |
| الوردية / إرسال الوردية | shift, submit the shift | Taqnix UI, Barakat | Good word for one filled day |
| العمالة | manpower, labour | Taqnix, Barakat, Daftra | Standard |
| عدد العمال | headcount | Daftra | |
| المعدات (عمل، توقف، عطل) | equipment (working, idle, breakdown) | Taqnix | |
| الطقس / الظروف الجوية | weather / weather conditions | Taqnix / Daftra | |
| الأعمال المنجزة | work done | Daftra, Barakat | |
| تقدم العمل / نسبة الإنجاز / تقرير الإنجاز | work progress / percent complete / progress report | Barakat / Daftra hub | |
| التأخيرات | delays | Taqnix, Barakat | |
| السلامة / أحداث السلامة | safety / safety incidents | Barakat | |
| ملاحظات / قائمة الملاحظات | notes / punch list | Taqnix | "الملاحظات" covers both notes and snags |
| التوقيعات / التوقيع مطلوب | signatures / signature required | Daftra / Taqnix | |
| غدا | tomorrow | Taqnix | For "tomorrow's plan" |
| الحرفة / مقاول باطن / الطاقم | trade / subcontractor / crew | Taqnix, Barakat | |
| مدير الموقع / مدير المشروع | site manager / project manager | Barakat, Taqnix | |
| مالك المشروع | project owner | Daftra (beneficiaries) | Klarable's reader |
| مستخلص / مستخلصات المقاولات | payment claim(s) | Daftra, Wafeq, Odoo (Samy) | Office side; the biggest Arabic content cluster |
| المقايسات | BOQ (Egyptian) | Officena post (G8) | Egyptian usage |
| DPR (Daily Progress Report) | daily progress report | Odoo module "Daily Progress Report - DPR" (G8) | Seen in English, Gulf and Indian register |

### 5.2 Verified traps

| Word | Trap | Evidence |
|---|---|---|
| يومية | In business software it means the **accounting journal**: دفتر اليومية, قيد اليومية, يومية خزينة, يومية مخازن | Daftra glossary and templates (Strong) |
| الموقع | Also means **the website** | Officena "مكتبة الموقع" (Strong) |
| تقرير / Taqreer | Already a product name (taqreer.app, field service) and a domain (taqrir.app) | G8 (Strong) |
| وضوح | PlanRadar's Arabic headline "وضوح في كل خطوة" | K4 (Strong) |

### 5.3 Unverified: plausible, needs search data or Mohammed's calls

| Word or phrase | Why it is likely | How to check |
|---|---|---|
| تقرير يومي موقع (without "مهندس") | G1 brief; natural short query | Search plus Google Trends Egypt |
| تقرير انجاز يومي | Gulf usage per G1 | Search in Saudi and UAE |
| تقرير العمالة اليومي | Natural field name | Search |
| "الديلي ريبورت" / "الريبورت اليومي" / "Daily Report" in English | Egyptian engineers mix English site terms into Arabic. Common claim; not seen on any page this run | Mohammed's calls; YouTube titles |
| "اليومية" as the labourer's **day wage** (عامل باليومية) | Common Egyptian usage. Would make "يومية" even more ambiguous | Arabic dictionary or forum check |
| دفتر الموقع / دفتر أحوال الموقع | Paper site book in Egyptian contracts (from memory, not seen) | Forum or contract-template check |
| متابعة المواقع / تطبيق متابعة المواقع الانشائية | Brief's phrase; "متابعة" (follow-up) is a common Arabic business word | Search |
| رئيس العمال / الفورمان | Foreman. Seen only in Fieldwire's Play listing, which may be machine-translated | Mohammed's calls |

**Mohammed's calls decide this list.** G1's open question 5 still stands: write down the exact words buyers say for the report ("تقرير يومي", "تقرير الموقع", "يومية", "الريبورت", "DPR").

---

## 6. What this means for a future `/ar` page

All Inference, built on sections 3 to 5.

1. **Title the template page around the exact phrase, and add what Daftra lacks.** For example: "نموذج التقرير اليومي لمهندس الموقع (Excel وPDF مجانًا، مع مثال معبأ)". Daftra offers Word, Docs and PDF with six fields. Klarable can offer **Excel plus PDF, a filled sample with invented data, and the full field list**: العمالة، المعدات، الأعمال المنجزة، الصور، المشاكل، خطة الغد، التوقيع.
2. **Never use "يومية" alone in a title or H1.** Use "التقرير اليومي" or "يومية الموقع" (always with "الموقع"). Keep "يومية الموقع" as a secondary synonym in the body.
3. **Always write "مهندس الموقع" or "موقع العمل", never "الموقع" alone in headings.** This removes the "website" meaning.
4. **Use the same question ladder as Daftra, but answer better.** "ما هو التقرير اليومي لمهندس الموقع؟", "ما عناصره؟", "كيف تكتبه؟ (مع مثال)", "من يقرأه؟". These H2s match how people ask search engines and AI assistants.
5. **Name the owner as the reader.** Daftra already lists "مالك المشروع" first among those who benefit. Klarable's page should go further and show **the owner's evening PDF** as the result. No Arabic page found shows that.
6. **Call to action that matches the page.** Daftra sends a template-seeker to accounting software. Klarable's call to action leads to the thing he searched for: "خلّي مهندسينك يملوا التقرير ده من الموبايل، ويوصلك PDF كل ليلة". The register (Egyptian Arabic or Modern Standard Arabic) is a brand decision, not decided here.
7. **Keep "سجلات الموقع" for the product page body, not the title.** It is PlanRadar's word and a translation of "site diary".
8. **Do not build Arabic pages around مستخلصات yet.** That is the most contested Arabic cluster (Daftra, Wafeq, Mezan, Odoo authors) and it belongs to a later office product.
9. **App-store Arabic is a real gap.** On the App Store, only PlanRadar's app has an Arabic UI among the global field apps checked. If Klarable Field's engineer form works in Arabic, an Arabic store listing written by a person (not machine-translated) would stand out at once.

## 7. What this means for the English page now

1. **Say "daily site report" and "site engineer" in English.** Daftra's English twin pages and the Gulf "DPR" register show that English terms travel in this market. Mention "DPR" once, in the body or FAQ, for Gulf searchers (G1 already suggests this).
2. **One honest Arabic line, only if true at launch:** "Your engineers can fill the report in Arabic." The evidence for its value is stronger now. No global field app checked, except PlanRadar, has an Arabic UI, and no Arabic-first daily-report app was found. If it is not true at launch, say nothing.
3. **Offer the free sample report in English now.** Template pages are the proven play in this market (Daftra's 328 templates). An English "Daily site report template (Excel and PDF)" page is the twin of the future `/ar` page and can rank on its own. Use invented data, labelled "Sample".
4. **Don't lead with "clarity".** PlanRadar uses "وضوح" in Arabic and "Clarity" in English (K4). Show the artefact instead.
5. **Name the owner as the reader.** It matches what Daftra's Arabic page already shows: buyers think of the report as something the owner receives.

---

## 8. Protocol for the turn that has search budget (run this first)

1. **Web search, Arabic, about 30 queries.** G1 rows 29 to 44, plus: نموذج تقرير يومي موقع, تقرير يومي مهندس موقع excel, برنامج تقارير يومية للمقاولات, تطبيق متابعة المواقع الانشائية, تقرير يومي مهندس موقع pdf, نموذج تقرير يومي مهندس مدني, تقرير يومي لمهندس التنفيذ, يومية الموقع مقاولات, الريبورت اليومي مهندس موقع, برنامج متابعة مواقع المقاولات, تطبيق تقرير يومي مقاولات السعودية, نموذج تقرير يومي مشروع انشائي السعودية. For each, record: the top 10 domains and types (template site, forum, YouTube, Scribd, vendor, Odoo partner, PlanRadar, Opteam, Daftra), any video pack, image pack, People Also Ask, AI Overview, and ads. **Check where Daftra's template page ranks.**
2. **YouTube.** From the results, the top three Arabic channels for "تقرير يومي مهندس موقع" and "مستخلصات". Record subscriber counts and the view count of the top daily-report video.
3. **Store search** (only in a turn where it is allowed): Google Play Egypt, Saudi and UAE (`hl=ar`) for تقرير يومي, يومية الموقع, مهندس موقع, مقاولات, متابعة المواقع, daily report construction, site diary. Same on the App Store (Egypt, Saudi, UAE). For every construction hit, record installs, rating, review count, last update, developer country, UI languages and price.
4. **Telegram.** Once search finds channel names, read `t.me/s/<name>` pages for Excel template sharing aimed at site engineers.
5. **Google Trends, Egypt and Saudi.** Compare "تقرير يومي" with "daily report", and "تقرير يومي" with "يومية". Read the results as relative interest only (G1 section 7).
6. **Mohammed.** Note the words buyers use on every call (section 5.3).

---

## 9. Sources (all fetched 4 December 2026)

**Daftra**
- Sitemap index: https://www.daftra.com/sitemap.xml (and /sitemaps/sitemap-templates.xml, -hub.xml, -glossary.xml, -main.xml, -calculators.xml)
- https://www.daftra.com/templates/نموذج-تقرير-يومي-لمهندس-الموقع
- https://www.daftra.com/templates/نموذج-تقرير-عمل-يومي
- https://www.daftra.com/hub/إدارة-مشاريع-المقاولات
- Listed in sitemaps, not read: /templates/نموذج-مستخلص-مقاولات, /templates/نموذج-دفتر-اليومية, /templates/نموذج-يومية-خزينة, /templates/نموذج-يومية-مخازن, /glossaries/تعريف-دفتر-اليومية, /hub/مستخلص-مقاولات

**PlanRadar**
- https://www.planradar.com/ae/sitemap_index.xml , https://www.planradar.com/sa/sitemap_index.xml
- https://www.planradar.com/ae/سجلات-الموقع-الرقمية-مشاريع-البناء/
- https://www.planradar.com/ae/construction-reports-for-high-quality-projects-on-schedule-within-budget/
- https://www.planradar.com/ae/product/digital-project-reports/
- https://www.planradar.com/ae/product/report-templates/

**Other vendors (sitemaps)**
- https://www.wafeq.com/sitemap.xml , https://mezan.sa/sitemap.xml , https://www.jisr.net/sitemap.xml , https://getedara.com/sitemap.xml , https://www.onyxerp.com/sitemap.xml , https://rewaa.com/sitemap_index.xml , https://www.enerpize.com/sitemap.xml
- Opteam Arabic: https://opteam.ai/ar/

**Odoo modules and the Taqnix app**
- https://apps.odoo.com/apps/modules/19.0/barakat_site_daily_log
- https://apps.odoo.com/apps/modules/20.0/taqnix_construction_jobsite
- https://raw.githubusercontent.com/taqnix/odoo-construction-site-diary-flutter-app/main/lib/l10n/app_ar.arb (950 lines, Arabic UI strings)

**App Store (Apple lookup API, by ID)**
- https://itunes.apple.com/lookup?id=720159081,780165517,374930542,747582049,505497788,1579805253,1347814396,504370616&country=eg (also country=sa, ae). IDs taken from each vendor's own site.

**Google Play (Arabic locale, Egypt)**
- https://play.google.com/store/apps/details?id=com.defectradar&hl=ar&gl=EG
- https://play.google.com/store/apps/details?id=net.fieldwire.app&hl=ar&gl=EG
- https://play.google.com/store/apps/details?id=com.procore.activities&hl=ar&gl=EG
- https://play.google.com/store/apps/details?id=com.raken&hl=ar&gl=EG
- https://play.google.com/store/apps/details?id=com.upvise.novade&hl=ar&gl=EG
- https://play.google.com/store/apps/details?id=air.dk.dalux.daluxqa&hl=ar&gl=EG
- https://play.google.com/store/apps/details?id=com.zoho.projects&hl=ar&gl=EG
- https://play.google.com/store/apps/details?id=com.BuilderTREND.btMobileApp&hl=ar&gl=EG

**Forums and marketplaces**
- https://www.officena.net/ib/forum/214-إدارة-المشاريع-ومحافظ-المشاريع/ (pages 1 to 20)
- https://mostaql.com/projects/engineering-architecture , https://khamsat.com/engineering

**Blocked:** https://wuzzuf.net/a/Site-Engineer-Jobs-in-Egypt , https://www.bayt.com/ar/saudi-arabia/jobs/site-engineer-jobs/ (bot walls). Web search: 6 attempts, all refused for budget.

**Repo files used:** `docs/landing/research/competitors/g8-mena-arabic-long-tail.md`, `k4-mena.md`, `docs/landing/research/seo/g1-search-demand-serp.md`.
