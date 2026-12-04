# Website content review (2 Dec 2026)

Research, synthesis and a hill climb run for the Klarable website, then applied to `apps/website`.

## Scores

- Plan, judged against Stripe, Linear, Aave and Grok Bot: 7.3, then 7.6, then 8.0 over three rounds.
- Built pages, judged from screenshots: 6.5, then 7.5 after ten fixes; five more fixes applied after that.

## Where the site departs from the plan

- The plan led with Klarable Field only and kept /crm and /office unpublished, because the brand docs name only Field. Omar asked for a page per product and a hero that covers all three, so both stay.

## Open questions for Omar (from the plan)

- Hero headline: the default is now the Field-led 'Every site's daily report, on your phone by evening.' (a draft, since approved-copy.md says not to invent a tagline). Approve it, or pick the alternative 'Your sites, sales and drawings, in one place.'? The alternative only works once the other two products are named and published.
- Home order changed from your approved direction. Approved: hero, products, Meet the crew, One working day, Before anyone asks, closing. New: hero, One working day (ending in the owner view under the large heading 'Before anyone asks.'), Meet the crew, It started inside two working companies, Start with the site report, Questions, closing. The product is proven before the mascots appear, and the hero block and crew wall never share the screen. If you keep your order, crew goes back to third with at least a full screen of space after the hero, so the hero block has left view first.
- Product names and coming products (blocks a hard rule): by default, only Klarable Field is named, the home products section shows Field alone, and /crm and /office stay unpublished. Approve 'Klarable CRM' and 'Klarable Office' (with approved-copy.md, glossary.md and BRAND.md changed in the same PR), or ask to mention coming products, and the three-card section, the footer links and both pages go live together.
- Visits: are visits offered? VISIT_LINK in copy.ts reads 'Ask for a visit' only if they are, otherwise 'Ask for a call', with the matching closing-body wording.
- Mohammed: does he agree to his name on the button, his photo, his own number, and the line 'answers when you message'? Until he does, every sentence about him says only 'He sets up each new company.' And what is the company WhatsApp number?
- Block poses: the day story maps each pose to one moment. The block wakes at 7:10 am, the Counter takes 10:20 am, the Chaser 1:30 pm, the Closer's Sent 5:42 pm, and the Planner sits beside Dubai's weekend row at 5:50 pm, then it is drowsy at 9:00 pm. The crew band repeats exactly these poses. The awake, counting, waiting, focused and drowsy poses need drawing beside the shipped Sent celebration. Do you want to review the drawings first?
- One block per page: home (hero block that rides into the day story and rests in the closing, plus the crew wall, never in view together), /field (tap-through only), /about, /contact, and /crm and /office if published. Closings elsewhere have no block. OK?
- /field section title: the judges suggested 'Tap through a real report.' The plan uses 'Tap through a full report.' because the report is sample data and 'real' could read as a customer's report. Keep it?
- Origin facts: the default describes the companies only as 'two working companies in Egypt'. Can a trade description be added safely? Is 'every working day' true for both? Which teams use which app?
- Copy.ts drafts to list in the PR: the hero headline, 'Talk to us on WhatsApp', VISIT_LINK, the meta title ('Klarable: operations software for construction, contracting and trading companies'), 'Start with the site report.', 'Tap through a full report.', 'On the record.' (still 'maybe'), 'It started inside two working companies.', and the /crm and /office copy.
- Proof asset: can you record a short video or take a real photo of the app on a site phone (sample data on screen, nothing identifying) for the slot under the day story? Without it, the slot is not rendered.
- Contact facts: phone, email domain (klarable.com not settled), office address, registered company name, and a reply time you will keep.
- Field feature checks: offline saving, a late flag against a due time per site, opening earlier days by date, weekend work marked, subcontractors, per-activity progress, photo metadata, export to PDF or Excel, no tracking of people, Arabic, which phones (app or browser), a foreman filling it in, and whether sites in Saudi Arabia and the UAE (shown in local time) can be set up today.
- Data claims, each removed unless confirmed: customer ownership ('You do.'), access limited to people the customer adds, tenant isolation, staff access, hosting provider and region, and what happens when a customer stops.
- Pricing unit (company, site or user), a setup time you will keep, and any terms for the first companies.
- Do the crew poses appear in the apps? If yes, the Meet the crew lead adds 'In the app, they show you when something is done or waiting.'
- Checks for /crm and /office if published: the RFQ to cost sheet to quote steps, the consultant status wording, days waiting, takeoffs and work orders.
- Photos of Omar and Mohammed (real, no stock or AI). Until they exist, the cards show without photos.
- Changelog: three real, dated entries before /changelog, its footer link and the longer /about principle go live.
- Dev items with this content: unify sample.ts (Tower B reported everywhere; the level 8 slab pour ties to SD-109); derive every count from REPORT with partial counts mid-day; owner view in each site's local time with tags; five step buttons; draw the block in code from crew.py and add eye-follow and the new poses to the motion files; record the taste.md 2 Dec override in crew/README.md and mascot-role.md; one PUBLISH_COMING_PRODUCTS flag and one VISIT_LINK string in copy.ts; fail the production build on any '[Omar' string; fix the reveal observer that blanks product pages after client navigation; fix the doubled 'Klarable' in the meta title; no scroll pinning below 768px.

## Content strategy (the plan's)

The story: Klarable grew out of apps built inside working contracting companies, not in a tech office. Klarable Field does one plain job today: every site's daily report reaches the owner by evening. The owner has the answer before he picks up the phone. Every page tells it in the same order. First what it is, with the product in view. Then see it working, then who is behind it, then the hard questions answered plainly, then a person to talk to on WhatsApp.

Lead with what ships, as Stripe does. The default hero headline is about Klarable Field only: 'Every site's daily report, on your phone by evening.' The three-job line, 'Your sites, sales and drawings, in one place.', is kept as an alternative for Omar and is not the default. Under the brand docs, only Klarable Field is named. The sales and technical-office tools are not named or promised on the default site. /crm and /office are written and ready, but they stay unpublished until Omar approves their names or asks to mention coming products. When he does, the home products section, the footer links and both pages go live together from one flag in copy.ts.

How it earns credibility honestly. Klarable has no logos, numbers or quotes, so the product does the work. The hero shows a small Field phone with the Tower B report, readable in the first screen as on Stripe and Linear. The second section is the proof: one scroll story, 'One working day.' It follows Eng. Hany's report on Tower B, New Cairo, in five timed steps from the first entry to the owner's phone at 5:50 pm. There the phone widens into the owner view under the approved line 'Before anyone asks.', set as a full-size heading because it is the owner's strongest line. He taps the sites himself. The sample data gets the trade right: an Egyptian working Sunday, 46 people by trade that add up, a concrete pump for the level 8 slab 40 minutes late, 2,400 blocks for level 7, sites abroad shown in their own local time, and Dubai resting on its weekend. An engineer-owner spots an outsider in one line, so trade fluency stands in for Aave's numbers. After that come the people: two named founders and a WhatsApp button. A labelled slot under the day story waits for Omar's one real asset, a short video or photo of the app on a site phone. It shows only once it exists and never as a stand-in.

Readability is credibility for this reader. Body text is 18px or larger. Sentences run about 15 words or fewer, with one fact per sentence. Data answers are plain sentences with no badges. Every access, ownership and security sentence is under the confirm-or-remove rule, each with its own placeholder.

The character, used the Grok Bot way: one block, one screen, one action. The block is big and alive, as Omar decided on 2 Dec in taste.md. That note overrides the crew README's 'none above the fold' and 'shipped motion only' lines for the website. Each page has one block. Home is the exception: the hero block rides down into the day story, the crew wall comes later, and the same block rests in the closing. These are never on screen together. Each crew pose is tied to one moment of the day, and the crew band shows exactly those poses: Counter at 10:20 am (the delivery), Chaser at 1:30 pm (the delay), Closer at 5:42 pm (Sent), Planner at 5:50 pm (beside Dubai's weekend row). At 7:10 am the hero block simply wakes up. State changes are crossfades. There are no staggered entrances, no hover wiggle and no scroll-triggered micro-animations. Reduced motion shows one still pose per state with eye-follow off. Professional first: the block always sits next to the real product.

Order and why (home, 7 sections). Hero. Then 'One working day.', ending in 'Before anyone asks.', so the owner sees the product working before he meets any mascot (Aave's rule: substance above the character). Then 'Meet the crew.', which names the poses he has just seen. Then 'It started inside two working companies.' (who is behind it). Then 'Start with the site report.' (Klarable Field). Then Questions, then the closing. This changes Omar's approved order, which is flagged in openQuestions with a fallback.

One action everywhere. The primary action is 'Talk to us on WhatsApp' (ink button, wa.me, company number). It is a draft in copy.ts. Once Mohammed agrees, it becomes 'Talk to Mohammed on WhatsApp' in the same one-line swap that adds 'and answers when you message' to his card. Until then, every sentence about Mohammed says only what he does: 'Customers. He sets up each new company.' The secondary action is one shared string, VISIT_LINK: 'Ask for a visit' (to /contact) once visits are confirmed, otherwise 'Ask for a call'. Every page, the nav sheet and the closing read from it.

The origin is told truthfully. The code transfer is not signed, so no line says a Klarable product runs inside the two companies. The hero says 'It grew out of apps built inside two working companies in Egypt.' By default the companies are described only as 'two working companies in Egypt', never by trade, so nothing can be matched against Omar's public portfolio.

Ship rule, for every page. Every bracket has a written fallback. Review builds may show labelled placeholders, and the production build fails on any '[Omar' string. A question, row or sentence without a confirmed answer is removed, never shown bracketed. copy.ts marks every unapproved line as a draft so the PR lists them. These include the hero headline, the CTA label, VISIT_LINK, the meta title, section headings other than the approved lines, and the product-page copy.

Dev work that ships with this content. One shared dataset in sample.ts, with every count derived from REPORT and partial counts mid-day. The block is drawn in code from crew.py's geometry. Add the awake, counting, waiting, focused and drowsy poses to the motion files for Omar to review as drawings. Record the taste.md 2 Dec override in crew/README.md and mascot-role.md. Fix the reveal observer that blanks product pages after client navigation. Fix the doubled 'Klarable' in the meta title. Remove 'English only. Light only.' from the footer. Nothing pins on scroll below 768px.

## Research: Credibility without proof

TEARDOWN: state-of-the-art product sites, and what Klarable can take from them

HOW THIS WAS RESEARCHED (read first)
- Direct fetches failed. stripe.com, linear.app, aave.com and x.ai all returned ENOTFOUND: they are outside this cloud session's allowed network hosts. I stopped fetching after the fourth failure, as the tool asked, so vercel.com, ramp.com, mercury.com and attio.com weren't fetched either. To re-run with live pages, those hosts need adding in the session's network settings.
- What follows comes from web-search excerpts of cached and regional copies of the pages (cited below), plus my own knowledge of these sites up to mid-2026. Each item is marked [S] for search-confirmed or [K] for from memory, so check it before quoting. Search returned headings and copy well, but never a full section order, so every section order below is [K].

=====================================================================
1. STRIPE (stripe.com, stripe.com/billing)
=====================================================================
Hero [S]: one headline that says the outcome, for example "Grow your business with the most comprehensive set of payments and financial tools." Regional variants say "Financial infrastructure to grow your revenue." Sub-line [K]: who uses it, then what it does. Two CTAs [K]: "Start now" (filled) and "Contact sales" (ghost). Visual [K]: a famous animated gradient wave, with real product UI (checkout and dashboard cards) floating over it. Below it sits a logo strip.
Section order [K, headings partly S]:
  1) Logo wall, so proof comes straight after the hero.
  2) "Modular solutions" / product families. Each family gets one verb-led line ([S] on /products: "Accept and optimize payments globally", "Monetize embedded payments and financial products"), shown as cards with a small live UI.
  3) Developer section with code snippets.
  4) "The backbone of global commerce" stats band [S], e.g. "US$1.9tn in payments volume processed in 2025".
  5) Customer stories by segment (startups, enterprise, platforms).
  6) Closing CTA: "Ready to get started?" with two paths.
Product page, /billing [S]: hero "Monetize faster with Stripe Billing" with a sub-line about pricing, churn and revenue "on one platform". Then one job per section: "Usage-based billing", "Launch new pricing or business models faster", "Automate revenue accounting", "Gain deeper insights, faster", "Unify your financial and business data". [K] Each section has a heading, a short paragraph, a UI vignette and sometimes a single stat. Then a customer story, links to related products ("works with Payments, Invoicing, Tax"), developer docs and the CTA.
How it proves claims [S/K]: aggregate volume and uptime stats, customer logos, named case studies with one metric each, a percentage of the Forbes AI 50.
Multi-product clarity [K]: a mega-menu grouped by job (Payments, Revenue, Banking-as-a-service) with an icon and one line per product. Each product has its own colour accent inside one system. On the home page, the product grid is a map of the company.
Footer [K]: dense, with columns for Products, Solutions, Developers, Resources and Company, plus a country and language picker.
Interactive [K]: the gradient, hover-revealed UI cards, and a globe of live transactions on some versions. Motion shows the product working, not decoration.
Sources: https://stripe.com/ ; https://stripe.com/de-nz ; https://www.stripe.com/en-gb ; https://stripe.com/products ; https://stripe.com/billing?iframe=yes

=====================================================================
2. LINEAR (linear.app, a feature page, /method)
=====================================================================
Hero [S/K]: the category in one sentence: "Linear is a purpose-built tool for planning and building products." [S, via llms.txt and partner pages; newer variants talk about "the system for modern product development"]. The sub-line names who it serves and the feeling ("Meet the system for modern software development. Streamline issues, projects, and product roadmaps.") [K]. CTAs: "Start building" and "Introducing Linear Agent / changelog" [K]. Visual: a large, real, dark product screenshot that tilts into place, and that is the whole hero.
Section order [K, some headings S]:
  1) Logo strip.
  2) "A new species of product tool" [S, on /about], the philosophy statement.
  3) One section per workflow stage, each with a real UI vignette and a few small sub-feature tiles: intake ("Make product operations self-driving" [S]), planning ("Set the product direction with projects and initiatives" [S, /features]), building, monitoring, mobile ("Move product work forward from anywhere" [S]).
  4) Quotes from known builders.
  5) Changelog teaser, which shows the product is alive.
  6) Closing CTA: "Plan the present. Build the future." style [K].
Feature page, /plan [S]: subsections Projects, Visual planning, Insights. Each has a heading, a short paragraph and a UI panel. Sentences are short and there's little marketing language.
/method [S/K]: a long-form manifesto in chapters ("Introduction", "Direction", "Building" with "Generate momentum", "Write tasks not user stories", "Build in public"). Each principle gets a short heading and a few paragraphs, with no UI and no CTA pressure. It earns trust by showing how they think. Third parties read it as "opinionated software" (Figma blog).
Proof: logos and quotes, plus craft itself (speed, detail) and the public changelog.
Multi-product clarity [K]: one product, so the "products" are workflow stages, named plainly (Plan, Build, Intake, Insights).
Footer [K]: columns for Features, Product, Company, Resources and Connect. The changelog sits in the top nav.
Interactive [K]: UI vignettes animate a single interaction (a cursor creating an issue, a status changing) when scrolled into view. There are no confetti or entrance staggers: calm, precise motion.
Sources: https://linear.app/llms.txt ; https://linear.app/about ; https://linear.app/features ; https://linear.app/intake ; https://linear.app/plan ; https://linear.app/method ; https://www.figma.com/blog/the-linear-method-opinionated-software/ ; https://awesome.ecosyste.ms/projects/github.com%2Fflanker%2Flinear-method-zh-cn

=====================================================================
3. AAVE (aave.com)
=====================================================================
Hero [S]: "The World's Savings App." / "The home of stablecoins." (title tag "Aave — Onchain Savings, Lending and Borrowing"). The app page: "Grow your Savings every second." The formula is a big plain-language category claim plus a one-line clarifier. CTAs [K]: "Open app" / "Download" (iOS and Android [S]). Visual [S/K]: white canvas, lavender accent, and the ghost mascot as "the organising metaphor". The ghost is soft, rounded and lightly animated, and it carries the brand colour.
Sections [S from the 2024 rebuild, plus K]: product (Savings/App), GHO stablecoin, "Security and Audits", help and guides, FAQs, governance, developers. [K] There's a live-number band (total deposits, markets) and a big app phone mockup with a balance ticking up every second.
Proof [S/K]: live protocol numbers, audits listed by firm, governance in the open. Where proof is structural, they show the structure.
Multi-product [S/K]: Aave App (consumer), Aave Pro/protocol, GHO and developers are each a door in the nav. The consumer story comes first, the protocol second.
Character use: the ghost is the brand's colour source and appears in key moments, not on every block.
Footer [K]: Products, Developers, Governance, Resources, socials.
Sources: https://aave.com/ ; https://aave.com/app ; https://aave.com/design ; https://governance.aave.com/t/al-development-update-august-2024/18912 ; https://governance.aave.com/t/temp-check-aave-visual-identity/17542 ; https://www.webdesignhot.com/design.md/aave/

=====================================================================
4. GROK BOT (x.ai/bot)
=====================================================================
[S] From the official "Designing Grok Bot" post (x.ai/news/designing-grok-bot, 3 Sep 2026): the main objects are Bots, each with an avatar and a title. The avatars aim to be "distinct while staying consistent enough to read as one system". Avatar visual style is by Kenny Kuh and Peng Zheng, and the motion system by Benji Taylor. The avatar signals state: its motion changes when it's working, waiting or needs help, then settles once the work is done. Fast Company describes them as "shapes with giant, orb-like eyes" and criticises "cutewashing". The launch image is "Grok Bot 1.0 surrounded by six Grok Bot avatars in different shapes and colors". There are guides (x.ai/bot/guides) and public bot pages, each with an avatar, a title, the creator and an "Add to Grok Bot" button.
Page structure [K, not verified]: avatars lead the hero, then a short product line and a single CTA, then example bots as cards, then guides.
The lesson: the character means something. Its motion is a status language (working, waiting, done) that teaches the product's model, so it isn't just a mascot. That is exactly what Klarable's block with see-through eyes can do.
Sources: https://x.ai/news/designing-grok-bot ; https://x.ai/bot/guides/designing-grok-bot-with-grok-bot ; https://x.ai/news?d=20261015 ; https://www.fastcompany.com/91620091/big-tech-is-cutewashing-its-ai-agents

=====================================================================
5. VERCEL (vercel.com)
=====================================================================
Hero [S]: "Build and deploy on the AI Cloud." The sub-line is a full sentence of what you get ("developer tools and cloud infrastructure to build, scale, and secure a faster, more personalized web"). CTAs [K]: "Start deploying" and "Get a demo". Visual [K]: the triangle with a prism or grid light, and a deploy-preview UI.
Sections [K]: logos, then a section per "why" with a customer metric each (e.g. build-time saved), then a framework grid, a templates gallery, product families (AI Gateway, Sandbox, Vercel Agent, AI SDK [S, nav]), an enterprise band and the closing CTA.
Multi-product [S/K]: the nav groups products by job (AI Cloud, Core Platform, Security), lists open-source projects separately (Next.js, Turborepo, AI SDK) and has a /platform page ("One full-stack platform for websites, apps, and agents" [S]) that explains how they fit together.
Proof [K]: one named customer metric per section, rather than a separate testimonials block.
Sources: https://vercel.com/ ; https://vercel.com/home ; https://vercel.com/platform ; https://vercel.com/blog/the-ai-cloud-a-unified-platform-for-ai-workloads

=====================================================================
6. RAMP (ramp.com): best-in-class clarity for a traditional buyer
=====================================================================
Hero [S]: "Time is money. Save both." That's two short sentences: a familiar saying, then the promise. Sub-line [S]: the product list in plain nouns ("cards, expenses, bill payments..."). CTA [K]: an email field with "Get started", plus "Explore demo".
Sections [S/K]: outcome stats ("books closing 75% faster", "20 million hours saved for 30,000+ customers"), a ratings and awards strip (4.8, 2,000+ reviews), customer stories with one metric each, a product tour by job, a savings calculator and the closing CTA.
The useful lessons: plain nouns, a self-serve interactive demo, and a calculator that lets the buyer produce the proof themselves. Klarable must not copy the stats or ratings.
Sources: https://ramp.com/en ; https://ramp.com/customers ; https://next.ramp.com

=====================================================================
7. MERCURY (mercury.com) and ATTIO (attio.com), briefly
=====================================================================
Mercury [S]: short two-beat headlines ("Powerful banking. Simplified finances.", "Bank at your speed"), sections by noun (checking and savings, cards, payments, transparent pricing), and an honest regulatory note ("a financial technology company, not a bank"). [K] The visuals are calm and premium: a slow product UI on soft imagery. The lesson: being honest about what you aren't builds trust.
Attio [S]: "Customer relationship magic." Variants include "the CRM for teams at the frontier" and "Trusted by teams like Granola, Modal, and Railway". [K] The hero is a large live CRM UI that you can almost use.
Sources: https://mercury.com/partner/f4 ; https://vercel.mercury.com/switch-to-mercury ; https://www.producthunt.com/products/attio ; https://attio.com/tbpn ; https://attio.com/p/crm-0319-25

=====================================================================
CROSS-SITE OBSERVATIONS
=====================================================================
- Headline formulas: (a) category plus outcome (Stripe, Vercel), (b) "X is a purpose-built tool for Y" (Linear), (c) a big plain claim plus a clarifier (Aave), (d) two short beats (Ramp, Mercury). Every one is one line that a stranger can repeat.
- Every top site puts a real product UI or the character in the hero, never abstract stock imagery.
- Proof sits right under the hero (logos and stats). Klarable has none, so this slot has to hold something else that is true: the product working, or how it was built.
- Product pages share one skeleton: hero, then one job per section, each with a heading, a paragraph below it and a UI vignette, then how it connects to the other products, then the CTA.
- Multi-product companies explain the whole through the jobs a customer has, then give each product its own door, colour and page.
- Motion that wins shows the product doing its job (Linear vignettes, Aave's ticking balance, Grok Bot's state motion), not decoration.

=====================================================================
15 TRANSFERABLE PATTERNS FOR KLARABLE
=====================================================================
All proposed copy is a draft except lines marked APPROVED.

1. One-sentence category hero, with the character as the visual (Aave, Linear).
   Keep "Your sites, sales and drawings, in one place." For the sub-line, use the APPROVED descriptor "Operations software for construction, contracting and trading companies." plus "Egypt first, then the Gulf." Cut today's long sub-line, which lists three things and then explains them again. The block on the wall is the only visual, like Aave's ghost.

2. The character tells you the status (Grok Bot's motion system).
   Give the block a few defined states tied to product events: focused (report started), thinking (entry added), done (report sent), drowsy (site closed). These already exist in DAY.steps. Use the same states in every product mockup, so the character teaches how a daily report moves. Keep it calm: one motion per state, no idle wiggling.

3. Put the product working where the proof slot usually goes (Stripe, Attio).
   Directly under the hero, where Stripe has logos, show one live mockup: a Field daily report filling in (people, deliveries, photo, delay, then Sent), labelled "Sample data", with "Tower B, New Cairo" on a Saturday. This answers "is it real" without inventing proof.

4. Products as three doors, each with one verb-led line (Stripe's product grid, Vercel's nav).
   Three cards, each with a name, one job line and a tiny UI: "Klarable Field. Daily site reports from every site.", "Klarable CRM. Enquiries, RFQs and quotes in one list.", "Klarable Office. Shop drawings, revisions and takeoffs, tracked." Each card links to /field, /crm and /office. Give each product one accent from the crew colours, inside the white and ink system.

5. Show how the products share one project (Vercel /platform, Stripe "works with").
   One small diagram: a single project, "Tower B, New Cairo", with the quote (CRM) becoming the drawings (Office) becoming the daily reports (Field). Heading draft: "One project, start to finish." It explains why there are three products without anyone having to read a paragraph.

6. Make the first product to sell the hero product (Stripe leads with Payments).
   Field is sold first, so on home it gets the scroll story ("One working day.") and the strongest CTA ("Book a demo" leads to a Field demo). CRM and Office get honest "in use inside two working companies" pages. If a product isn't sold yet, offer "Ask about early access" rather than pretend.

7. One skeleton for every product page (Stripe /billing, Linear /plan).
   Hero (product name plus a one-line job, and the block doing that job), then 3 to 5 sections, each one job (for Field: "Written on site.", "Works without signal.", "Photos where they happened.", "On the owner's phone by evening."), each with the heading, a short paragraph below it and a sample-data vignette. Then "Works with CRM and Office", plain questions, and the CTA. That structure follows Omar's rule of one idea per section with paragraphs below headings.

8. A method page as the credibility engine (Linear /method).
   Klarable can't show logos, but it can show how it thinks. Add a short page, "How we build" (draft), built on the APPROVED "Built one day at a time.": built inside two working companies (unnamed), used on real sites every day, every feature starts from a site problem, one country's work week at a time. That is honest, specific and hard to fake.

9. Origin as proof: "built inside two working companies" (Linear's /about, Mercury's honesty).
   One calm section on home: "Built inside two working companies." (draft) Two or three plain facts follow: who uses it daily (site engineers, technical office, sales), how long it has run, and what it replaced (paper, WhatsApp, Excel). Omar has to confirm the duration. Add a labelled placeholder for future customer stories: "[Placeholder for Omar: first customer story, once Mohammed agrees]".

10. Name the founders (Linear and Mercury show people).
    The reader is a 55-year-old traditional owner who buys from people. Add a small "Who you'll talk to." block: Omar Sadek (product and engineering) and Mohammed Shoukry (customers), with real photos, roles, and that a demo is with one of them. This is true, and it's the strongest trust signal Klarable has.

11. Honest "what it is and isn't" lines (Mercury's "not a bank").
    In a questions section: "Is my data shared with other companies? No. Each company's data is kept separate." That's true, since the system is multi-tenant. Also "Does it work without signal?" if true, "Which work weeks does it follow?", "Arabic?" (answer honestly if not yet). Never add badges or compliance claims.

12. Let the buyer produce the proof (Ramp's demo and calculator).
    Instead of stats, an interactive sample: the owner taps a site on an owner view ("Before anyone asks.", APPROVED) and sees today's sample report, with no sign-up. Later, a small "your sites" toggle shows three invented sites across Egypt (Sat-Thu), KSA (Sun-Thu) and UAE (Mon-Fri), each correctly on or off today. It proves the product understands his world.

13. Two-beat plain headlines for the owner reader (Ramp, Mercury).
    Short full-stop headlines suit a second-language reader: "Before anyone asks." (APPROVED), "Meet the crew." (APPROVED), "One working day.", "Written on site.", "Sent before they leave." No idioms, no metaphors that need translating, and nouns he uses (site, report, drawing, quote).

14. Motion that shows the job, triggered by scroll, never staggered entrances (Linear, Aave).
    Each section has one vignette that performs one action when it's in view: a photo drops into the report, a revision moves from Rev B to Rev C, a quote changes status. Respect reduced motion. "One working day." is the only real scroll story, with the block's expression changing at each time stamp. That keeps the page alive and calm.

15. A navigation and footer that map the company (Stripe, Vercel).
    The nav is Field, CRM, Office, How we build, then Book a demo (an ink button). The footer is three short columns (Products: Field, CRM, Office; Company: How we build, the founders, contact; Markets: "Egypt first, then the Gulf.") plus "Built one day at a time." as the sign-off. There are no social-proof placeholders in the footer and no country picker until the Gulf launch.

=====================================================================
WHAT NOT TO COPY
=====================================================================
Logo walls, stats bands, ratings and awards (Ramp, Stripe), "trusted by" (Attio), developer and code sections, dark-mode product heroes (Linear, which conflicts with the white background), and dense mega-menus (too much for the owner reader).

=====================================================================
OPEN ITEMS FOR THE SYNTHESIS STEP
=====================================================================
- Re-run with stripe.com, linear.app, aave.com, x.ai, vercel.com, ramp.com, mercury.com and attio.com allowed, to confirm section orders and current hero lines. Every [K] item needs checking.
- Omar to confirm three things: how long the apps have run inside the two companies, whether the founders' photos can go on the site, and whether Field works offline (pattern 11).


## Research: Best-in-class sites (Stripe, Linear, Aave, Grok Bot and others)

KLARABLE CREDIBILITY RESEARCH: ranked devices, what to avoid, sources

Method and limits: I used web search. Direct fetches of rakenapp.com, fieldwire.com, buildertrend.com and nngroup.com failed because those hosts are outside this session's allowed network, so claims about them come from search snippets and their own help, press and blog pages. Most "trust signal" writing is vendor blogs. The stronger evidence comes from the Stanford Web Credibility guidelines (studies of 4,500+ people), Gartner buyer surveys and Nielsen Norman Group (NN/g). I read src/lib/copy.ts to see the current state.

The main finding: for a traditional Egyptian owner, trust is personal. Business guides agree that Egyptians "prefer to do business with someone they have met face to face" and that deals are "struck between individuals with a personal connection". So the website's job is to make Omar and Mohammed real, reachable and plainly competent in construction. Where the site has no customer proof, it should show the product working and state facts it can keep.

RANKED DEVICES KLARABLE CAN USE HONESTLY TODAY

1. A founder origin story: "built inside two working companies".
- What it is: a short, specific story of where the software came from, signed by real people.
- Why it works for the owner: he trusts people who have stood on a site, not "tech companies". Software built inside a contracting firm is the most persuasive true fact Klarable has. Founder-market fit replaces logos: "honesty about being early reads better than borrowed credibility that falls apart on a second look".
- Real example: Procore's vision page tells how Tooey Courtemanche built the first version to manage construction of his own house (https://www.procore.com/vision; investor account at https://www.bvp.com/atlas/procore-ipo). Buildertrend's 20-year press release opens with "starting in a basement" (https://buildertrend.com/press-releases/buildertrend-at-20-transforming-residential-construction/). Suggested story structure (origin, problem, approach, why you): https://echai.ventures/startingup/r/the-founder-s-guide-to-startup-storytelling--d-r051
- How Klarable does it: a home section or /about with a heading such as "Built inside two working companies." (draft), then 3 or 4 plain sentences. Omar built and runs these apps every day for a fabrication and contracting business. The engineers there send real reports. Field is what they use. No company names, no numbers. Add a real photo of Omar and Mohammed with names and roles, labelled as a placeholder until Omar supplies it. It must sit below the heading, with no eyebrow.

2. Real people with direct contact: WhatsApp, phone, office address.
- What it is: names, faces and a WhatsApp number on every page, plus a phone number and a physical address in the footer.
- Why it works: Stanford's guideline 3, "show that there's a real organization behind your site", names the physical address as the simplest proof. Their research found a street address and a phone number raise credibility much more than an email address. In Egypt, WhatsApp is the normal business channel. Usage figures are vendor-sourced, about 52M users, so don't quote them on the site. Today the only contact is a mailto link (copy.ts CTA_HREF), which is the weakest option for this reader.
- Real example: Stanford guidelines at https://credibility.stanford.edu/guidelines (summary: https://en.wikipedia.org/wiki/Stanford_Web_Credibility_Project). On Egypt: https://culturalatlas.sbs.com.au/egyptian-culture/egyptian-culture-business-culture and https://www.dailynewsegypt.com/?p=825416
- How Klarable does it: primary CTA "Message us on WhatsApp" next to "Book a demo". Draft line: "You'll talk to Mohammed Shoukry, not a call centre." Offer a visit: "We can come to your office or site in Cairo." (draft, only if true). Footer: registered company name, address, phone. Each is a labelled placeholder until real. Never use a chatbot that pretends to be a person.

3. Show the product working, at full depth, without a sign-up.
- What it is: real screens in the real fields of a daily report, RFQ and drawing register, built from invented sample data, which visitors can click through without booking a call.
- Why it works: the owner judges with his eyes. If he can see the exact report his engineer would send, he doesn't need to be told it's good. Gartner says 61% of B2B buyers (2025) and 67% (March 2026) prefer a rep-free buying experience. But they still want a seller to confirm fit, so the demo supports device 2 and doesn't replace it. Vendor data (Navattic) says the best interactive demos sit on product pages.
- Real example: Gartner at https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience and https://gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience. Navattic, vendor data: https://navattic.com/report/state-of-the-interactive-product-demo-2025. Stripe and Linear lead with real UI rather than illustrations. That is widely known, but I couldn't fetch their pages this session.
- How Klarable does it: on /field, a clickable report for "Tower B, New Cairo" (Sat-Thu week) that steps through manpower, deliveries, photos, delays and the send step. The owner's view sits next to it on a phone frame. Every mockup carries a "Sample data" label. "One working day." already does this. Make it a hands-on piece on the product pages, not only the scroll story.

4. Domain fluency: write like a site engineer.
- What it is: the industry's own nouns and edge cases, stated exactly.
- Why it works: an engineer-owner spots an outsider in one line. Using his vocabulary (shop drawings, revisions, takeoffs, RFQs, work orders, manpower, subcontractors, consultant sign-off) and his reality (no signal on site, Friday off) shows "these people have been on a site". Specific content gives logos and badges their value: "trust signals have diminishing returns without content quality".
- Real example: Raken's help centre spells out offline behaviour precisely: the mobile app saves locally, data uploads when signal returns, five recent projects are cached (https://help.rakenapp.com/en/articles/14447797-working-with-raken-offline). Also https://www.lowcode.agency/blog/b2b-website-trust-signals
- How Klarable does it: each product page gets a short "What's in it." list of real objects, for example Office: "Shop drawing register, revision history, takeoffs, work orders." Make one honest, specific offline statement on /field, only once it's built and true. Show work weeks correctly in the sample data. Keep to the glossary terms.

5. "Your data is yours", in plain words, with no badges.
- What it is: a short page or FAQ group that answers who owns the data, where it is kept, who at Klarable can see it, how to export it, and what happens when you leave.
- Why it works: a traditional owner's real fear is that his project records end up in someone else's hands, or that he gets locked in. Plain answers he can check beat a SOC 2 logo he can't read and that Klarable doesn't have. Commentators note that ownership claims only mean something when tied to concrete export formats and terms.
- Real example: Tadabase "Who owns my data" (https://docs.tadabase.io/faqs/article/who-owns-my-data). Builderbase answers "Who owns our data?" with "You do." (https://intercom.help/builderbase/en/articles/15589615-data-security). Craft (https://www.craft.do/blog/your_data_is_yours). Guidance: https://flaviocopes.com/saas-data-export/
- How Klarable does it: heading "Your data stays yours." (draft). Then facts, each a placeholder for Omar to confirm: "Your company's records are only visible to your company." (multi-tenant is already a CLAUDE.md rule). "Export any report to PDF or Excel at any time." (only if built). "We never show one customer's data to another, in demos, screenshots or anywhere else." State the hosting region only once decided.

6. An onboarding promise the founders can personally keep.
- What it is: one concrete sentence about how setup happens and who does it.
- Why it works: the owner's biggest doubt isn't the software. It's whether his engineers will use it. A named person setting it up with his team answers that. Vague claims such as "no training required" (Raken's daily reports page) or "award-winning onboarding" (Raken LinkedIn) are what Klarable should improve on with something specific.
- Real example: Raken's "no training required" (https://rakenapp.com/daily-reports) shows the generic version.
- How Klarable does it: a draft placeholder for Omar, such as "We set up your first site with you, and train your engineers on their own phones." Only if true, give a time frame he will honour, for example "within a week". No numbers about results.

7. An FAQ written as the owner's real objections, including price.
- What it is: 6 to 8 questions in his words, with direct answers.
- Why it works: NN/g reports that information on FAQ or pricing pages "can alleviate stress and bolster trust". It also reports price is the #1 information need on B2B sites, and hiding it costs trust. The hard rule says no prices, so be open about how pricing will be shared instead.
- Real example: NN/g at https://www.nngroup.com/articles/b2b-trust-from-b2c/ and https://www.nngroup.com/articles/show-price/
- How Klarable does it: draft questions. "What if there is no signal on site?" "Do I need to buy all three products?" "Can I see every site from my phone?" "Who owns the data?" "How much does it cost?" Answer the last with a placeholder such as "We send you the price in writing after one call." No figures. "What if my engineers don't use it?" Place it on the home page above the closing CTA, below the heading.

8. Say openly that Klarable is new, and invite the first companies in.
- What it is: an honest note that Klarable is taking on a small number of first companies, and what they get.
- Why it works: saying it first takes away the "who else uses this?" moment and makes the owner a partner rather than a test subject. Being early is only damaging when it's hidden.
- Real example: BVP on design partners (https://www.bvp.com/atlas/design-partners-the-pre-launch-edge-most-ai-founders-ignore). Typical cohort 3 to 6 partners, closer contact, input on what's built (https://www.unusual.vc/field-guide/module-4-working-with-design-partners/).
- How Klarable does it: a draft such as "Klarable is new. We are setting up a small number of companies first, with the founders on the phone." Omar must decide on any perk. The wording must never suggest existing customers or a count.

9. Visible progress: a changelog under "Built one day at a time."
- What it is: a dated list of what shipped, in plain words.
- Why it works: it shows a living company that keeps building. An owner who worries a new vendor will disappear sees weekly proof that it hasn't. It uses an approved line verbatim.
- Real example: Linear, "Startups write changelogs" (https://linear.app/now/startups-write-changelogs). Its changelog is a main page on linear.app. Background: https://evilmartians.com/chronicles/how-ai-startups-use-changelogs-to-win-developer-trust
- How Klarable does it: a /changelog page plus a short strip on the home page with the last 3 entries. Entries are real only, no inflated cadence. Honesty matters: a changelog that overstates progress loses trust.

10. A principles page in Omar's own words.
- What it is: short beliefs about how the software is built and run, such as "Reports go in during the day, not from memory at night."
- Why it works: it shows judgement and craft. Linear uses its Method page this way, as credibility without customer claims.
- Real example: https://linear.app/method
- How Klarable does it: 4 or 5 sentence-case headings ending in full stops, each followed by one paragraph. Keep it to one idea per item, with no numbers above them.

11. Readability and calm design as credibility for this reader.
- What it is: large type, high contrast, big tap targets, plain English for a second-language reader.
- Why it works: Stanford found that site design and polish are a leading credibility cue. NN/g finds older users struggle with "small text, poor color contrast, and tiny targets", and estimates up to 35% more business from older users when the experience matches younger users'.
- Real example: https://www.nngroup.com/articles/usability-seniors-improvements/ and https://www.nngroup.com/reports/senior-citizens-on-the-web/
- How Klarable does it: body text at least 18px, short sentences, no jargon beyond construction terms, the crew character kept calm. This fits Omar's taste already.

12. One story everywhere.
- What it is: the site, WhatsApp replies, demo and sales deck all say the same things.
- Why it works: Gartner found 69% of buyers see inconsistencies between a vendor's website and what sellers say. For a cautious owner, a mismatch reads as a lie.
- Real example: https://gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience
- How Klarable does it: keep copy.ts as the single source. Give Mohammed the same answers for the FAQ topics.

DEVICES KLARABLE MUST NOT USE YET, AND WHAT TO PUT INSTEAD

- Customer logos, "Trusted by", a logo wall. Instead: the founder origin story (device 1), unnamed. Leave a labelled placeholder for the two companies until Mohammed agrees.
- Testimonials, quotes, ratings, star scores, G2 or Capterra badges. Instead: a signed note from Omar and Mohammed explaining why they built it and how to reach them (devices 1 and 2).
- Result numbers ("saves 5 hours a week", "1,000 reports sent", live counters). Instead: product facts that are true by construction, such as the fields in a report, works without signal (once built) and the work weeks each site follows.
- Security or compliance badges (ISO, SOC 2, GDPR seals, "bank-grade security"), and Aave-style audit badges. Instead: the plain-words data page (device 5).
- Prices or price tiers. Instead: an FAQ answer such as "We send the price in writing after one call." (placeholder, device 7).
- Awards, press mentions, "as seen in", investor or accelerator logos. Borrowed credibility is unrelated to fit (https://echai.ventures/startingup/website-landing/what-testimonials-or-logos-can-i-put-on-my-page-when-i-have-zero-customers-yet). Instead: the changelog (device 9).
- Stripe-style scale claims ("millions of businesses"), a world map of customers, Gulf office claims. Instead: the approved line "Egypt first, then the Gulf."
- Stock photos of a "team", or fake faces in screenshots. Instead: real founder photos (placeholder until supplied). Use the crew character for personality.
- Claims about Arabic, offline, export, integrations, free trials or response times that aren't built or decided. Instead: placeholders marked for Omar. State them only once true.
- Hype and "AI-powered" headlines. Instead: plain, specific verbs, per voice.md.
- Real-looking client project names, government or infrastructure work in mockups. Instead: invented private sites with the right country work week and a "Sample data" label.

COMPARED WITH THE LEADING PLAYERS
- Linear: credibility comes from craft, a Method page and a visible changelog. Copy all three (devices 9 and 10).
- Stripe: credibility comes from depth and plainness, with real UI and exact detail. Copy the depth in product pages and the FAQ (devices 3, 4, 7), not the scale numbers.
- Aave: a character-led brand plus audits and live numbers. Copy the character, which is already approved. Don't copy audits, TVL-style numbers or badges.
- Procore and Buildertrend: the founder origin story, plus support and training promises. Copy the story honestly (device 1) and make the support promise concrete and keepable (device 6).
- Local market: Kuadra, a funded Egyptian construction software startup, frames itself as "AI platform" and tender procurement (https://www.dailynewsegypt.com/2026/07/12/kuadra-to-launch-first-unified-ai-platform-for-egypts-construction-sector/). In the Gulf, Procore has expanded into the UAE and KSA (https://www.pbctoday.co.uk/news/digital-construction/construction-technology-news/procore-middle-east/95798/), and Opteam (UAE) and PlanRadar are active. I found no Egyptian product focused on daily site reports. Klarable stands apart by being built inside working companies and plain-spoken. It should avoid copying the "AI platform" framing.

SUGGESTED PLACE IN THE CURRENT HOME PAGE (each block heading first, paragraph below)
Hero, then products, "Meet the crew.", "One working day." (make it hands-on), "Before anyone asks.", then new blocks: "Built inside two working companies." (founders, photos, WhatsApp), "Your data stays yours.", a short FAQ, the latest 3 changelog entries under "Built one day at a time.", and finally the closing CTA with WhatsApp, phone and "Book a demo". The footer gets the registered name, address and phone. All new headings are drafts, and all facts are placeholders for Omar to confirm.

Files read: /home/user/klarable/apps/website/src/lib/copy.ts. The current CTA there is mailto only, which is the main gap (device 2).

## Research: The buyer: contractor-owners in Egypt and the Gulf

BUYER RESEARCH: owners and GMs of small and mid-size construction, contracting and trading companies (Egypt first, then KSA and UAE)

Method and limits. I ran 13 web searches; page fetches were blocked by this session's network, except search snippets. Blocked hosts: preprints.org, oecd.org, agbi.com, gulftoday.ae. Allow them if you want the full texts read. A lot of the regional evidence comes from vendors (PlanRadar, Procore, SiteDaily, Valoon), so I treat it as signal, not proof. Each point is tagged [S] when a source supports it, [V] when the source is a vendor, and [I] when it is my inference or domain knowledge. No independent survey of Egyptian SME contractors' software habits turned up. Talking to 8 to 10 owners through Mohammed Shoukry would beat anything below.

1. HOW THEY WORK TODAY

- The daily picture is put together from WhatsApp messages, Excel sheets, site diaries, emails, printed drawings, phone calls and word of mouth. Gulf Today/PlanRadar [V] and Infrakit [V] describe the same mix. [S/V]
- Typical setup: one WhatsApp group per site, with photos and voice notes in it, and someone copying the useful parts into Excel. Vendors now sell tools that turn those WhatsApp voice notes and photos into a PDF daily report (SiteDaily for GCC contractors, Valoon, Greenwolf). That is evidence the pain is real and that people pay to fix it. [V]
- Business in the region runs on phone calls and face-to-face meetings (MIT Sloan Middle East). Deals and instructions get agreed with a "yes" on WhatsApp, which leaves no proper record (Gulf Construction, Oct 2025). [S]
- Sales at trading and contracting firms: RFQs come in on WhatsApp, phone and email. Quotes are built in Excel and sent as PDF. Follow-ups depend on one salesperson's memory. WhatsApp is close to universal in Egypt (a vendor claims 57m+ users). [V for the number; the rest is I]
- Technical office: Egyptian job ads describe the work as shop drawings built from approved designs and site measurements, revised after consultant or site comments, kept in a shop drawing log and archive, plus material submittals, method statements and RFIs. The main tool is AutoCAD, sometimes Primavera. The register itself is usually an Excel log. (Wuzzuf and Workable postings) [S; Excel log is I]
- Adoption is split by firm size. Mega-projects use digital tools heavily, while small regional contractors use them little, and expensive enterprise-wide software is "unfeasible for SMEs" (MDPI, Saudi study). Procore and PlanRadar sell mostly to large and mega-project contractors in KSA and UAE (Shapoorji Pallonji at NEOM, and others). [S]

2. TOP JOBS-TO-BE-DONE AND PAINS, IN THEIR WORDS

These are paraphrased the way an owner would say them [I]. The source for each is in brackets.
1. "I want to know what happened on every site today without phoning five engineers." Today the picture is in scattered WhatsApp messages and calls. [S Gulf Today, MIT Sloan]
2. "When there is a dispute with the client or consultant, I need proof of what happened that day: who was on site, what was delivered, what stopped us." WhatsApp agreements and messages are not a proper record. [S Gulf Construction; I]
3. "The photos are in the group somewhere. Find me the one from the 14th." Voice notes and photos get buried and nobody can search them. [V Procore, SiteDaily]
4. "My engineers waste the evening writing reports." Nearly half of respondents spend 11 or more hours a week on admin (PlanRadar survey of 1,728 professionals, multi-country). In the UAE the top delivery hurdles were information fragmentation, admin workload and delayed approvals. [V]
5. "A quote went out late, or never, because it was in one salesman's head or phone." [I; supported in general by Salesforce: a spreadsheet has no audit trail]
6. "If the salesman leaves, the clients leave with him." [I; a common owner fear]
7. "The factory or site built from an old drawing revision, and we paid to redo it." Job ads stress revision control and logs, which shows companies feel this cost. [S job ads; cost is I]
8. "Which drawings are still with the consultant, and for how long?" Delayed approvals are a top UAE risk. [V PlanRadar/TradeArabia]
9. "Every pound counts right now." Egyptian contractors face a liquidity crisis (Federation chairman Mohamed Sami Saad, Sept 2026). Second- and third-tier firms say "We are selling assets and land to stay in the market" (EnterpriseAM). Fitch cut the sector's FY25/26 growth forecast to 0.4%. Government payments arrive late. [S] What this means for the site [I]: any purchase must look cheap to try and quick to pay back, and must not sound like an IT project.

What the pains cost. No Egypt-specific numbers exist, and none should go on the site. The honest costs Klarable can name in words are rework from wrong revisions, disputes with no record, lost quotes, and engineers' evenings spent on reports. [I]

3. HOW THEY BUY AND WHAT THEY FEAR

- Who decides [I, no study found]: the owner or GM alone, often the founder in a family business. The site or office manager influences, and a relative or the accountant is often asked. Trust comes through people: introductions, a demo on his own phone, seeing someone like him use it. Mohammed Shoukry is the channel.
- Fears found in sources:
  - Lack of in-house tech skills (29%), integration with existing systems (29%), data security (28%), cost (24%). Dessein State of Digital Construction EMEA, which includes UAE and KSA; vendor source, all firm sizes. [V]
  - Cost is critical for UAE SME contractors (IJRISS). [S]
  - Worries about trust and cloud security in Saudi construction (Frontiers, 70 professionals). [S]
  - Resistance to change and scepticism appear in every Egyptian construction study, alongside cost (lean-construction and modular studies). [S]
  - Egypt has a data protection law, but implementation is "patchy", so trust in where data goes is low (AGBI snippet). [S]
  - SME managers fear complexity, expensive licences and data security (Walden dissertation). [S]
- Fears inferred for this buyer [I]: staff won't use it ("my engineers are not computer people"); it will feel like watching them; the vendor disappears and takes the data; ERP-style projects that never finish (the local market is full of ERP implementers such as Softex, Engaz, Odoo partners); paying in dollars.

4. OBJECTIONS THE SITE MUST ANSWER, WITH HONEST ANSWERS

Every answer below must be checked against what the apps really do before it goes live.
1. "My people won't use it." Answer: it was built inside two working companies and is used there every day. The site engineer fills in a short form on his phone, and it works without signal. Show the actual form. Don't claim adoption rates.
2. "Is this another big ERP project?" Answer: no. One job per product. Start with Field on one site, no setup project. [I: confirm onboarding reality]
3. "Who sees our data? Where is it?" Answer: each company's data is kept separate from every other company's (multi-tenant from day one, per the repo CLAUDE.md). You can export your reports. State the hosting region only once it is confirmed. No badges. Placeholder for Omar: hosting region, export format, what happens to data if you stop paying.
4. "What if you disappear?" Answer: name the founders, with real people and photos. Egypt-based. Your data can be exported at any time [confirm]. "Built one day at a time." fits here.
5. "Is it for watching my staff?" Answer, from the brand value: it shows the day's work, not people's movements. No GPS trails or "see who opened it". This reassures the engineer, and the owner learns his staff won't revolt.
6. "How much does it cost?" No prices allowed. Honest alternative: "Ask Mohammed for a price for your company" or "Book a visit". Say it is a monthly subscription with no big up-front cost, if that is true. [Omar to confirm]
7. "Does it work in Arabic?" The site is English only. If the app has Arabic, say so as a plain fact on the product page. If not, say nothing. Placeholder for Omar.
8. "Has anyone like me used it?" No names allowed. Use "Built and used inside two working contracting companies in Egypt" (true, unnamed). Placeholder block: "Customer story: when Mohammed agrees".
9. "Does it fit my week?" Show Egypt Sat-Thu, KSA Sun-Thu and UAE Mon-Fri in the sample data. This shows local knowledge without saying anything about it. Bug to fix: products.ts CRM says "every Sunday morning" for the pipeline. In Egypt the week starts Saturday and in the UAE Monday. Use "every week" or "at the start of every week".

5. WORDS TO USE AND TO AVOID

Use these. The engineers' own English is part of daily Egyptian site talk [S job ads; I]:
- daily report, site, site engineer, foreman, owner, project manager, technical office, shop drawing, revision, consultant, approved, "revise and resubmit", submittal, RFQ, quote, client, supplier, subcontractor, BOQ, takeoff, work order, manpower, deliveries, delays, photos, record, today, yesterday, sent, received.
- Arabic terms the readers think in [I, domain knowledge; no source found]:
  - مهندس موقع (site engineer)
  - مكتب فني (technical office; Egyptians say "technical office" in English as well)
  - ريس / ريس عمال (foreman)
  - مقاول باطن (subcontractor)
  - مقايسة (BOQ)
  - مستخلص (progress invoice or payment certificate; a major owner pain, a possible future feature, don't promise it)
  - عرض سعر (quote)
  - استشاري (consultant)
  - Keep the copy in English but use the English words these map to: "technical office", "BOQ", "foreman", "consultant", "progress invoice".
- Short, concrete verbs: fill in, send, read, find, check, approve.

Avoid:
- Brand list: seamless, revolutionary, empower, unlock, visibility, monitor, track your team, "close the day", digital transformation.
- Also avoid [I]:
  - ERP, platform, solution, ecosystem, workflow automation, real time, cloud-native, AI-powered. An owner squeezed for cash hears "expensive IT project".
  - Idioms a second-language reader trips on: "single source of truth", "fall through the cracks", "on the same page", "game changer".
  - DSR, jobsite, stakeholder.
  - Phrasal-verb chains and long noun stacks.
- Keep sentences under about 15 words, one fact per sentence, numbers as digits.

6. WHAT EACH PRODUCT PAGE MUST SAY FIRST

Home, for the owner [I]. Lead with the outcome he asks for: what happened on his sites, sales and drawings today, without calling anyone. Straight after the hero, give the trust line: "Built inside two working contracting companies." and "Operations software for construction, contracting and trading companies." "Egypt first, then the Gulf." fits the footer or the founders' strip.

/field (main reader: owner; doer: site engineer)
- First line for the owner: every site's day (manpower, works, deliveries, photos, delays) arrives as one report the same evening, kept as a record for disputes. The current headline is good. Make sure "kept on the record" or "find any day later" shows up early, because the dispute and proof job is his strongest reason [S/I].
- Second line, for the engineer: a few minutes on his phone, works without signal, no more evening typing. Show the real form on a phone mockup. Say outright that it is not tracking.

/crm (main reader: owner first, then sales)
- First: no RFQ or quote is lost, and the client history stays with the company when a salesperson leaves [I]. That ownership point beats "pipeline".
- Then for sales: RFQ into a cost sheet into a quote, with follow-up reminders.
- Make sure it reads as built for contracting and trading (RFQs, consultants, cost sheets), not a generic CRM. Local substitutes are generic WhatsApp CRMs and Odoo/Zoho [S/V].
- Fix "every Sunday morning".

/office (main reader: technical office engineer; buyer: owner or PM)
- First, for the owner: nothing is fabricated or built from an old revision, so no rework [S job ads; I].
- Then for the technical office engineer, in his own vocabulary: shop drawing register with revision and consultant status (approved, revise and resubmit, with the consultant), submittals, takeoffs from the approved revision, work orders. The current copy already uses the right words. Keep "shop drawing log" and "consultant" because they match Egyptian job ads exactly.

7. LOCAL COMPETITORS AND SUBSTITUTES

- Main substitute: WhatsApp groups plus Excel plus phone calls. Free and already in use, so Klarable's real competitor is "change nothing". [S]
- Global field and construction platforms: Procore (MENA expansion focused on UAE and KSA, Mubadala as partner) and PlanRadar (Arabic supported; used at NEOM by Shapoorji Pallonji). Both lean to large and mega-project contractors; Procore is criticised for localisation gaps (a rival's claim). [S/V]
- WhatsApp-to-report tools: SiteDaily (UAE/GCC), Valoon. They don't change how people work, which sets the bar for how easy Field must feel. [V]
- Arabic construction ERPs: Softex (Egypt, KSA, Oman; firms of 20 to 500 staff), Engaz (KSA and Egypt, ZATCA invoicing), NTS (Odoo), ACG. These are heavy, finance-led systems. [V]
- Egyptian construction-tech startups: Kuadra (funded by Edafa Venture in July 2026; tenders, procurement, bids, AI), Construcllo, Oblix, ProCoor, zBuilder. [S/V]
- Positioning gap [I]: no one obvious offers small, separate, plain-English tools per job (site report, sales, technical office) for SME contractors and traders who won't buy an ERP. Say this through structure (three focused products, each for a named person), not a claim.

8. CREDIBILITY MOVES THAT ARE HONEST [I]

- Show real people: Omar and Mohammed, with names, photos and roles, and a WhatsApp or phone contact for Mohammed. In this market trust is personal [S MIT Sloan].
- Origin story: built inside two working companies and used every working day. Unnamed until Mohammed agrees.
- Show the real product with sample data and local work weeks, using the exact field names engineers know.
- A plain "Your data" section: whose it is, export, separation between companies. Placeholders where facts are pending.
- Labelled placeholders for Omar: "Customer story (when agreed)", "Hosting region", "Arabic in the app?", "Pricing: ask us".

Sources:
- Gulf Today/PlanRadar, fragmented channels: https://www.gulftoday.ae/business/2026/06/23/how-planradar-is-helping-construction-teams-build-a-clearer-record-of-work
- Infrakit daily report: https://www.infrakit.com/construction-field-reporting/construction-daily-report-software/
- Greenwolf WhatsApp daily report: https://greenwolftechlabs.com/construction-daily-report/
- SiteDaily (GCC): https://www.aecplustech.com/tools/sitedaily
- Valoon WhatsApp groups: https://valoon.chat/en/blog/whatsapp-groups-in-construction/
- Procore on voice notes: https://www.procore.com/en-gb/library/communication-in-construction-projects
- MIT Sloan ME on collaboration: https://www.mitsloanme.com/?p=7993
- Gulf Construction, contracts via WhatsApp: https://www.magzter.com/en/stories/business/Gulf-Construction/MAKING-A-CONTRACT-THROUGH-WHATSAPP
- MDPI Saudi information flow: https://www.mdpi.com/2305-6290/10/8/185
- Frontiers Saudi cloud adoption: https://www.frontiersin.org/journals/built-environment/articles/10.3389/fbuil.2026.1886913/full
- Oxford Business Group KSA 2025: https://oxfordbusinessgroup.com/reports/saudi-arabia/2025-report/construction-real-estate/digital-foundations-government-mandates-and-mega-projects-are-accelerating-the-digital-transformation-of-the-sector-analysis/
- IJRISS UAE SME: https://repository.gyaanarth.com/pdfs/ijriss/vol10-iss2-pg124-136-202602_pdf.pdf
- Dessein State of Digital Construction EMEA: https://dessein-tech.com/uploads/short-url/7pcMzu4zh3MAy4FMBQkaMOfYwNV.pdf
- PlanRadar survey coverage: https://tradearabia.com/News/461771/Construction-sector-eyes-AI-to-tackle-daily-workload-pressures-says-study
- UAE delayed approvals: https://tradearabia.com/News/488444/Delayed-approvals-a-top-UAE-project-delivery-risk-research/CONS
- Egypt digital construction preprint: https://www.preprints.org/frontend/manuscript/6d08f6bb91f67807ffcb4e03dd98d2c4/download_pub
- OECD SME digitalisation Egypt: https://www.oecd.org/en/publications/sme-and-entrepreneurship-policy-in-egypt_195d9c43-en/full-report/sme-digitalisation-in-egypt_16206c32.html
- AGBI Egypt digital failings: https://agbi.com/analysis/tech/2025/05/digital-failings-cost-egypts-businesses-dearly
- EnterpriseAM sector split: https://enterpriseam.com/egypt/hardhat/egypts-construction-sector-split-between-large-firms-diversifying-abroad-and-smaller-contractors-burning-through-capital/
- Amwal Alghad liquidity crisis: https://amwalalghad.com/2026/09/16/رئيس-الاتحاد-قطاع-المقاولات-يُعانى-أز/
- Springer Nature, Egypt waste: https://communities.springernature.com/amp/posts/why-does-egypt-s-construction-industry-still-waste-so-much-material-and-what-would-it-take-to-stop
- Wuzzuf technical office ads: https://wuzzuf.net/jobs/p/162015-MEP-Technical-Engineer-CBD-Project-Package-7-of-CSCEC-Egypt-Cairo-Egypt
- Workable technical office ad: https://apply.workable.com/t63/jobs/view/4D85C57318.md
- Softex: https://www.softexsw.com/en-US/solutions/construction-erp
- Engaz: https://engazcompany.com/en
- NTS: https://www.ntscompany.net/construction
- Kuadra: https://iafrica.com/egypts-kuadra-wins-edafa-venture-backing-to-launch-ai-project-platform-for-construction-contractors/
- Tracxn Egypt contech: https://tracxn.com/d/explore/construction-tech-startups-in-egypt/__H_qMBEIGXLY6stiCor_t3Z1GQTAeUJaR_OJXj5bxcm0/companies
- Procore MENA: https://www.pbctoday.co.uk/news/digital-construction/construction-technology-news/procore-middle-east/95798/
- PlanRadar at Shapoorji: https://www.zawya.com/en/press-release/companies-news/shapoorji-pallonji-advances-construction-excellence-quality-in-saudi-arabia-with-planradars-digital-platform-wu8d7rnk
- ChatDaddy WhatsApp CRM Egypt: https://chatdaddy.tech/blog/whatsapp-crm-egypt
- El-Gohary, CRM in Egyptian small businesses: https://pure.uj.ac.za/en/publications/customer-relationship-management-crm-practices-by-small-businesse/

File checked: /root/repos/klarable/apps/website/src/lib/products.ts (the CRM "every Sunday morning" line clashes with the Egypt and UAE work weeks).

## Research: Audit of the first character-led build

KLARABLE WEBSITE AUDIT: content and layout (read-only; no files changed)
Root: /root/repos/klarable/apps/website/src. Line numbers are from the files as they stand now.

Overall verdict: the craft is good (the sample data mostly holds up, the voice is mostly plain, and Day and Owners are strong ideas). But a 55-year-old owner would leave without answers to five questions: what is available today, who is behind this, how do I start, what happens to my data, and how do I reach a person. The mockups also contradict each other across products, which defeats the "one picture of the company" promise. The order below is most damaging first.

==================================================
P0: BROKEN, OR CREDIBILITY KILLERS
==================================================

1. Content goes invisible after moving between pages in the app (a bug)
   - Where: components/site/reveal.tsx (the effect runs once, empty deps), app/layout.tsx:30, app/globals.css:23-27.
   - Problem: RevealObserver sits in the root layout, and that layout stays mounted when you navigate. It only scans [data-reveal] elements on first load. Click "See Klarable Field" on home and the /field page's elements stay at opacity 0: feature cards (app/[product]/page.tsx:62), the crew caption (:76) and Closing (closing.tsx:9). You get a blank page below the hero.
   - Fix: re-run the scan on route change (usePathname() in the deps, or a MutationObserver), or use a small <Reveal> client wrapper with its own observer.

2. The site sells three products but never says which can be bought today
   - Where: copy.ts:13, copy.ts:31, copy.ts:69-72; products.ts:22-77; hero.tsx:26-38; products.tsx; app/[product]/page.tsx:42 (a "Book a demo" button on /crm and /office).
   - Problem: approved-copy.md ("Product names") and BRAND.md:42-43 and :159 say only Klarable Field may be named, and only Field as available. The repo's CLAUDE.md lists apps/field, crm and office as planned. products.ts:2-3 itself says "check every feature claim against what each app does". An owner who books a demo for Office and hears "not yet" stops trusting all of it.
   - Fix (pick one with Omar):
     (a) Make home Field-led. CRM and Office become a quiet "Also from Klarable" pair, each marked with its status.
     (b) Keep three equal products, but every card, pill and product page carries a plain status line from Omar, such as "Available now" or "Coming next. Ask to join early." Leave a labelled k-placeholder until he fills it in.
     Either way, update approved-copy.md and BRAND.md so the docs match the approved three-product direction. Today they contradict the site.

3. The mockups contradict each other across products
   - Where: lib/sample.ts:15-20; mocks/crm-board.tsx:8-21; mocks/office-register.tsx:28.
   - Problem:
     - The CRM shows "Warehouse 3, Sokhna" and "Clinic fit-out, Maadi" as RFQs, and "Villa 12, Sheikh Zayed" as Quoted (crm-board.tsx:8, 9, 16). Yet all three are live sites sending daily reports in the owner view (sample.ts:16-18).
     - "Office block, Obour" is only Quoted (crm-board.tsx:15), yet Office already has approved shop drawings and released work order WO-231 for it (office-register.tsx:28, 71).
     - "Tower B, New Cairo" is Won as "Blockwork, levels 1–12" (crm-board.tsx:21), but its report shows slab formwork, steel fixers and carpenters (sample.ts:31-38).
     The site's main claim is that the products share the same projects, so a sharp owner sees the story break.
   - Fix: build one shared dataset in sample.ts and import it everywhere.
     - CRM RFQ and Quoted: only projects not yet on site. Use new invented private names that follow data-rules, e.g. "Towers C-D, Mostakbal City" and "Factory hall, 10th of Ramadan City" (check the name against data-rules first).
     - CRM Won: "Tower B, New Cairo" (scope "Structure and blockwork") and "Office block, Obour".
     - Office register: one of the Won projects.
     - Field and Owners: Won projects only.
     Then add one line in the Products section that shows the link, e.g. "Tower B was won in Klarable CRM, drawn in Klarable Office and reported in Klarable Field. Sample data."

4. Nobody can tell who is behind this
   - Where: home has no such section; footer.tsx:37-41.
   - Problem: there are no founders, no company and no address, only a mailto link. Traditional Egyptian buyers buy from people. The one true, strong proof Klarable has, "built inside two working companies", appears nowhere on the site.
   - Fix: add a short section before Closing.
     - Heading: "Built one day at a time." (approved).
     - Body (draft): "Klarable started as software Omar Sadek built and runs inside two working contracting companies. Omar builds the product. Mohammed Shoukry looks after customers."
     - Add real founder photos and the city, plus [placeholder for Omar: year started, office address]. Don't name the two companies until Mohammed agrees.

5. Internal developer notes and broken contact details on the live footer
   - Where: footer.tsx:41 ("English only. Light only."), footer.tsx:38-40 (legal placeholder).
   - Problem: "Light only" is a brand note, not something a customer should read. The footer also has no email, phone, WhatsApp, address, privacy or terms.
   - Fix:
     - Delete line 41.
     - Add a contact block: [Omar: WhatsApp number, phone, email, Cairo address].
     - Add Privacy and Terms links as labelled placeholders.
     - The legal line still needs the registered company name before launch.

6. The main call to action is wrong on every page but home
   - Where: copy.ts:17, copy.ts:20.
   - Problem: CTA_HREF is a mailto with the subject "Klarable Field demo", used on /crm and /office too. "Book a demo" suggests a calendar but opens an email app, which many owners' phones don't have set up. And klarable.com isn't settled (copy.ts:19), so layout.tsx:12 may point at the wrong domain.
   - Fix:
     - Make the subject follow the product (pass a slug to a ctaHref(slug) helper).
     - Add WhatsApp as the first channel (wa.me link, placeholder number for Omar).
     - Relabel the button "Talk to us" or "Ask for a visit" (both drafts) until a booking flow exists.
     - Below the closing button, add a plain line: "We reply within one working day." [Omar to confirm].

==================================================
P1: CLARITY, REPETITION, VOICE AND LAYOUT RULES
==================================================

7. Hero headline and sub-line are generic and long
   - Where: copy.ts:12-13, copy.ts:31; hero.tsx:16-18.
   - Problems:
     - The comment on line 12 says the headline "uses an approved line for now". It doesn't: the headline is a draft. Fix the comment.
     - "In one place" is the most common SaaS phrase there is, and it's repeated at copy.ts:60 and as "one picture" at :70.
     - The sub-line runs to about 37 words plus the market line, restates the descriptor, and uses "CRM" without explaining it to a traditional owner.
   - Fix (drafts for Omar to pick from):
     - Headline A: "Every site's daily report, on your phone by evening." (Field-led)
     - Headline B: "Your sites, sales and drawings, on one record."
     - Sub-line: "Daily site reports, sales and quotes, and shop drawings, for construction, contracting and trading companies. Egypt first, then the Gulf." (descriptor words, about 20)

8. The hero has too many actions
   - Where: hero.tsx:19-38.
   - Problem: an ink button, a secondary "See the products" button and three product pills make five actions. "See the products" duplicates the pills.
   - Fix: delete the secondary button (hero.tsx:22-24 and copy.ts:32). Keep the ink button and the three pills, with a status word on each pill per item 2.

9. The same sentences appear three times
   - Where: products.ts headline and summary are rendered in products.tsx:31-32, app/[product]/page.tsx:37-40 and product-cards.tsx:19-20. The PRODUCTS_SECTION lead (copy.ts:71) is repeated word for word at app/[product]/page.tsx:89.
   - Fix:
     - Add a short `job` field to products.ts for the home cards (e.g. "Your site engineers' daily report, sent from site.").
     - Product-card cross-links: name, short label and one line only.
     - Write a different sentence for page.tsx:89 that is specific to each pair, e.g. on /field: "Sites won in Klarable CRM arrive in Klarable Field with their client and team."

10. "Meet the crew." comes second and tells the owner nothing he can use
    - Where: app/page.tsx:13; copy.ts:37-43; crew.tsx.
    - Problems:
      - Four named mascots come before any proof of how the product works. taste.md says "Professional first, playful second". The character is meant to lead the hero (already done), not take a full section before the substance.
      - The jobs are vague ("Counts what comes in") or describe features no product has ("Plans the week": none of the products lists weekly planning).
    - Fix:
      - Move Crew after Owners, or fold it into Day.
      - Tie each job to a real feature, with a link:
        - Closer: "Sends the daily report." (/field)
        - Counter: "Counts people and deliveries." (/field)
        - Chaser: "Chases quotes and approvals." (/crm, /office)
        - Planner: drop it or rewrite it until a real planning feature exists.
      - Lead (draft): "Four blocks, one job each. You'll see them in the app when something is done or waiting."
      - Replace the "The crew" nav item (copy.ts:26) with "About" or "How it starts".

11. Mono labels above headings break Omar's "no mono eyebrows" rule
    - day.tsx:65: `<time className="font-mono">` sits above every h3. Put the time into the heading line ("7:10 am. On site.") or after the paragraph.
    - Borderline: the product lockup above the h1 (app/[product]/page.tsx:33-35) and above the headline (products.tsx:27-29). Keep it if Omar sees it as the logo. Otherwise make the lockup the heading itself.

12. Day story, last step: near-banned wording and an obscure metaphor
    - Where: copy.ts:54; day.tsx:80 ("Site closed for the day").
    - Problems:
      - "Site closed." and "Site closed for the day" sit right next to the banned "close the day" family (approved-copy.md lists "The day is closed").
      - "Today is laid." is a metaphor a second-language reader won't get.
    - Fix: end on the owner, which also leads into the next section.
      - Step: { time: "9:00 pm", title: "At home.", text: "The owner reads the day on his phone: 46 people, 11 photos, one delay." }
      - Status line: "Read by the owner".

13. Day story, mid-day status shows the end-of-day totals
    - Where: day.tsx:80.
    - Problem: at 1:30 pm it reads "11 photos, 46 people so far", the full-day totals. "46" is also typed by hand, not taken from REPORT.
    - Fix: derive the total from REPORT.people. Show mid-day partials (e.g. "6 photos, 46 people") or just "People and photos going in".

14. Unapproved line "on the record" is used without asking Omar
    - products.ts:39: "The day is on the record." approved-copy.md lists "On the record." as "Maybe: ask Omar before using".
    - Fix: change it to "Sent, 5:42 pm." or ask Omar.

15. Headings that are full sentences need a full stop
    - copy.ts:62 "You know who has reported" and :63 "Each country keeps its week".
    - Fix: add the full stops, or turn them into fragments ("Who has reported", "Each country's week").

16. Absolute or unprovable product claims
    - products.ts:63 "work orders that never use a superseded drawing" and :72 "Nothing built from an old drawing". Software can't promise this. Fix: "Old revisions are marked superseded wherever they appear."
    - products.ts:54 "A pipeline you can trust" (vague) and :52 "Follow-ups that happen" (vague). Fixes: "Quoted, waiting and won, each week." and "Each deal has an owner and a next date."
    - products.ts:55 "see where it stands": does the app track whether the client opened the quote? Verify it, or cut it to "Send the quote from the deal."
    - products.ts:51 "Requests and cost sheets that turn into quotes": verify against the real app.
    - Every feature line on /crm and /office needs Omar's tick (products.ts:2-3 already asks for this).

17. A weekday that only fits some markets, and US spelling
    - products.ts:54 "every Sunday morning": the UAE week starts Monday. data-rules says copy for every market uses "every working day" or "each week".
    - products.ts:45 "inquiry": British spelling is "enquiry".

18. The "Before anyone asks." points are weak
    - Where: copy.ts:61-64.
    - Problem: point 2 tells an Egypt-first owner about Riyadh and Dubai weeks, and mixes countries with cities.
    - Fix: replace it with something an owner here acts on, e.g. "Late reports are flagged." / "If a site hasn't sent by 6:00 pm, you see it." Keep the work-week detail in the table, where it already shows.
    - Also change the mixed list to "Egypt Saturday to Thursday, Saudi Arabia Sunday to Thursday, the UAE Monday to Friday".

19. On product pages, "What X does." is followed by who it's for, not what it does
    - Where: app/[product]/page.tsx:56-59.
    - Fix: put p.who under the h1 as one short line, or retitle it as "Who it's for." Let the feature grid stand under "What Klarable Field does."

20. The product-page crew section carries almost no information
    - Where: app/[product]/page.tsx:75-81.
    - Problem: a full-height section with one caption.
    - Fix: fold the block and caption into the hero next to the mockup, and use that space for "How it works" (item 22).

21. The closing promise for CRM and Office reads oddly
    - Where: app/[product]/page.tsx:97; copy.ts:77.
    - Problems:
      - "See Klarable CRM on a real working day." makes no sense for sales.
      - "on your own projects" promises a set-up before the first meeting.
    - Fix:
      - Give each product its own closing line in products.ts. Drafts: CRM "See your quotes in Klarable CRM.", Office "See your drawing register in Klarable Office."
      - Body: "We visit, show it with sample data, then set it up on one of your sites." [Omar to confirm the steps].

==================================================
P2: MISSING SECTIONS (honest ways to build credibility without invented proof)
==================================================

22. How it starts (home and each product page). Three plain steps, facts from Omar:
    1. "We visit your office."
    2. "We set up one site and your site engineers." [Omar: how long it takes]
    3. "You get the first report that evening."
    No outcome numbers.

23. Your data, in plain words (a short section or FAQ items). Use only facts Omar confirms:
    - "Your data is yours. You can export it at any time."
    - "Each company sees only its own data." (true by design: multi-tenant)
    - "Where it is stored: [Omar]."
    No badges and no compliance words.
    Add the "seen, not watched" value for site engineers: "Klarable doesn't track where people are. It records the work." (glossary.md, "Values that shape copy").

24. FAQ. Short questions an owner actually asks:
    - "Does it work in Arabic?" [Omar: is the app available in Arabic? This is critical for site engineers and foremen.]
    - "Does it work without signal?" (yes, per Field)
    - "Which phones?"
    - "How long to set up?" [Omar]
    - "How is it priced?" (item 25)
    - "Can I start with one site?" [Omar]
    - "Who can see my reports?"

25. How pricing works, with no prices: "A monthly subscription per company. We quote after a visit." [Omar to confirm the unit: per company, per site or per user]. Its absence today reads as evasive.

26. Field page: the owner view is missing
    - /field shows only the phone. The part the owner pays for, the "Before anyone asks." table in owners.tsx, appears only on home.
    - Fix: reuse the Owners figure on /field, right after the features.

27. Proof placeholder, honest version: a k-placeholder "For Omar: in daily use at two companies since [year]" in the hero or the who-we-are section. It is a fact, not a result, and goes live only once Omar confirms it. Never add logos or names.

==================================================
P3: SAMPLE DATA AND SMALL CONSISTENCY ITEMS
==================================================

28. The drawing register shows a superseded drawing with no current version
    - Where: office-register.tsx:8.
    - Problem: SD-098 rev D is struck through as "Superseded by E", but rev E isn't listed.
    - Fix: add a row "SD-098 | Façade, levels 1–4 | E | Approved" above the struck rev D row. Label the work order "WO-231 released from SD-104 rev C" (:71) so the "right revision" claim is visible.

29. The Office mockup is narrowly about aluminium façades
    - Where: office-register.tsx:5-15.
    - Problem: aluminium profiles, glazing and a skylight are a fabricator's niche. That may read as one of the source companies' real work, which the data rules and the code-transfer rule forbid. It also speaks less to general contractors.
    - Fix: confirm the numbers aren't from real data. Consider broader items (rebar, blockwork, MEP sleeves), or mix trades.

30. Small consistency points
    - day.tsx:80 and owners.tsx: the counts are consistent today (46 people = 18+12+9+7, 11 photos, 4 of 5 working sites, Sunday 29 Nov 2026 is correct, the UAE rests). Keep it that way by deriving every figure from sample.ts.
    - field-phone.tsx:11: the phone clock shows 17:42 (24-hour) while the copy uses 5:42 pm. That's acceptable for a phone status bar. Consider adding a "Sent 5:42 pm" state in the phone so it matches step 3.
    - products.ts:33 "Every photo keeps when and where it was taken": fine for photos, but don't extend it to people's locations (glossary "Words we avoid": monitor, track your team).
    - app/[product]/page.tsx:22: the meta title renders as "Klarable CRM: sales and quotes · Klarable" (Klarable twice). Fix: use `${p.short}` with the template, or set title.absolute.
    - copy.ts:16 META_TITLE says "contractors" while the descriptor says "construction, contracting and trading companies". Fine, but trading companies are dropped. Consider "Klarable: operations software for contractors and traders" (draft).

==================================================
SUGGESTED HOME ORDER, ONE IDEA PER SECTION
==================================================
1. Hero (character, headline, short sub-line, one button, three pills each with its status).
2. One working day (Field story; ends with the owner at home).
3. Before anyone asks (owner table, three points).
4. Products (three cards, shared sample data, each with its status).
5. How it starts (three steps).
6. Meet the crew (jobs tied to real features), or folded into Day.
7. Built one day at a time (founders, "built inside two working companies").
8. Questions (Arabic, signal, data, pricing, start with one site).
9. Closing (Talk to us, WhatsApp, email, reply time).
Footer: contact, legal, privacy and terms; remove "English only. Light only."

OPEN DECISIONS FOR OMAR
- Can CRM and Office be named and sold now? Update approved-copy.md and BRAND.md to match.
- Is the app in Arabic?
- Contact channels and address.
- Onboarding steps and timing.
- Pricing unit.
- Data storage location.
- The year the apps started in use.
- Real founder photos.
- Whether "On the record." can be used.
- The hero headline pick.
