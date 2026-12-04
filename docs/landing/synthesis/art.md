# Art synthesis: what art the Klarable home page uses, where, and how it moves

Synthesis of the three art research files, written 4 Dec 2026:

- `research/art/a1-public-domain.md`: 79 open-licence works checked against holders' own records (66 recommended), with direct image URLs.
- `research/art/a2-art-on-sites.md`: how Granola, Dia, Clay, Mercury and 11 other sites use art; raw HTML counts of 15 homepages; a lab benchmark of grain, video and shaders; a medium-by-medium fit test for Klarable.
- `research/art/a3-motion-craft.md`: a motion rulebook from Emil Kowalski, Rauno Freiberg, Vercel, Apple, W3C and browser vendors, plus an audit of the live code.

All three were read in full. I also read the brand rules they lean on (`brand/FINAL.md`, `brand/taste.md`, `brand/canon.md`, `brand/handoff/photography/README.md`, `brand/handoff/motion/README.md`) and the sibling syntheses `synthesis/taste.md` and `synthesis/benchmarks.md`, so the rulings here agree with them.

Nothing here invents a customer, quote, logo, number or price.

---

## 0. The point first

1. **Klarable's art is its own world, not borrowed museum art.** The wall of daily-report blocks (today is the one Sky block), the paper "before", the report seal and the product itself carry the page. Borrowed art gets one section, and only pieces that show people building or recording the day.
2. **Every piece of art must say "the day is on the record".** NN/g's eyetracking: users "ignore purely decorative images" and stock "pure filler" (re-fetched, Strong finding, no sample size given). Vermeer, Hiroshige and Monet are beautiful and say nothing about site reports, so they are cut.
3. **The best borrowed idea is a short history of the daily report.** A 4,000-year-old Egyptian granary model with scribes counting, an 1846 timesheet of hours, a 1912 photo captioned "made April 4th", then today's Klarable report. One strip, one treatment, real museum captions. It explains the product, honours Egypt as a builder, and gives search engines named, indexable content.
4. **Art leads the open and the close; the middle is product and facts.** About 3 sections lead with art, 3 to 4 have art quietly behind product, 3 have none (dashboard, data safety, FAQ). Every art moment touches real product UI.
5. **One medium, one texture, a small cast reused.** Ink duotone on white, a still print grain baked into the image, clean cuts along mortar lines. No torn paper, no riso misregistration, no animated grain.
6. **Older buyers like richer pages, but not louder ones.** Re-checked in the Reinecke and Gajos paper: people over 50 dislike plain, colourless sites most (Cohen's d = 1.8), and prefer slightly more complex pages, but the sites they rate higher are "more text-heavy and complex, but use less saturated colors". So: real content and calm colour, not big saturated pictures.
7. **Motion on art is small, tied to scroll and ends at rest.** Art may be "lowered into place" (at most 24 px, finished by `cover 40%`). Text and the demo button are on screen at first paint. Nothing overshoots except the crew. Nothing loops. Reduced motion shows the end frame.
8. **Stills, not video or shaders, at launch.** Most premium homepages run on stills (10 of 15 had no video at all). Product demos are live HTML, not video. No WebGL. If Omar wants a living footer, it plays once (the last Sky block lowered and settling) and stops.

---

## 1. How to read the ratings

**Evidence**

- **Omar, recorded**: in a brand file he approved. On taste, this outranks research.
- **Strong**: peer-reviewed study, standards body, browser vendor docs, or measured directly (by a research track or by me).
- **Moderate**: respected practitioner, NN/g qualitative work, or consistent observation across several sites.
- **Weak**: one researcher's judgement.

Research outranks taste on facts (speed, accessibility, law, what users do). Omar outranks research on taste.

**Impact** on Omar's two goals: **High** changes whether a stranger gets it in seconds or whether the page looks world-class; **Medium** changes polish or trust; **Low** is a detail.

### What I re-checked for this synthesis

| Claim | Check | Result |
| --- | --- | --- |
| Reinecke and Gajos, older users and colour/complexity | Read the paper's text (https://www.eecs.harvard.edu/~kgajos/papers/2014/reinecke14visual.pdf) | Holds: d = 1.8 for over-50s vs 0.4 to 1.1 for others; complexity peak 4.5 (41 to 50) and 4.7 (over 50) vs 4.1 to 4.2 for 12 to 40; over-51s peak colourfulness 6.5. Two caveats a2 left out: the older group's favourite sites are "more text-heavy ... less saturated", and the authors say the age effect may be generational. LabintheWild volunteers, 2.4 M ratings, ~40 k people. |
| NN/g, decorative images ignored | Re-fetched https://www.nngroup.com/articles/photos-as-web-content/ | Holds: "ignore purely decorative images", "users ignore stock photos of generic people", "pure filler". 2010 article, last reviewed Aug 2026. One eyetracking study, no sample size given. |
| Met licence flags for the key objects | Queried the Met Collection API for 265154, 545281, 432618, 544649, 291929 | Holds: Hine's *Icarus* is `isPublicDomain: false`; Meketre granary, 1846 hours book, Rekhmire brickmakers and the two bricklayers tintype are `true` (CC0). |
| Comeau's "35% of adults 40+ have vestibular dysfunction" | Tried PubMed; blocked; search budget used up | Not verified. Treat as Moderate (cited by a practitioner, source not opened). |
| Live code findings in a3 section 6 | Grepped `apps/website/src` at commit `136c574` | Still true: `.k-word` on the hero H1, `.k-pop` from `scale(0)`, `.k-stamp` from `scale(1.6)` with a hard-coded `#2D6AA3`. |

Search budget for this run was used up, so no new outside sources were added beyond these checks.

---

## 2. Contradictions, and how I resolve them

### 2.1 How much borrowed museum art?

- **a1:** recommends 12 starter works across the page, including Breitner in the hero, Vermeer for "the owner reads the PDF", Hiroshige for the footer, Hine for manpower.
- **a2:** borrowed oil paintings are a 2024 to 2026 US AI-startup look and fail canon test 3 ("swap the name for any AI startup: does it still fit?"). At most one painting, only of building work.
- **synthesis/benchmarks.md (C10):** "Do not use museum paintings as the main art."
- **Ruling:** borrowed art must pass a **record test**: it shows people building or recording work. Mood pieces fail and are cut (Vermeer, Hiroshige, Monet, Guerin's Chicago, Stieglitz, Pennell's *Hail America*, Cassatt). The survivors go in **one section only**, as a single strip with one treatment (section 5). Not in the hero.
- **Why:** NN/g says decoration is skipped (Strong). Canon test 3 is Omar's (Omar, recorded). a1's own sharpest point, "pair old record with new record", is the one that passes both.

### 2.2 Hero art: borrowed painting, or our own world?

- **a1:** Breitner's *Lunchtime at the Building Site* as hero art panel.
- **a2:** the block on the top course of a duotone wall, beside the phone.
- **synthesis/taste.md:** product carries the meaning, one canonical block carries the feeling.
- **Ruling:** the hero uses only our own world: product (phone report becoming the evening PDF), the wall strip with the Sky block, one alive block. No borrowed art in the hero.
- **Why:** the hero must explain the product in seconds (benchmarks synthesis, NN/g 10-second finding). A Dutch 1897 painting explains nothing to an Egyptian contractor.

### 2.3 Archival worker photos (Hine, Rizzuto)

- **a1:** Hine's *Derrick Worker* for the manpower section, kept away from safety copy.
- **a2:** low fit: no harness, American, offends an HSE manager.
- **Brand:** "No people without helmets on safety claims" (FINAL.md); "people are never the hero ... backs, hands" (photography README).
- **Ruling:** no workers-at-height photos on the launch page. Hine's *Worker Giving High-Signal* is the only one worth keeping in reserve (it is about communication), and only for a later blog or field-notes page.

### 2.4 Pharaonic imagery: Egypt as builders, or a tourist cliché?

- **a1:** the Rekhmire tomb facsimiles and the Meketre model show Egypt as builders and record-keepers, the opposite of Orientalism.
- **a2 and FINAL.md:** no ruins, no religious sites; canon test 10, culturally safe.
- **Tension a1 did not raise:** both come from tombs, and Pharaonic art is also the default tourist and government image of Egypt. An Egyptian owner may read it as kitsch rather than respect.
- **Ruling:** allowed, narrowly. Show objects and scenes of **work** (the granary scribes, brickmakers, masons, a trowel), never temples, gods, hieroglyph-heavy panels or the pyramids. Use at most one Egyptian antiquity on the page. **Ask** Mohammed Shoukry to show the granary model to two or three owners before it ships.

### 2.5 Paintings in colour, photos in duotone?

- **a1:** keep paintings and the Rekhmire facsimiles in colour; tint photos ink-to-white.
- **a2:** one medium, one texture, one cast.
- **Ruling:** inside the history strip, every plate gets the **same** treatment: ink #1D2B45 to white duotone, same frame, same mono caption. That makes a mixed set read as one medium. The optional single painting (2.6), if used, sits elsewhere in full colour as the page's one "culture moment".
- **Licence catch (a1):** a tinted copy of a CC BY-SA image is BY-SA too. Use only CC0 or PD holders (Met, AIC, Rijksmuseum, Cleveland, LoC) for anything tinted, cropped or animated.

### 2.6 Which single painting, if any?

- **a2:** Caillebotte, *The Floor Scrapers*, 1875 (Musée d'Orsay, file from Commons). Risk: bare-chested workers.
- **a1:** Breitner's building sites, Rijksmuseum and Cleveland CC0, holder-confirmed.
- **Ruling:** if Omar wants one, prefer **Breitner, *Building Site in Amsterdam*, c. 1900 (Rijksmuseum SK-A-2977)**: a real site, mud and timber, holder-marked public domain, no bare chests. Optional, not in the hero. **Ask**.

### 2.7 The "footer video"

- **Omar** remembers a Granola footer video.
- **a2:** two separate checks found no video on granola.ai. Clay has one: 60 frames, 4.8 MB, `preload="none"`, desktop only.
- **Brand motion rule:** "Nothing loops except a loader." WCAG 2.2.2: motion over 5 s beside content needs pause, stop or hide.
- **Ruling:** default is a still footer: the wall complete, today's Sky block in place. If Omar wants life there, the last Sky block is **lowered once and settles** when the footer enters view (CSS, not video), then stops. That keeps the brand rule, needs no pause button, and costs no bytes. A video loop only if he asks for one, under a2's budget (section 7). **Ask** Omar whether he meant Clay.

### 2.8 Art drifting on scroll vs "backgrounds never move"

- **Brand motion README:** no parallax.
- **Granola (a2, b1):** art panels drift and settle as you scroll.
- **a3's ruling, which I adopt:** art layers only, travel at most 24 px or 4% of the element, tied to scroll, ending at rest by `animation-range: entry 0% cover 40%`. Never on text. That is "lowered into place", not parallax. NN/g: "Save parallax effects for background or peripheral images" and keep effects in their final state once played (Moderate).

### 2.9 The stamp or seal

- **taste.md:** "Stamp, board, level, letterfolk all killed" as **character** directions (Omar, recorded). The latest commit message reads "stamp off the data".
- **a2:** a Klarable report seal is the best-fitting art medium of all: a report is real when it is stamped and signed.
- **Live code:** a "SENT" stamp on the PDF mock, entering from `scale(1.6)`.
- **Ruling:** the seal is a **graphic device on the PDF only**, never a character, never on data or numbers. One stamp moment on the page. Entrance from scale 1.15, rotate at most 6 degrees, 380 ms, `ease-set`, no bounce (a3). Colour from a token, not a hard-coded hex. Never imitate a ministry, syndicate, bank or government seal (canon 10). **Ask** Omar to approve it as a device.

### 2.10 The crew's plate over busy art

- **FINAL.md:** on busy photos the crew sits on a cream plate.
- **taste.md, 2 Dec:** "no cream" on the website.
- **Ruling:** on the website the plate is white or the neutral grey the site uses for the wall. Rare anyway: the crew should not sit on borrowed art (2.1).

### 2.11 Product demos: video or live HTML?

- **a2:** loops earn bytes when they show the product moving.
- **a3:** demo steps animate in the DOM, 240 ms per field, play once, "Play again" button.
- **Ruling:** live HTML. It is crisp at any size, tiny, indexable (a2 rule 11: words a crawler needs stay in HTML), and respects reduced motion field by field. Video only for something HTML cannot draw.

### 2.12 Shaders

- **a2:** allowed if static, or half resolution at 30 fps, paused off-screen.
- **a3 and brand:** no JS animation library on the landing page; taste.md: no 3D.
- **Ruling:** no shader at launch. A 16 to 33 KB grain tile or grain baked into the image does the same job for free (a2 lab: static grain adds 1 to 6 ms per second of scroll). Revisit only if a texture idea cannot be done with a still.

---

## 3. Findings ranked by evidence and impact

| # | Finding | Evidence | Impact | Source |
| --- | --- | --- | --- | --- |
| 1 | Art that only sets a mood is ignored; art that shows something real is studied. | Strong (finding), method thin | High | NN/g Photos as Web Content (re-fetched) |
| 2 | First impressions form in 17 to 50 ms; low complexity and a familiar layout win. Keep art inside a normal frame: nav, headline, button, product. | Strong | High | Tuch et al., Google Research |
| 3 | Too complex hurts far more than too plain (d = 2.0 vs 0.6). One art piece per screen. | Strong | High | Reinecke and Gajos 2014 (re-checked) |
| 4 | Over-50s dislike plain, colourless pages most (d = 1.8) and like somewhat richer pages, but their favourites are text-heavy with less saturated colour. | Strong, with a generational caveat | High | Reinecke and Gajos 2014 (re-checked) |
| 5 | The pattern on every good art-led site: art carries feeling, product carries meaning, and they touch. No art-only sections. | Strong (seen) | High | Granola, Dia (a2) |
| 6 | Art at the open and close, quiet in the middle; a small reused cast; one medium. | Strong (pattern), Moderate (count) | High | Granola, Dia, Clay (a2); benchmarks synthesis #11 |
| 7 | Our own construction paperwork (seal, paper "before", wall) fits better than any borrowed art and passes canon 3. | Moderate | High | a2 section 4 against canon |
| 8 | The 4,000-year history of recording the day is the clearest "what is Klarable" story borrowed art can tell. | Weak (idea), licences Strong | High | a1 sections 4.4, 4.6, 6 |
| 9 | Hero text that fades in from opacity 0 delays LCP; Chromium skips opacity-0 elements as LCP candidates. | Strong | High | web.dev LCP (a3); live hero still does this |
| 10 | Scrolljacking disorients most users; parallax is ignored or fought. Native scroll only; art drift ends at rest. | Moderate | High | NN/g (a3) |
| 11 | Full-screen animated shaders are the most expensive thing a page can add (60 to 26 fps, 7 fps at retina, software GL). Static grain is free. | Strong (relative), Moderate (absolute) | Medium | a2 lab |
| 12 | Grain inside video destroys compression (0.30 MB clean vs 74.7 MB grained, synthetic noise). Grain goes on top in CSS or in stills. | Strong (measured) | Medium | a2 lab |
| 13 | Most premium homepages run on stills; video shows up where the product moves. | Strong (15 homepages) | Medium | a2 section 3.6 |
| 14 | Anything moving over 5 s beside content needs pause, stop or hide. Parallax is non-essential motion. Fades and colour changes are not "motion". | Strong | Medium | WCAG 2.2.2, 2.3.3 |
| 15 | Settle, don't bounce: start springs at 100% damping; overshoot only when the gesture had momentum. | Moderate | Medium | Apple WWDC18, WWDC23 (a3) |
| 16 | Never animate from scale(0); press at 0.97; proportional values. | Moderate | Medium | Emil, Rauno (a3) |
| 17 | Credit lines are design: a mono caption with title, maker, year, holder, licence. | Moderate | Medium | Dia (a2); a1 section 6 |
| 18 | Real titles, artists and dates in alt text and captions make borrowed art indexable; images never carry words a crawler needs. | Weak to Moderate | Medium | a1, a2 rule 11 |
| 19 | Granola's art files are 18 to 234 KB; print texture hides compression. | Strong (measured) | Low | a2 section 3.1 |
| 20 | AVIF at 1600 px: 119 KB vs WebP 146 KB vs JPEG 273 KB for one painting. | Strong (one image) | Low | a2 section 4.1 |

---

## 4. The art system for the home page

### 4.1 The cast (reused, nothing else)

1. **The wall.** A running-bond strip of blocks, one per day, today the one Sky block. Drawn in code (crisp, tiny, animatable), with an optional duotone photo of real block or brick as its ground in the hero and the close, cut clean along a course line (Granola's rock-art move made ours).
2. **The paper "before".** A real photographed still life: a carbon-copy site diary with a few hand-written lines (invented: "pour slab B3 tomorrow, 7 am"), a phone full of WhatsApp photos, an Excel printout. Shot for real, on white, as objects. Never as page ground (white rule).
3. **The seal.** Klarable's own report seal: date and report number in Plex Mono, a signature line, ink texture by mask. On the PDF only.
4. **The history strip.** Four archive plates ending in the live product (section 5).
5. **The block.** The canonical crew member, one at a time, at real moments (taste synthesis).
6. **One engraved line plate** of a tool (trowel, plumb bob, level) as SVG line art, beside the founders. Commission it (6.3) rather than borrow it.
7. Optional: **one Breitner painting** (2.6). Optional: **the footer settle** (2.7).

### 4.2 Section map

| # | Section | Art role | What |
| --- | --- | --- | --- |
| 1 | Hero | **Lead** | Phone report becoming the evening PDF; the wall strip under it, Sky block landing last; one alive block. Text at first paint. |
| 2 | The problem: paper, WhatsApp, Excel | **Lead** | The paper still life beside the clean phone screen. One picture, before and after. |
| 3 | How it works on the phone | Ground | Faint setting-out grid under live product UI. |
| 4 | The owner's evening PDF | Ground | The PDF with the seal pressed once. Optional: the PDF opens with the day's site photo (6.1, idea 4). |
| 5 | People have always recorded the day | **Lead** (borrowed) | The history strip (section 5). |
| 6 | The dashboard | None | Product only. Crew never on the owner dashboard. |
| 7 | Built for Egypt and the Gulf | Ground | One duotone site photo from the interim set (Luxor frame r13-01 or Cairo blocks r13-02), later the Cairo shoot. |
| 8 | Data safety | None | Live UI, like Dia's privacy toggles. |
| 9 | Who is behind it | Ground | The engraved line plate. Founders' real names, no invented proof. |
| 10 | FAQ | None | Text, for people and search. |
| 11 | Book a demo + footer | **Lead** | The wall complete, today's Sky block in place; optional single settle. |

Result: 4 lead (one of them borrowed), 4 ground, 3 none. If the page is cut to 9 to 10 sections, the history strip is the first candidate to fold into section 2 as a single plate (the 1846 timesheet next to the phone).

### 4.3 How art meets product

- Every lead view has real UI or the real PDF in it, touching or overlapping the art.
- The product is the biggest thing in the hero; the art is ground, never a second hero.
- Art never carries words. Headline, claims and labels are live HTML.

---

## 5. The history strip, specified

**Line (draft, for the copy track):** "People have always written down the day. Now it takes two minutes."

| Plate | Work | Holder, licence | Why |
| --- | --- | --- | --- |
| 1 | *Model of a Granary with Scribes*, tomb of Meketre, c. 1981 to 1975 BCE (or its scribes detail, Met 685330) | Met 545281, CC0 (API re-checked) | Men carry sacks, scribes write the count. A daily report in wood. |
| 2 | Jules-Edmond-Charles Lachaise, *Interior Decorator's Account Book of Hours Spent*, 1846 | Met 432618, CC0 (re-checked) | A hand-written daily log of hours by job. |
| 3 | *Woolworth bldg. ironwork, made April 4th, 1912* | LoC 90715771, no known restrictions | A dated progress photo: exactly what a site photo in a report is. |
| 4 | Today's Klarable report, live HTML | ours | Same frame, same caption style: "Villa 12, Block C. 4 Dec 2026, 18:04." Invented site. |

Alternates, all holder-checked in a1: Delamotte, *Progress of the Crystal Palace at Sydenham*, 1854 (Met 269618); Fox Talbot, *Scott Monument ... nearly finished*, 1844 (Cleveland 1987.23); cuneiform tablet listing builders, c. 1758 BCE (Met 322452); Rekhmire *Brickmakers* (Met 544649).

Rules for the strip:

- Same frame, same ink duotone, same width rhythm, a mono caption under each: title, maker, date, holder, "public domain".
- Plates reveal once with `clip-path: inset()` from bottom to top, like a course rising, 560 to 800 ms, `ease-lay`, staggered at most 120 ms. Reduced motion: all visible.
- On phones the strip stacks vertically; no horizontal scroll strip (benchmarks ruled it out).
- Alt text uses the real title, maker and date. Captions are visible text.
- Hosted on our CDN at 1600 px AVIF, 50 to 250 KB each, with width and height set. Never hotlink museum masters.
- **Ask** Shoukry about plate 1 (2.4). If it fails, start at plate 2 and use the cuneiform builders' list or Delamotte instead.

---

## 6. Ideas, ranked

### 6.1 Build now

1. **The wall as the record (High).** Hero strip, footer complete. Already the brand's best idea and missing from the live site (taste synthesis). Each block a report, today Sky.
2. **The paper still life against the phone (High).** One photo tells the problem section. Shoot it in an afternoon; invented content only.
3. **The history strip (High, needs one Ask).** Section 5.
4. **The seal on the evening PDF (Medium-High, needs Omar's yes).** One press moment.
5. **Credits page `/credits` (Medium).** Every work, holder link, licence, date downloaded. Shows craft, protects us if a status changes (a1 found *Icarus* flipped to not-PD).
6. **Clip-path course-rise reveal for every image (Medium).** One reveal style across the page, in the builder's direction.
7. **Day progress line (Medium).** A thin line from 7 am to the 6 pm PDF along the how-it-works story, drawn with `scaleY` on a `view()` timeline, `ease-draw` in keyframes.
8. **Grain baked into stills (Low cost, Medium polish).** One fine print grain, same on every piece.

### 6.2 Product ideas worth testing

9. **The evening PDF opens with the day's best site photo** as a full-width plate with a mono caption and the seal at the bottom (a2 10.3). Then the page's art is literally the product's art. Needs Omar's product yes.

### 6.3 With 10x resources

10. **Commission a named Egyptian illustrator or engraver** for the tool plate, the paper still life's hand-written notes and a small set of line drawings of trades (masonry, MEP, aluminum facades, rental equipment). Credit and film the making, Dia-style. This is the benchmarks synthesis's preferred move and the strongest answer to canon test 3. Brief: line art in ink, engineered precision, no Pharaonic motifs.
11. **Cairo shoot plus one Gulf day** (Dubai or Riyadh). Open collections have almost no non-Orientalist Gulf material (a1). Backs and hands, helmets on, private invented sites.
12. **Write to AUC Rare Books (RBSCL) for Hassan Fathy drawings** at high resolution. A genuinely Egyptian, world-class builder's drawing for the founders or "Built for Egypt" section. Credit line required.
13. **One pass of NYPL and the Qatar Digital Library APIs** for dated progress photos and 1930s to 50s Gulf building photos with open status. a1 could not reach them.
14. **Archive proof of licence:** save each master with its record page as PDF on the day it is used (a1 7.5).

---

## 7. Motion, performance and accessibility rules for art

### 7.1 Motion

1. Art moves less than UI. Photos never Ken Burns.
2. Art may be lowered into place on scroll: at most 24 px or 4%, `linear` timeline, eased keyframes (`ease-lay`), range `entry 0% cover 40%`, inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Write `animation-timeline` after the `animation` shorthand.
3. Content (text, cards, CTA) reveals once (IntersectionObserver now, `timeline-trigger` when broad), 8 px, 420 ms, `ease-set`, stagger 40 ms, max 6 items.
4. Hero headline, subline and demo button at full opacity in the first paint. Total hero settle under 600 ms.
5. Only transform, opacity and clip-path animate on scroll. No SVG `d` or layout properties.
6. Never from scale(0). Stamp from 1.15. Nothing overshoots except the crew.
7. One idea per screen: each scroll beat changes one thing.
8. On phones: half the travel; drop any effect needing more than one viewport of runway.
9. No scroll-snap, no smooth-scroll library, no pinned area with text, nothing pinned longer than about 1.5 viewports.

### 7.2 Performance budget

| Item | Budget | Source |
| --- | --- | --- |
| Hero image or poster | 250 KB or less, AVIF | photography README; a2 |
| Each art piece | 50 to 250 KB AVIF at 1600 px | a2 measured Granola range |
| Grain | 16 to 33 KB PNG tile, or baked in | a2 lab; Arc |
| Video | none at launch; if ever: desktop only, lazy, poster, 1.5 MB or less | a2 (Weak numbers set against Clay, Mercury) |
| Shader | none | 2.12 |
| Field targets | LCP under 2.5 s, CLS under 0.1, INP under 200 ms, p75 mobile | web.dev |

### 7.3 Accessibility

- Reduced motion keeps fades up to 240 ms and colour changes; removes all travel, scale, rotate, staggers, scroll-linked art (end frame shown), stamp travel and crew springs. JS reads `matchMedia` and listens for `change`.
- Any automatic motion over 5 s gets a pause control, or stops on its own before 5 s (preferred).
- Decorative images get empty alt; borrowed art gets its real title, maker and date.
- Test with DevTools reduced-motion emulation, a mid-range Android at 4x CPU throttle, iPhone Low Power Mode and macOS Safari. If an art effect drops frames there, remove it.

---

## 8. The rulebook (checkable)

1. Every art piece says "the day is on the record". If you cannot say how, cut it.
2. Borrowed art shows people building or recording work. No mood pieces.
3. Borrowed art lives in one section, in one treatment. Never in the hero.
4. Every lead art view contains real product UI or the real PDF.
5. One art piece per screen.
6. Nav, headline, button and product stay where visitors expect them.
7. One medium (ink duotone on white), one still grain, clean cuts along mortar lines.
8. Only CC0 or PD holders for anything tinted, cropped or animated. CC BY-SA stays untouched or is not used.
9. Every borrowed piece has a visible mono caption and a line on `/credits`.
10. No Orientalist paintings, ruins, temples, mosques, churches, state, army or flag imagery. At most one Egyptian antiquity, showing work.
11. No workers at height without protection; no person as the hero; backs and hands.
12. No AI-generated images anywhere.
13. No cream: paper appears as objects on white; plates are white or neutral grey.
14. No torn edges, cracks, scratches or misregistration (canon 6).
15. No imitation of official seals, crests or ministry stamps.
16. Text and CTA never animate in; art may.
17. Art motion is small, scroll-tied, ends at rest by `cover 40%`, never on text.
18. Nothing loops. A one-time settle is the most the footer gets without Omar asking.
19. No grain inside video, no shader, nothing 3D.
20. Saturation stays calm: duotone ink and Sky, not full-colour art walls (Reinecke and Gajos, older users).

---

## 9. Fixes to the live code that touch art and motion

From a3 section 6, still true at commit `136c574`:

| Where | Problem | Fix |
| --- | --- | --- |
| `components/v2/hero.tsx:85`, `app/globals.css:90-92` | Hero H1 word-by-word reveal (900 ms, 60 ms stagger); subline and CTA delayed to about 660 ms. Hurts LCP, breaks "no word reveals". | Remove `.k-word` and `.k-fade-up` from hero text and CTA. Animate art only. |
| `app/globals.css:82-87` | `.k-pop` scales props from `scale(0)` and overshoots. | Start at 0.94 with opacity 0, `ease-set`, no overshoot keyframe. |
| `app/globals.css:106-107`, `components/v2/pdf.tsx:72` | `.k-stamp` from `scale(1.6) rotate(-12deg)`; colour hard-coded `#2D6AA3`. | From 1.15; rotate within 6 degrees; colour from a token. |
| `app/globals.css` (several) | Raw durations and curves outside tokens. | Map to `--duration-*` and `--ease-*`. |
| `crew/live-block.tsx`, `crew3/stage.tsx` | Reduced motion read once, no `change` listener. | Add the listener. |
| All scroll motion | No art layer tied to scroll yet. | Add `.k-art-lower` for art panels only (7.1 rule 2). |

---

## 10. Open questions

For Omar:

1. Is a Klarable report seal welcome as a single graphic moment on the PDF, given "stamp" was killed as a character?
2. The history strip ("people have always written down the day"): yes, or fold it into one plate in the problem section?
3. One Breitner building-site painting as a quiet culture moment, or no paintings at all?
4. Was the footer video Clay's? Is a single settle of the last Sky block enough?
5. Budget for a commissioned Egyptian illustrator and a Gulf shoot day?

For Mohammed Shoukry:

6. Does the Meketre granary model read as respect for Egyptian builders, or as tourist kitsch, to two or three real owners?
7. Do Egyptian and Gulf firms stamp daily reports or approvals? (a2 marks this Weak.)

---

## 11. Gaps

- No user testing of any art choice; every fit grade is judgement checked against Omar's rules.
- Lab performance numbers come from one run in headless Chrome with software WebGL; no real phones.
- Gulf imagery is still missing from open collections.
- NYPL, Qatar Digital Library and the AUC Fathy archive were not reached by a1.
- Comeau's vestibular statistic was not verified (search budget used up).

---

## Sources

Research files: `docs/landing/research/art/a1-public-domain.md`, `a2-art-on-sites.md`, `a3-motion-craft.md`, and every source listed in them.

Re-checked for this synthesis (4 Dec 2026):

- Reinecke, K. and Gajos, K. Z. (2014). Quantifying Visual Preferences Around the World. CHI '14. https://www.eecs.harvard.edu/~kgajos/papers/2014/reinecke14visual.pdf
- NN/g, Photos as Web Content (2010, reviewed 2026). https://www.nngroup.com/articles/photos-as-web-content/
- The Met Collection API, objects 265154, 545281, 432618, 544649, 291929. https://collectionapi.metmuseum.org/public/collection/v1/objects/{id}

Load-bearing sources carried from the research files:

- Tuch, A. et al. The role of visual complexity and prototypicality regarding first impression of websites. Google Research. https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/
- W3C, Understanding SC 2.2.2 Pause, Stop, Hide. https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- W3C, Understanding SC 2.3.3 Animation from Interactions. https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- web.dev, Largest Contentful Paint. https://web.dev/articles/lcp
- NN/g, Scrolljacking 101. https://www.nngroup.com/articles/scrolljacking-101/
- NN/g, What Parallax Lacks. https://www.nngroup.com/articles/parallax-usability/
- Apple, WWDC18 Designing Fluid Interfaces. https://developer.apple.com/videos/play/wwdc2018/803/
- Apple, WWDC23 Animate with springs. https://developer.apple.com/videos/play/wwdc2023/10158/
- Emil Kowalski, The Magic of Clip Path. https://emilkowal.ski/ui/the-magic-of-clip-path
- MDN, CSS scroll-driven animations. https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
- Matt Perry, Web animation performance tier list. https://motion.dev/blog/web-animation-performance-tier-list
- Ragged Edge, Granola case study. https://raggededge.com/partnerships/granola
- Rijksmuseum data policy. https://data.rijksmuseum.nl/policy
- Wikimedia Commons, Reuse of PD-Art photographs. https://commons.wikimedia.org/wiki/Commons:Reuse_of_PD-Art_photographs
