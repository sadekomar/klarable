# K1. Global field and daily-report leaders: what they say, and what they get wrong

Track: Procore, Autodesk Build (now "Forma Build"), Fieldwire (by Hilti), Raken, PlanGrid (legacy).
Fetched: 4 December 2026. Every quote below is copied from the live page on that date.

## How this was gathered, and its limits

- Pages were pulled straight from each company's site (raw HTML via curl, then text extracted), so titles, meta descriptions, H1s and JSON-LD types are exact.
- Pages were found through each company's own `robots.txt` and `sitemap.xml`, not a search engine. The shared web-search budget for this run was already used up, so I could not check rankings or third-party reviews. Treat anything about "who ranks" as untested.
- Raken sits behind Cloudflare and blocks curl. I read its home, daily-report and pricing pages through WebFetch, which summarises with a small model. Quotes there are probably right but less certain than the others.
- autodesk.com (the new Forma Build product and buy pages) returned 403 to both tools. Forma Build per-user pricing is **not verified** here.
- I read text and markup only. I did not take screenshots, so this file says nothing reliable about their visual design beyond what the brand research already covers (`brand/discovery/insights.md`).

Evidence strength key: **Strong** = copied from the page itself. **Medium** = read through a summariser. **Inference** = my judgement from the evidence.

---

## 1. One-table summary

| | Procore | Autodesk (Forma) | Fieldwire | Raken | PlanGrid |
|---|---|---|---|---|---|
| Home `<title>` | Construction project management software \| Procore | Construction Management Software \| Autodesk Construction Cloud | Real-Time Jobsite Management Software \| Fieldwire by Hilti \| Fieldwire by Hilti | Construction Management Software - Raken | PlanGrid \| Login & Get Support |
| Home H1 | Construction Project Management Software | CONSTRUCTION MANAGEMENT SOFTWARE | Jobsite Management For Construction Teams | Construction Management Software | PlanGrid |
| Real headline (H2 under H1) | "The system of intelligence for the built world" | "Build it with Autodesk" | "Fieldwire powers over 4,000,000 jobsites worldwide" (H3) | "Field management made easy" | "Introducing Forma Build" |
| Daily-report page title | Construction Daily Report Software and App \| Procore | Construction Daily Report Software \| Autodesk Forma | none (only "Generate Construction Reports" + blog) | Construction Daily Report App & Software - Raken | n/a (product retired) |
| Daily-report page H1 | Construction Daily Report Software | Reports | Construction reports made easy | Construction Daily Report App & Software | n/a |
| Headline proof | "3M global projects", Dodge 2025 ROI survey stats | "2M+ projects", "+17,000 reviews" | "4,000,000+ projects", $500m and $800m case studies | Customer quotes only, no numbers on home | "The #1 construction app" (meta) |
| Pricing | Quote only, priced on Annual Construction Volume | Quote only on construction site; 30-day money-back | Public: $0 / $39 / $64 / $89 per user per month (annual) | Public: $23 and $59 per user per month, minimum 3 users | Folded into Forma Build |
| Main CTA | Request a demo | Get a Demo / Try it free | Get Started Free / Request Demo | Schedule Demo / Access the Demo | Login to PlanGrid |
| Structured data | Organization, FAQPage | Organization only on home; FAQPage on some pages | Organization, WebSite; Article + FAQPage on blog | not checked (blocked) | FAQPage |

All Strong except the Raken row (Medium) and Autodesk Forma Build pricing (not verified).

---

## 2. Company by company

### 2.1 Procore (procore.com)

**Home page.** Strong.
- Title: "Construction project management software | Procore". Meta: "Streamline your builds with Procore's construction project management software. Connect field and office teams, track project progress, and manage workflows in real time."
- H1 "Construction Project Management Software", then H2 "The system of intelligence for the built world", then "Procore sees every project, understands what's happening in real time, and acts alongside you to move work forward."
- CTAs: "Request a demo" (nav, repeated), "See pricing", "See it in action".
- Proof: "Trusted by the industry's leading brands" (logo strip), then one stat per audience tab, all from "*Dodge Construction Network, 2025 ROI Report*", for example "72% of survey respondents agree Procore improves their labor productivity in the field" and "92% of expert-level contractors agree that Procore has improved their ability to forecast labor needs" (the same 92% line appears four times across tabs). Named quotes from Bernards, DataBank, Catalyze. Unlabelled star ratings "4.6 (4,709)", "4.6 (47K)", "3.6 (3,299)", "4.5 (2,738)" (sources not named in the text; likely review sites and app stores).
- Daily reports appear only as an AI feature: agents "turn field photos or voice notes into daily logs that follow your company's best practices. Your team approves every action and gets a clean audit trail."
- Has a UAE page (`/en-ae`). It is the US page with "field" swapped for "site" in the meta description. No Arabic.

**Daily-report page** (`/quality-safety/daily-log`). Strong.
- Title "Construction Daily Report Software and App | Procore". Meta lists "labor, communication, equipment, materials, weather, and job site events." FAQPage schema.
- H1 "Construction Daily Report Software", H2 "Simplify daily reporting and keep projects on track".
- Features in order: automatic weather, archive, labor productivity, "simplify reporting", schedule link, drag-and-drop layout, PDF or spreadsheet export, automatic backup, AI Daily Log Agent.
- One quote: "Procore has increased the effectiveness and overall quality of our daily logs exponentially." (Brian Schmidt, Martin-Harris).
- Its FAQ makes the legal argument plainly: "The more detailed a log is, the better evidence it will serve if the contractor ends up in court." and mentions the Friday-afternoon reconstruction from memory.
- The obvious URL `/daily-log` returns a 404, not a redirect.

**AI Daily Log Agent page** (`/ai/agents/daily-log`). Strong.
- Title "AI Daily Log Agent | Procore". Meta: "Turn jobsite photos, emails, video, and voice memos into complete daily logs instantly."
- **No H1 at all.** First heading is an H2: "Turn raw field notes into categorized, review-ready logs".
- Three claims: "Update project logs with field media", "Defend against delay claims", "Reduce administrative work: Empower superintendents to log records via speech and wrap up paperwork in minutes."

**Pricing** (`/pricing`). Strong.
- Title "Procore - Plans and Pricing [Estimate] | Procore". No prices. A quiz ("What type of company do you work for?") leads to a quote.
- "We charge an upfront annual fee by product and based upon your Annual Construction Volume (ACV)". Selling points: unlimited users, unlimited data, 24/7 support, "90% Customer Satisfaction", 18 free certifications.
- Field Productivity is the exception: "priced based on FTE".

**Demo page** (`/demo`). Strong. H1 "Do more with the hours you work." then "see how surveyed users save 15 days* on a typical project", footnoted "*Based on a 2022 survey of Procore customers." This is the best-written line on the whole site, and it is hidden on the demo page.

**Free account** (`/free-account`). Strong. H1 "Construction Management for Free". It is a bidding network for subcontractors, not free daily reports.

### 2.2 Autodesk Build, now Autodesk Forma / Forma Build (construction.autodesk.com)

**Home.** Strong.
- Title still says "Construction Management Software | Autodesk Construction Cloud". Meta says "Autodesk Forma (formerly Autodesk Construction Cloud)". The brand is mid-rename and the title tag lags behind.
- H1 "CONSTRUCTION MANAGEMENT SOFTWARE" (all caps in the markup), H2 "Build it with Autodesk", body "Achieve results that matter—safer, faster, and with less stress".
- Proof: "Based on +17,000 reviews", "trusted by builders on 2M+ projects", quotes from Miron Construction and Saunders Construction.
- Daily reports appear once, inside Project Management: "RFIs, submittals, daily reports, and much more."
- CTAs: "Get a Demo", "Watch video", "Try it free".

**Daily-report page** (`/tools/construction-daily-reports/`). Strong.
- Title "Construction Daily Report Software | Autodesk Forma". Meta: "Make daily construction reports from quick templates or customize them in minutes".
- **H1 is the single word "Reports".** H2 "Create powerful and actionable reports." The page is about generic reporting (cost, RFIs, meeting minutes), not the daily site report.
- FAQ still says "Autodesk Construction Cloud" while the footer says "Forma". No FAQPage schema found on this page.

**Mobile app page** (`/products/construction-app/`). Strong. H1 "The mobile construction app built for the field". FAQ opens "What happened to the Autodesk Construction Cloud app? ... is now Autodesk Forma." Same page says "over 260 different integration partners"; the home page says "over 400 pre-built integrations".

**Pricing** (`/pricing/`). Strong. "AUTODESK FORMA PRICING", three bundles, every one "Get a Quote". Promises: "no-hassle 30-day money-back guarantee", "support team is there for you 24hrs a day M-F". The Forma Build price sits on autodesk.com, which blocked both tools: not verified.

### 2.3 PlanGrid (legacy)

Strong. plangrid.com now redirects to `construction.autodesk.com/products/plangrid/`.
- Title "PlanGrid | Login & Get Support". Meta: "The #1 construction app is now part of Autodesk Forma".
- "PlanGrid is no longer available for purchase by net-new customers." Pitch: "Meet Forma Build, the best of PlanGrid and much more."
- The FAQ uses five names for the product family: PlanGrid, PlanGrid Build, Autodesk Build, Forma Build, Autodesk Forma.
- Lesson: PlanGrid was the beloved simple field app. It was bought (2018), folded into a suite, and its name is now a login page. The simple, field-first space it left is the one Klarable Field wants. (Inference.)

### 2.4 Fieldwire by Hilti (fieldwire.com)

**Home.** Strong.
- Title "Real-Time Jobsite Management Software | Fieldwire by Hilti | Fieldwire by Hilti" (brand repeated, a template bug).
- Meta: "Deliver projects faster with Fieldwire. Track tasks, update drawings, and reduce costly rework—trusted by owners, GCs, and subcontractors on 4M+ projects." The og:description is a different, older line: "The Construction Management App For The Field".
- **Four H1 tags** on one page: "Jobsite Management For Construction Teams", "Get work done with less emails", "Real work, not paperwork", "Trusted by teams of 10 to 10,000".
- The best plain-language lines in the set: "Real work, not paperwork", "Get work done with less emails", "Set up in minutes. Adopt with no training by the project team."
- Proof: "4,000,000+ projects", case studies on the "$500m Moscone Center expansion" and "$800m Providence Care Hospital", a quote: "it has probably saved us 2-3 QA/QC people on our project".
- Daily reports appear as one bullet: "Digitize forms for daily reports, timesheets, inspection requests, and RFIs."
- CTAs: "Get Started Free" and "Request Demo", app store badges in the hero.

**Reports page** (`/construction-reports/`). Strong. Fieldwire has **no daily-report product page** (`/daily-reports/` is a 404).
- Title "Generate Construction Reports". H1 "Construction reports made easy" (plus a second H1).
- Closest to Klarable's promise: "Schedule customized weekly or daily PDF reports that include photos, 360° photos, and video" and, for owners, "receive a formatted PDF report of everything that has been completed on the jobsite in a specified time range".
- Best quote in the whole set, because it states the pain with a number: "organizing reports and uploading more than 1,000 photos took 10-15 hours per report each week; this would take up 70% of our time in the office." (Kylie Schalz, Fuse Consulting Engineers).

**Pricing** (`/pricing/`). Strong.
- Basic $0 (5 users, 3 projects, 100 sheets), Pro $39, Business $64, Business Plus $89, per user per month billed annually.
- **"Reports and exports" start at Pro.** The free plan cannot send a daily report PDF.
- Currency menu includes **Saudi Riyal and UAE Dirham**. Fieldwire is pricing for the Gulf already.
- A savings calculator shows "$1,954,200" annual savings for 100 employees at $75/hour, with "Savings presented above are not guaranteed."

**SEO content.** Strong. Eight English daily-report URLs in the sitemap (guides, Excel template, safety forms, best practices). The flagship guide "How to write a construction daily report that keeps your project on track" (14 min read, published 22 June 2026) has Article, BreadcrumbList and FAQPage schema and a step list: write on site not later, names and quantities, weather and its effect, every delay with cause and duration, photos, decisions and who made them, submit before you leave.

### 2.5 Raken (rakenapp.com)

All Medium (read through WebFetch).

**Home.** Title "Construction Management Software - Raken". H1 "Construction Management Software". Subhead "Field management made easy". Intro: "Get one app that's built for everything the field needs, from daily reports to time, scheduling, safety, RFIs, and more."
- No numbers, no ratings on the home page. Logos: Diamond Concrete, Unified Building Group, Roger & Sons, Draghi Burgos Construction. Short first-name quotes ("Raken has paid for itself and then some." Clark D., Owner).
- Seven feature groups with about 35 sub-items, including "API & MCP".
- CTAs: "Access the Demo" (self-serve recorded demo), "Schedule Demo", "Watch Video".

**Daily-report page.** Title "Construction Daily Report App & Software - Raken". H1 the same. Subhead "Quickly capture who, what, where, and when". Fields: work logs, notes, photos and video, time, safety, cost codes, materials, equipment, who was on site, manpower, survey questions, weather, delays. Proof: case study "How Diamond Concrete Saved $100,000+ in Litigation with Raken". Six-question FAQ.

**Pricing.** Basic $23 per user per month (daily reports, unlimited projects, photos, tasks, phone support), Performance $59, both billed annually, **minimum 3 users**. No free trial and no FAQ on the page.

Raken is the closest model to Klarable Field: daily reports are the hero product, the price is public, and the page is aimed at the superintendent. It is also the most generic-looking in words: "Construction Management Software" is the H1.

---

## 3. What they all do badly (the openings for Klarable)

### 3.1 The H1 is a search keyword, not a promise. Strong.
Four of five home H1s are a category label: "Construction Project Management Software", "CONSTRUCTION MANAGEMENT SOFTWARE", "Construction Management Software", "Jobsite Management For Construction Teams". A visitor learns the shelf, not the job. Klarable's live H1, "Every site's daily report, on your phone by evening.", already beats all of them on the five-second test. **Keep it.** Put the search phrase in the `<title>`, meta description and one H2 instead (Google reads all three; the H1 does not have to be the keyword).

### 3.2 Nobody shows the thing the buyer receives. Inference from page text.
The owner's payoff is a finished report. No home page leads with the report itself. Procore talks about "logs", Autodesk about "Reports", Fieldwire about "formatted PDF" on a secondary page. **Klarable can make the evening PDF the hero image**, and offer a real sample PDF (invented project, invented data) as a no-commitment second CTA.

### 3.3 They sell to one person. Klarable's story has two. Inference.
All five pitch the superintendent or PM ("Empower superintendents...", "Quickly capture who, what, where, and when"). The owner appears only as "visibility". Klarable's story has two people and one handoff: the engineer fills it on a phone, the owner gets it every evening. A scroll page can tell that as a day: morning on site, evening at the owner's desk. No competitor tells a story in time.

### 3.4 Feature sprawl buries the daily report. Strong.
Raken lists about 35 features in 7 groups. Procore's quality-and-safety page lists 13 tools. Autodesk's pricing bundles repeat the same 20-item list three times. The daily report is one bullet among many. Klarable has one product; that focus is a feature, so the page should say less, not pad.

### 3.5 Proof is foreign, huge and soft. Strong (content), Inference (effect).
- Scale: "$500m Moscone Center", "$800m Providence Care Hospital", "3M global projects". This confirms the Egyptian finding "Big software reads as 'not for us'" (`brand/discovery/insights.md` §7).
- Soft statistics: Procore's numbers are "survey respondents agree" lines from a report it commissioned; the same 92% figure repeats four times. Fieldwire's calculator promises nearly $2M a year with a disclaimer.
- Klarable has no proof yet and must invent none. Honest substitutes: the founders' names and site background, a real sample report, a precise description of exactly what is in the report, a privacy and data page, and the clear demo offer. These are things no competitor shows well either.

### 3.6 Pricing is either hidden or per user. Strong.
Procore and Autodesk hide price behind a quote. Fieldwire and Raken publish it, but charge per user, and Fieldwire locks report export behind the $39 plan. Per-user pricing punishes adding every site engineer, which is exactly what a daily-report product needs. When Klarable sets prices, a per-site or per-company model would be a real point of difference. **No price should appear until Omar and Mohammed set one.** Until then, a line such as "Pricing is set per company after a 30-minute demo" is honest.

### 3.7 Brand and naming chaos. Strong.
Autodesk: "Autodesk Construction Cloud" in the title, "Autodesk Forma" in the meta, "Forma Build", "Autodesk Build", "PlanGrid Build" in one FAQ; 400 integrations on one page, 260 on another. Fieldwire: brand repeated in its title, four H1s, an old og:description. This is the opposite of "reputable and crafted". Klarable should keep one name per thing ("Klarable Field") and the same line in title, H1, Open Graph, schema and any app-store listing.

### 3.8 Basic SEO hygiene slips. Strong.
- Procore's AI daily-log page has no H1; `/daily-log` 404s instead of redirecting.
- Autodesk's daily-report page H1 is "Reports" and has no FAQ schema despite an FAQ.
- Fieldwire has no daily-report product page at all, only a reports page and blog posts.
A small site with one clean page per intent can compete on long-tail queries ("daily site report app", "construction daily report Egypt", "daily report for site engineer") even with tiny authority. Ranking is untested here (no search budget).

### 3.9 No local, no Arabic, no WhatsApp. Strong (absence on fetched pages).
Procore's UAE page is the US page. No competitor page fetched mentions WhatsApp, Egypt, Arabic, or the Gulf beyond Fieldwire's SAR and AED currency options. The site is English only for now, but English copy can still name the real alternative ("the WhatsApp group and the Excel sheet") and the real place.

---

## 4. What they do well (worth borrowing in Klarable's own words)

1. **Fieldwire's plain lines**: "Real work, not paperwork", "Set up in minutes. Adopt with no training". Short, field voice, no jargon. Strong.
2. **The legal argument**: Procore ("better evidence ... if the contractor ends up in court"), Raken ("Saved $100,000+ in Litigation"), Procore AI ("Defend against delay claims"). Owners care about claims and disputes. Klarable can say what a dated, signed, photographed daily record is for without inventing a number. Strong.
3. **"Written at night from memory" pain**: Procore's FAQ (the Friday-afternoon reconstruction) and Fieldwire's guide ("written on the jobsite, not reconstructed later") both name it. It matches Klarable's own enemy in `brand/platform.md`. Strong.
4. **A self-serve demo**: Raken's "Access the Demo" lets a visitor see the product without a call. A short recorded walkthrough or an interactive sample report would help visitors not ready to email. Medium.
5. **Dual CTA**: every competitor pairs a low-commitment action with "Request a demo". For Klarable: "Book a 30-minute demo" plus "See a sample report". Strong (pattern).
6. **Content depth**: Fieldwire's 14-minute guide with FAQ schema is the model for a Klarable "How to write a daily site report" guide, which helps Google and AI assistants. Strong.
7. **Field inputs as the AI story**: Procore turns "photos, emails, video, and voice memos" into a draft log that a human approves. If Klarable ever offers voice entry, say what it does ("speak the day's work; check it; sign"), not "AI-powered" (a banned line in `brand/discovery/insights.md`). Strong (their claim), Inference (fit).

---

## 5. Concrete moves for the Klarable page

1. Keep the outcome H1. Set `<title>` to something like "Klarable Field: daily site reports for contractors" and put "daily site report app" in the meta description and one H2. One name, used everywhere.
2. Make the evening PDF the hero object, with the phone beside it: input on the left, output on the right.
3. Tell the day as the scroll: morning site, work logged, photos, signature, the owner's evening PDF, the dashboard. No competitor tells a story in time.
4. Spell out the report's fields exactly (manpower, equipment, work done, photos, issues, tomorrow's plan, signature). Raken and Procore list fields; it is what buyers check.
5. Offer an invented-data sample PDF as the second CTA. It works as proof, and nobody else leads with one.
6. Replace missing customer proof with real founders, a real promise of what happens in the 30-minute demo, and a clear data and privacy statement. No logos, numbers or quotes until they exist.
7. Build one clean page per search intent later: `/field` (product), a daily-report guide with FAQ schema, and an FAQ block with FAQPage markup on the home page. Fix the hygiene the leaders miss: one H1, matching title and Open Graph, Organization and SoftwareApplication schema, redirects for obvious URLs.
8. Do not copy their category words ("construction management software", "single source of truth", "system of intelligence", "seamless"). They are interchangeable across all five brands.

---

## Sources (all fetched 4 December 2026)

Procore
- https://www.procore.com/
- https://www.procore.com/quality-safety/daily-log
- https://www.procore.com/ai/agents/daily-log
- https://www.procore.com/quality-safety
- https://www.procore.com/pricing
- https://www.procore.com/demo
- https://www.procore.com/free-account
- https://www.procore.com/en-ae
- https://www.procore.com/compare/procore-vs-autodesk (title and H1 only)
- https://www.procore.com/daily-log (404)
- https://www.procore.com/server-sitemap.xml

Autodesk / PlanGrid
- https://construction.autodesk.com/
- https://construction.autodesk.com/tools/construction-daily-reports/
- https://construction.autodesk.com/products/construction-app/
- https://construction.autodesk.com/pricing/
- https://construction.autodesk.com/products/plangrid/ (target of https://www.plangrid.com/)
- https://construction.autodesk.com/workflows/construction-field-collaboration/ (title and H1 only)
- https://www.autodesk.com/products/forma-build/overview (403, not read)
- https://construction.autodesk.com/sitemap.xml

Fieldwire
- https://www.fieldwire.com/
- https://www.fieldwire.com/construction-reports/
- https://www.fieldwire.com/pricing/
- https://www.fieldwire.com/blog/construction-daily-report/
- https://www.fieldwire.com/daily-reports/ (404)
- https://www.fieldwire.com/sitemap.xml

Raken (via WebFetch summary)
- https://www.rakenapp.com/
- https://www.rakenapp.com/features/daily-reports
- https://www.rakenapp.com/pricing

Klarable (for comparison)
- https://klarable.com (title "Klarable: operations software for contractors", H1 "Every site's daily report, on your phone by evening.")
