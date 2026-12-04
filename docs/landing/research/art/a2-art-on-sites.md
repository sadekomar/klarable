# A2. How premium sites use existing art and craft

Track: oil paintings (Dia), Granola's art and "footer video", stamps and
seals, engravings, risograph, archival photography, paper textures. Rules
for taste, how many sections carry art, how art and product share a page.
Video loops and shaders, with what they cost.

Written 4 Dec 2026 for the Klarable landing page. Reads with
`benchmarks/b1-granola.md`, `benchmarks/b2-dia-arc.md`,
`benchmarks/b7-awards-2025-26.md` and `brand/FINAL.md`, `brand/taste.md`,
`brand/system/mascot-role.md`.

Evidence scale used throughout:
- **Strong**: measured or seen directly by me, or a peer-reviewed study, or
  a standards body (W3C, browser vendor docs).
- **Moderate**: a clear inference from several direct observations, or a
  respected practitioner source (NN/g article without numbers).
- **Weak**: my judgement or memory, plausible, not tested here.

---

## 0. How this was researched, and the limits

- **Web search was not available.** The shared search budget for this run
  was used up before this track started, so every source here is a page I
  fetched by its known address, raw HTML I pulled with curl, file sizes I
  measured from the sites' own servers, or a lab test I ran myself. No
  listicles. Where I rely on memory I say so and mark it Weak.
- **Primary data collected for this report:**
  1. Raw homepage HTML of 15 sites (granola.ai, diabrowser.com, stripe.com,
     clay.com, family.co, mercury.com, every.to, tines.com,
     daylightcomputer.com, poolside.ai, cosmos.so, teenage.engineering,
     arc.net, notion.com, cursor.com), counted for `<video>`, `<canvas>`,
     WebGL, image and video files, and reduced-motion handling.
  2. Byte sizes of the actual video files Clay, Mercury and Family serve.
  3. The Granola art files (already saved by an earlier track), looked at
     one by one.
  4. A lab benchmark in headless Chrome 1440x900: grain overlays, blend
     modes, background video and a WebGL shader, measured for frame rate
     and main-thread time, at normal CPU and at 4x CPU slowdown.
  5. Encoding tests: one public-domain painting at 1600 px in JPEG, WebP and
     AVIF; a 6 second 1080p loop with and without film grain.
- **Not done:** real phones, real GPUs, field data (CrUX). The lab test runs
  WebGL in software (SwiftShader), which is the worst case: a cheap Android
  or a laptop with its GPU blocklisted. Read the shader numbers as "what
  happens on the weakest device", not "what happens on Omar's MacBook".

---

## 1. The short version

1. **Older buyers punish plain pages.** In the largest study of website
   first impressions (Reinecke and Gajos, CHI 2014: 2.4 million ratings from
   almost 40,000 people), participants over 50 found plain, colourless sites
   less appealing than any other age group did (Cohen's d = 1.8 between low
   colourfulness and peak appeal, against 0.4 to 1.1 for other ages), and
   people over 41 liked slightly more complex pages than younger ones.
   Klarable's buyer is a 45 to 65 year old owner. A bare white page with
   one character is the wrong bet for him. Art earns its place. (Strong.)
2. **But decoration that says nothing gets ignored.** NN/g's eyetracking:
   "users ignore purely decorative images that don't add real content to the
   page", while photos of real people and real products get studied.
   So the art must carry meaning (the day, the site, the record), not mood
   alone. (Strong for the finding; the article gives no sample size.)
3. **The pattern every good art-led site shares: art carries feeling,
   product carries the explanation, and the two touch.** Granola puts live
   UI on top of its posters. Dia puts a museum painting inside its own
   product (the brief's header). Nobody puts art in a section by itself
   with nothing to read. (Strong, seen on both sites.)
4. **Art at the open and the close, quiet in the middle.** Granola's art is
   heavy in the hero and the final call, and steps back while the features
   and facts come in. Dia has art in three places only. For a 9 to 11
   section Klarable page, that means art leads in 3 sections, sits quietly
   behind product in 2 or 3, and is absent from the rest. (Strong for the
   pattern; Moderate for the count.)
5. **One art medium, one texture, a small fixed cast.** Granola reuses the
   same three posters; Clay commits to one medium; Dia uses only paintings
   and hand paint. A gallery of mixed styles reads as a mood board, not a
   brand. (Strong.)
6. **Klarable's best art is its own world, not borrowed museum art.** The
   strongest fit is the paperwork of a construction site: the stamped and
   signed daily report, the engineer's seal, the carbon-copy site diary,
   the technical engraving of masonry. These say "record" and "trust",
   which is what Klarable sells. Oil paintings are a trend from US AI
   startups and fail canon test 3 ("swap the name for any AI startup: does
   it still fit?"). Use at most one painting, and only if it shows building
   work. (Moderate; my judgement checked against the canon.)
7. **The "footer video" is not on Granola's current homepage.** Two separate
   checks (b1 and this track) found no video in its footer. **Clay has one**:
   a 60-frame loop, 4.8 MB, loaded only on desktop and only when needed
   (`preload="none"`, `data-desktop`). That is probably the effect Omar
   remembers, or an older Granola build. (Strong for both facts.)
8. **Video loops are cheap on the CPU and expensive on the network.** In the
   lab, a full-screen 1080p background loop barely moved main-thread time.
   The cost is bytes: Clay's hero loop is 12.9 MB, Mercury's 4.8 MB. And
   **grain baked into video destroys compression**: my 6 second 1080p loop
   was 0.30 MB clean and 74.7 MB with light grain. Put grain on top in CSS,
   never inside the video. (Strong, measured.)
9. **A full-screen animated shader is the single most expensive thing a
   marketing page can add.** On software WebGL it dropped the page from 60
   to 26 frames per second at normal CPU and to 7 at retina resolution. The
   same shader drawn once (static) cost nothing; drawn at half resolution
   and 30 fps it held 60 fps scroll at about a tenth of the cost. Stripe
   pauses its gradient when it scrolls out of view. (Strong, measured, with
   the software-GL caveat.)
10. **Every looping thing needs an off switch.** WCAG 2.2.2: anything that
    moves on its own for more than five seconds next to other content needs
    a way to pause, stop or hide it. Mercury and Cursor hide their videos
    under `prefers-reduced-motion`; none of the 15 homepages I pulled had a
    visible pause control on decorative loops. Klarable should do both.
    (Strong.)

---

## 2. Why art at all: what the research says

| Claim | Source | Strength | What it means for Klarable |
| --- | --- | --- | --- |
| Visual complexity and how "typical" a site looks shape appeal within 17 to 50 ms. Low complexity plus high prototypicality wins. | Tuch et al., Google Research, "The role of visual complexity and prototypicality regarding first impression of websites" (studies at 17, 33, 50, 500, 1000 ms; 119 screenshots). https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/ | Strong | Art must not make the page busy, and the layout must still look like a software site (nav, headline, button, product). Art goes inside a familiar frame. |
| Appeal peaks at moderate complexity (4.2 of 10) and fairly high colourfulness (6.1 of 9). Too complex hurts far more than too plain (d = 2.0 against d = 0.6). | Reinecke and Gajos, CHI 2014, 2.4 M ratings, ~40 k people, 430 sites, 500 ms exposure. https://www.eecs.harvard.edu/~kgajos/papers/2014/reinecke14visual.pdf | Strong | Add colour and art, but never clutter. One art piece per view. |
| People over 50 find plain colourless sites least appealing of any age (d = 1.8); over 41s prefer slightly more complex pages (peak 4.5 to 4.7). | Same paper. | Strong | Our owner-buyer is in exactly this group. A pure white, near-empty page undersells to him. |
| Decorative images are ignored; real people and real products are studied. | NN/g, "Photos as Web Content", eyetracking. https://www.nngroup.com/articles/photos-as-web-content/ | Strong finding, thin method notes | Art that only sets a mood will be skipped. Art should show something true: a site, a report, a stamp, a day. |
| Attractive interfaces are perceived as easier to use, and minor problems are forgiven. | NN/g on Kurosu and Kashimura (1995, Hitachi, 252 people, 26 ATM layouts). https://www.nngroup.com/articles/aesthetic-usability-effect/ | Moderate (one old study, one domain) | Craft buys goodwill for a new, unknown brand with no customers to point to. It does not fix a confusing page. |

Bottom line: art is not decoration for Klarable, it is a credibility tool for
an older buyer, on the condition that it stays simple, is anchored in
something real, and never competes with the headline.

---

## 3. What the leading sites actually do (seen, not remembered)

### 3.1 Granola: found art as a desk for the product

Detail is in `benchmarks/b1-granola.md`. What matters for this track:

- **The cast is small and reused.** Three posters (`grey.jpg`,
  `green-poster.jpg`, `explosion.jpg`), a duotone rock photo
  (`rock-art.webp`), a halftone pricing background (`pricing-bg.jpg`), a few
  film-look nature photos, a torn edge (`star-slice.jpg`). (Strong.)
- **The files are small.** I measured the saved originals: 55 KB
  (green poster), 55 KB (grey poster), 183 KB (rock), 212 KB (pricing
  halftone), 234 KB (explosion), 18 KB (torn edge). Art does not need to be
  heavy to feel rich, because print texture hides compression. (Strong.)
- **The rock art is the most useful single precedent for Klarable.** It is
  a real photo of stone, turned into one flat coral tone on black, cut out
  along the rock line. It reads as art, not stock, because of the duotone
  and the cut. Klarable could do the same with real concrete block, brick
  and render: one Sky or ink tone, cut along a course line. (Strong for what
  it is; Moderate for the fit.)
- **Halftone and grain are the single texture language.** The pricing
  background is a coarse CMYK-style dot screen; the posters carry paper
  grain and pencil lines. (Strong, seen.)
- **Art never stands alone.** Every art moment has real product UI on top
  of it, and the hero art drifts away on scroll so the product is alone when
  the facts arrive. Ragged Edge, the agency: "Our cut and paste illustration
  style (we call them 'findings') is carefully crafted and layered" and
  "Handcrafted, witty and warm." https://raggededge.com/partnerships/granola
  (Strong.)
- **No footer video.** My fetch of granola.ai on 4 Dec found no `<video>`
  anywhere and no `.mp4`; the only `.webm` reference is the favicon. The
  footer is links, social icons and "Made with ♥ in Shoreditch". (Strong.)

### 3.2 Dia: real paintings inside the product, hand paint on the brand

Detail is in `benchmarks/b2-dia-arc.md`. What matters here:

- **Museum paintings appear as product content, not page decoration.**
  The Morning Brief inside the app opens with a public-domain landscape
  (William Merritt Chase, National Gallery of Art, Washington, CC0), with a
  full museum caption in mono. The homepage shows it only inside a product
  screenshot. (Strong, from b2.)
- **The homepage itself carries one texture** (`leaf-shadows-tinted.webp`,
  dappled light in the brand yellow) and otherwise product UI on near-white.
  My fetch on 4 Dec confirms: the hero texture, three product screenshots,
  privacy toggles drawn in live text, four product videos. (Strong.)
- **Video done properly.** Dia's four loops all use Mux, `preload="metadata"`,
  a `poster` thumbnail at 1200 px, `muted playsInline loop autoPlay`. The
  poster means the first paint is a cheap still image. (Strong, from HTML.)

### 3.3 Clay: one medium, and the real footer video

- Ten `<video>` elements on the homepage. The hero loop
  (`Hero 06-02 Lossy 0001-0240.mp4`, 240 frames) is **12.9 MB**. Section
  loops are 1.6 MB (`Data`, 1000 px WebM) and 2.3 MB (`Reps`, 1500 px WebM).
  (Strong, measured from assets.clayrun.dev.)
- **The footer video**: `<div class="footer_video">` holding
  `Footer 05-29 Lossy 0001-0060.mp4`, **4.8 MB**, 60 frames, with
  `preload="none"`, `data-desktop` (desktop only) and a poster element. It
  loads only when you get there and never on phones. (Strong.)
- What to take: if Klarable wants a living footer, this is the pattern:
  short loop, desktop only, lazy, poster first, and the wordmark or the
  wall as the subject.

### 3.4 Mercury, Cursor, Arc, Family, Daylight: smaller lessons

- **Mercury**: a scroll-scrubbed hero video in three sizes
  (`hero-scrub-lg.mp4` 4.8 MB, `-sm` 2.4 MB) with start and end still frames,
  edge-faded with a CSS mask, and `motion-reduce:hidden` so it disappears
  for people who ask for less motion. No paintings or textures; its art is
  flat abstract illustration next to each feature. (Strong.)
- **Cursor**: its one video (a lockup banner) carries `aria-hidden`, a
  poster, and `motion-reduce:hidden` with a CSS fade-in. Decorative video
  done accessibly in one line. (Strong.)
- **Arc**: texture by a single 33 KB `noise-light.png` tile laid over flat
  colour fields. The cheapest possible grain. (Strong, measured.)
- **Family**: three short preview loops around 1.5 MB each. (Strong.)
- **Daylight**: warm outdoor product photography, a hero video with a still
  placeholder in separate desktop and mobile crops, a hand-drawn sun
  illustration beside its public benefit statement. No paintings or paper
  textures despite the "paper" product. (Strong.)

### 3.5 What I could not verify this time (memory, Weak)

These are well known in design circles and worth a manual look, but I could
not re-check them without search: Stripe Press (stripe.press) for book-cover
craft and colophons; Every (every.to) for painted essay art; Teenage
Engineering for archival-style product photos; Notion's ink illustrations by
Roman Muradov; Mailchimp's hand-drawn illustration system. Treat any detail
about them as unconfirmed.

### 3.6 Counts from the 15 homepages

| Site | `<video>` | `<canvas>` | Notes |
| --- | --- | --- | --- |
| clay.com | 10 | 0 | hero 12.9 MB, footer 4.8 MB lazy desktop-only |
| cosmos.so | 5 | 0 | |
| diabrowser.com | 4 | 0 | Mux, poster, preload metadata |
| mercury.com | 1 | 0 | scroll-scrubbed, motion-reduce hidden |
| cursor.com | 1 | 0 | aria-hidden, motion-reduce hidden |
| poolside.ai | 1 | 2 | video preload none, canvas fades in |
| stripe.com | 0 | 1 | canvas for a carousel, aria-hidden |
| granola.ai | 0 | 0 | art is still images; webcam clips drawn by script (b1) |
| family.co, daylight, every, tines, teenage.engineering, arc, notion | 0 | 0 | stills only |

Only cosmos.so had a `prefers-reduced-motion` rule inline in the HTML (others
may have it in external CSS; Mercury and Cursor use Tailwind's
`motion-reduce:` classes, which compile to the same media query). (Strong for
the counts; the CSS outside the HTML was not checked.)

Reading: **most premium homepages run on still images**. Video is used by
sites selling something that moves (Clay's workflows, Dia's browser). Canvas
and shaders are rare on homepages in this set.

---

## 4. The art mediums, one by one, judged for Klarable

Each medium: what it signals, who does it well, fit for Klarable against
the canon (`brand/canon.md`) and Omar's taste (`brand/taste.md`), rights,
cost. The fit grade is my judgement (Weak to Moderate) unless stated.

### 4.1 Oil paintings (the Dia move)

- **Signals:** calm, culture, timelessness, "we have taste". In 2024 to 2026
  it became a recognisable US AI-startup look.
- **Who:** Dia (inside the product, with museum captions).
- **Fit for Klarable: low as a theme, possible as one moment.**
  - Fails canon 3 if used as a mood ("swap the name for any AI startup").
  - A European landscape says nothing to an Egyptian contractor.
  - **Orientalist paintings of Egypt are a hard no**: a colonial view of
    the buyer's own country, and many show religious or state sites, which
    the brand already bans (FINAL.md, photography rules; canon 10).
  - **The one painting that could work** shows building work itself, shown
    as dignified craft. Example to check: Gustave Caillebotte, *Les
    raboteurs de parquet* (*The Floor Scrapers*), 1875, Musée d'Orsay,
    public domain (painter died 1894). It is men doing careful finishing
    work: canon 6 "good work, not defects" in paint. Risk: bare-chested
    workers, no protective gear; acceptable only away from any safety claim.
- **Rights:** pre-1900 paintings are public domain. Faithful photos of them
  are free in the US (Bridgeman v. Corel), the UK (THJ v Sheridan, 2023),
  Germany, the Netherlands and others; unsettled in France; restricted for
  recent photos in Spain and the Nordics (Wikimedia Commons, "Reuse of
  PD-Art photographs":
  https://commons.wikimedia.org/wiki/Commons:Reuse_of_PD-Art_photographs).
  EU Article 14 (DSM Directive) says reproductions of public-domain visual
  art "cannot be subject to copyright or related rights, unless the
  reproduction is an original creative work"
  (https://en.wikipedia.org/wiki/Directive_on_Copyright_in_the_Digital_Single_Market).
  Safest source: a museum that releases the file as CC0 (Rijksmuseum states
  "Public Domain or Creative Commons Zero (CC0)" and asks for credit as a
  courtesy: https://data.rijksmuseum.nl/policy). (Strong.)
- **Cost:** one 1600 px painting: JPEG q80 273 KB, WebP q75 146 KB,
  **AVIF 119 KB** (measured on the Caillebotte). Fine for one hero-adjacent
  piece within the 250 KB hero budget in `handoff/photography/README.md`.

### 4.2 Found-art collage, halftone and duotone (the Granola move)

- **Signals:** handmade, warm, a bit rebellious, "made by people".
- **Fit: high, if the found material is construction material.** A duotone
  of real block, rebar, render or a setting-out tape, cut along a course
  line, in Sky or ink on white. This is Granola's rock art made Klarable's.
  Halftone suits the "printed report" idea.
- **Watch:** canon 6. A torn edge or a scratched texture can read as damage
  to a site engineer. Cut clean, along mortar lines, not torn.
- **Rights:** use our interim photo set (`brand/handoff/photography`,
  credits already prepared; BY-SA files mean the graded derivative is also
  BY-SA). Or the Cairo shoot.
- **Cost:** 50 to 250 KB per piece (Granola's range, measured).

### 4.3 Stamps and seals

- **Signals:** official, approved, on the record, signed off. Exactly the
  promise of a daily report.
- **The domain truth:** a site report is real only when someone signs or
  stamps it. Consultants and owners stamp approvals; Egyptian and Gulf
  companies put a company stamp on official paper. (Weak to Moderate: my
  knowledge of the market; confirm with Mohammed Shoukry and
  `research/buyers/u3-records-claims.md`.)
- **Fit: highest of all mediums.** The evening PDF can arrive with a
  Klarable-drawn seal: date in Plex Mono, project code, "Report 214",
  signature line. On the page, the seal "presses" onto the report (motion
  token `press` already exists in R13-motion). One stamp, one moment.
- **Watch:** Omar killed "stamp" as a *character* direction in run-through 1.
  A stamp as a graphic device on the report is a different thing, but show
  it to him as a single moment before building a system on it.
- **Never** imitate a government, ministry, syndicate or bank seal, or use
  eagles, crests or Arabic official formulae. It must read as Klarable's
  own mark, not a forgery (canon 10; also an impersonation risk).
- **Cost:** an SVG, a few KB. Ink texture via a mask, not a bitmap.

### 4.4 Engravings and technical plates

- **Signals:** precision, engineering, a craft with history. Fits the
  "engineered precision" wordmark direction in taste.md.
- **Source to look at:** the plates of Diderot and d'Alembert's
  *Encyclopédie* (1762 to 1772), which include masonry, carpentry and
  building trades. The University of Chicago ARTFL site hosts high-resolution
  plate scans (https://encyclopedie.uchicago.edu/) but states no reuse
  terms; use copies with a clear public-domain mark (museum CC0, or
  Wikimedia with a PD-Art tag) instead. (Strong for the source existing;
  I did not confirm which masonry plates are present.)
- **Fit: high, as line art in ink on white.** An engraved trowel, plumb
  line, level or brick course can sit beside a modern phone screen: "the
  craft is old, the record is new". It also matches the icon set's ink
  weight.
- **Watch:** too much heritage reads as "old-fashioned", the very thing
  our buyer is trying to leave. One plate per page, not a theme.
- **Cost:** convert to SVG paths (10 to 60 KB) or a 1-bit PNG.

### 4.5 Risograph

- **Signals:** indie print, zines, design-literate, playful.
- **What it looks like:** spot colours, overprinted translucent inks,
  "misregistration, uneven textures, and ink layering are embraced by
  artists", slightly fuzzy edges (https://en.wikipedia.org/wiki/Risograph).
- **Fit: low to medium.** Warm Sky with sun and coral would print nicely as
  riso spot colours. But misregistration is literally misalignment, and
  canon 6 says no bad workmanship: a contractor sees a wall out of plumb.
  If used, keep registration tight and use riso only for grain and
  overprint colour, not for offset edges.
- **Cost:** a texture PNG or a CSS grain layer (see section 7).

### 4.6 Archival photography

- **Signals:** history, scale, "this industry built the world".
- **Classic example:** Lewis Hine's 1930 to 1931 photographs of the Empire
  State Building going up; he was swung out in a basket about 1,000 ft above
  Fifth Avenue to get them (https://en.wikipedia.org/wiki/Lewis_Hine).
- **Fit: low.** The famous archives show men at height without protection,
  which breaks the brand rule "no people without helmets on safety claims"
  and would offend an HSE manager. They are American. Egyptian archives of
  big construction tend to be state projects (the High Dam), which the brand
  bans. Our interim set of real current site photos already does the job
  better. (Moderate.)
- **Library of Congress** rights pages blocked automated fetches, so I could
  not quote their rights statement. (Not verified.)

### 4.7 Paper textures and paper objects

- **Signals:** the real world, tactility, "we know your desk".
- **The domain truth:** today the daily report is paper, a WhatsApp photo of
  paper, or an Excel sheet. Paper is Klarable's "before".
- **Fit: high, as objects, not as page ground.** Omar ruled "white
  background" and "no cream" for the site (taste.md, 2 Dec). So paper does
  not go under the whole page. It appears as things: a crumpled carbon-copy
  site diary, a coffee-ringed paper form, a ruled notebook page, set against
  the clean phone screen and the clean PDF. The before and after tell the
  story in one picture. Blueprint and graph-paper grids can sit very faintly
  under product cards.
- **Cost:** a photo of a real paper form, 80 to 200 KB AVIF. Invented content
  only (no real company or project names; FINAL.md data rules).

### 4.8 Hand paint and hand drawing (the second half of Dia, and Granola's script)

- Dia: "Anywhere you see fresh paint, it was done by hand, by An." Granola:
  a script font from the co-founder's handwriting (b1, b2).
- **Fit: medium.** A hand-written site note ("pour slab B3 tomorrow, 7 am")
  in an engineer's hand, on the paper object above, is honest and warm. Do
  not make a font of it; draw the few notes once.

### 4.9 Summary table

| Medium | Fit | Use where | Main risk |
| --- | --- | --- | --- |
| Stamp / seal (our own) | High | The report "sent" moment; the PDF; the final call | Must not imitate an official seal; check Omar's stamp kill |
| Paper objects (before) | High | Problem section: paper vs phone | Not as page background (white rule) |
| Duotone construction material | High | Hero edge, section dividers | Torn edges read as damage |
| Engraved plate (line art) | Medium-high | One "craft" moment, e.g. about/approach | Too much heritage reads old |
| Hand-written site notes | Medium | On the paper object | Don't make it a font or a theme |
| One building-work painting | Low-medium | At most one quiet moment | AI-startup cliché; no Orientalism |
| Riso texture | Low-medium | Grain only | Misregistration reads as bad work |
| Archival photos | Low | Avoid | Safety, foreign, state projects |

---

## 5. Rules for using art tastefully

Each rule names its source.

1. **Art has a job you can name in one sentence.** Dia: art says "a better
   day". Klarable: art says "the day is on the record". If a piece does not
   say that, cut it. (b2; NN/g on decorative images.)
2. **Art touches product.** Every art-heavy view has real UI or the real PDF
   in it. No art-only section. (Granola, Dia, seen.)
3. **One medium, one texture, one cast.** Choose 5 to 7 pieces and reuse
   them; open and close on the same piece. (Granola reuses its three
   posters; Clay one medium; b7 pattern 5.3.)
4. **Art leads at the open and the close; the middle is product and facts.**
   (Granola, b1.)
5. **One art piece per screen.** Moderate complexity wins; too complex hurts
   three times more than too plain. (Reinecke and Gajos.)
6. **Keep the frame familiar.** Nav, headline, button, product in the usual
   places; art lives inside that frame. Prototypicality drives first
   impressions within 50 ms. (Tuch et al.)
7. **Credit is design.** A short mono caption next to any borrowed art:
   title, maker, year, collection, licence. Dia does this; it also satisfies
   CC BY and BY-SA. (b2; handoff/photography/CREDITS.md.)
8. **The art must pass the canon.** Test 3 (ours, not any AI startup), test
   6 (good work, no defects), test 7 (not watching), test 10 (culturally
   safe). Most borrowed art fails 3; Orientalism fails 10; torn or misaligned
   textures fail 6.
9. **The character and the art do not compete.** The crew is one small block
   at real moments (mascot-role.md; taste.md 2 Dec allows it to lead the
   website hero). If the block leads the hero, the art sits behind or beside
   it as ground (a duotone wall course, a paper edge), never as a second
   hero.
10. **No AI-generated art.** Brand rule (mascot-role.md §6, photography
    README "never AI-generated") and a credibility rule: a crafted page
    loses its claim the moment one image looks generated (canon 9).
11. **Art never carries words a crawler or a translator needs.** Headlines,
    claims and product labels stay live HTML text; images get honest alt
    text, decorative ones get empty alt. Dia's product demos are images, so
    their words are invisible to search (b2). For SEO and AI answers, the
    words must be in the HTML.

---

## 6. How many sections, and where

A proposed map for a 10-section Klarable page. "Lead" means art is a
main element of the view. "Ground" means art sits behind or beside product.
"None" means plain white, product and type only.

| # | Section | Art role | What |
| --- | --- | --- | --- |
| 1 | Hero: what Klarable Field is | **Lead** | The block (per taste.md 2 Dec) on the top course of a duotone wall of real block; the phone with today's report; the Sky unit = today |
| 2 | The problem: paper, WhatsApp, Excel | **Lead** | Paper objects (carbon diary, photo of a paper form, a chat full of photos) beside the clean report |
| 3 | How it works: 3 steps on the phone | Ground | Faint ruled-paper or setting-out grid under live product UI |
| 4 | What the owner gets at 6 pm: the PDF | Ground | The PDF, with the Klarable seal pressed on it (the stamp moment) |
| 5 | The dashboard | None | Product only (crew never on the owner dashboard) |
| 6 | Built for Egypt and the Gulf (offline, work weeks, Arabic names later) | Ground | One duotone site photo |
| 7 | Data safety and ownership | None | Shown in live UI, like Dia's privacy toggles |
| 8 | Who is behind it (founders) | Ground | One engraved plate or hand-drawn note: craft and makers, no customers needed |
| 9 | FAQ | None | Text, for people and for search |
| 10 | Book a demo + footer | **Lead** | Back to the hero wall, now complete; optional short footer loop (section 8) |

Result: 3 lead, 4 ground, 3 none. That matches the Granola and Dia rhythm and
keeps the facts sections (dashboard, safety, FAQ) clean. (Moderate.)

---

## 7. Textures: grain, paper, halftone, and what they cost

### 7.1 Lab results (headless Chrome, 1440x900, 5 s scripted scroll)

Main-thread busy time is what the page costs the CPU per second of
scrolling. Lower is better. "Frames over 33 ms" is the share of frames that
missed 30 fps.

| Test page | Normal CPU: fps / slow frames / busy ms per s | 4x slower CPU: fps / slow frames / busy ms per s |
| --- | --- | --- |
| 0. Plain page (baseline) | 60 / 0% / 22 | 60 / 0% / 99 |
| 1. Fixed full-screen SVG `feTurbulence` grain | 60 / 0% / 28 | 60 / 0% / 103 |
| 2. Fixed full-screen 128 px PNG grain tile (16.6 KB) | 60 / 0% / 23 | 60 / 0% / 112 |
| 3. PNG grain animated ("film jitter", 4 steps) | 60 / 0% / 35 | 59.8 / 0% / 144 |
| 4. PNG grain with `mix-blend-mode: multiply` | 59.8 / 0% / 27 | 57 / 1% / 102 |
| 5. 1080p video loop as hero (autoplay, muted) | 60 / 0% / 33 | 60 / 0% / 149 |
| 6. 1080p video fixed behind the page at 35% | 60 / 0% / 29 | 60 / 0% / 116 |
| 7. Full-screen WebGL noise shader, every frame, DPR 1 | **26.4 / 44% / 1020** | **16.9 / 100% / 1029** |
| 8. Same shader at DPR 2 (retina) | **6.6 / 100% / 1102** | **4.8 / 100% / 1122** |
| 9. Same shader at half resolution, 30 fps cap | 60 / 0% / 226 | 60 / 0% / 390 |
| 10. Same shader drawn once (static) | 60 / 0% / 26 | 60 / 0% / 101 |

Caveats: WebGL ran in software, so shader work landed on the CPU; on a real
GPU tests 7 and 8 would be far cheaper, but cheap Androids and blocklisted
GPUs behave like this. Raster and compositor threads were not measured, so
the CSS texture rows understate GPU and raster cost a little. One run per
page. (Strong as a relative ranking; Moderate as absolute numbers.)

### 7.2 What the numbers say

- **Static grain is free.** A fixed PNG tile or an SVG noise filter adds
  1 to 6 ms per second. Use a small PNG tile (Arc's is 33 KB, mine 16.6 KB)
  or an SVG filter of a few hundred bytes.
- **Animated grain costs about 50% more main-thread time** than static, and
  adds nothing a buyer notices. Keep grain still.
- **Blend modes are cheap in this test** but started dropping frames at 4x
  slowdown. Use them on small areas, not full-screen fixed layers.
- **Prefer grain baked into the still image** (as Granola does) over a
  live overlay when the art is a still: zero runtime cost.
- web.dev: keep motion to `transform` and `opacity`; "anything that involves
  a blur ... takes longer to paint"; use `will-change` "sparingly"
  (https://web.dev/articles/animations-guide). (Strong.)

---

## 8. Video loops: when, how, and what they cost

### 8.1 When a loop earns its place

- To show the product moving (filling a report on a phone, the PDF arriving
  at 6 pm). This is information, so it is worth bytes.
- A short brand moment at the close (Clay's footer). Optional.
- Not as wallpaper behind text. NN/g's finding on decorative images applies
  doubly to decorative motion.

### 8.2 Measured costs

| What | Size | Source |
| --- | --- | --- |
| Clay hero loop, 240 frames, MP4 | 12.9 MB | measured |
| Clay footer loop, 60 frames, MP4, desktop only, lazy | 4.8 MB | measured |
| Clay section loops, WebM | 1.6 to 2.3 MB | measured |
| Mercury hero scrub, large / small | 4.8 / 2.4 MB | measured |
| Family preview loop | 1.5 MB | measured |
| A 3.7 MB GIF as MP4 / WebM | 551 KB / 341 KB | web.dev, https://web.dev/articles/replace-gifs-with-videos |
| My 6 s 1080p flat gradient loop, H.264 CRF 28 | **0.30 MB** | measured |
| Same loop with light film grain (noise 3) | **74.7 MB** | measured |

The grain result is the key one: random grain is the one thing a video
codec cannot compress. Real film grain is less random than my synthetic
noise, so real footage suffers less, but the direction is certain. AV1 has
"film grain synthesis", which strips grain before encoding and lets the
decoder regenerate it from a few parameters
(https://en.wikipedia.org/wiki/AV1), but the simple answer for a landing
page is: clean video, grain as a CSS layer on top.

### 8.3 Rules (with sources)

1. `<video autoplay muted loop playsinline>` with a `poster`. "Muted
   autoplay is always allowed" in Chrome
   (https://developer.chrome.com/blog/autoplay). (Strong.)
2. **The poster is your LCP.** For video, LCP uses "the poster image load
   time or first frame presentation time ... whichever is earlier"; a video
   with no poster is not an LCP candidate (https://web.dev/articles/lcp;
   https://web.dev/articles/replace-gifs-with-videos). Good LCP is 2.5 s or
   less at the 75th percentile. So: a small AVIF poster, and never a hero
   loop without one. (Strong.)
3. **Lazy below the fold.** `preload="none"` plus start-on-visible (Clay
   footer). Chrome forces `preload="none"` under Data Saver and
   `metadata` on cellular (https://web.dev/articles/fast-playback-with-preload).
   (Strong.)
4. **Desktop-only for decorative loops.** Clay's `data-desktop` pattern.
   Phones get the poster. Our buyers in Egypt open the link on a phone, often
   on mobile data. (Strong for Clay's pattern; Moderate for our audience.)
5. **Pause, stop or hide.** WCAG 2.2.2: moving content that "starts
   automatically, lasts more than five seconds, and is presented in parallel
   with other content" needs "a mechanism for the user to pause, stop, or
   hide it" (https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html).
   A small pause button on every loop over 5 s. (Strong.)
6. **Respect reduced motion.** `prefers-reduced-motion: reduce` shows the
   poster only (Mercury and Cursor: `motion-reduce:hidden`). It is set by
   iOS, Android, macOS and Windows accessibility settings
   (https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion).
   (Strong.)
7. **Pause off-screen** with an IntersectionObserver, and on
   `visibilitychange`. (Moderate: good practice, my recommendation.)
8. **Budgets for Klarable:** hero poster 250 KB or less (the photography
   README already says so); any looping video 1.5 MB or less on desktop, none
   on mobile; total media on first load under 1 MB on mobile. (Weak: my
   numbers, set against the measured sites above.)
9. **Formats:** MP4 (H.264) is 68% of video on the web, WebM about 1%
   (HTTP Archive Web Almanac 2024, https://almanac.httparchive.org/en/2024/media).
   Serve WebM (VP9 or AV1) first and MP4 as fallback; browsers take the
   first source they can play (web.dev). A video host like Mux (Dia) handles
   this for you. (Strong.)
10. **Vestibular safety:** large motion across the screen, exaggerated
    parallax and scroll-jacking "are highly likely to be triggering";
    opacity and colour changes are low risk
    (https://alistapart.com/article/designing-safer-web-animation-for-motion-sensitivity/).
    Loops should move small things in place, not sweep the screen. (Moderate.)

---

## 9. Shaders: when, how, and what they cost

### 9.1 When a shader earns its place

- A living texture that a still image cannot give: a soft moving Sky field,
  a dither or halftone that reacts to the cursor, dust in afternoon light.
- Omar's rule: **no 3D** (taste.md). Flat 2D shaders (grain, dither,
  halftone, gradient) are allowed; anything that reads as a rendered object
  is not.
- Ready-made, flat options exist: Paper Shaders lists paper texture,
  halftone dots, halftone CMYK, image dithering, grain gradient, mesh
  gradient, static mesh gradient, static radial gradient and more, as
  "ultra fast zero-dependency shaders" (https://shaders.paper.design/;
  `npm i @paper-design/shaders-react`). The site and README give no size or
  benchmark numbers. (Strong for the list; no evidence on speed.)

### 9.2 Rules

1. **Static first.** A shader drawn once costs what an image costs (lab test
   10). Animate only if the motion says something.
2. **If animated: half resolution, 30 fps, DPR capped at 1.** Lab test 9 held
   60 fps scroll at about a fifth of the uncapped cost. MDN: "rendering into
   a smaller back buffer, and upscaling the result" is "a common (and easy)
   way to trade off quality for speed"
   (https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices).
   (Strong.)
3. **Never at native retina resolution full-screen.** Lab test 8: 7 fps.
4. **Pause when out of view.** Stripe's gradient uses an observer "to
   disable the effect when the gradient is not visible inside the viewport"
   (https://kevinhufnagl.com/how-to-stripe-website-gradient-effect/). Also
   pause on tab hidden. (Moderate source, Strong practice.)
5. **One WebGL context per page.** Each canvas is a separate context; GPUs
   run out of memory and fire `webglcontextlost`, which you must handle
   (MDN, same page). (Strong.)
6. **Reduced motion and fallback:** a still image underneath, shown when
   WebGL fails, under reduced motion, under `Save-Data`, and before the
   shader is ready (Poolside fades its canvas in from opacity 0). (Strong
   for Poolside's pattern, seen in HTML.)
7. **Never put a shader in the LCP path.** A canvas is not an LCP candidate;
   the visible hero must be text or an image that paints first. CSS
   gradients are not LCP candidates either (web.dev LCP). (Strong.)

### 9.3 Cost ladder, cheapest first

| Technique | Bytes | CPU/GPU | LCP risk | Use for |
| --- | --- | --- | --- | --- |
| Grain baked into a still image | 0 extra | none | none | All borrowed art |
| Static PNG or SVG grain overlay | 0.3 to 33 KB | ~0 | none | Large flat colour fields |
| CSS gradient | 0 | ~0 | none | Sky fields |
| Static shader (draw once) | library size | one frame | low | A unique texture that still images can't give |
| Short video loop, lazy, desktop | 1 to 5 MB | low (decode is off the main thread) | medium if hero and no poster | Product in motion, footer moment |
| Animated shader, half-res 30 fps | library size | medium | low | A living Sky field, if it means something |
| Animated full-screen shader at native res | library size | **very high** | low | Never |

---

## 10. What this means for Klarable: the art plan

### 10.1 The cast (5 to 7 pieces, reused)

1. **The wall, in duotone.** Real block and brick from the interim set or the
   Cairo shoot, one tone (ink or Sky) on white, cut clean along a course
   line. The Sky block = today stays the hero device (FINAL.md). This is the
   Granola rock-art move made ours.
2. **The paper "before".** A carbon-copy site diary and a phone full of
   WhatsApp photos, shot for real, invented content. Section 2.
3. **The seal.** Klarable's own report seal: date, project code, report
   number in Plex Mono, ink texture. It presses onto the PDF (section 4) and
   onto the final call (section 10). Show Omar first (stamp was killed as a
   character, not tested as a device).
4. **One engraved plate** of masonry or setting-out, as SVG line art in ink,
   for the makers section. Credit in mono.
5. **The block** (the crew), as per taste.md and mascot-role.md, one at a time.
6. Optional: **one painting of building work** with a full caption, only if
   Omar wants a Dia-style culture moment. Not in the hero.
7. Optional: **a footer loop** of the wall being completed course by course,
   the last Sky unit lowered and settling (motion tokens lay, lower, settle),
   desktop only, lazy, under 1.5 MB, with a pause button.

### 10.2 One texture language

Pick one finish for every piece: a fine, still print grain (baked into the
image, or a 16 to 33 KB PNG overlay on flat fields). No torn edges, no
misregistration, no animated grain. Clean cuts along mortar lines.

### 10.3 Product inside the art (the Dia lesson)

The strongest move Dia makes is putting art inside the product. Klarable's
version: **the evening PDF opens with that day's best site photo**, chosen
by the engineer, set as a full-width plate with a mono caption ("Villa 12,
Block C. 4 Dec 2026, 16:40. Photo: site engineer"), and the seal at the
bottom. Then the landing page shows that PDF as a real product, and the art
on the page is literally the product's art. This needs Omar's product yes.
(Weak: an idea, untested.)

### 10.4 Budgets

- Hero: text first, poster or image AVIF 250 KB or less, no shader in the
  LCP path, LCP 2.5 s or less on a mid phone.
- Art per piece: 50 to 250 KB AVIF.
- Video: none on mobile; desktop loops 1.5 MB or less each; lazy.
- Shader: zero or one, static or half-res 30 fps, paused off-screen.
- Every loop: reduced-motion still, pause control over 5 s.

---

## 11. What not to do

- No museum landscapes or "AI-startup oil painting" mood art (canon 3).
- No Orientalist paintings, no ruins, religious or state sites (canon 10,
  FINAL.md).
- No archival photos of workers at height without protection.
- No torn paper, scratches, cracks or riso misregistration (canon 6).
- No grain inside video files.
- No full-screen animated shader, and nothing 3D (taste.md).
- No art-only sections; no text inside images.
- No AI-generated images anywhere.
- No imitation of official seals, crests or ministry stamps.
- No cream page ground: paper appears as objects on white (taste.md 2 Dec).

---

## 12. Open questions for Omar

1. Is the seal (a Klarable report stamp) welcome as a single graphic moment,
   given that "stamp" was killed as a character?
2. Did the "footer video" you liked come from Granola (an older build?) or
   from Clay's footer loop? Clay's is the only one I found.
3. One painting of building work (like Caillebotte's *Floor Scrapers*): yes
   as one quiet moment, or no paintings at all?
4. The evening PDF opening with the day's site photo: a product idea worth
   testing?

---

## Sources

Fetched or measured for this report (4 Dec 2026):

- Reinecke, K. and Gajos, K. Z. (2014). Quantifying Visual Preferences Around the World. CHI '14. https://www.eecs.harvard.edu/~kgajos/papers/2014/reinecke14visual.pdf
- Tuch, A. et al. The role of visual complexity and prototypicality regarding first impression of websites. Google Research. https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/
- NN/g, Photos as Web Content. https://www.nngroup.com/articles/photos-as-web-content/
- NN/g, The Aesthetic-Usability Effect. https://www.nngroup.com/articles/aesthetic-usability-effect/
- web.dev, Replace animated GIFs with video. https://web.dev/articles/replace-gifs-with-videos
- web.dev, Largest Contentful Paint. https://web.dev/articles/lcp
- web.dev, Fast playback with audio and video preload. https://web.dev/articles/fast-playback-with-preload
- web.dev, Animations guide. https://web.dev/articles/animations-guide
- Chrome for Developers, Autoplay policy. https://developer.chrome.com/blog/autoplay
- W3C, Understanding SC 2.2.2 Pause, Stop, Hide. https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- MDN, prefers-reduced-motion. https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- MDN, WebGL best practices. https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices
- A List Apart, Designing Safer Web Animation for Motion Sensitivity. https://alistapart.com/article/designing-safer-web-animation-for-motion-sensitivity/
- HTTP Archive, Web Almanac 2024, Media. https://almanac.httparchive.org/en/2024/media
- Paper Shaders. https://shaders.paper.design/ and https://github.com/paper-design/shaders
- Kevin Hufnagl, How to create the Stripe website gradient effect. https://kevinhufnagl.com/how-to-stripe-website-gradient-effect/
- Wikimedia Commons, Reuse of PD-Art photographs. https://commons.wikimedia.org/wiki/Commons:Reuse_of_PD-Art_photographs
- Wikipedia, Directive on Copyright in the Digital Single Market (Article 14). https://en.wikipedia.org/wiki/Directive_on_Copyright_in_the_Digital_Single_Market
- Rijksmuseum data policy. https://data.rijksmuseum.nl/policy
- ARTFL Encyclopédie (University of Chicago). https://encyclopedie.uchicago.edu/
- Wikipedia, Risograph. https://en.wikipedia.org/wiki/Risograph
- Wikipedia, Lewis Hine. https://en.wikipedia.org/wiki/Lewis_Hine
- Wikipedia, AV1 (film grain synthesis). https://en.wikipedia.org/wiki/AV1
- Ragged Edge, Granola case study. https://raggededge.com/partnerships/granola
- Homepages pulled as raw HTML: https://granola.ai/, https://www.diabrowser.com/, https://stripe.com/, https://clay.com/, https://family.co/, https://mercury.com/, https://every.to/, https://tines.com/, https://daylightcomputer.com/, https://poolside.ai/, https://www.cosmos.so/, https://teenage.engineering/, https://arc.net/, https://www.notion.com/, https://cursor.com/
- Video files measured: assets.clayrun.dev (Hero 06-02, Footer 05-29, Data 06-16, Reps 06-16), mercury.com/videos/hero/hero-scrub-lg.mp4 and -sm.mp4, family.co/media/previews/previews-01.mp4
- Painting used for the encoding test: Gustave Caillebotte, The Floor Scrapers (1875), via Wikimedia Commons, "Gustave_Caillebotte_-_The_Floor_Planers_-_Google_Art_Project.jpg"

Blocked when fetched (not used): nga.gov open access page (403),
metmuseum.org open access page (429), artic.edu (403), si.edu (403),
loc.gov (403), tandfonline.com Lindgaard 2006 abstract (403).

Lab files (scratch, not kept): benchmark pages and runner in the session
scratchpad; method in section 0 and 7.1.
