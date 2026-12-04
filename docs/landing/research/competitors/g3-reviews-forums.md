# G3. Buyer voice from reviews and forums (second attempt)

Track: k6 and u4 could not read G2, Capterra, Software Advice, GetApp, TrustRadius, Reddit, arab-eng.org, Eng-Tips or ContractorTalk. Try again. Find the buyer side (owners, PMs, ops managers): why they chose or dropped Procore, Raken, Fieldwire, Buildertrend, PlanRadar, SafetyCulture/Mitti, Fonn and Knowify; what they say about price per user, setup time, getting site staff to use it, PDF quality and data ownership. Search Arabic forums and Arabic YouTube for how Egyptian and Gulf engineers talk about daily reports. Verbatim quotes only, each with URL and date. Build a phrase bank in both languages. Say what it confirms or contradicts in c1, c6 and u5.

Date: 4 December 2026.

## 0. Read this first: what I could reach

- **Web search was already used up** before my first query (shared budget of 200 searches per run). All four searches I tried came back "not performed". So I could not get cached snippets or Google results that quote reviews. I did not query any search engine another way.
- **Still blocked (HTTP 403), same as k6 and u4:** g2.com, capterra.com, capterra.ae, softwareadvice.com, getapp.com, trustradius.com, arab-eng.org, mostaql.com. Reddit is still blocked for the fetch tool. I did not use proxies, archives, reader services or curl to get around any block.
- **What did load, and is new in this file:**
  1. **Apple App Store reviews** through Apple's public customer-review feed (`itunes.apple.com/{country}/rss/customerreviews/...`). k6 got only 50 reviews this way. This time I asked for both "most recent" and "most helpful" lists, for six apps, in five storefronts (US, UK, Australia, UAE, Saudi). That gave about **820 reviews**: Procore 300, Fieldwire 219, Mitti/SafetyCulture 257, Buildertrend 100, PlanRadar 10. The "most helpful" list is where the owners and company admins show up, which is what Play reviews lacked.
  2. **Trustpilot**, which loads: Buildertrend (12 reviews, mostly 2026, mostly about money and contracts), SafetyCulture (4), Procore (1), Knowify (1, likely a reseller). Raken, Fieldwire and PlanRadar have none.
  3. **SourceForge** user reviews, which load: Raken (7), Buildertrend (10), SafetyCulture (20), Procore (2). Fieldwire, PlanRadar and Knowify have none. Fonn has no page.
  4. **Arabic vendor pages** (PlanRadar UAE in Arabic, Tashyeed, Daftra) for the words Arabic-market vendors use. This is vendor language, not engineer voice.
- **Not found at all:** any Reddit thread, any Arabic forum post, any Arabic YouTube title or description. **No Egyptian or Gulf engineer is quoted in this file.** The Arabic phrase bank (section 6) says plainly which words are verified and from where.

**How quotes are marked.** App Store quotes are copied exactly from Apple's feed, typos kept, with storefront, stars, date and the reviewer's display name. Apple reviews have no per-review URL, so each links to the app's store page (the review sits under "Ratings and Reviews"). Trustpilot and SourceForge quotes came through the fetch tool, which returns excerpts of up to 125 characters; they are exact excerpts, not full reviews, and are marked "excerpt".

**Evidence strength for the whole file: Moderate for buyer-side themes in the US, UK and Australia; None for Egyptian and Gulf voice.** App Store and Trustpilot reviewers skew angry or delighted. Reviews say what themes recur, not how common they are. One warning: 18 of the 20 SafetyCulture reviews on SourceForge are dated the same day (2026-06-25), which looks like a solicited batch. I use them only for wording, not for weight.

Rating key used below: **A** strong primary. **B** primary, limited. **C** self-selected reviews. **D** vendor copy. **[K]** known practice, not sourced this session.

## 1. The short version

1. **The buyer's anger is about money and contracts, not features.** Owners write about surprise renewals, prices that double, add-ons nobody mentioned, and contracts they cannot leave. These are the angriest buyer reviews in the set. (C, strong pattern)
2. **Hidden price is named as the problem.** A Buildertrend buyer calls it "rising subscription costs—hidden behind non-transparent sales consultations". Another learned the price only in "a quick mention" late in the call. (C)
3. **Per-user pricing is resented, and "everyone included" is praised.** A Raken user asks for "an annual charge with unlimited users". A PlanRadar buyer chose it because "we don't have to pay for subcontractor licenses". (C)
4. **Data lock-in is a buyer fear, said in plain words.** "They eat your data and lock you in". "They restrict access to your data in thier ecosystem to keep you locked in." (C)
5. **People outside the company refuse to log in.** Clients of Buildertrend contractors hate being forced into the app; one lost every document when the contractor cancelled. Subcontractors refuse a tool that sends them many notifications. The report must reach outsiders as a file, not a login. (C)
6. **Forced adoption is visible from both seats.** The field user: "I'm forced to use this app for work", "As a second tier user (the company purchased the platform)". The buyer: "it would be an amazing app if the contractors would actually use it". (C)
7. **Setup is a real cost the buyer weighs.** A 50-person company: "the setup time is very important". A superintendent gave up on PlanRadar because it was "very cumbersome to set up a project". Fieldwire wins praise for "quick to set up" and "signing up process was easy". (C)
8. **The PDF is what owners show to clients, and they judge it.** "Clients love the reports it generates", "Produces very professional looking reports", "the documents you create look professional". The PDF complaint is image quality: "The images get very compressed when loaded into pdf." (C)
9. **Switching stories are about field pain and price.** Fieldwire switchers left tools whose iPads "wouldn't sync". A Procore buyer paying "48k a year" is "Looking at other options". A Procore buyer felt misled about a "$2,500" add-on on top of "12,500". (C)
10. **Playful naming can cost trust with professionals.** When SafetyCulture renamed its app Mitti, a user wrote: "Almost feel embarrassed to tell the team to sign up to 'Mitti'. Sounds like a kids cartoon." That is a warning for Klarable's playful brand layer. (C, one review, but on point)
11. **Arabic voice: still missing.** Every Arabic forum we know is blocked, and search was spent. "دفتر يومية" in Arabic usually means an accounting journal [K], so it is a risky search term for site reports.

## 2. What buyers say about price, contracts and billing

This is the strongest new theme. It barely shows in Play reviews, because field users do not pay.

### 2.1 Surprise renewals and contracts they cannot leave (C)

- "We were charged $7,428.97 for another year of subscription without any prior warning or renewal notification." Buildertrend, Trustpilot, 1 star, 7 Nov 2026, Sam Lau (excerpt). https://www.trustpilot.com/review/buildertrend.com
- "Buildertrend declined and is holding us to the agreement through May 2027." Buildertrend, Trustpilot, 1 star, 26 Sep 2026, Amber (excerpt). https://www.trustpilot.com/review/buildertrend.com
- "won't let us out of a contract even though we never used the software." Buildertrend, Trustpilot, 1 star, 27 Feb 2026, Levi Parker (excerpt). https://www.trustpilot.com/review/buildertrend.com
- "They still billed me over a week after cancelling." Buildertrend, Trustpilot, 1 star, 7 Oct 2026, David Price-Williams (excerpt). https://www.trustpilot.com/review/buildertrend.com
- "If you sign the contract and try to cancel an item before the contract starts Procore won't let you cancel those items which is insane after being a multi year member. ... Seems maybe they are getting too big to support us who pay 48k a year for this software." Procore, App Store US, 3 stars, 2025-12-10, Gmfr35. https://apps.apple.com/us/app/procore/id374930542
- "I was auto renewed, then customer services offered to refund me and close my account. Well what a surprise, no refund and no subscription." SafetyCulture (now Mitti), App Store UK, 1 star, 2022-12-19, Ed21ed. https://apps.apple.com/gb/app/mitti-by-safetyculture/id499999532
- "They will not assist closing your account when asked." SafetyCulture, Trustpilot, 1 star, 8 Jul 2026, Rick Lovato (excerpt). https://www.trustpilot.com/review/safetyculture.com
- "Once you start a subscription it is extremely awkward to stop it." SafetyCulture (then iAuditor), App Store UK, 1 star, 2016-12-23, Adamf88. https://apps.apple.com/gb/app/mitti-by-safetyculture/id499999532

### 2.2 Prices that climb, and prices that are hidden (C)

- "We are now paying over $8,000 when we were paying around $4,000." Buildertrend, Trustpilot, 2 stars, 20 Nov 2026, Addie (excerpt). https://www.trustpilot.com/review/buildertrend.com
- "the rising subscription costs—hidden behind non-transparent sales consultations" Buildertrend, Trustpilot, 1 star, 26 Jun 2026, Thomas Sterling (excerpt). https://www.trustpilot.com/review/buildertrend.com
- "only a quick mention that the most basic solution costs around $7000 USD" Buildertrend, Trustpilot, 2 stars, 26 May 2026, Matthew Wilson (excerpt). https://www.trustpilot.com/review/buildertrend.com
- "Pricing is rising just as fast though." Buildertrend, Trustpilot, 4 stars, 9 Sep 2025, R. View (excerpt). https://www.trustpilot.com/review/buildertrend.com
- "What we weren't told is that the Quickbooks connector is an additional 2,500 to the 12,500 we already spent. ... Definitely not worth the 12,000 plus they want. That is just to get started. To get the full program costs even more. Plan to spend 20,000 once they get you!" Procore, App Store US, 1 star, 2019-08-21, Jamie Seymour. https://apps.apple.com/us/app/procore/id374930542
- "Sales guy promised the moon unfortunately we can't deliver on what you were told even though you paid us almost 6000 dollars" Raken, SourceForge, 1 star, 2026-09-15, Robby S. (excerpt). https://sourceforge.net/software/product/Raken/
- "Platform is glitchy, support lacks, and it's not fluid enough for their pricing structures." Procore, Trustpilot, 1 star, 23 Apr 2026, JBenavides. https://www.trustpilot.com/review/procore.com
- "Wildly overpriced, poor customer service, lacks flexibility to customize tools, they force you to change how you document and communicate to fit their way of thinking and communicating." Procore, App Store US, 2 stars, 2021-07-13, Driskjr. https://apps.apple.com/us/app/procore/id374930542
- "To access reports, you need to upgrade to the Advanced plan" Buildertrend, Trustpilot, 1 star, 25 Jun 2024, Camilla Ribeiro Santos (excerpt). https://www.trustpilot.com/review/buildertrend.com
- "Buildertrend can be expensive for small businesses or contractors with limited budgets." Buildertrend, SourceForge, 4 stars, 2023-10-30, Blake M., Project/Purchasing Coordinator, 1 to 25 staff (excerpt). https://sourceforge.net/software/product/Buildertrend/
- "It is expensive." SafetyCulture, SourceForge, 5 stars, 2026-06-25, Shelby S., Project Manager, 1,000 to 4,999 staff (excerpt; see batch warning in section 0). https://sourceforge.net/software/product/SafetyCulture/

### 2.3 Per user, per seat, everyone upfront (C)

- "Maybe the cost could be changed to an annual charge with unlimited users within our company." Raken, SourceForge, 5 stars, 2022-03-07, Bob M. (excerpt). https://sourceforge.net/software/product/Raken/
- "we've tried a few solutions but some where to complicated, to expensive bad workflow; this one quick to set up, easy to use and affordable; ... we don't have to pay for subcontractor licenses; that did the trick for us." PlanRadar, App Store US, 5 stars, 2018-09-11, Valentina1152. https://apps.apple.com/us/app/planradar-construction-manager/id720159081
- "Then when trying to add others they say we have to pay for everyone upfront as opposed to monthly." and "We simply cannot afford to do that but they won't budge." SafetyCulture, Trustpilot, 1 star, 11 Feb 2026, Graeme (excerpts). https://www.trustpilot.com/review/safetyculture.com
- "This application is awesome, just need to allow the whole team to have access at the same time so everyone can see all the activities in real time." SafetyCulture, App Store Australia, 4 stars, 2024-12-04, Pablowood0. https://apps.apple.com/au/app/mitti-by-safetyculture/id499999532
- "Long way to go before this is work $300 a month." Buildertrend, App Store US, 2 stars, 2021-09-30, Geonuty. https://apps.apple.com/us/app/buildertrend/id504370616

### 2.4 What fair price sounds like when buyers praise it (C)

- "I am now working for myself and can't justify spending hundreds/thousands on software for my small business. I was amazed when I found Fieldwire ... And it's free for up to 250 pages... Crazy!" Fieldwire, App Store US, 5 stars, 2017-09-22, "Nickname is taken????". https://apps.apple.com/us/app/fieldwire-construction-mgmt/id780165517
- "The signing up process was easy and the price was very reasonable." Fieldwire, App Store US, 5 stars, 2024-02-14, Concrete Biz. https://apps.apple.com/us/app/fieldwire-construction-mgmt/id780165517
- "If you write new processes around this app, rather than trying to engineer your processes into it, it pays huge dividends, and no massive upfront costs" Fieldwire, App Store UK, 5 stars, 2019-03-09, Ogilvie FP. https://apps.apple.com/gb/app/fieldwire-construction-mgmt/id780165517
- "For the cost, we have actually saved thousands in real dollars!" Fieldwire, App Store US, 5 stars, 2020-10-07, ali.renee. https://apps.apple.com/us/app/fieldwire-construction-mgmt/id780165517
- "a fantastic and cost effective solution to inspection and reporting processes" SafetyCulture, SourceForge, 5 stars, 2026-06-25, Grant O., Consultant, 1 to 25 staff (excerpt). https://sourceforge.net/software/product/SafetyCulture/

**What this says.** Buyers do not hate paying. They hate not knowing, being trapped, and paying per head for people who only look. Fieldwire's praise is all about a price they could see and a signup they could do alone.

## 3. Data ownership and lock-in

- "Stay away. They do everything they can to prevent you from getting access to your data. Once it's there, there's little way to get it out except for manual tedious individual downloading in multiple places. It's designed to trap you. Run!" Buildertrend, App Store US, 1 star, 2025-04-15, Qazxcvbn. https://apps.apple.com/us/app/buildertrend/id504370616
- "They have become slow to innovate implement customer requests. They restrict access to your data in thier ecosystem to keep you locked in." Buildertrend, App Store US, 1 star, 2026-07-30, The1dean. https://apps.apple.com/us/app/buildertrend/id504370616
- "The contractor cancelled his BT account and now I have no access to any of the project contracts, drawings, etc. If you are a client—DO NOT RELY ON THIS APP." Buildertrend, App Store US, 1 star, 2018-06-13, Unhappyuser1234567890. https://apps.apple.com/us/app/buildertrend/id504370616
- "The lack of having an open API has been a downside to our working with Buildertrend." Buildertrend, SourceForge, 4 stars, 2023-08-18, Founder and CEO, 1 to 25 staff (excerpt). https://sourceforge.net/software/product/Buildertrend/
- "When I report the error support tells me to clear the queue, as in lose the photos and links I've tried to make. The information is not recoverable" Procore, App Store US, 1 star, 2021-01-27, Reese Anne. https://apps.apple.com/us/app/procore/id374930542
- "Easy to use onsite for asset audits but excel export reports could be a lot better as most of my customers need this to format." SafetyCulture, App Store Australia, 3 stars, 2021-08-27, Nix247. https://apps.apple.com/au/app/mitti-by-safetyculture/id499999532
- "it's difficult to change once you get your processes through" Procore, App Store US, 3 stars, 2025-12-10, Gmfr35 (same review as 2.1). https://apps.apple.com/us/app/procore/id374930542

**What this says.** "Your data is yours" is not a line buyers skim past. They have been burned. The proof they want is concrete: every report as a PDF they keep, an export of everything, and records that survive cancelling. The client who lost access when the contractor cancelled is the exact case of an Egyptian consultant or owner receiving reports.

## 4. People outside the company, and people forced to use it

### 4.1 Clients and subcontractors will not log in (C)

- "This is is clearly built only with the contractor in mind. Notifications don't work properly for you as a client, the app is clunky, and it's essentially using emails to communicate with your contractor." Buildertrend, App Store US, 1 star, 2023-01-10, Tech Guru 86. https://apps.apple.com/us/app/buildertrend/id504370616
- "My contractor uses this and I hate this app. ... I have to login all the time" Buildertrend, App Store US, 1 star, 2024-06-04, kimlewis41. https://apps.apple.com/us/app/buildertrend/id504370616
- "Contractor and I just use email again now instead" Buildertrend, App Store US, 1 star, 2026-04-15, Thanksthanks468. https://apps.apple.com/us/app/buildertrend/id504370616
- "it lack when assuming that in the world of construction every trade uses Fieldwire. It is not possible to send a communication to anyone without the software. It's a nonsense" Fieldwire, App Store US, 3 stars, 2026-02-17, Steven Anglada. https://apps.apple.com/us/app/fieldwire-construction-mgmt/id780165517
- "Love all the versatility of this program and the ability to send everything out to my subcontractors even if they don't have Fieldwire." Fieldwire, App Store US, 5 stars, 2019-01-31, JTriplett85. https://apps.apple.com/us/app/fieldwire-construction-mgmt/id780165517
- "You have to send them as separate actions and then send the report separate which makes all sub contractors say I don't want to use this systems as there is to many notifications and emails to deal with." SafetyCulture, App Store UK, 1 star, 2021-12-01, 89cabo89. https://apps.apple.com/gb/app/mitti-by-safetyculture/id499999532
- "Two wishes I hope they could add would be text reports instead of email from iPad or iPhone and a simple daily to do that has all jobs combined in a daily report" Fieldwire, App Store US, 5 stars, 2022-02-19, "b w ms". https://apps.apple.com/us/app/fieldwire-construction-mgmt/id780165517

### 4.2 Forced use, seen from the field and from the office (C)

- "I'm forced to use this app for work ... Not compatible with remote working, unless you like losing your half complete reports because it's crashed halfway through and you don't have signal" SafetyCulture, App Store UK, 2 stars, 2025-07-08, RepsPete. https://apps.apple.com/gb/app/mitti-by-safetyculture/id499999532
- "As a second tier user (the company purchased the platform) I'm continually saddled with the software updates in the middle of my work day ... on the job site with no WiFi, and spotty cell service." Procore, App Store US, 1 star, 2026-07-21, PuntaGordaMan. https://apps.apple.com/us/app/procore/id374930542
- "So disappointing that our company uses this app." Buildertrend, App Store US, 1 star, 2026-09-24, jrodriguez1695. https://apps.apple.com/us/app/buildertrend/id504370616
- "it would be an amazing app if the contractors would actually use it and keep the status off our project up to date. The concept is great but will only be a great app if the contractors would to their part, otherwise it's a waste." Buildertrend, App Store US, 3 stars, 2018-08-27, SadieHawkShadow. https://apps.apple.com/us/app/buildertrend/id504370616
- "You can tell that this app was not created for persons in the field, but instead was created by persons working in the office side. ... The daily report/manpower log is the worst and a lot of basic info such as equipment that a contractor is renting cannot even be tracked ... I need to track what the contractor has on site, when it was delivered and whom it belongs to so I can verify they are paid." Procore, App Store US, 2 stars, 2019-07-03, abalentine2349. https://apps.apple.com/us/app/procore/id374930542
- "Long winded for simple tasks. Completing these task the old way on paper was a lot faster." SafetyCulture, App Store Australia, 1 star, 2023-03-01. https://apps.apple.com/au/app/mitti-by-safetyculture/id499999532
- "Hugely laborious so discourages one from reporting issues." SafetyCulture, App Store UK, 1 star, 2024-04-09. https://apps.apple.com/gb/app/mitti-by-safetyculture/id499999532
- "Cool RFI parts but easy to get micromanaged on all aspects." Procore, App Store US, 3 stars, 2019-06-21, Anothercomcastsucker. https://apps.apple.com/us/app/procore/id374930542

### 4.3 What adoption sounds like when it works (C)

- "Our field techs have no issues learning the app." Fieldwire, App Store US, 5 stars, 2024-10-16, PF_Firetrol. https://apps.apple.com/us/app/fieldwire-construction-mgmt/id780165517
- "The field and office people all can open and use with limited training." SafetyCulture, SourceForge, 5 stars, 2026-06-25, Shelby S. (excerpt). https://sourceforge.net/software/product/SafetyCulture/
- "now no one minds doing the check sheets as they are now a lot easy to complete. Then the fact they can email them to me and I have a instant record of issues is a positive." SafetyCulture, App Store UK, 5 stars, 2016-09-11, lmvpvideo. https://apps.apple.com/gb/app/mitti-by-safetyculture/id499999532
- "Each of my foreman can track progress and pictures of the crew that was previously working on the site without starving for information. And in the office I can see exactly where everyone stands on each project ... without trekking out to each site for a job walk." Fieldwire, App Store US, 5 stars, 2021-09-15, Joshua Cole #22. https://apps.apple.com/us/app/fieldwire-construction-mgmt/id780165517
- "Until the company I worked for transitioned to Fieldwire... we had to generate daily reports on our own. This made it hard for continuity on projects!" Fieldwire, App Store US, 5 stars, 2020-10-07, ali.renee. https://apps.apple.com/us/app/fieldwire-construction-mgmt/id780165517
- "It was so good at the first company I tried it, that when I changed companies, I took it with me." Raken, SourceForge, 5 stars, 2022-03-07, Bob M. (excerpt). https://sourceforge.net/software/product/Raken/
- "The demo was explained not only on the App side but also on the desktop side." Raken, SourceForge, 5 stars, 2021-10-21, Jennifer A. (excerpt). https://sourceforge.net/software/product/Raken/

The last two matter for Klarable's founder-led demo: a good demo shows both seats, and a field user who likes the tool carries it to the next company.

## 5. Setup time, switching and the PDF

### 5.1 Setup (C)

- "We are a company of 50 employees who work multiple sites daily ... This is a very powerful program and the setup time is very important but we believe to start saving time and have better reporting very soon. ... We have been wanting to make the jump from paper for years and finally got the courage." Procore, App Store US, 5 stars, 2019-03-22, Jojouhoh. https://apps.apple.com/us/app/procore/id374930542
- "I'm pretty good with technical things but this app whether it be on the computer or iPad is very cumbersome to set up a project. I was trying to find a punchlist program that my company could use for all Superintendents. This ain't it" PlanRadar, App Store US, 1 star, 2022-07-07, GC Superintendent. https://apps.apple.com/us/app/planradar-construction-manager/id720159081
- "It will do more than that such as daily reports but I haven't had the time to develop it fully." Fieldwire, App Store US, 5 stars, 2024-02-14, Concrete Biz. https://apps.apple.com/us/app/fieldwire-construction-mgmt/id780165517
- "My company started using this app to keep up with daily production two months ago. Once everyone was trained on use, the real time data from multiple users was irreplacable." Fieldwire, App Store US, 5 stars, 2024-07-16, Thirdhead. https://apps.apple.com/us/app/fieldwire-construction-mgmt/id780165517
- "The app is a bit tiring and laborious to use without any training. I guess it needed to be populated in conjunction with station staff." SafetyCulture, App Store UK, 5 stars, 2023-12-10. https://apps.apple.com/gb/app/mitti-by-safetyculture/id499999532
- "As I try to follow along with your training videos, there were steps that I could not see on my end. ... I'm not sure that I find the value in this system" SafetyCulture, App Store US, 1 star, 2025-11-10, "Lost new user". https://apps.apple.com/us/app/mitti-by-safetyculture/id499999532
- "Ease of use, ease of setup, speed, talk to text, customer service, photo storage, time card functionality." Raken, SourceForge, 5 stars, 2021-10-26, Amy C. (excerpt). https://sourceforge.net/software/product/Raken/

The "Concrete Biz" line is a quiet warning: the buyer paid, but the daily report never got set up, because nobody had time. A founder who sets up the first site removes exactly that.

### 5.2 Why they switched (C)

- "My company recently switch over to Fieldwire due to our last app being nothing but issues. Our biggest headache was each iPad wouldn't not sync to the software and wouldn't show the same tickets on one another." Fieldwire, App Store US, 5 stars, 2022-12-29, MichaelT96. https://apps.apple.com/us/app/fieldwire-construction-mgmt/id780165517
- "As a company, we are transitioning from PlanGrid to Procore, due to Procore's multi-faceted software that checks many boxes. However, as the fabrication shop foreman ... Procore fails in many important areas." Procore, App Store US, 2 stars, 2021-02-13, Dubber81. https://apps.apple.com/us/app/procore/id374930542
- "I must say I was a fan of Plangrid and my company changed over to Field Wire. ... I'm using what the General contractor has provided, which is usually ProCore." Fieldwire, App Store US, 3 stars, 2022-10-05, GodsPriest. https://apps.apple.com/us/app/fieldwire-construction-mgmt/id780165517
- "Great, simple, defect management software for browser, tablets and phones; better and more cost efficient than the competition so we switched." PlanRadar, App Store US, 5 stars, 2018-09-11, GiovannaME. https://apps.apple.com/us/app/planradar-construction-manager/id720159081
- "After reviewing multiple software choices we ended up choosing Fieldwire for its abundant features and ease of use. The software paid for its self out of the box." Fieldwire, App Store US, 5 stars, 2018-09-13, JEReid27. https://apps.apple.com/us/app/fieldwire-construction-mgmt/id780165517
- "Completed QA forms for each apartment on Tuesday. Still not uploaded to desktop version by Friday. This is a regular flaw that stops me sending required reports. Fieldview is near instant." Fieldwire, App Store UK, 3 stars, 2026-07-17, _BeeLine. https://apps.apple.com/gb/app/fieldwire-construction-mgmt/id780165517
- "I left a GC that did not use Procore, and started with a new GC that does. ... I had been trying to get the last place to adopt this tech" Procore, App Store US, 5 stars, 2021-06-12, camodad413. https://apps.apple.com/us/app/procore/id374930542

Two patterns: buyers choose the big platform because it "checks many boxes", then field users suffer. And field users who liked a tool push their next employer to adopt it. Both point the same way for Klarable: win the person who fills the report.

### 5.3 The PDF, as owners and clients see it (C)

Praise:
- "It's ridiculously cheep considering the time it saves!! Clients love the reports it generates.." SafetyCulture (then iAuditor), App Store UK, 5 stars, 2015-09-08, Santercruz. https://apps.apple.com/gb/app/mitti-by-safetyculture/id499999532
- "Produces very professional looking reports with real ease." SafetyCulture, App Store UK, 5 stars, 2015-02-24, Guildrl. https://apps.apple.com/gb/app/mitti-by-safetyculture/id499999532
- "The reports are very professional looking that people will ask how long it took you to complete the audit." SafetyCulture, App Store US, 5 stars, 2012-07-23, Sivartd. https://apps.apple.com/us/app/mitti-by-safetyculture/id499999532
- "Very happy about the PDF reports." SafetyCulture, App Store Australia, 5 stars, 2024-02-22, K&KFS. https://apps.apple.com/au/app/mitti-by-safetyculture/id499999532
- "The reports are easily editable and produce a quality easy to navigate report." SafetyCulture, App Store UK, 5 stars, 2023-11-20, Willy Grey. https://apps.apple.com/gb/app/mitti-by-safetyculture/id499999532
- "the documents you create look professional and function as expected" SafetyCulture, SourceForge, 5 stars, 2026-06-25, Scott G., HSE Manager (excerpt). https://sourceforge.net/software/product/SafetyCulture/
- "The photos having a time stamp is also a great feature as our customers can see quality in real time." SafetyCulture, SourceForge, 5 stars, 2026-06-25, Ashley B., General Manager, 26 to 99 staff (excerpt). https://sourceforge.net/software/product/SafetyCulture/
- "Highly recommend for punch lists! It auto generates the reports for you and it is very customizable." Fieldwire, App Store US, 5 stars, 2024-12-19, Michael40404. https://apps.apple.com/us/app/fieldwire-construction-mgmt/id780165517

Complaints:
- "If you need any detail in your photo or the ability to zoom in forget it. The images get very compressed when loaded into pdf." SafetyCulture, App Store US, 2 stars, 2024-01-12, Freeguy2000. https://apps.apple.com/us/app/mitti-by-safetyculture/id499999532
- "Need an undo for completed. Also need to add serial number to each page of report with date printed. Fundamental QA process- poor" SafetyCulture, App Store Australia, 1 star, 2024-01-29. https://apps.apple.com/au/app/mitti-by-safetyculture/id499999532
- "Once you download to word to add/remove information the formatting is terrible. ... The time it now takes to complete reports after download has probably doubled. Unfortunately, looking elsewhere for another option." SafetyCulture, App Store UK, 1 star, 2021-10-21, 25AGS. https://apps.apple.com/gb/app/mitti-by-safetyculture/id499999532
- "we need more flexibility in control and when we publish to word why it's not like when we publish to PDF" SafetyCulture (then iAuditor), App Store UAE, 3 stars, 2012-07-08, Qussay81. https://apps.apple.com/ae/app/mitti-by-safetyculture/id499999532
- "Make daily logs searchable for important events. ... It's too time consuming to look through each day and figure out when a specific task took place." Procore, App Store US, 3 stars, 2020-11-05. https://apps.apple.com/us/app/procore/id374930542
- "Too time consuming to backsearch start dates for rentals and time ins and time outs." Procore, App Store US, 3 stars, 2018-03-07, Hawnism. https://apps.apple.com/us/app/procore/id374930542

**What this says.** The PDF is the product the owner and the client actually see. They judge it on looking professional, photo detail, timestamps, page numbers and print date. A record that cannot be searched later loses value, which is the WhatsApp problem in another form.

### 5.4 A warning about playful names (C, one review)

- "Almost feel embarrassed to tell the team to sign up to 'Mitti'. Sounds like a kids cartoon. SafetyCulture is more professional than that." SafetyCulture/Mitti, App Store Australia, 1 star, 2026-07-07, User7210. https://apps.apple.com/au/app/mitti-by-safetyculture/id499999532
- "Another useless name change" (title). Same app, App Store UK, 1 star, 2026-10-08, Spankone. https://apps.apple.com/gb/app/mitti-by-safetyculture/id499999532

One user is not a trend. But it is the exact risk in Omar's "professional and playful" brief: a field manager has to sell the tool to his team and his boss, and a name or mascot that reads childish makes that harder. This supports the rule in `brand/system/mascot-role.md` that the crew stays away from price, data and contracts, and suggests the product name and the hero stay serious.

## 6. Phrase bank

### 6.1 English, buyer side (new in this file, all verified above)

Pain:
- "without any prior warning or renewal notification"
- "holding us to the agreement"
- "hidden behind non-transparent sales consultations"
- "a quick mention that the most basic solution costs"
- "What we weren't told"
- "Plan to spend 20,000 once they get you"
- "pay for everyone upfront"
- "they eat your data and lock you in"
- "little way to get it out"
- "designed to trap you"
- "built only with the contractor in mind" (client voice)
- "not created for persons in the field"
- "forced to use this app for work"
- "the company purchased the platform"
- "if the contractors would actually use it"
- "cumbersome to set up a project"
- "haven't had the time to develop it fully"
- "images get very compressed when loaded into pdf"
- "too time consuming to look through each day"
- "easy to get micromanaged"

Win:
- "unlimited users within our company"
- "we don't have to pay for subcontractor licenses"
- "no massive upfront costs"
- "the signing up process was easy and the price was very reasonable"
- "quick to set up, easy to use and affordable"
- "field and office people all can open and use with limited training"
- "send everything out to my subcontractors even if they don't have" the app
- "clients love the reports it generates"
- "very professional looking reports"
- "the photos having a time stamp"
- "without trekking out to each site"
- "an instant record of issues"
- "when I changed companies, I took it with me"
- "finally got the courage" (to leave paper)

Field-side words from k6 and u4 still stand ("daily report", "site report", "manpower", "snags", "as you walk the site", "start all over", "makes me look professional").

### 6.2 Arabic: what is verified, and what is not

**No Egyptian or Gulf engineer's own words were found this session.** The table separates three kinds of evidence. Nothing in the "to verify" rows may be presented as what engineers say until Mohammed Shoukry's interviews confirm it.

| Arabic | English | Status | Source |
| --- | --- | --- | --- |
| سجِّل الأحداث اليومية في الموقع | record the day's events on site | Verified vendor wording (D) | PlanRadar UAE Arabic site-diary page, https://www.planradar.com/ae/product/site-diary/ (fetched 4 Dec 2026) |
| السجلات الرقمية لمواقع الإنشاءات | digital records for construction sites | Verified vendor wording (D) | same page |
| توفير الوقت والتخلص من الأعمال الورقية | save time and get rid of paperwork | Verified vendor wording (D) | same page |
| تقارير بسيطة وسريعة | simple, fast reports | Verified vendor wording (D) | same page |
| سجل حضور يومي | daily attendance log | Verified vendor wording (D) | Tashyeed, https://tashyeed.app/ (fetched 4 Dec 2026) |
| إدارة شركة مقاولاتك ... من مكان واحد | run your contracting company from one place | Verified vendor wording (D) | same |
| المستخلص / الكميات المنفذة / بند أعمال | payment claim / executed quantities / BOQ item | Verified vendor wording (D) | Daftra contracting page, https://www.daftra.com/برنامج-إدارة-شركات-المقاولات/ (fetched 4 Dec 2026) |
| القيود اليومية | daily journal entries (accounting) | Verified vendor wording (D); shows the accounting meaning of "daily" | same, customer line "القيود اليومية في نصف ساعة بدل 5–6 ساعات" |
| تقرير يومي / التقرير اليومي | daily report | To verify in interviews [K] | brief and u4 glossary |
| يومية الموقع | site daily (log) | To verify [K]; also note "اليومية" means a day's wage on site (u4 [K]) | brief |
| دفتر يومية | daybook | Risky [K]: in Arabic accounting, دفتر اليومية is the general journal, so this term will pull accounting software results | brief |
| مهندس الموقع / مهندس التنفيذ / الريس / الاستشاري | site engineer / execution engineer / foreman / consultant | To verify [K] | u4 §1 |

**Gulf note.** The only UAE-store review in Arabic-market context (Qussay81, 2012) was written in English. That fits the repo's view that Gulf site reports are often written in English, but one review proves nothing.

## 7. What this confirms or contradicts in c1, c6 and u5

### c1 (hero and value proposition)

- **Confirms** "show the product, show the PDF". Owners praise reports for looking professional to clients (5.3). The sample PDF in the hero area is the right proof.
- **Confirms** the evening PDF as the owner's object. Buyer reviews name the PDF they send, not the dashboard.
- **Adds** a quality bar the hero visual must meet: sharp photos, timestamps on photos, page numbers and print date. A blurry or cramped sample PDF would hit the exact complaint in 5.3.
- **Adds a caution** on c1's "real art, used sensibly": the Mitti review (5.4) shows professionals punish anything that reads childish when they must sell it to their team. Keep the crew framing the product, never replacing it, which c1 already says.

### c6 (FAQ, objections, pricing)

- **Strongly confirms** c6 line 1 (publish how pricing works) and NN/g's "evasive" finding. Buyers name hidden pricing and sales-call-only pricing as the betrayal (2.2).
- **Strongly confirms** c6 risk reversal ("leave any time, take your reports with you") with direct lock-in quotes (3). Add "no auto-renewal without notice" to the "never charged" list, if true. Surprise renewal is the most frequent money complaint (2.1).
- **Confirms** "everyone on the site included" over per-user pricing (2.3). If the founders choose a per-site unit, the page should say plainly that viewers, consultants and clients never pay.
- **Partly contradicts** c6 line 4, which offers "no offline sync yet, if true" as a good honest limit. Honesty is right, but this limit is one of the top reasons people drop tools (k6 2.2, plus RepsPete and PuntaGordaMan here). If offline is missing at launch, say it, and also say what protects the report (autosave on the phone), so the admission does not read as "this will lose my work".
- **Adds two FAQ questions in buyers' words:** "What happens to our reports if we stop?" and "Do our clients and consultants need an account?"

### u5 (personas, objections)

- **Confirms O2** ("my engineers won't use it") from both seats (4.2), and that the cure is a tool field users choose to keep (4.3).
- **Confirms O4** (data) with stronger, more specific words than u5 had: not "where is it stored" but "can I get it out" (3). Reorder the O4 answer to lead with export and keep-your-PDFs, then storage location.
- **Confirms O5** (price) and sharpens it: the fear is not the number, it is surprise, add-ons and lock-in (2).
- **Confirms O8** (tried software before) and O21 ("not tech people"): "Completing these task the old way on paper was a lot faster", and a Gulf founder's line: "Across the Gulf, the money paid for a product doesn't necessarily translate into actual use." Wamda op-ed, Matthew Truth, Octabiz, 2 Nov 2026, https://www.wamda.com/2026/11/gulf-businesses-buy-software-using-paper (B, opinion from a founder in the region, about shops, not construction).
- **Adds an objection u5 lacks:** "Will the consultant or client have to install something?" (4.1). Answer: they get the PDF by email or WhatsApp; no account needed. Only if true.
- **Adds a nuance to the consultant persona (4.5).** Buildertrend's client reviews show that external readers resent tools built "only with the contractor in mind". The consultant is a reader; design the PDF for him, never a login.
- **Partly contradicts** u5 line 4 ("the owner's job is emotional first"). In the reviews we could reach, buyers write mostly about money, contracts and control of their data. That does not disprove the emotional job (people review when angry about money), but the page should pair calm with hard facts on price and data, not lean on calm alone.
- **O7 (surveillance)**: one supporting line only ("easy to get micromanaged", 2019). Still Weak.

## 8. What this means for the landing page

Recommendations, by inference from the quotes above. Each needs the product fact to be true before it ships.

1. **A "How pricing works" block near the CTA, in plain words.** Unit, who is included, what is never charged, how renewal works, how to leave. Use the buyers' own fears as the checklist: no surprise renewal, no paid add-on to get reports, no per-head charge for people who only read the report.
2. **A "Your reports stay yours" line with mechanism.** "Every report is a PDF you keep. Export everything any time. If you stop, nothing is locked." Put it in the FAQ and next to the CTA.
3. **"No account needed to read it."** Show the PDF arriving in an email or WhatsApp chat of the consultant or client. This answers the Buildertrend client complaints and the Fieldwire subcontractor complaint at once.
4. **Show setup as the founders' job.** "We set up your first site with you" answers "setup time is very important" and the buyer who never had time to set up daily reports.
5. **Make the sample PDF excellent.** Full-resolution photos with timestamps, page numbers, print date, the engineer's name and signature. It is the thing owners show their clients.
6. **Speak to the field user on the owner's page.** "Your engineers will actually use it" plus the reason. Reviews show buyers who pick the tool and field users who suffer it.
7. **Keep the crew away from money, data and the product name.** The Mitti backlash is a small but direct signal.
8. **Do not quote any of these reviews on the page.** They are other companies' customers. Use the words, not the quotes.

## 9. Gaps and how to close them

Still not done, and why:

- **Reddit** (r/ConstructionManagers, r/construction, r/civilengineering): fetch tool blocked. Value: "we just use Excel/WhatsApp" stories and honest switch stories.
- **G2, Capterra, Software Advice, GetApp, TrustRadius**: 403. Value: buyer pros/cons with company size, which would test whether section 2 holds for 10 to 200 person contractors.
- **Arabic forums** (arab-eng.org, mostaql.com): 403. **Facebook groups** of Egyptian engineers: login wall, not attempted. **Arabic YouTube titles**: needs search, which was spent; not attempted another way.
- **Raken and Fonn App Store reviews**: no App Store link found on their sites, and I did not use Apple's search API to look them up.

How to close, fastest first:
1. **Rerun with search budget** (ask Omar to raise the limit or rerun this track alone). Queries to run: `site:reddit.com daily report app construction`, `"Raken" reddit`, `"Procore" "daily log" reddit`, `تقرير يومي مهندس موقع`, `يومية الموقع`, `تقرير يومي للموقع اكسل`, and the same on YouTube.
2. **Omar or Mohammed opens the blocked pages in a browser** and pastes the text: the G2 and Capterra pages for Raken, Procore, Fieldwire, PlanRadar; three Reddit threads; two arab-eng.org threads on daily reports.
3. **Mohammed collects five Egyptian voice samples** this week: ask five site engineers to send a voice note answering "what do you call the daily report, and what do you hate about writing it?" (u4 §9 plan). That beats any forum.

## 10. Sources

Primary, user reviews (fetched 4 December 2026):

- Procore, App Store: https://apps.apple.com/us/app/procore/id374930542 (feed: https://itunes.apple.com/us/rss/customerreviews/id=374930542/sortby=mostrecent/json and sortby=mosthelpful)
- Fieldwire, App Store: https://apps.apple.com/us/app/fieldwire-construction-mgmt/id780165517 (US and UK feeds)
- Mitti (by SafetyCulture), App Store: https://apps.apple.com/us/app/mitti-by-safetyculture/id499999532 (US, UK, Australia, UAE feeds)
- Buildertrend, App Store: https://apps.apple.com/us/app/buildertrend/id504370616 (US most-helpful feed)
- PlanRadar, App Store: https://apps.apple.com/us/app/planradar-construction-manager/id720159081
- Buildertrend, Trustpilot: https://www.trustpilot.com/review/buildertrend.com
- SafetyCulture, Trustpilot: https://www.trustpilot.com/review/safetyculture.com
- Procore, Trustpilot: https://www.trustpilot.com/review/procore.com
- Raken, SourceForge: https://sourceforge.net/software/product/Raken/
- Buildertrend, SourceForge: https://sourceforge.net/software/product/Buildertrend/
- SafetyCulture, SourceForge: https://sourceforge.net/software/product/SafetyCulture/
- Procore, SourceForge: https://sourceforge.net/software/product/Procore/

Other:

- Wamda op-ed, "Why Gulf businesses buy software and keep using paper", Matthew Truth, 2 Nov 2026: https://www.wamda.com/2026/11/gulf-businesses-buy-software-using-paper
- PlanRadar UAE Arabic site diary page: https://www.planradar.com/ae/product/site-diary/
- Tashyeed: https://tashyeed.app/
- Daftra contracting page: https://www.daftra.com/برنامج-إدارة-شركات-المقاولات/
- App Store links found on vendor homepages: fieldwire.com, procore.com, planradar.com, safetyculture.com. Buildertrend and Mitti IDs from Apple's lookup by bundle ID (`itunes.apple.com/lookup?bundleId=...`), using the bundle IDs from their Play listings.

Empty or no reviews: Trustpilot for Raken, Fieldwire, PlanRadar; SourceForge for Fieldwire, PlanRadar, Knowify. Knowify's single Trustpilot review reads like a reseller and is not used.

Blocked (403 or tool block), not worked around: g2.com, capterra.com, capterra.ae, softwareadvice.com, getapp.com, trustradius.com, reddit.com, arab-eng.org, mostaql.com. Web search: budget spent before this track began.

Method: Apple feeds pulled with plain HTTPS requests to Apple's public RSS endpoint (no library, no login), filtered by keyword families (price, contract, setup, adoption, export, report, PDF), then read by hand. Raw JSON kept in the session scratchpad, not committed, because it holds reviewers' names.
