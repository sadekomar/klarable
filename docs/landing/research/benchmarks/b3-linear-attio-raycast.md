# B3. Teardown: linear.app, attio.com, raycast.com, vercel.com

What these four homepages do in the hero, how they show the product, how
they move, how their sections are paced, how their type is set, and why
they read as world-class. Then what Klarable should take, with numbers we
can build to, and what we must not take.

Captured 4 Dec 2026 from the live sites, with headless Chrome (Playwright)
at 1440x900 desktop and 390x844 mobile. Screenshots every 0.85 viewport,
top to bottom. I also read each site's shipped HTML, CSS and initial JS
bundles, measured computed type styles in the browser, filmed the first 5
seconds of each hero, reloaded each hero with "reduce motion" on, and took
lab timings.

## How this was researched, and the limits

- **Primary, high strength.** The live pages. Every type size, weight,
  line height, letter spacing, colour, button size, page height, H1 count
  and font file below was read from the browser's computed styles, not
  eyeballed. Easing curves, keyframe names and durations were pulled from
  the shipped CSS and JS.
- **Primary, high strength.** Linear, "How we redesigned the Linear UI"
  (Karri Saarinen, Yann-Edern Gillet, Andreas Eldh):
  https://linear.app/now/how-we-redesigned-the-linear-ui
- **Primary, medium strength.** Brand and ethos pages:
  https://linear.app/brand , https://linear.app/method ,
  https://linear.app/quality , https://attio.com/brand ,
  https://www.raycast.com/manifesto , https://vercel.com/geist/introduction ,
  https://vercel.com/font . These say little about the marketing sites
  themselves.
- **Research, high strength.** NN/g on animation duration (Page
  Laubheimer, 2020): https://www.nngroup.com/articles/animation-duration/ .
  NN/g on scrolljacking (Sara Paul, 2023):
  https://www.nngroup.com/articles/scrolljacking-101/ . Google Search
  Central on Core Web Vitals:
  https://developers.google.com/search/docs/appearance/core-web-vitals .
- **Limits.**
  - The session's shared web search budget was used up before this track
    started. I could not search for designer interviews, agency case
    studies or talks about these sites. I fetched only URLs I already knew
    or found linked from the sites. No claim below rests on a source I did
    not open.
  - Lab timings come from one cloud machine through a proxy, desktop, no
    throttling. They rank the four sites against each other. They are not
    field data and not what a phone in Cairo will see.
  - Only the initial JS bundles were read. Lazy chunks (where the fancier
    marketing animations likely live) were not. Motion claims come from
    filmed frames plus the CSS I could read.
  - Some cards on Vercel rendered empty in screenshots because they load
    on view. I describe only what I saw.
  - These are living pages. They change often (Attio's changelog strip
    shows weekly releases). Re-check before copying any detail.

## The one-paragraph read

All four sites say what the product is in one line at the top, then show
the real product, built in live HTML, right under it. Everything else is
restraint. One typeface family (Inter on three, Geist on Vercel) plus one
mono for small technical labels. Headlines are tight: line height 0.95 to
1.0 and negative tracking. A handful of sizes, used the same way on every
section. Body copy is short and grey; the first phrase of a block is white
or black and the rest is grey, so a skimmer reads only the bold part. Motion
is quick, one-off and tied to meaning: the hero fades or sharpens in once,
product UI "does its job" on screen (an agent types, a run completes, a
clipboard fills), and nothing hijacks the scroll. Each page has one moment
of real art (Raycast's red glass, Attio's horizon arc, Linear's isometric
line drawings, Vercel's glowing triangle), and the rest is product.
"World-class" here is not decoration. It is consistency, density of real
product detail, and a small number of big, confident moves.

## At a glance (measured 4 Dec 2026)

| | Linear | Attio | Raycast | Vercel |
| --- | --- | --- | --- | --- |
| Ground | near-black #08090A | white | near-black #07080A | off-white #FAFAFA |
| H1 | "The product development system for teams and agents" (9 words) | "Welcome to agentic revenue." (4) | "Your shortcut to everything." (4) | "Agentic Infrastructure" (2) |
| H1 size / weight / line height / tracking | 64 / 510 / 1.0 / -0.022em | 64 / 600 / 0.95 / -0.02em | 64 / 600 / 1.0 / -0.02em | 64 / 400 / 1.0 / -0.06em |
| Typefaces loaded | Inter Variable, Berkeley Mono | Inter, Inter Display, Tiempos Text (serif, quotes), JetBrains Mono | Inter, Geist Mono, JetBrains Mono | Geist Sans, Geist Mono |
| Main CTA | Sign up (pill, light on dark) | Start for free + Talk to sales | Download for Mac | Deploy now + Talk to sales; Get a Demo in nav |
| Page height | 9,990 px (about 11 screens) | 17,627 px (about 20) | 16,028 px (about 18) | 5,930 px (about 7) |
| Hero product UI | Live HTML app window with an agent working | Live HTML workflow builder | Live HTML launcher in a fake macOS menu bar | Live HTML customer product (Notion, Zapier, Mintlify) |
| LCP (lab, desktop) | 1.86 s | 2.55 s | 1.18 s | 0.64 s |
| CLS (lab) | 0.000 | 0.000 | 0.000 | 0.000 |
| Transfer (lab) | 372 KB | 3.4 MB | 3.0 MB | 1.5 MB |
| H1 elements | 1 | 2 | 2 | 1 |
| JSON-LD | none | Organization, WebSite, SoftwareApplication | Organization, WebSite | Organization, Service, SoftwareApplication |
| llms.txt | yes | yes | yes | yes |

Sources: computed styles and Performance API in headless Chrome; HTML;
`/llms.txt` HTTP status for each domain.

## 1. Linear (linear.app)

### Hero

- Left-aligned H1 at 64 px over two lines, then one grey sentence at
  15 px: "Purpose-built for planning and building products. Designed for the
  AI era." A small "New: Documents ->" link sits at the right of that line,
  not a banner.
- No hero button. The nav's "Sign up" pill is the only CTA above the fold.
  Linear can do this because its audience already knows it. A new brand
  cannot.
- Under the copy, filling the full width and running off the fold: the
  real Linear app, built in HTML. An issue ("Faster app launch"), its
  activity feed, and a floating agent panel that says "Thinking..." and
  then reports "Pushed and opened a draft PR." The window sits on a soft
  grey glow that lifts it off the black.

### Product presentation

- Four feature chapters, each with the same layout: a two-line H2 on the
  left at 48 px ("Intake / and integrations", "Planning / and
  monitoring", "AI and / automations", "Build, review, / and ship"), a
  20 px grey paragraph on the right, a "Learn more ->" link, then a large
  live UI scene, then a row of feature links with "+" icons.
- The scenes are invented but specific: a Slack-style thread with names
  and times, a kanban with real issue IDs (ENG-2498), a roadmap with a
  scatter plot of "Cycle time by agent", a code diff with real React code.
  Specific beats generic. It reads as "this is the actual tool".
- Below the logo wall, three line drawings in isometric, labelled in mono
  "FIG 0.1", "FIG 0.2", "FIG 0.3" (a stacked slab, a cluster of cubes, a
  fan of plates), each over a 15 px caption. This is the only "art" on the
  page. It is drawn like a technical figure, not an illustration.
- Proof: a single row of 7 monochrome logos (OpenAI, Vercel, Salesforce,
  Figma, Cursor, Coinbase, Ramp) with a 12 px mono caption, "POWERING THE
  COMPANIES BUILDING THE FUTURE". Later, two big quote cards (one pale
  lavender, one acid yellow, the only saturated colour on the page) and a
  single count: "Linear powers over 50,000 product teams."
- Changelog strip with four dated items (mono dates). It proves the
  product is alive.

### Motion

- Filmed load: the page is black for about 1.2 s, then the H1 and
  sub-line come in from a blur to sharp, then the app window fades up.
  With reduce motion on, the hero is fully drawn at 0.8 s with no blur.
- The isometric figures fade in dim and brighten as they come into view.
- The UI scenes play small scripted moments: a cursor types "@Linear
  create issues and assign to me", the agent says "Thinking...", cards
  settle.
- No scroll hijack, no smooth-scroll library (no Lenis, GSAP or Framer
  Motion in the initial bundles). Native scroll throughout.
- The only easing found in initial bundles is `cubic-bezier(.32,.72,0,1)`
  (an iOS-like sheet curve) at 0.2 to 0.5 s.

### Section rhythm

- Hero, logos, manifesto line + 3 figures, four feature chapters,
  changelog, quotes, closing CTA, footer. About 9 blocks in 11 screens.
- Every chapter repeats the same grid: text in two columns, then a scene,
  then links, then a hairline rule. Big gaps (roughly a full screen of
  black between chapters). The repetition is the polish: once you learn
  the pattern you can skim.
- Closing: "Built for the future. Available today." at 72 px, centred,
  with two pills: "Get started" and "Contact sales".

### Type

- One family: Inter Variable at odd weights (510, 590) for a slightly
  heavier than Medium look. Mono: Berkeley Mono for labels and dates.
- Scale: 72 / 64 / 48 / 20 / 15 / 13 / 12 px. Display tracking holds at
  -0.022em across 48 to 72 px. Line height 1.0 on display, 1.6 on body.
- The manifesto line uses the two-tone trick: "A new species of product
  tool." in white, then the rest in grey (#8A8F98, 6.1:1 on the black).
- Linear's own redesign post says the app uses Inter Display for headings
  "to add more expression to our headings while maintaining their
  readability" (Yann-Edern Gillet), and that the team limited brand blue
  "to return to a more neutral and timeless appearance". The site follows
  the same neutrality: almost no brand colour at all.

### Why it reads as world-class

Total control. A dark ground, one font, one grey, one grid repeated four
times, real product scenes full of credible detail, and almost no colour
until the yellow quote card, which then hits hard. The quality claim is
made by the page itself, which matches Linear's stated ethos: "There is a
lost art of building true quality software" (linear.app/method).

## 2. Attio (attio.com)

Attio is the closest model for Klarable: a light page, a business system
(CRM), and a page that works for buyers who are not designers.

### Hero

- Black announcement bar on top ("The new architecture for agentic
  revenue is here ->"), then a white nav with "Sign in" and a black "Start
  for free" button.
- A small pill link above the H1 ("GTM lessons from Elena Verna and
  more"). Centred H1, "Welcome to agentic revenue.", 64 px Inter Display
  Semibold. Sub-line at 18 px grey: "Attio is the platform that builds
  pipeline, advances deals, and grows accounts around the clock."
- Two buttons: "Talk to sales" (white, outlined) and "Start for free"
  (black). Both 36 px tall, 10 px radius.
- **On mobile the hero changes: an email field plus a black "Send me a
  demo" button, with "Talk to sales ->" under it.** This is the most
  directly useful pattern in this whole teardown for a demo-led site.
- Under the CTA: a macOS-style window with the live Attio workflow
  builder ("Run #14 Running", "Run history"), on a pale lavender gradient
  with a fine dotted grid.

### Product presentation

- A sticky left rail lists five jobs: "Build pipeline, Convert leads, Run
  sales motions, Forecast revenue, Retain and expand". As you scroll, the
  active item turns black and the others stay pale grey. Each job gets a
  two-tone line ("Speed to lead, every time. New leads get enriched,
  scored, and routed..."), a large live UI scene, and two small cards
  below with a bold title and a grey line ("Free your reps to sell.").
  This is a scroll-driven chapter index done without scroll hijack: the
  rail is just `position: sticky`.
- The scenes are dense and specific: a lead table with scores (98, 97,
  96), named people, firmographic notes; a workflow graph (Trigger ->
  Web agent -> If -> Enroll in sequence); a kanban of deals with amounts
  and dates; a stacked bar chart of account health; an AI answer that
  types itself ("Let me query for de...").
- One true art moment: the page flips to near-black for "Universal
  Context(TM)" at 96 px over a glowing rainbow horizon arc, then a funnel
  line drawing for "Signals", then a blueprint-style line drawing for
  "SDK. API. MCP." Then it flips back to white.
- Proof is layered: a 10-logo grid right after the hero; a big serif
  quote (Tiempos Text) from a named person with title and company; four
  numbers with blue left rules ("30M MCP tool calls/month", "2.6B API
  requests/month"); a growth curve drawn in one blue line; "Trusted by
  30,000+ customers"; a customer story with a photo of a real billboard.
- Changelog cards and a newsletter field, then a near-black closing band:
  "Agentic revenue runs on Attio." with both CTAs again.

### Motion

- Filmed load: white for about 0.6 s, then eyebrow, H1, sub-line, CTAs
  and the product window fade up in sequence over about 2 s. With reduce
  motion on, the H1 was still mid-fade at 0.8 s, so Attio appears to keep
  an opacity fade but drop movement.
- CSS shows many small named loops tied to product meaning:
  `pipeline-radar-bob`, `pipeline-radar-ring-inner/outer`,
  `signal-roller-roll`, `infra-reveal-to-right`, `search-shine`,
  `caret-blink`. Motion explains the feature; it is not ambient glitter.
- Uses the new CSS scroll timeline (`animation-timeline: scroll()`) for a
  tiny detail: a hairline that fades in at the edge of a scroll area.
- Easing: a family of ease-out curves, most often
  `cubic-bezier(.23,1,.32,1)`, `(.22,1,.36,1)`, `(.33,1,.68,1)`, and one
  overshoot `(.34,1.56,.64,1)`. Durations cluster at 150 to 300 ms, with
  500 ms for bigger moves.
- 14 `prefers-reduced-motion` rules in the CSS read.

### Section rhythm

- Long: about 16 blocks in 20 screens. It works because every block uses
  the same three parts (tag pill, two-tone headline, UI scene) and the
  same frame: thin vertical rules at the content edge, like page margins,
  run the length of the page. Sections are boxes inside that frame.
- One dark interlude in the middle changes the pace. It is the "big idea"
  moment, and the art lives only there.

### Type

- Inter for UI and body, Inter Display (500, 600) for headings, Tiempos
  Text serif for the testimonial only, JetBrains Mono for code and
  terminal text.
- Scale: 96 / 64 / 56 / 40 / 24 / 18 / 14 / 13 px. H2s sit at 40 px
  with -0.01em tracking and 1.1 line height; the H1 is tighter
  (-0.02em, 0.95). Body 18 px at 1.3.
- Two-tone headlines everywhere: black lead phrase, grey continuation
  (lab L* about 50, roughly 4.5:1 on white). It is Attio's main text
  device.
- Uses `text-wrap: balance` on headings, so lines break evenly.

### Why it reads as world-class

It makes a dull category (CRM) feel precise and current, on a white page,
using only product detail, one grid frame, one serif for the human voice,
and one dark "idea" band. It also does the sales basics (two CTAs, logos
early, numbers, named quote, demo form on mobile) without looking like a
template.

### Attio's slips worth noting

- Two H1 elements on the page (one inside a mock). Search engines handle
  it, but it is sloppy.
- Its `llms.txt` says "Over 80,000 startups trust Attio" while the
  homepage says "Trusted by 30,000+ customers". AI assistants read both.
  Keep machine-facing copy in sync with the page.
- 3.4 MB and an LCP of 2.55 s in the lab: just over Google's 2.5 s "good"
  line, on a fast machine. Heavy for a phone.

## 3. Raycast (raycast.com)

### Hero

- Full-bleed art: diagonal red glass slats with grain, on near-black,
  drawn into a canvas (1200x954) behind the headline. Raycast's brand
  device, not a stock gradient.
- Centred H1 "Your shortcut to everything." 64 px Inter Semibold, white,
  sitting on top of the art. Sub-line in 18 px: "A collection of powerful
  productivity tools all within an extendable launcher. Fast, ergonomic
  and reliable."
- One button, "Download for Mac", with an Apple glyph. Under it in mono,
  12 px grey: "macOS Tahoe and Apple Silicon required / Install via
  Homebrew | Download V1". Mono small print makes the requirements feel
  engineered, not legal.
- The nav floats as a rounded, translucent bar inset from the edges
  (`backdrop-filter` blur).

### Product presentation

- After the hero, a fake macOS desktop (real menu bar text: "Finder File
  Edit View...", clock "Mon Jun 22 9:41 AM") with the Raycast window
  open. A dock of feature icons under it switches the window between
  features (Clipboard History, AI, Emoji, Calculator...). One line of
  copy per feature: "Remember Everything. Stop playing Clipboard ping pong
  - with Clipboard History you'll never forget anything."
- A row of real keyboard keys as UI ("option + command + L"), and late in
  the page a whole keyboard rendered in HTML, dim, as the backdrop for the
  final CTA "Take the short way."
- Extension cards with brand colour fields (Linear blue, Google
  Translate, Spotify green) and tiny live demos inside (a translation
  scrolls through languages; a music player).
- Testimonials as a carousel of people with handles (Guillermo Rauch,
  Marques Brownlee), each with a "Favorite Feature" and "Top Extension"
  in mono labels. Proof turned into product detail.
- A developer section on a blueprint grid: isometric line drawings with
  one blue filled part each (a floppy disk, toggles, batteries), labelled
  "FIG_01", "FIG_02" in mono. Same visual idea as Linear's figures.

### Motion

- Filmed load: H1 appears first (about 0.25 s), then the CTA, then the
  red art blooms in from about 1.2 s and settles by 2.5 s. With reduce
  motion on, the art is fully there at 0.8 s.
- Easing is consistent: `cubic-bezier(.23,1,.32,1)` most often, then
  `(.4,0,.22,.96)` and `(.16,1,.3,1)`, a small overshoot for pops.
  Durations cluster hard at 0.3 s (88 uses), then 0.2 s and 0.15 s.
- Named keyframes are small and functional: `fadeInUp`, `blink`,
  `slideUpAndFade`, `shimmer`, `iconSuccess`, `shake`. 13
  `prefers-reduced-motion` rules.
- Native scroll. The keyboard and the dim art fade in as you reach them.

### Section rhythm

- About 13 blocks in 18 screens. Section intros are deliberately small:
  20 px H2 in white plus a grey second line ("Take shortcuts, not
  detours. / One interface, everything you need."). The product carries
  the size; the words stay quiet. Only two headings are large (the H1 and
  "Build the perfect tools." at 56 px).
- The red art returns at the footer, closing the loop with the hero.

### Type

- Inter (600 for H1, 500 for most heads), Geist Mono and JetBrains Mono
  for labels and the developer section's body text.
- Scale: 64 / 56 / 32 / 24 / 20 / 18 / 16 / 12 px. Unusual choice:
  section H2s at only 20 px with +0.01em tracking.
- Font features switched on: stylistic sets `ss02`, `ss08`, `ss03`,
  `ss09`, tabular numbers where needed. Small, invisible craft.
- Copy echoes the manifesto word for word: the page says "It's not about
  saving time. It's about feeling like you're never wasting it." The
  manifesto says "It's not even about saving time... It's about never
  wasting it." One voice across site and brand.

### Why it reads as world-class

An ownable art device (the red glass), used twice, never diluted. The
product shown as a living object on a real-looking Mac. Quiet type that
lets the UI be loud. Fast: LCP 1.18 s in the lab despite the art,
because the text paints first and the art arrives after.

## 4. Vercel (vercel.com)

### Hero

- Off-white ground, black text. Left: "Agentic Infrastructure" at 64 px,
  Geist weight 400, tracking -0.06em (very tight), two pills "Deploy now"
  (black) and "Talk to sales" (white). Centre: the Vercel triangle as a
  big black solid with a soft halo that glows once. Right: three short
  lines in small text ("For coding agents / To ship apps and agents /
  Automated by agents"). On mobile this becomes one rotating line in
  mono.
- Logo row directly under the fold line: Meta, DoorDash, OpenAI, SpaceX,
  The Weather Company, Polymarket.
- "Get a Demo" sits in the nav next to Log In and Sign Up. Vercel gives
  demo its own permanent slot.

### Product presentation

- Each section shows a **customer's** product running on Vercel, built in
  HTML: Notion's AI chat, Zapier's homepage, Mintlify's docs. Next to each,
  a 24 px line with a number: "Zapier serves over 100 million monthly
  website visits on Vercel." Then a short "Features" list. Proof and
  product are the same object.
- Then a bento grid of capabilities (Backends, Agents, Sandbox) with small
  live visuals (a page-curl corner, chat bubbles, stacked windows).

### Motion

- The fastest and calmest: the hero is fully painted at first frame (LCP
  0.64 s in the lab). The only hero motion is a halo glow on the triangle
  around 2.5 s.
- The CSS holds the largest motion vocabulary of the four (81 keyframes,
  119 curves) but most belong to product demos further down, and 41
  `prefers-reduced-motion` rules guard them.
- Common curves: `cubic-bezier(.4,0,.2,1)` (Material standard) and
  `(.32,.72,0,1)`, at 150 to 200 ms.

### Section rhythm

- Short: about 7 blocks in 7 screens. Headline, customer product, proof
  line, feature list, repeat three times; then a bento; then "Built by
  you, or your agents" and the CTAs. Lots of white between blocks.

### Type

- Geist Sans and Geist Mono only, both Vercel's own. Vercel describes
  Geist as "a restrained visual style inspired by Swiss design"
  (vercel.com/font).
- Scale: 64 / 56 / 24 / 14 px, nothing else. Display at weight 400 and
  450 (light for a display face), tracking -0.06em. Body lead at 24 px
  with -0.04em and a two-tone treatment ("Notion powers millions" black,
  "of agent conversations daily on Vercel" grey #4D4D4D).
- The fewest sizes of the four. It reads as a typeset document.

### Why it reads as world-class

Discipline. Four sizes, two colours, one icon, customers as the product
shots, and a hero that loads instantly. Confidence shown by what is left
out.

## What all four share (the actual recipe)

Ranked by how much each one does for "reputable and crafted". Evidence for
each is the four live pages above (primary, high strength, n=4, so these
are patterns, not proven causes).

1. **Say it in one line, then show the real product right under it.**
   Every hero is H1 plus one sentence plus the product UI, inside the first
   screen and a half. No abstract hero art standing in for the product
   (Raycast's art sits behind the text, and the product follows directly).
2. **Product UI built in live HTML, not screenshots.** Sharp at any
   screen density, can animate, text is real. All four do it. It lets
   them script small "it's working" moments.
3. **Invented but specific data.** Real-looking names, IDs, amounts,
   dates, times. Linear's ENG-2498, Attio's "USD 54,000", Raycast's
   "#FF6363". Generic lorem would break the spell. (For Klarable: invented
   private sites only, per FINAL.md.)
4. **One family, one mono, few sizes.** Inter or Geist for everything,
   a mono for labels, dates, IDs, figure numbers. 4 to 8 sizes total.
   Display line height 0.95 to 1.0, tracking -0.02em (Inter) to -0.06em
   (Geist).
5. **Two-tone headlines.** Lead phrase in full ink, continuation in grey.
   All four use it. It builds a skim path: read only the dark words and you
   get the page.
6. **One repeating section grid.** Learn it once, skim the rest. Linear
   repeats one chapter layout four times; Attio uses tag pill + two-tone
   line + scene for 16 blocks.
7. **One ownable art moment, used once or twice.** Raycast's red glass
   (hero and footer), Attio's horizon arc (one dark band), Linear's and
   Raycast's mono-labelled isometric figures, Vercel's glowing triangle.
   Art never competes with product.
8. **Motion is quick, one-time and meaningful.** Hero enters once (fade
   or blur-to-sharp, done by about 2.5 s). UI demos act out the feature.
   Interaction transitions at 150 to 300 ms on ease-out curves. All four
   honour reduced motion. None hijack scroll.
9. **Proof stacked early and in the product's own voice.** Logos right
   after the hero, then numbers, then named quotes. Vercel and Raycast
   turn proof into product detail ("Favorite Feature: AI Chat").
10. **Mono "engineering" microcopy.** Requirements, dates, figure numbers
    and captions in small mono uppercase. It signals precision cheaply.
11. **Hairlines and frames, not boxes and shadows.** 1 px rules, thin
    vertical margin lines (Attio), dotted grids (Attio, Raycast). Almost
    no drop shadows except one soft lift under the hero window.
12. **Speed and stability as craft.** CLS 0.000 on all four. Text paints
    first, art after. Vercel and Raycast hit sub-1.2 s LCP in the lab.

## What Klarable should take

Klarable's constraints (brand/FINAL.md, taste.md): light only, white
ground on the website, no black, ink #1D2B45, Sky #7AB3E0, deep #2D6AA3
for links, sun and coral as accents, IBM Plex Sans + IBM Plex Mono, the
crew block leads the hero, masonry device, things "lowered into place and
settle level". English only. No invented customers, numbers or logos.

### Take

1. **Attio's structure on Vercel's discipline.** A white page, one grid
   frame (thin vertical rules at the content edge echo a drawing sheet,
   which suits construction), a sticky left rail of the day's jobs, and
   few type sizes.
2. **Hero = one line + the real product + the crew.** H1 that names the
   thing ("Daily site reports from the phone, a clean PDF by evening" is
   the shape, not final copy). One grey sentence. Then the phone with the
   live report form and the evening PDF beside it, built in HTML. The
   crew block sits with the product as the brand moment (Omar's 2 Dec
   decision), the way Raycast's art sits with its headline: text paints
   first, the block arrives and settles after.
3. **A sticky "day" rail, like Attio's five jobs.** Klarable's natural
   chapters are the report itself: Manpower, Equipment, Work done, Photos,
   Issues, Tomorrow, Signature, then "Evening PDF" and "Dashboard". As
   the visitor scrolls, the active item goes ink and the phone fills that
   part of the form. Native scroll, `position: sticky`, no hijack (NN/g:
   scrolljacking "leads to more user pain than benefits").
4. **Plex Mono as the "engineering" voice.** Report numbers, dates, site
   codes, figure labels ("FIG 01"), requirement lines under the CTA
   ("Works offline. Android and iPhone. Arabic names fine."; check each
   claim is true before shipping). Plex Mono is already in the brand.
5. **Two-tone headlines** in ink plus a grey that passes contrast. Note:
   the site's current `stone-600` #8C8C87 is only 3.4:1 on white, which
   passes for large text (3:1) but fails for body. For a grey continuation
   at body size use something like #6B6B66 (5.4:1) or #737370 (4.8:1).
6. **Live HTML product scenes with specific invented data**: a site
   called something like "Villa 14, New Cairo" (invented, private), 23
   workers by trade, a mixer and a tower crane, photo tiles, an issue with
   a time stamp in mono, tomorrow's plan, a signature drawing in. The
   evening PDF should look like a real document with a header, page
   number and the Klarable wordmark.
7. **One art device, used twice.** Klarable has one already: the masonry
   wall with one Sky block = today. Use it as the hero's ground under the
   crew and again at the closing CTA, like Raycast's red glass at hero
   and footer. Nowhere else, so it stays special.
8. **Proof without customers.** We cannot copy the logo walls, numbers or
   quotes. Copy the *device* instead: Vercel's "product is the proof"
   and Raycast's mono detail cards. Show a full sample PDF people can open,
   a "what's in the report" checklist, the founders by name with photos
   (Omar Sadek, Mohammed Shoukry), and a changelog strip with real dated
   releases once they exist. Track C3 covers zero-customer trust.
9. **Demo CTA in three places, like Vercel and Attio.** A permanent "Book
   a demo" in the nav (Vercel's "Get a Demo" slot), in the hero, and in
   the closing band. On mobile, consider Attio's pattern: one field plus
   "Send me a demo" (mailto now, a form later; see track C2).
10. **Motion tokens, matched to the leaders and to NN/g.**
    - Interaction: 150 to 250 ms, ease-out `cubic-bezier(.23,1,.32,1)`
      (Raycast and Attio's most used curve).
    - Element enter: 300 to 500 ms, same curve, enter slightly slower than
      exit (NN/g: "100 to 400 ms is appropriate, with 400 ms being a very
      slow animation"; entering longer than exiting).
    - Hero sequence once on load: text first (by about 300 ms), product
      next, crew block "lowered into place and settles" last, all done
      by about 2 s. Only the crew may bounce (brand rule).
    - The current site's `cubic-bezier(0.16, 1, 0.3, 1)` at 700 to 900 ms
      for word reveals is on the slow side of all four benchmarks; consider
      500 to 600 ms.
    - Full `prefers-reduced-motion` support: drop movement and blur, keep
      at most a short opacity fade. Show final states.
11. **Type scale, Plex edition.** Proposed, to test on screen:
    - Display H1: 64 px desktop / 40 px mobile, Plex Sans 500 or 600,
      line height 1.0 to 1.05, tracking -0.02em to -0.025em. Plex is wider
      and has more open counters than Inter, so -0.03em (current site)
      may look pinched at 64 px; compare side by side.
    - H2: 44 to 48 px / 30 px mobile, same tracking.
    - Closing H2: 64 to 72 px, centred (Linear, Attio).
    - Lead: 20 px, line height 1.4, two-tone.
    - Body: 16 to 17 px, line height 1.55.
    - Mono labels: Plex Mono 12 to 13 px, uppercase, +0.04em.
    - Seven sizes at most. Turn on `text-wrap: balance` for headings and
      tabular figures (`font-variant-numeric: tabular-nums`) in the report
      mock.
12. **Speed as part of the brand.** Paint the H1 as plain HTML first;
    load the crew, the wall and the scenes after. Target lab LCP under
    1.2 s (Raycast) and field LCP under 2.5 s (Google's "good" line).
    Keep CLS at 0. Ship JSON-LD (Organization, WebSite,
    SoftwareApplication) and an `llms.txt` that says exactly what the page
    says, no more.
13. **Hygiene the leaders miss.** One H1 only (Attio and Raycast have two,
    because a mock contains an H1). Use `div`s or `aria-hidden` for text
    inside product mocks so the mock does not compete with real headings
    for search snippets.

### Do not take

- **Dark grounds.** Linear and Raycast are near-black; Attio flips to
  black mid-page. Klarable is light only and never black. If we want
  Attio's change of pace for the "big idea" band, use a Sky field (ink
  text on Sky is allowed) or a full-bleed real site photo with a cream or
  white plate, not a dark band.
- **No CTA in the hero** (Linear). That works for a famous product. We
  need "Book a demo" above the fold.
- **Abstract tech-art** (rainbow arcs, glowing triangles, red glass).
  Our art is the wall and the crew; borrowing theirs would fail canon test
  3 ("Swap the name for Procore... does it still fit?").
- **Very tight Geist-style tracking (-0.06em)** on Plex. It is a Geist
  trait and would crush Plex.
- **Attio's length** (20 screens). Our story has one product. Linear's 11
  or Vercel's 7 screens is closer to what we can fill with real substance.
  Track C5 covers length.
- **Fake proof devices**: logo grids, usage counters, star ratings, quote
  cards. All four lean on these; we have none and must not invent them.
- **Inter.** FINAL.md bans it. The lesson is "one family, few sizes", not
  "use Inter".
- **Scroll-scrubbed long sequences** and pinned sections that lock the
  scroll. None of the four do it, and NN/g found scrolljacking frustrates
  task-focused users, worse on mobile and with text.

## Open questions for Omar

1. The mono-labelled isometric figure ("FIG 01") is shared by Linear and
   Raycast and fits a construction audience (drawings, sheet numbers).
   Do we want a small set of Klarable line drawings in this style (a site
   board, a phone, a PDF), or keep art to the wall and crew only?
2. Attio's mobile hero swaps the two buttons for an email field and "Send
   me a demo". Do we want that on mobile now (posting to email), or keep a
   single mailto button until the form backend exists?
3. A Sky "big idea" band in the middle of the page (our version of
   Attio's dark interlude): yes or no?

## Files from this session

Screenshots, contact sheets, filmed hero frames and the extracted style
data are in the session scratchpad (not committed; they include third-party
material):
`/tmp/claude-0/-home-user/03542ad5-caf7-5668-936d-2f4b426c69b1/scratchpad/b3/`
(`shots/`, `sheets/`, `motion/`, `*-data.json`).
