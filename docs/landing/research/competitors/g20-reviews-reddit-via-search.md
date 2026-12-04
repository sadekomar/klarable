# G20. Reviews and Reddit via search: fourth attempt, plus the first Arabic and Egyptian reviews

Track: k6, g3 and g11 could not read G2, Capterra, Software Advice, TrustRadius or Reddit. Use up to 25 searches, snippets and openly fetchable pages (no bypassing blocks) to collect what owners, PMs and admins say about daily-report and field tools, with a focus on buying and switching. Look for Arabic reviews of PlanRadar, Daftra and Odoo. Merge themes with g11's table. End with which c6 and u5 objections need new answers, and which hero and pricing lines are confirmed.

Date: 4 December 2026.

## 0. Read this first: what happened

**The search half of this track could not run.** My first WebSearch call was refused: the run's shared budget of 200 searches was already spent before this track started. I used **0 of my 25 searches**. So there are **no search snippets** in this file, and **no Reddit content at all**. Reddit is blocked for the fetch tool (g11 found the same) and I did not try another route to it.

One more thing was refused: a shell probe to check which review sites load. The permission system denied it. I did not retry it. I used the normal fetch tool instead, one page at a time.

| Source | Result |
| --- | --- |
| WebSearch | Refused on first call, budget spent. 0 snippets. |
| reddit.com | Not reachable by the fetch tool. Not worked around. |
| TrustRadius (Raken) | HTTP 403 |
| GetApp (Raken) | HTTP 403 |
| capterra.ae (Raken) | HTTP 403 |
| Google Play web pages (PlanRadar, Daftra) | Load, but the tool gets only the page header. No reviews. |
| **Apple App Store public review feed, Arab storefronts** | **Loads.** PlanRadar Egypt 2, Saudi 1, UAE 0. **Daftra** Saudi 50 recent plus 4 low or long from "most helpful", Egypt 14, UAE 0. **Odoo** Saudi 6, Egypt 7. Plus Knowify US 9 (g11 only had Canada). |
| **Trustpilot** | Daftra 1 review (Arabic). PlanRadar 0. **Odoo 3.0 from 1,339 reviews** (20 visible, plus 2 in the summary). **Contractor Foreman 4.0 from 13.** |
| **SourceForge, Contractor Foreman** | Loads. 20 of 35 reviews (page 1), with role and company size. |

**What this file adds:** about **148 new reviews**, and three things no earlier track had:

1. **The first Egyptian voices on a field tool** (PlanRadar, 2 reviews from the Egypt store, both written in English).
2. **The first Arabic reviews of business software sold in Egypt and Saudi** (Daftra 68, Odoo 13 on the App Store; Daftra 1 on Trustpilot). They are about accounting and ERP, not site reports. They still show what Egyptian and Saudi buyers punish: price-plan changes, slowness, bot support, data loss, and hidden implementation cost.
3. **A second "money back guarantee" complaint** about Contractor Foreman, from a different site and reviewer than g11's.

**How quotes are marked.** The fetch tool returns exact quotes up to 125 characters. Longer reviews come back as an exact excerpt plus the tool's paraphrase; I mark those "excerpt" and "paraphrase". Arabic is copied as returned. **English translations of Arabic are mine** and are marked "my translation". Apple reviews have no per-review URL, so each links to the app's store page or the feed. Dates are the review dates shown.

**Evidence strength.** All C (primary, verbatim, self-selected). Daftra's praise is **D**: it looks like a review drive (section 3.4). For Egyptian and Gulf buyers of *field* software: still **Weak** (3 PlanRadar reviews). For what Egyptian and Saudi SMB buyers punish in business software generally: **Weak to Moderate** (about 80 Arab-store reviews, consistent with the global base).

## 1. The short version

1. **Reddit, G2, Capterra, TrustRadius and GetApp are still unread after four tracks.** The browser checklist in g11 section 7 is the only way left. Section 7 here adds the Arabic places to look.
2. **The first two Egyptian reviews of a field tool both praise speed and record keeping, in English.** "It saves me huge amount of time throughout my projects which help me acquire more projects." (PlanRadar, Egypt store, 2021). Two reviews prove little, but both are in English, which fits an English-only site.
3. **Egyptian and Saudi buyers punish the same things US buyers do.** Price plans changed after purchase, slowness, support by bot, data loss, refunds refused. Nothing in the Arab-store reviews contradicts the global themes.
4. **A new, sharp objection: "Will the price or plan change under me?"** An Egyptian Daftra customer: "برنامج غير ملتزم بعروض خطط الاسعار" ("a program that does not honour its price-plan offers", my translation), 1 star, 2024. Neither c6 nor u5 answers this directly.
5. **"Hidden implementation cost" is the Odoo fear, and Odoo is the regional default.** A Saudi Odoo buyer: "They hide that implementation cost 500%" (paid about $2,000, then faced about $10,000 for implementation, refund refused). u5 O8 already names "we tried Odoo"; the answer should name the implementation project, not only "it didn't stick".
6. **Being cut off by the vendor is a fear in the Gulf too.** A Qatar Odoo customer: "They cut our accounting access over their own omission" (production database blocked over a hosting quote). This extends g11's "your reports stay yours" from *after you leave* to *during a billing dispute*.
7. **Data loss reads as "not safe" in Egypt.** An Egyptian Daftra review titled "Not safe" says only: "All our data lost". This nuances g11: the region's "security" worry may mean *durability*, not breaches. "Your data" should say: never lost, backed up, exportable, yours.
8. **Support by bot is named and punished in Arabic.** "عندما تطلب دعم يرد عليك الروبوت ثم يطلب تقييمة" ("when you ask for support a robot answers, then asks you to rate it", my translation), Daftra, Saudi store, 3 stars. A founder on WhatsApp beats this, if hours are stated honestly.
9. **Guarantees with conditions backfire, second case.** Contractor Foreman on Trustpilot: "STAY AWAY..They will lie and keep charging you", about a "100 day refund guarantee" (1 star, July 2026). With g11's "Scammers" review, that is two reviewers on two sites. Strong support for c6's "no asterisks" rule.
10. **A demo gate loses buyers.** Contractor Foreman, Trustpilot, 1 star: a rep would not book a demo "unless we were ready to implement within a short period" (paraphrase plus exact phrase). Klarable's demo CTA should say there is no commitment.
11. **"All users on every plan" is praised by name.** "Very good number of users offered with all plans" (Contractor Foreman, SourceForge, operations coordinator). Per-user anger shows up again in Odoo reviews ("nickle and dime'd", premium licence on every employee). Confirms c6's "everyone on the site is included".
12. **Text threads replaced, in a buyer's words.** A Contractor Foreman owner says daily logs and photos put the team on the same page and "replaced text threads" (paraphrase). This is the nearest English-language evidence for the WhatsApp story. Still one review.

## 2. The combined evidence base

| File | Source | Reviews | Strength |
| --- | --- | --- | --- |
| k6 | Google Play, 7 field apps | 4,256 | C, large |
| g3 | App Store (5 apps, 5 storefronts), Trustpilot, SourceForge | about 877 | C |
| g11 | App Store (Raken, Knowify CA, Fonn, Contractor Foreman), PeerSpot | 148 | C |
| **g20** | App Store Arab storefronts (PlanRadar, Daftra, Odoo), Knowify US; Trustpilot (Odoo, Contractor Foreman, Daftra); SourceForge (Contractor Foreman) | **about 148** | C; Daftra praise D |
| **Total** | | **about 5,430** | Moderate for recurring themes in US, UK, AU; Weak for Egypt and Gulf |

Still not covered by anyone: G2, Capterra, Software Advice, GetApp, TrustRadius, Reddit, Gartner Peer Insights, Arabic forums and Facebook groups.

## 3. Quote bank (new in g20)

Fetched 4 December 2026. Sources:
- PlanRadar App Store, Egypt feed: https://itunes.apple.com/eg/rss/customerreviews/page=1/id=720159081/sortby=mostrecent/json (app page: https://apps.apple.com/eg/app/id720159081)
- PlanRadar, Saudi feed: https://itunes.apple.com/sa/rss/customerreviews/page=1/id=720159081/sortby=mostrecent/json
- Daftra App Store, Saudi feed (recent and most helpful): https://itunes.apple.com/sa/rss/customerreviews/page=1/id=1347814396/sortby=mostrecent/json and `.../sortby=mosthelpful/json`
- Daftra, Egypt feed: https://itunes.apple.com/eg/rss/customerreviews/page=1/id=1347814396/sortby=mostrecent/json
- Odoo App Store, Saudi feed: https://itunes.apple.com/sa/rss/customerreviews/page=1/id=1272543640/sortby=mostrecent/json
- Odoo, Egypt feed: https://itunes.apple.com/eg/rss/customerreviews/page=1/id=1272543640/sortby=mostrecent/json
- Knowify, US feed (most helpful): https://itunes.apple.com/us/rss/customerreviews/page=1/id=943052454/sortby=mosthelpful/json
- Trustpilot: https://www.trustpilot.com/review/odoo.com, https://www.trustpilot.com/review/contractorforeman.com, https://www.trustpilot.com/review/daftra.com, https://www.trustpilot.com/review/planradar.com (0 reviews)
- SourceForge, Contractor Foreman: https://sourceforge.net/software/product/Contractor-Foreman/

### 3.1 Egyptian and Saudi voices on a field tool (PlanRadar)

- "It saves me huge amount of time throughout my projects which help me acquire more projects. Thank you guys keep going" PlanRadar, App Store Egypt, 5 stars, 2021-10-05, Kareem Elgammal (title: "More projects with PR").
- "The app can help me document stuff really quick and keep track of everything, i love it!!" PlanRadar, App Store Egypt, 5 stars, 2020-11-12, Mahmoud G.Elsherif.
- "عمل مميزة" ("distinguished work", my translation). PlanRadar, App Store Saudi, 5 stars, 2023-05-11, mazen alrashidi.

PlanRadar shows 37 ratings in Egypt (5.0), per Apple's catalog. Only these 2 have text. **Both Egyptian reviewers wrote in English.**

### 3.2 Price, plans and refunds

- "برنامج غير ملتزم بعروض خطط الاسعار" (title: "a program that does not honour its price-plan offers", my translation). Excerpt: "ايه معنى ان برنامج يغير خطة الباقة وفي نفس الوقت يزود اسعاره…" ("what does it mean that a program changes the package plan and at the same time raises its prices", my translation). Paraphrase: the company changed customers' plans and raised prices, cutting the number of clients and invoices allowed, despite agreed terms. Daftra, App Store Egypt, 1 star, 2024-10-14, mmai lab.
- "They hide that implementation cost 500%" (excerpt). Paraphrase: paid about $2,000 for the application, then found implementation would cost about $10,000; refund refused though the activation code was never used. Odoo, App Store Saudi, 1 star, 2021-08-23, Abo saleem (title: "Cheating company").
- "I am not a fan of being nickle and dime'd." Paraphrase: premium licensing applies to every employee. Odoo, Trustpilot, US, 2 stars, 5 Nov 2026, Daniel.
- Paraphrase: a year auto-renewed early, an agreed cut from 7 users to 1 was not honoured, refunds refused. Odoo, Trustpilot, Ukraine, 1 star, 5 Nov 2026, Grygorii Zozulia.
- "they charge you for repository maintenance fees even when you don't have them maintaining your repository." Odoo, Trustpilot, US, 2 stars, 23 Nov 2026, Maritime Tribes.
- Paraphrase: "Written Commitments Ignored, Sales Promises…" (title); a 100% upfront implementation scope grew, and only part of the refund was paid. Odoo, Trustpilot, India, 1 star, 23 Nov 2026, Vikram Kannur.
- "STAY AWAY..They will lie and keep charging you" (title). Paraphrase: says the company promised a "100 day refund guarantee" and did not honour it; claims thousands of dollars charged. Unverified allegation. Contractor Foreman, Trustpilot, US, 1 star, 24 Jul 2026, Raul.
- Paraphrase: owner on a free trial was charged after the trial, refunded, but a $100 fee applied; "strict policies"; would recommend 2 of 10. Contractor Foreman, SourceForge, owner, 1 to 25 staff, 3 stars, 2023-07-07.
- "the price make it accessible to small companies." Contractor Foreman, Trustpilot, US, 4 stars, 1 Dec 2026, Ignacio Ortiz.
- "Totally worth the money, and worth learning how to operate your business through the application." Contractor Foreman, Trustpilot, US, 5 stars, 20 Nov 2026, Adam.
- Paraphrase: "a very reasonable price for its many services". Daftra, App Store Egypt, 5 stars, 2023-11-30, mana-kad.

### 3.3 Users, seats and setup

- "Very good number of users offered with all plans" Contractor Foreman, SourceForge, operation coordinator, 1 to 25 staff, 4 stars, 2022-08-08, Matin K.
- Paraphrase: deployed almost immediately, without training. Contractor Foreman, SourceForge, president, 1 to 25 staff, 5 stars, 2022-08-08, Matthew K.
- Paraphrase: came from Builder Trend; more features; "takes a few months to fully adopt". Contractor Foreman, SourceForge, president, 1 to 25 staff, 5 stars, 2022-08-16, Anthony J.
- "When I signed up the amount of assistance I received to complete this set up was amazing." and "There are still some features I have not used yet." Contractor Foreman, Trustpilot, US, 5 stars, Kamisha Elliott (review dated 5 Jan 2026).
- Paraphrase: a sales rep said "unless we were ready to implement within a short period" a demo could not be scheduled. Contractor Foreman, Trustpilot, US, 1 star, 21 Sep 2026, Carlos Perez (title: "I scheduled a demo").

### 3.4 Speed, bugs, support, data loss

- "التطبيق بطيئ جداً" (title: "the app is very slow"). Excerpt: "من 3سنوات استركت بالتطبيق و كل مره اشتكي لهم من بطئ التطبيق و صعوبة اضافة الفواتير" ("I subscribed 3 years ago and every time I complain to them about the app's slowness and how hard it is to add invoices", my translation). Paraphrase: support only says reinstall or change network; will cancel at the end of the annual plan and move to a faster app. Daftra, App Store Saudi, 1 star, 2026-11-11, 😼nopfbz.
- "الدعم ضعيف" (title: "weak support"). Excerpt: "دعمهم ضعيف جدا ودوامهم محدود" ... "وعندما تطلب دعم يرد عليك الروبوت ثم يطلب تقييمة" ("their support is very weak and their hours are limited ... when you ask for support a robot answers, then asks for a rating", my translation). Paraphrase: then sent to the sales department; an agent replies and disappears. Daftra, App Store Saudi, 3 stars, 2023-12-30, MSJ1412.
- "Not safe" (title). "All our data lost". Daftra, App Store Egypt, 1 star, 2022-09-08, HazemGom3a.
- "There are some mathematical errors, and there are some technical errors" Daftra, App Store Egypt, 1 star, 2023-08-28 (title: "disaster").
- "اسواء برنامج ممكن تدفع فيه فلوس فى حياتك" (title: "the worst program you could ever pay money for", my translation). "منصحش حد يشتريه ابدا" ("I don't advise anyone to ever buy it", my translation). Daftra, App Store Egypt, 1 star, 2026-09-30, Tamer elryan.
- "شركة عملاقه واخر شي تطبيق اقل من المستوى وين التطوير" ("a giant company and in the end a below-standard app; where is the development?", my translation). Odoo, App Store Saudi, 1 star, 2026-10-09, ana125.
- "Did not expect such big erp have such worst ui on mobile app… invest something in mobile ui for GS…" Odoo, App Store Saudi, 1 star, 2024-10-13.
- "Im facing a problem where the app signs me off and doesnt sign me in" (excerpt). Odoo, App Store Saudi, 2 stars, 2021-07-28, abdullah alfawzan.
- "Cannot download any quotation or invoice from this app" Odoo, App Store Egypt, 1 star, 2020-06-29, mostafaahmedhassan.
- "When I log in, app doesn't load my database. Keeps loading forever" Odoo, App Store Egypt, 5 stars (sic), 2024-01-20, Amr Abdulazim.
- "Guys in the field ALWAYS have problems clocking in and out." (excerpt). Knowify, App Store US, 1 star, 2020-08-25, craig1111111.
- "the value is incredible for what we do" (excerpt). Paraphrase: core system for two years, but offline mode does not work and field staff must refresh to see schedule changes. Knowify, App Store US, 2 stars, 2021-08-09 (title: "Great Company, terrible App").

### 3.5 Cut off by the vendor

- "They cut our accounting access over their own omission" (title). Paraphrase: production database blocked over a hosting quote (USD 1,968) the vendor had not sent; deactivation warnings were shown to staff; advises requiring written notice. Odoo, Trustpilot, Qatar, 1 star, 11 Nov 2026, Honorine Viriot.
- "DONT USE ODOO !" (title). Paraphrase: database suddenly deactivated over an alleged abuse claim; setup and subscription fees not refunded. Odoo, Trustpilot, Hong Kong, 1 star, 27 Nov 2026, Emre Alkan.

### 3.6 Praise worth keeping (Arab stores and buyers)

- "الحلو متوفر لغتين" (title: "the nice thing is it comes in two languages", my translation). "عربي وانجليزي" ("Arabic and English"). Daftra, App Store Saudi, 5 stars, 2026-07-06, Ghada.17.
- "جميل بسيط وواضح وسهل والموظفين في كل لحظه معي شكرا دفتره" ("nice, simple, clear and easy, and the staff are with me every moment, thank you Daftra", my translation). Daftra, App Store Saudi, 5 stars, 2026-08-27.
- "نظام سلس ورائع ودعم فني محترف" ("a smooth, great system and professional technical support", my translation). Daftra, App Store Egypt, 5 stars, 2026-05-23, mohanedy.
- "سلس جداً وسهل ف الاستخدام فعلا من افضل ابلكيشنز الerp اللي جربتها" ("very smooth and easy to use, truly one of the best ERP apps I have tried", my translation). Daftra, App Store Egypt, 5 stars, 2026-06-27, saeedameen. Note the Egyptian mix of Arabic and English ("ابلكيشنز الerp").
- "The Odoo team in Dubai, UAE, was very helpful and supportive." Odoo, Trustpilot, Bahrain, 5 stars, 26 Nov 2026, Mohamed A. Husain.
- "It helps us all be on the same page and stay much more organized." Contractor Foreman, Trustpilot, US, 5 stars, 2 Dec 2026, OTR Builders.
- Paraphrase: photo sharing and daily logs show job progress; team on the same page; "replaced text threads". Contractor Foreman, SourceForge, owner, 1 to 25 staff, 5 stars, 2022-08-17, Daniel R.
- Paraphrase: wants an exchange-rate option for local currency. Contractor Foreman, SourceForge, operations manager, 1 to 25 staff, 5 stars, 2022-08-17, Fabiola S.

### 3.7 Language claims must be true

- "It just say it support English . App is only available in Arabic. Very Bad App.." (title). "Not available in English. Simply written in Description. very bad app. I don't recommend to download." Daftra, App Store Saudi, 1 star, 2022-01-03, Irshad Crestox.

### 3.8 Review-drive warning (Daftra, and again Contractor Foreman)

- **Daftra Saudi:** 49 of the 50 most recent reviews are 5 stars, most one to four words. They come in tight clusters: three on 2026-11-17 within six minutes (15:22, 15:26, 15:27), three on 2026-10-21 within 30 minutes (05:18, 05:34, 05:47). **Daftra Egypt:** three on 2026-06-01 within 80 minutes. That looks solicited. I use Daftra's praise for wording only, and its complaints at full weight (complaints are not solicited).
- **Contractor Foreman SourceForge:** 15 of 20 reviews dated 5 to 29 August 2022. Same pattern g11 saw on the App Store. Wording only.
- **Odoo Trustpilot** is split 45% five-star, 44% one-star. Many five-stars name a support agent, which suggests post-ticket prompts. The complaints are long and specific.

## 4. Merged theme table (k6 + g3 + g11 + g20)

Counts are hand counts of g20's 148 reviews. "Overall" is the updated weight across about 5,430 reviews. Counts show recurrence, not share of all users.

### 4.1 Complaints

| # | Theme | Earlier weight (g11 table) | g20 count | Updated overall |
| --- | --- | --- | --- | --- |
| C1 | Login loops, slow, crashes, bugs | Highest, every source | **About 19** (Odoo 9 of 13, Knowify US 8 of 9, Daftra 2) | **Highest, now in Arab stores too** |
| C2 | Price, surprise renewals, hard to cancel, refunds refused, trial traps | Highest for buyers | **About 13** (Odoo Trustpilot 9 of 20 visible; Odoo SA; Daftra EG plan change; Contractor Foreman 2) | **Highest for buyers, now in Egypt and Saudi** |
| C2a | **New: plan or price changed after purchase** | (inside C2: Buildertrend price doubling, g3) | 2 (Daftra EG, Odoo user cut not honoured) | Medium; a distinct fear worth its own answer |
| C2b | **New: hidden implementation or partner cost** | (Procore connector fee, g3) | 3 (Odoo SA, Odoo India, Odoo repository fees) | Medium; the regional ERP fear |
| C3 | Sync, offline, weak signal | High for field users | 2 (Knowify, Contractor Foreman) | High for field users |
| C4 | Lost work or data | Medium count, maximum anger | 1 (Daftra EG "All our data lost", titled "Not safe") | Medium; in Egypt framed as safety |
| C5 | Updates break things | Medium | 1 (Odoo EG) | Medium |
| C6 | Built for the office, not the field | Medium | 2 (Knowify "Guys in the field ALWAYS have problems"; Contractor Foreman "not intuitive") | Medium |
| C7 | Lock-in; access cut off | Low count, high stakes | **2 new kind: cut off *during* a dispute** (Odoo Qatar, Hong Kong) | Low count, high stakes; widens the promise |
| C8 | Pushy sales, demo leads to a charge, demo gated | Low | 3 (demo refused unless implementing soon; sales promises ignored; refund after demo) | Low, but names the demo funnel |
| C9 | US-centred; localization | Low count, high relevance | 2 (local currency option; language claim false, reversed: Arabic only) | Low count, high relevance |
| C10 | PDF and export quality | Low count, core to Klarable | 2 (Odoo "Cannot download any quotation or invoice"; Contractor Foreman "reporting lacking") | Low count, core |
| C11 | **New row: support by bot, limited hours, ghosting** | (inside P2 as the negative side) | 4 (Daftra SA bot, Daftra SA "reinstall", Odoo EG, Odoo NZ) | Medium; Arabic-language evidence now |

### 4.2 Praise

| # | Theme | Earlier weight | g20 count | Updated overall |
| --- | --- | --- | --- | --- |
| P1 | Easy, simple, quick to learn | Highest, every source | About 30 (Daftra "سهل" in about 20, Contractor Foreman, PlanRadar EG) | Highest; "سهل" is the Arabic word buyers use (Daftra praise is D) |
| P2 | Support from a real person | Medium | About 10 (Daftra 4, Odoo Trustpilot 6, Contractor Foreman 3) | Medium, rising |
| P3 | Report looks professional | Medium count, strongest emotion | 0 | Unchanged |
| P5 | Field and office see the same thing; replaces text threads | Medium | 3 | Medium |
| P6 | Fair price; users included | Medium for buyers | About 8 (Contractor Foreman 6, "users offered with all plans"; Daftra 1) | Medium for buyers |
| P7 | Saves time, wins work | Medium | 2 (PlanRadar EG "acquire more projects"; "document stuff really quick") | Medium; first Egyptian voice |
| P9 | Easy onboarding, vendor helps set up | Low | 3 ("deployed almost immediately", "assistance ... amazing"; counter: "a few months to fully adopt") | Low to Medium |
| P10 | **New: Arabic and English both** | none | 1 (Daftra SA) | Weak; for the product, not the English site |

## 5. Owner and admin view on buying and switching: what is now known

| Question | What reviews say | Strength |
| --- | --- | --- |
| Why they chose | Easy; a fraction of the big tools' price; all users on every plan; vendor helped set up; a partner required it (Procore, g11) | Moderate (US); Weak (region) |
| Why they churned or want to | Slowness and bugs; plan or price changed; renewals and refunds; support that is a bot or disappears; access cut; data lost | Moderate (US); Weak to Moderate (region, via Daftra and Odoo) |
| Per-seat anger | Odoo "premium licensing applies to every employee", user cuts not honoured; Raken "annual charge with unlimited users" wish (g3) | Moderate |
| Client and subcontractor refusing to log in | **No new evidence.** g3 had "don't have to pay for subcontractor licenses" and a client who lost documents when the contractor cancelled. | Weak |
| PDF quality | No new owner evidence; Odoo "cannot download any quotation or invoice" | Weak |
| Setup time | From "almost immediately" to "a few months"; features left unused; vendor help is what buyers praise | Weak to Moderate |
| Data lock-in | Now two forms: after cancelling (g3, g11) and during a billing dispute (g20) | Moderate |
| "We use WhatsApp / Excel" | One new indirect line ("replaced text threads"). **Still not tested by any buyer review.** Reddit is where this would be. | Weak |

## 6. c6 and u5: which objections need new answers, which lines are confirmed

### 6.1 Objections that need a new or sharper answer

| Objection | Where now | Why it needs work (evidence) | Suggested answer (only if true; founders decide) |
| --- | --- | --- | --- |
| **"Will the price or plan change under me?"** | Not in c6 or u5. u5 O23 covers currency only. | Daftra EG "does not honour its price-plan offers" (2024); Odoo user cut not honoured; Buildertrend price doubling (g3). | Add to "How pricing works": "Your price is fixed for [12 months]. We tell you [60 days] before any change. Your plan's limits never shrink." |
| **"Is there an implementation fee behind the licence?"** (the Odoo fear) | c6 has "No setup fee"; u5 O8 names Odoo but answers only "didn't stick". | Odoo SA: "They hide that implementation cost 500%"; Odoo India: scope grew after paying 100% upfront. | c6: "No setup fee, no implementation project, no partner." u5 O8: "No six-month implementation. One site, set up by the founders [in a day]." |
| **"Will you cut us off if there's a billing problem?"** | Extends c6 "your reports stay yours" and u5 O4. | Odoo Qatar "They cut our accounting access over their own omission"; Odoo HK deactivated. | "We never lock you out of past reports. If a payment fails, you keep read access and PDF export while we sort it out, with written notice first." |
| **O4 "Where does my data go?"** | u5 frames it as security; g11 said lead with ownership. | Egyptian review titled "Not safe" says only "All our data lost". The worry is durability as much as privacy. | Lead with three plain promises: "Never lost (backed up daily [if true]). Yours to export any time. Yours if you leave." Storage location after. |
| **O24 "Who do I call when it breaks?"** | u5 and c6: founder on WhatsApp. | Arabic review punishes a bot that asks for a rating, limited hours, an agent who disappears. | Keep, and say "a person, not a bot", with real hours. Never auto-reply with a rating request. |
| **Demo hesitation: "Will they push me to commit?"** | c6 CTA line covers follow-up calls, not commitment. | Contractor Foreman: demo refused "unless we were ready to implement within a short period"; charged after demo (g11). | Under the CTA: "No commitment. Book a demo even if you're just looking." |
| **O13 language** | u5: claim only once shipped. | Daftra SA 1 star: "It just say it support English . App is only available in Arabic." | Confirmed, sharper: never list a language in the site, schema or store listing before it works end to end. |
| **O1 WhatsApp / O19 Excel** | c6 and u5 treat WhatsApp as the main rival. | Still only indirect evidence ("replaced text threads", one review; "Can do more on a simple whatapp", k6). | No new answer yet. Keep, and test in Mohammed Shoukry's calls. |

### 6.2 Lines confirmed (now with more sources)

| Line (from c6, c1 or g11) | Verdict after g20 | New evidence |
| --- | --- | --- |
| "Everyone on the site is included" (c6 5.3) | **Confirmed, stronger** | "Very good number of users offered with all plans"; Odoo per-employee licence anger |
| "No setup fee" (c6 5.3) | **Confirmed; extend** to "no implementation project" | Odoo implementation cost cases |
| "One site first. Stop any time. Your reports stay yours." (c6 7.3) | **Confirmed, stronger** | Access cut during disputes (Odoo Qatar, HK) |
| No guarantee with conditions; avoid "100% satisfaction guaranteed" (c6 7.3) | **Confirmed, strongly: two cases** | Contractor Foreman "100 day refund guarantee" (Trustpilot) plus "Scammers" (g11) |
| "You get the price in writing after the demo" (c6 5.3) | **Confirmed** | Plan changes after purchase; "Written Commitments Ignored" |
| Hero "Every site's daily report, on your phone by evening." (c1) | **Not contradicted; not directly tested** | PlanRadar Egypt praises speed and keeping track, which fits |
| Size band near the hero ("not built for megaprojects") | Confirmed by g11; nothing new | none |
| English-only site | **Weakly supported** | Both Egyptian PlanRadar reviews are in English; Egyptian Daftra reviews mix Arabic and English |
| "Built for Egypt and the Gulf" | Supported in spirit | Local currency request; Dubai and UK "US-oriented" (g11) |

### 6.3 Still not confirmed by any review

The consultant as format gatekeeper (O9), the technical office as hidden champion, "is this to watch me?" (O7), clients and subcontractors refusing to log in, and WhatsApp as the main rival. These rest on desk research and calls.

## 7. Closing the gap: what a person in a browser should open

Everything in g11 section 7 still stands (G2, Capterra "switched from" fields, TrustRadius "alternatives considered", the Reddit search list). Add:

- **Reddit, Arabic and regional:** r/Egypt and r/saudiarabia searches "برنامج مقاولات", "تقرير يومي", "Odoo implementation", "Daftra", "site engineer daily report"; r/dubai "Procore", "construction software".
- **Facebook groups** of Egyptian site engineers and contractors (login needed): search "تقرير يومي" and "برنامج متابعة مواقع".
- **Google Play reviews** for PlanRadar, Daftra and Odoo with the store set to Egypt and Saudi, sorted by "most relevant": Android is the site engineer's phone, and the tool here could not read Play pages.
- **Odoo partner reviews** on Clutch or Google Maps for Cairo, Riyadh and Dubai implementers: the "implementation cost" story in local words.

## 8. Limits

- No searches ran. No Reddit, G2, Capterra, GetApp, Software Advice or TrustRadius content.
- Daftra and Odoo are accounting and ERP products, not site-report tools. Their reviews show what regional SMB buyers punish, not what they want from a daily report.
- Only 3 PlanRadar reviews from the region; 2 from Egypt.
- Long reviews came back as excerpt plus the fetch tool's paraphrase, not full text.
- Daftra's and Contractor Foreman's praise likely includes solicited reviews.
- Trustpilot shows only the latest 20 Odoo reviews of 1,339.

## 9. Sources

Primary, fetched 4 December 2026:

- Apple App Store public review feeds (`itunes.apple.com/{country}/rss/customerreviews/page=1/id={id}/sortby={mostrecent|mosthelpful}/json`):
  - PlanRadar, id 720159081, storefronts EG, SA, AE: https://apps.apple.com/eg/app/id720159081
  - Daftra, id 1347814396, storefronts SA, EG, AE: https://apps.apple.com/sa/app/id1347814396
  - Odoo, id 1272543640, storefronts SA, EG: https://apps.apple.com/sa/app/id1272543640
  - Knowify, id 943052454, storefront US: https://apps.apple.com/us/app/knowify/id943052454
- App IDs and rating counts from Apple's catalog lookup: https://itunes.apple.com/search?term=planradar&entity=software&country=eg, `...term=daftra...country=eg`, `...term=odoo...country=sa`
- Trustpilot: https://www.trustpilot.com/review/odoo.com (3.0, 1,339 reviews), https://www.trustpilot.com/review/contractorforeman.com (4.0, 13), https://www.trustpilot.com/review/daftra.com (1 review, Egypt, Arabic: "من أفضل البرامج المحاسبية في الوطن العربي", 2 Jun 2022), https://www.trustpilot.com/review/planradar.com (0)
- SourceForge: https://sourceforge.net/software/product/Contractor-Foreman/ (35 reviews; page 1 read)

Blocked or empty, not worked around: WebSearch (budget spent, refused on first call), reddit.com (fetch tool block), trustradius.com (403), getapp.com (403), capterra.ae (403), play.google.com (header only), shell probe of review sites (denied by the permission system; not retried).

Earlier files this one builds on: `g11-review-sites-reddit.md`, `k6-reviews-mining.md`, `g3-reviews-forums.md`, `g10-arabic-serp-playstore.md` (this folder); `../conversion/c6-faq-objections-pricing.md`; `../buyers/u5-personas-jtbd.md`.
