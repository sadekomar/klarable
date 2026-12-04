# G7. How crafted B2B companies looked before they had proof

What well-made B2B companies put on their homepage when they had no
customers, logos or numbers yet. For each one: the H1, what stood in for
proof, the call to action, how the founders showed up, and what changed once
traction came. Then the patterns Klarable can use now, and the order to add
proof as it arrives.

Researched 4 Dec 2026.

## How this was researched, and the limits

- **The Wayback Machine still refused this machine** (web.archive.org
  connections closed by the egress proxy, archive.is / archive.ph /
  archive.today too; Archive-It answered only "rate limit reached").
  The Wayback availability API on archive.org did answer, so I could
  confirm *that* early snapshots exist (for example linear.app on
  18 Apr 2019, tryramp.com on 28 Feb 2020, raycast.com on 18 Mar 2020),
  but not read them.
- **Arquivo.pt worked.** Portugal's national web archive crawls many
  international sites. I listed captures with its CDX API, pulled the raw
  archived HTML, and for single-page apps rendered pages in headless Chrome
  or read the archived JavaScript bundle itself. Mercury's June 2019 site
  was a React app whose copy lives in the bundle; I read the copy straight
  out of the archived `main.b4ee0975.js` (3.7 MB). Every quote below marked
  "archived page" was read this way, not paraphrased from memory.
  Citation format: `https://arquivo.pt/wayback/<timestamp>/<url>`.
- **The shared web-search budget for this run was used up before this track
  started.** I could not search for interviews, agency case studies or
  Product Hunt pages. I fetched only URLs I knew or found linked from the
  companies' own sites. No claim rests on a source I did not open. Where I
  know something from memory but could not open a source, I say so or leave
  it out.
- **Gaps.** Not readable anywhere I could reach: Linear 2019 (Arquivo starts
  June 2021), Ramp 2019-20 (ramp.com then belonged to an unrelated video
  company; the fintech's early domain tryramp.com was never captured by
  Arquivo), Granola 2024 (Arquivo starts March 2025), Raycast 2020 (starts
  May 2021), Samsara 2016, and the true pre-traction years of the
  construction tools (Procore early 2000s, Fieldwire 2013-14, Raken 2014-15,
  ServiceTitan 2012-13). For those I use the earliest capture I could read
  plus the company's own launch writing.
- **Evidence ratings.** High: the archived page itself, or the company's
  own dated post. Medium: a first-party but later retelling (investor
  profile, interview). Low: inference from one capture.

## The one-paragraph read

Before proof, the best companies did not fake it and did not hide it. They
replaced customer proof with four things: **a sharp one-line promise, the
real product shown big, the founders by name with their track record, and a
small, honest door** ("Request Access", "Join our Alpha", "Open Account",
"Try it for a few meetings"). Investor and angel names were the most common
stand-in (Mercury, Raycast, Brex's press bar, Granola's quotes from
investors who used it). Several companies wrote opinionated, crafted copy
about *how* they build (Superhuman's 100ms rule, Raycast's privacy line,
Mercury's team page) so the craft itself became the proof. As soon as real
proof came, it went straight under the hero in a fixed order: named users,
then logos, then counts, then case studies, then content at scale. The
vertical construction tools, by the time any archive saw them, were all
proof (logo walls, named foremen, "450,000 jobsites"); their earlier,
proof-less pages are not archived where I could reach.

## Company by company

### 1. Mercury, June 2019 (banking for startups)

Archived page, high strength:
https://arquivo.pt/wayback/20190619221904/https://mercury.co/ (copy read
from the archived bundle
https://arquivo.pt/wayback/20190619221925/https://mercury.co/static/js/main.b4ee0975.js).
Mercury had launched about two months earlier.

- **H1:** "Banking built for startups". Subhead: "Mercury makes bank
  accounts that help tech companies scale." One button: "Open Account".
  Then a laptop screenshot of the real dashboard.
- **Feature block:** titled "Step into the year 2019" (a small joke at
  old banks). Six features, each one plain sentence: "Send money with three
  clicks by wire, check, or ACH." "Find any transaction you've ever made in
  seconds." Two of the six were honestly tagged **"coming soon"** (API
  access, integrations with Stripe and Gusto).
- **What stood in for proof:**
  - A small logo row, "Trusted by dynamic companies": six tiny startups
    (Audius, Golden, Datamode, Source, Rad AI, Memfault). Not famous. They
    used what they had.
  - **Investors as proof.** The About page had "Our investors: Funded by
    some of Silicon Valley's sharpest investors to drive our ecosystem
    forward." Logos (a16z, SV Angel, Quiet Ventures, L2 Ventures) plus about
    20 named angels with their company (Naval Ravikant, Elad Gil, Justin
    Kan, Howie Liu of Airtable, Max Mullen of Instacart, Jared Friedman of
    Y Combinator, "and more").
  - **Security spelled out in plain words** in the FAQ: bcrypt, TOTP
    two-factor "We never send authentication codes via insecure channels
    like SMS", yearly penetration tests, "Never storing your debit card
    number." Prices stated exactly ("Domestic wires cost $5 and
    international wires cost $35").
- **CTA:** "Open Account" in the hero; closing block "Join Mercury / Open
  an account right from your laptop / Get Started". No demo, no sales call.
- **Founders:** named on the About page with links, each with a playful
  "callsign" image. A team paragraph with real personality: "We like tea,
  reading, basketball, drawing pictures, climbing rocks, Monopoly Deal,
  Haskell ... checking restaurant health scores, and much more." Contact:
  "Send us an email at hello@mercury.co. We're always happy to chat or get
  feedback."
- **A value-first side project:** a page "Ready for your S19 YC Interview?
  Sign up for a 15-minute video mock interview with a YC alum", free, with
  the note "Sorry, we're full!" and one FAQ line: "What is Mercury? Mercury
  provides banking for startups." They helped their exact buyer with
  something useful, and put the product one line away.
- **What changed with traction:** today the blog is a large library of
  search-led guides ("The best payroll software for small businesses in
  2026", "How to register your LLC") plus founder interviews, seen on
  https://mercury.com/blog (high strength, observed today). Mercury's About
  page now cites a Forbes milestone ("more than $2 billion in deposits"
  within days of SVB's failure): https://mercury.com/about . Proof moved
  from angels to numbers and press; content moved from FAQ to SEO at scale.

**Lesson for Klarable:** small honest logos beat no logos; named backers
and advisers are a legitimate early proof; plain-word security and exact
prices read as trust; a free useful thing for the exact buyer is a real
acquisition play.

### 2. Attio, Dec 2019 to Jan 2022 (CRM)

Archived pages, high strength:
https://arquivo.pt/wayback/20191229072043/https://attio.com/ ,
https://arquivo.pt/wayback/20200320152428/https://attio.com/ ,
https://arquivo.pt/wayback/20210319231225/https://attio.com/ ,
https://arquivo.pt/wayback/20220127030237/https://attio.com/

- **H1 (2019):** "Your Relationships, Your Way". Subhead: "A fully
  customizable workspace for your team's relationships and workflows."
  By March 2020 "workspace" became "CRM": they sharpened the category word.
- **What stood in for proof (2019-20):** nothing but the product. Eight
  feature blocks, each with a real product screenshot ("An Attio table with
  relationships", "Quick search in Attio"). A badge: "Attio Alpha Program".
  The footer listed target industries (Agencies, Commercial Real Estate,
  Freelancers, Private Equity, Venture Capital), which is positioning, not
  proof.
- **CTA:** an email field repeated three times, ending "Join our Alpha
  users. Discover the power of your relationships." and "Join our exclusive
  Alpha program now." Confirmation: "We'll be in touch soon!"
- **Founders:** not on the homepage; an "About us" link.
- **Bridge proof (2021):** "Don't take our word for it." The wall was not
  customers. It was **anticipation**: tweets like "Looks promising,
  excited to see it in action!" and designer Steve Schoger's "Recently
  discovered this. Screenshots look great. Following along on Dribbble",
  plus one press quote (Capiche, Feb 2020). They designed in public on
  Dribbble and harvested the reactions.
- **What changed with traction:** 2021 added "Powering companies like"
  (Coca-Cola, Supercell, Sky, Upfront). Jan 2022 led with a banner "We've
  raised a $7.7m seed round led by Point Nine and Balderton Capital", H1
  became "The data-driven CRM for modern teams", and the tweet wall became
  real users' praise. Seed post: https://attio.com/blog/seed-round (high).

**Lesson:** you can run two years on product screenshots plus an honest
early-access door. Reactions from respected people in your field (even
"looks promising") work as bridge proof if they are real and dated.

### 3. Superhuman, March 2019 (email)

Archived page, high strength:
https://arquivo.pt/wayback/20190324193935/https://superhuman.com/
Superhuman was invite-only with a long waitlist at this point.

- **H1:** "The Fastest Email Experience Ever Made". CTA: **"Request
  Access"**, repeated about six times.
- **What stood in for proof:** craft, stated as principle. "The 100ms
  Rule: The creator of Gmail, Paul Buchheit, had a rule: every interaction
  should be faster than 100ms." "We repeatedly pored over every pixel."
  "On average, we all spend 3 hours a day in email." Plus four short quotes
  from named people with titles (CEO of CrunchBase, Head of Marketing at
  First Round, CEO of Eat24, CEO of Doctor On Demand).
- **Founders:** a "Meet the team" section with photos and track records:
  Rahul Vohra "Founded Rapportive ... acquired by LinkedIn"; Conrad Irwin
  "First engineer at Rapportive, then VP Engineering at BugSnag"; Vivek
  Sodera "Co-founded Rapleaf/LiveRamp, which was acquired by Acxiom for
  $310M."
- **The post-signup moment:** "Thank you, we can't wait to get you
  started! If you want to skip the wait, the fastest way is to be referred
  by someone already using Superhuman. Rahul Vohra, Founder & CEO. ps.
  please spread the word to be referred :)". The founder signs the
  confirmation.
- **Behind it:** Vohra's own account says they were "pre-launch", "actively
  avoiding" press and "deliberately choosing not to onboard more users"
  while they measured fit with 100-200 users: First Round Review,
  https://review.firstround.com/how-superhuman-built-an-engine-to-find-product-market-fit/
  (high strength, first-hand).

**Lesson:** a founders section with real track records is proof. Craft
written as a rule you keep ("100ms") is proof. A founder-signed
confirmation turns a form into a relationship.

### 4. Granola, May 2024 launch and March 2025 page (AI meeting notes)

- **Launch post** (high strength, first-party, 22 May 2024):
  https://www.granola.ai/blog/announcement . Title "Introducing Granola:
  the AI-powered notepad for meetings", by co-founder and CEO Chris
  Pedregal. No customer proof at all. The only credential: the founders'
  previous startup, Socratic, which used AI to help millions of students.
  CTA: "Try Granola for a few meetings today. It's free to get started."
- **Before launch** (high, first-party): "we avoided all launches, landing
  pages, and docs", "deliberately spent a long time pre-launch", "We
  targeted a small niche, and manually onboarded everyone", about 12
  months: https://www.granola.ai/blog/how-to-evolve-a-product
- **Page, March 2025** (archived, high):
  https://arquivo.pt/wayback/20250313183833/https://granola.ai/ . H1 "The
  AI notepad for people in back-to-back meetings". Banner "We just raised
  $20M". Proof: "Trusted by individuals at" a logo row (note the careful
  wording: *individuals at*, not "companies"), and quotes from investors who
  are also users (John Borthwick, Betaworks; Adriana Vitagliano,
  Firstminute). Same CTA as launch.
- **What changed:** in Feb 2026 Granola rebuilt its identity and admitted
  the first one was "thrown together in a few frantic days, and it showed";
  the old homepage made Granola look "like any other SaaS company". New:
  hand-drawn, "deliberately imperfect" logo, Quadrant slab serif, tone
  "approachable and optimistic, a bit rough around the edges, but sharp
  enough to feel like a serious tool":
  https://www.granola.ai/blog/a-new-look-for-granola (high).

**Lesson:** Granola got traction with a plain page because its buyers
could try it free in minutes. Klarable's buyer cannot self-serve a
construction rollout, so the page must carry more trust than Granola's
did. "Trusted by individuals at" is a precise, honest phrasing to borrow
later.

### 5. Raycast, Oct 2020 launch and May 2021 page (Mac launcher)

- **Launch post** (high, first-party, 29 Oct 2020):
  https://www.raycast.com/blog/hello-world . "Announcing our public beta,
  seed round and developer program." Proof: "thousands of developers have
  signed up for our waiting list" and a $2.7M seed led by Accel, with named
  angels (Charlie Cheever, Calvin French-Owen, Manik Gupta, Zach Holman, and
  Y Combinator). Closing line: "Thank you for being part of our journey."
- **Page, May 2021** (archived, high, still in beta):
  https://arquivo.pt/wayback/20210504182917/https://raycast.com/ . H1
  "Level up your productivity". Sub "Raycast lets you control your tools
  with a few keystrokes. It's designed to keep you focused." CTA
  "Download", tagged "v1.13.0, macOS 10.14+, Beta". Proof: the product
  itself, rebuilt as a live animated mock in HTML (dozens of layered
  image parts), integration logos of tools people already trust (GitHub,
  Jira, Linear, Zoom), a seed-round block, "Join our developer program",
  "Join our Slack community to shape the future", "Follow @raycastapp".
  A principle line: "No login is required to use Raycast. Everything is
  stored encrypted on your local disk."
- **What changed:** Nov 2021 Series A post claims "more than 100
  extensions" from the community and "thousands of developers and
  designers": https://www.raycast.com/blog/series-a (high).

**Lesson:** borrow trust from the tools your buyer already uses
(integration logos are not customer logos and are honest). A version
number and a "Beta" tag read as a living product. Invite people to shape
it.

### 6. Linear, 2019 (described) and June 2021 (archived)

- **2019** (medium, investor's retelling): founded January 2019. The
  founders first tweeted about the product with "no waitlist signup link",
  "just an announcement". Early users were "the founders' friends, people
  working at small tech startups". Sequoia's partner found them because
  people she trusted on Twitter were posting about Linear. Sequoia led the
  2019 seed and 2020 Series A:
  https://www.sequoiacap.com/article/linear-spotlight/ . Karri Saarinen:
  "Our goal was usually to figure out what was blocking us the most from
  getting more users on the product, and fixing things we heard from our
  beta users": https://www.lennysnewsletter.com/p/how-linear-builds-product
  (high, first-hand, partly paywalled). The 2019 page itself exists in the
  Wayback Machine (18 Apr 2019) but I could not read it.
- **June 2021** (archived, high, after Series A):
  https://arquivo.pt/wayback/20210625082357/https://linear.app/ . H1 "The
  issue tracking tool you'll enjoy using". Proof: "< 100ms Built for
  speed", a logo strip "Powering the next generation of companies", a wall
  of real tweets under "Loved by product people", and "Linear.fm", a podcast
  with customers ("Building with Linear since 2019/07"). Footer: "Linear -
  Designed in California". CTA "Sign up for free".

**Lesson:** the founders' public voice did the pre-launch work, not the
page. The first real proof Linear used was users' own words, dated, with
names. Content (podcast, Method pages) became proof later.

### 7. Retool, Dec 2018 (internal tools)

Archived page, high: https://arquivo.pt/wayback/20181203005432/https://tryretool.com/
(note the "try" domain; retool.com came later).

- **H1:** "Build custom internal tools, fast." Sub: "Custom internal tools
  have the same building blocks. Retool gives you those building blocks."
  CTA: "Sign up for free" and "Try now".
- **Proof:** three quotes from named people with titles but **no company
  names or logos** ("Engineers tell me it'll take a day, but it always takes
  a week. Retool gives me every tool I want, in just a few hours." Duncan
  Winter, Director of Product). The heavier proof was **worked examples**:
  seven demo tutorials each with a time ("Build a tool to approve beta
  signups, in just 5 minutes", "manage dog walkers ... in just 8 minutes").
- **What changed:** by June 2019 a "How Retool Works, 4 minutes" video and
  templates; later customer logos.

**Lesson:** concrete worked examples with a time attached ("in 5 minutes")
are proof you can make before you have customers. For Klarable: "a
finished daily report, in 4 minutes on site".

### 8. Brex, Oct 2018 (four months after launch)

Archived page, high: https://arquivo.pt/wayback/20181007060112/https://brex.com/

- **H1:** "Corporate Cards for Startups". Sub: "Online application, no
  personal guarantee, no security deposit required."
- **Proof:** a thin "Trusted By" row, a **press bar** (Fortune, Bloomberg,
  Forbes, WSJ, NYT, TechCrunch, VentureBeat), and a sharp claim: "80% of
  founders don't realize they are liable for their corporate card." An
  early-adopter offer in the top banner: transact before 15 Oct and "we'll
  waive the $5/user/month fee for your users in perpetuity."
- **What changed (May 2019):** H1 "The smartest corporate card in the
  room", reassurance under the button ("Signing up will not affect your
  credit score"):
  https://arquivo.pt/wayback/20190531032027/https://brex.com/

**Lesson:** a founding-customer offer with a deadline is a legitimate
early CTA. A plain-word reassurance under the button removes the first
fear.

### 9. Notion, March 2019 (after the 2018 relaunch)

Archived page (rendered), high:
https://arquivo.pt/wayback/20190330000725/https://www.notion.so/ .
Notion 1.0 (2016) was not captured where I could reach.

- **H1:** "All-in-one workspace". Sub: "Write, plan, collaborate, and get
  organized. Notion is all you need, in one tool."
- **Proof:** three quotes, each from a named person at a known team
  (Intercom, Slack's design team, a Wall Street Journal columnist). By
  January 2020 the quotes were upgraded to CEOs (Reddit's Steve Huffman,
  ZEIT's Guillermo Rauch):
  https://arquivo.pt/wayback/20200103034447/https://www.notion.so/
- **Structure worth stealing:** "Too many tools? Too much chaos?" then
  "Four tools in one" with each block saying what it **replaces**.

**Lesson:** name the mess you replace. For Klarable the mess is WhatsApp
photos, voice notes, Excel sheets and paper forms.

### 10. Pilot, Aug 2019 (bookkeeping for startups)

Archived page, high: https://arquivo.pt/wayback/20190831051904/https://pilot.com/

- **H1:** "Get Your Books Right With Pilot". CTA "Try It Now".
- **Proof:** quotes from named founders of small companies, a row of photos
  labelled "The experts at Pilot" (the human team shown as the product),
  and "Pilot is made by startup founders." By then it also had a logo row
  (Airtable, Lattice, Scale, OpenAI), so this is past traction.

**Lesson:** for a service-shaped product, show the people who do the work.
Klarable's equivalent is "Omar and Mohammed set you up on site".

### 11. ServiceTitan, May 2016 (home-services software)

Archived page, high: https://arquivo.pt/wayback/20160523042342/https://servicetitan.com/

- **H1:** "The world's best service companies run on ServiceTitan". CTA
  "See demo" plus a phone number in the header.
- **Proof:** a logo wall of trade businesses and trade associations
  (Nexstar, Service Roundtable), owner quotes with hard numbers ("helped
  grow my sales by 70%"), and video stories of named owners.
- **A crack in the polish:** the "Latest news" block shipped with lorem
  ipsum placeholder text. Even a company that went on to IPO had rough
  edges, but for Klarable this is exactly what must not ship.
- **Pre-traction:** the founders built it for their fathers' plumbing and
  contracting businesses; I know this from memory of the company's S-1 but
  could not open a source this run, so treat it as unverified.

**Lesson:** in trades, "See demo" plus a phone number is the norm, and
owners trust other owners and the trade associations they belong to.

### 12. Procore (May 2016), Fieldwire (June 2019), Raken (June 2019), Samsara (June 2019)

Archived pages, high:
https://arquivo.pt/wayback/20160522215721/https://procore.com/ ,
https://arquivo.pt/wayback/20190626105123/https://www.fieldwire.com/ ,
https://arquivo.pt/wayback/20190626144855/https://www.rakenapp.com/ ,
https://arquivo.pt/wayback/20190625060948/https://www.samsara.com/

All are past traction, so they show the *end state* Klarable is heading to:

- **Procore 2016:** "Request a Free Demo" everywhere, customer videos
  (Turner, Consigli), roadshows, webinars, eBooks ("Construction Software
  Buyer's Guide"). Content and events were the machine.
- **Fieldwire 2019:** H1 "Field management software for construction
  teams", proof line "Fieldwire powers over 450,000 jobsites worldwide",
  two CTAs "Get Started Free" and "Request Demo", quotes that name the
  person, role and firm size ("EllisDon (Canadian GC, $3B+ annual
  revenue)"), and project stories with money and place ("the $500m
  Moscone Center expansion").
- **Raken 2019:** H1 "Construction Daily Reports and Field Management",
  tagline **"Get in. Get it done. Get home."**, "Trusted by thousands of
  construction companies around the world." Quotes are about time and
  family: "They can get in, get their daily reports done, and go see their
  families." Raken's own origin line: it "surveyed hundreds of construction
  companies" before building: https://www.rakenapp.com/about (high).
- **Samsara 2019:** "5,000+ customers worldwide", ROI calculators, case
  studies that each lead with a place and a measured result ("ELD
  compliance for 645 drivers").

**Lesson:** the most direct comparable (Raken: daily reports) won on a
human promise about the site engineer's day, not on features. Klarable can
write that promise on day one; only the counts must wait.

### 13. Two more reference points

- **Stripe, Nov 2014** (archived, high):
  https://arquivo.pt/wayback/20141123221932/https://stripe.com/ . H1 "Web
  and mobile payments, built for developers." No logos at all on the
  homepage even then; the proof was the docs and the country list with
  honest "Beta" tags.
- **How B2B startups found first customers** (medium, curated first-hand
  quotes): personal network, going where customers are, and press, with the
  conclusion "Getting press is rarely the way to get started" and that the
  network is "even more important if you need to 'sell' your product":
  https://www.lennysnewsletter.com/p/how-todays-fastest-growing-b2b-businesses

## Summary table

| Company, date seen | H1 | Stand-in for proof | CTA | Founders shown | Evidence |
| --- | --- | --- | --- | --- | --- |
| Mercury, Jun 2019 | Banking built for startups | Investors and angels by name, tiny logo row, security in plain words, exact prices | Open Account | About page, names, callsigns, team personality | High |
| Attio, Dec 2019 | Your Relationships, Your Way | Product screenshots, Alpha badge, later anticipation tweets | Join our Alpha | Not on homepage | High |
| Superhuman, Mar 2019 | The Fastest Email Experience Ever Made | Craft rules (100ms), named execs' quotes, founder track records | Request Access | Photos and records; CEO signs the confirmation | High |
| Granola, May 2024 | AI-powered notepad for meetings | Founders' prior startup, later investor-users | Try it for a few meetings, free | CEO writes the launch post | High |
| Raycast, Oct 2020 / May 2021 | Level up your productivity | Waitlist size, seed and angels, integration logos, live product mock | Download (Beta) | In posts, avatars | High |
| Linear, 2019 / 2021 | The issue tracking tool you'll enjoy using | Founders' tweets, then users' tweets, then logos and podcast | Sign up for free | Public on Twitter | Medium / High |
| Retool, Dec 2018 | Build custom internal tools, fast. | Timed worked examples, quotes without logos | Sign up for free | No | High |
| Brex, Oct 2018 | Corporate Cards for Startups | Press bar, sharp stat, founding offer | Sign Up | No | High |
| Notion, Mar 2019 | All-in-one workspace | Named people at known teams, "replaces" blocks | Try it now | No | High |
| Pilot, Aug 2019 | Get Your Books Right With Pilot | Team photos as product, founder quotes | Try It Now | "Made by startup founders" | High |
| ServiceTitan, May 2016 | The world's best service companies run on ServiceTitan | Trade logos, owner numbers | See demo + phone | No | High |
| Raken, Jun 2019 | Construction Daily Reports and Field Management | Named people at big GCs (Hensel Phelps, Sundt, Swinerton), "thousands" | Get Started / Request Demo + phone | No | High |
| Fieldwire, Jun 2019 | Field management software for construction teams | 450,000 jobsites, firm-size quotes | Get Started Free / Request Demo | No | High |

## Patterns Klarable can use now (no proof required)

Each is something at least two of the companies above did before proof.

1. **Say what it is in the H1, in the buyer's words.** Every one of the 13
   names the category or the job in under eight words. Attio sharpened
   "workspace" to "CRM" within three months. For Klarable: name the daily
   site report and the owner's evening PDF, not a slogan.
2. **Show the real product, big, right under the H1.** Mercury's laptop
   shot, Attio's eight screenshots, Raycast's live HTML mock. For Klarable:
   the phone form on site and the clean PDF, with invented but realistic
   data (Egyptian project names, real trades, real units).
3. **Put the founders on the page with what they have done.** Superhuman
   and Mercury did this on the marketing site; Granola and Raycast did it in
   the launch post. Omar and Mohammed, photos, one line each of real
   background, and who will answer the email. This is the strongest proof
   Klarable has today.
4. **Write craft as rules you keep.** Superhuman's 100ms rule, Raycast's
   "no login is required", Mercury's "We never send authentication codes
   via insecure channels like SMS." Klarable versions: "Works with no
   signal on site; sends when it finds one." "Your data stays yours: every
   company's data is kept separate." "The PDF arrives by 8 pm, every day."
   Only promise what the product does.
5. **Use timed worked examples.** Retool's "in just 5 minutes". Klarable:
   a walkthrough of one real-looking day ("Manpower, 40 seconds. Photos, 1
   minute. Signature. Sent."). Time it honestly on the real product.
6. **Name the mess you replace.** Notion's "Replaces" blocks. Klarable:
   WhatsApp groups, voice notes, Excel sheets, paper forms, the 10 pm phone
   call.
7. **Make the door small and honest, and say what happens next.** Request
   Access, Join our Alpha, Open Account. For Klarable the door is "Book a
   30-minute demo" by email now. Under it, one line on what happens: "Omar
   or Mohammed replies within a day. We show it on a real report. No
   slides." Borrow Superhuman's founder-signed confirmation.
8. **Tag unfinished things honestly.** Mercury's "coming soon", Raycast's
   "Beta", Stripe's country "Beta" tags. For Klarable: CRM and office app
   marked as later; WhatsApp contact marked "coming".
9. **Offer founding-customer terms, honestly.** Brex's dated fee waiver.
   Klarable could offer first companies a set-up visit or founding terms,
   stated plainly. Do not show a price until there is one.
10. **Give something useful to the exact buyer.** Mercury's free mock YC
    interviews. Klarable: a free, good daily site report template (PDF and
    Excel, English first), or a short guide on running daily reports on
    Egyptian sites. It earns links and search traffic too.
11. **Borrow trust from tools the buyer already knows, honestly.** Raycast's
    integration logos. Only for real integrations or real formats (PDF,
    WhatsApp share, Excel export).
12. **Never ship placeholders.** ServiceTitan shipped lorem ipsum in 2016.
    For a two-founder brand selling trust, one broken block undoes the
    craft.

What not to copy: Granola's "plain SaaS" first page (its buyers could try
free in minutes; Klarable's cannot), and Linear's "no page, just tweets"
(construction owners in Egypt are not on Twitter; their trust runs through
people, WhatsApp, LinkedIn and referrals).

## The order to add proof as it arrives

Based on what these companies added first, second and third.

1. **Now: founders, backers and advisers.** Names, photos, one line of
   track record each. If Klarable has any named adviser from construction
   or any investor, add them with permission (Mercury's About page model).
2. **First pilots: named people, with permission.** One quote from a named
   site engineer or PM, with role and firm type, even before a logo is
   allowed ("PM, MEP contractor, New Cairo"). Notion and Retool did this.
   Granola's "Trusted by individuals at" shows how to word it honestly.
3. **First real artefact: a redacted real report.** With permission, one
   real daily report PDF with names blurred. For a reporting product this
   is stronger than a logo.
4. **Three to five companies: a small logo row, even if unknown.** Mercury
   used six tiny startups. Small, honest, labelled plainly.
5. **First measured result: one story with a place and a number.**
   Samsara's and Fieldwire's format: who, where, project size, what
   changed, measured ("Reports in by 7 pm on 28 of 30 days").
6. **Then counts.** Only once they are true and checked: projects, reports
   sent, site engineers using it. Raken's "thousands" came years in.
7. **Then content at scale and press.** Mercury's guide library, Procore's
   buyer guides, Linear's podcast. Press comes last, as Lenny's sources
   say.

## Getting found early: what first-hand sources support

Thin, because of the search limit. What I could verify:

- **Google:** a new site can take "a few weeks" to be noticed; sites with
  no inbound links may be missed; add the site to Search Console:
  https://developers.google.com/search/docs/fundamentals/get-on-google
  (high).
- **Google AI features:** to appear in AI Overviews and AI Mode a page must
  be indexed and snippet-eligible; "Structured data isn't required for
  generative AI search"; Google advises against mass pages written for AI:
  https://developers.google.com/search/docs/appearance/ai-features (high).
- **What the benchmarks did:** Mercury's useful side page and later guide
  library, Linear's Method pages and podcast, Attio's design-in-public on
  Dribbble, Raycast's public changelog and blog. All earned links and
  mentions by publishing useful, specific things. I found no first-hand
  account, in sources I could open, of how any of these ranked early, so I
  make no claim beyond what their pages show.

For Klarable this points to: one indexable page per real question a buyer
asks (what a daily site report must include, a free template, how the
evening PDF works), founders' names and roles on an About page, a Google
Business Profile, and earning a few real links from Egyptian construction
associations, partners and press. Do not mass-produce pages.

## Next steps for this track

- Re-run with search budget to find: Linear's and Ramp's own early
  launch posts, Product Hunt launch pages (Linear, Raycast, Attio,
  Granola), Fieldwire's and Raken's early press, ServiceTitan's S-1
  origin story, and agency case studies on early B2B ranking.
- Re-try the Wayback Machine for linear.app (Apr 2019), tryramp.com
  (Feb 2020), raycast.com (Mar 2020), samsara.com (Feb 2016),
  rakenapp.com (Dec 2015) and fieldwire.com (Jan 2016), whose captures
  exist but could not be read from this machine.
