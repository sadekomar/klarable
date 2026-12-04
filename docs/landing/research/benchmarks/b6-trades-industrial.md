# B6. Teardown: sites that sell to trades, field and industrial buyers

ServiceTitan, Jobber, Housecall Pro, Samsara, Motive, Flock Safety, Anduril,
Hadrian, Formlabs, Bedrock Robotics, Built Robotics, Canvas. How they talk
to practical, non-designer buyers and still look premium, and what Klarable
can take. Captured 4 Dec 2026.

## How this was researched, and the limits

- Read each live homepage in full as rendered text, and pulled the raw HTML
  of ten of them. A script parsed `<title>`, meta description, H1/H2/H3,
  JSON-LD types, CTA links, buttons and image alt text.
- Read the second pages that matter for a demo-led sale: ServiceTitan's demo
  page, Flock's demo and pricing pages, Samsara's plans page and
  construction industry page, Jobber's industries index and construction
  page, Bedrock's technology page, Hadrian's about page.
- Fetched `/llms.txt` on nine of the sites. All nine have one.
- Downloaded and looked at the real art: the share images of Bedrock,
  Anduril, Samsara, Hadrian and Flock; Samsara's hero still and its
  "Digitize and automate" card; ServiceTitan's hero; three Bedrock site
  photos; Housecall Pro's "Manage jobs" card; Motive's mobile platform
  visual. Sampled background colours from the files.
- Read four primary research pieces by known URL: NN/g on photos as content,
  NN/g on taglines, NN/g on scrolling and attention, Google Search Central on
  title links.
- Limits, said plainly:
  - **The shared web-search budget for this run was used up** before this
    track could search. Everything here comes from pages fetched directly.
    I could not search for agency case studies (who designed Samsara's new
    identity, Motive's rebrand), press on Canvas joining JLG, or Built
    Robotics' current positioning. Those are worth a follow-up run.
  - **Built Robotics** (builtrobotics.com) returned HTTP 403 to every
    direct fetch (a bot wall). I did not get around it, so nothing is
    reported here about it.
  - **Anduril** renders client side. The fetched page text was empty, so I
    read its copy from the strings in the raw HTML payload and its
    `llms.txt`. I can quote its product lines but not their layout.
  - **Canvas**: canvas.build no longer serves its own site. The plain HTTP
    address redirects to `jlg.com/en/canvas`, and the page is now
    "Copyright © 2026 JLG Industries" with a "Backed By JLG" block. The page
    does not say "acquired", so I report only what it shows: Canvas is now a
    JLG product page.
  - I could not run a browser, so motion, scroll effects and video are
    described from file names, posters and stills, not watched.
  - None of these companies publish their test results. "They do X" is
    strong evidence of practice. It is weak evidence that X works.

Evidence scale: **Strong** (direct observation across most sites, or primary
research), **Moderate** (several sites, or one solid research source),
**Weak** (one site, or my inference).

---

## The one-paragraph read

The trades and industrial set splits into two families. **The software
sellers** (ServiceTitan, Jobber, Housecall Pro, Samsara, Motive) speak the
buyer's own words ("the trades", "blue collar", "operators", "pros"), lead
with outcomes a business owner counts (hours saved, invoices paid, accidents
prevented), show real people in hi-vis next to a floating card of the
product, and stack proof in layers with footnotes. **The hard-tech builders**
(Anduril, Hadrian, Bedrock, Canvas, Built) say almost nothing, show almost
everything, and get their premium feel from restraint: one big claim, one
colour field, documentary photos of real machines and crews, mono labels,
blueprint linework. Klarable needs the first family's clarity (a stranger
must get "daily site reports" in seconds) and the second family's craft
(cream ground, one strong art device, few words). The single best pattern to
copy is Samsara's: **a real person on a real site, holding a phone, with one
clean product card floating beside them that names the job done.** For
Klarable that card says "Daily report sent. 18:04".

---

## 1. Side by side

| | `<title>` | H1 | Subhead | Primary CTA | Proof in first screen |
| --- | --- | --- | --- | --- | --- |
| ServiceTitan | "ServiceTitan - Home and Commercial Software for the Trades" | "AI software for commercial and residential trades" | "The #1 software for commercial and residential trades" | Email field + "Start Here" / "Get Started"; header "Get Demo" | Customer logos (Southland, Roto-Rooter...) |
| Jobber | (page blocked for raw HTML) | "Run a stronger service business" | One platform from first quote to final payment | "Start Free Trial", "Find Your Plan" | App Store 4.8 (13,861 reviews), Google Play 4.5; named customer photos |
| Housecall Pro | "Home Services Business Management Software - Housecall Pro" | "Everything to run and grow your business" | "Powered by AI built from 100M+ jobs. Grow revenue, save time, and build a winning reputation." | "Start free trial", "No credit card required." | Rotating list of trades; pop-up quote "We grew from 13 to 42 employees..." |
| Samsara | "Samsara \| The Connected Operations Platform" | "Operator grade. Proven in the field." | "The platform built with operators and trusted to perform." | "Check our prices" | About 20 customer logos (DHL, Home Depot, Sysco...) |
| Motive | "Motive: All-in-One Fleet Management & Driver Safety Platform" | "AI that makes your operations safer and more efficient." | "One platform to help improve the Safety, Productivity, and Profitability of your operations." | "Get started", "Watch demo" | Hero video; logos further down |
| Flock | "Flock Safety" | "Better tools for safer communities" | "Flock builds technology that helps communities deter crime, respond to emergencies, and investigate safety incidents." | "Book a Demo" (header) | Three stats with plain labels: "20%", "7 days", "27" |
| Anduril | "Transforming U.S. Defense Capabilities with Advanced Technology \| Anduril" | (client rendered; none in HTML) | Product lines: "Refit the Fleet", "Reload the Arsenal", "Bring Mass to the Fight" | None on the homepage | None; the work is the proof |
| Hadrian | "The Future of American Production \| Hadrian" | "The Future of American Production" | "Factories of the Future to Reindustrialize America." | "Careers at Hadrian" | Live clocks for four factory towns in the header |
| Formlabs | "Professional 3D Printers by Formlabs \| Formlabs" | "Tools That Bring Ideas to Life" | "SLA and SLS 3D Printers for Professionals" | "Buy Now" ($699), "Contact Sales" | A price, a product render |
| Bedrock | "Bedrock Robotics \| Advanced Autonomy for the Built World" | "Advanced Autonomy for the Built World" | "Designed with ambitious crews, ready to cover more ground." | "Get started" -> /contact | None; eight site photos |
| Canvas (JLG) | "Canvas \| Drywall Finishing Robot" | "Built for What's Next" | A new era of drywall work | "Learn More", "Contact Us" | "Backed By JLG" |
| Built | (blocked) | (blocked) | (blocked) | (blocked) | (blocked) |

What jumps out:

- **The software sellers' titles name the category and the buyer.**
  ServiceTitan: "Software for the Trades". Housecall Pro: "Home Services
  Business Management Software". Motive: "Fleet Management & Driver Safety
  Platform". Jobber's construction page: "Construction Management Software
  for Contractors". These are the search phrases a buyer types. (Strong)
- **The H1 can be a brand line only if the title tag and subhead carry the
  category.** Samsara's H1 "Operator grade. Proven in the field." says
  nothing about trucks. Its title and meta do the work ("Connected
  Operations Platform", "helps 20,000+ operations improve safety, cut
  costs"). (Strong, observed)
- **The hard-tech sites barely have CTAs.** Anduril has none on the
  homepage. Hadrian's main button is careers. Bedrock and Canvas have one
  "Contact". They sell through relationships, not the page. Klarable sells
  through the page, so it cannot copy this part. (Strong)

---

## 2. Site by site

### ServiceTitan (servicetitan.com): the category leader talks money

- **Words.** "AI software for commercial and residential trades." The
  header carries a phone number, "(855) 899-0970", next to "Get Demo".
  Two product paths, Commercial and Residential, each with one plain
  sentence ("better profit margins, a faster cash flow, and workflows that
  encourage productivity").
- **Proof.** A carousel of four outcomes, each a number: "+10% Invoices paid
  on time", "+9% in revenue per technician", "+21% in Service Agreement
  renewals", "+16% increase in annual revenue". Every stat carries the same
  footnote: "Based on data from commercial customers on ServiceTitan for two
  or more years. Results are not guaranteed and may vary." Then named
  customer stories (Lovett Services, Rainforest Plumbing, Jackson Services)
  and "70+ pre-built integrations" with named accounting tools (Sage,
  Viewpoint Spectrum).
- **Art.** The hero is a photo of a contractor in a white hard hat and
  hi-vis with a rugged tablet, on a live site, with an automation diagram
  laid over it ("When a job is completed, and this happens" -> "Then create
  a task assigned to"). A "JOB COMPLETED" chip floats at his shoulder.
- **Demo flow.** Email first ("Start Here"), then a multi-step qualifier:
  industry, number of techs, "Do you have at least one full-time office
  employee?", residential or commercial, job focus, then name, phone,
  company. The demo page currently offers "a FREE pair of Ray-Ban Meta
  sunglasses" for taking a demo.
- **Take:** footnote every number; offer two clear paths by buyer type; put
  a phone number in the header for buyers who prefer to call; ask
  qualifying questions after the email, not before.
- **Leave:** "#1" claims and gift-card bribes. Klarable has no numbers yet
  and a gift lowers the tone for a 55-year-old owner.

### Jobber (getjobber.com): faces and names everywhere

- **Words.** "Run a stronger service business." Four tabs named as
  verbs: "Get Noticed", "Win Jobs", "Work Smarter", "Boost Profits". Each has
  a short promise ("Less busywork, more billables"). An AI section titled
  "AI built for blue collar businesses", with a card "Made for the field".
  The closing line is warm: "You've got this, and we've got your back."
- **Proof.** The hero is a carousel of real customer photos, each labelled
  with a full name and business: "Stephen Jobe (Jobe & Sons Plumbing)",
  "Jessica Bannister (Cam Cool Refrigeration)". Each tab pairs one number
  ("12 hours+ saved on average per week") with one named quote. App store
  ratings with review counts sit right under the CTA.
- **SEO structure.** An industries index with 47 trade pages (Concrete,
  Drywall, Excavation, Paving, Mechanical Contracting...). The construction
  page is titled "#1 Construction Management Software | Schedule & Estimate
  with Jobber", H1 "Construction Management Software for Contractors", and
  ends with a 15-question FAQ written as search queries ("What is
  construction management software?", "Is construction management software
  suitable for small contractors?"). It carries `AggregateRating` schema.
- **Take:** the verb-named sections; one number plus one named person per
  claim (later, when Klarable has them); one page per trade and per country
  with a real FAQ.
- **Leave:** "Kroopin's Poopin Scoopin" energy. Jobber sells to owner-operators
  in the US; Klarable's buyer runs a contracting firm in Cairo or Riyadh.

### Housecall Pro (housecallpro.com): the day as a sequence

- **Words.** "Everything to run and grow your business." The strongest
  section is "Built for how you actually work", subhead "From the first call
  to the final payment, every day runs like your smoothest day." Six stages
  in work order, each one line: "Capture leads: Your calendar fills itself",
  "Get paid: Every payment collected, no chasing required."
- **Art.** Each stage gets a product card. The "Manage jobs" card is a phone
  UI: a map of Oklahoma City with technicians' vans as pins, then "Jobs for
  the week: 34 Jobs, 7 Active, 4.6 Avg Rating, 28h Logged", a progress bar
  "Done 23, Active 6, Upcoming 5". Believable numbers, real place names,
  no lorem ipsum.
- **Proof.** "Trusted by 250K+ pros. Tailored for teams of 1 to 100+." Stats
  with an asterisk and a footnote explaining how revenue growth was
  measured. A community section with first-name quotes.
- **Machine-readable.** Its `llms.txt` has an "Entity" block (name, type,
  category, founded, audience, industries, capabilities) and links each core
  page with an intent tag ("intent: pricing", "intent: comparison"). It also
  links a dedicated `/llm-info/` page of "Structured product and capability
  data for AI systems."
- **Take:** tell the product as the shape of a day, in the order the work
  happens. Klarable's day is: morning plan, manpower, equipment, work done,
  photos, issues, tomorrow, signature, 6 pm PDF. Steal the card style:
  believable numbers, real place names (Klarable: "New Cairo, Plot 14").
- **Leave:** pop-ups stacked on pop-ups (welcome back, product tour, $50
  gift card). It reads as cheap.

### Samsara (samsara.com): the best model for Klarable's look and voice

- **Words.** H1 "Operator grade. Proven in the field." Section heads are
  short pairs: "Built different. Proven where it counts.", "Work together.
  Run better.", "Operator grade isn't a promise. It's a practice.", closing
  "Ready to team up?" The voice borrows the buyer's own badge of honour
  ("operator", "field", "grade"). Body copy stays plain: "Pay less for fuel,
  reduce idling, and prevent fuel fraud."
- **Identity.** The share image is a solid warm yellow (#FEAE0F) with a black
  wordmark in heavy wide caps and an owl face as the mark. The owl is a face,
  bold and geometric, and it is the logo. This shows a character can carry
  an industrial brand when it is drawn hard and flat. Klarable has already
  chosen differently (the crew is never the logo); Samsara supports keeping
  the crew geometric and confident, not cute.
- **Art.** The hero still is a top-down aerial of a container port, orange
  cranes on grey asphalt: the buyer's world from above, no people posing.
  The "Digitize and automate" card is the pattern to copy: a man in an
  orange hi-vis vest at dusk on a field, looking at his phone, and a white
  card floating at left: "Digitized form submitted", three ticked rows
  ("Bill of Lading", "From Company", "Agent's No."), and a thumbnail of the
  real scanned paper form with its signature. Paper becomes structured data,
  in one picture. The construction page uses the same move: "two workers at
  'Site #736' during a 14-hour shift", "78% average utilization".
- **Proof.** Logos in the first screen. Then three big numbers ("380k+",
  "350+", "$1B+"), then named customer outcomes ("City of El Paso recovered
  $1.3M in assets and cut accidents by 29%"), then one named quote with full
  title (Jennifer Miller, Vice President of Integrated Transportation, DHL),
  then a fact panel ("4,400+ vehicles, 12,000+ Samsara devices").
- **CTA.** "Check our prices" in the hero, though the plans page shows no
  prices. Every plan says "Get pricing". The close is "Talk to sales".
- **Take:** the photo-plus-floating-card composition; the two-beat section
  heads; naming the buyer with a word he is proud of; a construction page
  that shows site numbers in the UI.
- **Leave:** "Check our prices" that leads to no prices. A practical buyer
  feels tricked. If Klarable has no price, the button says "Book a demo".

### Motive (gomotive.com): AI first, and it costs clarity

- **Words.** H1 "AI that makes your operations safer and more efficient."
  Subhead names three outcomes with capital letters: "Safety, Productivity,
  and Profitability". Seven product cards, each one plain sentence ("Use
  accurate AI to reduce risk on the road").
- **Art.** Short looping product videos per pillar (file names:
  "Safety.webm", "Fleet-Management.webm"). The mobile platform visual is a
  glowing blue "M" tile on black with circuit lines. It looks like any AI
  company.
- **Demo form.** On the homepage itself: first and last name, phone, company
  email, company name, fleet size (1-9 up to 1,000+), button "Get a tour".
  Above it: "We'd love to show you around." Badges from G2 and TrustRadius.
- **Machine-readable.** `llms.txt` opens with a one-line definition ("Motive
  is the AI platform for physical operations") and then lists specific,
  checkable claims ("detects 20+ safety events ... with up to 99%
  accuracy").
- **Take:** "We'd love to show you around" is a kind way to ask for a demo.
  "Get a tour" is a good button label for a site visit metaphor. Put the
  form on the homepage, short, with one sizing question (Klarable: number of
  active sites).
- **Leave:** leading with "AI". In a market of owners who distrust tech
  talk, the job ("daily site reports") must lead, not the method.

### Flock Safety (flocksafety.com): trust spoken out loud

- **Words.** "Better tools for safer communities." The subhead is a single
  plain sentence with three verbs: "deter crime, respond to emergencies, and
  investigate safety incidents."
- **Trust block.** Flock sells a controversial product, so it puts its
  limits on the homepage: "Raising the bar ... This year, we've: Reduced our
  recommended default data retention from 30 days to 7 days", "Made
  multi-factor authentication mandatory for every customer". Then
  "Accountability built in: Every search is logged. Every policy is
  transparent." Then "SOC 2 Type II" and "ISO 27001" each with one plain
  line of what it means.
- **Art.** Warm, golden-hour lifestyle photos (families in a park, joggers,
  a murmuration of starlings), alternating with clean product shots of the
  cameras on poles. Every image has a descriptive alt text ("Surveillance
  camera pole with multiple cameras and a loudspeaker against a cloudy sky
  with flying birds."). The share image is a soft green light field with
  the wordmark.
- **Pricing page.** No prices, but it explains the formula: "Pricing is based
  on your coverage area, sensor types, and software package", and the FAQ
  promises "one simple annual fee with no hidden costs, and no surprise
  add-ons."
- **Take:** a plain "What we do with your data" block, because Klarable holds
  site photos, worker names and disputes evidence. Explain how pricing is
  worked out even before publishing a number (Klarable: per active site,
  per month). Write real alt text on every image; it helps search and
  screen readers.
- **Leave:** stock-feeling lifestyle imagery. NN/g's eyetracking shows
  decorative images get ignored (see section 4).

### Anduril (anduril.com): the premium of saying little

- **Words.** Each product gets a name and a three-word imperative: "Refit the
  Fleet", "Reload the Arsenal", "Bring Mass to the Fight", "Own the Edge",
  "Launch, Loiter, Recover, Reuse". "ArsenalOS: The Digital Backbone of
  Modern Defense Manufacturing." The meta description, by contrast, is a
  full plain sentence for search.
- **Identity.** Share image: pure black (#010101), the white wordmark small
  in the bottom right. No tagline. The confidence is in the empty space.
- **Machine-readable.** A 209 KB `llms.txt` listing every page.
- **Take:** the split between a short spoken line on the page and a full
  plain sentence in the meta description. The habit of naming product parts
  with short, active phrases (Klarable: "Write it on site", "Sent by six",
  "Kept for the dispute").
- **Leave:** the black, the militarism, and the "no CTA" homepage. Klarable's
  brand bans black, and Klarable must ask for the demo.

### Hadrian (hadrian.co): engineering drawing as brand

- **Words.** "The Future of American Production." Three offers, each one
  plain sentence: "We manufacture precision parts for our customers, meeting
  spec and schedule from prototype to production." The about page lists its
  factories as specs: "F2, Torrance, CA (2022)", "F3, Mesa, AZ (2025)".
- **Identity.** The share image is a deep navy (#01274A) technical mesh with
  a gold outline of a machined part, and a mono label in a thin gold box
  with a crosshair: "HADRIAN AUTOMATION INC." It is a drawing title block.
- **Craft detail.** The header lists four factory towns, each with a live
  local clock ("Los Angeles, CA", "Mesa, AZ", "Cherokee, AL", "San
  Francisco, CA"). It quietly says "we are real, in real places, working
  now".
- **Take:** this is the closest visual cousin to Klarable's world. Ink plus
  one warm accent plus IBM Plex Mono labels in a thin box reads exactly like
  a drawing title block or a site board. Klarable could put live local
  times for Cairo, Riyadh and Dubai with today's working status ("Cairo
  14:20, site day", "Dubai Friday, rest day") using its work-week rule
  (Egypt Sat to Thu, KSA Sun to Thu, UAE Mon to Fri). Small, true, crafted.
- **Leave:** patriotic slogans. Klarable must not touch flags or national
  rhetoric (brand rule).

### Formlabs (formlabs.com): price on the front page

- **Words.** "Tools That Bring Ideas to Life." Product cards are one honest
  line each: "Unmatched speed, precision, and versatility in one desktop 3D
  printer." The hero leads with a price: "$699".
- **Proof.** Case studies titled with the customer's outcome and a number:
  "How Tesla Giga Nevada Prints 20,000 Parts a Month Instead of Injection
  Molding With Fuse X1". Each quote names the person and their real job
  title ("Cody Jepson, Engineering Technician, Additive Manufacturing").
- **Art.** Studio product renders on clean grounds, plus real photos of
  printed parts.
- **Take:** case-study headlines written as "How [company] [did a countable
  thing]". When Klarable has pilots, this is the format: "How a facade
  contractor in New Cairo cut report chasing to zero".
- **Leave:** a product grid of nine models. Klarable has one product; one
  thing to look at.

### Bedrock Robotics (bedrockrobotics.com): warm cream and real crews

- **Words.** "Advanced Autonomy for the Built World." Subhead names the
  people first: "Designed with ambitious crews, ready to cover more ground."
  Features are honest and concrete: "Today, excavators. Tomorrow, machines of
  all types..." The technology page frames tech by outcome: "Superhuman
  safety: ... everyone gets home safe."
- **Identity.** The share image is a warm off-white ground (#F0EBE5) with
  the wordmark in a warm taupe (#8C8073), wide geometric caps, and a
  stacked-chevron mark. This is the nearest thing in the set to Klarable's
  cream (#F8F2E8): it proves a construction-tech company can be warm, light
  and serious at once.
- **Art.** Eight large documentary photos, sunlit, shot at eye level on real
  earthworks: a crew of six in hard hats and hi-vis standing in front of a
  CAT excavator, laughing; an engineer pointing at a terrain screen inside a
  site tent; a close-up of a smiling operator in sunglasses with a dump
  truck behind. Not one stock photo. A 2:08 video, "Building with Champion
  Site Prep", names a real customer.
- **Gap.** None of the eight photos has alt text. Its `llms.txt`, though, is
  rich and factual (founding year, team history, machine count "more than
  100 Bedrock-equipped machines deployed across 14 states", the hardware
  list).
- **Take:** the photography brief, nearly as is: warm light, eye level,
  crews as people, the machine in the frame, smiles that are real. Klarable's
  Cairo shoot brief should cite this. The cream-and-taupe restraint.
- **Leave:** the empty alt text, and the repeated feature blocks (the page
  shows the same three features twice).

### Canvas (now a JLG page, jlg.com/en/canvas)

- **Words.** "Built for What's Next" and "The Future of Finishing". Four
  feature blocks: "Backed By JLG", "Built for the Jobsite", "Improve the
  Lives of Our Workforce", "Drive Competitive Advantage". The meta
  description is the clear one: "Canvas, the world's first robotic drywall
  finishing company, provides a new class of robotic tool for the drywall
  finishing trade."
- **Lesson.** Once inside a big OEM, the voice went generic ("What's Next",
  "Competitive Advantage"). The video section shows "Your browser does not
  support HTML5 video." It is a warning of what a page looks like without
  an owner.
- **Take:** borrowed trust ("Backed By JLG") works for a new name. Klarable's
  version is the founders' names and faces, and the line that the product
  grew out of field apps already used on real sites (without naming those
  clients until the transfer is signed).
- **Leave:** "Built for What's Next". Fails Nielsen's tagline test: any
  company could say it.

### Built Robotics (builtrobotics.com)

Blocked (HTTP 403 to direct fetches). Not assessed. Recheck by hand in a browser.

---

## 3. Patterns across the set

### 3.1 They name the buyer with a word he is proud of (Strong)

"The trades" (ServiceTitan, Housecall Pro), "service pros" and "blue collar
businesses" (Jobber), "operators" and "operator grade" (Samsara), "crews"
(Bedrock), "the jobsite" (Canvas). None say "SMBs", "teams" or "users". The
word is the buyer's own identity, used with respect.

Klarable's words: "site engineers", "contractors", "the site", "the day's
report". Test a line like "Built for the site, read in the office." Avoid
"field teams", "workforce", "stakeholders".

### 3.2 Outcomes in the owner's units, never features (Strong)

Hours saved per week (Jobber "12 hours+", Housecall "10+"), invoices paid on
time (ServiceTitan), accidents prevented (Samsara). Bedrock turns machine
learning into "everyone gets home safe".

Klarable's owner counts: reports that arrived, calls he did not have to make,
the evening hour he got back, the dispute he won with a dated photo. Until
there are measured numbers, say the outcome without a number: "The day's
report, on your phone by 6 pm. Every site, every day."

### 3.3 Real person + floating product card (Strong, the key art pattern)

ServiceTitan (contractor + automation card), Samsara (worker at dusk +
"Digitized form submitted" card with the scanned paper), Samsara
construction (workers + "Site #736" card). It does three jobs at once: shows
who uses it, where, and what it does. It is also more honest than a big
dashboard screenshot.

For Klarable: a real Cairo site at golden hour, a site engineer in a helmet
writing on his phone; floating beside him a cream card in IBM Plex: "Daily
report. Tower B, Level 7. Manpower 46. Equipment 3. Photos 12. Issues 1.
Sent 18:04." Then, as the page scrolls, the same card becomes the PDF on the
owner's phone. One Sky block on the masonry device marks "today".

### 3.4 Documentary photography beats illustration for trust (Strong)

Every software seller and Bedrock use real people on real sites. Illustration
appears only as UI or diagrams. NN/g's eyetracking found users "pay attention
to information-carrying images" and "ignore purely decorative images", and
looked longer at photos of "real people who actually work at the company"
than at their bios.

For Klarable: the crew characters are a supporting layer (brand rule) and
fit the "playful" half. Real site photography plus real UI must carry the
trust half. Founders' real photos belong on the page.

### 3.5 Premium comes from restraint, one field of colour, and mono labels (Moderate)

The hard-tech sites look the most expensive and use the fewest elements:
Anduril's black field, Hadrian's navy and gold title block, Bedrock's cream
and taupe, Samsara's single yellow. Each has one colour field, one type
voice, and one device. Mono type appears as labels (Hadrian's boxed "HADRIAN
AUTOMATION INC."), as on engineering drawings.

For Klarable: cream ground, ink type, Sky only for "today", Plex Mono for
times and IDs ("18:04", "DR-0412"), the masonry device as the one art
system. This is already the brand; the benchmarks say: do not add more.

### 3.6 Proof in layers, every number footnoted (Strong)

Order seen on Samsara, ServiceTitan, Jobber: logos, then 3 big numbers, then
named outcomes, then one quote with full name and title, then a fact panel.
ServiceTitan and Housecall Pro footnote every stat with how it was measured.

For Klarable today: no logos, no numbers (never invent). The honest
substitutes, in order: (1) show the product doing the job, in full, with a
sample report PDF a visitor can open; (2) founders with names, faces and
roles; (3) "what we do with your data" facts; (4) specifics that prove
domain knowledge (work weeks per country, offline mode, Arabic names in
sample data are fine even with an English site, consultant sign-off). Leave
an empty, designed slot for the first pilot story.

### 3.7 Trust and limits said plainly (Moderate)

Flock's "This year, we've ... reduced ... data retention from 30 days to 7
days" and "Every search is logged" are the most persuasive lines on its
page, because they are specific and admit a cost. A contractor will ask who
can see his site photos and whether his client can. Say it.

### 3.8 One CTA verb, repeated, plus a phone for those who call (Strong)

ServiceTitan "Get Demo", Flock "Book a Demo" (three variants: "Book a demo",
"Book a Demo", "Get a Demo"; a small sloppiness), Motive "Get a tour",
Samsara "Talk to sales". ServiceTitan, Housecall Pro, Motive and Flock show a
phone number in header or footer.

For Klarable: "Book a demo" everywhere, same case. Under it, a smaller
"or email contact@klarable.com". When WhatsApp comes, it replaces the phone
as the second path, since in Egypt and the Gulf WhatsApp is how business
calls start.

### 3.9 Demo forms ask about size, not budget (Strong)

ServiceTitan: number of techs, office staff yes/no, residential or
commercial. Motive: fleet size bands. None ask for budget on the first form.

For Klarable's later form: name, company, phone (WhatsApp), country (Egypt,
KSA, UAE, other), number of active sites (1, 2-5, 6-20, 20+), trade (EPC,
MEP, facades, civil, rental, other). Five or six fields, one screen.

### 3.10 Every site serves machines too (Strong)

All nine sites I could check have `/llms.txt`. The best (Housecall Pro,
Motive, Bedrock, ServiceTitan) open with a one-sentence definition, then
checkable facts: founding year, location, customers, products, what it is
not. Housecall Pro adds intent tags per link. Titles carry the category
phrase; Google's documentation says title links are drawn from `<title>`,
the main visible title, `<h1>`, `og:title` and `WebSite` structured data,
so these must agree.

For Klarable: a `llms.txt` that starts "Klarable makes Klarable Field, a
mobile app for daily site reports used by construction and contracting
companies in Egypt, Saudi Arabia and the UAE." Then what the report
contains, who uses it (site engineer writes, owner reads), how the PDF
arrives, countries and work weeks, founders, contact, and plain statements
of what is not yet true (no published pricing yet).

### 3.11 Industry and use pages carry the search load (Strong)

Jobber has 47 trade pages with search-shaped FAQs. Samsara has a
construction page naming OEMs (CAT, John Deere, Komatsu). The homepage is the
brand; the inner pages rank.

For Klarable later: "Daily site report app", "Daily report template for
construction (free PDF)", one page each for MEP, facades, civil, equipment
rental, and one page per country ("Daily site reports in Egypt"). A free
daily report template is the obvious lead magnet: Jobber's resources include
"estimate template, bid template, invoice template".

---

## 4. Supporting research

| Source | What it says | Strength | Use for Klarable |
| --- | --- | --- | --- |
| NN/g, "Photos as Web Content" (Nielsen, 2010, reviewed Aug 2026) https://www.nngroup.com/articles/photos-as-web-content/ | Eyetracking: users "pay attention to information-carrying images", "ignore purely decorative images"; real staff photos drew more gaze than bios; on Amazon only 18% of viewing time went to photos | Strong (eyetracking, old but re-reviewed) | Real site photos, real UI, real founders. No decorative stock |
| NN/g, "Tagline Blues" (Nielsen, 2001) https://www.nngroup.com/articles/tagline-blues-whats-the-site-about/ | "A website's tagline must explain what the company does and what makes it unique." Tests: would it fit a competitor? Would anyone claim the opposite? Visitors decide in about 10 seconds | Moderate (expert guidance, old, still matches practice) | Run every hero line through both tests. "Built for What's Next" fails; "Daily site reports, on the owner's phone by 6 pm" passes |
| NN/g, "Scrolling and Attention" (2018) https://www.nngroup.com/articles/scrolling-and-attention/ | 130,000+ fixations, 120 users: 57% of viewing time above the fold, 74% in the first two screenfuls, 81% in the first three | Strong | A Granola-style scroll page is fine, but the first two screens must state the product, show it, and offer the demo. Craft below can be rich, but the message cannot live there |
| Google Search Central, "Title links" https://developers.google.com/search/docs/appearance/title-link | Title links come from `<title>`, main visible title, `<h1>`, `og:title`, anchor text, `WebSite` structured data. Keep titles descriptive and concise; brand at start or end with a delimiter | Strong (primary) | Title: "Daily Site Report App for Construction Companies \| Klarable Field". Keep H1, og:title and title consistent in meaning |

---

## 5. What Klarable should take, concretely

### 5.1 First screen (draft, for testing, not final copy)

- **Title tag:** "Daily Site Report App for Contractors | Klarable Field"
- **Eyebrow (Plex Mono):** `KLARABLE FIELD · DAILY SITE REPORTS`
- **H1 options**, each passing Nielsen's two tests:
  - "Every site's day, on your phone by evening."
  - "The daily site report, written on site and sent by six."
  - Brand-line option, only if the subhead carries the category (Samsara
    pattern): "Built one day at a time." + subhead.
- **Subhead:** "Site engineers fill the day's report on their phone:
  manpower, equipment, work done, photos, issues, tomorrow's plan. You get a
  clean PDF every evening, and every site on one dashboard."
- **CTA:** "Book a demo" (ink button, cream label). Below, small: "30
  minutes. Or email contact@klarable.com."
- **Art:** the photo-plus-floating-card composition (3.3), on the cream
  ground, with the masonry wall and its one Sky block as the frame.

### 5.2 Page order, borrowed from the set

1. Hero (above).
2. "How the day goes" (Housecall Pro's sequence): 07:00 plan, 09:00
   manpower and equipment, 13:00 photos, 16:00 issues, 17:30 signature,
   18:04 PDF in the owner's WhatsApp/email. Times in Plex Mono. One card per
   step.
3. The report itself, full size, openable as a real sample PDF (honest
   proof in place of logos).
4. "For the site engineer / For the owner" (ServiceTitan's two paths), with
   the crew allowed on the engineer side only, small, at the success moment.
5. Built for the region: work weeks per country, offline on site, photos
   that are dated and placed. Hadrian-style live local times for Cairo,
   Riyadh, Dubai.
6. "Your data" block (Flock): who sees what, where it is stored, retention,
   export, no customer data used anywhere else.
7. Founders, with real photos and roles (Canvas's "backed by", in honest
   form).
8. FAQ written as search queries (Jobber).
9. Closing CTA (Motive's tone): "We'd love to show you around." + "Book a
   demo".

### 5.3 Art direction rules drawn from the set

- Photography: Bedrock's brief. Warm light, eye level, real crews in
  helmets, the machine or structure in frame, real smiles. Never posed stock.
- Product art: real UI, believable numbers, real place names, on cream
  cards. Samsara's "paper becomes data" picture is worth recreating with a
  handwritten Egyptian site daily log turning into the Klarable report.
- One device: the masonry wall (Hadrian has the title block, Samsara the
  yellow). Do not add gradients, glows or circuit lines (Motive's generic AI
  look).
- Mono labels in thin boxes for times, IDs, plot numbers: Hadrian's move,
  already in Klarable's type system.
- Alt text on every image, written as a sentence (Flock does this well;
  Bedrock does not).

### 5.4 What to avoid (seen in the set)

- A CTA that promises what the next page does not deliver (Samsara's "Check
  our prices").
- Gifts for demos (ServiceTitan's sunglasses, Housecall Pro's $50 card).
- Leading with "AI" (Motive). Lead with the job.
- Generic future lines ("Built for What's Next", "The Future of ...").
- Stacked pop-ups (Housecall Pro).
- Three spellings of one CTA (Flock).
- Repeated blocks on one page (Bedrock, Jobber construction page).
- Black backgrounds (Anduril): against Klarable's brand and wrong for a
  warm, practical buyer.

---

## 6. Open questions for a follow-up run

- Search the agency case studies behind Samsara's new identity and Motive's
  rebrand, for their stated reasoning (search budget ran out here).
- Read Built Robotics by hand in a browser and add it.
- Check the early, pre-traction versions of Samsara, Jobber and Bedrock in
  the Wayback Machine. Those are the pages most like Klarable's position
  today.
- Find Arabic-region and Gulf competitors' sites (Procore's MENA pages,
  local daily report apps) for the same teardown, since the buyer compares
  against them, not against Anduril.

## Sources

Primary pages fetched (4 Dec 2026):

- https://www.servicetitan.com/ , https://www.servicetitan.com/demo , https://www.servicetitan.com/llms.txt
- https://www.getjobber.com/ , https://www.getjobber.com/industries/ , https://www.getjobber.com/industries/construction-management-software/
- https://www.housecallpro.com/ , https://www.housecallpro.com/llms.txt
- https://www.samsara.com/ , https://www.samsara.com/industries/construction , https://www.samsara.com/resources/plans , https://www.samsara.com/llms.txt
- https://gomotive.com/ , https://gomotive.com/llms.txt
- https://www.flocksafety.com/ , https://www.flocksafety.com/book-a-demo , https://www.flocksafety.com/pricing , https://www.flocksafety.com/llms.txt
- https://www.anduril.com/ (raw HTML payload) , https://www.anduril.com/llms.txt
- https://www.hadrian.co/ , https://www.hadrian.co/about , https://www.hadrian.co/llms.txt
- https://formlabs.com/ , https://formlabs.com/llms.txt
- https://bedrockrobotics.com/ , https://bedrockrobotics.com/technology , https://bedrockrobotics.com/llms.txt
- http://canvas.build/ (redirects to https://www.jlg.com/en/canvas)
- https://www.builtrobotics.com/ (HTTP 403, not assessed)

Research:

- https://www.nngroup.com/articles/photos-as-web-content/
- https://www.nngroup.com/articles/tagline-blues-whats-the-site-about/
- https://www.nngroup.com/articles/scrolling-and-attention/
- https://developers.google.com/search/docs/appearance/title-link
