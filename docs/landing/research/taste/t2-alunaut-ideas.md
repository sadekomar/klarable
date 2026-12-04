# T2: What delighted Omar on Alunaut, and 30 Klarable equivalents

Track: analyse the Alunaut showpieces Omar praised (curtain wall, sun and shade, factory line, map of Egypt, logos, playful moments). Say what each communicates, why it works and how it is built. Then propose 30 ways to explain Klarable Field's daily site report just as vividly, rated for clarity, delight and feasibility.

Date: 4 Dec 2026. Author: research sub-agent.

## 0. The short version

- Omar praised four things in one message (M41): "the curtain wall idea is good", "the sun and shading demo are really good ideas", "the factory line as one continuous drawing is a great idea", "a map of egypt with every project would be amazing too". Later: "the sun and shade thing is just out of this world" (M52), "the factory page is just fucking amazing!!!" (M51).
- All four are the same move. **Take the company's core claim and turn it into a working model the visitor can watch or handle.** None is decoration. Each one is accurate: real solar formulas, a real unitized wall sequence, the real machine order, real city-level pins.
- The research backs this. Animation beats static pictures mainly when it *represents* the thing being learned (d = 0.40), not when it decorates. The biggest gains come for procedures (d = 1.06) (Höffler and Leutner 2007). Animation fails when it is too fast or continuous to follow. Discrete steps and reader control fix that (Tversky, Morrison and Bétrancourt 2002). Alunaut's curtain wall does exactly this: seven named steps, a step index and a scrubber.
- Klarable's version of "the craft" is **one working day turning into one record**. The best equivalents make that transformation visible and controllable: the report assembling itself part by part, a time-of-day dial that drives the whole site's day, one report followed along a single line from phone to dispute, the WhatsApp pile collapsing into one page, and the masonry wall that lays one block per day sent.
- The logo wall and the project map do not carry over as they are. Klarable has no customers, logos or numbers, and must not invent any. Their *jobs* (credibility, scale, a place on the map) have to come from the product itself: a real sample PDF, the founders, accuracy, and a clearly labelled sample company.
- Top 8 for the homepage, ranked: #2 Drag the day, #1 The report builds itself, #6 The pile becomes a page, #22 Phone and PDF side by side, #3 One report's journey, #12 The wall of days, #11 Eight months later, #8 The PDF with hotspots. Full table in section 5, the recommended running order in section 6.

---

## 1. What I looked at

| Source | What | How |
| --- | --- | --- |
| Recipe | `scratchpad/alunaut-recipe.md`: the brief, all 62 of Omar's messages, what made the result good | Read in full |
| Alunaut repo | `/home/user/alunaut`, `main` at `9f70428` (23 Nov 2026), `apps/website/src` | Read the source of every showpiece (files listed per idea) |
| Live site | https://www.alunaut.com.eg/ (now the Next.js site, `/_next/` assets) | Fetched 4 Dec 2026 |
| Illustration pipeline | `apps/website/scripts/illustrations/GUIDE.md` and scenes | Read |
| Klarable brand | `brand/FINAL.md`, `canon.md`, `taste.md`, `system/mascot-role.md`, `discovery/insights.md`, `platform.md` | Read |
| Klarable site | `apps/website/src/app/page.tsx`, `components/v2/copy.ts` | Read, so ideas build on the current v2 page |
| Sibling research | `taste/t1-omar-messages.md`, `conversion/c5-length-story-motion.md` | Read the relevant parts, reused their verified sources |

Note on the live fetch. A text fetcher reported the homepage curtain wall as "static". That is the no-JS fallback working as designed: the page ships `facade-build-still.svg` in an `<img>`, and the animated SVG is fetched and inlined only near the viewport (`facade-build.tsx`). The map lives on `/projects`, the factory line on `/factory`, the full sun demo on `/products`. The homepage carries a compact sun demo.

Search budget note: the shared web-search budget for this run ran out before I started. I relied on direct fetches of primary sources (NN/g, Stanford, Leibniz IPN, the Tversky paper PDF, Bret Victor) plus sources a sibling agent had already verified. Every source cited was fetched by me or by that sibling, none from memory alone.

---

## 2. The six ideas, one by one

Each has the same parts. **What you see**, **what it communicates**, **why it works** (with evidence), **the mechanism** (narrative and technical), and **what carries over to Klarable**.

### 2.1 The curtain wall that assembles as you scroll

Files: `components/home/facade-section.tsx`, `facade-build.tsx`, `facade-live.tsx`, `facade-steps.ts`, `scripts/illustrations/scene_facade_build.py`.

**What you see.** Right after the statement "Every profile we install was cut, machined and assembled in our own factory", the headline "How a unitized facade goes up. Glazed in our factory, hung floor by floor." Below it sits one isometric line drawing on a mist stage. Above the drawing is a seven-step index: Anchors, Profile, Frame, Glass, Hang, Floors, Seal. Below it is a DialKit-style scrubber. As you scroll, the stage pins and the wall builds: anchors on the slab edges, a split mullion profile, the frame, the glass, the first unit hung on its hooks, the rest floor by floor, then the stack joints sealed. A callout of 2 to 4 words plus one sentence names the part at each step ("Split mullion: each unit carries half of every mullion, female on one side, male on the other"). A magnified plan section of the mullion interlock appears beside the profile callout.

**What it communicates.** "We know exactly how this is built, down to the joint." It turns the claim in the sentence above (we make it ourselves) into proof, shown rather than told. A developer's engineer recognises the sequence. A non-engineer still gets "methodical, factory-made, careful".

**Why it works.**
- *Congruence.* The content is a procedure, and the form is a procedure: discrete, named, ordered steps. Tversky et al. found that people think of continuous events as "sequences of discrete steps". So "the natural way of conveying it is to portray it in discrete steps rather than in a continuous animation". They name "assembling an object" as the classic case ([Tversky, Morrison and Bétrancourt 2002, IJHCS](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf), section 3.2). Evidence: strong (review of the literature).
- *Apprehension fixed by control.* The same paper says animations fail because they are "too complex or too fast to be accurately perceived", and that "stopping, starting and replaying an animation can allow reinspection" (section 3.3). The step buttons and scrubber are exactly that.
- *Representational, not decorative.* Animation beats static pictures overall (d = 0.37). The gain is bigger for representational animation (d = 0.40), bigger again for realistic animation (d = 0.76), and biggest for procedural-motor knowledge (d = 1.06) ([Höffler and Leutner 2007, meta-analysis of 26 studies](https://www.leibniz-ipn.de/en/research/publications/instructional-animation-versus-static-pictures-a-meta-analysis)). Later meta-analyses find smaller effects, about g = 0.23 ([Ploetzner et al.](https://link.springer.com/article/10.1007/s11251-021-09541-w)). Evidence: strong for "representational beats decorative", moderate for the size.
- *Scroll that does not trap you.* NN/g found scrolljacking "leads to more user pain than benefits". But short hijacks that deliver real information were tolerated, and they recommend it "only below the fold", with little text, and balanced with normal scrolling ([NN/g, Scrolljacking 101](https://www.nngroup.com/articles/scrolljacking-101/)). Alunaut never changes scroll speed. It pins a stage inside a 220 to 240 svh track and lets native scroll select the state. Omar's own rule (M41): it "can't block the rest of the stuff". Evidence: moderate (qualitative usability study).

**The mechanism.**
- Narrative: claim sentence, then the drawing proves it. One object, one quiet stage, seven named states, captions of 2 to 4 words. This is the devouringdetails.com pattern Omar set as the bar: "scroll that selects states instead of scrubbing a sequence".
- Technical:
  - A still SVG of the finished wall ships in the HTML.
  - About one viewport early (`rootMargin: "100% 0px"`), the animated SVG is fetched and inlined, and the interactive island is imported.
  - Where `animation-timeline: view()` is supported and motion is welcome, CSS drives everything off the main thread from the track's view timeline (`data-cw="scroll"`).
  - Elsewhere it plays once at reading pace when 40% on screen. With reduced motion it shows the finished wall.
  - Step clicks scroll the track to that step, and the scrubber follows the thumb.
  - Every box is sized by CSS before load, so nothing shifts (CLS 0).
- Art: a ~200-line Python isometric renderer (`iso.py`) with a strict pen guide: one pen, 1.0 outlines, 0.7 details, "one clear hero object per scene, read in under a second", and "the static pose must be a good drawing on its own".

**Carries over.** The pattern is "the product's core object, built in its real order, step-indexed, scroll-selected, scrubbable". Klarable's core object is the daily report, and it has a fixed order of nine parts (v2 copy: People, Equipment, Work done, Deliveries, Delays, Safety, Tomorrow's plan, Photos, Signatures). That maps almost one to one: see ideas #1, #13, #22.

### 2.2 The sun and shade demo

Files: `components/sun-shading/*` (`solar.ts`, `drawing.tsx`, `view.tsx`, `demo.tsx`, `loader.tsx`, `home.tsx`), `components/ui/dial-*.ts(x)`.

**What you see.** "Every shadow, worked out. Drag the sun through a day in Cairo." A section drawing of a facade with louvers, and a sun on an arc. Drag anywhere on the stage and the sun moves to that time of day. Shadows fall across the glass, and a meter reads the share of glass in direct sun. Controls beside it: a time slider, a blade-tilt slider (DialKit-style knobs, M42), a date choice (21 June, Equinox, 21 Dec), facade orientation (south or west), and louvers or fins. A fine-print note reads: "Illustrative geometry, not product performance. Sun positions use the standard solar formulas for latitude 30° north... Blades 200 mm deep at 280 mm centres".

**What it communicates.** "Our engineering is real and we understand your building's actual problem: Cairo sun on a west facade." The visitor discovers on their own that flat blades let the low afternoon sun through and that turning them closes the gap. They learn it by doing it, so they believe it.

**Why it works.**
- *A reactive document.* Bret Victor: "A reactive document allows the reader to play with the author's assumptions and analyses", and "an explorable example makes the abstract concrete, and allows the reader to develop an intuition for how a system works" ([Explorable Explanations](https://worrydream.com/ExplorableExplanations/)). He adds that the term was later diluted. He meant "arguments backed by visible, editable models". The sun demo is the real thing: every number comes from the drawn geometry. Evidence: expert essay, influential, not empirical.
- *Interactivity is the active ingredient.* Tversky et al. note that many studies where "animation won" had given the animated condition interactivity too: "benefits may be due to interactivity rather than animation" (section 2). So the knobs, not the motion, carry most of the learning. Evidence: strong.
- *Honesty raises trust.* Stanford's credibility guidelines: "Make it easy to verify the accuracy of the information on your site" and "Highlight the expertise in your organization" ([Stanford Web Credibility](https://credibility.stanford.edu/guidelines/index.html)). The method note does both. Evidence: moderate (large survey-based research programme).
- *Local specificity.* Cairo latitude, a west facade, equinox afternoons. Nobody else's site has this. It passes the "swap the name" test (Klarable `canon.md` test 3).

**The mechanism.**
- Narrative: one sentence states a physical truth, the demo lets you verify it, and a link offers the full version.
- Technical:
  - A pure view component renders both the server's static snapshot (inputs disabled) and the live island. Same boxes both ways, "so the swap moves nothing".
  - No animation at all: every input re-renders the next frame. The motion is the user's own hand.
  - Touch care: `touch-action: pan-y`. A touch moves the sun only after 6 px of mostly sideways travel. If the browser decides it was a scroll after all (`pointercancel`), the sun goes back.
  - The island loads near the viewport.

**Carries over.** The key is **one continuous variable the visitor owns** (time of day) that drives a model with visible consequences. A site day has exactly such a variable: the clock from 06:00 to 18:00, then into the owner's evening. See ideas #2, #5, #9, #18, #22.

### 2.3 The factory line as one continuous drawing

Files: `components/factory/factory-line.tsx`, `.fl-*` in `app/globals.css`, `scripts/illustrations/scene_profile_line.py`.

**What you see.** On `/factory`, one thin line runs down the page through every machine section in order: double-head saw, single-head saw and copy router, end-milling machines, CNC machining centre, assembly. As you scroll, the line draws itself, and a tiny end-on transom profile rides its tip. At each machine a station dot, and under its text a small drawing shows the profile after that machine's work, with the newest operation in a darker line. Captions are plain ("Cut to length at both ends.", "Holes machined along its length.", "Assembled into a frame by the people who will install it."). The intro: "Follow one transom down the line... In practice, each profile takes only the steps it needs."

**What it communicates.** Continuity and control: one piece of metal, one path, nothing outsourced. The long page stops reading as a list of machines. It becomes one story of one object.

**Why it works.**
- *One protagonist.* Following a single transom gives the reader a thread through a long page. Each section answers "what happened to it here?". This is the route-as-turns example from Tversky's Congruence Principle: "since routes are conceived of as a series of turns, an effective external visual representation of routes will be based on turns". Each machine is a turn.
- *Before/after at each station.* The small state drawings let you compare and reinspect, which Tversky et al. say multiple diagrams do better than animation ("they easily allow comparison and reinspection").
- *No claim inflation.* The code comment says "Every caption is a plain statement of what that machine's copy on this page says it does; nothing is measured." Accuracy is part of the craft Omar praised.
- *Free scroll.* It is pure CSS (`view-timeline`), with no JavaScript. The line is `aria-hidden`, and the captions carry the story for everyone. The scroll is never altered.

**The mechanism.**
- Narrative: a single object's journey, a station per section, a state drawing per station.
- Technical:
  - Each row has an absolutely placed line piece whose `::after` scales from 0 to 1 on a `view-timeline` with a 50% inset.
  - The rider is a data-URI SVG translating down the piece.
  - From `lg` the line sits in the column gap between text and tiles, so it threads past every photo.
  - The state drawings are small lazy external SVGs with reserved sizes.

**Carries over.** Klarable's single object is **one daily report**. Its line: written on site, signed at 17:42, sent, turned into a PDF, read by the owner, a delay followed up, filed, and found eight months later in a dispute. Insight 3 in `discovery/insights.md`: "The daily report is written for a fight that hasn't happened yet". See ideas #3 and #11.

### 2.4 The map of Egypt with every project

Files: `components/ui/projects-map.tsx`, `projects-map-card.tsx`, `content/project-places.ts`, `public/illustrations/egypt-projects-map.svg` (built from Natural Earth).

**What you see.** Under the `/projects` grid: a clean outline of Egypt with the Nile, the canal and a 50 km bar. Pins sit at city level, each with a count. Hover a pin and a docked panel beside the map lists that place's projects with thumbnails. Click to keep it. The project filters dim pins outside the selection. After Omar's correction (M55, "the way this covers the rest of the projects is not it at all"), nothing ever covers the map. M51 asked for "a proper boundary".

**What it communicates.** Scale and reach ("we have built all over the country"), and verifiability ("here is each one, click it").

**Why it works.**
- *Proof you can check.* It meets Stanford guideline 1 (verifiable accuracy) and NN/g's "comprehensive, correct, and current content" trust factor ([NN/g, Trustworthy Design](https://www.nngroup.com/articles/trustworthy-design/)). Evidence: moderate.
- *Honest precision.* The pins are city-level and the map says so. "Locations at the precision the data supports" is one of the recipe's "facts are sacred" rules.
- *Interaction hygiene.* Pins never overlap their 44 px touch targets (they merge within 0.24° below `xl`). The details dock beside the map. Hover previews, click pins.

**The mechanism.** A static external SVG costs the HTML nothing. The pins are server-rendered HTML buttons placed in % over the drawing. The panel is a lazy chunk. The filter state comes from the index (nuqs, M50).

**Carries over, with care.**
- Klarable has no projects to map. Inventing customers is banned (`FINAL.md`: "no invented customers, quotes or numbers"). A map can still teach the *owner's* view if it is a clearly labelled sample company with invented private sites.
- The surveillance risk is real. Canon test 7 ("Not watching") and insight 5 ("Field users fear surveillance software"). Pins must be **sites, never people**, and nothing may suggest GPS tracking of engineers.
- See ideas #4 and #29.

### 2.5 Logos for credibility

Files: `components/home/proof-strip.tsx`, `components/ui/logo-tile.tsx`, `components/home/clients.tsx`.

**What you see.** High on the homepage: "Prequalified by Egypt's leading developers, contractors and public clients." Four figures (100+ projects, 50+ clients, 100k m² fabricated, since 2015). Then three rows of logos grouped by role: Developers, Contractors, Public bodies and multinationals. They rest in greyscale at one tone. Hover gives a soft background and the logo's real colour (M23, M27).

**What it communicates.** "People you know already trust us, and here is in what capacity." The grouping turns a generic logo wall into an argument: developers commission us, contractors subcontract to us, governments and agencies vet us.

**Why it works.**
- Credibility through association. "Show that there's a real organization behind your site" (Stanford 2). Third-party signals beat self-praise: "people have learned to trust these external sources more than company-sponsored content" ([NN/g, Trustworthy Design](https://www.nngroup.com/articles/trustworthy-design/)). Evidence: moderate.
- Craft in the details. Each logo's height is set so perceived areas match: height ∝ 1/√aspect, weighted by ink density, then tuned by eye. Resting tones are evened per logo (`opacity-55`, `brightness-[0.6]`). Each column shares a centre axis with the figure above it. Omar asked for this repeatedly (M23 "aren't sized proportionately", M40 "centered on one line").
- It breathes. Hover response and press scale make a static proof block feel alive (M27).

**Carries over: the job, not the artefact.**
- Klarable has no logos and must not fake any. Sibling research c3 covers trust with zero customers.
- From this idea, Klarable can keep the *craft rules* (optical sizing, one axis, hover colour) for any row of marks it legitimately has: the standards it reports against, the formats it exports (PDF, Excel), the devices it runs on.
- The *argument by role* can come back as "who reads the report": the site engineer writes it, the project manager checks it, the owner reads it, and the consultant or client receives the PDF.
- Above all, substitute verifiable artefacts: a real, downloadable sample PDF (idea #26) and named founders with faces. See ideas #8, #26, #30.

### 2.6 The playful moments

Not one feature but a family. Omar's principle (M27): "have stuff feel like it's breathing... not something flashy... something that's subtle and nice... materiality, visual, spatial consistency".

| Moment | File | What it does | Why it delights |
| --- | --- | --- | --- |
| Statement photo pill | `home/statement.tsx`, `@utility statement-pill` | Inside the big headline, a pill the size of a word opens from a dot (clip-path) when the line is 60% on screen, showing a fabricator at a FOM saw. Its width is reserved, so no word moves | A photo *inside* the sentence ties the claim to a real person. One small reveal, the headline itself never animates |
| Dwell-to-play drawings | `ui/dwell-drawing.tsx`, process drawings | Isometric line drawings start moving only once the reader stops scrolling (position sampled every 250 ms, moved ≤ 24 px). The still is the animation's own first frame, so the swap is invisible | It rewards attention instead of demanding it. It also saves paint cost |
| Photo hotspots | `ui/hotspots.tsx`, `content/hotspots.ts` | Subtle dots on real photos open cards with copy, links and the isometric drawings. "Name only what the photo or the data confirms" | Curiosity rewarded with real information. Omar: "make sure those hotspots are genuinely useful" (M54) |
| Fact tiles with popovers | `home/fact-tiles.tsx` | Factory figures open a small popover with the machine behind the figure. 120 ms open intent, 160 ms close grace, click to pin | Numbers you can question (M28: "either it takes you to a separate page or it shows a tooltip") |
| DialKit knobs | `ui/dial-slider.tsx`, `dial-segmented.tsx` | Josh Puckett-style sliders and segmented controls on the demos | Tactile, instrument-like controls fit an engineering audience (M42) |
| Press scale | site-wide `press` utility | Every clickable thing scales to 0.97 on press | Materiality: buttons feel like buttons |
| Quiet in-text links | `ui/quiet-text.tsx`, `content/quiet-links.ts` | Words like "curtain walls" in body copy link to projects, without underlines | The page feels connected, a web rather than a brochure (M35) |

Why these work: NN/g lists the legitimate jobs of UI motion as feedback, state change, spatial navigation and signifiers, and warns that it should stay "subtle, brief, and unobtrusive" ([NN/g, Animation Purpose](https://www.nngroup.com/articles/animation-purpose-ux/)). Every Alunaut moment has one of those jobs. The ones Omar rejected (staggered entrances, image zoom, card lift, growing underlines, badges) had none. "Seductive details", interesting but irrelevant extras, reduce learning ([Rey 2012](https://www.fachportal-paedagogik.de/literatur/vollanzeige.html?FId=eric_ej986386), via c5). Evidence: strong.

**Carries over.** Klarable's playful layer is already defined: the crew (one block, silent, tied to a real state, the big celebration on Sent) and the masonry wall (one Sky block = today). The Alunaut moments show the register: play lives in *response* and in *discovery*, not in jokes. See ideas #7, #14, #21, #27, #30.

---

## 3. The recipe under all six

Ten rules that explain why these pieces delighted Omar. Use them as the scoring rubric for any Klarable showpiece.

1. **Claim, then proof drawn.** A sentence makes a claim, and the very next thing makes it visible. (Statement, then curtain wall.)
2. **One object, one stage.** A single hero object on a quiet ground, read in under a second.
3. **The real order.** Steps match the true process, checked against the client's own material (M7: "I don't want any surprises about any wrong assumptions").
4. **A real model, not a movie.** Numbers come from geometry or data. Disclose the method in fine print.
5. **The reader holds the control.** A scrubber, a dial, step buttons, a drag. The interactivity carries the learning.
6. **Discrete states, named in 2 to 4 words.** Scroll selects states, it does not scrub a film.
7. **Never block the page.** Native scroll speed, short pinned tracks, everything usable without the demo.
8. **Static first.** A good still drawing in the HTML. The interactive island loads near the viewport. Reduced motion gets the finished state. CLS 0.
9. **Accuracy is delight.** City-level pins said as such, captions that claim only what is true.
10. **Breathing, not performing.** Hover and press responses, dwell-to-play, no stagger, no entrance choreography.

---

## 4. Klarable constraints the ideas must respect

From `brand/FINAL.md`, `taste.md`, `canon.md`, `mascot-role.md`, `klarable/CLAUDE.md` and Omar's Alunaut taste:

- **No customers, testimonials, numbers, logos or prices.** Any sample is invented, private and labelled as a sample ("Sample company", "Tower B, sample site"). No real developers, no state or army projects.
- **No copying Alunaut code, drawings or assets** until the code transfer is signed. Only the *ideas* and the *taste* carry over. Klarable builds its own renderer and drawings.
- **Brand on the website:** a white page, no cream. Ink `#1D2B45`, Sky `#7AB3E0` (one Sky block per wall = today; Sky is never text), deep `#2D6AA3` for links and focus only, sun and coral as rare accents. Ink buttons. IBM Plex Sans and Mono, with no mono eyebrows above headings. Light only, no black, no green, no 3D ("I hate the 3D stuff").
- **Crew:** the block character leads the website hero (taste.md, 2 Dec). Elsewhere it is one small block at real moments, silent, never on money, safety or the owner dashboard. The big celebration comes on Sent. The eyes are see-through holes.
- **Canon tests:** charm at a glance, grown-up, ours, not a copy, simple, good workmanship, **not watching**, real context, crafted, culturally safe.
- **Avoid the clichés in `insights.md`:** hard hats, cranes as icons, cones, blueprints and blueprint grids, isometric cubes, safety yellow. (A crane can appear *in content*, as in "Wind stops the crane", but should not be the drawing's emblem.) Isometric *line drawings of real objects* are fine. Isometric *cubes as a motif* are not.
- **Feature claims marked CONFIRM** in `v2/copy.ts` (photo time stamps, find any day, offline, Arabic) must be confirmed before a demo shows them.
- **Work week:** Egypt Sat to Thu, KSA Sun to Thu, UAE Mon to Fri.
- **Scroll rules (NN/g):** no scroll-speed changes, short pinned tracks, a simpler phone version, nothing pinned in the hero.

---

## 5. Thirty Klarable equivalents

Ratings are 1 to 5. **C** = clarity: does a random visitor understand what Klarable does faster? **D** = delight: would Omar say "out of this world"? **F** = feasibility: effort and risk with the current stack, with no customer data needed. **Fit** = brand and taste fit, as a gate (OK, or the caveat). The first column is the Alunaut idea each one borrows.

### 5.1 Summary table

| # | Idea | Borrows | C | D | F | Sum | Fit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The report builds itself | Curtain wall | 5 | 4 | 5 | 14 | OK |
| 2 | Drag the day | Sun and shade | 5 | 5 | 4 | 14 | OK |
| 3 | One report's journey, one line | Factory line | 5 | 4 | 5 | 14 | OK |
| 4 | A sample company's sites at 18:00 | Map of Egypt | 4 | 4 | 4 | 12 | Label as sample; sites, not people |
| 5 | The evening clock | Sun dial, DialKit | 4 | 4 | 4 | 12 | OK |
| 6 | The pile becomes a page | Statement then proof | 5 | 5 | 4 | 14 | Generic chat, no WhatsApp branding |
| 7 | Hotspots on a real site photo | Photo hotspots | 4 | 4 | 4 | 12 | Licensed photo, helmets on |
| 8 | The sample PDF with hotspots | Fact tiles | 5 | 3 | 5 | 13 | OK |
| 9 | Wind stops the crane | Sun model | 4 | 5 | 4 | 13 | OK |
| 10 | Count the people | NumberFlow, fact tiles | 4 | 3 | 5 | 12 | OK |
| 11 | Eight months later | Factory line ending | 5 | 4 | 4 | 13 | CONFIRM "find any day" |
| 12 | The wall of days | Facade floors, brand wall | 4 | 5 | 5 | 14 | Brand-native |
| 13 | The tower rises, floor by floor | Curtain wall floors | 4 | 5 | 3 | 12 | Line art, no 3D |
| 14 | Sign it yourself | DialKit tactility | 3 | 5 | 4 | 12 | One crew moment |
| 15 | Down in the basement (offline) | Sun toggles | 4 | 4 | 4 | 12 | CONFIRM offline |
| 16 | Gloves on | Press scale | 3 | 4 | 4 | 11 | CONFIRM, risk of gimmick |
| 17 | Yesterday's plan, today's work | Before/after states | 5 | 3 | 5 | 13 | OK |
| 18 | The owner's evening | Sun slider | 5 | 3 | 5 | 13 | Upgrade of v2 Owner |
| 19 | The week builds from the days | Journal charts | 4 | 3 | 5 | 12 | No crew on charts |
| 20 | Nine small drawings, one per part | Process drawings | 4 | 4 | 3 | 11 | Avoid clichés |
| 21 | Lowered into place | Press scale, motion tokens | 2 | 4 | 5 | 11 | OK |
| 22 | Phone and PDF, side by side | Reactive document | 5 | 5 | 4 | 14 | OK |
| 23 | Your work week | Segmented control | 3 | 4 | 5 | 12 | OK |
| 24 | Delays that stay open | Line continuity | 4 | 3 | 4 | 11 | OK |
| 25 | A photo that keeps its time | Hotspot card | 4 | 3 | 4 | 11 | CONFIRM |
| 26 | Take the real sample home | Prequalification pack | 5 | 2 | 5 | 12 | OK |
| 27 | Words that open drawings | Quiet in-text links | 3 | 3 | 5 | 11 | Restraint |
| 28 | A hero that knows Cairo time | Dwell, time-aware | 4 | 5 | 4 | 13 | OK |
| 29 | Five calls, or one screen | Map plus line | 5 | 4 | 4 | 13 | Sample owner, invented |
| 30 | The site notebook (journal) | Journal with diagrams | 4 | 3 | 4 | 11 | SEO and AI recall |

Scores were set by one rater (me) against the section 3 rubric. Treat them as a ranking aid, not measurement. Sums from 11 to 14.

### 5.2 The ideas in detail

Each entry: what you see, what it teaches, how it is built, and the risks.

**1. The report builds itself** (curtain wall). C5 D4 F5.
- *You see:* one phone-sized report page on a quiet stage. Above it, a nine-step index: People, Equipment, Work done, Deliveries, Delays, Safety, Tomorrow, Photos, Signature. Below it, a scrubber. Scroll and each part lands in order, lowered into place and settling level (brand motion token). Each part gets a 2 to 4 word callout and one sentence ("Delays: hours lost, and why. Stays open until closed."). At the end the page folds into an A4 PDF and slides into an evening email.
- *Teaches:* what a daily report contains, that it is structured and the same every day, and that it ends up as a PDF. The whole product in one figure.
- *Built:* a static SVG of the finished page first. Scroll-selected states via CSS `view-timeline` in a pinned track of no more than about 200 svh. Step buttons and scrubber always work. Reduced motion shows the finished page.
- *Risk:* it overlaps the v2 "Try" section. Make this the *explaining* figure and Try the *doing* one, or merge them with #22.

**2. Drag the day** (sun and shade). C5 D5 F4.
- *You see:* "Every site's day, on one dial. Drag it from 06:30 to 18:30." One sample site drawn in line art. A sun crosses the arc above it. Below, the engineer's report fills as the clock passes events: 07:00 arrival, 10:20 headcount 26 by trade, 11:40 rebar delivery, 13:30 wind stops the crane (delay opens), 17:42 signed and sent. Past 18:00, the owner's phone lights. Drag backwards and everything un-happens. DialKit time slider. A date control (a working day, or a Friday when the site is closed, Egypt).
- *Teaches:* the rhythm of the product. Things are logged as they happen, not written at night from memory (insight 3), and the owner gets it at the end of the day.
- *Built:* a pure view function of `minutes`, with the same server snapshot and island, no tweening, and the touch-slop pattern. The events are a hand-written invented script, checked by Omar for realism.
- *Why it should top the list:* Omar's single strongest praise was for this mechanism (M52). The time-of-day variable maps onto Klarable even better than onto shading, because time *is* the product.

**3. One report's journey, one line** (factory line). C5 D4 F5.
- *You see:* a single line threads down a section or a `/field` page. One report rides its tip. Stations: written on site, signed 17:42, sent (works with weak signal: CONFIRM), PDF made, owner reads at 18:30, PM follows up a delay next morning, filed, found eight months later in a dispute. Under each station a small drawing shows the report's state (draft, signed, PDF, annotated, archived).
- *Teaches:* where the report goes and why it is valuable later. This is the "built for a fight that hasn't happened yet" story.
- *Built:* pure CSS view timelines, as on Alunaut, with no JS. Klarable draws its own state drawings.
- *Risk:* a long page. Keep it to six or seven stations.

**4. A sample company's sites at 18:00** (map). C4 D4 F4.
- *You see:* an outline of Greater Cairo and the Delta with seven pins for "Sample Contracting Co." sites (invented names, city-level). Drag a small time control from 16:00 to 19:00. Pins turn from waiting (outline) to sent (filled ink), and one site is still waiting at 18:30. A docked panel beside the map, never covering it, lists each site and its send time.
- *Teaches:* the owner's real question ("which sites sent today?"), with spatial reach.
- *Built:* an external SVG outline from Natural Earth (public domain) and HTML pins.
- *Risk:* the surveillance read. Pins are sites, never people. No "live location". Label "Sample company. Invented sites." clearly. Lower priority than #18, which teaches the same thing more simply.

**5. The evening clock.** C4 D4 F4.
- *You see:* a clock dial (DialKit) from 15:00 to 21:00 with ticks where each sample site sent today. Drag the hand to "now" and see the count: "5 of 7 sent".
- *Teaches:* the evening deadline and the habit.
- *Risk:* abstract without #18. It works best as a control inside #18.

**6. The pile becomes a page** (statement then proof). C5 D5 F4.
- *You see:* the enemy, drawn. A tall, messy column of chat bubbles: a voice note "0:47", a blurry photo, "I'll call you and tell you", "how many workers today?", a thumbs-free "ok" (canon 10: no thumbs-up). Press "Sort it out" or scroll on, and the bubbles lift and settle into the nine parts of one report, each fragment landing in its place. Counter-line: "Same day. One page."
- *Teaches:* the before and after in one gesture. It names the enemy from the platform ("the WhatsApp pile") without naming a brand.
- *Built:* FLIP layout motion between two states, with discrete states and no physics. A static before/after pair for no-JS.
- *Risk:* never show WhatsApp's logo, green or UI (impersonation and trademark). Keep it a generic chat. Watch the copy tone: laugh at the problem, never the worker (insight 8).

**7. Hotspots on a real site photo.** C4 D4 F4.
- *You see:* one licensed site photo (the interim Wikimedia set, with credits). Subtle dots on the pour, a delivery truck, the formwork, the workers (helmets on). Each card reads: "Goes in: Work done. 'Slab level 4, 60 m³ poured.'" plus a tiny drawing of that report part.
- *Teaches:* how a real day maps onto the report's parts.
- *Risk:* the photo must be clean (canon 6: good workmanship) with no identifiable faces on safety claims. "Genuinely useful" (M54): every dot must teach something.

**8. The sample PDF with hotspots.** C5 D3 F5.
- *You see:* a crisp A4 of the evening PDF, real-looking with invented data. Hotspots on the header (site, date, weather), the manpower table, open delays, photos with time stamps, tomorrow's plan and the signatures. Each card explains why an owner or consultant reads that part.
- *Teaches:* the deliverable itself. The owner buys the PDF.
- *Built:* static, cheap, high clarity. Pairs with #26.

**9. Wind stops the crane** (sun model). C4 D5 F4.
- *You see:* a line drawing of a tower crane and a wind gauge (DialKit). Push the wind past the site's limit and the crane's hook stops. A delay item opens on the phone: "13:30, wind, crane stopped". Its hours count up until you bring the wind down. On the owner's screen the delay shows as open until someone closes it.
- *Teaches:* delays are recorded with time and cause and are followed up. This is the dispute evidence.
- *Risk:* the wind limit must be presented as illustrative (the Alunaut method-note pattern). Crane as content is fine, crane as emblem is not.

**10. Count the people.** C4 D3 F5.
- *You see:* trade rows (steel fixers, carpenters, masons, labourers, plus subcontractors counted separately) with +/− steppers. The total rolls with NumberFlow (Omar asked for it, with restraint), and a tiny bar shows man-days building into the week.
- *Teaches:* manpower by trade, quickly.
- *Risk:* close to the v2 Try step 1. Use it inside Try rather than as its own section.

**11. Eight months later.** C5 D4 F4.
- *You see:* "A client disputes a delay from 14 March." A calendar you scroll back through. Tap the date and that day's report opens: the delay at 13:30, the photo with its time, the engineer's signature. Line: "Every report is saved. Open any day again."
- *Teaches:* the hidden value (evidence), which the owner feels in his gut.
- *Risk:* "Find any day" is marked CONFIRM. The dispute framing must stay calm, never fear-selling.

**12. The wall of days** (brand masonry device). C4 D5 F5.
- *You see:* a month as a running-bond wall. Each day a report is sent lays one block, and today's block is Sky, the last unit in the top course (`FINAL.md`). Fridays (Egypt) are mortar-only, site closed. A missed day leaves a visible gap, noticed rather than punished. Scroll through the month and the wall goes up course by course. The single crew block sits on the top course and does its one celebration when the last block lands.
- *Teaches:* consistency, one report a day, and the record growing. It is "Built one day at a time." made literal.
- *Why it ranks high:* it is ownable. Nobody else has this device, it passes canon test 3, and the brand system already exists (R14-world), so it is cheap to build.
- *Risk:* a gap could read as surveillance of the engineer. Frame it as the company's record, never as a person's score.

**13. The tower rises, floor by floor.** C4 D5 F3.
- *You see:* an isometric line drawing of a sample building. Scrub through 26 weeks and it rises floor by floor, each slab tagged with the reports that recorded it ("Level 4 slab: 14 reports, 212 photos" as invented sample data, labelled).
- *Teaches:* reports add up to a project's history.
- *Risk:* close to Alunaut's curtain wall visually. Keep it Klarable's own drawing, line art only, no 3D render. Heavy art effort.

**14. Sign it yourself.** C3 D5 F4.
- *You see:* the last step of the demo is a signature pad. The visitor draws a signature with mouse or finger and presses Send. The report is lowered into place, and the crew block does the one big celebration, settling level (taste.md supervote 1: "big moment needs more celebration").
- *Teaches:* sign-off and accountability. Delight through participation.
- *Risk:* keep it the end of #22 or Try, not a separate section. Pointer events need care so the page still scrolls on phones (the sun demo's touch-slop pattern).

**15. Down in the basement** (offline). C4 D4 F4.
- *You see:* a toggle with signal bars and a cross (the brand's "offline" icon). Fill a part with the signal off and it saves on the phone with a small queued badge. Turn the signal back on and it sends.
- *Teaches:* it works where sites are, in basements and remote plots.
- *Risk:* CONFIRM offline support before showing it.

**16. Gloves on.** C3 D4 F4.
- *You see:* a "gloves" switch that turns the cursor into a big round fingertip. The demo still works because targets are large.
- *Teaches:* made for real hands on real sites.
- *Risk:* gimmick risk, and the claim needs confirming. Low priority.

**17. Yesterday's plan, today's work.** C5 D3 F5.
- *You see:* two columns. Left, yesterday's "Tomorrow's plan". Right, today's "Work done". Lines connect the matches, and one unmatched item glows coral: "Level 5 formwork: not started."
- *Teaches:* the owner's real check, plan versus actual, made trivial.
- *Built:* static plus one hover state. Very clear.

**18. The owner's evening** (sun slider on the owner side). C5 D3 F5.
- *You see:* the owner's phone screen with a time slider from 16:00 to 21:00. Site cards flip from "waiting" to "sent 17:42". The late site shows a Remind button. Press it and a message goes out.
- *Teaches:* "Before anyone asks." (approved line).
- *Built:* a direct upgrade of the v2 Owner section. Add the DialKit slider and #5 as its control. No crew here (no-crew zone).

**19. The week builds from the days.** C4 D3 F5.
- *You see:* a restrained area chart of man-days and a bar of open delays that build as daily reports are added. One chart, with Alunaut's journal-chart restraint.
- *Teaches:* weekly totals come for free from daily reports.
- *Risk:* no crew on charts. It needs the dataviz palette.

**20. Nine small drawings, one per part.** C4 D4 F3.
- *You see:* isometric single-pen line drawings that move only when the reader dwells: a tally board for people, a mixer drum turning for equipment, a slab with a level for work done, a flatbed of rebar for deliveries, a wind sock for delays, a first-aid kit for safety, a clipboard with tomorrow's sheet, a phone camera for photos, a pen on a sheet for signatures.
- *Teaches:* the nine parts become memorable objects.
- *Risk:* art effort and clichés (no hard hats, cones or blueprint grids). Klarable must write its own renderer (no Alunaut code). Prerequisite for #1, #7 and #13.

**21. Lowered into place.** C2 D4 F5.
- Every "add" in the demos lowers the item into place and it settles level (R13 motion tokens). Press scale 0.97 on everything. Low clarity on its own, but it is the material feel Omar praises everywhere. It should be a site-wide rule, not a section.

**22. Phone and PDF, side by side** (reactive document). C5 D5 F4.
- *You see:* on the left, the engineer's phone. On the right, tonight's PDF. Type a headcount, add a delay, drop a photo, and the PDF updates live: the table grows, the delay appears with its hours, the photo gets its time stamp. Bret Victor's "spreadsheet without the spreadsheet".
- *Teaches:* the cause and effect of the product in one view. What he does on site is exactly what you read tonight.
- *Built:* one state, two pure views. It can absorb #10, #14 and #17. Probably the strongest *interactive* centrepiece. Pair it with #2 (time) and the page has its two signature demos.

**23. Your work week.** C3 D4 F5.
- *You see:* a segmented control (Egypt, Saudi Arabia, UAE). The week strip shifts its weekend (Egypt Sat to Thu, KSA Sun to Thu, UAE Mon to Fri), and closed days show a sleeping crew block.
- *Teaches:* made for this region, quietly.
- *Risk:* minor. Best as a detail inside #12.

**24. Delays that stay open.** C4 D3 F4.
- *You see:* delays drawn as threads that run across the day columns until someone closes them. Tap Close and the thread ties off.
- *Teaches:* follow-up, nothing forgotten.
- Works as a station in #3 or a detail in #18.

**25. A photo that keeps its time.** C4 D3 F4.
- *You see:* drag a photo into the report and a stamp appears: time, date and site name.
- *Teaches:* photos are evidence.
- *Risk:* CONFIRM. Never show GPS of people.

**26. Take the real sample home** (prequalification pack). C5 D2 F5.
- *You see:* a real downloadable sample PDF (invented company, site and data) and, later, a short sample week.
- *Teaches:* the actual deliverable. It is the strongest credibility substitute for missing logos (Stanford 1, NN/g "upfront disclosure"). The v2 hero already offers "See a sample report". Make the file itself beautiful.

**27. Words that open drawings.** C3 D3 F5.
- *You see:* in body copy, words like "delay", "manpower" and "the evening PDF" are quiet links (no underline, ink with a tint on hover) that open a small card with the matching drawing from #20.
- *Teaches:* depth without leaving the line.
- *Risk:* restraint. Only where the card adds something (M40: "if the tooltip isn't communicating something more, then it shouldn't be there").

**28. A hero that knows Cairo time.** C4 D5 F4.
- *You see:* the hero's crew block and report card reflect the real hour in Cairo. Morning: the report is filling. After 17:30: "Sent 17:42". Friday: the site is closed and the block is asleep. No-JS and crawlers get a fixed state.
- *Teaches:* the daily rhythm, without a word.
- *Delight:* visitors who return see a different moment.
- *Risk:* the server snapshot must match to avoid hydration shifts. Pick the state on the client in a reserved box.

**29. Five calls, or one screen** (map plus line). C5 D4 F4.
- *You see:* a sample owner's evening drawn as one line on a Cairo map: drive to site A (40 min), call foreman B, voice note from C, call D again at 21:10, back home 22:30. Toggle "With Klarable" and the line collapses to one point, the owner's phone at 18:30, with every site on it.
- *Teaches:* the owner's real cost (insight 2, "the owner's real job has become chasing").
- *Risk:* times are illustrative and must be labelled. This is an argument, so the copy must not overclaim.

**30. The site notebook** (Alunaut journal). C4 D3 F4.
- *You see:* articles in plain English with Klarable's own diagrams and restrained charts. Possible topics: what goes in a daily site report, what a consultant asks for in a dispute, how to count manpower by trade, the work week across Egypt, Saudi Arabia and the UAE.
- *Teaches:* expertise, and it serves Omar's goal 2: Google and Bing indexing and later AI-assistant recommendations.
- *Risk:* it needs real expertise and fact checks (Alunaut logged corrections with sources). Not a homepage section, but the homepage can link it.

---

## 6. Recommendation

### 6.1 The top 8, and why

1. **#2 Drag the day.** It is the sun demo's mechanism on the product's own variable. It has the highest delight and is clear.
2. **#1 The report builds itself.** The curtain wall's mechanism, on the product's own object. It explains the whole report in one figure.
3. **#6 The pile becomes a page.** It names the enemy and gives the before and after in one gesture.
4. **#22 Phone and PDF side by side.** The strongest hands-on proof. It absorbs #10, #14 and #17.
5. **#3 One report's journey.** The factory line's mechanism. It carries the "evidence later" value.
6. **#12 The wall of days.** Brand-native, ownable and cheap. It is "Built one day at a time." made literal.
7. **#11 Eight months later.** The emotional close for owners (needs CONFIRM).
8. **#8 and #26, the sample PDF.** The credibility substitute for logos.

Avoid putting more than about four heavy showpieces on the homepage. Each one needs its own claim sentence, and NN/g advises balancing pinned sections with normal scroll. The rest can live on `/field`, in the journal, or as details inside the four.

### 6.2 A running order (maps onto the current v2 sections)

| Order | Section (v2 name) | Showpiece | Claim sentence (draft, uses approved lines where they exist) |
| --- | --- | --- | --- |
| 1 | Hero | #28 time-aware crew and report card | "Every site's daily report, on your phone by evening." (v2 draft) |
| 2 | (new) Enemy | #6 the pile becomes a page | Draft: "Today it's voice notes and calls. Tomorrow, one page." |
| 3 | Day | #2 drag the day, with #9 inside | v2: "One day on Tower B." |
| 4 | Try | #22 phone and PDF, ending in #14 sign and send | v2: "See how fast your engineer sends it." |
| 5 | Owner | #18 owner's evening with the #5 dial | Approved: "Before anyone asks." |
| 6 | Pdf | #8 PDF hotspots plus the #26 download | v2: "A PDF every evening." |
| 7 | (new) Record | #12 wall of days leading into #11 eight months later | Approved: "Built one day at a time." |
| 8 | Founders, Start, FAQ, Finale | #3 lives on `/field`, linked from here | |

#1 (the report builds itself) is the alternative to #22 in slot 4 if the build budget allows only one: #1 is cheaper and more explanatory, #22 is more delightful. Testing both in Paper first is worth it.

### 6.3 Build rules to inherit (taste, not code)

- Static SVG or still first, interactive island near the viewport, reduced motion gets the end state, CLS 0, and keep each page's HTML small (the Alunaut gates: Lighthouse 100 across the board, React Doctor 100).
- CSS `view-timeline` for scroll-selected states where supported, with no scroll-speed changes and pinned tracks of 200 svh or less. On phones, prefer tap-through steps over long pins (NN/g: issues "exacerbated on mobile").
- One pure view function per demo, rendered by both server and client. No tweening on user-driven values.
- DialKit-style controls for any slider. Touch slop and `pan-y` so phones still scroll.
- A method note under any model ("Sample company and invented data. Times are illustrative.").
- Klarable writes its own line-art renderer and drawings, in the brand's pen weights and palette (ink line on white, one Sky field per view).

---

## 7. Open questions for Omar

1. Which of #22 (interactive phone and PDF) and #1 (scroll-built report) should be the centrepiece? Or both, with #1 on `/field`?
2. Are offline (#15), photo time stamps (#25) and find any day (#11) real features at launch? They are marked CONFIRM in `v2/copy.ts`.
3. May the site show a labelled *sample company* map (#4, #29)? Or is any map too close to "watching" (canon 7)?
4. The crew on the wall of days (#12) and on Sent (#14): are both allowed on one page, given "one small block per screen"?
5. Who draws the nine part drawings (#20)? Agents with a Klarable renderer, as on Alunaut's "artist sub-agents" (M5)?

---

## 8. Sources

Primary and verified sources, with strength:

- Tversky, B., Morrison, J. B., and Bétrancourt, M. (2002). Animation: can it facilitate? *IJHCS* 57. https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf. Read in full text; quotes from sections 2, 3.2, 3.3 and 4. **Strong** (review).
- Höffler, T. N. and Leutner, D. (2007). Instructional animation versus static pictures: a meta-analysis. https://www.leibniz-ipn.de/en/research/publications/instructional-animation-versus-static-pictures-a-meta-analysis. Abstract: d = 0.37 overall, 0.40 representational, 0.76 realistic, 1.06 procedural-motor. **Strong.**
- Ploetzner et al., re-analysis and later meta-analyses (g about 0.23). https://link.springer.com/article/10.1007/s11251-021-09541-w. Via c5. **Strong.**
- Rey, G. D. (2012). Seductive details meta-analysis. https://www.fachportal-paedagogik.de/literatur/vollanzeige.html?FId=eric_ej986386. Via c5. **Strong.**
- NN/g, Scrolljacking 101. https://www.nngroup.com/articles/scrolljacking-101/. **Moderate** (qualitative usability research).
- NN/g, The Role of Animation and Motion in UX. https://www.nngroup.com/articles/animation-purpose-ux/. **Practice guidance.**
- NN/g, Trustworthy Design. https://www.nngroup.com/articles/trustworthy-design/. **Moderate.**
- Stanford Web Credibility Project, Guidelines. https://credibility.stanford.edu/guidelines/index.html. **Moderate.**
- Victor, B., Explorable Explanations (with 2024 postscript). https://worrydream.com/ExplorableExplanations/. **Expert essay.**
- Devouring Details (Rauno). https://devouringdetails.com/. The quality bar Omar set (M41, M43). Reference, not evidence.
- Alunaut live site. https://www.alunaut.com.eg/ (fetched 4 Dec 2026).
- Alunaut source, `sadekomar/alunaut` at `9f70428`: `apps/website/src/components/{home,sun-shading,factory,ui}`, `apps/website/scripts/illustrations/GUIDE.md`.
- Alunaut recipe (Omar's 62 messages): `scratchpad/alunaut-recipe.md`.
- Klarable brand: `brand/FINAL.md`, `brand/taste.md`, `brand/canon.md`, `brand/system/mascot-role.md`, `brand/discovery/insights.md`, `brand/platform.md`. Site: `apps/website/src/components/v2/copy.ts`.
