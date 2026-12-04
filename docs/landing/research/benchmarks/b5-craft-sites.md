# B5. Teardown: the craft sites

What makes family.co, devouringdetails.com, interfaces.dev (and its cheat
sheet), emilkowal.ski, rauno.me, paco.me, Josh Puckett's DialKit and
Interface Craft memorable. Plus four "craft at company scale" sites for
contrast: linear.app, stripe.com, raycast.com and notboring.software. Then:
which details carry over to a B2B page that sells daily site reports to a
55-year-old contractor in Cairo, and which do not.

Captured 4 Dec 2026.

## How this was researched, and the limits

- **Primary, high strength: the live sites.** I loaded all 15 sites in
  headless Chrome at 1440x900 with Playwright, scrolled each one in 900 px
  steps and took 140+ screenshots. For each page a script read the computed
  styles of every element: font families and weights, every CSS transition
  (property, duration, easing), every keyframe animation, the H1 to H3
  outline, counts of video, canvas, SVG and images, JSON-LD, `lang`,
  canonical, `theme-color` and the `::selection` colour. A second script
  pulled every stylesheet and counted craft markers: `prefers-reduced-motion`,
  `@media (hover: hover)`, `tabular-nums`, `text-wrap: balance/pretty`,
  `:focus-visible`, `clamp()`, scroll-driven animation and `position:
  sticky`. Numbers quoted below come from that, not from memory.
- **Primary, high strength: the authors' own writing.** Rauno Freiberg,
  "Invisible Details of Interaction Design" (https://rauno.me/craft/interaction-design),
  "Novelty" (https://rauno.me/craft/novelty), "Contrasting Aesthetics"
  (https://rauno.me/craft/contrasting-aesthetics), "Crafting the Next.js
  Website" (https://rauno.me/craft/nextjs). Emil Kowalski, "You Don't Need
  Animations" (https://emilkowal.ski/ui/you-dont-need-animations), "7
  Practical Animation Tips" (https://emilkowal.ski/ui/7-practical-animation-tips),
  "Developing Taste" (https://emilkowal.ski/ui/developing-taste). Benji
  Taylor, "Family Values" (https://benji.org/family-values), the design
  principles behind Family. Jakub Krehel, "Interface cheat sheet"
  (https://interfaces.dev/issues-md/cheat-sheet) and "Details that make
  interfaces feel better" (https://interfaces.dev/issues-md/details-that-make-interfaces-feel-better).
  Paco Coursey, "Redesign 2021" (https://paco.me/writing/redesign-2021).
  Josh Puckett, DialKit docs (https://joshpuckett.me/dialkit) and repo
  (https://github.com/joshpuckett/dialkit). Vercel's Web Interface
  Guidelines (https://vercel.com/design/guidelines), which Rauno co-wrote.
- **Research, rated per claim.** NN/g on the aesthetic-usability effect,
  scrolljacking, animation purpose and microinteractions; Tuch et al. 2012
  (Google Research) on first impressions; Lindgaard et al. 2006 on 50 ms
  judgments; Stanford Web Credibility guidelines; WCAG 2.3.3. Links are in
  the evidence section.
- **Limits, said plainly.**
  - The shared web-search budget for this run was used up when I started
    this track. Everything here comes from pages I fetched by known URL or
    loaded in a browser. I found no secondary listicles and used none.
  - "joshbuckley/DialKit" in the brief: the DialKit I found is by **Josh
    Puckett** (MIT, joshpuckett.me/dialkit). I assume that is what was
    meant. It has sliders, spring and easing editors and a timeline; the
    docs never call them "knobs".
  - The Lindgaard paper page returned 403. I cite it from its known DOI and
    describe only its well-known headline finding.
  - Headless screenshots catch layout and state, not feel. Hover, drag and
    spring behaviour I describe from the shipped CSS and the authors' own
    write-ups, not from hands-on use. Someone should spend ten minutes on
    each site on a real phone.
  - None of these sites publish conversion data. "They do X" is strong
    evidence of what they do; it is weak evidence that X sells anything.

## The one-paragraph read

The craft sites are memorable for three reasons, and none of them is
"lots of animation". **First, one ownable device, repeated:** Rauno's yellow
disc, Devouring Details' orange datum line, Interfaces' redline callouts,
Family's flat characters with two dot eyes. You can name each site from a
crop. **Second, the page proves the claim by being the claim:** a design
magazine whose hero is annotated like a Figma file; a course on interaction
whose own scroll ruler is one of its lessons; a wallet that shows today's
date in its sample transactions. **Third, the details are invisible
until you look, and then they are everywhere:** tabular numbers, a
selection colour that is the brand colour, a 0.97 press scale, exits softer
than entrances, motion that stops when the user does. The authors agree on
the rules, in writing: animate rarely and fast in product, more freely on a
marketing page; make 90% familiar and 10% novel; more delight where use is
rare. What does not carry over is their audience. These sites sell to
designers who open the inspector for fun. Klarable sells to an owner who
wants to know, in five seconds, whether his sites sent today's report. So
the job is to take their discipline and their one-device idea, and leave
the showing off.

## Site by site

### 1. family.co: the closest precedent Klarable has

Family is a crypto wallet for iOS by Benji Taylor's team. It matters more
than the others because it is a **character-led product page that still
reads as serious**, which is exactly what Omar asked for on 2 Dec ("the
character leads the website", taste.md).

What the page does (from the capture):

- **Hero.** Centred H1 "Your favorite crypto wallet." at 68 px in a custom
  face ("Family", tracking -1.36 px). Two lines of subhead, a black pill
  "Download on iOS" and a pale "Watch the Video". Flanking it, left and
  right, two clusters of flat illustrated characters and objects: a blue
  square character with two oval eyes inside a blue cloud, coins, a heart,
  a padlock, a cat in a tile. Exactly the shape of Klarable's current hero.
- **Then the product, immediately.** Section two, still above 1,000 px of
  scroll, is four real UI fragments: Send, Swap, Receive, Purchase (with an
  honest "ID Required" tag).
- **Five value tiles:** Easy, Secure, Fast, Powerful, Fun. Each has a tiny
  live UI fragment, not an icon. "Fast" shows a fee selector reading
  "Normal ~ 60 Secs". "Secure" shows a transaction row stamped with the
  visitor's own date ("Dec 4 2026", today, on the day of capture). **The
  sample data is dated today.** This is the single most transferable
  detail on the page.
- **Long alternating feature rows**, phone left and copy right, each with a
  small coloured eyebrow (Seamless, Simple, Understandable, Secure), an H2
  of two short sentences ("Relentless protection. Restful ease.") and a
  check list.
- **"Details that matter."** A sticky left column ("We sweat the details,
  no matter how small.") while the right column scrolls through four small
  animated UI states: a send row, a swap row turning into "~1000 USDC", an
  "Analyzing Transaction" pill with a spinner. Native scroll, the sticky
  is plain `position: sticky`.
- **Blog teaser, tweet wall ("Friends of Family"), three FAQs, closing
  CTA** with the characters back for a goodbye.
- **Motion from the CSS:** short and plain. Most transitions are 0.1 to
  0.2 s `ease`; a few transforms use `cubic-bezier(0.19, 1, 0.22, 1)`
  (expo-out) at 0.22 s and 1 s. One 120 s linear keyframe (the tweet
  marquee). Nine `<video>` elements carry the demos.
- **Selection colour** is a pale brand blue (`rgb(216, 236, 252)`).

The principles behind it, in Benji Taylor's own words ("Family Values"):

- "Delight tends to increase as the frequency of feature usage decreases."
  Frequent actions get small touches (thousands separators sliding into
  place as you type). Rare ones get the show: confetti after a wallet
  backup, trash tumbling into a can with a sound.
- "We fly instead of teleport." Motion shows where you came from: tabs
  slide in the direction of the tab you tapped; "Continue" morphs into
  "Confirm" through the letters they share.
- Reveal complexity gradually: compact trays over the current screen, one
  step each.

Where Family is weak (useful as a warning): 13 `<h1>` elements on one page,
no canonical tag, an empty `lang` attribute, no JSON-LD, and zero
`prefers-reduced-motion` rules in its CSS. It is a beautiful page that a
search engine reads as 13 competing titles. Klarable must not copy that.

### 2. devouringdetails.com: the page is a lesson

Rauno Freiberg's $249 "interactive reference manual for interaction-curious
designers".

- **A white sheet on a grey desk.** The content sits on a white panel inset
  from a `#EDEDED` ground, like a drawing on a table. `theme-color` is set
  to the same grey, so the phone's browser chrome matches.
- **The datum line.** A 1 px orange line runs the full width at a fixed
  height in the viewport, with an orange "REGISTER NOW" tag riding it on
  the right, in mono caps. It stays put while the page moves under it (I
  checked: it does not follow the mouse). The CTA is always one glance
  away, and it looks like a measuring line, not a sticky banner.
- **The ruler.** On the left edge, a column of short ticks with longer
  ticks at section breaks: a line minimap of the page, with a small orange
  marker for "you are here". It is one of the course's own prototypes
  ("Line Minimap"), used on its own sales page.
- **Opens with a question, not a claim:** "Have you ever noticed that some
  animation sequences can be improved with just a touch of delay? Or that
  some interactions just feel better without any motion at all?"
- **Proof is the work itself:** "All footage is recorded of React
  components" (22 `<video>` loops). Then a testimonial wall of named
  people with titles, then the price, said once, on one big orange button:
  "Register Now  $249  ->".
- **One accent, used with discipline.** Orange (`display-p3 0.99 0.4 0.02`)
  is the dot, the datum line, the tag, the ruler marker, the checkmarks,
  the price button, the in-text links and the text-selection colour.
  Everything else is black on white.
- **Craft markers in the CSS:** `text-wrap: pretty` (6), `balance` (2),
  `tabular-nums` (4), `prefers-reduced-motion` (2), `hover: hover` (8),
  66 `:focus-visible` rules. Transitions are 0.15 s `ease-out` for
  transforms and 0.2 s on a custom curve for colour. No keyframe animation
  plays on load.

### 3. interfaces.dev and the cheat sheet: show the spec

Jakub Krehel's design-engineering magazine.

- **The hero is annotated like a design file.** Around "Interfaces / The
  Design Engineering / *Magazine*" float redline callouts in mono: the
  background colour `oklch(0.991 0 0)`, a cyan x-height guide across
  "Interfaces", a selection box with handles and a "294 x 58" size tag on
  "Engineering", "font-libre-baskerville" on the italic, a pink "32 px"
  spacing marker between the byline and the button, and "Call to action"
  pointing at the button. The page explains itself while showing its own
  care.
- **The essay is the pitch.** "When you go from using a good product to a
  great one, you can *feel* the difference... It's usually not a single
  thing, but instead a lot of small things that add up." Then a live
  demo: the same card with `text-wrap: wrap` and `balance/pretty` side by
  side, with a width slider.
- **Counted, specific proof:** "Read by 1615 designers, engineers and design
  engineers at companies like" plus a logo grid; later "Join the other
  1,615 readers today!" and "Join 4,077 other subscribers." Real counts,
  exact, not rounded up.
- Plain issue index, three-tier pricing, FAQ. JSON-LD `Periodical` with an
  author node. Canonical set. 12 reduced-motion rules, 208 `:focus-visible`
  rules.

**The cheat sheet** (Issue 18) is the best compact list of the invisible
details. The ones that matter for a marketing page:

- Concentric radii: outer radius = inner radius + padding.
- Optical over geometric alignment (nudge a play icon about 6 px right; less
  padding on the icon side of a button).
- Layered `box-shadow` instead of borders; a 1 px inset outline at about 8%
  black on images.
- Animate menus from their trigger (`transform-origin`).
- Exits subtler than entrances (shorter travel, opacity, about 4 px blur).
- Never `transition: all`. Press scale 0.95 to 0.98, `200ms ease-out`.
- Transitions for interactions (they reverse mid-way); keyframes for
  one-off sequences.
- Enter in small groups with short delays; **no animation on page load
  unless intended**; frequent interactions instant.
- `tabular-nums` on timers, counters, prices, tables.
- `text-wrap: balance` on headings, `pretty` on descriptions.
- Smart punctuation; `text-underline-position: from-font`.
- Semantic colour tokens named by purpose; measure contrast against the
  real background.
- `:focus-visible` with a visible ring; hit areas at least 24 px, aim for
  44 px on touch; hover inside `@media (hover: hover)`; motion inside
  `prefers-reduced-motion: no-preference`; never colour alone for status.
- Twice the space between groups as within a group.
- Verbs on buttons; "you", not "the user"; empty states say what goes there
  and offer one action.

"Details that make interfaces feel better" adds numbers for staggered
entrances: about 100 ms between sections or 80 ms between words, with an
800 ms enter of `translateY(8px)` plus `blur(8px)` to clear.

### 4. emilkowal.ski: the restraint argument

A one-screen page: name, "Design Engineer", a "Today" line, four projects,
seven essays, links. One custom sans in two weights, no transitions, no
keyframes, one SVG. The memorable thing is how little there is. His
essays are the useful part:

- "How often users will see an animation is a key factor in deciding
  whether to animate or not." Keyboard actions: "You should *never*
  animate them."
- "Unless you are working on marketing sites, your animations *have* to be
  fast." Rule of thumb: UI animation under 300 ms; a 180 ms dropdown feels
  faster than a 400 ms one.
- Press scale 0.97. Never scale in from 0; start around 0.93. Ease-out for
  things entering. Origin-aware popovers. A 2 px blur to hide a crossfade
  seam.
- Taste is trained: study the best work, ask why it feels right, make and
  get critique.

### 5. rauno.me: one device, pushed hard

- Vertical scroll drives a **horizontal strip of cards** (scroll width 6,648
  px on a 1,440 px screen). A small ruler at the top shows where you are in
  the strip.
- Each card is one idea: the bio set in staggered hanging indents over a
  huge yellow disc ("Rauno Freiberg / is an Estonian / interaction /
  designer..."), a giant "DD", "Craft" cropped by the card edge, a
  pixel-hand cursor, handwritten "Rauno's Field Notes", and the closing
  manifesto on yellow: "Make it fast. Make it beautiful. Make it
  consistent. Make it carefully. Make it timeless. Make it soulful. Make
  it."
- Cursor is a thin crosshair. The email item copies on click and says
  "Copied". Selection colour is the same yellow.
- His own essays argue against using this on most pages. "Novelty" says to
  "make 90% of the experience familiar, and 10% novel", calls novelty "the
  equivalent of an exclamation mark", and says it works best "as contrast"
  and on one-time moments like onboarding. NN/g's scrolljacking research
  says horizontal motion on a vertical gesture confuses people (see
  evidence). A personal site for designers can pay that tax. A sales page
  for owners cannot.

### 6. paco.me: performance as a value

A static page of documents and links. "Redesign 2021" explains it:
"performance, simplicity, and craft", fewer animations, and the site runs
with JavaScript turned off because it only has documents to read. The
footer line: "Pray at the altar of hard work." His `/craft` index is plain
text links with no thumbnails. The lesson for Klarable is not the look; it
is that a fast, plain, readable page is itself a craft signal, and the
cheapest one to keep.

### 7. DialKit and Interface Craft (Josh Puckett)

- **DialKit** is a floating control panel for tuning UI values live:
  sliders with the value in mono and a filled track, toggles, colour
  pickers, a spring editor (time and bounce, or physics) with a live
  curve, an easing editor, folders, keyboard shortcuts, saved versions
  with thumbnails, a timeline to scrub animation clips, JSON export. It is
  hidden in production by default. It is a **workshop tool**, not a page
  element.
- **interfacecraft.dev** opens with a serif title, "A working library for
  those committed to designing with uncommon care", and a hand of five
  **fanned cards**, each a different colour and texture (vertical lines,
  a grid of squares, wave lines, a dot matrix, a wireframe), labelled in a
  serif. The copy: "Every day, software gets easier and easier to make.
  And most of what gets made will probably be fine. Functional, but
  forgettable."

### 8. For contrast: craft at company scale

- **linear.app**: dark, product UI as hero, logo row, then feature bands of
  "H2 left, one paragraph right, real UI below". Craft markers at scale:
  103 reduced-motion rules, 68 `tabular-nums`, 14 `balance`. Small
  dot-grid animations use `steps(1)` keyframes, so they blink like LEDs
  instead of easing.
- **stripe.com**: a **live number in the first line**: "Global GDP running
  on Stripe: 1.76050152%", ticking up as you watch. Then the gradient
  wave, then four big stats (135+, $1.9T, 99.999%, 200M+). The stats are
  Stripe's to show; Klarable has none. The *ticking live value* is the
  transferable idea.
- **raycast.com**: product mock first, then short "Take shortcuts, not
  detours." headlines; keyboard keys drawn as UI.
- **notboring.software**: playful 3D, "Built like a game, Runs like an
  app." The opposite of Omar's "no 3D" rule; noted only as the edge of
  how far playful can go for a consumer audience.

## What the sites share (measured)

| Detail | family | DD | interfaces | rauno | emil | paco | linear | stripe | klarable.com today |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `prefers-reduced-motion` rules | 0 | 2 | 12 | 0 | 2 | 2 | 103 | 91 | 18 |
| `:focus-visible` rules | 24 | 66 | 208 | 9 | 40 | 0 | 93 | 73 | **2** |
| `tabular-nums` | 1 | 4 | 4 | 0 | 4 | 2 | 68 | 4 | 10 |
| `text-wrap: balance` / `pretty` | 0/0 | 2/6 | 2/4 | 0/0 | 0/0 | 0/0 | 14/7 | 6/25 | 4/4 |
| Brand-coloured `::selection` | pale blue | orange | grey | yellow | grey | none | violet | none | pale Sky |
| `<h1>` count | **13** | 1 | 1 | 1 | 0 | 1 | 1 | 2 | 1 |
| Canonical tag | no | no | yes | yes | no | yes | yes | yes | **no** |
| JSON-LD | no | no | yes | no | no | no | no | yes | **no** |
| `theme-color` matches ground | yes | yes | yes | yes | n/a | no | yes | n/a | yes (white) |

Counts are rules found in the shipped CSS, so they measure intent, not
quality. They still show a pattern: the company sites (Linear, Stripe) and
the teaching sites (Interfaces, DD) are disciplined about accessibility
and type; the most "visual" sites (Family, Rauno) are the weakest on it.
Klarable already does reduced motion and tabular numbers. Its gap is focus
styling, canonical and structured data.

## The evidence behind the details

| Claim | Source | Strength |
| --- | --- | --- |
| People judge visual appeal within about 50 ms, and those judgments are stable | Lindgaard, Fernandes, Dudek and Brown, "Attention web designers: You have 50 milliseconds to make a good first impression!", *Behaviour & Information Technology* 25(2), 2006, doi:10.1080/01449290500330448 (page returned 403; headline finding only) | Medium-high: peer reviewed, replicated by Tuch |
| Low visual complexity and high prototypicality (looks like its category) are rated most appealing, from 17 to 50 ms of exposure | Tuch, Presslaber, Stoecklin, Opwis, Bargas-Avila, *IJHCS* 70(11), 2012. https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/ | High: peer reviewed, controlled, two experiments |
| Attractive interfaces are perceived as easier to use, and forgive small problems but not big ones | NN/g, "The Aesthetic-Usability Effect", on Kurosu and Kashimura 1995 (252 people, 26 ATM layouts). https://www.nngroup.com/articles/aesthetic-usability-effect/ | Medium-high: classic, replicated in spirit; perception, not performance |
| People judge credibility by visual design first; design should look right "for its purpose"; show real people, an address, contact, and avoid errors | Stanford Web Credibility guidelines (4,500+ people over three years). https://credibility.stanford.edu/guidelines/index.html | Medium: large but partly unpublished; 2000s web |
| Scrolljacking disorients most people; worst with text, on mobile, and with horizontal motion on a vertical gesture | NN/g, "Scrolljacking 101". https://www.nngroup.com/articles/scrolljacking-101/ | Medium-high: usability testing, qualitative |
| Animation should give feedback, show state change, show spatial relations; must be "unobtrusive, brief, and subtle" | NN/g, "The Role of Animation and Motion in UX". https://www.nngroup.com/articles/animation-purpose-ux/ | Medium: expert synthesis |
| Microinteractions carry brand tone; a comical element in a professional brand is "ill-advised" | NN/g, "Microinteractions in User Experience". https://www.nngroup.com/articles/microinteractions/ | Medium: expert synthesis |
| Motion triggered by interaction must be stoppable; `prefers-reduced-motion` is a sufficient technique | WCAG 2.2, SC 2.3.3. https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html | High: standard |
| Delight should grow as frequency of use falls; 90% familiar, 10% novel | Benji Taylor, "Family Values"; Rauno Freiberg, "Novelty" | Low-medium: practitioner judgment, but consistent across three independent authors (Taylor, Freiberg, Kowalski) |

The research points one way: **simple, category-typical layouts win the
first 50 ms; craft wins the next 50 seconds.** So the page should look
like a clear B2B product page at a glance, and reward the second look with
details.

## What carries over to Klarable: ranked

Each item says what to build, which site it comes from, why it fits, and
how strong the case is. "Brand rules" means brand/FINAL.md, taste.md and
the motion tokens; where they conflict with a craft-site habit, the brand
rules win.

### Tier 1: do these; they make the page more credible and clearer

**1. Date the sample data today, live.** (Family's "Dec 4 2026"; Stripe's
ticking number.)
Every mock on the page (the owner's dashboard, the PDF, the phone) shows
*today's* date in the visitor's time zone, the correct work week for the
country (Egypt Sat-Thu, KSA Sun-Thu, UAE Mon-Fri), and a clock that knows
the evening deadline: "Thu 4 Dec. 3 of 4 sites have sent today's report."
On Friday in Egypt the dashboard says the site is closed and the crew
block is asleep. This is the one detail that makes a static page feel like
a working product, and it invents nothing: no customers, no counts, only
the calendar. Render it on the server for the first paint (no layout
shift), then refresh on the client. Use IBM Plex Mono with `tabular-nums`
for times. *Evidence: strong as a pattern (two of the best sites do it);
moderate that it lifts conversion.*

**2. One ownable device, used everywhere, like DD's orange line.**
Klarable already owns one: **the wall, with one Sky block = today, the
last unit laid on the top course** (FINAL.md). Make it the page's spine:
- A thin running-bond course under the nav that *is* the progress
  indicator: each section is a block; the block for the section in view is
  Sky; blocks before it are laid, blocks after are outlines. This is DD's
  ruler and Rauno's minimap, drawn in Klarable's own material.
- The demo button can ride that course on desktop, like DD's "REGISTER NOW"
  tag on its datum line, so the CTA is always one glance away without a
  sticky banner.
- The footer ends on a full wall with today's block, matching the "Built
  one day at a time." line.
*Evidence: strong for memorability (every site studied has exactly one);
the brand already decided the device.*

**3. Annotate the report like a drawing.** (Interfaces' redline callouts.)
Contractors read drawings all day: dimension lines, leaders, callout tags,
revision clouds. Put the sample PDF on the page with mono callouts that
point at what matters: "Manpower: 26 on site", "Delay logged 11:20, still
open", "Photo time-stamped 14:06", "Signed by the site engineer",
"Tomorrow's plan". Leaders are 1 px ink lines ending in a small dot, tags
in IBM Plex Mono 12 px. On scroll the callouts draw in one by one (lines
"draw", tags "set", per the motion tokens). It explains the product in the
buyer's own visual language, and it is the hero-adjacent proof that the
PDF is clean. *Evidence: strong fit to audience; the pattern itself is
proven on Interfaces.*

**4. Product immediately after the hero, as on Family.**
Family goes from characters to four real UI fragments in one scroll. The
first thing below the Klarable hero should be the owner's evening screen
and the PDF, not a manifesto. The crew can lead the hero (Omar, 2 Dec),
but the second screen must answer "what is it" with the product.
*Evidence: strong (Tuch 2012: category-typical first; every craft site
studied shows the work early).*

**5. One accent, total discipline, like DD's orange.**
Sky does the job DD's orange does: today's block, the progress course,
the selection colour (already pale Sky), focus ring partner, the "sent"
tick. Deep blue for links and focus only; buttons stay ink with light
labels; sun and coral only on art. Write the rule down: if a new element
wants colour, it is either Sky (meaning "today / now / you are here") or
it is ink. *Evidence: strong (every site studied runs on one accent).*

**6. The invisible details, as a checklist** (cheat sheet + Vercel
guidelines). Cheap, permanent, and they are what a design-literate visitor
notices:
- `:focus-visible` ring on every link and button (today the CSS has only 2
  such rules): 2 px deep blue, 3 px offset, on white.
- `tabular-nums` on every time, count and date (partly there).
- `text-wrap: balance` on all headings, `pretty` on paragraphs.
- Concentric radii on nested cards (phone in card, card in band).
- Layered shadows (ambient plus key) instead of grey borders on the
  floating mocks; a 1 px inset outline at about 8% ink on photos.
- Press scale 0.97 on buttons, `transform 160ms ease-out`, inside
  `@media (hover: hover)` for the hover part.
- Never `transition: all`; animate `transform` and `opacity` only.
- Curly quotes, real ellipsis, en dash for ranges ("Sat-Thu" set as
  Sat–Thu), non-breaking space in "30 minutes" and "6 pm".
- `theme-color` matching the page; `scroll-margin-top` on anchored
  sections under the sticky nav.
- Hit areas at least 44 px on touch for the FAQ rows and the demo button.
*Evidence: high for accessibility items (WCAG); medium for the polish
items (practitioner consensus).*

**7. Avoid the craft sites' SEO mistakes.** Family's 13 H1s, missing
canonical and empty `lang` are what happens when a page is built as art.
Klarable: one H1, real H2s in order, canonical, `Organization` and
`SoftwareApplication` JSON-LD with the real founders, the art in
`aria-hidden` groups with one good `aria-label` per illustration (Rauno's
Next.js write-up does exactly this). Today klarable.com has no canonical
and no JSON-LD. *Evidence: high (Google Search Central basics; covered in
depth by the SEO track).*

### Tier 2: do these; they make the page memorable

**8. Delight where use is rare, and only there.** (Benji Taylor's rule;
Emil's frequency rule; Rauno's 90/10.)
Map it onto the page:
- Frequent, so near-instant and plain: nav links, FAQ open and close
  (under 200 ms, no bounce), buttons (press scale only), tab switches in
  the dashboard mock.
- Rare, so it can be a moment: the "report sent" celebration in the phone
  demo (the brand already wants a big one: taste.md supervote 1), the
  crew noticing when the visitor presses Remind, the full wall at the end.
- One-time: the first paint of the hero. Even that should be short
  (Interfaces' 800 ms with 80 to 100 ms stagger is a good ceiling) and
  must not replay when the visitor scrolls back.
*Evidence: medium; three independent practitioners agree; NN/g's
microinteraction guidance supports "purpose over fluff".*

**9. Fly, don't teleport: spatial consistency in the demo.** (Family.)
In the "see how fast your engineer sends it" phone demo, the report the
engineer sends should *travel* to the owner's screen (lowered into place
and settling level, per the motion tokens), and the row on the dashboard
should flip from "Not sent" to "17:42 sent" right where it landed. One
continuous object, not two screens. This shows the product's core promise
(site to owner, same evening) as a single motion. *Evidence: medium
(Family, Rauno's "spatial consistency"; NN/g's "spatial navigation"
purpose).*

**10. Exits softer than entrances; settle, don't bounce.**
The brand motion already says things are lowered into place and settle
level, and only the crew bounces. The cheat sheet adds the missing half:
leaving elements move about 70% as far, fade, and may take a 2 to 4 px
blur. Ease-out for entering. No spring overshoot on UI, ever; overshoot
is reserved for the crew. *Evidence: medium.*

**11. A deck of daily reports.** (Interface Craft's fanned cards.)
Klarable's product is literally one report a day. Show the archive as a
small fan of PDF cards, one per working day of the current week (dates
real, per item 1), Friday missing in Egypt. Hover or tap lifts one (lift
token), others shift 4 px. It is a calm, ownable image of "every day, on
the record" that works without any invented numbers. *Evidence: low to
medium; it is an idea, not a tested pattern. Worth a prototype.*

**12. Sticky heading, scrolling details, as in Family's "Details that
matter".** For the "what's in the report" section: the heading and one
sentence stay pinned on the left while five small cards scroll past on the
right (manpower, equipment, work done, photos, delays). Native scroll and
`position: sticky`, no scroll-jacking. On phones it becomes a plain stack.
*Evidence: medium-high; it keeps normal scroll, which NN/g's research
favours.*

**13. A knob the owner can turn.** (DialKit, Interfaces' width slider.)
One honest control on the page that changes the mock: "How many sites do
you run?" a stepper from 1 to 20, and the dashboard redraws with that
many invented private sites, each with a plausible send time. It makes
"every site on one screen" tangible and is the kind of fidget Rauno argues
for. Values in Plex Mono, the filled track in Sky, a 44 px hit area, and
it works with arrow keys. *Evidence: low-medium; interactive demos help
comprehension (NN/g on feedback), but this specific control is untested.*

### Tier 3: process, not page

**14. Tune motion with a DialKit-style panel before shipping.** Install
DialKit (MIT) in development only, wire the settle spring, the stagger and
the celebration to it, and let Omar choose values by feel on a phone.
Export the JSON into the motion tokens. It is hidden in production by
default. This turns "make it feel better" verdicts into numbers.

**15. Run the cheat sheet as a review gate.** Jakub Krehel ships the same
list as an agent skill (`npx skills add jakubkrehel/make-interfaces-feel-better`).
Use the list (or Vercel's guidelines) as the checklist for every landing
PR, next to the brand rules.

## What not to take

- **Horizontal scroll strips and scroll-jacking** (rauno.me). Fine for a
  designer's portfolio; NN/g found it disorients most users, worst on
  mobile and with text. Klarable's buyers are on phones.
- **Designer-only proof** ("open the inspector", testimonials from heads
  of design, "read by 1,615 designers"). Klarable has no customers and must
  invent none. Its proof is the product shown honestly, the founders by
  name, and how the pilot works.
- **Novelty as the main event.** Rauno's own rule: 10% novel. A
  55-year-old owner should find a normal page with a few lovely moments,
  not an art piece he has to learn.
- **3D, dark mode, gradient waves** (Not Boring, Raycast, Stripe). Banned
  by the brand rules or off-tone.
- **Ambient motion that never stops.** Linear's blinking dot grids and
  Family's 120 s marquee are fine on their pages; Klarable's motion
  should start from a visitor action or a scroll position and then rest.
  WCAG 2.2.2 requires a pause control for anything that moves for more
  than 5 seconds alongside content.
- **Comic touches near money, safety or anything an owner forwards.**
  NN/g calls a comical element in a professional brand "ill-advised"; the
  crew rules already put the PDF, prices and safety in the no-character
  zone. On the page, that means no faces on the sample PDF, the pricing
  answer or the security answer.
- **Family's structural sloppiness**: many H1s, no canonical, no reduced
  motion.

## Klarable today, against this list

From the 4 Dec capture of klarable.com (white ground, IBM Plex Sans and
Mono, crew-led hero with four blocks, owner dashboard, phone demo, PDF,
"How it starts", FAQ, founders, closing CTA):

Already right:
- One H1 that says what it is: "Every site's daily report, on your phone
  by evening."
- Product appears in the second screen, as on Family.
- Sample data is already concrete ("Today, Wed 2 Dec", "Tower B, 17:42
  sent", "Clinic fit-out: Not sent").
- Reduced-motion rules (18), `tabular-nums` (10), `balance` and `pretty`
  (4 each), pale Sky selection colour, `theme-color` matches the white
  page.

Gaps, in order:
1. **The date is fixed** ("Wed 2 Dec") rather than today. Make it live
   (item 1). Today, on 4 Dec, the page already looks two days stale.
2. **No ownable device yet.** The wall appears only as art under blocks.
   Make the one-Sky-block wall the page's progress line and footer (item 2).
3. **The PDF is shown, not explained.** Add drawing-style callouts (item 3).
4. **Focus styles are thin** (2 `:focus-visible` rules). Add a real ring
   everywhere (item 6).
5. **No canonical, no JSON-LD** (item 7).
6. **Hero art composition is very close to Family's** (centred headline,
   characters and props flanking both sides, sparkles and stars). Family
   is a good precedent, but a buyer who has seen Family, or any of the
   many sites that copied it, will read "crypto app". The masonry wall is
   what makes it Klarable: ground the blocks on a course of the wall in
   the hero rather than floating them among sparkles.
7. **Housekeeping:** brand/system/mascot-role.md still says "Website hero:
   No, or tiny in a product card", which taste.md (2 Dec) overrides.
   Update mascot-role.md so the next agent does not undo Omar's call.

## A short spec for the "craft layer"

For whoever builds the next version. All values are starting points to
tune with item 14.

| Element | Spec |
| --- | --- |
| Live date | Server-rendered in Africa/Cairo by default, client refresh to visitor zone; work week by country; Plex Mono, `tabular-nums` |
| Progress course | 6 to 8 blocks, 1.90:1, 0.10 h joints, under the sticky nav; current section's block Sky; `transform`/`opacity` only; hidden under 600 px width or reduced to a 2 px Sky bar |
| Callouts on the PDF | 1 px ink leader, 4 px dot, Plex Mono 12 px tag on white with a 1 px 8% ink ring; draw-in 240 ms ease-out, 80 ms stagger, once |
| Buttons | Ink, light label, 44 px min height, press `scale(0.97)` 160 ms ease-out, focus ring 2 px deep blue at 3 px offset |
| Entrances | 8 px rise plus opacity, 400 to 600 ms ease-out, 80 to 100 ms stagger, once per element, never on scroll-back |
| Exits | 70% of entrance travel, opacity, optional 2 to 4 px blur, 200 ms |
| UI motion | Under 300 ms, no overshoot. Only the crew bounces |
| Celebration ("report sent") | The one big moment: crew in its zone, 1 to 1.5 s, settles level, sound off |
| Reduced motion | All of the above become opacity fades of 150 ms or instant; the live date and content stay |
| Type | `balance` on headings, `pretty` on body, curly quotes, en dashes in ranges, `&nbsp;` in "30 minutes" |

## Sources

Sites captured (4 Dec 2026): https://family.co, https://devouringdetails.com,
https://interfaces.dev, https://emilkowal.ski, https://rauno.me,
https://paco.me, https://joshpuckett.me/dialkit, https://interfacecraft.dev,
https://jakub.kr, https://linear.app, https://stripe.com,
https://www.raycast.com, https://www.notboring.software, https://klarable.com

Writing:
- https://interfaces.dev/issues-md/cheat-sheet
- https://interfaces.dev/issues-md/details-that-make-interfaces-feel-better
- https://rauno.me/craft/interaction-design
- https://rauno.me/craft/novelty
- https://rauno.me/craft/contrasting-aesthetics
- https://rauno.me/craft/nextjs
- https://rauno.me/craft
- https://emilkowal.ski/ui/you-dont-need-animations
- https://emilkowal.ski/ui/7-practical-animation-tips
- https://emilkowal.ski/ui/developing-taste
- https://benji.org/family-values
- https://paco.me/writing/redesign-2021
- https://paco.me/craft
- https://github.com/joshpuckett/dialkit
- https://vercel.com/design/guidelines

Research:
- https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/
- Lindgaard et al. 2006, doi:10.1080/01449290500330448 (not fetched: 403)
- https://www.nngroup.com/articles/aesthetic-usability-effect/
- https://www.nngroup.com/articles/scrolljacking-101/
- https://www.nngroup.com/articles/animation-purpose-ux/
- https://www.nngroup.com/articles/microinteractions/
- https://credibility.stanford.edu/guidelines/index.html
- https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
