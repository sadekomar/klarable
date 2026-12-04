# B1. Teardown: granola.ai

Benchmark for the Klarable scroll page. What Granola's homepage does, section
by section, how it scrolls, what the art is, how the copy sounds, how it
proves value, and why it feels premium. Then what Klarable should take and
what it must not take.

Captured 4 Dec 2026, from the live site (https://www.granola.ai/), at
1440x900 desktop and 390x844 mobile, with headless Chrome. I also read the
shipped HTML, CSS and JS bundles, and two primary sources on the brand: the
co-founder's launch post and the agency case study.

## How this was researched, and the limits

- **Primary, high strength.** The live homepage HTML (388 KB), its 3 CSS
  files and 37 JS chunks, and 30+ screenshots scrolled every 200 to 700 px.
  Whatever I say about mechanics below comes from the shipped code, not from
  guesses.
- **Primary, high strength.** Sam Stephenson (co-founder, design), "Meet the
  new look Granola", Granola blog, 2 Feb 2026:
  https://www.granola.ai/blog/a-new-look-for-granola
- **Primary but self-promotional, medium strength.** Ragged Edge case study
  "Granola rebrand and campaign":
  https://raggededge.com/partnerships/granola . The agency wrote it, so its
  growth claims come from the vendor. I also pulled frames from 3 of its 20
  case-study videos (key visual, illustration gallery, "Findings Generator").
- **Supporting.** Granola blog engineering posts by Jim Fisher
  (https://www.granola.ai/blog/dont-animate-height) and others. Max
  Ottignon's Adweek column (Ottignon co-founded Ragged Edge), "The winner of
  the AI wars will be the best brand", Apr 2025:
  https://www.adweek.com/brand-marketing/the-winner-of-the-ai-wars-will-be-the-best-brand/
  (it does not mention Granola).
- **Limits.** The session's web search budget ran out before this track
  started, so I could not search for more interviews, podcasts or Twitter
  threads by the designers (Ragged Edge, James on the website, Tikhon and
  Luke on the app). I did not use web archives. Every claim below has a
  source I fetched myself.
- **"Footer video": not on the current site.** The live homepage has no
  `<video>` in the footer and no video file in its markup. The footer ends in
  a giant hand-drawn wordmark (described below). The only video on the page
  is the two short looping webcam clips of Granola staff inside the hero's
  fake video call. These are picked at random from 13 clips and drawn to a
  canvas. A "footer video" may have been on an earlier build, or Omar may be
  remembering the Ragged Edge case-study videos. Someone who can open the
  site in a browser should check this before we copy it.

## The one-paragraph read

Granola's page is a product demo dressed in an art direction. The product
UI is always the hero: a real-looking note in a real-looking window,
writing itself. Around it sits a "found art" world. There are risograph-like
halftone prints, lined lime posters with handwriting, grainy film photos of
mountains and water, and a hand-drawn spiral logo. The art gives the page
warmth and sets it apart. The UI makes it clear what the product does.
Scrolling is native CSS, so nothing hijacks the scroll. Elements are tied to
scroll position and move while you scroll, then stop. The copy is very short:
no headline runs past nine words, and each block has one sentence. Proof is
stacked from strong to broad: 12 famous customer logos, an App Store rating
with its count, then five quotes from famous founders and investors.

## Page anatomy, section by section

Desktop page height is 14,422 px, about 16 screens at 900 px. Mobile is
12,300 px. Order and copy are verbatim.

### 0. Navigation (sticky floating pill)

- White rounded pill floating near the top, inset from the edges, with a soft
  shadow. Left to right: the spiral and wordmark, then Features (mega menu
  with small illustrated icons: Notepad, Chat, Mobile & Watch, MCP, Voice
  typing "New"), Enterprise, Pricing, Blog, Careers.
- Right side: "Talk to sales" (outline) and "Download" with an Apple logo. The
  button reads your OS. It is cream at the top and turns brand green once you
  scroll (`data-scrolled`).
- Mobile: logo, Download pill, hamburger. Nothing else.
- Cookie banner copy: **"OK with Cookies? Not the granola kind."** Even the
  legal bit carries the voice.

### 1. Hero: headline left, live product on an art collage right

- Announcement pill: "New · Crunched 2026 is here →" (their year-in-review
  feature; it is the only "news" on the page).
- **H1:** "The AI notepad for back-to-back meetings". Set huge (about 4 lines
  at 1440) in Quadrant, a slab serif.
- **Sub:** "Notes, actions and memory. / Without a meeting bot." Two short
  lines. The first says what you get. The second says how it differs from
  rivals.
- **CTA:** green pill "Download for free ↓". Under it, a small line with a
  tick icon: "Available for macOS, Windows, iOS, Android".
- **Right side, the product:** a cream app window ("Q3 GTM sync", "Today ·
  4") floats on top of three art panels. The panels are a lime lined poster,
  a halftone explosion print and a grey typographic poster. A small
  video-call tile with two real Granola staff webcams overlaps the window
  corner.
- **The demo plays by itself,** about 6 seconds a loop:
  1. Rough notes typed by hand: "confirm ICP alignment", "Deal stalls - sales
     input", "Q3 messaging rollout, are teams ready??".
  2. A dark "Generate notes" button appears.
  3. "Enhancing notes" spinner. A structured note streams in with headings,
     bullets and a "Next Steps" list with names and owners.
  4. A "My notes / Enhanced" toggle stays at the bottom.
  Text the user wrote is black. Text the AI added is grey. That is the
  product's own colour rule, and it explains the product without words.
- **Real people, not stock:** the webcam clips are Granola employees. The JS
  holds a list of 13 clip names, picks 2 at random per visit, preloads their
  posters, and uses smaller "-512" files on mobile.

### 2. "Effortless notes, enhanced instantly." (the hero's second state)

The hero container is 200vh tall. As you scroll:
- The app window starts scaled to 1.2, settles to 1.0 and sticks in place
  (`shrink-to-sticky`).
- The three art panels drift in toward the window, shrink to 75% and fade out
  between 60vh and 80vh of scroll. Each panel has its own path and start
  offset (0, 6 and 12vh), so they don't move as a block.
- The video-call tile drifts up faster than the page (parallax, 0 to 120vh).
- Left side, a new H2 appears: **"Effortless notes, enhanced instantly."**
  Below it are three rows, each with a hand-drawn icon:
  - "Uses your computer audio, so doesn't invite a bot" (robot with an x)
  - "**Private by default**, easy to share if you choose" (padlock)
  - "Works with **Zoom**, **Google Meet**, **Teams** and every other meeting
    app." (scribbled tick)
- The background shows faint hairline rules like a notepad page. That grid
  also runs through later sections.
- Net effect: the hero shows the product working, then answers the three
  biggest objections (bots, privacy, compatibility) while the product stays
  on screen.

### 3. "For the doers" plus logo wall

- A giant serif "For the doers" (one line, about 110 px). A charcoal band
  slides up over it as you scroll (`doers-slide-under`, a named view
  timeline). The headline looks like it gets tucked under the dark section.
- Dark band, small serif "Trusted by teams we admire", then 12 white logos on
  a 6x2 grid with small "+" crosshair marks at the cell corners: PostHog,
  Cognition, Pinterest, Brex, Ramp, Replit, Lovable, Cursor, Bumble, NVIDIA,
  Mercor, Linear. A torn or scratched edge texture (`star-slice.jpg`, a
  60x1000 strip) roughens the band's edges.

### 4. How it works: "Granola helps you before, during and after your meetings."

- H2 in serif, then a two-column scrollytelling block.
- **Left:** sticky tab list "Before the meeting / In the meeting / After the
  meeting". An underline fills under the active step as that step's card
  passes through the viewport (named view timelines `--hiw-step-0..2` with
  `timeline-scope`).
- **Right:** three steps. Each has an H3, one sentence, and a product card
  on a film photo that drifts ±10vh in parallax:
  - "Start your meeting prepared": "Granola syncs with your calendar and
    preps a Brief before every external meeting: who's attending, what you
    discussed last time, and what matters now." Card: "Your Brief" about
    Alex Park at Northwind pushing back on pricing. It is specific, believable
    and invented.
  - "Give your full attention": "Don't choose between listening and taking
    good notes. Write down as much or as little as you like..." Card: the
    note beside the video call.
  - "Post-meeting admin, done": "Notes, action items, and follow-ups are ready
    the moment the meeting ends, so you can move things forward." Card: three
    action chips "List actions / Write follow-up email / Draft project plan".
    Each has a colour-sweep ("chroma") hover.
- Step text fades in and out as it crosses the middle of the screen (opacity
  0, then 1 from 40% to 60%, then 0 again).
- Mobile: the sticky tabs become small grey eyebrow labels above each step,
  stacked.

### 5. Chat: "Perfect meeting memory"

- Full-bleed lime band. Small serif eyebrow "Granola Chat", then a huge
  three-line serif "Perfect / meeting / memory".
- A white chat box types, letter by letter: "What did I promise to do in my
  meetings this week?". Under it sits a "Team stand-ups" recipe chip plus
  attach and filter icons.
- The question is the pitch. It names a real worry (forgotten promises) in
  the user's own words.

### 6. Social proof: "Helping busy people through busy days"

- Dark band. Serif H2, then five orange stars and "4.96 out of 5 from 14,774
  ratings on the App Store". The count is a link. The same figures are in the
  JSON-LD `aggregateRating`.
- Horizontal snap carousel of large outlined cards. Each card has the
  company logo, a quote in serif with hanging quotes, a black-and-white
  portrait, name and title:
  - Karri Saarinen, CEO of Linear: "Granola was one of those things that just
    clicked instantly. It's seamless and very purpose-built."
  - Olivia Moore, Partner at Andreessen Horowitz: "It's the easiest AI
    notetaker to start using 'out of the box,' and it gets better with more
    meetings"
  - Guillermo Rauch, CEO of Vercel: "It's actually unbelievable how good
    Granola is."
  - Deedy Das, Partner at Menlo Ventures: "If you are in a lot of meetings,
    this is a gamechanger."
  - Nat Friedman: "Granola generates the best meeting notes of anything I've
    tried so far."

### 7. Features: "Works everywhere you do, how you do"

- Small serif eyebrow "Features", a huge two-line H2, then a dark "Download
  for free" button.
- Five rows, all with the same layout. A hairline rule on top, the H3 on the
  left in serif, one sentence on the right in sans, then a wide image
  (2732x1124 ratio) of product UI laid on a film photo:
  - "Humans in the room, not bots": note window, 6-person call grid, and the
    floating Granola "nub" pill with green audio bars, on mountain and water
    photos.
  - "Works with all meeting apps": Zoom, Meet and Teams app tiles on a pale
    typographic poster ("through the noise", brush-script letters).
  - "Private by default, ready to share": a "Share notes" menu listing
    participants, on a mountain photo.
  - "Made for in-person meetings too", with a "Download for mobile" button:
    an iPhone dock with the lime Granola icon on a wood texture, plus a phone
    showing "Coffee catch up with Jack".
  - "Syncs with your calendar": a macOS menu bar notification "Team stand up
    10:00–10:30 · Join & take notes", over a desert rock photo.

### 8. MCP: "Use your meeting notes anywhere"

- Cream band. Eyebrow "Granola MCP Connector", huge H2, Download button.
- "No more copy-pasting meeting transcripts into AI tools." / "Connect Granola
  in a few clicks and your AI apps become aware of your meeting notes. So you
  can power what you're working on with what you talked about."
- Marquee of white tiles holding 14 partner logos (Claude, OpenAI, Cursor,
  v0, Duckbill, Monaco, Bolt, Figma, Manus, Replit, Lovable, Tasklet, Vercel,
  Linear).

### 9. Final CTA: "Unlimited meeting notes for free"

- A full-width collage: the lime poster with a huge brush-script "PROG..." and
  tiny vertical copy "Granola still believes in that future — still believes
  you can shape it.", next to the pink and blue halftone explosion.
- On top sits a cream card drawn as an app window (red, yellow and green
  traffic lights). H2 "Unlimited meeting notes for free", then "Take as many
  notes as you'd like. Upgrade to view and work with notes older than 30
  days." Buttons "Download for free ↓" (dark) and "View pricing" (outline).
- The page closes on the art it opened with. The hero collage comes back as
  the frame for the last ask.

### 10. Footer

- Four columns with serif headings: Features, Product, Company, Resources.
  The links include SEO landing pages: "AI notepad vs notetaker", "AI meeting
  assistant", "For sales", "For product management", "Explore more…". There
  are also Trust Center, Security, Status, API / Developers.
- LinkedIn, X, YouTube icons, "© Granola, Inc. 2026", and **"Made with ♥ in
  Shoreditch"**, which wipes in on hover via a clip-path (desktop only).
- Last, a **full-width hand-drawn wordmark** (spiral "G" plus "granola") about
  250 px tall at 1440. It is a single SVG with visibly rough, hand-traced
  edges. It is a sign-off, not a navigation element. `aria-hidden`.

## Scroll mechanics (from the shipped CSS and JS)

1. **Native CSS scroll-driven animations, no scroll hijack.** Effects use
   `animation-timeline: scroll(root)` (tied to page scroll) and `view()` or
   named `view-timeline`s (tied to an element crossing the viewport), with
   `animation-range` values like `0 50vh`, `60vh 80vh` and `cover 50%`. There
   is no Lenis or smooth-scroll library, so the wheel and trackpad feel
   normal. GSAP core is in the bundle, most likely for the scripted demo
   loops, not for scroll.
2. **Progressive enhancement.** Each scroll effect sits inside
   `@supports (animation-timeline: scroll())`. Browsers without support (older
   Safari and Firefox) get a static layout with simple opacity transitions.
   Nothing breaks.
3. **Reduced motion respected.** `prefers-reduced-motion: reduce` turns off
   the voice pill, the CTA clip reveal, the marquees, the waves and the
   sticker reveals (`motion-reduce:animate-none` throughout).
4. **Cheap properties only.** The animations use transform, opacity and
   clip-path. Their own engineer wrote the public post on why
   (https://www.granola.ai/blog/dont-animate-height): animating height took
   their app to 60% CPU, and a transform-only redo cut renderer CPU from 15%
   to 6%. Craft carries through to performance.
5. **Easing.** Floating art uses `cubic-bezier(.7,0,.84,0)`, an ease-in that
   starts slowly and leaves quickly. The settle animations are linear and
   tied to scroll, so the user's hand sets the speed.
6. **Sticky choreography.** Three sticky moments: the hero window (200vh
   runway), the how-it-works tab rail, and the nav. Everything else scrolls
   normally. This keeps the page from feeling like a slideshow.
7. **Ambient loops are small.** Dancing audio bars, a blinking caret, typing,
   and a logo marquee. Nothing big moves unless you scroll.
8. **Duplicate DOM for breakpoints.** The how-it-works and hero text exist
   twice in the HTML (desktop and mobile variants). So the H2 "Effortless
   notes, enhanced instantly." and each H3 appear twice in the heading
   outline. That is a small SEO and accessibility smell we should avoid.

## The art, in detail

Ragged Edge calls the illustration system **"findings"**: "Our cut and paste
illustration style (we call them 'findings') is carefully crafted and
layered, telling the story of a working day well spent." Source:
https://raggededge.com/partnerships/granola

What is on the homepage:
- **Halftone explosion** (`explosion.jpg`, 819x1024). A radial burst in navy,
  hot pink and orange, printed with a coarse visible dot screen. It reads as
  energy and a breakthrough. Used in the hero collage and the final CTA.
- **Lime lined poster** (`green-poster.jpg`). Lime paper with faint vertical
  ruled lines, the logo, white hand-drawn loops, tiny serif manifesto text set
  sideways ("A future where the measure of your day was the new ground you
  covered, not the number of hoops you jumped." and "For the doers"), and a
  black strip with numbered white dots like a dot plot.
- **Grey typographic poster** (`grey.jpg`). Overlapping giant serif letters,
  "cut through the noise", row numbers 01 to 11, and a brush-script
  "PROGRESS" in the founder-handwriting script. Pencil-line arcs cut across
  it.
- **Film nature photos** (`nature-2`, `nature-3`, plus mountain, desert rock,
  wood). Warm, faded, grainy, like 35mm prints: a turquoise lake under pale
  peaks, sunlit shallow water. These sit behind product cards. They say calm
  and give the UI a "desk" to sit on.
- **Hand-drawn icons** (robot, padlock, tick) and the **hand-drawn logo**.
  Ragged Edge: "The hand-drawn logo shows that the path to growth is never a
  straight line. And it's a 'G'."
- **Granola Script.** "We worked with NaN to create a bespoke script based on
  the handwriting of Sam, Granola's co-founder." (Ragged Edge)
- **Findings Generator.** An internal tool Ragged Edge built, so the Granola
  team can make new illustrations on demand. The video frames show inputs for
  Make, Feeling, Metaphor and Colour, plus a Generate button. Examples: a
  halftone Earth on cobalt, an ammonite fossil on lime and red, a fried egg on
  a film-photo field. The illustration gallery video shows 3D-ish cut-paper
  objects (moka pot, headphones, pencil) labelled "(01) Start, (02) Send, (03)
  Focus, (04) Secure, (05) Capture, (06) Find, (07) Refine". "To keep things
  fresh, an interactive tool, built in-house, helps the Granola team create
  infinite executions at will."

**How the art is used sensibly** (the part to copy):
- The art is never the subject. It frames the product or acts as a divider,
  and every art-heavy moment has real UI on top.
- The art is heavy at the opening and the close (hero collage, final CTA
  collage) and quiet in the middle (film photos behind cards). It also
  leaves the hero on scroll, so the product is alone when the facts arrive.
- One texture language (halftone, grain, paper, pencil) across every asset,
  so different images still feel like one set.
- A fixed, small cast of art pieces. The same three posters come back, so
  the page builds a memory instead of a gallery.

## Copy voice

From Sam Stephenson's launch post: "We landed on something approachable and
optimistic, a bit rough around the edges, but sharp enough to feel like a
serious tool. Calm, but with energy underneath." The guiding phrase: "progress
over process." Ragged Edge on the verbal identity: "Less SaaS, more EQ. The
brand voice speaks to progress and presence when it counts, adding wit and
levity where it's needed."

What the homepage copy does in practice:
- **Category first, in plain words.** "The AI notepad for back-to-back
  meetings." That is the category (AI notepad) plus who it is for, framed as
  a situation they recognise (back-to-back meetings). No clever wordplay in
  the H1.
- **Difference in the second line.** "Without a meeting bot." It names what
  rivals do and you dislike.
- **Benefits phrased as outcomes, often as a pair:** "Private by default, easy
  to share if you choose", "Humans in the room, not bots", "Post-meeting
  admin, done".
- **One sentence per block.** Feature bodies are 15 to 30 words.
- **Specific, believable sample data.** Northwind, Alex Park, "Tanya: Update
  ICP doc and pause paid campaigns". Invented, but realistic enough to read
  as a real day.
- **Wit only in low-stakes places:** the cookie banner, "Made with ♥ in
  Shoreditch", "For the doers". Never in the H1, never in privacy claims.
- **Identity line.** "For the doers" gives the user a flattering identity,
  then the logo wall backs it up.
- **Their weak spots.** "Effortless notes, enhanced instantly" is the most
  generic line on the page. Ragged Edge's own core idea ("helps you stay
  present so you can keep doing") is stronger than some of the shipped copy.

## How it proves value (in page order)

1. **Show, don't claim.** The hero demo turns rough notes into a clean note
   in about 6 seconds. That is the core value, shown before any text claims
   it. (Evidence strength for "demo first" in general: NN/g's long-standing
   guidance that users skim and look at images of real content more than
   decorative imagery. I did not re-fetch NN/g in this track. See the
   evidence tracks.)
2. **Objection handling straight after.** Bot, privacy, compatibility, each
   in one line with an icon.
3. **Logo wall.** 12 recognisable tech brands, framed as "teams we admire",
   which is humbler than "trusted by".
4. **Quantified rating.** 4.96 from 14,774 App Store ratings, with the count
   and a link. Mirrored in schema.org markup, so search engines can show
   stars.
5. **Named quotes with faces and titles.** CEO of Linear, CEO of Vercel, a16z
   and Menlo partners. These are peers of the target buyer.
6. **Ecosystem proof.** 14 AI tools it plugs into (MCP).
7. **Risk reversal at the end.** "Unlimited meeting notes for free", with the
   limit stated honestly ("Upgrade to view and work with notes older than 30
   days").

Business result (vendor-reported, medium strength): Ragged Edge says launch
day made Granola "the No. 1 trending topic on X" and brought "the biggest day
of downloads in its history". A month later, Ramp data had it as "the world's
second-fastest-growing software brand after Anthropic". Three months later it
raised "$125m at a $1.5bn valuation, with investors citing the brand as a key
differentiator". The $125M at $1.5bn is confirmed by Granola's own post:
https://www.granola.ai/blog/series-c . The other claims come only from the
agency.

## What makes it feel premium

1. **Type with character, set big and tight.** Quadrant (slab serif, used for
   display) and Melange (UI sans). Both are licensed, not Google Fonts.
   Headlines are 80 to 140 px at desktop with tight leading. Sam Stephenson:
   "Quadrant, a slightly mechanical slab serif for display, with Melange, a
   neutral but subtly characterful UI font."
2. **A real colour system, with off-whites.** Tokens named "oats": neutrals
   from #fcfcf8 to #1e1e1e (no pure white or black in large areas), with
   scaled green, gold, blue, pink, purple, red and yellow. Brand green
   #94f27f / text green #0d7916, plus the lime band (oats-green-300 #b2c248).
3. **Grain and print texture everywhere,** so it reads as made by hand, not
   generated. The agency's stated strategy was "rejecting the overly sanitised
   AI aesthetic in favour of the messiness of human progress".
4. **Restraint in layout.** Large margins, a 7xl (80 rem) max width, one idea
   per screen, hairline rules, very few colours per section.
5. **Real details:** real staff on webcam, a real OS notification, a real
   iPhone dock. Product UI is pixel-perfect and live (typing, streaming), not
   screenshots.
6. **Small surprises:** clip-path wipe on "Made with ♥ in Shoreditch", chroma
   sweep on action chips, the "Crunched" sticker reveal, the cookie joke.
7. **Performance and accessibility as craft:** native scroll timelines,
   transform-only animation, reduced-motion fallbacks, descriptive alt text
   on every product image (e.g. "A Granola note with a Share notes menu open,
   listing meeting participants to share with").
8. **Bespoke assets that money can't skip:** a commissioned script from the
   founder's handwriting (NaN), a hand-drawn logo, an in-house illustration
   generator.

## SEO and AI-discovery details worth noting

- Title "Granola — The AI Notepad for back-to-back meetings". Meta description
  repeats the H1 and sub: "The AI notepad for back-to-back meetings. Notes,
  actions and memory. Without a meeting bot."
- `robots: index, follow`, plus `googlebot: max-image-preview:large,
  max-snippet:-1, max-video-preview:-1`. Canonical set. OG and Twitter cards
  set (1024x537 image).
- JSON-LD: Organization and WebSite, and a SoftwareApplication with offers
  (0, 14 and 35 USD) and aggregateRating (4.96 from 14,774).
- One H1. H2s are the section headlines, H3s the features. The duplicate
  responsive DOM doubles some headings (see mechanics, point 8).
- Footer links to intent pages ("AI notepad vs notetaker", "AI meeting
  assistant", "For sales"). That is classic topical SEO behind a clean
  homepage.
- **`/llms.txt` exists** (https://www.granola.ai/llms.txt). It has a plain
  summary, facts (founded, HQ, CEO, pricing, compliance) and links to key
  pages. **But it is stale.** It still says "Series B: $43M at $250M valuation"
  and "Android planned", while the homepage lists Android and the blog
  announces the Series C. Lesson: if we publish llms.txt, keep it in the
  build, not hand-written.

## What Klarable should take

Klarable's brand rules (brand/FINAL.md) differ a lot from Granola's: light
only, no black, no green, IBM Plex Sans and Mono, Warm Sky colours, a masonry
world, a supporting block crew, real site photography. So take the
**structure and discipline**, not the look.

1. **Live product in the hero, doing the core job in under 10 seconds.** For
   Klarable Field: a phone shows a site engineer's rough entries (manpower 42,
   "excavator idle 2h", 3 photos, "rebar delayed"). Then a clean PDF daily
   report assembles beside it, and the owner's evening notification lands.
   Mark "what the engineer typed" vs "what Klarable formatted" with a colour
   rule, like Granola's black and grey.
2. **Plain category H1 plus a difference line.** Pattern: "[Category] for
   [situation they live in]", then "[what you get]. [what you don't have to
   do]." Example only, not final copy: "Daily site reports, done on the phone.
   / A clean PDF every evening. No chasing, no WhatsApp photos." Test it
   against brand/verbal.md and the banned lines.
3. **Objections straight after the hero, while the product stays on
   screen.** For our buyers: works offline on site, Arabic-speaking crews,
   the owner gets it without installing anything. Check the real objections
   in brand/discovery/insights.md.
4. **A before, during, after story, with sticky steps.** Klarable's version is
   the site day: morning (plan and crew), during (log manpower, equipment,
   work, photos, issues), evening (signed PDF plus dashboard). Use a named view
   timeline for each step.
5. **Art at the open and the close, quiet in the middle.** Our art is the
   masonry wall, real site photos and the crew. Open with the wall being laid
   (one Sky block = today), let the art step back while the facts come in,
   then close the page on the finished wall framing the demo CTA. That fits
   "Built one day at a time."
6. **One texture language.** Pick one finish for all Klarable art (for
   example flat warm concrete with mortar joints, plus warm film-like site
   photos) and apply it to every image.
7. **Native CSS scroll timelines with @supports and reduced-motion
   fallbacks.** No Lenis, no scroll hijack. Only animate transform, opacity
   and clip-path. Our motion rules ("lowered into place and settle level")
   map well onto scroll-tied linear progress that ends at rest.
8. **Real people only where they are real.** Granola used its own staff. We
   could use Omar and Mohammed (for example, a founders' note near the demo
   CTA) and our own Cairo shoot. No invented engineers presented as
   customers.
9. **Wit in low-stakes corners only.** The cookie banner, 404, the footer
   sign-off, crew moments. Never in the H1, privacy, money or safety lines.
10. **Finish with a full-width wordmark sign-off** in the footer. Ours is the
    R15 "Section" wordmark, ink on cream. Cheap to build, very premium in feel.
11. **Specific invented sample data** that sounds like a real Egyptian site:
    invented private projects, Sat–Thu week, realistic trades and quantities
    (brand/FINAL.md "Copy and data").
12. **SEO hygiene they got right:** one H1, a SoftwareApplication JSON-LD
    (without offers or ratings until real), descriptive alt text, a canonical
    URL, `max-image-preview:large`. Plus an llms.txt generated from the same
    source as the page, so it never goes stale.

## What Klarable must not take

- **The proof stack.** We have no logos, ratings, quotes or numbers, and must
  not invent any. Put honest substitutes where Granola puts proof: a short
  live demo, a sample PDF to download, a clear "what happens on the 30-minute
  demo" block, the founders' names and faces, and specific product details
  (offline, Arabic, signature). Leave space for a logo wall later.
- **Black bands and lime.** Granola's dark logo and testimonial bands and its
  lime Chat band break our rules (no black, no green, light only). Use ink
  #1D2B45 sparingly as a section colour if needed, or Sky fields with ink
  text.
- **"Download for free" as the CTA.** Ours is "Book a 30-minute demo"
  (email now). Repeat it at the hero, mid-page and the close, as Granola
  repeats Download 5 times.
- **Duplicate responsive DOM** that doubles headings.
- **A stale llms.txt.**
- **Licensed display fonts.** Our type is IBM Plex. The premium feel has to
  come from scale, tight leading, spacing and art, not a bespoke face.

## Quick spec sheet (for builders)

| Item | Granola value |
| --- | --- |
| Max content width | 80 rem (Tailwind `max-w-7xl`), side padding 16 px mobile, 40 px desktop |
| Hero runway | `min-h-[200vh]`, sticky window, scale 1.2 to 1.0 |
| Art exit | translate plus scale to 0.75 over 0 to 50vh, fade out 60 to 80vh, start offsets 0/6/12vh |
| Step text reveal | opacity 0 → 1 (40–60% of cover) → 0 |
| Photo parallax | translateY +10vh to -10vh over the section |
| CTA reveal | clip-path inset with 28 px radius → 0, `entry` to `cover 45%` |
| Display type | Quadrant (slab serif), UI type Melange |
| Neutrals | #fcfcf8, #f7f7f2, #eaebe5, #d5d5d2 ... #212121, #1e1e1e |
| Brand green | #94f27f (accent), #0d7916 (text), lime band about #b2c248 |
| Page length | 14,422 px desktop, 12,300 px mobile |
| Download CTA count | 5 (hero, features, mobile, MCP, final) plus the nav |

## Sources

- Granola homepage, captured 4 Dec 2026: https://www.granola.ai/
- Granola llms.txt: https://www.granola.ai/llms.txt
- Sam Stephenson, "Meet the new look Granola", 2 Feb 2026:
  https://www.granola.ai/blog/a-new-look-for-granola
- Ragged Edge, Granola case study: https://raggededge.com/partnerships/granola
  (videos at servd-ragged-edge.b-cdn.net/production/uploads/Case-studies/Granola/Final-Upload/)
- Jim Fisher, "Don't animate height!", 29 Jan 2025:
  https://www.granola.ai/blog/dont-animate-height
- Chris Pedregal and Sam Stephenson, "Why Granola doesn't use a bot":
  https://www.granola.ai/blog/why-granola-doesnt-use-a-bot
- Chris Pedregal, "Granola raises $125M...": https://www.granola.ai/blog/series-c
- Max Ottignon, Adweek, Apr 2025 (context on the agency's thinking, no Granola
  mention):
  https://www.adweek.com/brand-marketing/the-winner-of-the-ai-wars-will-be-the-best-brand/

## Open follow-ups

- Search for designer interviews (Ragged Edge on podcasts, Brand New / It's
  Nice That / Creative Review write-ups, James's posts on building the site).
  The search budget was exhausted in this run.
- Confirm the "footer video" in a real browser, or ask Omar which page he
  meant.
- Watch the full Ragged Edge videos (logo animation, type anatomy, tone video)
  for motion timing references.
