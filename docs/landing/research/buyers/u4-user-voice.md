# U4. The site engineer and foreman voice

Track: what site engineers and foremen say about daily reporting. What they hate, how long it takes, and what would make them adopt a tool. Channels asked for: forums, Reddit, Arabic Facebook and LinkedIn groups of Egyptian engineers, YouTube comments.

Date: 4 December 2026.

## 0. Read this first: what I could reach

Be clear about the limits of this file before using it.

- **Web search was used up before my first query.** The run has a shared budget of 200 searches, and other agents had spent it. I could not search for threads, groups or videos. I did not query search engines any other way.
- **Every forum I could name directly was blocked.** reddit.com (fetch tool cannot reach it), arab-eng.org (ملتقى المهندسين العرب, 403), contractortalk.com (redirects to a paid bot gate), eng-tips.com (403), wuzzuf.net and bayt.com job pages (403), ScienceDirect (403), the AUC thesis PDF (403). I did not use proxies, archives or reader services to get around blocks.
- **Facebook groups and most LinkedIn posts need a login.** They also hold named private people. They were not attempted. They should be read by a human (Section 9).
- **YouTube comments** cannot be found without search or reached without the API. Not done.
- **A request to install a scraping library was refused** by the session's permission check. I stopped there.

What this file does instead:

1. Re-reads the **4,256 Google Play reviews** already mined in `docs/landing/research/competitors/k6-reviews-mining.md` through one lens only: the person who fills the report. Play reviewers of field apps are mostly foremen, superintendents and site engineers. That is the closest primary voice we have.
2. Adds **new verified sources** that k6 and u1 did not have: the full ranking table from Marzouk and El-Rasas (Egyptian delay causes, now read in full on PubMed Central, which u1 could not open), the AUC thesis by Azzam on why Egyptian construction staff resist new software (abstract), and O*NET's task and work-context data for first-line construction supervisors.
3. Connects these to the repo's own hypotheses (`brand/discovery/insights.md`, `brand/platform.md`) and says which are supported, which are untested, and how to test them fast.
4. Gives a **concrete plan** for a human to collect the Egyptian voice in a few days (Section 9), because that is the biggest gap.

**Evidence strength for the whole file: Moderate for "what field users hate and praise in software", Weak for "what Egyptian site engineers specifically say".** No Egyptian engineer is quoted below except one Arabic Play review already in k6. Nothing here is invented. Where I state something from general knowledge of Egyptian sites, it is tagged **[K]** and must be checked in interviews.

Rating key: **A** primary and strong (official data, peer-reviewed, large primary sample). **B** primary but limited (thesis abstract, small survey). **C** indirect or self-selected (app store reviews, vendor data). **D** opinion or vendor marketing. **[K]** known practice, no source this session. **[H]** hypothesis from the repo, untested.

## 1. Who we are talking about

Two different people fill or feed the report on an Egyptian site. The landing page must not blur them. **[K]**, to verify.

| Person | Arabic word on site | What they do with the report | Phone and language |
| --- | --- | --- | --- |
| Site engineer of the contractor | مهندس الموقع / مهندس التنفيذ | Writes the daily report, usually in the evening, often in English or mixed English and Arabic, on an Excel or consultant template. Sends it to the PM, the owner, and the consultant. | Smartphone, mostly Android (about 83% in Egypt, u1 §7). Comfortable with apps. |
| Foreman / site supervisor | الريس / المراقب / ملاحظ العمال | Counts labour by trade and equipment in the morning. Sends photos and voice notes during the day. Rarely writes the formal report. | Smartphone, WhatsApp heavy, Arabic, voice notes more than typing. |
| Consultant's resident engineer | مهندس الاستشاري / المهندس المقيم | Reads, checks and signs the contractor's daily report. Asks for it. | Not our user, but the reason the report exists on formal jobs. |

The brand platform speaks of "the foreman". The buying evidence (u1 §5) and the job of writing the report point at the **site engineer** as the main daily user, with the foreman as a feeder. The page can honour both: "the engineer fills it, the foreman can send to it".

## 2. What they hate about reporting today

Ranked by how strongly the evidence supports it. Quotes are from Google Play reviews collected in k6 (C), copied exactly, typos kept. Each links to the app page, where the review sits under "See all reviews".

### 2.1 Doing it at night, from memory, after everyone has gone home (Supported, C; Egypt [H])

The report is written at the end of a long day, alone, by reconstructing what happened. This is the pain field users name when they praise a tool that fixes it.

- "doing my daily reports on the go not sitting behind the desk while all of the employees have gone home". Raken, 5 stars, 2019-08-02. [Play](https://play.google.com/store/apps/details?id=com.raken&hl=en_US)
- "This keeps them from waiting until the end of the day or the end of the week and trying to remember what events happened that day that need to be recorded." Procore, 5 stars, 2021-03-22. [Play](https://play.google.com/store/apps/details?id=com.procore.activities&hl=en_US)
- "New to the whole having to do Daily Report pain in the neck." Raken, 5 stars, 2016-04-05. [Play](https://play.google.com/store/apps/details?id=com.raken&hl=en_US)

O*NET supports the setting: for first-line construction supervisors in the US, 63% report a work week over 40 hours, 41% face time pressure every day, and 59% work outdoors in all weather every day. "Record information, such as personnel, production, or operational data on specified forms or reports" is rated 66 out of 100 for importance. A, US data. [O*NET 47-1011.00](https://www.onetonline.org/link/details/47-1011.00)

In Egypt, the repo's own description is the same story: the engineer copies counts and notes "into an Excel template or a consultant's form, often from memory and from the WhatsApp scroll" in the evening (u1 §6). [H], untested.

### 2.2 Typing the same thing every day (Supported, C)

Manpower, equipment, the project header and the weather repeat. Retyping them is the most concrete "too many steps" complaint.

- "To complicated, to many repetitive task, should have auti fill, meaning you should not have to fill in the same thing every time ... Only thing you should put in is the date answer questions and change locations if necessary, then e -sighn". Procore, 1 star, 2020-04-24. [Play](https://play.google.com/store/apps/details?id=com.procore.activities&hl=en_US)
- "How many clicks does it take to complete a simple task?" Buildertrend, 1 star, 2025-08-01. [Play](https://play.google.com/store/apps/details?id=com.BuilderTREND.btMobileApp&hl=en_US)
- "Just takes way to long to add a snag (punch) item. May as well hand write it ... I need to add a snag in about 15 to 30 seconds." Fieldwire, 1 star, 2024-02-16. [Play](https://play.google.com/store/apps/details?id=net.fieldwire.app&hl=en_US)

Note the last one: the field user gives his own time budget. **15 to 30 seconds per item.** That is the bar.

### 2.3 Tools that fail on site: signal, data bills, loading (Supported, C; strong for Egypt by inference)

- "thinks field work happens in a office with fiber connection." Procore, 1 star, 2026-09-01. [Play](https://play.google.com/store/apps/details?id=com.procore.activities&hl=en_US)
- "If we have 50% internet, it doesn't send anything unless internet 100% Can do more on a simple whatapp." Procore, 1 star, 2024-09-03. [Play](https://play.google.com/store/apps/details?id=com.procore.activities&hl=en_US)
- "standing around looking like an idiot while I wait, (and wait, and wait) for pages to load". Procore, 1 star, 2023-10-03. [Play](https://play.google.com/store/apps/details?id=com.procore.activities&hl=en_US)
- "it assumes you have unlimited data. Not everyone has unlimited mobile data (including me)." Autodesk PlanGrid, 2 stars, 2019-11-20. [Play](https://play.google.com/store/apps/details?id=com.plangrid.android&hl=en_US)

For Egypt: many engineers pay for their own mobile data on prepaid bundles, and basements, cores and new-city plots have weak signal. **[K]**. The WhatsApp line above matters most: the real alternative works on bad signal.

### 2.4 Losing what they typed (Supported, C; the angriest theme)

- "on multiple occasions I've lost what I've written into daily logs ... when taking an incoming call. There is no auto save function or draft function". Buildertrend, 1 star, 2020-11-12. [Play](https://play.google.com/store/apps/details?id=com.BuilderTREND.btMobileApp&hl=en_US)
- "As I'm filling out daily reports and work logs, everything will disappear and I'll have to start all over." Raken, 1 star, 2022-09-07. [Play](https://play.google.com/store/apps/details?id=com.raken&hl=en_US)

An Egyptian site engineer's phone rings all day. A report that dies on an incoming call is dead on arrival. [K] for the ringing phone.

### 2.5 A tool chosen by someone who does not use it (Supported, C)

- "This app is only useful to upper management who don't have to use it." Procore, 2 stars, 2022-07-26. [Play](https://play.google.com/store/apps/details?id=com.procore.activities&hl=en_US)
- "Good for project management but not so much for the average construction worker on site." Procore, 2 stars, 2022-03-01. [Play](https://play.google.com/store/apps/details?id=com.procore.activities&hl=en_US)
- "Only reason I use it is because my company makes us." Raken, 2 stars, 2022-08-26. [Play](https://play.google.com/store/apps/details?id=com.raken&hl=en_US)
- "Boss made me download this on my personal phone, I'm mad as hell." Procore, 1 star, 2023-09-18. [Play](https://play.google.com/store/apps/details?id=com.procore.activities&hl=en_US)

The last quote names a cost the owner never sees: his software runs on the engineer's personal phone and data.

### 2.6 Feeling watched instead of helped (Partly supported; B and C; Egypt [H])

- "now its a glorified timeclock for field crew and a fancy time waster for management." Buildertrend, 1 star, 2026-08-17. [Play](https://play.google.com/store/apps/details?id=com.BuilderTREND.btMobileApp&hl=en_US)
- The AUC thesis (Section 4.1) finds Egyptian construction staff resist new ICT unless it gives them a time or effort advantage, or raises their standing, and tells managers to attend to "the psychological implications". B. [Azzam 2019](https://fount.aucegypt.edu/etds/721/)
- The repo's insight 5 ("field users fear surveillance software") and platform choice 2 ("being seen over watching") are consistent with this, but no Egyptian engineer has said it yet. [H]

### 2.7 Nobody answers (Untested, [H])

Insight 4 says a foreman's good day disappears into the WhatsApp scroll and only problems get noticed. No review in k6 talks about the lack of a reply; app stores are the wrong place to hear it. This is the single most important thing to ask in interviews (guide question "What happens after you send it? Does anyone answer?").

### 2.8 Foreign words and foreign forms (Weak signal, C)

- "Uses mainly American terminology n phases, not for those British standard terms." Procore, 1 star, 2024-02-10, reviewer Mohamed Faizal. [Play](https://play.google.com/store/apps/details?id=com.procore.activities&hl=en_US)

Egyptian and Gulf site English uses "site report", "manpower", "snag", "BOQ", "consultant", "mostakhlas" (monthly payment claim). Not "dailies", "punch list", "super". [K]

### 2.9 Logins and app friction in Arabic (one review, C)

- PlanRadar, 1 star, 2025-10-28, Play Egypt store: "البرنامج به مشاكل كثيرة في تطبيق الهاتف، وتصميمه به أخطاء برمجية ومعقد ، ويغلق الحسابات ولا يمكن الولوج إلا بصعوبة شديدة". Translation (k6): "The program has many problems in the phone app, its design is buggy and complicated, it locks accounts and you can only log in with great difficulty." [Play](https://play.google.com/store/apps/details?id=com.defectradar&hl=en_US)

This is the only Egyptian field-user voice about a site app found across k6 and this track.

## 3. How long it takes

**Honest answer: we have no verified number for Egypt.** I did not find a study, survey or thread that times the daily report for Egyptian site engineers. Do not put a minutes figure on the page until interviews give one.

What we do have:

| Signal | What it says | Strength |
| --- | --- | --- |
| "I cut my time in half using this program" (Raken, 5 stars, 2019-08-02) | Users notice time saved, in halves, not minutes | C |
| "helped me to catch up on almost two weeks of reports in only a few days" (Raken, 2016-04-05) | Backlogs of unwritten reports are real | C |
| "I need to add a snag in about 15 to 30 seconds" (Fieldwire, 2024-02-16) | The field user's own budget per item | C |
| O*NET: 63% work over 40 hours, 41% daily time pressure | The report competes with a long day | A (US) |
| Interview guide asks "When do you write the daily report? How long does it take?" | The repo already plans to measure it | n/a |

**How to measure it properly (for Omar and Mohammed Shoukry):** ask three things, not one. (1) When do you start the report (clock time)? (2) When is it sent? (3) How many times did you open WhatsApp to remember what happened? Then shadow one engineer from 6 pm to send. The gap between "start" and "sent" is the honest number, and the WhatsApp count is the story. Record ranges, not one average.

**Landing page rule:** until measured, say "in minutes, during the day" and "not at night". Never "saves 2 hours a day".

## 4. What would make them adopt a tool

### 4.1 The Egyptian evidence: a time advantage or a status advantage (B)

Ahmed Azzam's AUC master's thesis (MS Construction Engineering, 2019, advisor Samer Ezeldin) tested ten technology-acceptance factors on employees of Egyptian construction companies, by questionnaire, then validated a manager's evaluation tool and a causal loop model with expert interviews. Its conclusion, from the abstract: employees resist new ICT unless it offers **a technical advantage (saving time or effort)** or **a psychological advantage (raising their social or importance rank in the company)**. It advises managers to give more attention to the psychological side of new software. [fount.aucegypt.edu/etds/721](https://fount.aucegypt.edu/etds/721/)

Limits: abstract only (PDF blocked); sample size not on the landing page. B.

This lines up with the brand platform almost word for word: "his work is recorded and credited, and he stops being chased" (`brand/platform.md`, Value row). Time saved is the technical advantage. Credit and being seen are the status advantage. The page needs both.

### 4.2 What field users praise when a tool sticks (C, from k6's 2,925 four and five star reviews)

1. **Easy** (23.2% of positive reviews). "so easy even i can do it". "ITS EASY FOR FOREMANS AND OTHER TRADES TO USE AND UNDERSTAND."
2. **The report makes the sender look good.** "it makes me look like the professional I believe I am." "the owners love getting my reports." This is the status advantage from 4.1, said by field users themselves.
3. **Fill it in through the day.** "Do your dailys as you walk the job." "speak into it all through the day and all those little notes come together in my daily reports".
4. **It protects you later.** "so I don't have to try to think back to last week or months." "It has saved me thousands in potential issues by effective documentation."
5. **A real person answers support.** "I received help from an ACTUAL person thru the app in less than 5 minutes!!"

### 4.3 Why the record protects the engineer in Egypt (A for the ranking; inference for the link)

Marzouk and El-Rasas surveyed 33 Egyptian experts (11 each from owners, consultants and contractors) on 43 delay causes. Read in full on PubMed Central this session (u1 could not open it):

- **Most important cause overall:** "Finance and payments of completed work by owner" (importance index 58.54%, rank 1; severity 90.9%, rank 3).
- **Second most important:** "Variation orders/changes of scope by owner during construction" (56.57%; also rank 3 by frequency).
- "Poor site management and supervision" is rank 6 by frequency (64.39%). "Slow decision making" is rank 10 (57.58%).
- The paper lists no cause about reporting itself.

Source: Marzouk, M. and El-Rasas, T. I., "Analyzing delay causes in Egyptian construction projects", *Journal of Advanced Research*, 2014 (online 2013), open access. [PMC4294731](https://pmc.ncbi.nlm.nih.gov/articles/PMC4294731/), DOI 10.1016/j.jare.2012.11.005. A, but small sample.

Aziz (2013) ranks 99 delay factors after the 2011 revolution in a practitioner survey; abstract confirmed, rankings not read this session. [DOI 10.1016/j.aej.2013.03.002](https://doi.org/10.1016/j.aej.2013.03.002). B.

What it means for the engineer (inference): the two biggest causes are **late payment** and **owner changes**. Both are fought with records: what was done, on what day, on whose instruction. A dated report with photos and the engineer's signature is his cover when an owner disputes a quantity or a consultant changes a drawing. This is the "cover" reason in platform question 1 ("Why a foreman sends the report: credit, cover, or to stop the calls"). Evidence now leans toward **cover and credit together**; interviews should decide which leads.

### 4.4 Adoption checklist, from the engineer's side

Each item is a condition the evidence says must be true before an engineer adopts willingly. These are product truths the page may only claim once they are real.

| Condition | Evidence | Strength |
| --- | --- | --- |
| Faster than his current Excel plus WhatsApp evening | Azzam (time advantage); k6 "cut my time in half" | B, C |
| Fill during the day, a line at a time | k6 3.3 | C |
| Copy yesterday's manpower and equipment | k6 2.5 | C |
| Never loses a draft, survives a phone call | k6 2.1 | C |
| Works with weak signal, low data | k6 2.2 | C |
| The PDF makes him look professional, under his name | k6 3.2; Azzam (status) | B, C |
| Someone answers ("وصل، تسلم إيدك") | Insight 4; platform | [H] |
| No tracking of him (no GPS trail, no "last seen") | Insight 5; k6 "glorified timeclock"; Azzam | B, C, [H] |
| Uses his words: manpower, BOQ, consultant, snag | k6 2.8 | C |
| Login once, no loops | k6 2.3, 2.9 | C |
| Not paid for by his own data bundle without a say | k6 "on my personal phone" | C, [K] |

## 5. Egyptian context the voice will carry (all [K], verify in interviews)

- **WhatsApp is the system today.** Site groups with the owner, PM, engineer and foreman. Voice notes from foremen. Photos without dates. The report gets sent into the same group as a PDF or a photo of paper.
- **Two languages.** Engineers write formal reports and talk to consultants in English or mixed; foremen and labour speak Egyptian Arabic. The product can be bilingual inside; the site stays English per FINAL.md.
- **Humour is how sites cope.** "Inshallah tomorrow", the concrete truck at noon, the client who changes the drawing again (insight 8). The voice is warm and sarcastic about the chaos, never about the person.
- **The engineer is young and mobile.** Site engineers in Egypt are often in their first ten years of work and move between companies. [K]. A tool that makes his record portable and his work visible matters to his career, which is the status advantage again.

## 6. Working phrase bank

Use the words, not other people's reviews, on the page.

**English, from field reviews (k6, C):** "daily report", "site report", "site diary", "manpower", "man count", "man hours", "snags", "photo documentation", "sign off", "do it as you walk the site", "trying to remember what happened", "start all over", "too many clicks", "only useful to management", "makes me look professional", "the owners love getting my reports", "so I don't have to think back to last week".

**Egyptian site Arabic, working glossary [K], unverified this session.** For Omar and Mohammed Shoukry to confirm in interviews and for the product UI, not for the English site:

| Arabic | Meaning on site |
| --- | --- |
| التقرير اليومي | the daily report |
| العمالة / الأنفار | labour / headcount (one "nafar" per worker) |
| اليومية | a day's wage; day labour |
| المعدات | equipment |
| الأعمال المنفذة | work done |
| البنود / المقايسة | BOQ items / the bill of quantities |
| المستخلص | the monthly payment claim |
| الاستشاري | the consultant |
| الريس / المراقب | foreman / supervisor |
| صبّة | a concrete pour |
| معاك ورق؟ | "Do you have it on paper?" (the record protects you; `brand/platform.md`) |
| تسلم إيدك | "Bless your hands", thanks for work done |

## 7. What this means for the landing page

Recommendations. Strength in brackets.

1. **Give the engineer a seat in the hero, not just the owner.** The owner buys, the engineer decides if it lives. Direction: "Your site engineer fills it in on his phone during the day. You get the day's report as a clean PDF every evening." (C, B)
2. **Name the evening.** One section that shows the engineer's night as it is: Excel open, scrolling WhatsApp to remember, the report sent at 10 pm. Then the same evening with Klarable: the report already done, he goes home. The platform line "كده يومك خلص. روّح." in English: "Your day's done. Go home." Good art moment for the scroll page. (C; [H] for Egypt)
3. **Say the status part out loud.** "A report with your name on it that the owner actually reads." Show the signature and the engineer's name on the sample PDF. This is Azzam's psychological advantage. (B)
4. **Show the record protecting him.** A small story panel: the owner disputes a quantity at month end; the engineer opens the dated report with photos. Tie it to the mostakhlas without legal claims. (A for payments as top delay cause; inference for the link)
5. **Promise only the four field basics, each one proven on screen, once true:** never loses a draft (a call interrupts, text still there); copy yesterday's manpower; works on weak signal and sends later; photos dated on the image. (C)
6. **No watching words.** Never "track", "monitor your crew", "see who opened the app", "GPS". Use "seen", "counted", "on the record". (B, C, [H])
7. **Answer "Why not WhatsApp?" in the engineer's terms.** WhatsApp is fast but nothing in it is a record: photos get buried, voice notes can't be signed, the owner can't find Tuesday. Klarable keeps WhatsApp speed and adds the record. (C)
8. **Invite the engineer to the demo.** CTA support line: "Bring your site engineer. Thirty minutes with a founder." This answers the "chosen by someone who doesn't use it" failure before it happens, and it is founder-led. (C)
9. **FAQ entries in the engineer's words, for search and AI answers:** "Does it work without signal?", "What happens if I get a call while filling the report?", "Can I copy yesterday's manpower and equipment?", "Does it use a lot of mobile data?", "Do photos show the date and time?", "Does the owner see where I am?" (answer: no), "Can the foreman send photos and voice notes to it?" (only if true). (C)
10. **SEO for the engineer's searches.** Engineers search for templates because Excel is the status quo: "daily site report format", "daily progress report construction", "manpower and equipment daily report", "site engineer daily report template". A free, well-made template page (PDF and Excel) is a fair, indexable entry point. Volumes not checked this session (u1 §8 says the same). (D until checked)
11. **Mascot role.** If the mascot appears near the engineer, it is on his side: it carries his report, it does not watch him. Consistent with `brand/system/mascot-role.md` and platform choice 2. ([H])

## 8. Product notes that fell out (for Omar, not the page)

- Report entry built for one line at a time across the day; a "send" moment in the evening.
- Copy yesterday as the default first step.
- Draft saved on every keystroke; survives app switch and calls.
- Offline queue with a visible "waiting to send" state; Wi-Fi-only photo upload toggle; photo compression.
- Date and time burned into the photo, plus the site name.
- Owner reply in one tap ("Received, thanks") that the engineer sees. This tests insight 4 inside the product.
- No location tracking of users. If an owner asks, the answer is no, by design.
- Foreman path: send photos and voice notes into the day's report without an account full of forms.
- PDF named and signed by the engineer; emailed as a file, not only a link.

## 9. How to close the gap fast (the Egyptian voice)

The biggest gap: we have not heard an Egyptian site engineer in his own words. Here is a concrete plan a human can run in a week. It respects privacy: collect themes and anonymised quotes, never names or screenshots of private people into the repo (CLAUDE.md, "Customers' data").

**A. Read where engineers already talk (two afternoons, in a browser, by a person):**
- Arabic Facebook groups for Egyptian civil and site engineers (search Facebook for "مهندسين مدني", "مهندس موقع", "التقرير اليومي للموقع", "مهندسين تنفيذ"). Look for posts asking for a "daily report format" or "تقرير يومي excel" and read the comments. Count how many ask for templates, and copy what they complain about.
- LinkedIn: posts by Egyptian site engineers about reporting, Procore or "daily report". Note job titles and company sizes.
- arab-eng.org (ملتقى المهندسين العرب): civil and project management sections; threads on "التقرير اليومي" and "تقارير الموقع".
- Reddit: r/civilengineering, r/ConstructionManagers, r/Egypt (search "site engineer", "daily report", "Procore", "Excel").
- YouTube: Arabic videos explaining "التقرير اليومي لمهندس الموقع"; read top comments for pain words and questions.
- Coding sheet: one row per post: channel, date, role, pain, time mentioned, tool mentioned, exact phrase (anonymised). Aim for 60 to 100 rows. Store it outside the repo if it holds names.

**B. Interviews (already designed):** `brand/discovery/interview-guide.md`. Add three questions from this file: (1) clock time you start and send the report; (2) how many times you scroll WhatsApp to remember; (3) "who pays for the data on your phone?"

**C. One evening shadow:** sit with one engineer from 6 pm until the report is sent. Time each step. Photograph the template with all customer details hidden.

**D. A five-question WhatsApp poll** to engineers Mohammed Shoukry knows: when do you write it, how long, what tool, does anyone reply, what would you never want an app to do. Report counts, not percentages, under 30 replies.

**E. Rerun this track** when search budget is available, to pull the Reddit and forum threads and the full AUC thesis.

## 10. Sources

New this track, verified:

- Marzouk, M. and El-Rasas, T. I. (2014). Analyzing delay causes in Egyptian construction projects. *Journal of Advanced Research*. Full text: https://pmc.ncbi.nlm.nih.gov/articles/PMC4294731/ (DOI 10.1016/j.jare.2012.11.005). Metadata via https://api.semanticscholar.org/graph/v1/paper/DOI:10.1016/j.jare.2012.11.005
- Azzam, A. (2019). Users' obstacles to ICT adoption in Egyptian construction companies. MS thesis, The American University in Cairo. https://fount.aucegypt.edu/etds/721/ (abstract; PDF returned 403)
- Aziz, R. F. (2013). Ranking of delay factors in construction projects after Egyptian revolution. *Alexandria Engineering Journal*. https://doi.org/10.1016/j.aej.2013.03.002 (metadata and summary only)
- O*NET OnLine, 47-1011.00 First-Line Supervisors of Construction Trades and Extraction Workers. https://www.onetonline.org/link/details/47-1011.00

From earlier tracks in this repo, re-read for this lens:

- k6, Google Play reviews (4,256), `docs/landing/research/competitors/k6-reviews-mining.md`. App pages: https://play.google.com/store/apps/details?id=com.raken&hl=en_US , https://play.google.com/store/apps/details?id=com.procore.activities&hl=en_US , https://play.google.com/store/apps/details?id=net.fieldwire.app&hl=en_US , https://play.google.com/store/apps/details?id=com.BuilderTREND.btMobileApp&hl=en_US , https://play.google.com/store/apps/details?id=com.plangrid.android&hl=en_US , https://play.google.com/store/apps/details?id=com.defectradar&hl=en_US
- u1, Egypt market, `docs/landing/research/buyers/u1-egypt-market.md`
- `brand/discovery/insights.md`, `brand/discovery/interview-guide.md`, `brand/platform.md`

Attempted and blocked this session: reddit.com, arab-eng.org/vb, contractortalk.com (paid bot gate), eng-tips.com, wuzzuf.net, bayt.com, sciencedirect.com, the AUC thesis PDF, mckinsey.com (503), Google Play page text (reviews load by script). Web search unavailable for the whole run.
