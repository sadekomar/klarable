# B4. Teardown: ramp.com, mercury.com, stripe.com, brex.com

How four finance companies sell to business owners and finance leads, and
what Klarable can take. Captured 4 Dec 2026.

## How this was researched, and the limits

- Read each live homepage in full (rendered text plus raw HTML), the demo or
  sales pages, Ramp's customers and pricing pages, Mercury's security page,
  Brex's construction industry page, and the four `llms.txt` files.
- Pulled the raw HTML of all four homepages and parsed `<title>`, meta,
  H1, JSON-LD, CTA links and image alt text with a script.
- Downloaded and looked at the actual hero art: Brex's hero image, Mercury's
  hero dashboard, three frames of Ramp's hero video, Ramp's workflow
  illustration, Stripe's share image and one of its photo cards.
- Limits, said plainly:
  - The Wayback Machine refused connections from this machine, so I could
    not read the early, pre-traction versions of these sites. That would be
    the most useful comparison for Klarable. Worth doing by hand.
  - The shared web-search budget for this run was used up before this track
    started, so this report rests on primary pages fetched directly, plus two
    research pieces I could fetch by known URL (NN/g, Stripe's design blog).
    No secondary listicles were used.
  - Brex's demo form did not render in fetched text; its form fields are
    unknown. Mercury's demo sandbox renders client-side only; I describe it
    from its links and the hero shot, not from clicking through.
  - None of these companies publish their A/B test results. So "they do X"
    is strong evidence of what they do; it is weak evidence that X works.
    I rate each takeaway on that basis.

Evidence scale used below: **Strong** (direct observation, or peer-reviewed /
large primary research), **Moderate** (consistent across all four, or one
solid research source), **Weak** (one site, or my inference).

---

## The one-paragraph read

All four are famous, so their pages can open with a slogan ("Time is money.
Save both.") and lean on a wall of logos and huge numbers. Klarable can't do
either. What does transfer is the craft underneath: a keyword title tag under
a short brand headline, a subhead that lists plain nouns, one CTA label
repeated everywhere, product art that is real UI simplified to a specimen,
proof that is specific and checkable, plain-language disclosure of the boring
facts (who holds the money, what is audited), and machine-readable pages for
search and AI assistants. Stripe's best idea is an art direction one: real
photographs in which the logo shape is found in the world. Klarable's masonry
"one Sky block = today" can do the same thing on real sites.

---

## 1. Side by side

| | Ramp | Mercury | Stripe | Brex |
| --- | --- | --- | --- | --- |
| `<title>` | "Spend Management, Corporate Cards & Accounts Payable Solutions \| Ramp" | "Online Business Banking For Startups, Small Businesses & Scaling Companies" | "Stripe \| Financial Infrastructure to Grow Your Revenue" | "Brex: The Modern Finance Software Platform \| Spend Smarter" |
| H1 | "Time is money. Save both." | "Radically different banking" | "Financial infrastructure to grow your revenue." | "Finance built for speed and control." |
| Subhead | "Cards, expenses, bill payments, and banking – in the blink of AI." | "Apply online in 10 minutes to experience banking unlike anything that's come before." | Accept payments, handle business banking, custom revenue models, "from your first transaction to your billionth." | "Modern cards, banking, expenses, accounting, and more — in 120+ countries." |
| Primary CTA | Email field + "Get started for free" | Email field + "Open account" | "Get started" + "Sign up with Google" | None in hero; "Get started" at the end |
| Demo / sales CTA | "See a demo" (header), "View Demo" (body) | "Launch demo" (clickable sandbox), "Contact sales" | "Contact sales" | "Request a demo" (contact page) |
| Hero art | Looping video: physical card with "agent step" cards around it | Real dashboard in a device frame, plausible fake company | Decorative wave, then logo strip | 3D render: card + phone on a tabletop |
| Headline proof | "85,000" companies, logo row, live % counter | "450K+", "1 in 3 startups", "$20B+ monthly", 4.9 App Store | Live "Global GDP running on Stripe", "$1.9T", "99.999% uptime" linked to status page | "35,000+ top companies", logo strip incl. Trustpilot |
| Testimonials | 17 short quotes, name + title + company | 4 with portrait photos | 4 platform quotes + 4 enterprise case cards | None on homepage |
| Disclosure | Bank partners, FDIC, NMLS in footer | "Not an FDIC-insured bank" right under the hero | "Stripe is not a bank" footnote | Metric footnote: "internal metrics from March 2025" |
| JSON-LD | Organization (4 fields) | Organization (founders, foundingDate, address), FinancialService, MobileApplication with rating | WebSite, Organization (founders) | Corporation (3 fields) |
| `llms.txt` | Yes, with a "Key terms" line | 410 Gone | Yes | Yes, plus every page as `.md` |

Source: the four homepages and their HTML, fetched 4 Dec 2026.

---

## 2. Site by site

### Ramp: the most complete selling machine

**Structure (12 sections).** Header with a live counter ("US corporate
payments processed by Ramp: 1.0237245%"). Hero with email field. Platform
cards (cards, procure-to-pay, accounting, banking, integrations). An
interactive "See recommendations for your business" form (company website plus
six pain checkboxes: "Chasing receipts", "Approving spend", "Paying bills",
"Closing the books", "Managing travel", "Tracking subscriptions"). A "before"
story: "Systems that never spoke. This is what five separate systems to
reimburse a flight looks like." Three feature blocks, each closed by one named
testimonial. A demo band. Enterprise and global. A wall of 17 quotes headed
"We've got the receipts." Then the hero line again, word for word, with the
same email field.

**What is good.**
- The pun headline "We've got the receipts." is playful in a way that is
  also on-topic (receipts are the product). Play that serves the point.
- The "before" story makes the pain concrete before the product is shown:
  five systems to reimburse one flight.
- Every feature block ends with a real person's line, so claims and proof sit
  together instead of proof being dumped at the bottom.
- The quotes are in plain customer voice, about a felt moment: "I snap a
  picture of the receipt, Ramp handles the rest like magic, and I move on."
  (Ben Whipple, Director of Public Works, City of Ketchum). Several come from
  non-tech people: a city mayor, a school-district CFO, a public-works
  director.
- The page ends where it started. The closing band repeats "Time is money.
  Save both." with the same form.

**Product art.** I pulled frames from the hero video
(`homepage-hero-423.webm`, 13 s). It shows the physical card in the centre,
with small UI cards around it that each name a step: "ANALYZING RECEIPT",
"MATCHING...", "FETCHING RECEIPT...", "CHECKING POLICY", "ROUTED FOR
APPROVAL". Ground is warm off-white with a faint dot grid. The workflow
illustration ("Bill-creation workflow with amount threshold, department
approvals, and vendor notification") is real UI rebuilt as a specimen: very
large type, four rows, one cursor labelled "Admin". Nothing small, nothing
cramped. You can read it at thumbnail size.

**Demo page (`/see-a-demo`).** Headline "See how Ramp works." Then "Choose how
to experience Ramp:" with two options: "Book a personalized live demo"
(tagged "Recommended", "Get a 30-minute walkthrough with a Ramp expert") and
"Take a self-guided tour" ("Explore Ramp at your own pace in about 2
minutes"). One field, "Email", button "Book demo", helper text "Choose a time
that works for you." Beside it: 4.8 / 5 from "2,500+ reviews", "Trusted by
85,000+ finance teams", three logos, and a product image captioned "Ramp
budget dashboard during a live demo". Secondary link: "Prefer to explore
first? Watch product videos".

**Customers page.** Metric-led cards ("$1.4M saved with cashback and
controls" for Construction One), story headlines written like magazine
features ("The 192-year-old bank that banks on Ramp to take the waste out of
its own books"), and industry plus size tags such as "Construction &
Engineering / Enterprise".

**SEO and AI.** Title tag is a keyword list, not the slogan. `llms.txt` opens
with a one-paragraph company summary and a "Key terms:" line listing every
category it wants to be found for. Footer has a "Versus" section and free
tools. Footer also gives the legal entity, a street address and a support
phone number.

### Mercury: calm, crafted, disclosure-first

**Structure.** Hero ("Radically different banking") with email field and
"Open account", plus "Launch demo" and "Contact sales" links. Directly under
the hero, a plain disclosure that Mercury is a fintech, not an FDIC-insured
bank, with its partner banks named. Four product pillars. Three founder
testimonials with portraits. Feature blocks. Fees. Operations. Big numbers.
Security. Press. A closing CTA. A business / personal split.

**What is good.**
- **Disclosure up top, not buried.** The most worrying fact for a buyer
  (who actually holds my money?) is answered in the first screen. This is
  NN/g's "upfront disclosure" factor in practice (see section 4).
- **The security page is specific.** It does not say "bank-grade security".
  It says what they refuse: "never settling for insecure options like SMS"
  for MFA. It names SOC 2 Type II, PCI, annual penetration tests, bcrypt, and
  gives security@mercury.com. Headline: "Banking with built-in peace of mind."
  Each claim is one or two sentences.
- **The demo is the product.** "Launch demo", "Explore demo" and "Try the
  demo" all go to `demo.mercury.com/dashboard`, a clickable copy of the app.
  The "Contact sales" page has no form at all; its main button is "Explore
  demo". Mercury bets that touching the product sells better than a call.
- **Testimonials with faces.** Each quote has a portrait photo and the
  founder's company and sector ("Karri Saarinen, Founder, Linear (SaaS)").
- **Alt text that describes meaning.** Example: "Illustration of a bar graph
  demonstrating how much more FDIC coverage Mercury offers compared to
  traditional banks." Good for accessibility and for image search.

**Product art.** The hero dashboard (`2025_fem_homepage-hero_21x9.png`) is
real UI in a dark device frame over a soft, out-of-focus photo. The data is
invented but plausible: company "Skyscape Systems", "Welcome, Jane", balance
"$5,216,471.18", accounts named Payroll, Operating Expenses, Treasury. The
lower cards are blurred on purpose, so the eye lands on the balance and the
action row. Elsewhere Mercury uses quiet abstract illustrations (converging
points, overlapping circles, a fingerprint, toggle switches), each with a
stated meaning.

**Proof.** "450K+", "1 in 3 startups choose Mercury", "$20B+ monthly
transaction volume", "4.9 Apple App Store rating". A press row with three
outlet logos, each linking to the actual article. A security page stat:
"Profitable since June 2022".

**SEO and AI.** Richest structured data of the four: Organization with
founders, founding date, founding location, address, email, `sameAs`;
FinancialService; MobileApplication with aggregate rating. Title tag carries
the search phrase ("Online Business Banking For Startups, Small Businesses &
Scaling Companies"), and the meta description reuses the page's own section
headline.

### Stripe: proof by scale, art by photography

**Structure.** Hero with a live counter ("Global GDP running on Stripe:"),
headline, two self-serve CTAs, logo strip. Six product cards. Stats ("$1.9T
payments volume in 2025", "99.999% historical uptime" linked to the status
page). Enterprise case cards (Hertz, URBN, Instacart, Le Monde) each with
hard numbers and "Read the story". Startup cards. Platform testimonials.
Developer section. News feed. "Book of the week" (Stripe Press). "Ready to get
started?" with "Start now" and "Contact sales".

**What is good.**
- **Claims you can check.** The uptime figure links to the live status page.
  A claim with a link to its own evidence.
- **Illustrated UI with real details.** The fraud card shows a test card
  number (4242...) and risk scores ("High risk - 98", "Low risk - 24"). The
  billing card shows "$0.01 per 1,000 units". Real-looking details read as
  real product, not decoration.
- **The photography idea.** The enterprise cards use real-world photos in
  which Stripe's slanted parallelogram is hidden in the scene. Alt text from
  the HTML: "Aerial view of a street intersection where the crosswalks form a
  slanted parallelogram, imitating the Stripe logo"; a boutique window frame;
  a grocery bag; "a traditional Parisian newspaper kiosk with yellow-framed
  windows". I looked at the Hertz image: an aerial crossroads, cars, trees,
  and the crosswalks make the logo shape. It ties brand to the customer's
  world without a single logo pasted on.
- **Culture as proof.** Stripe Press and a "Book of the week" say "serious,
  thoughtful people work here" without claiming it.
- **Short sales form.** "Let's get you to the right place / We just need a
  few quick details." Two fields (work email, country), button "Continue".
  Routing happens after.

**Craft behind it.** Stripe's design team rebuilt its colour system in a
perceptual colour space so every hue has the same contrast steps: "any two
colors at least five levels apart have sufficient contrast for small text"
(Koopersmith and Miner, Stripe blog, 15 Oct 2019). Their reminder: accessible
does not mean vibrant; check how colours look, not only whether they pass.
Relevant to Klarable's Sky, which is never a text colour.

### Brex: industry pages and machine-readable content

**Homepage.** "Finance built for speed and control." No CTA in the hero
(unusual, and a weakness). A looping product video with "Trusted by 35,000+
top companies." Product tiles. "Solutions for every stage of growth"
(startups, mid-size, enterprise). Feature blocks, each with one CTA naming
the product ("Explore Brex bill pay"). Metrics with a footnote: "756 hours"
saved per year, "71%" of expenses fully automated, "Based on internal metrics
from March 2025. Past performance does not guarantee future results."

**Product art.** The hero image is a clean 3D render: the black card and a
phone showing the Wallet screen, sitting on the corner of a white tabletop,
with a thin brand-orange line and a grid of plus marks. Object plus screen,
lit like a product photo.

**Construction page (`/industry/construction`).** The closest thing in this
set to Klarable's buyer. Eyebrow "BREX FOR CONSTRUCTION", headline "Keep
projects on time and on budget.", subhead "Build things, not spreadsheets."
Sections in the trade's words: "Get a card built for the field", "Pay
contractors and suppliers, automatically", "Keep expenses organized even from
remote job sites". One case study with one number: Landry/French
Construction cut month-end close "from 20 hours to 3". Then an FAQ whose
questions are search phrases ("What is a construction expense tracker and how
does Brex provide it?").

**SEO and AI.** `llms.txt` lists every page with a one-line summary, and
"All pages on brex.com are available as Markdown by appending `.md` to any
URL." Eleven industry pages. Competitor pages such as
`/lp/parker-card-alternative`. Weak spots: homepage image alt text is file
names ("HP-Tile-1", "HP Hero Desktop"), and the FAQ copy reads written for a
crawler, not a person.

---

## 3. Patterns across all four

1. **Title tag sells the category; H1 sells the feeling.** Three of four put
   the search phrase in `<title>` and a short line in the H1. They can afford
   a vague H1 because everyone already knows the word "banking" or "finance"
   and the brand. *Strong* (direct observation, 4 of 4 use keyword titles).
2. **The subhead lists nouns.** "Cards, expenses, bill payments, and
   banking." "Modern cards, banking, expenses, accounting." The subhead does
   the explaining the slogan skips. *Strong* (observation).
3. **One action, one label, repeated.** Mercury's "Open account" appears four
   times plus nav; Ramp's email field and "Get started for free" appear in
   hero, customers page, pricing and the closing band. *Strong* (observation).
4. **A second, lighter path beside the main CTA.** Ramp: 2-minute
   self-guided tour. Mercury: clickable demo. Stripe: "Sign up with Google".
   *Strong* (observation).
5. **Product art is real UI, simplified.** Nobody shows a raw, dense
   screenshot. They enlarge, crop, blur the rest, or pull single cards out of
   the UI. *Strong* (observation of the actual images).
6. **Plausible invented data in shots.** "Skyscape Systems", "Welcome,
   Jane", a test card number. Specific enough to feel real. *Strong*
   (observation).
7. **Proof sits next to the claim.** Ramp closes each feature with a quote;
   Stripe's stat links to its evidence; Brex footnotes its metrics. *Strong*
   (observation).
8. **The boring legal facts are on the page.** Partner banks, FDIC, NMLS,
   "not a bank", legal entity, address, phone. *Strong* (4 of 4).
9. **The page ends where it began.** Ramp repeats its hero line; Mercury's
   close "Banking – redesigned from the ground up." echoes the hero. *Moderate*
   (2 of 4 clearly).
10. **Live numbers as a heartbeat.** Ramp's and Stripe's live counters make
    the page feel alive and huge. *Strong* that they do it; the effect is
    untested publicly.
11. **Machine-readable by default.** Three of four ship `llms.txt`; Brex
    serves Markdown of every page; Mercury ships rich JSON-LD. *Strong* that
    they do it; *Weak* evidence that `llms.txt` changes AI recommendations
    today.

---

## 4. What the research says about these choices

- **NN/g, "Trustworthiness in Web Design: 4 Credibility Factors"** (Aurora
  Harley, 8 May 2016; qualitative usability study, Western and Asian users).
  The four factors: design quality; upfront disclosure; comprehensive,
  correct and current content; connection to the rest of the web. Findings
  that match the fintech playbook: users reject sites that hide pricing or
  need long forms for basic information; "Typos, broken links, and other
  mistakes quickly degrade credibility"; and users are skeptical of
  testimonials on a company's own site, because "people have learned to
  trust these external sources more than company-sponsored content."
  Evidence strength: *Moderate* (qualitative, but long-running and
  consistent with Nielsen's 1999 list).
  - Mercury's "not a bank" line under the hero is factor 2.
  - Stripe linking uptime to its status page and Mercury linking press
    logos to the real articles are factor 4.
  - Klarable, with no customers, should put most weight on factors 1 to 3,
    and build factor 4 (press, LinkedIn, Google Business Profile) early.
- **Stripe, "Designing accessible color systems"** (Koopersmith and Miner,
  2019). A first-party account of the craft: perceptual colour scales,
  contrast steps by rule. *Moderate* (practitioner, primary source).
- For the broader evidence base on trust with zero customers, demo CTAs and
  hero copy, see the sibling files `conversion/c1-hero-value-prop.md`,
  `c2-cta-demo-booking.md` and `c3-trust-zero-customers.md`; this file does
  not repeat them.

---

## 5. What Klarable should take

Ranked by impact. Each has the evidence rating for "this transfers to
Klarable".

### 5.1 Keep the H1 concrete; move keywords into the title tag (*Moderate*)

The fintechs' slogan H1s work because the category word is already known.
"Daily site reports" is not a known category to a Cairo contractor, so the
current H1, "Every site's daily report, on your phone by evening.", is
right to stay literal. Do not trade it for a slogan.

But copy their title-tag habit. Today: "Klarable: operations software for
contractors". That phrase is not what an owner types. Draft for the home or
the Field page: "Daily Site Report App for Contractors | Klarable Field". Keep
the meta description in the page's own words, as Mercury does.

### 5.2 The subhead lists the nouns of the report (*Moderate*)

Ramp's subhead is a list of the things you get. Klarable's report has its own
nouns: manpower, equipment, work done, photos, issues, tomorrow's plan,
signature. The current subhead names three ("which sites sent it, how many
people worked and what stopped work"). Fine. If it is ever cut, keep the
nouns, drop the adjectives.

### 5.3 Build the demo page like Ramp's (*Strong* for the pattern)

- Two options side by side: "Book a 30-minute demo" (tagged
  "Recommended") and "See a sample report" (the self-guided path, already on
  the site). Ramp states the time for both: 30 minutes and about 2 minutes.
  Klarable should too.
- One field (email, or later WhatsApp number), a button that says what
  happens ("Book demo"), and a line like "Choose a time that works for you."
  Add a scheduling link when there is one.
- Beside the form, use proof Klarable actually has: a real picture of the
  PDF on a phone, captioned honestly ("A sample evening report, sample
  data"); the founders' names and faces; where the demo happens ("at your
  office or on a call"). No ratings, no logos until they exist.

### 5.4 One CTA label, everywhere, and end where you began (*Strong*)

Use "Book a 30-minute demo" in nav, hero, after the PDF section and in the
finale, never a synonym. Make the finale echo the hero line, as Ramp does
word for word.

### 5.5 Product art: "specimen" UI, plausible invented data, labelled (*Strong*)

Take Ramp's method, not Stripe's gradients.
- Rebuild key screens as specimens: large type, three to five rows, one
  highlighted element. Readable at thumbnail size on a phone.
- Show the physical outcome as the hero object, the way Ramp and Brex put the
  card at the centre. Klarable's "card" is the evening PDF on the owner's
  phone. Process cards can orbit it: "Manpower: 42", "Photos: 18",
  "Issue: concrete delivery late", "Signed 17:58".
- Use Mercury's blur trick: keep one area sharp, blur the rest.
- Invent plausible Egyptian site names and people, as Mercury invents
  "Skyscape Systems" and "Jane". The site already does this ("Clinic fit-out,
  Maadi"). Keep it, and keep the "sample data" label (brand rule: no real
  customer data anywhere).
- Put the crew outside the data, never on it (brand rule,
  `brand/system/mascot-role.md`). None of the four fintechs puts a character
  in its hero; their play is in copy ("We've got the receipts.") and in
  small motion. That supports the rule that identity leads and the crew stays
  small. The current hero flanks the H1 with large crew scenes at desktop
  width; worth checking against the "identity leads" rule.

### 5.6 Stripe's photo idea, in masonry (*Weak* evidence, high upside)

Stripe hides its logo shape in real photos: crosswalks, a shop window, a
kiosk. Klarable's brand device is the running-bond wall with one Sky block
for "today". Brief the Cairo shoot to find or stage that on real sites: a
block wall where the last unit laid catches the light, a stack of pallets,
scaffold boards in running bond, one blue unit in a course. Real photography
(brand rule) that still reads as Klarable with no logo. This is the most
"world-class" move in the set and costs only art direction.

### 5.7 Say the boring facts up top, plainly (*Moderate*, NN/g factor 2)

Mercury's equivalent of "who holds my money" is Klarable's "who sees my
reports and where are they kept". Answer it near the top, in one or two
sentences, and link to a short security page written Mercury-style: specific
claims, things you refuse to do, a security email. Only claim what is true
(no "SOC 2" until it exists). Footer: legal entity, Cairo address, phone or
WhatsApp, as Ramp does.

### 5.8 Every number gets a source (*Moderate*)

Brex footnotes its metrics; Stripe links uptime to its status page. Klarable
has no usage numbers and must not invent any. When a number appears (a
design-partner pilot, time to fill a report measured in a test), give its
source and date under it.

### 5.9 A "before" story (*Weak*, one site, strong idea)

Ramp: "This is what five separate systems to reimburse a flight looks like."
Klarable's version: one site's day in WhatsApp voice notes, blurry photos,
an Excel sheet sent at 11 pm, a phone call asking "how many men today?".
Then the one report. Use invented content, clearly a reconstruction.

### 5.10 A pain picker, later (*Weak*)

Ramp's "See recommendations for your business" form asks for six pains.
A light Klarable version: "What costs you most?" with "Chasing site
reports", "Disputes over manpower", "Lost photos", "Not knowing what stopped
work". Each jumps to the matching section. Only once there is more than one
product page to route to.

### 5.11 Industry pages in the trade's words (*Moderate*)

Brex's construction page talks like the trade ("Get a card built for the
field", "remote job sites", "subcontractors"). Plan pages for EPC, MEP,
aluminium facades and equipment rental, each with its own report fields and
words. Write the FAQ for people first; Brex's crawler-shaped FAQ shows what
to avoid.

### 5.12 Collect testimonials in Ramp's and Mercury's shape (*Moderate*)

When the first pilots run: short quotes about one felt moment, from named
people with role and company, with a portrait (Mercury), placed next to the
feature they prove (Ramp). Get both voices: the site engineer ("takes me five
minutes") and the owner ("I know by 7 pm which sites worked"). NN/g warns
that on-site testimonials are discounted, so pair them with something
outside the site (a LinkedIn post by the customer, a press piece).

### 5.13 Machine-readable pages for Google, Bing and AI assistants (*Moderate* for JSON-LD, *Weak* for llms.txt)

- JSON-LD like Mercury's: Organization with founders (Omar Sadek, Mohammed
  Shoukry), founding date, address, email, `sameAs`; a SoftwareApplication
  for Klarable Field. **No** `aggregateRating` until real reviews exist.
- An `llms.txt` like Ramp's: one paragraph saying what Klarable is, who it is
  for, where, and a "Key terms" line ("daily site report", "construction
  daily report app", "site diary", "manpower report", "contractor reporting
  software", "Egypt", "Saudi Arabia", "UAE"). Cheap; the effect is unproven.
- Alt text that says what an image means (Mercury), never file names (Brex).

### 5.14 A live, honest heartbeat (*Weak*, idea only)

Ramp and Stripe tick a live number. Klarable has no volume to show and must
not fake one. An honest live element: the real local time and work day per
market, using the brand's work-week data. For example: "Thursday, 17:40 in
Cairo. Reports are due by 18:00." It makes the page feel alive and shows
Klarable knows the work week (Egypt Sat to Thu, KSA Sun to Thu, UAE Mon to
Fri).

---

## 6. What Klarable must not take

- **Slogan H1s.** They need brand awareness Klarable doesn't have.
- **An email-capture "Get started" box.** These are self-serve products.
  Klarable sells by demo; a sign-up box would promise something that isn't
  there.
- **Logo walls, star ratings, "X,000 companies", press rows.** All four lean
  on them; Klarable has none. Never invent or imply them (no "trusted by
  leading contractors" line with no names behind it).
- **"AI agents" everywhere.** Ramp's page is saturated with it. Owner-buyers
  in Egyptian contracting want the report by evening, not a technology claim.
- **Stripe's gradient and dark sections.** Off-brand (light only, no black,
  Warm Sky palette).
- **Brex's hero with no CTA**, and Brex's crawler-voiced FAQ.
- **Dense case-study numbers before there are case studies.**

---

## 7. Quick spec sheet for builders

| Item | Take from | Klarable value |
| --- | --- | --- |
| `<title>` | Ramp, Mercury | "Daily Site Report App for Contractors \| Klarable Field" (draft) |
| H1 | none of them | keep literal: "Every site's daily report, on your phone by evening." |
| CTA label | Mercury, Ramp | "Book a 30-minute demo", identical everywhere |
| Secondary path | Ramp tour, Mercury demo | "See a sample report", stated as "about 2 minutes" if true |
| Demo page | Ramp `/see-a-demo` | two options, times stated, one field, honest proof beside |
| Hero object | Brex card, Ramp card | the evening PDF on the owner's phone, process cards around it |
| Product shots | Ramp workflow, Mercury blur | specimen UI, large type, sample data labelled |
| Photography | Stripe parallelogram photos | real sites where the one-Sky-block wall appears |
| Disclosure | Mercury | who sees data, where it lives, in the first two screens |
| Footer | Ramp | legal entity, address, phone/WhatsApp, security link |
| JSON-LD | Mercury | Organization + founders + SoftwareApplication, no ratings |
| `llms.txt` | Ramp, Brex | summary paragraph + key terms |
| Alt text | Mercury | describe meaning |

---

## 8. Sources

Primary pages, all fetched 4 Dec 2026:

- Ramp homepage: https://ramp.com
- Ramp demo page: https://ramp.com/see-a-demo
- Ramp customers: https://ramp.com/customers
- Ramp pricing: https://ramp.com/pricing
- Ramp llms.txt: https://ramp.com/llms.txt
- Ramp hero video: https://assets.ramp.com/nextjs/videos/homepage-hero-423.webm
- Mercury homepage: https://mercury.com
- Mercury contact sales: https://mercury.com/contact/sales
- Mercury security: https://mercury.com/security
- Mercury demo (link target): https://demo.mercury.com/dashboard
- Mercury hero image: https://www.datocms-assets.com/115132/1764034837-2025_fem_homepage-hero_21x9.png
- Stripe homepage: https://stripe.com
- Stripe contact sales: https://stripe.com/contact/sales
- Stripe llms.txt: https://stripe.com/llms.txt
- Stripe photo card (Hertz): https://images.stripeassets.com/fzn2n1nzq965/24BNV3GGtvCprFLrYovyaa/b2eac20a1d5ec75e4bff3888b998d163/enterprise-accordion-hertz.png
- Brex homepage: https://www.brex.com
- Brex contact: https://www.brex.com/contact-us
- Brex demo: https://www.brex.com/book-a-demo (form did not render in fetched text)
- Brex construction: https://www.brex.com/industry/construction (and `.md` version)
- Brex llms.txt: https://www.brex.com/llms.txt

Research:

- Aurora Harley, "Trustworthiness in Web Design: 4 Credibility Factors",
  Nielsen Norman Group, 8 May 2016:
  https://www.nngroup.com/articles/trustworthy-design/
- Daryl Koopersmith and Wilson Miner, "Designing accessible color systems",
  Stripe blog, 15 Oct 2019: https://stripe.com/blog/accessible-color-systems

## 9. Open follow-ups

- Read early versions of mercury.com (2019), ramp.com (2020) and brex.com
  (2018) on the Wayback Machine by hand. Their pre-traction proof is the
  closest model for Klarable and could not be fetched from this machine.
- Click through Mercury's demo sandbox and Ramp's self-guided tour, and note
  how they label sample data and where they place the CTA inside the demo.
- Screenshot Brex's demo form to record its fields.
