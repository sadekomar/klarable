# G16. The decisions behind the craft: Granola, Linear, Raycast, Attio, Ramp

B1 and G7 could not read designer interviews or the pre-traction pages of
the benchmark sites. This track went after the decisions behind the craft:
how these teams chose their art, how they balanced playful and
professional, how long things took, what they cut, and how they launched
with no proof. Then: what changes in Klarable's scroll page plan
(`docs/landing/research/taste/t3-brand-concept.md`, section 5).

Researched 4 Dec 2026.

## How this was researched, and the limits

- **Web search was not available.** The shared search budget for this run
  was used up before this track started (the tool returned "limit: 200
  WebSearch calls per turn"). So I could not discover new interviews,
  podcasts, Figma Config videos or press pieces by search. Everything below
  comes from URLs I could reach directly: the companies' own blogs and
  sitemaps, the agency site, Dive Club's sitemap, Product Hunt launch
  lists, and Arquivo.pt (the Portuguese web archive, which G7 found works).
- **What I read in full.** I pulled raw HTML with curl and turned it into
  text myself, so the quotes below are verbatim, not a summariser's
  paraphrase. Total: 6 Granola posts, 1 Granola case study by Ragged Edge, 3
  archived Granola homepages, 9 Linear posts (including Karri Saarinen's
  Config 2025 keynote text and the 2019 seed post), 6 Raycast posts, 3 Attio
  posts, 4 Ramp pages plus Ramp's archived September 2020 site bundle, 5
  Dive Club articles, 4 Product Hunt launch lists.
- **Still not readable.** The Wayback Machine still refuses this machine
  (connection closed). The Wayback API confirms a linear.app capture on
  20 Apr 2019, but the page cannot be opened. The UK Web Archive answered
  but has no copies of raycast.com, linear.app or granola.so. Arquivo has no
  Linear before June 2021, no Raycast before May 2021, no Granola before
  March 2025 and no tryramp.com at all. Linear's April 2019 announcement on
  Medium returns 403. Product Hunt pages return 403 to curl; WebFetch could
  read the launch lists but not maker comments. Dive Club's Raycast deep
  dive is a video page with no transcript.
- **Not found at all.** No source I could open describes how long any
  single homepage section took to design, or which homepage sections were
  cut. Where I give timings, they are for whole projects (a redesign, a
  pre-launch period, a feature polish sprint). I say so each time.
- **Evidence ratings.** High: the company's or agency's own dated words, or
  an archived page. Medium: first-party but promotional (agency case study
  results, growth claims), or a third party retelling. Low: my inference.

## The one-paragraph read

The craft at these companies came from a few hard choices made early, not
from polish added late. **They fixed the message before the art.** Granola
kept almost the same H1 and the same rough-notes demo through its whole
rebrand; Ramp chased "message-market fit" before scale. **They picked art
from one metaphor tied to the product's job,** then built a system so the
art could be made again without the agency (Granola's "findings" and its
in-house generator, Raycast's keycap icon, Attio's hands). **They set the
playful dial by audience,** not once for the whole brand (Granola ran a
minimal campaign for insiders and a playful one for newcomers). **They put a
human hand in on purpose** (a hand-drawn logo, a script made from the
co-founder's handwriting). **They kept the team that decides small and moved
fast** (Linear's redesign: about six weeks, "3-5 people with good taste").
And **before proof, they launched on a belief and a small, honest door:** a
waitlist with qualifying questions, a pay-if-you-want plan, a free audit as
a service, founders' names and backers' names. None of them faked proof.

## 1. Granola

### 1.1 Why they rebranded: the first identity was rushed

Sam Stephenson (co-founder, design), "Meet the new look Granola", 2 Feb 2026,
https://www.granola.ai/blog/a-new-look-for-granola (high):

> "Our original identity was thrown together in a few frantic days, and it
> showed. Show our old homepage to someone who'd never used Granola and we
> looked like any other SaaS company. That got us pretty far, but we'd
> outgrown it."

**Decision:** ship a plain brand fast, earn traction with the product, then
invest in craft. Granola got to a $20M Series A on the plain brand (see
1.6). The rebrand came after.

**For Klarable:** Granola could afford a plain first page because its buyer
could try the app free in minutes. Klarable's buyer cannot (G7 made the same
point). So Klarable has to pay for craft up front. That is the opposite
order to Granola, and it is the right one.

### 1.2 How they chose the agency

Same post (high):

> "We wanted to find a partner here in London to help us bring this to
> life. Ragged Edge is a studio whose work everyone on our design team had
> independently admired for years. So we were over the moon to discover
> they were already heavy Granola users."

**Decision:** a local studio whose designers were already users. The people
making the brand understood the product from the inside.

### 1.3 The brief: calm product, busy users

Same post (high):

> "The main design challenge was this: Granola feels calm and steady to
> use, but the people using it have fast-paced, high-energy work lives. How
> do you make a brand that acknowledges (and celebrates) that reality, but
> still feels like a calm presence inside it?"

> "We landed on something approachable and optimistic, a bit rough around
> the edges, but sharp enough to feel like a serious tool. Calm, but with
> energy underneath. We kept the green but gave it a proper system."

> "The new logo is hand-drawn and deliberately imperfect. It doesn't look
> like something a committee would produce, which is the point."

**Decision:** name the tension (calm tool, chaotic users) and design for
both sides of it. Keep the one existing asset people knew (the green), but
systemise it.

**For Klarable:** our tension is the same shape. The site is chaotic (dust,
WhatsApp piles, late reports); Klarable is the calm, level record. The
masonry wall already answers this: every block lowered and set level, in a
messy world. Write this tension into the brief for every section.

### 1.4 The art: "findings", a cut-and-paste world of a working day

Ragged Edge, "Granola rebrand and campaign",
https://raggededge.com/partnerships/granola (high for what they made;
medium for the results they claim):

> "By rejecting the overly sanitised AI aesthetic in favour of the
> messiness of human progress, Granola became one of the most talked-about
> rebrands of the year."

> "This is the AI brand that captures the messy middle of work. The toil
> before the breakthrough, the hard work before progress. In a category
> where most design is cold, clinical and devoid of emotion, Granola stands
> out for its humanity. Handcrafted, witty and warm. Balancing a
> lighthearted attitude with the passionate focus to meet ambitious doers
> where they are."

> "Our cut and paste illustration style (we call them 'findings') is
> carefully crafted and layered, telling the story of a working day well
> spent. To keep things fresh, an interactive tool, built in-house, helps
> the Granola team create infinite executions at will."

> "The hand-drawn logo shows that the path to growth is never a straight
> line. And it's a 'G'."

> "To put the human hand at the heart of the identity, we worked with NaN to
> create a bespoke script based on the handwriting of Sam, Granola's
> co-founder."

Decisions behind the art:

1. **Define it against the category.** AI brands look "cold, clinical";
   Granola chose "the messiness of human progress". The art strategy is a
   position, not a style.
2. **One subject: a working day well spent.** Every illustration tells part
   of the same story. That is why the posters, film photos and objects read
   as one set (B1 described this on the live page).
3. **A generator, not a gallery.** The agency built a tool (B1 saw its
   inputs: Make, Feeling, Metaphor, Colour) so Granola's own team can make
   new art for ads, social and the app without going back to the agency.
4. **A real human hand.** The logo is hand-drawn. The script is made from
   the co-founder's handwriting. Both are hard to copy and cannot be
   generated.

Credits in the case study: Granola team "Sam, Chris, Jack, Rob, Tikhon,
Ruari, Luke, Rob, James, Michael, Vicky, Tanya, and Rocco", plus "Ellis
Hamburger, Vincent Chan, NaN and Charlie McKay". The individual
illustrators are not named beyond this. Stephenson's post names the product
designers: "Tikhon and Luke on the desktop app, James on the website, Ru and
Tom on iOS". I could not find interviews with any of them (no search).

### 1.5 Playful versus professional: they split the dial by audience

Ragged Edge (high for the plan, medium for results):

> "Our first campaign in San Francisco was strikingly minimal and quietly
> confident, centred on the power of presence to speak directly to tech
> audiences aware of or already using Granola."

> "The following campaigns in New York and London spoke to a larger
> audience, bringing levity and fun to explain exactly what Granola is (the
> AI notepad, not the breakfast)."

> "Less SaaS, more EQ. The brand voice speaks to progress and presence when
> it counts, adding wit and levity where it's needed."

**Decision:** people who already know you get restraint. People who do not
know you get wit, but the wit is used to explain what the product is, not
to decorate.

**For Klarable:** this matches `brand/system/mascot-role.md` (owner dial 1,
engineer dial 3, WhatsApp dial 4). One addition: Granola's jokes do a job.
"The AI notepad, not the breakfast" clears up a real confusion. Klarable's
playful moments should also explain something (the crew member named for
each product part, the Sent moment), never just decorate.

### 1.6 What stayed the same through the rebrand: the message and the demo

I compared three archived Granola homepages with the live one (B1).

- March 2025, archived page (high):
  https://arquivo.pt/wayback/20250313183833/https://granola.ai/ . H1 "The AI
  notepad for people in back-to-back meetings". Sub "Granola takes your raw
  meeting notes and makes them awesome". The demo shows rough typed notes
  with real typos: "100, growingg", "Use tuesday.ai, v manual", "180".
  Proof: "Trusted by individuals at" plus two quotes, each labelled
  honestly with the person's role, "John Borthwick, Investor, Betaworks"
  and "Adriana Vitagliano, VC, Firstminute". CTA "Try Granola for a few
  meetings today. It's free to get started". Footer "Made with ♥︎ in
  Shoreditch".
- September 2025, archived page (high):
  https://arquivo.pt/wayback/20250912120304/https://www.granola.ai/ . Same
  H1, same demo, same quotes. Banner changed to "NEW: Granola for your
  team".
- December 2026, live page (B1): H1 "The AI notepad for back-to-back
  meetings". The demo is still rough notes turning into clean notes. "Made
  with ♥ in Shoreditch" is still in the footer.

**Decision (my inference, medium):** the rebrand changed the art, type,
colour system and logo. It did not touch the H1, the core demo or the
closing line. The message was already proven, so they kept it and dressed
it better.

**For Klarable:** fix the H1, the descriptor and the hero demo first, and
test them on real owners. Then spend the art budget. Do not let a new
illustration idea reopen the headline.

### 1.7 How they launched with no proof

- **No landing page for a year.** Jim Fisher (founding engineer), "How to
  evolve a product", 25 Jun 2024,
  https://www.granola.ai/blog/how-to-evolve-a-product (high): "we avoided
  all launches, landing pages, and docs." "At Granola, we deliberately
  spent a long time pre-launch. We targeted a small niche, and manually
  onboarded everyone. This reduced distractions, made it easier to throw
  stuff away, and helped us practice for when we eventually did build a
  landing page and onboarding." "After 12 months, we now think we've found
  our product."
- **One dashboard: individual users, not averages.** Fisher, "Start with a
  dot-plot", 10 May 2025, https://www.granola.ai/blog/dot-plot (high): "for
  the entire year before launch, the dot-plot was the only dashboard on our
  wall." It shows each user, sorted by sign-up, with meetings per day.
- **Launch on a belief, not proof.** Chris Pedregal (CEO), Series A post,
  https://www.granola.ai/blog/series-a (high): "We refined Granola with a
  closed group of beta testers, before launching in May 2024 with a
  message: if you think your judgment is valuable, you should not outsource
  that judgment to AI. AI should help you think better. It should not be
  thinking for you. The message resonated."
- **The launch post sold the idea with a metaphor.** Pedregal, "Introducing
  Granola", 22 May 2024, https://www.granola.ai/blog/announcement (high):
  "Using LLM products today feels a lot like using early cars in the 1800s:
  clearly magical, clearly going to change the world, and really hard to
  drive." And the product's colour rule, explained in one line: "everything
  from you is in black, everything else is in gray." The only credential
  was the founders' last startup: "At our previous startup, Socratic, we
  used AI to help millions of students learn."
- **Product Hunt did not make it.** The launch list,
  https://www.producthunt.com/products/granola/launches (medium, read via
  WebFetch), shows the 22 May 2024 launch with no daily rank badge, while
  later launches in 2025 ranked #4 and #5 of the day. Traction came from
  word of mouth among senior people, per the Series A post: "In companies
  where Granola lands, it spreads like wildfire, starting with a senior
  leader."
- **Their best-known quotes are from investors who use it.** The Granola
  2.0 post, 14 May 2025, https://www.granola.ai/blog/two-dot-zero (high),
  lists angels including "Guillermo Rauch (Vercel)", "Karri Saarinen
  (Linear)" and Nat Friedman (lead investor via NFDG). All three are quoted
  on today's homepage (B1). In 2025 the page labelled such quotes
  "Investor". Today it shows job titles.

**For Klarable:** launch on a belief, stated once, plainly. Klarable already
has one in `brand/platform.md`: being seen over watching, the foreman's side
of the story. Name backers or advisers only if real, and label their role
honestly, as Granola did in 2025.

### 1.8 How they work: time boxes and Friday demos

- Mehedi (engineer), "Building Snapshots", 6 Oct 2025,
  https://www.granola.ai/blog/some-ideas-take-a-few-fridays (high): the
  feature went through Friday demos from January to September, then "We
  basically went from final rough demo to polished product in one weeklong
  sprint". On cutting: the first version (a screenshot button) "didn't
  really feel like Granola to me. You still had to reach for it". They cut
  it because it broke the product's one promise (stay present).
- Fisher, "Don't animate height" (B1): a transform-only rewrite cut CPU from
  15% to 6%.

**For Klarable:** a cut test that works: does this section or animation
keep the one promise (the owner knows today, before anyone asks)? If not,
cut it, however good it looks.

### 1.9 After traction: content at scale

Granola's sitemap lists **290 blog URLs** (counted 4 Dec 2026,
https://www.granola.ai/sitemap.xml). Most are search-led guides and
templates ("daily standup meeting template", "how to write meeting notes",
tool comparisons). This came long after launch. G7 and S3 already warn
against mass pages before there is anything to say. Klarable should copy the
idea (useful templates for the exact buyer), not the volume.

## 2. Linear

### 2.1 The early pitch: quality as the whole point

Karri Saarinen, "Linear's Next Chapter: Announcing our $4.2M Seed Round",
21 Nov 2019,
https://linear.app/now/linear-s-next-chapter-announcing-our-usd4-2m-seed-round
(high):

> "We want to bring some of the magic back to computers and software. The
> software you use daily to accomplish your work should be of the highest
> quality. It should feel exciting and enticing."

> "The need for a new solution to help product teams came from our personal
> experiences of designing and building software for successful and
> fast-growing companies like Uber, Airbnb, and Coinbase."

> "Since our announcement, we have had thousands of small and large
> companies sign up to our waitlist ... Today, hundreds of companies are
> using Linear daily to build software. We are especially excited to
> support next-generation companies like Pitch, Render, Albert, Curology,
> Spoke, Compound and several new YC startups."

It ends: "If you want to try out Linear in your team, sign up for the
waitlist". Seven months after the April 2019 announcement, the proof was:
founders' past companies, waitlist size, small named customers, and named
angels (Dylan Field of Figma and others).

### 2.2 How they ran the waitlist: qualify, then hand-pick

Tuomas Artman (co-founder), "Rethinking the startup MVP", 28 Feb 2024,
https://linear.app/now/rethinking-the-startup-mvp-building-a-competitive-product
(high). Sign-up asked six questions:

> "What's the size of your company? What's your role? What project
> management solution are you currently using? What version control system
> are you using? Why do you want to try Linear? What's your pet peeve with
> current solutions?"

> "We then handpicked founders of small companies with pet peeves we were
> already addressing. Founders are usually happy to chat and are also more
> forgiving if functionality is missing."

On asking for money before launch:

> "Users didn't have to pay to use Linear during beta, but if they went
> into their settings, they found a 'Friends of Linear' plan offering
> nothing more than our gratitude."

On the MVP bar in a crowded market:

> "Since many of us are building in a crowded market, the bar for a
> competitive, public-ready MVP is much higher than the MVP for a novel
> idea, since users have options."

And a warning that also applies to Klarable's founders: "Don't just ask your
friends though. When we first started, I did this and my friend came back
and said his current solution was fast enough".

**For Klarable:** daily site reports are a crowded, existing category
(WhatsApp, Excel, paper, Procore, Raken, local tools). Linear's point holds:
the first public version must already be visibly better. The demo form can
work like Linear's waitlist: a few questions that let Omar and Mohammed
pick the right first companies.

### 2.3 Quality as the growth engine, in Saarinen's own words

Saarinen, "Why is quality so rare?", adapted from his Figma Config keynote,
May 2025, https://linear.app/now/why-is-quality-so-rare (high):

> "In a crowded market of issue tracking tools, Linear stood out through
> quality. Quality creates gravity, it pulls people in rather than
> requiring us to push."

> "Linear became profitable by year two. And by year four, we had more than
> 10,000 paying customers with effectively zero marketing spend."

How they decide, from the same talk:

> "We evaluate decisions by asking 'does this improve quality?' not just
> 'will this ship faster?'"
> "We believe 3-5 people with good taste make better decisions than large
> committees"
> "We don't ship half-baked experiences; we test incomplete products
> internally first"

And the line on metrics: "Even we, as designers, stopped asking; 'Does this
feel right?.' Instead, we started asking: 'Does it convert?'"

The growth numbers are Linear's own claim (medium). The working rules are
first-hand (high).

### 2.4 How long it took, and what they cut

Linear's UI redesign is the clearest timed project I found. "How we
redesigned the Linear UI (part II)",
https://linear.app/now/how-we-redesigned-the-linear-ui (high):

- **Concept first, alone.** Saarinen did the concept work himself in Figma
  in summer 2023, exploring hundreds of screens, because pulling a designer
  off product work would stall other projects.
- **Cut to keep scope safe.** Navigation was set aside: the problems were
  complex, needed heavy engineering and would change how people used the
  product. Some header variations were postponed.
- **About six weeks.** Romain Cascino said the project took about six weeks,
  starting with an offsite where the first working version came together
  within the week. "We couldn't treat it as a side project."
- **Behind a flag, compared side by side.** A toggle in the developer
  toolbar let anyone compare old and new UI.
- Saarinen's rule: "It's always better to do a redesign quickly."

From "A design reset (part I)", 27 Mar 2024,
https://linear.app/now/a-design-reset (high), on getting a yes:

> "A secret I've learned is that when you tell people a design is a
> 'concept' or 'conceptual' it makes it less likely that the idea is
> attacked from whatever perspective they hold ... It becomes something
> easier and easier to say yes to, not something to say no to."

And from the March 2026 refresh, Charlie Aufmann and Maxime Heckel, "A
calmer interface for a product in motion",
https://linear.app/now/behind-the-latest-design-refresh (high), two
principles that fit a marketing page as well as an app:

> "Don't compete for attention you haven't earned"
> "Structure should be felt not seen"

They cut icon use, removed coloured icon backgrounds and softened borders.
"If most people don't immediately notice what changed, that's probably a
good sign."

### 2.5 Polish as a habit, with a time limit

"Quality Wednesdays", https://linear.app/now/quality-wednesdays (high): each
engineer fixes one small flaw a week and shows it at the Wednesday meeting.
"Many of these quality fixes take 30 minutes or less. None should take more
than an hour or so." "Over the last two years we've completed more than
1,000 small acts of polish". The example that started it: one button
"darkened instantly when the mouse moved away, rather than fading out over
150 milliseconds as it should have."

**For Klarable:** once the page is built, run the same loop on it: a running
list of small flaws, each fix under an hour, reviewed weekly. Polish is a
habit, not a phase.

### 2.6 Early Linear pages: what could and could not be seen

- 2019 page: confirmed captured on 20 Apr 2019 by the Wayback API, not
  readable here. The April 2019 Medium announcement
  (https://medium.com/linear-app/announcing-linear-e64e79581d01, linked from
  the seed post) returns 403.
- Product Hunt (medium, via WebFetch,
  https://www.producthunt.com/products/linear/launches): the page shows a
  "#1 of the day" award dated 30 June 2020, about 14 months after the
  announcement, plus a 2020 Golden Kitty. The launch list itself starts in
  December 2020.
- June 2021 page (archived, in G7): "The issue tracking tool you'll enjoy
  using", "< 100ms Built for speed", a tweet wall, a podcast.

## 3. Raycast

### 3.1 Nine months with a small beta, then a public launch on three facts

"Hello World", 29 Oct 2020, https://www.raycast.com/blog/hello-world
(high):

> "For the last 9 months, we have been crafting Raycast and we are excited
> to share three announcements today"

Public beta, a $2.7M seed (Accel, Y Combinator, named angels), a developer
program. The proof: "thousands of developers have signed up for our waiting
list". The trust line, written as a rule: "The app doesn't require a login
and sensitive data is encrypted on the local hard drive. All API requests go
directly to the third party services and we don't track any sensitive
information." It ends: "Thank you for being part of our journey."

### 3.2 Three design principles, and how they chose the icon's metaphor

Thomas Paul Mann (CEO), "A fresh look and feel", 19 Jul 2022,
https://www.raycast.com/blog/a-fresh-look-and-feel (high):

> "Here at Raycast, we have three design principles: fast, simple, and
> delightful."

On the new app icon:

> "We experimented with metaphors to bring a three-dimensional look to our
> icon, trying glass cubes, magnifier glasses, and more. But what stuck was
> a keycap. The keycap represents our focus on the app's keyboard
> accessibility."

They brought in an outside icon designer, James McDonald, with a short
brief: "We want to revamp our icon set completely". His rule: "The icons
follow the same rules for stroke width and corner radii."

**Decision:** try several metaphors, keep the one that says what the
product does (keyboard first). Klarable already made this choice: one block
laid per day says what the product does. The lesson is to stop exploring
once the metaphor explains the product.

### 3.3 Where Raycast's famous art came from: placeholders behind the UI

Stuart Regan, "Making a Raycast Wallpaper", 6 Jul 2021,
https://www.raycast.com/blog/making-a-raycast-wallpaper (high):

> "Behind the app interface, a gradient color will be applied to give the
> impression of the real thing, and the app being used in context."

> "Those placeholder wallpapers occasionally get turned into wallpapers for
> our desktops ... and so we made a repository for some of them to be
> shared and downloaded with you, our community."

**Decision (as told):** the art began as a stage for the product UI, not as
art. It became a brand asset, then something fans download. Granola's film
photos work the same way (B1): a "desk" for the UI to sit on.

**For Klarable:** the wall and the site photos should be the stage the
phone and the PDF sit on. If an art piece does not hold up a product card,
ask why it is there.

### 3.4 Playful inside a professional tool: earned, small, on Fridays

"We hack every Friday", 22 Jun 2022,
https://www.raycast.com/blog/we-hack-every-friday (high): Raydays produced
real features and also "silly things like the confetti cannons or a
lightsaber cursor for May 4th". The play lives in small, optional corners.
The core stays "fast, simple".

### 3.5 Launching things: aligned spikes, and honesty about gaps

- Pedro Duarte, "The Hype Team", 5 Jun 2024,
  https://www.raycast.com/blog/hype-team (high): "One way we create
  effective brand awareness is by consciously generating spikes." They line
  up videos, posts, the newsletter and sometimes a side project with each
  release, so one launch reaches further. "We're intentional about what we
  share, what we promise, and when we deliver on that promise."
- "The New Raycast", 14 May 2026, https://www.raycast.com/blog/the-new-raycast
  (high), has a section called "What's not in yet": "Honest caveat: this is
  a beta, and a few things from the current Raycast aren't here yet."

**For Klarable:** on launch day, publish the page, a founder post, a free
daily report template and a short video together. Say plainly what is not
ready (CRM, office app, WhatsApp contact).

## 4. Attio

### 4.1 Copy and image made together, 250 rounds

"What AI can't change: Behind Attio's latest brand campaign",
https://attio.com/blog/behind-attios-latest-brand-campaign (high, undated on
the page):

> "Marketing and Studio developed the copy and visual together, working
> through more than 250 iterations before the words held up on their own."

> "That is a significant product story. The challenge was expressing the
> ambition behind it without trying to explain the entire product on a
> billboard."

> "Hands became the shorthand for that moment. By getting close to the
> gesture, the images could stay deliberately ambiguous ... The image stays
> familiar. The claim looks forward. That tension is the campaign."

**Decisions:** words and pictures are made in the same room, at the same
time. The image carries a familiar feeling; the words carry the new claim.
Do not try to explain the whole product in one frame.

**For Klarable:** each scroll section needs its line and its art made
together, and tested together. A familiar site image (a slab being poured, a
foreman's hand on a phone) can carry the feeling while the line carries the
claim ("Before anyone asks.").

### 4.2 Naming and domain: choose for search and for speech

"How we chose the name Attio", https://attio.com/blog/how-we-chose-the-name-attio
(high): ".com domain was our one non-negotiable requirement". They judged
names on spelling, pronunciation "in different accents", competitiveness
("Could we rank at the top of search results?") and feel. Klarable already
owns klarable.com. The accent test matters for an Egyptian and Gulf
audience: check that "Klarable" is said the same way by Arabic speakers on
a sales call.

### 4.3 Pre-traction (from G7)

Attio ran about two years on screenshots and an "Alpha" sign-up. The seed
post, https://attio.com/blog/seed-round (high), shows the proof they used
at that point: "most new teams start getting value from Attio in under 2
minutes", a timed claim they could stand behind. Product Hunt shows the
public launch only on 3 March 2023 (#1 of the day), years after the alpha
(https://www.producthunt.com/products/attio/launches, medium).

## 5. Ramp

### 5.1 "Message-market fit" before product-market fit

Eric Glyman (CEO), "Lessons learned", https://ramp.com/blog/eric-glyman-lessons-learned
(high, first-hand interview transcript):

> "We wanted to achieve a message-market fit. If you could build the thing,
> and it actually worked, would people care about it? Is there some unique
> message that if you launched, people would actually say, 'I want to try
> this, this elevator pitch works on me.'"

> "We incorporated in March of 2019 and brought on our first customer in
> August. And we launched in Feb 2020 with this moniker of 'the credit card
> that wants to help you spend less.'"

He also says they "didn't really hit true product market fit until later
that year." So the message came first, and it was a stance against the
category (cards that make you spend more).

### 5.2 Ramp's site seven months after launch (archived, September 2020)

The fintech moved to ramp.com in 2020; before that the domain belonged to a
video company (Arquivo's March 2020 capture shows "Enterprise Content
Delivery Network"). The September 2020 page is a React app whose copy lives
in its JavaScript bundle. I read it from Arquivo:
https://arquivo.pt/wayback/20200916005819/https://ramp.com/ and
https://arquivo.pt/wayback/20200916005901/https://ramp.com/static/js/main.e558793b.chunk.js
(high, archived).

What it said, verbatim:

- Title: "Ramp | The Corporate Card Built for Savings". Description: "Grow
  more. Waste less."
- The stance: "Unlike other cards that entice you to spend more using
  complicated reward programs, Ramp is the only card built around keeping
  your money in your bank account." "A dollar saved is 100x better than
  points." "Cutting-up the credit card industry."
- **A free service as proof:** "Now, in response to COVID-19 and an
  uncertain economy, we're offering a free savings check-up to Series A+
  companies looking to reduce burn." And the result of that service, stated
  with its sample size: "Since the start of the COVID-19 pandemic we've
  delivered complimentary audits for +25 companies and saved them an
  average of $130,000 each." CTA: "Request a Savings Report".
- **Specific, believable product moments:** "Sam and Amanda are both paying
  for SendGrid. Save $19.99/month by sticking to a single business plan."
- **A qualifying question in the form:** "My average monthly card spend
  is:" with bands (under $10,000 up to above $250,000).
- Doors: "Apply now", "Request a demo", "Request a Card".

**Decision:** before Ramp had logos, it sold a free piece of expert work
(an audit) that showed the product's value on the buyer's own data, then
reported the result honestly, with the count of audits.

**For Klarable:** this is the strongest honest proof pattern for a
company with no customers. A "free daily report check-up": the owner sends
one week of a site's WhatsApp reports (photos, voice notes, Excel), and
Omar or Mohammed send back what that week looks like as Klarable PDFs and a
dashboard. Only after real check-ups are done can the page say how many.

### 5.3 Ramp for Construction: how a big brand writes for our buyer

"Ramp for Construction", https://ramp.com/blog/ramp-for-construction-launch
(high, Ramp product page post by Carl King):

> "A foreman spending $88.69 at Home Depot for the Hudson Yards Office
> Tower can snap a picture of the receipt, confirm the cost code, and select
> from a pre-filtered list before leaving the store."

> "Cost overruns don't happen at month-end. That's just when finance finds
> them."

> "Stop reconstructing the job at month-end. Control it while the work is
> happening."

**For Klarable:** one person, one exact amount, one named place, one action,
in one sentence. Our version needs invented private sites (FINAL.md bans
real developers), for example: "At 5:40 pm the site engineer at a villa
compound in New Cairo logs 42 workers, an excavator idle for 2 hours and
three photos of the rebar delay. The owner has the PDF at 6." Mark it as
sample data. And Ramp's two-line contrast ("doesn't happen at month-end;
that's just when finance finds them") is a model for Klarable's owner
section: problems don't happen at 10 pm; that's just when the owner hears
about them.

## 6. What Dive Club adds (design commentary)

Dive Club (Ridd's design podcast and newsletter) is commentary, not primary
research, so medium at best. Three pieces are useful here.

- **On art in the AI era**, "The next wave of web design",
  https://www.dive.club/ideas/the-next-wave-of-web-design : "When a
  generated image is the show, it can feel cheap." "IMO what separates
  Perplexity's imagery is the quality of the underlying metaphor." "But
  once you add a bit of motion, it creates a feeling of quality because you
  know you can't replicate it as easily." This backs Klarable's choice of
  one owned metaphor (the wall) built in code, over generated imagery.
- **On testimonials**, "Break up your wall of love",
  https://www.dive.club/ideas/break-up-your-wall-of-love : "3-5 well-placed
  quotes can have more impact than 25 thrown in a grid." Put each quote
  next to the claim it supports, and one above the closing CTA. For
  Klarable later: when the first real quote arrives, weave it into the
  owner section, not a separate wall.
- **On a single vision**, "What it looks like to design with soul",
  https://www.dive.club/ideas/designing-with-soul : on Amie, "Why Dennis
  didn't ask for feedback on the launch website"; "Feedback is obviously
  valuable. But too much can dilute your work." This matches Saarinen's
  "3-5 people with good taste".

## 7. Decisions table

| # | Decision | Who | Quote (short) | Source | Strength |
| --- | --- | --- | --- | --- | --- |
| 1 | Ship a plain brand, invest in craft after traction | Granola | "thrown together in a few frantic days, and it showed" | granola.ai/blog/a-new-look-for-granola | High |
| 2 | Hire a studio whose people already use the product | Granola | "they were already heavy Granola users" | same | High |
| 3 | Name the tension and design for both sides | Granola | "Calm, but with energy underneath" | same | High |
| 4 | Art defined against the category | Granola / Ragged Edge | "rejecting the overly sanitised AI aesthetic" | raggededge.com/partnerships/granola | High |
| 5 | One art subject: a working day | Ragged Edge | "telling the story of a working day well spent" | same | High |
| 6 | Build an art generator for the in-house team | Ragged Edge | "create infinite executions at will" | same | High |
| 7 | Put a real human hand in the identity | Ragged Edge / NaN | "based on the handwriting of Sam" | same | High |
| 8 | Minimal for insiders, playful for newcomers | Ragged Edge | "strikingly minimal and quietly confident" | same | High |
| 9 | Keep the H1 and demo through the rebrand | Granola | (compared pages) | arquivo.pt 2025 captures vs live | Medium (inference) |
| 10 | No landing page for a year; onboard by hand | Granola | "we avoided all launches, landing pages, and docs" | granola.ai/blog/how-to-evolve-a-product | High |
| 11 | Launch on a belief | Granola | "you should not outsource that judgment to AI" | granola.ai/blog/series-a | High |
| 12 | Cut what breaks the one promise | Granola | "didn't really feel like Granola" | granola.ai/blog/some-ideas-take-a-few-fridays | High |
| 13 | Waitlist with six qualifying questions | Linear | "handpicked founders of small companies" | linear.app/now/rethinking-the-startup-mvp... | High |
| 14 | Pay-if-you-want before launch | Linear | "'Friends of Linear' plan" | same | High |
| 15 | Quality as the way to win | Linear | "Quality creates gravity" | linear.app/now/why-is-quality-so-rare | High (rules), Medium (numbers) |
| 16 | Small group decides | Linear | "3-5 people with good taste" | same | High |
| 17 | Redesign fast, with cuts | Linear | "about six weeks"; navigation set aside | linear.app/now/how-we-redesigned-the-linear-ui | High |
| 18 | Call early work a "concept" | Linear | "easier and easier to say yes to" | linear.app/now/a-design-reset | High |
| 19 | Don't compete for attention you haven't earned | Linear | principle, verbatim | linear.app/now/behind-the-latest-design-refresh | High |
| 20 | Polish as a weekly habit, under an hour each | Linear | "None should take more than an hour" | linear.app/now/quality-wednesdays | High |
| 21 | Nine months, small beta, then public | Raycast | "For the last 9 months, we have been crafting" | raycast.com/blog/hello-world | High |
| 22 | Trust written as a rule | Raycast | "doesn't require a login" | same | High |
| 23 | Pick the metaphor that says the job | Raycast | "what stuck was a keycap" | raycast.com/blog/a-fresh-look-and-feel | High |
| 24 | Art began as a stage for the UI | Raycast | "give the impression of the real thing" | raycast.com/blog/making-a-raycast-wallpaper | High |
| 25 | Launches as aligned spikes | Raycast | "consciously generating spikes" | raycast.com/blog/hype-team | High |
| 26 | Say what's not ready | Raycast | "Honest caveat: this is a beta" | raycast.com/blog/the-new-raycast | High |
| 27 | Copy and image made together | Attio | "more than 250 iterations" | attio.com/blog/behind-attios-latest-brand-campaign | High |
| 28 | Familiar image, forward claim | Attio | "The image stays familiar. The claim looks forward." | same | High |
| 29 | Message-market fit first | Ramp | "this elevator pitch works on me" | ramp.com/blog/eric-glyman-lessons-learned | High |
| 30 | Free expert service as proof, with its count | Ramp | "complimentary audits for +25 companies" | arquivo.pt 2020 Ramp bundle | High |
| 31 | One person, one amount, one place | Ramp | "A foreman spending $88.69 at Home Depot" | ramp.com/blog/ramp-for-construction-launch | High |

## 8. What changes in Klarable's scroll page plan

The plan being changed is the nine-section table in
`docs/landing/research/taste/t3-brand-concept.md`, section 5 (Hero, One day
on site, Sent, Before anyone asks, The PDF every evening, The record, Meet
the crew, Built one day at a time, Finale). Each change names the decision
above that drives it.

### A. Order of work (before any more art)

1. **Lock the message first, then the art (decisions 9, 29).** Freeze the
   H1, the descriptor line and the hero demo script. Test them with five
   real owners or PMs on a call: can they say back what Klarable does after
   10 seconds? Only then polish art. Do not reopen the H1 for an art idea.
2. **Write each section's line and art together (decision 27).** For every
   section, one sheet: the line, the art beat, the product card. Iterate
   them as a pair. Attio needed 250 rounds for one campaign; budget for many
   rounds on the hero and the owner section.
3. **Time-box the build and call drafts concepts (decisions 17, 18).**
   Linear redesigned a whole product UI in about six weeks with cuts. Set a
   fixed window for the scroll page (for example six weeks) and a cut list
   up front. Show Omar and Mohammed "concepts", not "the design".
4. **Keep the deciding group to 3-5 people (decision 16).** Omar decides on
   taste; Mohammed checks every line against what owners actually say. No
   wider review rounds.
5. **Start a polish loop on launch day (decision 20).** A running list of
   small flaws on the page, each fix under an hour, reviewed weekly.

### B. Section by section

6. **Hero (section 1): rough input, clean output, with a colour rule
   (Granola's black and grey, decision 9).** The current plan opens on the
   wall being laid. Add Granola's proven device: the engineer's rough
   entries, with real-looking shorthand and a typo ("42 workrs", "excavtr
   idle 2h", "rebar late"), turn into a clean PDF line. Mark "typed on site"
   versus "formatted by Klarable" with one colour rule (ink versus stone, no
   green, per FINAL.md). The wall frames the demo. It is the stage, not the
   subject (decision 24).
7. **Hero copy: a stance, not just a description (decisions 11, 29).**
   Ramp sold "the credit card that wants to help you spend less" against
   cards that make you spend more. Keep the plain H1 that says what it is,
   and give the sub-line a stance against the WhatsApp pile, for example
   (draft only, test against `brand/verbal.md`): "One daily report from
   every site, by evening. Not a WhatsApp group." 
8. **One day on site (section 2): Ramp-style sample sentences (decision
   31).** Each step names one person, one number, one invented place, one
   action, labelled "sample". Never a real developer or a real customer.
9. **Sent (section 3) stays the only big crew moment (decisions 8, 19).**
   Linear: "Don't compete for attention you haven't earned." The Closer's
   celebration is earned here. Remove any cursor-following or idle crew
   motion in the hero and the owner section, so Sent stands out.
10. **Before anyone asks (section 4): the owner gets the quiet register
    (decision 8).** Granola gave insiders "strikingly minimal and quietly
    confident". The owner (dial 1 of 5) gets the data wall and plain words.
    Add a Ramp-style two-line contrast: "Problems don't start at 10 pm.
    That's just when you hear about them." (draft).
11. **The PDF every evening (section 5): make it real and downloadable.** A
    sample PDF the visitor can open, built from the same sample day. This is
    our Retool-style worked example (G7) and our Raycast "real thing" (the
    product shown as it is).
12. **The record (section 6): keep, but cut if the six-week box runs out
    (decision 12).** It explains insight 3 (the report is written for a
    fight that hasn't happened yet). It is the first candidate to cut,
    because sections 3 to 5 already carry the promise.
13. **Meet the crew (section 7): explain, don't decorate (decision 8).**
    Granola's jokes explain the product ("not the breakfast"). Each crew
    member should stand next to the product part it names (already planned).
    Also the first candidate to move off the homepage to its own page if the
    page runs long.
14. **Built one day at a time (section 8): founders plus the belief, plus a
    human hand (decisions 7, 11, 22).** Add three things: the belief in two
    lines (being seen over watching; the foreman's side), Omar's and
    Mohammed's real signatures scanned as the sign-off (Granola's
    co-founder script, done honestly and cheaply), and trust rules written as
    rules, Raycast style ("Each company's data is kept separate." "Works with
    no signal; sends when it finds one."). Only rules the product keeps today.
15. **Finale (section 9): a small, honest door with a qualifying form and a
    service offer (decisions 13, 30).** Add Ramp's pattern: "Free daily
    report check-up: send us one week of a site's WhatsApp reports, we send
    back that week as Klarable PDFs." Keep "Book a 30-minute demo" as the
    main CTA. The form asks three Linear-style questions: company type, how
    many active sites, how reports are done today. Under the button, what
    happens next and who replies.

### C. The art system

16. **Build the wall into a generator for the team (decision 6).**
    `wall.js` / `Wall.tsx` already exist. Turn them into a small internal
    page (inputs: courses, which unit is today, crew member, ratio, export
    PNG/SVG) so OG images, LinkedIn posts, WhatsApp stickers and slide
    covers come from the same source. This is Granola's "findings
    generator", for our metaphor.
17. **One subject for every image: a working day on site (decision 5).**
    Granola's art always tells "a working day well spent". Every Klarable
    image (wall, photo, card) should show part of one site day, morning to
    evening. Drop props that are not part of that day.
18. **Photos as the desk for product cards (decision 24).** Use the Cairo
    shoot (or the interim Wikimedia set) behind phone and PDF cards, never
    alone as decoration, same as Granola's film photos and Raycast's
    gradients.
19. **No generated imagery as the show (Dive Club, medium).** The owned
    metaphor built in code, with motion, is harder to copy than any
    generated picture.

### D. Launch, with no proof

20. **Launch on a belief, in a founder-written post (decision 11).**
    Granola, Linear and Raycast all launched with a post by a founder that
    stated what they believe and why the founders are the people to build
    it. Klarable's: one short post by Omar and Mohammed, published on the
    site and on LinkedIn the same day.
21. **Make launch day one aligned spike (decision 25).** Page, founder post,
    free daily report template (PDF and Excel), and a 60-second video of one
    report from phone to PDF, all on the same day.
22. **Tag what is not ready (decision 26).** CRM and office app "later";
    WhatsApp contact "coming". Raycast and Mercury (G7) did this and it
    reads as honest, not weak.
23. **Skip Product Hunt as a channel (decision 11 and section 1.7).**
    Granola's own launch there got no rank; it grew by word of mouth among
    senior people. Klarable's buyers trust people, WhatsApp, LinkedIn and
    referrals (G7, G4).
24. **When the first real quotes come, weave them in (Dive Club, medium).**
    One quote beside the claim it proves, one above the final CTA. No wall
    of love until there are enough quotes to show scale. Label any
    backer's or adviser's quote with their real role, as Granola did with
    "Investor".

### E. What not to copy

- Granola's order (plain brand first, craft later): their buyer could try
  it free in minutes; ours cannot.
- Granola's 290 search pages: that came after traction. Klarable should
  publish a few genuinely useful pages (template, checklist, how the PDF
  works), not volume.
- Linear's and Raycast's Twitter-led launches: Egyptian and Gulf owners are
  not there.
- Ramp's audit numbers: we can copy the pattern, not the figures. Klarable
  states a count only after real check-ups are done.

## 9. Open follow-ups (need web search or a real browser)

- Search for interviews and podcasts with Ragged Edge (Max Ottignon, Luke
  Gifford), James on Granola's website, Ellis Hamburger on the Granola
  launch, and NaN on the Granola Script.
- Find Karri Saarinen's earlier Config talks and any talk on Linear's
  marketing site (the 2023 homepage with the dark gradient hero).
- Watch Dive Club's "Raycast at Config London" deep dive
  (https://www.dive.club/deep-dives/raycast, published 9 Oct 2026) for
  Raycast's design process; the page has no transcript.
- Open in a real browser: the Wayback captures of linear.app (20 Apr 2019),
  tryramp.com (Feb 2020), raycast.com (2020) and granola.so (2023-24); the
  April 2019 Linear post on Medium; the Product Hunt maker comments for
  Granola (22 May 2024) and Linear (June 2020).

## Sources (all opened 4 Dec 2026)

Granola
- Sam Stephenson, "Meet the new look Granola", 2 Feb 2026:
  https://www.granola.ai/blog/a-new-look-for-granola
- Ragged Edge, "Granola rebrand and campaign":
  https://raggededge.com/partnerships/granola
- Chris Pedregal, "Introducing Granola", 22 May 2024:
  https://www.granola.ai/blog/announcement
- Granola, Series A post: https://www.granola.ai/blog/series-a
- Chris Pedregal, "Granola 2.0", 14 May 2025:
  https://www.granola.ai/blog/two-dot-zero
- Jim Fisher, "How to evolve a product", 25 Jun 2024:
  https://www.granola.ai/blog/how-to-evolve-a-product
- Jim Fisher, "Start with a dot-plot", 10 May 2025:
  https://www.granola.ai/blog/dot-plot
- Mehedi, "Building Snapshots", 6 Oct 2025:
  https://www.granola.ai/blog/some-ideas-take-a-few-fridays
- Granola sitemap: https://www.granola.ai/sitemap.xml
- Archived homepages: https://arquivo.pt/wayback/20250313183833/https://granola.ai/
  and https://arquivo.pt/wayback/20250912120304/https://www.granola.ai/
- Product Hunt launches: https://www.producthunt.com/products/granola/launches

Linear
- Karri Saarinen, seed round post, 21 Nov 2019:
  https://linear.app/now/linear-s-next-chapter-announcing-our-usd4-2m-seed-round
- Tuomas Artman, "Rethinking the startup MVP", 28 Feb 2024:
  https://linear.app/now/rethinking-the-startup-mvp-building-a-competitive-product
- Karri Saarinen, "A design reset (part I)", 27 Mar 2024:
  https://linear.app/now/a-design-reset
- "How we redesigned the Linear UI (part II)":
  https://linear.app/now/how-we-redesigned-the-linear-ui
- Karri Saarinen, "Why is quality so rare?" (Config 2025 keynote):
  https://linear.app/now/why-is-quality-so-rare
- Charlie Aufmann and Maxime Heckel, "A calmer interface for a product in
  motion", 12 Mar 2026: https://linear.app/now/behind-the-latest-design-refresh
- "Quality Wednesdays": https://linear.app/now/quality-wednesdays
- "Invisible details": https://linear.app/now/invisible-details
- Product Hunt launches: https://www.producthunt.com/products/linear/launches

Raycast
- "Hello World", 29 Oct 2020: https://www.raycast.com/blog/hello-world
- Thomas Paul Mann, "A fresh look and feel", 19 Jul 2022:
  https://www.raycast.com/blog/a-fresh-look-and-feel
- Stuart Regan, "Making a Raycast Wallpaper", 6 Jul 2021:
  https://www.raycast.com/blog/making-a-raycast-wallpaper
- Thomas Paul Mann, "We hack every Friday", 22 Jun 2022:
  https://www.raycast.com/blog/we-hack-every-friday
- Pedro Duarte, "The Hype Team", 5 Jun 2024:
  https://www.raycast.com/blog/hype-team
- Thomas Paul Mann, "The New Raycast", 14 May 2026:
  https://www.raycast.com/blog/the-new-raycast
- Product Hunt launches: https://www.producthunt.com/products/raycast/launches

Attio
- "What AI can't change: Behind Attio's latest brand campaign":
  https://attio.com/blog/behind-attios-latest-brand-campaign
- "How we chose the name Attio": https://attio.com/blog/how-we-chose-the-name-attio
- Seed round post: https://attio.com/blog/seed-round
- Product Hunt launches: https://www.producthunt.com/products/attio/launches

Ramp
- Eric Glyman, "Lessons learned": https://ramp.com/blog/eric-glyman-lessons-learned
- Archived site, Sept 2020: https://arquivo.pt/wayback/20200916005819/https://ramp.com/
  and bundle https://arquivo.pt/wayback/20200916005901/https://ramp.com/static/js/main.e558793b.chunk.js
- Archived ramp.com, March 2020 (previous owner):
  https://arquivo.pt/wayback/20200319102504/https://ramp.com/
- "Ramp for Construction": https://ramp.com/blog/ramp-for-construction-launch

Dive Club (commentary, medium)
- https://www.dive.club/ideas/the-next-wave-of-web-design
- https://www.dive.club/ideas/break-up-your-wall-of-love
- https://www.dive.club/ideas/designing-with-soul
- https://www.dive.club/ideas/7-traits-of-craft-focused-companies
