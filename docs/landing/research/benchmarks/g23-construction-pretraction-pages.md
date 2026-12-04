# G23. Construction tools before and just after traction, against G7's 12 patterns

What construction software companies (PlanGrid, Raken, Fieldwire,
Buildertrend, Fonn) put on their pages early on, and what Granola and Linear
did at launch. For each: hero headline, subhead, product visual, proof
stand-ins, CTA, pricing, founder presence. Then which of G7's 12 patterns
hold for construction buyers, who are sceptical, and what to change in the
T3 9-section plan.

Researched 4 Dec 2026. Follows G7 (`g7-pretraction-launch-pages.md`) and
G16 (`g16-granola-pretraction-craft.md`).

## How this was researched, and the limits

Read this first. It changes how much weight the findings can carry.

- **Archives, tested once each as asked.**
  - web.archive.org: connection reset by peer (curl error 35). Not usable.
  - archive.ph: connection reset by peer. Not usable.
  - Arquivo.pt: answered (HTTP 200). Its CDX index was usable, with retries
    on some resets.
  - Extra, not required: UK Web Archive replay answered but serves a
    JavaScript viewer only; the Memento aggregator does not resolve here.
- **What Arquivo holds for the targets.** Earliest readable captures:
  PlanGrid **18 May 2016** (redirect to `/en`, readable), Raken 26 Jun 2019,
  Fieldwire 26 Jun 2019 (a 2018 capture is only a redirect), Buildertrend
  20 Jun 2019, Fonn 9 Oct 2025 (just before it became Access Fonn), Linear
  25 Jun 2021, Granola 13 Mar 2025. Nothing for Opteam under opteam.com,
  .io, .dk or .co.uk, and opteam.com does not resolve from this session.
  So the true pre-traction years asked for (PlanGrid 2012-14, Fieldwire
  2014-16, Raken 2015-17, Buildertrend's early years, Fonn early, Granola's
  2024 page, Linear's 2019 page) **are not in any archive I could reach.**
- **Web search: zero of 20 calls ran.** The shared search budget for this
  workflow turn (200 calls across all agents) was already used up when this
  track started. I did not route around it. Instead I fetched URLs I knew
  or found linked from first-party pages: Wikipedia's PlanGrid citations
  led me to the 2012 TechCrunch articles, Raken's press page led me to a
  2019 article by its founder, and so on. Product Hunt pages were readable
  through WebFetch for launch lists, not maker comments.
- **What this means.** PlanGrid has real launch-year evidence (2012 press,
  2016 page). Raken has a founder's own words. Fieldwire, Buildertrend and
  Fonn are seen only after traction, so they show what construction pages
  converge on, not what they did on day one. Opteam is not covered at all.
  Granola and Linear rest on first-party launch posts (also in G7 and G16).
- **Evidence ratings.** High: the archived page or the company's own dated
  text, read in raw HTML by me. Medium: dated press written from a founder
  interview. Low: inference from one capture, or my memory (flagged).
- **Every quote below was read in the source.** Archived pages were pulled
  as raw HTML from Arquivo (`id_` replay) and turned into text with a small
  script, so the copy is verbatim. Press quotes come through WebFetch's
  extraction, which quotes the page; treat exact punctuation there as
  medium.

## The short read

Construction pages differ from the Granola and Linear school in five ways,
and all five matter for a sceptical field buyer:

1. **They say "construction" in the first line, every time.** No slogan
   heroes, apart from PlanGrid's "Build with confidence", whose page title
   still said "the construction app that works for you".
2. **They talk to two people at once: the field and the office.** Raken:
   "Simple daily reports from the field." then "Clear, valuable insights
   for the office". PlanGrid 2019: "Field tested, office approved."
   Fieldwire: "from each foreman to the project manager". Raken's founder
   wrote that software pushed down from the office fails because "The
   field doesn't feel heard or respected by the office."
3. **They put a phone number in the header.** PlanGrid, Raken and
   Buildertrend all did, next to "Request Demo" or "Get Started".
4. **They borrowed trust from construction authorities, not tech
   celebrities.** PlanGrid's seed named the Director of Stanford's
   Construction Engineering department and a building-sector fund.
   Fieldwire listed a Stanford construction professor and a hospital
   owner's construction lead as advisers, and Hilti and Brick & Mortar
   (Darren Bechtel) on the board.
5. **They wrote site-proof rules, not taste rules.** Offline work
   ("so you can build, even in Timbuktu"), no training ("Adopt with no
   training by the project team"), pricing that does not creep per user.
   These answer the field's real fears: no signal, no time, and a bill
   that grows.

The founders' own site background was the lead in early press (PlanGrid's
CEO "comes from a construction background himself"; Raken's founder "grew
up working on his father's construction sites"), but none of these
companies put the founders on the homepage. Klarable has to, because it has
nothing else yet, but it should frame them the construction way: who has
stood on a site, and who you will talk to.

## Company by company

### 1. PlanGrid (blueprints on iPad). Launch 2012, page May 2016

**Launch-year press** (medium, dated press from founder interviews):

- TechCrunch, Ingrid Lunden, 2 Mar 2012,
  https://techcrunch.com/2012/03/02/plangrid-builds-a-new-market-for-the-ipad-the-construction-industry/ .
  Four co-founders. CEO Ryan Sutton-Gee "comes from a construction
  background himself"; COO Tracy Young also worked in construction; the CTO
  came from Pixar. **Pricing was public from launch:** a free version with
  a low page count, and paid plans at $19.99 or $49.99 a month for 550 or
  5,000 sheets. No customers named. The proof was a field behaviour: "We're
  a big enough solution to the problem they are facing that they're buying
  those tablets to use the app."
- TechCrunch, Ryan Sutton-Gee (guest post), 11 Mar 2012,
  https://techcrunch.com/2012/03/11/tablets-will-transform-construction/ .
  The founder wrote the category argument himself: "The first thing that
  will disappear is paper." and "the poor guys in the field have, by many
  estimates, gotten worse and worse."
- TechCrunch, 29 May 2012, seed round,
  https://techcrunch.com/2012/05/29/plangrid-ipad-construction-seed-funding-bo/ .
  Investors named include Sam Altman, Paul Buchheit, Matt Cutts, **"Ray
  Levitt, Director of Stanford's Construction Engineering department"** and
  **"Navitas Capital, a building-sector-focused firm"**, plus Box, 500
  Startups and YC. Traction claim: "over 2,900 construction projects
  worldwide". A cost line in the buyer's money: "for every $1,000,000 in
  building costs, there are $3,500 of printing costs."
- TechCrunch, 14 Sep 2012,
  https://techcrunch.com/2012/09/14/yc-alum-plangrid-launches-2-0-iphone/ .
  Customers still unnamed, described by project type: "a brand new
  California hospital" and "a major urban center's new transit complex".
- YC Q&A with Tracy Young (undated, first-party),
  https://www.ycombinator.com/blog/qa-with-tracy-young-ceo-and-cofounder-of-plangrid/ :
  "We wanted to build software that would help us as construction
  engineers in the field."

**Archived homepage, 18 May 2016** (high, four years in):
https://arquivo.pt/wayback/20160518165318/http://www.plangrid.com/en

- Title: "PlanGrid — the construction app that works for you."
- H1: **"Build with confidence"**. No subhead.
- Visual: an iPad hero image (`landing-hero-ipad`) with a play button,
  "WATCH THE VIDEO". Then twelve features, each with its own illustration.
- CTAs: "Get Started For Free" (header), "Sign Up for Free!", and at the
  end "Try PlanGrid for free", "Straightforward pricing: no contracts, no
  gimmicks." and **"Or call our friendly staff: 415-963-4088"**.
- Proof: app store badges with review counts, "Download on the App Store
  (2,605)", "Get it on Google Play (1,554)"; a "Customer Proven" logo image;
  "Thousands of companies trust PlanGrid".
- Site-proof rules, in a playful voice: "Fastest Plan Viewer In The
  Milkyway. Life's too short to be using slow PDF viewers." / "Work online
  or offline, PlanGrid synchronizes all of your markups and documents so
  you can build, even in Timbuktu." / "PlanGrid protects your data through
  AES-256 bit end-to-end encryption." / "we've shipped 20 updates in the
  last year for free." / "Work with your team like you're all standing in
  the same project trailer."
- Unfinished things tagged: "Download for Windows Beta now available".
- Founders: not on the homepage. "Our Team" in the footer.

**Archived homepage, 20 Jan 2019** (high, after Autodesk bought it):
https://arquivo.pt/wayback/20190120053256/https://www.plangrid.com/ .
H1s "Build better, together" and **"Field tested, office approved."**
Proof: "Trusted by the industry's biggest contractors, owners, and
architects:" and a named Senior Project Manager on video. An Arabic
language option was in the footer.

**Read:** before customers, PlanGrid's proof was (a) founders from
construction, (b) a construction academic and a building-sector fund among
the backers, (c) public prices, (d) a field behaviour (people buying iPads
for it), (e) projects described by type, not name. Its page voice was
playful ("Milkyway", "Timbuktu") but every joke was about a site fear:
slow plans, no signal, old drawings.

### 2. Raken (daily reports). Founded about 2014, page June 2019

- **No page before 2019 is reachable.** Raken's press page starts at Aug
  2019: https://www.rakenapp.com/press . The footer of the current site
  reads "© 2014 - 2026 Raken" (low strength for a founding year).
- **Founder, in his own words** (high, first-party, 4 Jun 2019): Kyle
  Slager, "founder and CEO of Raken", in The Boss Magazine,
  https://thebossmagazine.com/article/software-rollout/ . His bio: he
  "grew up working on his father's construction sites, and that experience
  was the inspiration behind Raken." On adoption: "resistance from the
  front lines will significantly slow down the adoption process", tools
  imposed from the office fail because "The field doesn't feel heard or
  respected by the office", "Eventually, the team stops using it or
  reverts to previous processes", and the fix is to "start with the boots
  on the ground, and let the end-user lead the way", piloting on one or two
  projects first.
- **Origin** (high, first-party, current page): "Raken began with a common
  problem: the disconnect between the field and office." "We surveyed
  hundreds of construction companies" and found "Very few software options
  could help without hours of training or experience."
  https://www.rakenapp.com/about
- **Archived homepage, 26 Jun 2019** (high):
  https://arquivo.pt/wayback/20190626144855/https://www.rakenapp.com/
  - H1: **"Construction Daily Reports and Field Management"**
  - Tagline: **"Get in. Get it done. Get home."**
  - Two-audience blocks: "Simple daily reports from the field. With Raken,
    you spend less time producing reports and more time completing
    projects" then "Clear, valuable insights for the office".
  - CTAs: "Get Started" and "Request Demo"; phone **866-438-0646** in the
    header.
  - Proof: "Trusted by thousands of construction companies around the
    world." Named people at named firms: "Rich DeLacey, Hensel Phelps: 'The
    amount of time Raken saves our guys really contributes to their quality
    of life. They can get in, get their daily reports done, and go see their
    families.'"
  - Useful content: a library of Toolbox Talks, eBooks, webinars.
  - Founders: not on the homepage.
- **Later claim** (medium, own press release, 19 Dec 2019): founder quote
  "creating an app that is easier to use than anything else out there", and
  "#1 for usability" in a G2 report:
  https://www.prnewswire.com/news-releases/raken-ranked-first-for-usability-in-g2-construction-management-industry-report-300977611.html

**Read:** Raken's whole message, even at traction, is the field user's
evening. The founder's argument is that adoption is won or lost with the
person filling the report, not the owner who pays. For Klarable that means
the site engineer must feel respected on the page the owner reads.

### 3. Fieldwire (field management). Founded 2013, pages 2019 and 2021

- **No page before 2019.** Its about page says "We have served the North
  American market since 2013" (high, archived 20 Sep 2021):
  https://arquivo.pt/wayback/20210920022244/https://www.fieldwire.com/about-us/
- **Who it borrowed trust from** (same page): founders Yves Frinault and
  Javed Singha by name; board seats for **Hilti** and **Brick & Mortar
  (Darren Bechtel)**; advisers **"Martin Fischer, Stanford University"**
  and **"James Pease, UCSF Medical Center"**. Projects listed by money and
  builder: "Moscone Center Expansion, Webcor – $500 million".
- **Archived homepage, 26 Jun 2019** (high):
  https://arquivo.pt/wayback/20190626105123/https://www.fieldwire.com/
  - H1: **"Field management software for construction teams"**
  - Proof line under it: "Fieldwire powers over 450,000 jobsites worldwide"
  - Second H1: "The hub for jobsite coordination", sub "the entire project
    team — from each foreman to the project manager — comes together".
  - CTAs: "Request Demo", "Get started now", app badges, "Windows (beta)".
  - Rules that answer field fears, under "Why Fieldwire": **"Set up in
    minutes. Adopt with no training by the project team."** and
    **"Transparent pricing. All paid Fieldwire plans include both unlimited
    sheets and unlimited projects so that your price per user won't
    increase no matter how much you use the platform."**
  - Reduce risk: "Capture as-built project information to create an
    indisputable record of work performed."
  - Quotes with role and firm size: "Mike Armstrong, Assistant PM, EllisDon
    (Canadian GC, $3B+ annual revenue)"; "Phil Blake, Senior PM, Colt
    Builders (large national framing contractor)".

**Read:** where firm names cannot carry weight, Fieldwire describes the
firm in brackets (type and size). Klarable can use that format for its
first pilot quote without a logo. "An indisputable record of work
performed" is the same idea as T3's "the report is written for a fight that
hasn't happened yet".

### 4. Buildertrend (home builders). Early years not reachable, page June 2019

- Early history: the about page now returns 404, Wikipedia has no article,
  Arquivo starts in 2019. From memory only (low, not verified): founded in
  Omaha in the mid-2000s by people close to home building. I do not rely
  on this.
- **Archived homepage, 20 Jun 2019** (high):
  https://arquivo.pt/wayback/20190620010544/https://buildertrend.com/
  - H1: **"CONSTRUCTION PROJECT MANAGEMENT AT YOUR FINGERTIPS"**
  - Sub: "Buildertrend brings your whole building world together in one
    powerful system."
  - CTAs: **"Try it Risk Free"**, "Schedule a Demo", "Live Demo", phone
    1 (888) 415-7128. Pricing linked in the nav.
  - Name the mess: **"Step away from the pen & paper."**
  - Quotes with person, firm and town: "Evan Nichols, Percario General
    Contractors, Roselle, NJ: '[Buildertrend] has paid for itself 10 times
    over'".
  - Playful voice: "Save so much time you'll be glad you have a hobby."
  - **A warning:** the archived HTML shows three counters with the raw
    value "99999999999" under "Dollar value of projects completed",
    "Clients using Buildertrend" and "Projects completed". The numbers
    were filled in by JavaScript; anything that reads the HTML without
    running the script (an archive, some crawlers, a slow phone) sees
    junk. This is G7's pattern 12 (no placeholders) in a new form.

### 5. Fonn (Norwegian site management app). Early years not reachable, page Oct 2025

- Arquivo's only fonn.com capture is 9 Oct 2025; fonn.com now redirects to
  "Access Fonn" at The Access Group (current page, high):
  https://www.theaccessgroup.com/en-gb/construction/products/fonn/
- **Archived homepage, 9 Oct 2025** (high, well after traction):
  https://arquivo.pt/wayback/20251009123759/https://fonn.com/
  - H1: **"Built for construction projects. Made for mobile. Onboard in
    hours."**
  - Sub: "For construction professionals who are tired of disjointed
    communications and missing documentation. Unlike generic project
    tools, we put everything your team needs in the palm of their hands."
  - CTA: **"60-second Interactive demo"**.
  - Name the mess as a before/after list: "Constant site visits to check
    progress", "Missing documentation and scattered updates", "Unsure who's
    on site", "No clear proof of completed work", then "After Fonn".
  - Proof: "Helping deliver 100,000+ construction projects on time and in
    budget", case results ("Cut site visits by 50%"), "Project teams
    adopted the platform within three weeks".
  - Pricing principle after acquisition: "priced as a flat annual fee - not
    per user, per subcontractor, or per project."
- **Read:** the H1 is three short claims, two of them about the field's
  fears (mobile, onboarding time). The interactive demo is a door for a
  buyer who will not sign up cold.

### 6. Opteam

Not covered. No captures on Arquivo under any domain I tried, the host does
not resolve from this session, and search was unavailable. I make no claim.

### 7. Granola, 22 May 2024 launch (for contrast)

- Launch post (high, first-party): "Introducing Granola: the AI-powered
  notepad for meetings", Chris Pedregal, Cofounder & CEO, 22 May 2024,
  https://www.granola.ai/blog/announcement . Credential: "At our previous
  startup, Socratic, we used AI to help millions of students learn." Visual:
  a demo video and a screenshot showing whose words are whose ("text
  colored depending on whether it's from you or AI"). A headshot of the CEO.
  CTA: "Try Granola for a few meetings today. It's free to get started."
- Product Hunt (high for date and tagline), launched 22 May 2024, tagline
  **"The AI notepad for people in back-to-back meetings"**:
  https://www.producthunt.com/products/granola/launches/granola . Maker
  comments not readable.
- The 2024 homepage itself is not archived anywhere I could reach. The
  first readable page is March 2025 (see G7).
- Pricing: "free to get started"; no price on the launch post.

### 8. Linear, 2019 (for contrast)

- The April 2019 page is not readable (Wayback refused; Arquivo starts June
  2021). Product Hunt lists no 2019 launch:
  https://www.producthunt.com/products/linear
- G16 read the 21 Nov 2019 seed post (high): proof was the founders'
  past companies ("Uber, Airbnb, and Coinbase"), waitlist size, small named
  customers, and named angels; CTA "sign up for the waitlist". The waitlist
  asked six questions and the team "handpicked founders of small companies
  with pet peeves we were already addressing":
  https://linear.app/now/rethinking-the-startup-mvp-building-a-competitive-product

## Summary table

| Company, date seen | Hero headline | Subhead | Product visual | Proof stand-in | CTA | Price shown | Founders | Strength |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PlanGrid, 2012 press | (press) "blueprints on iPad" | n/a | iPad app | Founders from construction; Stanford construction director and building fund as backers; field users buying iPads | Download, free tier | Yes, $19.99 / $49.99 a month | In press, by name and background | Medium |
| PlanGrid, May 2016 | Build with confidence | none (title: "the construction app that works for you") | iPad hero plus video | App-store review counts, "Customer Proven" logos, offline and encryption rules | Get Started For Free; phone | Pricing page, "no contracts, no gimmicks" | Footer link only | High |
| Raken, Jun 2019 | Construction Daily Reports and Field Management | Get in. Get it done. Get home. | Phone and dashboard screenshots | "Thousands", named people at named GCs | Get Started / Request Demo; phone | No | No (founder writes in press) | High |
| Fieldwire, Jun 2019 | Field management software for construction teams | Fieldwire powers over 450,000 jobsites worldwide | Device shots | Counts, quotes with firm type and size, $ projects; construction advisers on About | Request Demo / Get started; app badges | Principle: price per user won't rise | About page, names | High |
| Buildertrend, Jun 2019 | Construction project management at your fingertips | Your whole building world in one system | App screens | Quotes with town; counters (broken without JS) | Try it Risk Free / Schedule a Demo; phone | Nav link | No | High |
| Fonn, Oct 2025 | Built for construction projects. Made for mobile. Onboard in hours. | For professionals tired of disjointed communications | Phone app | Before/after list, case results, adoption time | 60-second Interactive demo | Later: flat annual fee, not per user | No | High |
| Granola, May 2024 | The AI notepad for people in back-to-back meetings (PH) | n/a | Video, whose-words screenshot | Founders' previous startup | Try it for a few meetings, free | Free start | CEO writes launch post, headshot | High |
| Linear, 2019 | not readable | n/a | n/a | Founders' past companies, waitlist, small customers, angels | Join the waitlist | No | Public on Twitter, posts | Medium |

## G7's 12 patterns, tested against construction

Verdict key: **Holds** (construction pages do it too), **Holds, stronger**
(construction pages lean on it more than tech pages), **Changes** (the
construction version is different), **Weak** (no construction evidence).

| # | G7 pattern | Verdict | Construction evidence |
| --- | --- | --- | --- |
| 1 | Say what it is in the H1, in the buyer's words | **Holds, stronger** | Raken, Fieldwire, Buildertrend, Fonn all put "construction" in the H1; PlanGrid put it in the title. Add: use the trade's own noun ("daily reports", "jobsite", "field"). |
| 2 | Show the real product, big | **Holds** | PlanGrid's iPad hero and video, Raken's phone and dashboard pair, Fonn's phone. Construction pages show the **field screen and the office screen together**. |
| 3 | Founders on the page with their record | **Changes** | No construction homepage did it. The founders' **site background** led the press instead (PlanGrid 2012, Raken's founder). For Klarable: keep founders on the page (nothing else carries trust yet), but say what ties them to sites and that they answer the demo request themselves. |
| 4 | Craft as rules you keep | **Holds, stronger** | Offline ("even in Timbuktu"), encryption, "Adopt with no training", "price per user won't increase", "Onboard in hours". Construction rules are about **signal, time, training and cost creep**, not taste. |
| 5 | Timed worked examples | **Holds** | "Set up in minutes", "Onboard in hours", "60-second Interactive demo", "adopted the platform within three weeks", and Raken's "Get in. Get it done. Get home." |
| 6 | Name the mess you replace | **Holds, stronger** | "Step away from the pen & paper.", Fonn's before/after list, PlanGrid's "Never build off outdated drawings again." |
| 7 | Small honest door, say what happens next | **Changes** | Construction pages pair a demo with a **phone number** and a **low-risk second door** ("Try it Risk Free", "Get Started For Free", "60-second Interactive demo", "Watch the video"). None said what happens after the demo request; that gap is Klarable's to fill. |
| 8 | Tag unfinished things honestly | **Holds** | "Windows Beta now available" (PlanGrid), "Windows (beta)" (Fieldwire). |
| 9 | Founding-customer terms | **Weak**, but a related one holds | No construction founding offers seen. What did appear: **public prices or a plain pricing principle** (PlanGrid's 2012 prices, "no contracts, no gimmicks", Fieldwire's per-user line, Fonn's flat fee). Klarable has no price; a true principle is the honest stand-in. |
| 10 | Give something useful to the exact buyer | **Holds** | Raken's Toolbox Talks library and eBooks, Fieldwire's blog, Procore's buyer guides (G7). |
| 11 | Borrow trust from tools the buyer knows | **Holds, and widens** | Box and Dropbox integrations, App Store review counts. Wider construction version: **construction authorities as backers or advisers** (Stanford construction faculty, Hilti, a building-sector fund, a hospital owner's construction lead). |
| 12 | Never ship placeholders | **Holds, new failure mode** | Buildertrend's counters read "99999999999" without JavaScript. Render real values in the HTML. |

**New patterns seen only in construction pages:**

- **N1. Two audiences, two lines.** One line for the person who fills it
  in, one for the person who reads it (Raken, PlanGrid 2019, Fieldwire).
  Strength: high (three archived pages plus Raken's founder on why).
- **N2. A phone number in the header.** PlanGrid, Raken, Buildertrend.
  Strength: high that they did it; no evidence here on whether it lifts
  bookings.
- **N3. Describe a firm or project by type, size and place when you cannot
  name it.** PlanGrid 2012 ("a brand new California hospital"), Fieldwire
  ("Canadian GC, $3B+ annual revenue"). Strength: high.
- **N4. The record as protection.** Fieldwire: "an indisputable record of
  work performed." Fonn: "No clear proof of completed work" as a pain.
  Matches T3 insight 3. Strength: high.
- **N5. Pilot small.** Raken's founder: pilot on one or two projects and
  let the field lead. Strength: medium (one founder's article, not a page).

**What not to copy for construction:** Granola's free-trial door and
Linear's "no page, just tweets". Both relied on buyers who can try software
alone in minutes. A construction owner cannot roll out daily reports to
site engineers alone, and Raken's founder says the field decides if it
sticks. This agrees with G7.

## Concrete changes to the T3 9-section plan

The T3 plan is in `docs/landing/research/taste/t3-brand-concept.md`,
section 5. These changes keep its concept (the wall, Sky block for today,
the crew) and change what the page says and proves, and in what order.
Anything marked "only if true" needs Omar's check before it ships.

### Hero (section 1)

1. **H1 names the category and the trade.** Keep it plain and put the
   words a buyer would search. Options to test:
   - "Daily site reports for construction teams, on your phone by evening."
   - Keep T3's draft "Every site's daily report, on your phone by evening."
     but then the subhead must say "construction" in its first words.
2. **Subhead speaks to both people (N1).** One clause for the site
   engineer, one for the owner. Example: "Your site engineer fills in the
   day on a phone. You get a clean PDF every evening and see every site in
   one place." Timing ("in X minutes") only after timing it on the real
   product (pattern 5).
3. **Product first, wall second.** Every construction hero showed the
   device. Put the phone form and the evening PDF together in the hero, as
   the main visual. Run the wall and the Closer's Sky block along the
   bottom as T3 describes, but they support the product shot, they do not
   replace it. A visitor who sees only blocks and a mascot will not know
   this is construction software in five seconds.
4. **A rule strip right under the hero (pattern 4, stronger).** Three short
   rules that answer field fears, only if true: "Works with no signal;
   sends when it finds one." / "No training for your engineers." / "The
   PDF arrives every evening." This is the construction version of
   Superhuman's 100ms rule.
5. **One founder line in the hero area (pattern 3, changed).** Small,
   under the CTA: "Built by Omar Sadek and Mohammed Shoukry. You'll talk to
   us, not a sales team." Add a site tie only if true and allowed (see
   question 3 below).

### CTA

1. **Primary stays "Book a 30-minute demo"** (email now). Under it, say
   what happens next, which no construction page did: "Omar or Mohammed
   replies within a day. We show it on a real-looking report, then set it
   up on one of your sites." (only if true).
2. **Add a low-risk second door (pattern 7, changed).** Construction pages
   always offered one. Klarable cannot offer "Get started free", so use a
   real artefact: **"See a sample report (PDF)"**, with invented data, a
   download that shows the end product in two seconds. Later, an
   interactive demo like Fonn's "60-second Interactive demo".
3. **Header: "Book a demo" plus a direct line (N2).** Email now; a phone or
   WhatsApp number as soon as one is staffed. Tag WhatsApp "coming" until
   then (pattern 8).
4. **Pilot framing in the finale (N5).** T3's "See it on your own sites."
   is right. Add one line: "Start with one site." It matches how Raken's
   founder says field rollouts succeed.
5. **Pricing:** no price (none exists). If Omar settles a true principle
   (for example per company, not per user), state it once near the CTA;
   PlanGrid and Fieldwire used this as a trust device.

### Proof order on the page, before customers

Change the order so trust builds in the first two screens, not in section 8:

| Order | Where | Proof | Source pattern |
| --- | --- | --- | --- |
| 1 | Hero | Category in H1, product shot, two-audience subhead | 1, 2, N1 |
| 2 | Under hero | Three site rules | 4 |
| 3 | Hero / under CTA | Founder line and what happens after booking | 3, 7 |
| 4 | Start of section 2 | Name the mess: WhatsApp groups, voice notes, Excel, paper, the 10 pm call | 6 |
| 5 | Sections 2 to 5 | The product itself: one day on site, Sent, owner view, the PDF (with the sample download) | 2, 5 |
| 6 | Section 6, "the record" | Say plainly the record protects you in a dispute | N4 |
| 7 | Section 8, founders | Full founders block; any construction advisers here, named, with permission | 3, 11 |
| 8 | Footer area | One useful free thing, for example a daily site report template | 10 |

Two specific moves inside the 9 sections:

- **Reserve a proof slot right under the hero, empty for now.** When it
  fills, the order is: (1) one named site engineer or PM quote, with role
  and firm described by type, size and place (N3, Fieldwire's bracket
  format), (2) a redacted real report, (3) one project story with a place
  and a number, (4) counts, checked. Do not ship the slot until (1) exists.
  This matches G7's proof order; construction pages confirm the firm-type
  format for (1).
- **Section 7, "Meet the crew."**: keep it, but not before the owner view
  and the PDF. Construction pages that went playful (PlanGrid's
  "Milkyway", Buildertrend's "hobby" line) did it inside product claims,
  never as a separate story ahead of them. T3 already places it at 7,
  which is right.

### Build rule

- **Render every number in the HTML (pattern 12, new failure mode).** If
  the "214 days" count wall or any counter animates, the final value must
  be in the server-rendered markup, so crawlers, archives and slow phones
  never see a placeholder. Buildertrend's archived "99999999999" shows the
  risk.

## Questions for Omar

1. Is there a staffed phone or WhatsApp number we can put in the header,
   or do we tag WhatsApp "coming"?
2. Which site rules are true today: offline capture, no training, PDF by a
   set time?
3. What ties the founders to construction sites that we may say in public?
   The repo rules forbid using Alunaut or Argonaut names in Klarable
   material until the code transfer is signed, so any mention of where the
   product idea came from needs your call.
4. Can we approach one or two named construction advisers (an Egyptian
   contractor, a university construction department)? In construction this
   is the strongest pre-customer trust device seen here (PlanGrid,
   Fieldwire).
5. Is there a pricing principle you are willing to state?

## What remains for this track

- Re-run with search budget: Raken 2015-17 press (San Diego business
  press, Kyle Slager interviews), Fieldwire 2014 launch coverage, Fonn's
  early Norwegian pages, Buildertrend's origin, Opteam (which company is
  meant, and its domain).
- The Wayback Machine still refuses this machine. Its captures of
  rakenapp.com and fieldwire.com from 2015-16 exist (G7 confirmed via the
  availability API) but cannot be opened.
- The Raken founder's Authority Magazine interview on building a
  "trusted and believable brand" returned 403:
  https://medium.com/authority-magazine/5-things-you-should-do-to-build-a-trusted-and-believable-brand-with-kyle-slager-bf67e5555b86
  It is the most relevant unread source.

## Sources

Archived pages (Arquivo.pt, read as raw HTML):
- https://arquivo.pt/wayback/20160518165318/http://www.plangrid.com/en
- https://arquivo.pt/wayback/20190120053256/https://www.plangrid.com/
- https://arquivo.pt/wayback/20190626144855/https://www.rakenapp.com/
- https://arquivo.pt/wayback/20190626105123/https://www.fieldwire.com/
- https://arquivo.pt/wayback/20210920022244/https://www.fieldwire.com/about-us/
- https://arquivo.pt/wayback/20190620010544/https://buildertrend.com/
- https://arquivo.pt/wayback/20251009123759/https://fonn.com/

Press and first-party:
- https://techcrunch.com/2012/03/02/plangrid-builds-a-new-market-for-the-ipad-the-construction-industry/
- https://techcrunch.com/2012/03/11/tablets-will-transform-construction/
- https://techcrunch.com/2012/05/29/plangrid-ipad-construction-seed-funding-bo/
- https://techcrunch.com/2012/09/14/yc-alum-plangrid-launches-2-0-iphone/
- https://www.ycombinator.com/blog/qa-with-tracy-young-ceo-and-cofounder-of-plangrid/
- https://en.wikipedia.org/wiki/PlanGrid (used only to find the 2012 articles)
- https://www.rakenapp.com/about
- https://www.rakenapp.com/press
- https://thebossmagazine.com/article/software-rollout/
- https://www.prnewswire.com/news-releases/raken-ranked-first-for-usability-in-g2-construction-management-industry-report-300977611.html
- https://www.theaccessgroup.com/en-gb/construction/products/fonn/
- https://www.granola.ai/blog/announcement
- https://www.producthunt.com/products/granola/launches/granola
- https://www.producthunt.com/products/linear
- https://linear.app/now/rethinking-the-startup-mvp-building-a-competitive-product (via G16)
