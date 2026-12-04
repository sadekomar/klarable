# G11. Review sites and Reddit: third attempt, and what the whole review base says

Track: k6 and g3 could not read G2, Capterra, Software Advice, GetApp, TrustRadius or Reddit. Try again with WebSearch (site: queries on Reddit and the review sites) and fetch what loads. Collect verbatim buyer and owner quotes on daily report software: why they bought, why they left, what made the PDF good or bad, pricing complaints, adoption by foremen. Mark blocked pages as snippet-level. Output themes with share counts, a quote bank with URL and date, and which landing page claims in c6 and u5 the reviews confirm or contradict.

Date: 4 December 2026.

## 0. Read this first: what happened

**The main goal of this track failed for a third time.** Below is exactly what I tried and what came back. I did not work around any block.

| Source | What I tried | Result |
| --- | --- | --- |
| WebSearch (all `site:` queries) | 3 queries: Reddit + Raken, r/ConstructionManagers best daily report software, Reddit + Procore daily log | **Refused: the run's shared budget of 200 searches was already spent** before this track started. No snippets at all, so there is **no snippet-level evidence** in this file either. |
| g2.com (Raken reviews) | Direct fetch | HTTP 403 |
| capterra.com (Raken reviews) | Direct fetch | HTTP 403 |
| capterra.co.uk (Raken reviews) | Direct fetch | HTTP 403 |
| gartner.com Peer Insights (construction PM market) | Direct fetch | HTTP 403 |
| reddit.com (r/ConstructionManagers) | Direct fetch | Fetch tool cannot reach reddit.com |
| softwareconnect.com, producthunt.com, trustpilot.com/review/fonn.com, rakenapp.com/customers | Direct fetch | HTTP 404 (wrong or missing pages) |
| **peerspot.com** (Procore) | Direct fetch | **Loads.** Only 3 Procore reviews; Raken and Fieldwire pages had no reviews. |
| selecthub.com (Raken) | Direct fetch | Loads, but only editor summaries and vendor text. Not used as buyer voice. |
| **Apple App Store, public review feed** | Plain HTTPS to Apple's own RSS endpoint, 7 storefronts (US, UK, AU, CA, NZ, UAE, KSA), "most recent" and "most helpful" | **Loads. New: Raken 54 reviews** (g3 did not cover Raken on iOS), **Knowify 5, Fonn 2**, plus **Contractor Foreman 81** as an adjacent SMB tool. |
| Apple App Store web page (Raken "see all reviews") | Direct fetch | Loads; 10 excerpts, 3 not in the feed. |
| Google Play scraper for SafetyCulture, Fonn, Knowify | Tried to install a Python package | **Denied by the session's permission system.** Not retried and not worked around. |

So: **zero Reddit, zero G2, zero Capterra, zero Software Advice, GetApp or TrustRadius quotes.** Nothing in this file is from those sites, and nothing is presented as if it were.

What this file adds instead:

1. **142 new App Store reviews** (Raken, Knowify, Fonn, Contractor Foreman), read by hand. Raken is the most important: it is the daily report specialist, rated 4.7 from about 23,000 ratings on iOS, and nobody in this research set had its App Store reviews yet.
2. **3 PeerSpot reviews** of Procore (buyer side, with role and company size).
3. **One combined theme table across all three files** (k6 Play, g3 App Store/Trustpilot/SourceForge, g11), so the landing page work has one place to read the share counts.
4. **A claim-by-claim check of c6 and u5** against the whole review base. This is the part the other tracks did not do.
5. **A browser checklist for Omar** (section 7): the exact pages and Reddit searches to open by hand, since the tools cannot.

**Evidence strength.** App Store reviews: **C** (primary and verbatim, but self-selected, skewed to angry and delighted, mostly US). PeerSpot: **C**, 3 reviews only. Combined base across k6, g3 and g11: about **5,300 reviews**, which makes recurring themes **Moderate** evidence for US, UK and Australian field users and their bosses. **For Egyptian and Gulf buyers: still None**, apart from two short reviews from Dubai and Egypt. Owner and buyer voice: **Weak to Moderate** (g3's Trustpilot and "most helpful" App Store lists carry most of it).

**How quotes are marked.** Copied exactly from Apple's feed, typos kept, with storefront, stars, date and display name. Apple reviews have no per-review URL, so each links to the app's store page. Excerpts from the fetch tool are capped at 125 characters and marked "excerpt". Quotes carried over from k6 and g3 are marked with the file they came from; I did not re-fetch them.

**Warning on Contractor Foreman.** Many of its 2025 and 2026 five-star reviews are long, polished and similar in shape ("great value", "office and field", "support is responsive"). That looks like a review drive. I use them for wording and for what buyers say they compared against, not for weight. Same warning g3 gave about SafetyCulture on SourceForge.

## 1. The short version

1. **Reddit and the big review sites are still unread.** Three tracks, same blocks. The gap is now the owner and buyer view in long form, and the "we switched / we just use Excel" stories. Section 7 says how to close it in one hour in a browser.
2. **Raken's iOS reviews say the same thing as its Play reviews.** "Easy" is the dominant praise (about 18 of 41 positive Raken reviews). Login, loading and crashes dominate the negative ones (7 of 11). This is now consistent across 5 sources.
3. **"It makes me look professional" is the strongest emotional praise, again.** New examples: "Makes me look a lot better than I am lol" (superintendent), "Professionalism made quick and simple" (foreman), and an owner: "Our customers always inquire about our software whenever we send documents."
4. **One owner ties the daily report to money.** "Our percentage of paid change orders has increased dramatically with the integration of Raken." (president, steel fabrication and erection). Single review, but it is the money moment u5 predicts.
5. **Cancelling and losing access is a named fear, now for Raken too.** A two-year Raken customer: after cancelling, "they cut off all my access" to old jobs. This matches g3's Buildertrend lock-in quotes. "Your reports stay yours after you leave" is a real differentiator.
6. **A guarantee with hidden conditions backfires hard.** A Contractor Foreman buyer: "100% money back guaranteed" listed everywhere, then charged $1,300 after a demo and offered a partial refund. Title: "Scammers". This strongly supports c6's "no asterisks" rule.
7. **"We aren't large enough for Procore" is how small buyers frame their search.** Contractor Foreman buyers say it in those words and praise "a fraction of the price". It confirms u5's O14 ("Is this Procore? It's for big companies").
8. **US tools feel foreign outside the US.** A Dubai user: "it's oriented mostly for US market ... we need more localization options for users outside the US." A UK CEO says the same. Matches k6's "American terminology" Procore quote. Supports Klarable's "built for Egypt and the Gulf" line, as long as the product backs it.
9. **The field still says "built for the office".** Knowify: "It's good for the boss in the office ... We are construction workers not computer science majors." Same theme as k6 and g3.
10. **Two places where c6 and u5 need a nuance.** (a) Reviews talk about data *access and lock-in*, almost never about *security or breaches*; so "Your data" should lead with ownership and export, not encryption. (b) c6 suggests admitting a limit like "no offline sync yet" to gain belief. Offline and lost work are top drop reasons, so that admission costs more here than in most products. Better to ship offline drafts before launch than to admit them away.
11. **Not confirmed by any review:** the consultant as format gatekeeper, the technical office as hidden champion, "is this to watch me?" as a top fear, and WhatsApp as the main rival (one review only). These rest on desk research and must be tested in Mohammed Shoukry's calls.

## 2. The combined evidence base

| File | Source | Reviews | Who writes them | Strength |
| --- | --- | --- | --- | --- |
| k6 | Google Play: Raken, Procore, Fieldwire, Buildertrend, Autodesk (PlanGrid), GoCanvas, PlanRadar | 4,256 | Mostly field users | C, large |
| g3 | App Store (Procore, Fieldwire, SafetyCulture/Mitti, Buildertrend, PlanRadar), Trustpilot, SourceForge | about 820 + 18 + 39 | Field users and, in "most helpful" and Trustpilot, owners and admins | C |
| g11 | App Store: Raken 54, Knowify 5, Fonn 2, Contractor Foreman 81; PeerSpot 3; Apple web excerpts 3 | 148 | Mixed; Contractor Foreman skews to owners and admins | C |
| **Total** | | **about 5,300** | | Moderate for recurring themes (US, UK, AU) |

Not covered by anyone: G2, Capterra, Software Advice, GetApp, TrustRadius, Reddit, Gartner Peer Insights, Arabic forums. SafetyCulture and Fonn on Google Play.

## 3. Themes with share counts

### 3.1 How to read the counts

- **k6 shares** are keyword counts over Play reviews: complaints as a share of 1,087 one-to-two-star reviews; praise as a share of 2,925 four-to-five-star reviews.
- **g11 counts** are hand counts over the 54 Raken App Store reviews (11 at one or two stars, 2 at three, 41 at four or five), with Knowify, Fonn and Contractor Foreman noted where they add something.
- **g3** gave patterns, not shares; I mark them "pattern".
- Counts say which themes recur. They do not say how common a theme is among all users.

### 3.2 Complaints (why people leave or hate it)

| # | Theme | k6 (Play, share of 1 to 2 star) | g3 | g11 (Raken iOS, of 11 low reviews unless noted) | Overall weight |
| --- | --- | --- | --- | --- | --- |
| C1 | Login loops, slow loading, crashes, bugs | 9.4% login + 7.6% slow + 7.4% crash | pattern | **7 of 11** (plus 2 more in 4-star reviews); also Knowify "constantly locked out", Contractor Foreman 3 low reviews | **Highest, every source** |
| C2 | Price, surprise renewals, hard to cancel, trial traps | 7.3% | **strongest buyer theme** (Trustpilot) | **3 of 11** (auto renewal, "no cancellation", refund fight); 2 more in positive reviews ("a little pricey", "might not be able to afford it"); Contractor Foreman "Scammers" refund case | **Highest for buyers** |
| C3 | Sync, offline, weak signal, mobile data | 8.8% | pattern | 0 in Raken iOS; Contractor Foreman: 2 ask for offline mode | High for field users |
| C4 | Lost work or data | 3.8% (angriest) | pattern | 1 (Apple web excerpt: "loses my daily log within a minute") | Medium count, maximum anger |
| C5 | Updates break things | 4.1% | pattern | **3 across Raken** (2 low, 1 four-star "constant tweaking") | Medium |
| C6 | Built for the office, not the field; too many steps | 3.6% steps | pattern | Knowify 1 of 3 low ("good for the boss in the office") | Medium |
| C7 | Losing access to old data after cancelling; lock-in | 0.1% to 1% (a few) | **pattern** (Buildertrend) | 1 Raken; 1 Contractor Foreman ("you will not be able to delete your account") | Low count, high stakes for buyers |
| C8 | Pushy sales, demo leads to a charge | 1.2% | pattern | 1 Raken ("Sales guy promised"; in g3); 1 Contractor Foreman (charged after demo) | Low, but names the demo funnel |
| C9 | US-centred product (terms, localization) | 1 review | 0 | **2 Contractor Foreman** (Dubai, UK) | Low count, high relevance to Klarable |
| C10 | PDF and export quality (compression, Word formatting, page breaks, link not file) | about 1% | pattern (SafetyCulture) | 0 | Low count, core to Klarable |

### 3.3 Praise (why people stay and recommend)

| # | Theme | k6 (Play, share of 4 to 5 star) | g3 | g11 (Raken iOS, of 41 positive) | Overall weight |
| --- | --- | --- | --- | --- | --- |
| P1 | Easy, simple, quick to learn | 23.2% | pattern | **about 18 of 41** | **Highest, every source** |
| P2 | Support from a real person | 3.2% | pattern | **5 of 41** | Medium, rises with buyer reviews |
| P3 | Report looks professional; clients notice | 2.3% (dominant in Raken) | pattern (SafetyCulture) | **4 of 41** | Medium count, strongest emotion |
| P4 | Photos in the report, straight from the phone | 4.9% | pattern | 3 of 41 positive mention photos | Medium |
| P5 | Field and office see the same thing | 4.9% | pattern | 3 of 41; very common in Contractor Foreman (about 10 of 81) | Medium |
| P6 | Fair or visible price; "fraction of Procore" | low | pattern (Fieldwire) | 1 Raken ("Worth every penny"); **about 11 of 81 Contractor Foreman** | Medium for buyers |
| P7 | Saves time | 6.1% | pattern | 3 of 41 | Medium |
| P8 | The record protects you, or wins money | low | pattern | 1 (paid change orders up) | Low count, high value |
| P9 | Easy onboarding of the whole crew | low | pattern | 2 Raken ("Everyone at my company was able to onboard easily", "Easy to use and teach to the field") | Low count, answers "will my engineers use it" |

## 4. Quote bank: new in g11

All from Apple's public review feed unless marked. Fetched 4 December 2026.

App pages:
- Raken: https://apps.apple.com/us/app/raken-construction-management/id747582049
- Knowify: https://apps.apple.com/ca/app/knowify/id943052454
- Fonn: https://apps.apple.com/gb/app/fonn-construction/id1229059264
- Contractor Foreman: https://apps.apple.com/us/app/contractor-foreman/id1239787613
- PeerSpot Procore: https://www.peerspot.com/products/procore-reviews

### 4.1 Why they bought (or recommend)

- "Raken has been one of our best investments here at Grizzly Steel Services, LLC. I have personally been utilizing Raken for over 7 years and influenced several other companies to purchase the software. ... Our customers always inquire about our software whenever we send documents. Our percentage of paid change orders has increased dramatically with the integration of Raken. Daily reports are amazing with automatic weather reports, pictures, job safety analysis and so much more. As the president of a steel fabrication and erection company, I am always trying to improve our business and Raken gives me the clarity and insight I need to make the decisions that matter." Raken, US, 5 stars, 2025-03-21, Orrin Wilcock. [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "Everyone at my company was able to onboard easily and get started asap. First tech we've ever adopted for payroll and reports. Highly recommend" Raken, US, 5 stars, 2026-02-11, OBNoods. [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "Easy to use and teach to the field . Highly recommend" Raken, US, 5 stars, 2026-10-14, turfguy68. [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "The fact that you can upload pictures directly not having to email them to yourself, click and drag, or put them into a file saves hours of work." Raken, US, 5 stars, 2025-01-21, deke84. [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "Our Company ( Caliagua, Inc) has learned to utilize all the features in Raken ... It's a live platform & data that is reporting & sharing project status with the entire team; management & the field. We have been using for Approx 4 years and couldn't do without." Raken, US, 5 stars, 2023-08-02, gusbruner. [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "I am an electrical and have used all kinds of s daily reports this is one of the best I have come across" Raken, US, 5 stars, 2023-05-01, Martainmc. [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "We are a small commercial general contracting business in Detroit. I have been searching and sampling software systems for over a year. We aren't large enough for ProCore or BlueBeam. The other systems I found were either too expensive for the features I needed or fell short of the features I needed." Contractor Foreman, US, 5 stars, 2026-03-26, Sel A. [Contractor Foreman](https://apps.apple.com/us/app/contractor-foreman/id1239787613)
- "I am a small general contractor and have really enjoyed using CF for all my business needs. They have so many features that are similar to Procore but at a fraction of the price." Contractor Foreman, US, 4 stars, 2026-02-12, williamamaya. [Contractor Foreman](https://apps.apple.com/us/app/contractor-foreman/id1239787613)
- "We chose contractor foreman over competitors because it offers a full suite ... at a fraction of the cost. ... Unlike more expensive or overly complicated platforms, contractor foreman provides strong ROI, fast on boarding" Contractor Foreman, CA, 5 stars, 2025-08-06, Designer & PM. [Contractor Foreman](https://apps.apple.com/us/app/contractor-foreman/id1239787613) (possible review drive, see section 0)
- "I was afraid my elderly staff would have trouble learning and keeping up with it, but it's just such an easy software to use." Contractor Foreman, US, 5 stars, 2025-11-04, Coley not coffeesnob. [Contractor Foreman](https://apps.apple.com/us/app/contractor-foreman/id1239787613)
- "We haven't used project management software before, so this is new." PeerSpot, Procore, Richard Davies, Branch Manager, construction company, 501 to 1,000 employees, 21 Jan 2025 (excerpt). [PeerSpot](https://www.peerspot.com/products/procore-reviews)
- "they required me to use their platform for project management." PeerSpot, Procore, DougBrown1, Project manager, 15 Dec 2025 (excerpt). The buyer did not choose Procore; a partner required it. [PeerSpot](https://www.peerspot.com/products/procore-reviews)

### 4.2 The report makes the sender look good

- "the ease of moving from one need to another to give me finished report that is crisp, concise and easy for the people to understand and follow is my favorite part. Makes me look a lot better than I am lol" Raken, US, 5 stars, 2023-04-21, Macocast (title: "Superintendent for LTH"). [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "Professionalism made quick and simple" Raken, US, 5 stars, 2026-07-07, Utility Genius (title: "Foreman"). [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "Make your work more professional" Raken, US, 5 stars, 2026-10-23, Everardo nava (title: "Forman"). [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "Our customers always inquire about our software whenever we send documents." Raken, US, 5 stars, 2025-03-21, Orrin Wilcock (same review as 4.1). [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)

### 4.3 Why they left, or want to

- "I signed up for Raken and use their product for two years. I was kind of turned off after the first year with their aggressive auto renewal ... I had to write several emails to the company to get my subscription canceled. ... I was disappointed to learn that they cut off all my access to pass given the hundreds of dollars. I spent they should give you some period of access to your old jobs without strong arming you into a new subscription" Raken, US, 1 star, 2025-12-06, nicknametaken imao (title: "Very stingy"). [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "We purchased App and program and were told it would do things that it has yet to do support ghosted us and we have requested a refund ... found functional replacement much less expensive" Raken, US, 1 star, 2026-09-09, Aggravated Construction guy. [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "The constant issues and glitches make it nearly impossible to use smoothly. ... Be aware that there is no cancellation." Raken, US, 1 star, 2026-04-21, Raken user. [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "The constant issues with this app is irritating. If they don't fix it soon, companies will drop them." Raken, US, 1 star, 2026-07-29, Tired of this app125. [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "The app used to work flawlessly. Now, every time they send out a new feature or update it creates multiple other issues." Raken, US, 1 star, 2026-05-20, Davesabe04. [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "Trash and the app hasn't gotten better over time but worse. I have to use it for daily reports and procore is 20x better and has many more features. Just because something is cheaper doesn't mean it's cheaper." Raken, US, 1 star, 2024-03-14, Multi family construction guy. [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "if that's the case how come your #1 loses my daily log within a minute of using it" Raken, US, 2022-08-30, Teebone810162 (excerpt from the App Store web page; reviewer says 1 star). [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049?see-all=reviews)
- "This shady software thinks it's ok to get people to sign up for their "Demo" and have "100% money back guaranteed" listed everywhere, but unless you dive into the policies you won't get your money back. I signed up for demo, went through the software once, then was charged $1300USD. When cancelled minutes after the CC charge, they only offered a partial refund" Contractor Foreman, CA, 1 star, 2026-03-17, N Earthworks (title: "Scammers"). [Contractor Foreman](https://apps.apple.com/us/app/contractor-foreman/id1239787613)
- "You should know that if you have already registered in this application, you will not be able to delete your account with all your data!" Contractor Foreman, CA, 1 star, 2026-04-20, D1vvbnjj. [Contractor Foreman](https://apps.apple.com/us/app/contractor-foreman/id1239787613)
- "hate it so much I'm threatening the office if they don't get rid of it i they will have to submit hours on their own" Knowify, CA, 1 star, 2023-08-04, Tdot9666. [Knowify](https://apps.apple.com/ca/app/knowify/id943052454)

### 4.4 Adoption by foremen and field crews

- "It's good for the boss in the office. But in the field if you enter the wrong stuff or hit sign in by accident there is no way to correct even with Forman access. ... We are construction workers not computer science majors. ... Takes to much time for anyone in the field that actually has to use tools as well" Knowify, CA, 1 star, 2019-04-27, Sixgunsam. [Knowify](https://apps.apple.com/ca/app/knowify/id943052454)
- "my boss likes it 😑" Raken, AU, 5 stars, 2019-05-28, Loui.tallis. (Five stars, and still the forced-adoption tone.) [Raken](https://apps.apple.com/au/app/raken-construction-management/id747582049)
- "Overall it's great to keep everything organized. My only real note is that it could be more intuitive. Not a real issue for me, but I've struggled with employees learning it quickly." Contractor Foreman, US, 5 stars, 2026-07-01, Eagle Custom Exteriors. [Contractor Foreman](https://apps.apple.com/us/app/contractor-foreman/id1239787613)
- "My employer has us using this to track our time. It isn't reliable enough in my opinion." Contractor Foreman, CA, 1 star, 2023-11-28, Boardhead888. [Contractor Foreman](https://apps.apple.com/us/app/contractor-foreman/id1239787613)
- "They were confused on how to approve things and get things completed in the task management." PeerSpot, Procore, DougBrown1, Project manager, 15 Dec 2025 (excerpt). [PeerSpot](https://www.peerspot.com/products/procore-reviews)
- "Other people in my company use it far more and are more advanced with it." PeerSpot, Procore, Richard Davies, Branch Manager, 21 Jan 2025 (excerpt). [PeerSpot](https://www.peerspot.com/products/procore-reviews)

### 4.5 Price

- "Excellent app great support just a little pricey!" Raken, US, 5 stars, 2024-03-11, Bensolo33. [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "It beats any other app and I tried allot of them. It's a shame it goes on a subscription and as a single user I might not be able to afford it." Raken, UK, 5 stars, 2019-02-15, Sebkony (title: "Clerk of works"). [Raken](https://apps.apple.com/gb/app/raken-construction-management/id747582049)
- "Worth every penny" Raken, US, 5 stars, 2026-11-19, Hampton Jim. [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "I used another builder app in the past that was much more expensive. This has been a great cost-saving alternative!" Contractor Foreman, US, 4 stars, 2025-11-04, LissaT22. [Contractor Foreman](https://apps.apple.com/us/app/contractor-foreman/id1239787613)

### 4.6 Outside the US

- "Using it for couple of weeks . It is very useful app , but it's oriented mostly for US market. I am in Dubai and we need more localization options for users outside the US" Contractor Foreman, UAE, 4 stars, 2025-05-22, umidlife. [Contractor Foreman](https://apps.apple.com/ae/app/contractor-foreman/id1239787613)
- "Though primarily designed for US customers, it's worth noting that the UK market lacks robust, homegrown construction management software options." Contractor Foreman, UK, 5 stars, 2024-04-13, Shiku101 (title says CEO of a small construction firm). [Contractor Foreman](https://apps.apple.com/gb/app/contractor-foreman/id1239787613)

### 4.7 Field wishes that touch the report

- "Need ability to take before and after images side by side like Procore" Raken, US, 3 stars, 2026-02-04, RainMeme. [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "Need option to draw on pictures" Raken, US, 3 stars, 2026-07-12, Kodyoutdoor. [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "Raken takes a very long time to load. Sometimes it takes over a hour to be able to sign report." Raken, US, 2 stars, 2024-02-10, CM Super. [Raken](https://apps.apple.com/us/app/raken-construction-management/id747582049)
- "Needs an offline mode for areas with no cell service." Contractor Foreman, US, 1 star, 2026-04-28, ChonkulousDrift. [Contractor Foreman](https://apps.apple.com/us/app/contractor-foreman/id1239787613)
- "Please fix the camera roll feature so I can upload my photos into the app end of day" Contractor Foreman, US, 3 stars, 2026-04-22, 111bobbanker111. [Contractor Foreman](https://apps.apple.com/us/app/contractor-foreman/id1239787613)

### 4.8 The strongest quotes from k6 and g3, for one-stop use

Not re-fetched by me; see the source file for the full entry.

- PDF praise: "Daily construction reporting that looks professional, saves time and the owners love getting my reports." Raken, Play, 2017-01-04 (k6 3.2).
- PDF as file: "Please add option to email the completed daily report as a file instead of a link" Raken, Play, 2020-08-18 (k6 2.7).
- PDF bad: "The images get very compressed when loaded into pdf." SafetyCulture, App Store US, 2024-01-12 (g3 5.3).
- Lost work: "There is no auto save function or draft function, so any content is lost unless you specifically hit save." Buildertrend, Play, 2020-11-12 (k6 2.1).
- Offline: "thinks field work happens in a office with fiber connection." Procore, Play, 2026-09-01 (k6 2.2).
- WhatsApp: "If we have 50% internet, it doesn't send anything unless internet 100% Can do more on a simple whatapp." Procore, Play, 2024-09-03 (k6 2.2).
- Per seat: "Maybe the cost could be changed to an annual charge with unlimited users within our company." Raken, SourceForge, 2022-03-07 (g3 2.3).
- Lock-in: "They do everything they can to prevent you from getting access to your data." Buildertrend, App Store US, 2025-04-15 (g3 3).
- Forced: "As a second tier user (the company purchased the platform) I'm continually saddled with the software updates in the middle of my work day" Procore, App Store US, 2026-07-21 (g3 4.2).
- Carried to the next job: "It was so good at the first company I tried it, that when I changed companies, I took it with me." Raken, SourceForge, 2022-03-07 (g3 4.3).
- Setup never happened: "It will do more than that such as daily reports but I haven't had the time to develop it fully." Fieldwire, App Store US, 2024-02-14 (g3 5.1).
- Playful name: "Almost feel embarrassed to tell the team to sign up to 'Mitti'. Sounds like a kids cartoon." SafetyCulture/Mitti, App Store AU, 2026-07-07 (g3 5.4).

## 5. What c6 and u5 claim, checked against the reviews

Verdicts: **Confirmed** (several reviews across sources say it), **Partly** (some support, with a nuance), **Not tested** (reviews are silent; desk evidence only), **Tension** (reviews point the other way or add a risk). All review evidence is C level and mostly from the US, UK and Australia.

### 5.1 c6 (FAQ, objections, pricing)

| c6 claim | Verdict | Review evidence | What to do |
| --- | --- | --- | --- |
| Publish **how pricing works** even without a number; silence about price reads as evasive | **Confirmed** | "hidden behind non-transparent sales consultations", "only a quick mention that the most basic solution costs" (g3); "They don't tell you that before you install, why do you have to hide it" (k6) | Keep the "How pricing works" block. Open by default. |
| **All users included**; per-site beats per-seat | **Confirmed** | "annual charge with unlimited users", "don't have to pay for subcontractor licenses", "pay for everyone upfront" (g3); "as a single user I might not be able to afford it" (g11) | Say "everyone on the site is included" in the hero area, not only the FAQ. |
| **No setup fee**; no hidden extras | **Confirmed** | Procore QuickBooks connector "additional 2,500 to the 12,500" (g3); "To access reports, you need to upgrade" (g3) | Keep. Also say "every feature, every plan" if true. |
| **Cancel any month; your reports stay yours** | **Confirmed, strongly** | Raken: "they cut off all my access" after cancelling (g11); Buildertrend "designed to trap you" (g3); Contractor Foreman "you will not be able to delete your account" (g11); client lost documents when contractor cancelled (g3) | Promote from FAQ to a line under the CTA. Add: "After you leave, you keep read access and a full PDF export for [N] months." Only if true. |
| **Risk reversal must be simple, no asterisks** | **Confirmed, strongly** | "100% money back guaranteed listed everywhere, but unless you dive into the policies" and then "Scammers" (g11) | Any guarantee must be fully stated in one line on the page. If there are conditions, drop the guarantee. |
| **No pushy follow-up after the demo** (from k6, echoed in c6 CTA copy) | **Confirmed** | Raken call 6 hours after download, PlanRadar "constantly harassed by calls" (k6); Contractor Foreman charged straight after a demo (g11) | CTA line: "30 minutes with a founder. No card, no follow-up calls unless you ask." |
| Biggest competitor is **WhatsApp and Excel**, not Procore | **Partly** | Only 1 review names WhatsApp (k6). Many say "back to paper" or Excel (k6 3.5, 4). Owners also arrive from other tools (g3 5.2). US reviews cannot test the Egyptian WhatsApp habit. | Keep for Egypt, but test in calls. The page can also speak to "we tried an app before" (u5 O8). |
| **Admit one real limit** (for example "no offline sync yet") to gain belief | **Tension** | Offline and lost work are among the top reasons field users drop tools (k6 8.8% and 3.8%; g3; g11). Admitting "no offline" may lose the engineer, who can kill adoption. | Use a different limit for the frank admission ("we're new", "one standard PDF layout today"). Build offline drafts before launch, or say plainly "needs signal to send; your draft is kept on the phone" only if that part is true. |
| "**Can it match our report format?**" deserves a frank answer | **Confirmed** | Word export formatting "terrible", page breaks "askew", need "serial number to each page of report with date printed" (k6, g3) | Keep. Show the sample PDF with page numbers and print date. |
| **Keep the crew (mascot) away from price, data, contracts** | **Partly (one review)** | "Sounds like a kids cartoon" on the Mitti rename (g3) | Keep the rule. Also keep product names serious. |
| Real questions only, in the buyer's words | **Confirmed as method** | The reviews hand us the questions: "Does it work offline?", "Can I email it as a file?", "Do photos have timestamps?", "Can I cancel?", "What happens to my data if I leave?" | Use these phrasings in the FAQ headings. |
| Compare **today vs with Klarable**, not named brands | **Not contradicted** | Buyers do compare by name ("fraction of Procore"), but naming is legally and factually risky with no evidence base. | Keep. A "not built for megaprojects" line catches the "too small for Procore" buyer without naming anyone. |

### 5.2 u5 (personas, jobs, objections, triggers)

| u5 claim | Verdict | Review evidence | What to do |
| --- | --- | --- | --- |
| The **site engineer can quietly kill it**; win the user, not only the buyer (O2) | **Confirmed, strongly** | "Only reason I use it is because my company makes us" (k6); "the company purchased the platform" (g3); "threatening the office if they don't get rid of it" (g11); "if the contractors would actually use it" (g3) | Keep the engineer's phone section high on the page. |
| **Personal value (pride, looking good) drives the owner** | **Confirmed** | "makes me look like the professional I believe I am" (k6); "Makes me look a lot better than I am" (g11); "Our customers always inquire about our software whenever we send documents" (g11) | The PDF is the hero object. Lines like "a report your client will ask about" are on-voice, as long as no customer is implied. |
| **Money moments** trigger the search (claims, variations) | **Partly** | "Our percentage of paid change orders has increased dramatically" (g11, one owner); "saved me thousands in potential issues by effective documentation" (k6) | Fine as a second-layer reason. Do not use a number. |
| **O14: "Is this Procore? It's for big companies."** | **Confirmed** | "We aren't large enough for ProCore or BlueBeam" (g11); "so crazy expensive, that unless you're one of the biggest" (k6); "fraction of the price" (g11) | Keep the "who it's for" line with a size band. |
| **O1: WhatsApp** is the top objection | **Not tested** (1 review) | See c6 row above | Test in calls. |
| **O4: Data security is the top regional barrier** | **Tension** | Reviews almost never mention breaches or security. They mention **access, export, lock-in and losing data when someone cancels.** | Frame "Your data" as ownership first: "Yours. Export it all any time. Keep it if you leave." Then where it is stored. |
| **O5: Price** is a top stall reason | **Confirmed (buyers)** | g3 Trustpilot set; g11 refund and renewal quotes | Keep. |
| **O6: "You're new"** | **Not tested** | Reviewers trust tools peers use ("influenced several other companies to purchase", g11; "I took it with me", g3). No review discusses a new vendor. | Keep the honest founder block. Peer referral is the real channel later. |
| **O7: "Is this to watch me?"** surveillance fear | **Partly, weak** | "easy to get micromanaged" (g3, one); the much louder version is "built for the office, not the field" (k6, g3, g11 Knowify) | Keep "seen, not watched" as brand stance, but the bigger field fear to answer is "this will cost me time for the office's sake". |
| **O8: "We tried software before; it didn't stick"** | **Confirmed** | Switching stories (g3 5.2), "back to paper" (k6), "haven't had the time to develop it fully" (g3) | Founder-led setup of the first site is the answer; say it near the CTA. |
| **O9: The consultant dictates the format** | **Not tested** | US and UK reviews never mention a consultant. Format complaints exist, but from the sender's side. | Keep as hypothesis; ask in calls. |
| **O11: No signal / data use** | **Confirmed** | k6 2.2 (many); Contractor Foreman "offline mode for areas with no cell service" (g11) | Product decision first, then copy. |
| **O12: "What if it loses my report?"** | **Confirmed** | k6 2.1 (many); "loses my daily log within a minute" (g11) | Show the interrupted-report-survives moment, only once true. |
| **O13: Language / localization** | **Confirmed in spirit** | "oriented mostly for US market ... need more localization options" (Dubai, g11); "American terminology" (k6) | "Built for Egypt and the Gulf" is a real gap. Back it with real product facts (Arabic entry, regional terms, EGP). |
| **O16: Integrations** (never claim one that does not exist) | **Confirmed** | "limited API access" (g11), "lack of having an open API" (g3) | Keep the frank "PDF and Excel export, not integrations yet". |
| **O17: Can photos or dates be faked?** | **Partly** | "automatic timestamp ON image" requested (k6); "photos having a time stamp" praised (g3) | Keep; stamp on the photo is a strong proof point. |
| **O22: Internal photos stay internal** | **Confirmed (one strong review)** | "Any photos uploaded to the daily log cannot be made private" (k6) | Keep as FAQ, only if true. |
| **O24: "Who do I call when it breaks?"** | **Confirmed** | Support from "an ACTUAL person" praised (k6); "support ghosted us" and "3 weeks to resolve" punished (g11) | A founder on WhatsApp is a strong promise. Only promise hours two founders can keep. |
| **Trigger: a key engineer leaves with the history** | **Partly, and with a twist** | Reviews show the opposite flow too: field users who love a tool carry it to their next company ("I took it with me", g3; "influenced several other companies", g11). | Design for this: an engineer who likes Klarable is a future lead. A simple "recommend to a friend" path later. |
| **Trigger: a peer shows the owner his PDF** | **Confirmed in spirit** | "when they ask what reporting program I use, and they do ask, I proudly pass along it is the Raken App" (k6); "Our customers always inquire" (g11) | Make the sample PDF shareable, with a clean link preview and a small, tasteful "Made with Klarable Field" footer. |

## 6. What this changes for the landing page

Only the points the review base adds beyond c6 and u5.

1. **Lift "your reports stay yours, even after you leave" from the FAQ to the CTA area.** Three independent tools now show buyers being cut off from their own records. It is the cheapest strong promise Klarable can make, if true.
2. **Write any guarantee in full, in one line, or not at all.** The Contractor Foreman "Scammers" review is what a conditional guarantee earns.
3. **Pick a frank admission that is not offline or autosave.** Those are where competitors lose users; admitting them away hands the engineer a reason to refuse. Use "we're new" or "one standard layout today" instead.
4. **"Your data" leads with ownership and export, then storage.** That is what reviewers actually fight about.
5. **Name the size band and the region in one line near the hero.** "Not large enough for Procore" and "oriented mostly for US market" are the two ways buyers describe the gap Klarable fills.
6. **The PDF section should show what reviewers judge:** sharp photos with the time stamped on them, page numbers, print date, signature, the company's logo, and "arrives as a PDF file, not a link".
7. **The demo CTA promises no pressure:** no card, no follow-up calls unless asked, price in writing after the call.
8. **The engineer section answers "built for the office" directly:** few taps, fix a mistake easily (Knowify's complaint), copy yesterday, works on his own phone.

## 7. How to close the gap: a one-hour browser checklist for Omar

The tools here cannot read these pages. A person in a normal browser can. Copy the text of the most useful reviews into a file in this folder (no reviewer names needed), and a later track can code them.

**G2** (sort by "most helpful", filter by "Construction" industry and "Small business"):
- https://www.g2.com/products/raken/reviews
- https://www.g2.com/products/procore/reviews
- https://www.g2.com/products/fieldwire/reviews
- https://www.g2.com/products/planradar/reviews
- https://www.g2.com/products/buildertrend/reviews
- G2 category: "Construction Daily Log Software" (check the exact name on G2)

**Capterra / Software Advice / GetApp** (they share reviews; Capterra is enough):
- https://www.capterra.com/p/146543/Raken/reviews/
- Capterra pages for Procore, Fieldwire, Buildertrend, PlanRadar, SafetyCulture, Fonn, Knowify. Use the "Reasons for switching" and "Switched from" fields: they are exactly the "why they left" data this track wanted.

**TrustRadius:** https://www.trustradius.com/products/raken/reviews and the Procore page. Look at the "Alternatives considered" field.

**Reddit** (use Reddit's own search, or Google with `site:reddit.com`):
- r/ConstructionManagers, r/Construction, r/projectmanagement, r/civilengineering, r/Contractor, r/electricians, r/Plumbing
- Searches: "daily report app", "daily log Procore", "Raken worth it", "Raken vs Procore", "Fieldwire daily report", "site diary app", "superintendent daily report", "how do you do your dailies", "foreman won't use app", "Procore too expensive", "Buildertrend contract cancel"
- What to copy: switch stories, "we just use Excel / a Google Form / text messages", and what owners say about the PDF their client receives.

**What to code for when the text is in:** the same themes as section 3 (C1 to C10, P1 to P9), plus three new fields only buyer sites carry: company size, "switched from", and "reason for choosing".

## 8. Limits of this file

- No Reddit, G2, Capterra, Software Advice, GetApp or TrustRadius content. No search snippets. The main ask of this track remains open.
- 148 new reviews only; Raken iOS sample (54) is small for shares, so its counts are indicative.
- Apple's feed returns at most a few hundred recent and helpful reviews per storefront, so older and long-tail reviews are missing.
- Almost all voices are from the US, UK, Canada and Australia. Two short UAE reviews are the only Gulf voice. No Egyptian voice.
- Contractor Foreman is an adjacent tool (not on the track's list) and shows signs of a review drive.
- Raw review data (with reviewer names) stays in the session scratchpad and is not committed.

## 9. Sources

Primary, fetched 4 December 2026:

- Apple App Store public review feed (`itunes.apple.com/{country}/rss/customerreviews/page={n}/id={app id}/sortby={mostrecent|mosthelpful}/json`), storefronts US, GB, AU, CA, NZ, AE, SA:
  - Raken, id 747582049: https://apps.apple.com/us/app/raken-construction-management/id747582049
  - Knowify, id 943052454: https://apps.apple.com/ca/app/knowify/id943052454
  - Fonn, id 1229059264: https://apps.apple.com/gb/app/fonn-construction/id1229059264
  - Contractor Foreman, id 1239787613: https://apps.apple.com/us/app/contractor-foreman/id1239787613
- App IDs from Apple's own catalog lookup: `itunes.apple.com/search?entity=software`.
- Raken App Store web page, all reviews view (4.7 stars, about 23,000 ratings): https://apps.apple.com/us/app/raken-construction-management/id747582049?see-all=reviews
- PeerSpot, Procore reviews: https://www.peerspot.com/products/procore-reviews and https://www.peerspot.com/products/procore-pros-and-cons

Loaded but not used as buyer voice (editorial or vendor text): https://www.selecthub.com/p/construction-management-software/raken/

Blocked or empty, not worked around: g2.com (403), capterra.com (403), capterra.co.uk (403), gartner.com Peer Insights (403), reddit.com (tool block), WebSearch (budget spent, 3 queries refused), Google Play scraper install (denied by permission system). 404: softwareconnect.com/reviews/raken, producthunt.com/products/raken/reviews, trustpilot.com/review/fonn.com, rakenapp.com/customers.

Earlier files this one builds on: `k6-reviews-mining.md`, `g3-reviews-forums.md` (this folder); `../conversion/c6-faq-objections-pricing.md`; `../buyers/u5-personas-jtbd.md`.
