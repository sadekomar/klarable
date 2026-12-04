# K2. SMB construction tools: what they say, and what Klarable can take or avoid

Track: Buildertrend, Contractor Foreman, Fonn (now "Access Fonn"), SafetyCulture (now "Mitti"), CoConstruct (now Buildertrend), Knowify, JobProgress (now Leap), Siteline, Kojo.
Fetched: 4 December 2026. Every quote below is copied from the live page on that date unless marked otherwise.
Companion file: `k1-global-field.md` (Procore, Autodesk, Fieldwire, Raken, PlanGrid). This file uses the same method and the same evidence key, so the two can be read side by side.

## How this was gathered, and its limits

- Every page was pulled straight from the company's site with curl, then parsed for `<title>`, meta description, Open Graph, canonical, robots, every H1 to H4, CTA labels and JSON-LD `@type` values. Body text was extracted and read in full for 27 pages.
- Pages were found through each company's own `robots.txt` and sitemaps. I expanded every sitemap and counted URLs by folder, which shows each company's content strategy (section 4).
- The shared web-search budget for this run was already used up when I started. I could not check rankings, review sites, funding news or the date of the SafetyCulture-to-Mitti rename. Anything about "who ranks" is untested. web.archive.org was also unreachable, so I could not see older versions of fonn.com or jobprogress.com.
- I read markup and text, not pixels. I took no screenshots, so this file says little about visual design beyond what the markup shows (video embeds, image counts, alt text). Visual benchmarks live in `../benchmarks/`.
- Some sites fill text in with JavaScript after load. Where a finding depends on what the raw HTML contains (template tokens, empty sections), I say so. Google renders JavaScript, so a raw-HTML bug may be hidden for Google but still seen by simpler crawlers and some AI fetchers.

Evidence key: **Strong** = copied from the page or its markup. **Medium** = depends on raw HTML that JavaScript may change, or on one reading. **Inference** = my judgement from the evidence.

---

## 1. One-table summary

| | Buildertrend | Contractor Foreman | Access Fonn | Mitti (SafetyCulture) | Knowify | Leap (JobProgress) | Siteline | Kojo |
|---|---|---|---|---|---|---|---|---|
| Who it is for | Home builders, remodelers, some commercial | Small and mid GCs and trades (US) | UK and Ireland contractors | Any frontline business; construction is one of five | US trade contractors | US roofing and remodeling | US commercial subcontractors | US MEP trade contractors |
| Home H1 | "#1 construction management software for contractors" | "Easy, Affordable All-In-One Construction Management Software" | "Access Fonn – Project management in your pocket" | "The operations system for every site, shift and standard" | "Project + service management software for the trades" | "Built by contractors who've been on the roof." | "Construction Billing Software for Subcontractors" | "Take control of your materials" |
| Price on site? | No. Quote only | Yes. $49 to $332 per month (annual) | No. "flat annual fee", request pricing | Yes. $0, then $24 per seat per month (annual) | Yes. From $99 per month | Yes. $79, $298, $750 per month | No. Quote quiz | No. Quote only |
| Charged per | Company (unlimited users) | User tier (1, 3, 8, 15, unlimited) | Company (not per user) | Seat | Plan with user count, $29 per extra user | Plan with user count, $99 per extra user | Company (unlimited users) | Company (unlimited users) |
| Risk reversal | 10% off annual | 30-day free trial, 100-day money-back | "Go live in 7 days" | Free plan, 30-day trial | 14-day free trial | 14-day free trial | none on page | none on page |
| Main CTA | Schedule a demo (30 min) | Try for Free + Book a Demo | Book a demo + Request pricing | Sign up for free + Book a demo | Try it free for 14 days + Request a Demo | Book a Demo + Start Your Free Trial | Get a Demo | Get a demo |
| Daily-report page | Yes, `/project-management/daily-logs/` | Yes, H1 "Daily Logs" | No page; "One-click daily reports" is one bullet | A "Top 9" listicle plus a free template | Yes, best in this set | No | n/a (billing) | n/a (materials) |
| llms.txt | Yes | Yes (Yoast default) | Redirect | No | No | Yes | Yes | Yes |

CoConstruct and JobProgress are left out of the table: both are legacy brands kept alive as redirect or migration pages (2.5 and 2.7). All cells Strong.

---

## 2. Company by company

### 2.1 Buildertrend (buildertrend.com)

**Home.** Strong.
- Title "Buildertrend: Construction Management Software & App". The `<title>` tag appears twice in the head.
- H1 "#1 construction management software for contractors". H2 "Grow faster. Work smarter. Build bigger." Body: "Trusted by 20,000+ builders running complex, high-value projects".
- A picker straight after the hero: "What type of builder are you?" (Home builder, Remodeler, Commercial builder, Trade contractor). It routes each visitor to their own story in one click.
- Four job-shaped blocks, each a plain promise: "Win more of the right jobs", "Run every job without the chaos", "Know your numbers before problems become expensive", "Clients stay informed. You stay focused." These are the best-structured feature headings in the set: each is an outcome, not a module name.
- Proof is built as industry pain against customer result, with sources named under the block: "Nearly 1 in 4 builders ends the year without a profit. Buildertrend customers hit their margin targets [dash] 96% stay within 10% of what they planned." (dash in the original) Footnote: industry figures from the Association of Professional Builders report, customer figures "pulled from a 2026 customer report surveying our top users". The second half is a survey of their best customers, which is soft.
- Onboarding is laid out as a timeline: "Setup: Weeks 1–2", "Onboarding: Weeks 3–12", "Ongoing support", with concrete steps ("Configure account using real data (contacts, vendors, initial job)").
- Demo form: "Set aside 30 minutes to chat with a friendly Buildertrend rep". Eight starred fields plus state: name (two fields), email, phone, company, country, builder type, and "average annual construction volume" in USD bands. The demo video is gated: "Unlock to watch a demo".
- Footer has eight "Buildertrend vs." comparison pages, including vs. Contractor Foreman and vs. CoConstruct.

**Daily-log page** (`/project-management/daily-logs/`). Strong.
- Title "Daily Construction Reporting Software - Buildertrend". Meta: "When your crew, clients and subs have all the information they need, your phone can remain silent." FAQPage schema.
- H1 "Ensure daily progress is recorded with construction logs". H2 "A single source of truth for your team, clients and subs".
- Field list as H3s: "Site attendance", "Photos/videos", "Delays", "Completed work", "Job details", "Site conditions", "Safety report", "Materials and equipment used".
- The useful argument is the client one: "They don't have to call you each night asking about updates." and "Without evidence of what's been completed, it's easy to fall back to he said she said." Named stories: a remodeler posting "two Daily Log entries every day"; a landscaper who photographed equipment parked on his flower bed and avoided a bill.
- Weak line: "Imagine if you went to the airport and there wasn't a list of flights in and out." A metaphor where a plain sentence would do.

**Pricing** (`/pricing/`). Strong for the raw HTML, Medium for what users see.
- H1 "Grow your profits from $$ to $$$$". No price anywhere. "Unlimited users / Unlimited projects / Unlimited potential", "Special offer: 10% off*" for annual upfront.
- Five H2s in the served HTML contain unfilled template tokens, for example "Pricing designed to help {state} {builder_type} stop losing high-value leads". They are probably filled by script after the visitor picks a state and type. A crawler that does not run script reads "{state} {builder_type}".
- The page tells small firms to leave: "Buildertrend was built for builders who: Oversee 5+ projects a year ... Want to go from 6-8 figures in annual revenue". There is a "Builder Fit Quiz".
- Inconsistent history: home says "two decades of construction expertise", pricing says "over a decade", the same page's FAQ says "Since 2006" and "More than 1 million users across more than 100 countries" (home says 20,000+ builders).

**Content.** Strong. Sitemap 1,729 URLs: 780 blog, 321 podcast, 173 help articles, 65 case studies, 36 ebooks. llms.txt present.

### 2.2 Contractor Foreman (contractorforeman.com)

**Home.** Strong.
- Title "Construction Management Software | Contractor Foreman". H1 "Easy, Affordable All-In-One Construction Management Software".
- The price is in the hero: "Starts at $49/month", "100 Day Money Back Guarantee", "Easy to Use", a 4.5 rating and one quote: "What sets Contractor Foreman apart from its competitors is its ease of use."
- "Created for contractors, by contractors" then five audience cards.
- Then a six-column wall of modules: about 45 named items (Client Portal, Daily Logs, Inspections, Permits ... Zapier). The daily log is one word in the list.
- The support block is the most concrete in the set: "13-second average wait time", "We're available 7 AM – 7 PM ET, Monday–Friday", "95% 5-star rated chats", "Dedicated Customer Success Manager".
- Two equal CTAs everywhere: "Try for Free" and "Book a Demo" (six Book a Demo links on the page).

**Daily-log page.** Strong.
- Title "Daily Logs - Contractor Foreman". Meta: "No more guessing what happened yesterday." H1 is just "Daily Logs", and the same words repeat as an H2.
- Good body line: "Daily Logs answer the questions that always come later. Who was on site? What work happened? What materials showed up? What were the conditions?"
- Feature hooks worth noting: weather recorded automatically, and "Materials marked as delivered in the Daily Log automatically update related purchase orders."
- Feature card tagline elsewhere on the site: "Lose the yellow notepad for good." It names the real alternative in six words. Klarable's version is the WhatsApp group.

**Pricing** (`/pricing/` redirects to `/plans/`). Strong.
- Basic $49 (1 user), Standard $105 (3), Plus $166 (8), Pro $221 (15), Unlimited $332, per month billed annually. Monthly: $139 to $399, Basic not available monthly. "FREE for 30 days then pay $588 annually at renewal."
- The trial copy argues against rivals in plain words: "Although our competitors may charge you on day 1, or limit you to a 15 day trial, not us."
- Hygiene: the pricing page is **`noindex`** and has **no H1**. Grammar slip "1 Users".

**Content.** Strong. Sitemap 2,368 URLs: 1,228 glossary pages, 513 press releases, 93 feature pages, 15 comparison pages (vs. Buildertrend, Procore, Raken, Fieldwire, Knowify and others). The glossary page for its own feature, "What Is Daily Logs? Construction Term", has empty Description, FAQ and Fun Fact sections in the served HTML, and its meta description is leaked JavaScript: "Daily Logs: Description FAQs document.addEventListener('DOMContentLoaded'...". Other glossary pages checked (jobsite, site plan, inspection report) have real descriptions. llms.txt is the Yoast default ("Generated by Yoast SEO v28.9").

### 2.3 Access Fonn (was fonn.com)

**Home.** Strong. fonn.com now redirects to `theaccessgroup.com/en-gb/construction/products/fonn/` (with `utm_source=website_migration` in the redirect). Fonn was folded into The Access Group, a UK software group.
- Title "Access Fonn | Construction Site Management Software App". Meta: "Live in 7 days. Unlimited users. Built for UK&I contractors." Three facts in one meta description; the best meta in this set.
- H1 "Access Fonn – Project management in your pocket". Subhead: "built for those who actually build."
- **It names WhatsApp as the enemy, in the hero:** "No more WhatsApp threads. No more chasing paperwork. No more retention held up by snagging disputes." This corrects K1, where no fetched competitor mentioned WhatsApp. Fonn sells in the UK, where site teams run on WhatsApp too. The pattern "No more X. No more Y. No more Z." works because each item is a real, local pain.
- Three pillars, verb plus promise: "Coordinate - Field and office automatically in sync", "Control - Prove who saw what, and when", "Deliver - Projects finish, without the firefighting". "Prove who saw what, and when" is the evidence argument in seven words.
- Each feature block splits into "Capabilities" and "Controls" (what it does, then what it proves). Controls lines: "Timestamped, geo-tagged audit trail", "Sign-off chain is complete before retention is released."
- Local rules named: "Part L photo capture", "Building Safety Act 'Golden Thread'", "HSE inspections". For Klarable the equivalent would be the real paperwork of Egyptian and Gulf sites, named exactly.
- Go-live as three steps: "Day 1–2 Account setup", "Day 3–4 Team onboarding (no formal training needed - the interface is intuitive)", "Day 5–7 Live on first project."
- Daily reports: one bullet, "One-click daily reports auto-populate from all activity captured on site that day."
- Close: "Stop building from yesterday's drawings. Your first site could be live before the end of next week." A closing CTA with a date in it.

**Pricing FAQ.** Strong. "Access Fonn is priced as a flat annual fee - not per user, per subcontractor, or per project. Every subcontractor and trade worker on every project is included at no extra cost." And on training: "its interface follows the same patterns as WhatsApp and other consumer apps. Most site managers are competent users within 2 hours." No number is shown; "Request pricing" is a CTA.

**Trust and schema.** Strong (content), Inference (risk). "Top 1% global security ranking ... by BitSight. ISO 27001 certified." and "backed by £9.2B of PE investment". The page carries Product schema named "The Access Group" with an AggregateRating of 4.6 from 4,711. That rating describes the parent group, not this product. Google's review-snippet rules say "Provide review information about a specific item, not about a category or a list of items."

**Lesson.** Fonn was a simple, field-first app. It now lives under a parent's domain with "Access" in front of its name. Same arc as PlanGrid in K1. (Inference.)

### 2.4 SafetyCulture, now Mitti (safetyculture.com redirects to mitti.com)

**Home.** Strong.
- Title "Mitti (by SafetyCulture) | Workplace Operations System". This is the brand's second rename: a company-news URL in its sitemap reads "iauditor-is-becoming-safetyculture". The rename date could not be checked (no search budget).
- H1 "The operations system for every site, shift and standard". Generic: it could describe any field tool.
- Scale proof as a live-feeling counter row: "2M+ active users", "3.4M+ new photos uploaded daily", "380K+ inspections completed daily", "Trusted by 80,000 organizations".
- Case stats per industry tab. One reads "3x increase in response time", which, taken literally, means slower. A customer quote still says "That's where SafetyCulture comes in."
- CTAs: "Sign up for free" and "Book a demo".

**Construction page** (`mitti.com/construction`). Strong. Title "Construction Management Software | Mitti (by SafetyCulture)". **No H1 and no schema.**

**The daily-report play.** Strong. This is the most important finding in this file for search and AI recommendations.
- `/apps/construction-daily-report-software` is titled "Top 9 Construction Daily Report Software of 2026 | Mitti". Byline "By Rob Paredes", dated 27 Nov 2026, Article, FAQPage and BreadcrumbList schema. It lists **itself first**, then Dashpivot, Raken, Site Diary, LB Geniebelt, Fieldwire, Sablono, eSUB and Buildertrend, each with "Free Version" and "Pricing" lines and a comparison table.
- Its advice is good and quotable: "Start with the people filling in the report, because a tool that gets skipped is worse than paper."
- It defines the term pair Klarable needs: H3 "Daily report or site diary?" and FAQ "Is a construction daily report the same as a site diary?"
- `/checklists/operations/construction-daily-report` is titled "Free Construction Daily Report Templates | PDF". H1 "Construction Daily Report Template", sections for what to include, how to fill it, best practices, FAQ.
- Scale: sitemap 7,537 URLs, including 2,006 "topics", 779 checklists, 629 "apps" listicles and 440 training courses, plus French, Spanish, German, Portuguese and Dutch copies.
- Why it matters: AI assistants answering "best daily report app" draw on pages like this. A vendor-written "Top 9" list where the vendor is number one is a known pattern. Google's own AI-features guidance warns that "Creating pages mainly to manipulate AI responses" can fall under scaled content abuse, and lists "seeking inauthentic mentions" among hacks to avoid.

**Pricing.** Strong. Free $0; Premium $24 per seat per month annually, $29 monthly; Enterprise on request. Meta: "Try any Mitti plan free for 30 days". Same meta has "more than 50+ million inspections". Offer and SoftwareApplication schema with prices: the only pricing page in this set that marks prices up.

### 2.5 CoConstruct (coconstruct.com)

Strong. The site is a migration page. Title still "Construction Management Software | CoConstruct". Meta: "CoConstruct and Buildertrend are now a unified brand committed to providing a seamless experience." H1 "The next chapter starts with Buildertrend". Body: "CoConstruct's transition toBuildertrend is entering its final phase" (missing space in the source). It keeps the old brand's mission ("simplify the business for busy builders") beside Buildertrend's ("change the way the world builds") and admits the trade: Buildertrend means "a lot of features for every aspect of the business". No schema, no og:image.
Lesson: the simple tool for busy builders was bought and folded into the bigger one. Third time in two files (PlanGrid, Fonn, CoConstruct). (Inference.)

### 2.6 Knowify (knowify.com)

**Home.** Strong.
- Title "Construction management software for trade contractors". Meta ends "starting at $99/month". H1 "Project + service management software for the trades". An H2 ("The #1 QuickBooks integration in construction") sits before the H1 in the markup.
- Hero quote with a number and a "before": "it easily saves me 20-40 hours a week vs what I was doing on paper before."
- **AI as a connector, not a slogan:** "Knowify now connects to Claude, ChatGPT, and other AI tools, so you can ask about your job margins, billing, labor, collections, and more and get real answers based on your actual projects in Knowify." It has a 50-page `/prompts/` library ("job-health-summary-weekly-slack-post", "over-budget-jobs-email-alert-to-pm-team"). This is the clearest AI story in K1 and K2: it says what you can ask and where the answer comes from.
- Plain triad: "Get organized." "Work faster." "Earn more."
- "a fully U.S.-based support team". Footer typo "Trade contactors".

**Daily-log page** (`/construction-daily-log-software/`). Strong. The best daily-report page across K1 and K2.
- Title "Construction daily log and daily report software for crews". Meta: "Construction daily log software your crew fills out on their phones. Log labor, deliveries, safety issues, and photos, then share the report with your GC." It names both search terms ("daily log", "daily report"), the device, the contents and the receiver.
- H1 "Construction daily log software". H2 "Fill out the daily report from the job site". Closing H3 "Daily reports done before your crew leaves the site". That is Klarable's promise from the other side of the day.
- One-sentence spec: "Every daily log covers the weather, who was on site and for how long, progress by phase, deliveries, safety incidents, and photos. Share it with your GC as a PDF."
- Honest positioning in the FAQ: "Most daily log software is built for general contractors to talk to their subs. Knowify's daily logs are built for project managers."
- It says what the software fills in for you: "the weather at the job site, employee check-ins, and progress updates ... That way, nobody has to write the whole report once the day is over."
- It states the plan and price on the feature page: "Daily logs come with the Advanced and Enterprise plans, starting at $329/month billed yearly." The home page's "$99" does not include daily logs.
- No FAQ schema despite a seven-question FAQ.

**Pricing.** Strong. Core $99 per month (1 user), Advanced $329 (10 users), each extra user $29, Enterprise "Talk to us"; monthly $149 and $399. "A user is anyone who logs into Knowify." No meta description on the pricing page.

### 2.7 JobProgress, now Leap (jobprogress.com and leaptodigital.com)

**jobprogress.com.** Strong. A zombie site: live, `index, follow`, "© 2024 JOBPROGRESS, LLC". H1 "The "Must Have" Business Productivity Platform for ALL Home Improvement Contractors". Old copy with the new name pasted in ("Simplify everything by using Leap"), "Earn More $$$", "Leap is amazing!", a typo "from this day foward", a "Latest Tweets" block, and a footer H2 "JobProgress is now Leap CRM". No schema, no og:image. The meta description is a keyword list of 19 trades.
Lesson: an old domain that is not redirected keeps ranking for the old brand and shows the worst version of the company. (Inference.)

**leaptodigital.com home.** Strong.
- Title "Leap | Roofing & Remodeling Contractor Software". H1 "Built by contractors who've been on the roof." H2 "Roofing and Remodeling Contractor Software" (the keyword sits in the H2, the promise in the H1: the split K1 recommended).
- Three-step job story: "Win the job." "Run the job." "Get paid." with one line each.
- Proof that names the customer and the context: "3×+ revenue growth at ZINTEX Remodeling Group, which now operates across 46 markets in 13 states"; "30–45 min saved per home visit at Euro-Tech by cutting financing time to under two minutes."
- "How Leap is Different" is a real argument: "Sales-only apps price the deal, then hand off before production. Operations-only tools run the crew but miss the sale."
- The hero video has a full text description in the page ("An animated walkthrough of the Leap platform, showing a job moving through Leap CRM's workflow stages ..."). Good for accessibility and for crawlers.

**Pricing.** Strong. Essential $79 per month "Single-User Only", Team $298 (first user, then "$99 per/mo per add. user"), Premium $750 (6 users), Enterprise "Contact Sales". "All Leap plans are available in one-year contracts paid monthly." 14-day free trial on Essential.

### 2.8 Siteline (siteline.com)

**Home.** Strong.
- Title "Siteline | Pay App & Construction Billing Software for Subcontractors". H1 "Construction Billing Software for Subcontractors".
- Hero stats: "3 weeks paid faster", "7 days saved per month", "6x faster billing workflow", "50% cut in pay app revisions", then "Subcontractors have billed over $14B across 250k+ projects with Siteline".
- **The sharpest positioning line in this set:** "No wonder only 5% of subcontractors are always paid on time. Siteline is for the other 95%."
- **An "Old Way / Siteline Way" table:** "30+ minutes per pay app" against "<5 minutes per pay app", "Invoices aging 90+ days" against "Paid 3 weeks faster". A before-and-after a buyer reads in five seconds.
- Customer quotes with the pain in them: "My quality of life is much better. ... No more fire drills." (Contracts Administrator, Architectural Glass & Aluminum, an aluminum and glass trade, which is one of Klarable's target segments.) "Before Siteline, 15% of our pay apps were kicked back for math errors".
- One CTA only: "Get a Demo".

**Pricing.** Strong. H1 "Our Pricing" and a second H1 "Get a custom quote." A six-step quiz (company type, commercial or not, projects billed per month, revenue band, ERP, contact). "Unlimited users and offices – no per-seat or location fees". The FAQ shows a real moat: "more than 7,500 pay app and lien waiver forms from over 5,000 GCs in our system".

**Programmatic pages.** Strong (count and sample), Inference (risk). Sitemap 5,720 URLs, of which 4,841 are a "general contractor" directory by city. The sampled page, "General Contractor Demopolis", says: "Oops! It looks like there are no contractors in Demopolis at the moment." Google's spam policy lists, under doorway abuse, "Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page". Klarable should not copy city pages.

### 2.9 Kojo (usekojo.com)

**Home.** Strong.
- Title "Kojo Construction Material Management Software". H1 "Take control of your materials". Short, a verb, an object the buyer owns.
- The field metaphor: "The Field can order from their phone, just like online shopping." A familiar habit, used to explain new software in one clause.
- Stats per product: "75% Less Manual Data Entry", "+ 4 hours saved ... Give every foreman time back, every week", "Save 3.5% On materials", "Save 3% By catching invoice errors", H2 "How Contractors Save 4% Per Project", and a quote "knocking off 3-5%". Four different saving figures on one page.
- Wall of named quotes with title and company. One is attributed "Anderson Howard, CFO, Anderson Howard" (the person's name repeated as the company).
- SoftwareApplication and Organization schema with BusinessAudience. llms.txt is well written and says "Pricing is quote-based".

**Pricing.** Strong. H1 "Pricing", no prices, "Unlimited users and data", "Get a Custom Quote".

---

## 3. What they do badly (the openings for Klarable)

### 3.1 Three of nine brands are now someone else's. Strong.
CoConstruct became Buildertrend, Fonn became "Access Fonn" on a parent domain, JobProgress became Leap and left a stale site behind, and SafetyCulture became Mitti. Add PlanGrid from K1. The simple, field-first tool keeps getting bought and buried in a suite. The space it leaves, one clear field product, is where Klarable Field starts. Klarable should keep one name per thing and one domain, and plan redirects before any rename.

### 3.2 The daily report is still one bullet. Strong.
Contractor Foreman lists it among about 45 modules; Buildertrend inside "Schedules, change orders, daily logs and punch lists"; Fonn as "One-click daily reports"; Leap and JobProgress not at all. Only Knowify gives it a real page, and gates it behind its $329 plan. Nobody leads a home page with the finished report.

### 3.3 Category-word H1s and "#1" claims. Strong.
"#1 construction management software for contractors" (Buildertrend), "Easy, Affordable All-In-One Construction Management Software" (Contractor Foreman), "the #1 billing software built for subcontractors" (Siteline meta), "The #1 QuickBooks integration in construction" (Knowify). "#1" is already on Klarable's taken-lines list (`brand/discovery/insights.md`). The H1s that work in this set are promises: Kojo "Take control of your materials", Leap "Built by contractors who've been on the roof."

### 3.4 Proof that does not add up. Strong.
- Buildertrend: 20,000+ builders vs. "More than 1 million users"; "two decades" vs. "over a decade". Customer stats from a survey of "our top users".
- Kojo: 3%, 3.5%, 4% and 3-5% savings on one page.
- Mitti: "3x increase in response time"; a quote that still says SafetyCulture.
- Fonn: a parent group's 4.6 rating marked up as the product's.
Klarable has no proof yet and must invent none. The lesson is that a small number of exact, consistent facts beats a wall of soft ones. Every fact on the Klarable page should be checkable and should say the same thing everywhere (page, meta, schema, llms.txt).

### 3.5 Hygiene slips at every size. Strong.
- Buildertrend: duplicate `<title>`, unfilled "{state} {builder_type}" tokens in pricing H2s (raw HTML).
- Contractor Foreman: pricing page `noindex` and no H1; empty "Daily Logs" glossary page with JavaScript in its meta description.
- Mitti: construction page with no H1.
- Siteline: two H1s on pricing; thousands of empty city pages.
- Knowify: no meta description on pricing, no FAQ schema on an FAQ, H2 before H1.
- jobprogress.com: a dead brand still indexable.
A small site that gets the basics exactly right (one H1, matching title and Open Graph, real FAQ schema, no empty pages) is already ahead on quality signals. Ranking effect untested here.

### 3.6 Forms that ask too much. Strong (content), Inference (effect).
Buildertrend asks eight required fields plus state, including revenue band, before a demo, and gates the demo video. Siteline's quote is a six-step quiz. NN/g's B2B study found users "very reluctant" to register and that "You must establish a certain level of credibility before people are willing to give out their contact information" (79 participants, 179 B2B sites; old, 2006, but the finding is often repeated). Klarable's ask should be as short as an email: name, company, phone or email, and an optional "how many active sites". The sample report and any video stay ungated.

### 3.7 AI as decoration. Strong.
Buildertrend: "embedded AI-powered workflows", "AI-powered Bill capture". Contractor Foreman: "AI Estimates and AI Takeoffs" in the meta. Mitti: "Up to 300 AI credits / seat / month". Only Knowify says what the AI does and with what data. "AI-powered" is a banned line for Klarable; if Klarable ever adds voice entry or a summary, say the action ("say the day's work; check it; sign") as Knowify does.

### 3.8 Nothing local beyond the UK. Strong (absence on fetched pages).
Fonn is the only one with local rules and local words (Part L, Golden Thread, snagging, retention, WhatsApp). Every US tool assumes US forms (AIA pay apps, lien waivers, QuickBooks). No page mentions Egypt, the Gulf, Arabic, or Middle East work weeks. Fonn shows the payoff of naming the local reality; Klarable can do it in English for Egyptian and Gulf sites.

---

## 4. Content and search: what their sitemaps show

| Site | Sitemap URLs | Biggest sections | Use for Klarable |
|---|---|---|---|
| mitti.com | 7,537 | 2,006 topics, 779 checklists, 629 "apps" listicles, 440 courses, 5 languages | The daily-report template page and the "daily report or site diary" definition. Avoid the self-ranked listicle. |
| siteline.com | 5,720 | 4,841 GC city directory pages, 185 glossary, 52 lien-waiver and 51 prompt-payment state pages | State-by-state law pages are real value. City directory pages are doorway risk. |
| contractorforeman.com | 2,368 | 1,228 glossary, 513 press releases, 15 comparison pages | Comparison pages, written honestly, help buyers who are choosing. |
| buildertrend.com | 1,729 | 780 blog, 321 podcast, 173 help articles, 65 case studies | Public help articles double as SEO and proof the product exists. |
| leaptodigital.com | 621 | 160 blog, 63 webinars, 56 partner pages | |
| knowify.com | at least 500 | 339 resources, 50 AI prompts | The prompt library: concrete, useful, and shows the product. |
| usekojo.com | 229 | 64 blog, 32 customer stories, 27 integrations | Small and focused; quality over count. |

What this means (Inference, grounded in Google's guidance):
- Google's AI-features page says "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search" and that it is "completely fine" to keep an llms.txt but Google Search ignores it. Five of eight live sites here have one. It costs little and some non-Google assistants may read it; it is not a ranking lever.
- The same page names the factor that matters most: "Create valuable, non-commodity content" and "Provide a unique point of view". A 2-founder company with site experience in Egypt can write the one thing these 7,500-page sites cannot: how a daily site report actually works on an Egyptian or Gulf site, with real field names, work weeks and the WhatsApp handoff.
- Pages to build, in order, each with one clear intent: (1) `/field` product page; (2) "What goes in a daily site report" guide with a free invented-data template (PDF), FAQ schema, and the "daily report vs. site diary vs. daily log" definition; (3) an honest "Klarable vs. a WhatsApp group and Excel" page, because that is the real alternative. Comparison pages against named software can wait until there are real differences to state.

---

## 5. What they do well (borrow the pattern, write it in Klarable's words)

1. **Name the real alternative.** Fonn: "No more WhatsApp threads. No more chasing paperwork." Contractor Foreman: "Lose the yellow notepad for good." Klarable's alternative is the WhatsApp group, the voice note and the Excel sheet (`brand/platform.md`). Strong.
2. **Old way / new way table.** Siteline's two-column list is the fastest way to explain the change. For Klarable: "Photos lost in a group chat" against "Photos in the report, dated and placed"; "Report typed at night from memory" against "Filled on site before leaving". No invented numbers. Strong (pattern).
3. **The receiver in the meta description.** Knowify: "...then share the report with your GC." Klarable: "...the owner gets a clean PDF every evening." Strong.
4. **Say what is filled in for you.** Knowify (weather, check-ins, progress) and Contractor Foreman (automatic weather, deliveries update purchase orders). If Klarable fills anything automatically, list it exactly. Strong.
5. **Go-live as a dated plan.** Fonn ("Day 1–2 / Day 3–4 / Day 5–7"), Buildertrend ("Weeks 1–2 / Weeks 3–12"). Klarable can show what happens after the 30-minute demo: the call, the first site set up, the first evening PDF. Only promise times Omar and Mohammed can keep. Strong.
6. **Pricing that does not punish adding people.** Fonn, Buildertrend, Siteline and Kojo all sell "unlimited users" as a feature, and Fonn says "not per user, per subcontractor, or per project". Per-user rivals (Mitti, Knowify, Leap, Contractor Foreman) charge for each engineer. A daily-report product needs every site engineer on it, so per-company or per-site pricing fits. No price on the page until the founders set one; "Pricing is per company, not per user" can be said once it is decided. Strong.
7. **Concrete support facts.** Contractor Foreman: "13-second average wait time", named hours and time zone. Klarable cannot claim response stats yet, but can state real hours, real channels (email now, WhatsApp later) and who answers (the founders). Strong.
8. **Two CTAs, one low-commitment.** Every SMB tool pairs a demo with a free trial or free plan. Klarable has no self-serve trial, so the second CTA is the sample report. Strong (pattern).
9. **Audience picker.** Buildertrend's "What type of builder are you?" right after the hero. Klarable could use "Contractor / Trading company / Equipment rental" later, only if each path shows something different. Medium.
10. **Origin claim.** "Created for contractors, by contractors" (Contractor Foreman), "Built by contractors who've been on the roof" (Leap). Klarable's true version, "built inside two working companies", is stronger because it is specific. Keep it factual; it must not imply Alunaut or Argonaut code, names or data are in the product until the transfer is signed (`CLAUDE.md`). Strong (their claim), Inference (fit).
11. **Video with a text description.** Leap describes its hero animation in page text. Any Klarable motion or video should have the same, for accessibility and for crawlers. Strong.
12. **One-clause metaphor from daily life.** Kojo: "just like online shopping"; Fonn: "follows the same patterns as WhatsApp". For Klarable: the site engineer fills the report "like sending a WhatsApp message", only if the product really feels like that. Strong (pattern).

---

## 6. Concrete moves for the Klarable page

1. Keep the outcome H1. Put the category words in the title, meta and one H2, as Leap does. Write a meta description with Fonn's density and Knowify's receiver: who fills it, on what, what it contains, who gets it, when.
2. Lead the scroll with the real alternative, named plainly (the WhatsApp group, the voice notes, the Excel sheet), then the day: site engineer fills on phone, owner gets the evening PDF.
3. Add one old-way / Klarable-way block with no numbers in it.
4. Show the finished PDF as the hero object, and offer an invented-data sample as the second CTA. Nobody in K1 or K2 leads with the report itself.
5. List the report's fields exactly once (manpower, equipment, work done, photos, issues, tomorrow's plan, signature), the way Buildertrend and Knowify do.
6. Show "what happens after you book" as a three-step dated plan you can keep.
7. Keep the demo ask short: three or four fields. No gated video, no revenue bands.
8. Make every fact consistent across page, title, Open Graph, Organization and SoftwareApplication schema, and llms.txt. One H1. No empty sections. No template tokens. FAQ schema only on a visible FAQ.
9. Build content in this order: `/field`, a daily-report guide with free template and FAQ schema, a "vs. WhatsApp and Excel" page. Skip city pages, glossary farms and self-ranked "Top 9" lists.
10. Never use: "#1", "all-in-one", "seamless", "single source of truth", "AI-powered", "operations system". All appear above and they read the same across every brand.

---

## Sources (all fetched 4 December 2026)

Buildertrend
- https://buildertrend.com/
- https://buildertrend.com/project-management/daily-logs/
- https://buildertrend.com/pricing/
- https://buildertrend.com/demo/
- https://buildertrend.com/buildertrend-vs-contractor-foreman/ (title and headings)
- https://buildertrend.com/llms.txt
- https://buildertrend.com/sitemap_index.xml

Contractor Foreman
- https://contractorforeman.com/
- https://contractorforeman.com/features/project-management/daily-logs/
- https://contractorforeman.com/plans/ (target of /pricing/)
- https://contractorforeman.com/construction-glossary/daily-logs/
- https://contractorforeman.com/construction-glossary/jobsite/ , /site-plan/ , /inspection-report/ (meta only)
- https://contractorforeman.com/llms.txt
- https://contractorforeman.com/sitemap_index.xml

Access Fonn
- https://www.fonn.com/ (redirects to the page below)
- https://www.theaccessgroup.com/en-gb/construction/products/fonn/
- https://www.theaccessgroup.com/en-gb/construction/products/fonn/pricing/ (404)

Mitti / SafetyCulture
- https://safetyculture.com/ (redirects to https://mitti.com/)
- https://mitti.com/construction (target of /industries/construction)
- https://mitti.com/apps/construction-daily-report-software
- https://mitti.com/checklists/operations/construction-daily-report
- https://mitti.com/pricing
- https://mitti.com/sitemap.xml

CoConstruct
- https://www.coconstruct.com/

Knowify
- https://knowify.com/
- https://knowify.com/construction-daily-log-software/
- https://knowify.com/pricing/
- https://knowify.com/sitemap_index.xml

JobProgress / Leap
- https://www.jobprogress.com/
- https://leaptodigital.com/
- https://leaptodigital.com/pricing/
- https://leaptodigital.com/llms.txt
- https://leaptodigital.com/sitemap_index.xml

Siteline
- https://www.siteline.com/
- https://www.siteline.com/pricing
- https://www.siteline.com/general-contractor/city/demopolis-alabama
- https://www.siteline.com/llms.txt
- https://www.siteline.com/sitemap.xml

Kojo
- https://www.usekojo.com/
- https://www.usekojo.com/pricing
- https://www.usekojo.com/llms.txt
- https://www.usekojo.com/sitemap.xml

Guidance and research
- Google Search Central, AI features and your website: https://developers.google.com/search/docs/appearance/ai-features (Strong, primary)
- Google Search Central, spam policies (scaled content abuse, doorway abuse): https://developers.google.com/search/docs/essentials/spam-policies (Strong, primary)
- Google Search Central, review snippet guidelines: https://developers.google.com/search/docs/appearance/structured-data/review-snippet (Strong, primary)
- Nielsen Norman Group, B2B website usability: https://www.nngroup.com/articles/b2b-usability/ (Medium: primary user research, but 2006)

Not reached: web search (budget used up), web.archive.org (blocked), review sites, any ranking data.
