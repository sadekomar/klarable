# G19. Egyptian and Gulf engineers on daily reports, in their own words (search run)

Track: no earlier track (u4, g12) found an Egyptian or Gulf site engineer, PM or contractor owner speaking in his own words about daily reports, because search was not available. Use up to 30 WebSearch calls plus WebFetch to find public first-person sources (YouTube, public Facebook posts, arab-eng snippets, LinkedIn posts, Medium, Quora, Hsoub I/O, Egyptian theses). Answer: time taken, time of day, who reads it, format, what goes wrong, owner complaints, their words. Say which c1, u5 and t3 lines hold or break. Update the phrase bank from k6, g3 and g10.

Date: 4 December 2026. Read after `g12-egypt-engineer-voice.md`. Nothing from g12 is repeated unless this run changes it.

---

## 0. Read this first: search failed again

- **WebSearch was used up before this track started.** I sent 3 searches ("التقرير اليومي لمهندس الموقع", "ازاي تكتب تقرير يومي مهندس موقع", "مهندس تنفيذ تقرير يومي youtube"). All 3 came back "this turn's web search budget is used up (limit: 200 WebSearch calls per turn, shared by every agent in it)". This is the **fifth track in a row** to hit the same wall (K4, G8, G10, G12, now G19). The tool told me not to work around it with curl, a browser, or a reader, proxy or archive service. I did not.
- **So the core ask failed again.** YouTube videos, Facebook posts, LinkedIn posts, forum threads and Quora answers can only be found by search. **This file quotes no Egyptian or Gulf engineer, PM or owner in his own words.** The gap u4 named is still open.
- **Direct fetches tried (no search box):** Hsoub I/O engineering community (403), Medium's `site-engineer` tag page (403), ScienceDirect article pages (403 or "Redirecting"). arab-eng.org, Wuzzuf, Bayt, Forasna, Reddit and the AUC thesis PDF were already blocked in g12; I did not retry them.
- **What did load:** one peer-reviewed Egyptian delay study in full (PubMed Central), two more abstracts looked up by DOI (OpenAlex, a lookup by identifier, not a search), the AUC thesis abstract page again, and Daftra's Arabic daily-report template page again.

**What the orchestrator should do:** run this track **first** in a fresh turn, before any other track spends the shared 200-search budget. Section 7 has the 30 queries ready, in order.

Evidence key (same as u4 and g12): **A** primary and strong. **B** primary but limited. **C** indirect or self-selected. **D** vendor content or opinion. **[K]** known practice, no source this session. **[I]** my inference.

---

## 1. The short version

1. **No first-person voice found.** Search budget was gone; every place engineers talk is reached through search or a login. (Status)
2. **The seven questions are still unanswered from the engineer's mouth.** Time taken, time of day and format are not stated in any source reached in u4, g12 or here. Who reads it is answered only by employers (g12) and one vendor (Daftra). See the table in section 3.
3. **New, solid, but indirect: Egyptian delay research names the owner's side of the problem.** Marzouk and El-Rasas (2014) surveyed 33 experts (11 owners, 11 consultants, 11 contractors). By frequency, "Poor site management and supervision" ranks 6th and "Slow decision making" 10th; "Lack of communication between the parties" is on the list too. (B: real study, small sample.)
4. **Their case study is a delay claim, cut by the consultant.** A contractor on 16 residential buildings in 6th of October City (24 months, EGP 62.25 million) claimed four delay events, including 4 months and 180 days for two of them. After negotiation the consultant recommended **132 days in total**, and **zero** for the 180-day holidays event. The paper does not say records decided it, so do not claim that. It does show, in an Egyptian source, that delay days are argued event by event, which is what a daily record is for. (B for the facts; [I] for the link to records.)
5. **The AUC thesis (Azzam, 2019) still gives the only Egyptian line on why staff accept or reject new tools:** a technical advantage (saving time or effort) or a psychological one (higher social or professional standing). Sample size is still not stated on the abstract page. (B)
6. **Daftra names three readers of the report:** the project owner (is the project on schedule), contractors (state of materials and equipment), the project manager (technical and safety review). It also says the engineer reviews, approves and "submits it to the competent party". Vendor content, but in Egyptian Arabic business register. (D)
7. **Copy verdicts:** no c1, u5 or t3 line is broken by evidence; none is newly confirmed by an engineer's voice. One internal tension is worth fixing now: u5 says the engineer writes "at night" and dreads "the 8 pm report", while t3's sample stamp is "Report sent. 17:42." and c1 promises the owner the PDF "by evening". Section 4.
8. **Phrase bank:** merged from k6, g3, g10 and g12, with every entry tagged by who said it (field user, buyer, employer, vendor, unverified). Arabic field words remain unverified from engineers. Section 5.

---

## 2. What this run found

### 2.1 Marzouk and El-Rasas (2014), Egyptian delay causes (B)

Source: Marzouk, M. M. and El-Rasas, T. I. "Analyzing delay causes in Egyptian construction projects." *Journal of Advanced Research* 5(1), 2014. Open access: https://pmc.ncbi.nlm.nih.gov/articles/PMC4294731/ (DOI 10.1016/j.jare.2012.11.005). Read in full on 4 December 2026.

- **Method:** causes from literature, expert interviews, then a questionnaire to **33 experts, 11 each from owners, consultants and contractors**. Frequency, severity and importance indices. (Abstract and paper.)
- **Top ten by frequency index (verbatim cause names):** 1 "Type of project bidding and award (negotiation, lowest bidder)" 68.94; 2 "Ineffective planning and scheduling of project" 68.94; 3 "Variation orders/changes of scope by owner during construction" 66.67; 4 "Late in revising and approving design documents by owner" 65.15; 5 "Finance and payments of completed work by owner" 64.39; 6 "Poor site management and supervision" 64.39; 7 "Low productivity level of labors" 64.39; 8 "Difficulties in financing project by contractor" 63.64; 9 "Effects of subsurface conditions" 62.12; 10 "Slow decision making" 57.58.
- **Most important by importance index:** "Finance and payments of completed work by owner" (58.54). Most severe: "Shortage of construction materials in market" (93.9).
- **Also on the list:** "Lack of communication between the parties", "Delay in approving shop drawings and sample materials", "Delay in preparation of shop drawings and material samples".
- **Not on the list:** nothing about site records, daily reports or documentation of work done. Delay surveys in Egypt measure causes of delay, not the paperwork that proves them. That is itself a finding: the evidence for "records win claims" in Egypt still rests on u3 and g13 (FIDIC and legal sources), not on field surveys.
- **Case study:** contractor v. owner, 16 residential buildings with utilities and landscape, 6th of October City, 24 months, EGP 62.25 million. Events claimed: (A) a drivers' and tractor subcontractors' strike, 1 month; (B) the 25 January 2011 revolution, from that date to the end of the event; (C) extra work on upper ground beams ("semells") because of a higher ground floor, 4 months; (D) official holidays, 180 days. The consultant recommended **132 days**: 21 for A, 75 for B, 36 for C, **0 for D**.

What it means for Klarable (each line [I]):
- **Payments and approvals are the owner's real fears.** Payment of completed work tops importance. That supports the technical office and mostakhlas angle in u5 (the record feeds the monthly claim), not only the "what happened today" angle.
- **Days are argued event by event, and most claimed days were not granted.** The page can say "every day is on the record" without saying "you will win your claim". The legal limits from g13 still apply.
- **"Poor site management and supervision"** is how owners and consultants describe the site side in survey language. The page should never echo it at the engineer; it is the owner's frame.

### 2.2 Ranking after the revolution (abstract only)

Aziz, R. F. "Ranking of delay factors in construction projects after Egyptian revolution." *Alexandria Engineering Journal* 52(3), 2013. DOI 10.1016/j.aej.2013.03.002 (abstract via OpenAlex lookup; ScienceDirect page 403). 99 factors in 9 groups, ranked by relative importance index after 25 January 2011. The abstract gives no factor names, so nothing is quoted here. Worth reading in full in a turn where the PDF loads. (B, abstract only)

### 2.3 AUC thesis, re-read (B)

Azzam, A. (2019). "Users' obstacles to ICT adoption in Egyptian construction companies." AUC MS thesis, https://fount.aucegypt.edu/etds/721/ . Abstract page loaded; PDF not tried again (403 in g12). Questionnaires plus expert interviews, ten adoption factors from acceptance models, a causal loop model. Core finding, unchanged: employees resist new ICT unless it gives a technical advantage (saving time or effort) or a psychological one (higher social or professional standing); managers should weigh the psychological side more. Sample size not stated on the page.

### 2.4 Daftra template page, re-read (D)

https://www.daftra.com/templates/نموذج-تقرير-يومي-لمهندس-الموقع (fetched 4 December 2026)

- Definition: "سجل يقوم مهندس الموقع بإعداده لتوثيق جميع تفاصيل العمل التي حدثت خلال اليوم" (a record the site engineer prepares to document all the details of the work that happened during the day).
- Last step: "مراجعة واعتماد التقرير من قِبل مهندس الموقع وتقديمه للجهة المختصة" (the site engineer reviews and approves the report and submits it to the competent party).
- Readers: the owner "يستفيد من التقرير لمعرفة مدى التزام المشروع بالجدول الزمني" (uses it to know whether the project keeps to the schedule); contractors "يعتمدون على التقرير لمعرفة حالة المواد والمعدات" (rely on it for the state of materials and equipment); the PM "يستخدم التقرير لمراجعة الجوانب الفنية" (uses it to review technical aspects).
- Problems: the report records "أي مشكلات أو ملاحظات قد تطرأ" (any problems or notes that come up), for later technical or legal reference.
- Formats offered: Word, Docs, PDF. No Excel. No time, no length, no user comments.

---

## 3. The seven questions: what is known now

| Question | Best answer today | Source and strength | Engineer's own voice? |
| --- | --- | --- | --- |
| How long the report takes | **Not known.** No source in u4, g12 or g19 states minutes. | none | No |
| Time of day it is written | **Not known.** u5's "at night, from memory and the WhatsApp scroll" is the brand's hypothesis from `discovery/insights.md`; global field-app reviews say the same (k6 2.5, 3.3). Nothing Egyptian. | [K]; C (global) | No |
| Who reads it | Line above first: senior engineer, site manager, PM, "management"; sometimes client or main contractor (g12, 271 job ads). Owner, contractors and PM (Daftra). Consultant on FIDIC jobs (u3). | B (ads), D (Daftra) | No |
| Format | Office files and templates are the only formats in evidence: MS Office or Excel in job ads (g12), Word/Docs/PDF templates (Daftra). No field app is asked for in 242 ads; WhatsApp is never named (g12). Paper and WhatsApp photos are [K]. | B, D, [K] | No |
| What goes wrong | From employers: "paperwork", the same facts rewritten daily, weekly and monthly (g12). From Egyptian delay research: poor site management and supervision, lack of communication, slow decisions (2.1). From global field reviews: lost drafts, signal, retyping, night writing (k6). | B, C | No |
| What owners complain about | Survey language only: payment of completed work, approvals, variation orders, "poor site management and supervision" (2.1). Employer language: "close monitoring", "escalate issues" (g12). No owner quoted. | B | No |
| Their words | Arabic: vendor and employer register only (section 5). English: employer ads (g12), global reviews (k6, g3). | B, C, D | No |

**Plain reading:** we know what employers and vendors say the report is for. We still do not know what it costs the engineer, when he writes it, or how he talks about it.

---

## 4. Copy lines in c1, u5 and t3: confirm, break, or untested

No line is broken by evidence. None is confirmed by an engineer. The verdicts below rest on employer, vendor and study evidence.

### c1 (hero)

| Line | Verdict | Why |
| --- | --- | --- |
| H1 "Every site's daily report, on your phone by evening." | **Holds (words), untested (timing)** | "Daily report" and "site" are the exact words employers use (g12) and Daftra uses (التقرير اليومي, مهندس الموقع). "By evening" is untested; see the tension below. |
| Eyebrow "Daily site reports for construction and contracting companies" | **Holds** | Matches employer and vendor wording in English and Arabic (شركات المقاولات). |
| Sub "Your site engineers fill in one report a day on their phones..." | **Holds for "site engineers fill in"** (g12 B); **"on their phones" untested** | No source shows how the report is filled today. Job ads ask for MS Office, which hints at a laptop or office PC step [I]. |
| Sub "...who worked, what got done and what stopped work." | **Holds** | Manpower, progress and delays/obstacles are the three items employers list most (g12); Daftra lists the same. |
| Alt H1 "Know what happened on every site today, before anyone calls." | **Untested** | "Before anyone calls" assumes chasing calls. Owners' survey language is about approvals and payments, not calls (2.1). Keep it a test variant. |

### u5 (personas)

| Line | Verdict | Why |
| --- | --- | --- |
| "Writes the daily report, often at night, from memory and the WhatsApp scroll" | **Untested** | No Egyptian source on time of day. Keep tagged [H]. |
| "Not dread the 8 pm report" / "Being called at 9 pm for numbers" | **Untested** | Same. Do not put clock times on the page from these. |
| Owner's job: "stop being surprised" | **Partly supported in survey language** | Owners rank payment, approvals and variation orders as top delay causes (2.1). "Surprise" is our word, not theirs. |
| "The technical office is the hidden champion... month-end dig to support the payment claim" | **Supported in shape** | "Finance and payments of completed work by owner" is the most important cause by importance index (2.1); technical office ads own the مستخلصات (g12). Pain still unheard. |
| "Saving time and being seen" (engineer's job) | **Holds (B)** | Azzam re-read (2.3). Still the only Egyptian source. |
| Never say "track", "monitor", "see everything" | **Holds, and sharper** | Employers and surveys speak about the site in "monitoring" and "poor supervision" terms (g12, 2.1). The page must not borrow the owner's frame when it speaks to the engineer. |
| Interview test: credit, cover or stop the calls | **Still open** | No voice found. |

### t3 (brand concept and page story)

| Line | Verdict | Why |
| --- | --- | --- |
| "Your engineer fills in one report a day." | **Holds** | Employers write exactly this duty (g12). |
| "Report sent. 17:42." | **Untested, and in tension with u5** | If the engineer really writes at night (u5), 17:42 shows the product's promise, not today's habit. That is fine only if the page frames it as the change ("sent before you leave site"), and only if the product can make it true. Decide which story the page tells. |
| "Before anyone asks." | **Untested** | Same as the c1 alt: built on chasing, which no Egyptian source has shown yet. Keep, but it is the first line to check in Mohammed Shoukry's calls. |
| "Every day is saved. Open any day again." / "On the record." | **Supported in shape** | Delay days are argued event by event and mostly cut (2.1 case study). Keep the claim modest: saved, findable, dated. Never "win your claim". |
| Missed day as a coral hole, "Missed" / "Not sent yet" | **No evidence either way** | Owners do want late sites flagged (employers' "escalate issues"); the engineer may read it as surveillance. "Not sent yet" is the kinder default. |

### The tension to settle now

u5 says the report happens at night. c1 promises the owner the PDF "by evening". t3 stamps it 17:42. Three files, three clocks. Pick one story for the page: **"filled in through the day, sent before the engineer leaves site, in the owner's hands by evening"**. That is the behaviour k6 reviewers praise most ("do your dailys as you walk the job", C). It is also the one claim that does not depend on knowing today's habit, because it describes the product, not the market. Confirm in interviews before adding any clock time.

---

## 5. Phrase bank, merged and tagged

Merged from k6 section 5, g3 section 6, g10 section 5 and g12, plus this run. Each entry says who said it. **Field** = a field user in a public review (global, mostly US and UK; k6, g3). **Buyer** = owner or office reviewer (g3). **Employer** = Egyptian, UAE or Saudi job ad (g12). **Vendor** = regional vendor page (g10, Daftra). **Study** = peer-reviewed or thesis wording. **Unverified** = plausible, not seen in a source. Use words, not quotes, on the page unless permission is obtained.

### 5.1 English: what they call it

| Phrase | Who | Note |
| --- | --- | --- |
| daily report, site report, daily site report | Field, Employer | Core. All three regions. |
| daily progress report, DPR | Employer (UAE, KSA), Vendor (Odoo) | Gulf and consultant register. |
| site diary | Employer (Dubai), Field (UK) | Consultant and UK register. |
| daily, weekly and monthly progress reports | Employer (Egypt, UAE, KSA) | Said as one set. |
| daily field report, field orders, RFIs | Employer (Egypt) | Large-firm register. |
| manpower, labour, equipment, materials, site photographs, inspection requests | Employer | The report's contents, in their order of frequency. |
| dailies, daily log, man count, snags, punch, sign off | Field (global) | Not seen in Egyptian or Gulf sources. Avoid "dailies" and "punch" on an Egypt-first page. |

### 5.2 English: the pain

| Phrase | Who |
| --- | --- |
| "preparing site reports and filling in other paperwork" | Employer (Egypt, three ads) |
| "escalate issues to the project manager", "report deviations from programme" | Employer |
| "poor site management and supervision", "lack of communication between the parties", "slow decision making" | Study (Egypt, owner, consultant and contractor experts). Owner's frame; never aim at the engineer. |
| "Daily Report pain in the neck", "a dull and boring job" | Field |
| "trying to remember what events happened that day" | Field |
| "sitting behind the desk while all of the employees have gone home" | Field |
| "start all over", "too many steps" | Field |
| "only useful to upper management who don't have to use it", "forced to use this app for work" | Field |
| "too time consuming to look through each day", "easy to get micromanaged" | Buyer |
| "images get very compressed when loaded into pdf" | Buyer |

### 5.3 English: the win

| Phrase | Who |
| --- | --- |
| "do your dailys as you walk the job" | Field |
| "the owners love getting my reports", "makes me look like the professional I believe I am" | Field |
| "just as they were visiting the site everyday", "without trekking out to each site" | Field, Buyer |
| "so I don't have to try to think back to last week or months" | Field |
| "very professional looking reports", "clients love the reports it generates" | Buyer |
| "the photos having a time stamp", "an instant record of issues" | Buyer |
| "saving time or effort", "higher social or professional standing" (paraphrase of the abstract) | Study (Egypt, Azzam) |

### 5.4 Arabic

No Egyptian or Gulf engineer's own words yet. Status column says what kind of source.

| Arabic | English | Status |
| --- | --- | --- |
| التقرير اليومي / تقرير يومي | daily report | Vendor (Daftra 17 uses, Barakat, Taqnix); not yet heard from an engineer |
| نموذج تقرير يومي لمهندس الموقع | site engineer's daily report template | Vendor (Daftra title); the searcher phrase per G1, SERP not observed |
| مهندس الموقع | site engineer | Vendor (Daftra 19 uses) |
| سجل يقوم مهندس الموقع بإعداده لتوثيق جميع تفاصيل العمل | a record the site engineer prepares to document all the work | Vendor (Daftra, this run) |
| تقديمه للجهة المختصة | submit it to the competent party | Vendor (Daftra, this run); formal register |
| مالك المشروع | project owner | Vendor (Daftra) |
| الالتزام بالجدول الزمني | keeping to the schedule | Vendor (Daftra, this run); the owner's reason |
| حالة المواد والمعدات | state of materials and equipment | Vendor (Daftra, this run) |
| العمالة / عدد العمال / المعدات / الأعمال المنجزة / التأخيرات / غدا / التوقيع | manpower / headcount / equipment / work done / delays / tomorrow / signature | Vendor (g10) |
| الوردية / إرسال الوردية | shift / submit the shift | Vendor (Taqnix UI) |
| مستخلص / مستخلصات | payment claim(s) | Vendor (Daftra, Wafeq), Employer (one Egyptian ad, in brackets after "Progress Claims & Payment Certificates") |
| المقايسات | BOQ | Forum (Officena, G8) |
| مهندسة مكتب فني | (female) technical office engineer | Employer (one aluminum firm ad, g12) |
| توفير الوقت والتخلص من الأعمال الورقية | save time and get rid of paperwork | Vendor (PlanRadar UAE) |
| الديلي ريبورت / الريبورت اليومي | "the daily report", English loanword | **Unverified**; top test for Mohammed's calls and YouTube titles |
| مهندس التنفيذ / الريس / رئيس العمال / الفورمان / الاستشاري | execution engineer / foreman / consultant | **Unverified** [K] |
| يومية الموقع / دفتر يومية | site daily / daybook | **Trap**: accounting journal (g10, Strong); يومية also means a day's wage [K] |
| الموقع alone | site or website | **Trap** (g10, Strong) |
| وضوح | clarity | **Taken**: PlanRadar's Arabic headline (K4) |

---

## 6. What this means for the landing page

1. **Keep the words employers and vendors share:** "daily site report", "site engineer", "manpower", "equipment", "work done", "delays", "photos", "signature". These are verified in three countries. (B)
2. **Settle the clock story** (section 4): filled through the day, sent before leaving site, PDF by evening. No minutes and no clock times as market facts. (u4 rule stands)
3. **Give the payment claim a place.** Egyptian experts rank payment of completed work as the most important delay cause. A short "your technical office builds the monthly claim from the same days" line fits, if the product supports it. (B for the ranking, [I] for the line)
4. **Speak about records modestly.** "Every day saved, dated, with photos" is safe. "Win your claims" is not; the Egyptian case shows most claimed days cut, for reasons the paper does not tie to records. (B; g13 limits)
5. **Keep the owner's survey words off the engineer's section.** "Supervision", "monitoring", "poor site management" are how owners and consultants describe the site. The engineer's section speaks of time saved and credit (Azzam). (B; [I])
6. **Nothing here changes the hero H1.** It stays the strongest tested option in c1.

---

## 7. Protocol for the turn that has search budget (run this first)

Budget: 30 WebSearch calls. Record for each hit: URL, date, author role (engineer, PM, owner, trainer), country, language, the verbatim line, and its answer to the seven questions. No names in the repo beyond public authors of public posts; no screenshots of private people.

**Arabic, Egyptian voice (12):**
1. التقرير اليومي لمهندس الموقع
2. ازاي تكتب تقرير يومي مهندس موقع
3. مهندس تنفيذ تقرير يومي
4. الريبورت اليومي مهندس موقع
5. "الديلي ريبورت" موقع
6. مهندس موقع تقرير يومي واتساب
7. يوم في حياة مهندس موقع
8. مشاكل مهندس الموقع مع المكتب الفني
9. مهندس الموقع بيكتب التقرير بالليل
10. تقرير يومي مهندس موقع excel
11. مستخلص التقرير اليومي مكتب فني
12. صاحب شركة مقاولات متابعة المواقع واتساب

**YouTube, both languages (6):**
13. site:youtube.com تقرير يومي مهندس موقع
14. site:youtube.com مهندس موقع نصائح
15. site:youtube.com "daily report" site engineer Egypt
16. site:youtube.com "day in the life" site engineer Dubai
17. site:youtube.com "site engineer" Saudi daily report
18. site:youtube.com مهندس مكتب فني مستخلصات

**LinkedIn and blogs (6):**
19. site:linkedin.com/posts "site engineer" "daily report" Egypt
20. site:linkedin.com/posts "daily report" WhatsApp construction
21. site:linkedin.com/pulse "daily report" construction Egypt
22. site:linkedin.com/posts "مهندس موقع" "التقرير اليومي"
23. site:medium.com site engineer daily report Egypt OR Dubai OR Saudi
24. site:ar.quora.com مهندس موقع تقرير يومي

**Forums and theses (6):**
25. site:arab-eng.org التقرير اليومي
26. site:io.hsoub.com مهندس موقع
27. site:fount.aucegypt.edu "daily report" OR "site documentation"
28. site:journals.ekb.eg "daily report" construction
29. site:journals.ekb.eg construction claims documentation Egypt
30. site:facebook.com مهندسين تنفيذ التقرير اليومي

Then fetch each openly loadable hit in full. Read YouTube descriptions and, where shown without login, top comments. Code every line into the section 3 table.

**If search fails a sixth time:** stop sending this track to agents. Give it to a person with a browser for one afternoon (Facebook groups "مهندسين تنفيذ" and "مهندس موقع", YouTube comments on the top three Arabic daily-report videos, Wuzzuf ads for small contractors), and add the two g12 interview questions plus one more to Mohammed Shoukry's calls: "What time did you send yesterday's report, and where were you when you wrote it?"

---

## 8. Sources

Fetched 4 December 2026:

- Marzouk, M. M. and El-Rasas, T. I. (2014). Analyzing delay causes in Egyptian construction projects. *Journal of Advanced Research* 5(1). https://pmc.ncbi.nlm.nih.gov/articles/PMC4294731/ (full text; B)
- Aziz, R. F. (2013). Ranking of delay factors in construction projects after Egyptian revolution. *Alexandria Engineering Journal* 52(3). https://doi.org/10.1016/j.aej.2013.03.002 (abstract via https://api.openalex.org/works/doi:10.1016/j.aej.2013.03.002 ; full text 403; B, abstract only)
- Assaf, S. and Al-Hejji, S. (2006). Causes of delay in large construction projects. *International Journal of Project Management*. https://doi.org/10.1016/j.ijproman.2005.11.010 (metadata only, no abstract; not used for claims)
- Azzam, A. (2019). Users' obstacles to ICT adoption in Egyptian construction companies. AUC MS thesis. https://fount.aucegypt.edu/etds/721/ (abstract; B)
- Daftra, نموذج تقرير يومي لمهندس الموقع. https://www.daftra.com/templates/نموذج-تقرير-يومي-لمهندس-الموقع (D)

Re-used from earlier tracks: `g12-egypt-engineer-voice.md`, `u4-user-voice.md`, `u5-personas-jtbd.md`, `u3-records-claims.md`, `g13-legal-records-verify.md`, `../conversion/c1-hero-value-prop.md`, `../taste/t3-brand-concept.md`, `../competitors/k6-reviews-mining.md`, `../competitors/g3-reviews-forums.md`, `../competitors/g10-arabic-serp-playstore.md`.

Attempted and refused or blocked, not bypassed: WebSearch (3 of 3, turn budget used up), https://io.hsoub.com/engineering (403), https://medium.com/tag/site-engineer (403), https://www.sciencedirect.com/science/article/pii/S1110016813000318 (403), https://linkinghub.elsevier.com/retrieve/pii/S1110016813000318 (redirect page only).
