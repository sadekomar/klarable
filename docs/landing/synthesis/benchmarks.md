# Synthesis: the benchmarks cluster

What 11 benchmark files say about how the Klarable home page should look,
read, move and prove itself. Contradictions resolved, findings ranked by
evidence and impact, then concrete rules, a section plan, specs and ideas.

Written 4 Dec 2026. Inputs, all read in full:

| File | Covers |
| --- | --- |
| `research/benchmarks/b1-granola.md` | granola.ai teardown (live page, shipped CSS and JS, Sam Stephenson's launch post, Ragged Edge case study) |
| `research/benchmarks/b2-dia-arc.md` | Dia and Arc (live pages, Browser Company essays, Morning Brief paintings traced to NGA) |
| `research/benchmarks/b3-linear-attio-raycast.md` | Linear, Attio, Raycast, Vercel (computed styles, filmed heroes, lab timings) |
| `research/benchmarks/b4-fintech.md` | Ramp, Mercury, Stripe, Brex (homepages, demo pages, llms.txt) |
| `research/benchmarks/b5-craft-sites.md` | family.co, Devouring Details, Interfaces, Emil Kowalski, Rauno, Paco, DialKit (CSS counts, authors' essays) |
| `research/benchmarks/b6-trades-industrial.md` | ServiceTitan, Jobber, Housecall Pro, Samsara, Motive, Flock, Anduril, Hadrian, Formlabs, Bedrock, Canvas |
| `research/benchmarks/b7-awards-2025-26.md` | 15 gallery picks of 2026 (incident.io, Tines, Rulebase, Telli, Fibery and others) |
| `research/benchmarks/b8-mascots-characters.md` | Character brands (Grok Bot, Aave, Phantom, Family, Duolingo, Discord, GitHub, Mailchimp, Notion) plus 17 research findings |
| `research/benchmarks/g7-pretraction-launch-pages.md` | 13 crafted B2B companies before proof (archived pages on Arquivo.pt) |
| `research/benchmarks/g16-granola-pretraction-craft.md` | The decisions behind the craft at Granola, Linear, Raycast, Attio, Ramp |
| `research/benchmarks/g23-construction-pretraction-pages.md` | PlanGrid, Raken, Fieldwire, Buildertrend, Fonn, tested against G7's 12 patterns |

Brand rules checked against: `brand/FINAL.md`, `brand/taste.md` (2 Dec
website decisions), `docs/landing/research/taste/t3-brand-concept.md`
section 5 (the nine-section plan). I also fetched klarable.com on 4 Dec to
confirm the current state (see section 9).

---

## 0. How much weight this can carry

Read this before the findings.

- **What the cluster is.** About 70 live sites captured by headless Chrome
  or raw HTML on 4 Dec 2026, about 20 archived pages from Arquivo.pt, about
  60 first-party essays and launch posts, and about 30 research sources
  (NN/g, peer-reviewed papers, Google Search Central, WCAG, Stanford Web
  Credibility).
- **Shared limits.** Every track ran after the workflow's web-search budget
  was spent. So no designer interviews, no agency write-ups found by search,
  no press. The Wayback Machine refused every track, so the true
  pre-traction pages of Linear 2019, Ramp 2020, Raycast 2020, Granola 2024,
  Raken 2015 and Fieldwire 2014 were never read. Nobody watched motion on a
  real phone; motion is read from CSS and filmed frames.
- **The core caveat.** Benchmarks tell us what good companies *do*. Almost
  none publish test results. So "they do X" is strong evidence of practice
  and weak evidence that X lifts demo bookings. Where a finding also has
  research behind it (NN/g eye-tracking, Tuch 2012, meta-analyses), I rate
  it higher.
- **Evidence scale used here.**
  - **A**: research (peer-reviewed, large NN/g studies, Google or W3C
    documentation) agrees with the benchmark practice.
  - **B**: consistent practice across many benchmarks (roughly 5 or more,
    in more than one file), or one strong first-party account of a decision.
  - **C**: a few benchmarks, or one file's reasoning.
  - **D**: an idea, untested anywhere, or my inference.
- **Impact** is my call for the Klarable home page against Omar's two
  goals: (1) look reputable and crafted, (2) a stranger understands in
  seconds, and the page gets indexed and recommended.

---

## 1. The answer in fifteen lines

1. **Every benchmark that works for a new name says what it is in the H1
   and shows the real product right under it.** Slogan heroes only work for
   famous brands. Construction pages put "construction" in the first line
   every time. Keep the literal H1. (A)
2. **The product is the hero picture, and Klarable's product output is
   already beautiful: the evening PDF.** Dia sells the Morning Brief, Ramp
   and Brex centre the card, Granola shows rough notes turning clean. Ours
   is rough site entries turning into a clean, signed report. (B)
3. **Build product mocks in live HTML with specific, invented, labelled
   data, dated today.** Sharp, animatable, crawlable, and the date makes a
   static page feel alive without inventing anything. (A for HTML text, B
   for the rest)
4. **One ownable art device, used at the open and the close, quiet in the
   middle.** For us: the running-bond wall with one Sky block for today.
   Never mix in stock, 3D, gradients or category clichés. (B)
5. **The crew leads the feeling, the product leads the meaning.** The best
   character model is Grok Bot: characters inside the product, carrying
   each site's state. Not Family's flank. Four or five crew moments, one big
   celebration (Sent). (A for the research, B for practice)
6. **Real founders' faces, not blocks.** With no customers, the founders are
   the strongest trust cue. Construction pages framed founders by site
   background; say who answers the demo email. (A)
7. **Write trust as rules the product keeps, in the field's terms:**
   signal, training time, cost creep, who sees the data. Only rules that are
   true today. (B)
8. **Speak to two people: the engineer who fills it and the owner who reads
   it.** Raken, PlanGrid and Fieldwire all did this, and Raken's founder says
   adoption is won or lost with the field user. (B)
9. **One CTA label everywhere ("Book a 30-minute demo"), a low-risk second
   door ("See a sample report"), and a line on what happens next.** No
   construction page said what happens next; that gap is ours to take. (B)
10. **Fill the proof slots with honest substitutes now and leave a designed
    empty slot for the first pilot quote.** Never a logo wall, rating,
    counter or "trusted by" line with nothing behind it. (A for the no-fake
    rule)
11. **Native scroll only. Scroll-linked effects are fine; scroll hijacking
    is not.** All content must be visible with no scrolling or JavaScript.
    (A)
12. **Motion is short, one-off and means a state change.** UI under 300 ms,
    entrances 400 to 600 ms, hero sequence done by about 2 s (crew story
    under 8 s, then rest). Full reduced-motion support. (A/B)
13. **Restraint reads as premium.** One family plus mono, five to seven type
    sizes, one accent with a fixed meaning (Sky = today), hairlines over
    boxes, fast first paint, CLS 0. (B)
14. **The machine layer is part of the craft.** One H1, a keyword title,
    canonical, Organization and SoftwareApplication JSON-LD with real
    founders and no ratings, real numbers in the HTML (never counters from
    0), alt text that says what an image means, a generated `llms.txt`.
    klarable.com has none of the first five today. (A for most, D for
    llms.txt effect)
15. **Lock the message before the art, then time-box the build.** Granola
    kept its H1 and demo through a full rebrand; Ramp chased
    "message-market fit" first; Linear redesigned in about six weeks with a
    cut list. Klarable must pay for craft up front (its buyer cannot try it
    free), but must not let an art idea reopen the headline. (B)

---

## 2. Contradictions, resolved

The files disagree in places, mostly because some were written before
Omar's 2 Dec website decisions, or because they looked at different kinds
of company. Here is each conflict and the call.

| # | Conflict | Who says what | Resolution | Why |
| --- | --- | --- | --- | --- |
| C1 | **Cream or white ground** | B1, B3, B6, B7 recommend cream #F8F2E8 (cream cards, cream labels, "cream on trend"). B2, B5 use white. | **White, no cream on the website.** Read every "cream" in B1/B3/B6/B7 as "white" and every "cream label" as "white label". Bedrock's warmth lesson still holds: get warmth from photos, the crew's concrete and the copy, not the ground. | taste.md, 2 Dec: "use white background please" and "no cream" on the website, overriding FINAL.md there. |
| C2 | **Crew leads or supports** | FINAL.md and mascot-role.md: supporting, never above the fold. taste.md 2 Dec: "the character leads the website" (Aave, Grok Bot). B8, GitHub's rules, NN/g tone study: characters must not explain or sell. | **The crew leads the feeling; words and product carry the meaning.** The crew is the most alive thing in the hero because it acts out the product's state (Grok Bot), not because it flanks the headline (Family). | This satisfies both Omar's 30 Nov "professional first, playful second" and his 2 Dec "character leads". Research: faces help when part of the explanation (Brom 2018, d about 0.3) and cost message recall when beside it (Garretson and Burton 2005). |
| C3 | **Crew on the owner view** | FINAL.md: never on the owner dashboard. T3 section 4: Chaser hops onto the owner panel. B8: allow blocks as site-status avatars with text labels, never on numbers. The live site puts a block on top of the dashboard mock. | **Needs Omar's call.** Recommendation: crew blocks allowed only as status avatars for each site row (sent, in progress, late, closed), each with a text label beside it, never touching a figure. Remove the block standing on the dashboard today. | Keeps the "no faces on numbers" intent; Grok Bot shows state avatars work at row scale. |
| C4 | **What the hero object is** | T3: the wall plus the Closer. B8: owner's evening card with crew as site avatars, plus a glyph in the H1. B1/G16: rough engineer entries turning into a clean report (Granola's black and grey). B4: the PDF on the owner's phone with process cards orbiting. B3: phone plus PDF in HTML, crew as the brand moment. B6: real engineer photo plus a floating card. G23: field screen and office screen together. | **One composition that merges them:** left, the H1 (optional single inline crew glyph), two-audience subhead, CTA, second door. Right (below on phone), **the phone on site and the owner's evening view side by side**: the engineer's rough entries become clean report lines (colour rule: what was typed in ink at reduced weight, what Klarable formatted in full ink), the report is "sent", and the owner view shows "4 of 5 sites sent" with crew blocks as site avatars. The wall runs as a low strip under the product, its Sky block landing last. The photo-plus-card composition moves to section 2 or the "real sites" section, once the Cairo shoot exists. | Every benchmark that works for a new name shows product in the first screen (B3, B7, B8, G7, G23). Construction pages show field and office together (G23). The colour rule is Granola's proven device and costs nothing. The photo needs a shoot that has not happened. |
| C5 | **Sticky and scroll-scrubbed sections** | B1: Granola pins its hero for 200vh and scrubs art on scroll. B3: "Do not take scroll-scrubbed long sequences and pinned sections that lock the scroll." B5: Rauno's horizontal scroll strip, rejected. | **Allowed:** native CSS scroll timelines tied to scroll position, `position: sticky` rails, a short pinned runway (no more than about one extra viewport) whose content is fully readable at every point. **Not allowed:** anything that changes scroll speed or direction, horizontal motion on a vertical gesture, smooth-scroll libraries, content that only appears when scrolled. | Granola's "pin" is not hijacking: scroll speed stays native and nothing is hidden behind the motion. NN/g's scrolljacking finding is about altering the scroll itself, worst on mobile and with text. B7 shows scroll-driven pages capture blank for crawlers and link previews. |
| C6 | **Page length** | Granola about 16 screens, Attio 20, Raycast 18, Linear 11, Vercel 7. B3 says 7 to 11. T3 has 9 sections. | **About 10 to 12 desktop screens, nine sections, with the full message in the first two screens.** Cut "The record" first and move "Meet the crew" off the home page second if the page runs long (G16). | NN/g: 57% of viewing time above the fold, 74% in the first two screens (Fessenden 2018, 120 people). Long pages are fine only if the top carries the message. |
| C7 | **Slogan H1 or literal H1** | B6 (Samsara) and B7 (Waabi) show a brand-line H1 can work if title and subhead carry the category. B4, B7, G7, G23, NN/g: literal. | **Literal H1. "Built one day at a time." is a section title, not the H1.** If the H1 does not contain "construction", the subhead's first words must. | Every brand-line H1 in the set belongs to a known brand. NN/g's tagline tests (would a competitor say it? would anyone claim the opposite?) and its first homepage guideline. Construction pages say the trade in line one. |
| C8 | **Email field in the hero** | B3 (Attio mobile "Send me a demo"), B7 (HappyRobot, Equals) like an email-plus-button. B4: do not copy "Get started" email capture. | **Not now.** A mailto "Book a 30-minute demo" button until a form backend exists. Later, an email (or WhatsApp) field glued to "Send me a demo" is fine, because it requests a demo, not a sign-up. Never a "Get started" box. | B4's objection is to self-serve sign-up promises that Klarable cannot keep. A demo request is honest. |
| C9 | **Phone number in the header** | B6 and G23: trades and construction pages all show a phone. Klarable has no staffed line. | **Email now, WhatsApp when staffed.** Under the CTA: "or email contact@klarable.com". Tag WhatsApp "coming" only if it is coming. | G23 N2: high that construction pages do it, no evidence it lifts bookings. Never publish an unstaffed number. |
| C10 | **Public-domain paintings or commissioned art** | B2: Dia's NGA paintings are the most transferable idea for a daily report. B2 also warns: Western paintings of Egyptian building work are often Orientalist. | **Do not use museum paintings as the main art.** If at all, one quiet editorial role (a field-notes cover, the 404). The stronger move is Dia's second source: commissioned, hand-made art by a named Egyptian artist, credited and filmed. Our main art stays wall, crew, real site photos. | Cultural safety (canon test 10), and "nothing that looks generated". Dia's lesson that transfers is "the product's output is the hero" and "credit every image", not the paintings themselves. See also `research/art/a1-public-domain.md`. |
| C11 | **Add a serif?** | Granola (Quadrant), Dia (Exposure), Attio (Tiempos for quotes), six of fifteen gallery picks. | **No. IBM Plex Sans and Mono only.** Get voice from size, weight contrast and tight leading. | FINAL.md fixes Plex. Every file that raised it reached the same answer. |
| C12 | **Motion durations** | Current site: word reveals 700 to 900 ms. B3: 500 to 600 ms. B5: entrances 400 to 600 ms, Interfaces' 800 ms as a ceiling. T3 tokens: `duration-lay` 420 ms. | **Entrances 400 to 600 ms (keep the 420 ms lay token), UI 150 to 300 ms, exits about 200 ms.** Shorten the H1 word reveal to about 500 ms total or drop it (the H1 should be readable at first paint). | NN/g: 100 to 400 ms, 400 ms already slow for UI; Raycast and Attio cluster at 150 to 300 ms; Emil Kowalski: UI under 300 ms, marketing sites can be freer. |
| C13 | **Three "live" ideas** | B5: date the sample data today (Family). B4: a live local-time strip ("Thursday, 17:40 in Cairo. Reports are due by 18:00"). B6: Hadrian-style live clocks for Cairo, Riyadh, Dubai. | **One live element, not three.** Every mock shows today's date and the right work week; one small line under the hero states today's site day in the visitor's market. Skip a header clock row. | All three express the same truth (we know your work week). Three tickers would be noise. Family's dated sample data is the strongest, because it sits inside the product. |
| C14 | **When the proof slot appears** | B1 and B3: leave space for a logo wall later. G23: reserve a slot under the hero, but do not ship it until a named quote exists. | **Design the slot now, ship it empty-free.** No visible empty box. When the first named quote arrives (role, firm type, size and place, with permission), it goes under the hero; one more above the closing CTA. | No placeholders (G7 pattern 12). Dive Club: 3 to 5 well-placed quotes beat a wall. |
| C15 | **Craft first or later** | Granola shipped a plain brand and invested in craft after traction. | **Craft first for Klarable.** | G7, G16 and G23 agree: Granola's buyer could try it free in minutes; a contractor cannot roll out daily reports alone, so the page must carry more trust. |
| C16 | **Two-tone headlines and the grey** | B3 and B7 recommend two-tone headings. B3 notes the site's `stone-600` #8C8C87 is 3.4:1 on white. | **Use two-tone only at large sizes, or use a darker grey** (about #6B6B66, 5.4:1) for any grey continuation at body size. | WCAG contrast: 3:1 passes only for large text. |
| C17 | **mascot-role.md says no hero crew** | B5 and B8 flag it as stale after taste.md 2 Dec. | **Update mascot-role.md** to record the website override and the crew budget below, so the next agent does not undo Omar's call. | Housekeeping; conflicting rule files cause regressions. |
| C18 | **"Chaser" as a public role name** | T3 names the crew's roles. B8: "Chaser" reads against the anti-surveillance stance; roles are invisible today anyway. | **Keep names internal, or rename before they go public.** If roles show, each crew member stands next to the report part it stands for. | brand/platform.md rules out chase-the-worker features; insights.md lists fear of surveillance. |

---

## 3. Findings, ranked by evidence and impact

Tier 1 is "do or the page fails a goal". Tier 2 is "do, it makes the page
memorable and credible". Tier 3 is "do later or test first".

### Tier 1

| # | Finding | Evidence | Impact | Where it comes from |
| --- | --- | --- | --- | --- |
| 1 | **A stranger must get "daily site reports for construction" from the first screen.** H1 in plain words, category word in H1 or first words of subhead, product visible, demo button visible. | A | Very high (goal 2) | NN/g scrolling and attention (57%/74%), NN/g homepage guideline 1, NN/g tagline tests; B6, B7, G7 (13 of 13 name the job in under eight words), G23 (every construction H1 says construction) |
| 2 | **Show the real product right under the H1, inside the first screen and a half.** For construction: field screen and office screen together. | A | Very high | Tuch 2012 (prototypical, low complexity wins 17 to 50 ms); NN/g "show real content"; B3 (4 of 4), B8 (5 of 6 character brands show product first), G23 |
| 3 | **Product mocks as live, server-rendered HTML with specific invented data, labelled as sample.** Mono times and IDs, believable trades and quantities, invented private sites. | A | High (both goals) | Google JavaScript SEO basics (SSR, not all bots run JS); B2 (Arc's HTML mocks), B3 (4 of 4), B4, B7 (Rulebase), G7 (Raycast 2021). Labelling: B2 (Dia's "SAMPLE REPORT"), FINAL.md |
| 4 | **Never fake proof; use honest substitutes in the same slots.** Sample PDF to open, founders with faces and roles, rules the product keeps, what happens after booking, domain specifics (work weeks, offline, Arabic names in sample data). | A | Very high (goal 1, and risk) | Stanford credibility guideline 4; NN/g trustworthiness (users discount on-site testimonials anyway); every file. |
| 5 | **Founders on the page as real people, framed by site background and as the people who answer.** | A | High | Stanford ("show the people behind the site"); B8 (founders as blocks removes the strongest cue); G7 (Superhuman, Mercury); G23 (founders' site background led construction press; "you'll talk to us, not a sales team") |
| 6 | **Crew as product state, not decoration.** Status avatars inside the owner view; one inline glyph at most; full cast once at the end; resting gaze toward the H1, card or CTA; no props. | A/B | Very high (Omar's top taste call plus goal 2) | B8 R1 (Brom meta-analysis), R4 (Garretson and Burton), R5 (Cerf: faces 16.6x chance), R6 (averted gaze lifts message memory), R14 (prominence drives credibility); Grok Bot essay; GitHub mascot rules |
| 7 | **Scroll stays native; content visible without scrolling or JS; reduced motion shows end states.** | A | High (risk and craft) | NN/g scrolljacking; WCAG 2.3.3 and 2.2.2; B1 (Granola's `@supports` fallbacks), B3 (none of four hijack), B7 (blank captures) |
| 8 | **One CTA label, repeated in nav, hero, after the PDF and in the finale; second door "See a sample report"; line on what happens next.** | B | High | B4 (Mercury "Open account" x4, Ramp's demo page), B6 (3.8, Flock's three spellings as a warning), G23 (pattern 7 changes: construction pages always add a low-risk door), B7 (Telli's try-first hero) |
| 9 | **Machine layer: one H1, keyword title, canonical, JSON-LD (Organization with founders, SoftwareApplication, no ratings), real numbers in HTML, meaningful alt text.** | A | High (goal 2, indexing) | Google title links doc; B3, B4, B5, B7 (21 sites: one H1, 20 canonical); B7 throxy "0 meetings" and G23 Buildertrend "99999999999" |

### Tier 2

| # | Finding | Evidence | Impact | Where it comes from |
| --- | --- | --- | --- | --- |
| 10 | **Rough input to clean output, with a colour rule.** The engineer's shorthand ("42 workrs", "excavtr idle 2h") becomes clean report lines. Typed-on-site in lighter ink, Klarable-formatted in full ink. | B | High (explains the product in 6 seconds) | B1, G16 (Granola kept this device through its rebrand; "everything from you is in black, everything else is in gray") |
| 11 | **One art device at the open and the close, quiet in the middle, one texture language.** | B | High (goal 1) | B1 (Granola), B3 (Raycast red glass hero and footer), B5 (every craft site has exactly one device), B6 (hard-tech: one field, one device), B7 (one owned medium, 15 of 15) |
| 12 | **Write trust as site-proof rules.** "Works with no signal; sends when it finds one." "No training for your engineers." "Each company's data is kept separate." Only if true. | B | High | G7 (Superhuman's 100ms rule, Raycast's "no login", Mercury's "never SMS"), G23 (holds stronger in construction: offline, training, cost creep), B4 (Mercury security page), B6 (Flock's admitted limits) |
| 13 | **Two audiences, two lines** (who fills it, who reads it). Site engineer respected on the page the owner reads. | B | High | G23 N1 (Raken, PlanGrid "Field tested, office approved.", Fieldwire), Raken founder's article |
| 14 | **Name the mess you replace.** WhatsApp groups, voice notes, blurry photos, the Excel at 11 pm, the 10 pm call. | B | Medium-high | G7 (Notion's "replaces" blocks), G23 (Buildertrend "Step away from the pen & paper", Fonn's before/after list), B4 (Ramp's "five systems to reimburse a flight"), B7 (incident.io's Problem/Solution toggle) |
| 15 | **Date the sample data today, with the right work week.** | B (pattern) / D (conversion) | Medium-high | B5 (Family's "Dec 4 2026"), B4, B6 (Hadrian). Live site shows "Wed 2 Dec" today, already stale |
| 16 | **Annotate the report like a drawing** (mono callouts with 1 px leaders: "Manpower 26 on site", "Delay logged 11:20, still open", "Signed by the site engineer"). | C | High (speaks the buyer's visual language) | B5 (Interfaces' redline hero), B3 (Linear and Raycast "FIG 0.1" mono figures), B6 (Hadrian's title block) |
| 17 | **The record as protection** ("an indisputable record of work performed"). | B | Medium-high | G23 N4 (Fieldwire, Fonn), T3 insight 3 |
| 18 | **The invisible-details checklist** (focus rings, tabular figures, balance and pretty wrap, concentric radii, press scale 0.97, no `transition: all`, curly quotes, en dashes, 44 px targets). | A (a11y) / C (polish) | Medium (craft signal for the design-literate) | B5 (cheat sheet, Vercel guidelines, CSS counts: klarable.com has 2 focus-visible rules) |
| 19 | **Speed as brand.** H1 as plain HTML first, art after; lab LCP under 1.2 s, field under 2.5 s; CLS 0; light HTML for mid-range Android. | A | Medium-high | Google Core Web Vitals; B3 (Raycast 1.18 s despite art), B7 (Parloa and Fibery over 1 MB HTML as warnings), B5 (Paco: a fast plain page is a craft signal) |
| 20 | **Copy voice: one sentence per block, category first, wit only in low-stakes corners** (cookie line, 404, footer sign-off, crew moments), never on the H1, money, data or safety. | B | Medium | B1 (Granola), G16 ("Less SaaS, more EQ"; jokes that explain), B8 R13 (NN/g: humour lowered trust), G23 (PlanGrid's jokes were about site fears) |
| 21 | **One person, one number, one place, one action, in one sentence**, labelled sample. | B | Medium | G16 (Ramp for Construction: "A foreman spending $88.69 at Home Depot..."), B6 (Housecall Pro's believable card numbers) |

### Tier 3

| # | Finding | Evidence | Impact | Where it comes from |
| --- | --- | --- | --- | --- |
| 22 | **A free daily report check-up as a service offer** (owner sends one week of WhatsApp reports; founders send it back as Klarable PDFs). State a count only after real check-ups. | B (Ramp 2020 archived) / D (for Klarable) | Potentially very high | G16 5.2. Needs Omar: can the founders deliver it, and the data handling must be explicit |
| 23 | **Construction authorities as backers or advisers** (a university construction department, an Egyptian contractor), named with permission. | B | High if obtainable | G23 (PlanGrid's Stanford director, Fieldwire's Hilti and Stanford advisers) |
| 24 | **Stripe's hidden-logo photography, in masonry**: real Cairo sites where a running-bond course has one blue unit or one unit catching light. | C | High upside, costs only art direction | B4 5.6 |
| 25 | **Free, useful asset for the exact buyer** (daily site report template, PDF and Excel). | B | Medium (links, search, launch spike) | G7 (Mercury's mock interviews), G23 (Raken's Toolbox Talks), B6 (Jobber's templates) |
| 26 | **Launch day as one aligned spike**: page, founder post, template, 60-second phone-to-PDF video. | C | Medium | G16 (Raycast's "Hype Team") |
| 27 | **A deck of the week's reports** (fanned PDF cards, one per working day, Friday missing in Egypt). | D | Medium | B5 (Interface Craft's fanned cards) |
| 28 | **A sites stepper** ("How many sites do you run?" redraws the owner view). | D | Medium | B5 (DialKit, Interfaces' width slider) |
| 29 | **`llms.txt` generated from the page source.** | D (effect) | Low cost | B1 (Granola's is stale), B3 (Attio's contradicts its page), B4, B6, B7 (12 of 21). Google: structured data not required for AI features |

---

## 4. Rules for the Klarable home page

Short, testable rules. "Must" rules come from Tier 1 and the brand. Each
names its evidence.

### Message

1. **The H1 is literal.** It names the daily site report and the evening
   outcome. Current H1 passes: "Every site's daily report, on your phone by
   evening." (A)
2. **"Construction" (or the trade's noun) appears in the H1 or in the first
   five words of the subhead.** (G23, A)
3. **The subhead speaks to both people**: one clause for the site engineer,
   one for the owner, and lists the report's nouns (manpower, equipment,
   work done, photos, issues, tomorrow's plan, signature). (B4, G23)
4. **Run every hero line through Nielsen's two tests**: would a competitor
   say it, and would anyone claim the opposite? "Built for What's Next"
   fails. (NN/g, B6)
5. **Lead with the job, never the method.** No "AI" in the hero. (B4, B6)
6. **Wit lives only in low-stakes corners** and should explain something;
   never in the H1, money, data, safety or anything an owner forwards.
   (B1, G16, B8 R13)
7. **Each section's line and its art are made together**, on one sheet,
   and iterated as a pair. (G16: Attio's 250 rounds)

### Product and proof

8. **The first screen shows the product** (phone and owner view), built in
   HTML, with today's date, the right work week, Plex Mono times, and the
   words "Sample data. Invented site." (A)
9. **No logos, ratings, counts, quotes, "trusted by", "#1" or press rows
   until real.** No "leading contractors" line with nothing behind it. (A)
10. **Every number on the page is real, sourced and dated, and rendered as
    its final value in the server HTML.** Animate from the real value, never
    from 0 or a placeholder. (B7, G23)
11. **Founders appear as real photos with names, roles, one line each of
    real background, and "you'll talk to us".** A crew block may stand
    beside them, small. (A)
12. **Trust rules are only rules the product keeps today.** Omar confirms
    each before it ships (offline capture, no training, PDF by a set time,
    tenant separation). (G23 question 2)
13. **Say what is not ready**: CRM and office app "later", WhatsApp contact
    "coming" if it is. (G7 pattern 8, G16 Raycast)

### CTA

14. **One label everywhere: "Book a 30-minute demo".** Same words, same
    case, in nav, hero, after the PDF section and in the finale. (B4, B6)
15. **Second door everywhere the first appears: "See a sample report",**
    opening a real PDF of an invented site, with its time stated if true
    ("about 2 minutes"). (B4, B7, G23)
16. **Under the button: what happens next and who replies**, only if true:
    "Omar or Mohammed replies within a day. We show it on a real-looking
    report, then set it up on one of your sites." Plus "or email
    contact@klarable.com". (G7, G23)
17. **No gifts, no pop-ups, no CTA that promises what the next page does not
    deliver.** (B6: ServiceTitan's sunglasses, Housecall Pro's stacked
    pop-ups, Samsara's "Check our prices" with no prices)

### Art

18. **Three sources only: the coded wall and crew, real site photography,
    coded product mocks.** No stock, no 3D, no gradients, glows or circuit
    lines, no hard hats, cones, sparkles or bolts as props. (B7, B8, FINAL)
19. **Art is heavy at the open and the close, quiet in the middle**, and
    never sits behind body text. (B1, B3)
20. **Art is a stage for the product.** If an art piece does not hold up a
    product card or carry a state, ask why it is there. (G16: Raycast
    wallpapers, Granola film photos)
21. **One Sky unit per view, and Sky always means today.** If a new element
    wants colour, it is Sky (today, now, you are here) or ink. (FINAL, B5)
22. **Every photo and artwork gets a credit in Plex Mono** inside a
    `<figure>`/`<figcaption>`. (B2)

### Crew

23. **Crew budget: four or five moments on the page** (section 6 below).
    Never on the PDF, prices, data, security or the FAQ. (B8, GitHub rules)
24. **One crew action on screen at a time; each motion means a state
    change; one big celebration on the page (Sent).** (B8 R17, taste.md)
25. **Resting gaze points at the H1, product card or CTA.** Cursor-follow
    only when the pointer is within about 200 px, then returns. (B8 R6)
26. **The crew never speaks, coaches or instructs.** (B8 R8, Mailchimp)
27. **Decorative crew instances are `aria-hidden`; state-carrying ones have
    a visible text label beside them.** (B8 8.4)

### Motion and build

28. **Native scroll. No Lenis, no scroll-speed changes, no horizontal
    strips. Scroll-linked effects use CSS `animation-timeline` inside
    `@supports`, with a static fallback.** (B1, B3, NN/g)
29. **Animate `transform`, `opacity` and `clip-path` only.** (B1: Granola's
    CPU 15% to 6%)
30. **Nothing moves for more than 5 seconds without a stop, and nothing
    loops forever.** (WCAG 2.2.2)
31. **`prefers-reduced-motion`: every beat shows its end state; at most a
    150 ms fade.** (WCAG 2.3.3)
32. **No duplicate desktop and mobile DOM.** One responsive block, so
    headings are not doubled. (B1, B2)
33. **Product mocks do not use heading tags.** Text inside mocks is `div`
    or `p`, so there is one H1 and a clean outline. (B3: Attio and Raycast
    have two H1s because of mocks)

### Machine layer

34. **`<title>`, H1, `og:title` and WebSite structured data agree in
    meaning.** The title carries the search phrase (SEO track decides the
    words). (Google title links)
35. **Canonical on every page; sitemap on the same host as the canonical.**
    (B2: Dia's mismatch)
36. **JSON-LD: Organization (name, url, logo, founders, contactPoint with
    contact@klarable.com, address when public, sameAs) and SoftwareApplication
    for Klarable Field. No `aggregateRating`, `Review` or `offers` until
    real.** (B4 Mercury model)
37. **`llms.txt`, if shipped, is generated from the same source as the page**
    and states what is not yet true. (B1, B3)
38. **Alt text says what an image means** ("A sample daily report PDF with
    manpower, equipment and three site photos"), empty alt only for pure
    decoration. (B4 Mercury, B6 Flock)

---

## 5. The home page, section by section

This keeps T3's nine-section concept and folds in the benchmark changes.
"Only if true" items need Omar's check.

| # | Section | What it does | Benchmark basis |
| --- | --- | --- | --- |
| 0 | **Nav** | Wordmark, 3 to 4 links, "Book a 30-minute demo" in its own permanent slot. Sticky, quiet. Optional: a thin running-bond course under the nav as the page's progress line (block for the section in view is Sky), with the CTA riding it on desktop. | B3 (Vercel's "Get a Demo" slot), B5 (DD's datum line and ruler) |
| 1 | **Hero** | H1 (literal) with at most one inline crew glyph, two-audience subhead, CTA plus second door plus what happens next. Product composition: phone with rough entries becoming clean lines; owner's evening view "4 of 5 sites sent" with crew as site avatars; the wall strip under it, Sky block lands last. Ten-second story, once, then rest. | C4 resolution; B1, B8, G23 |
| 1b | **Rule strip** (under the hero) | Three site rules, only if true: no signal, no training, PDF every evening. Small founder line: "Built by Omar Sadek and Mohammed Shoukry. You'll talk to us." | G23 hero 4 and 5; G7 pattern 4 |
| 2 | **The mess, then one day on site** | Opens by naming the mess (WhatsApp photos, voice notes, the 11 pm Excel, the 10 pm call), as a quick before/after or toggle, not a gloomy section. Then a sticky rail of the report's parts (Manpower, Equipment, Work done, Photos, Issues, Tomorrow, Signature): as you scroll, the active item goes ink and the phone fills that part. Timed honestly on the real product. Ramp-style sample sentences. Photo-plus-floating-card composition belongs here once the Cairo shoot exists. | B3 (Attio's sticky rail), B4 (Ramp's before story), B6 (Housecall Pro's day sequence, Samsara's card), G7 (timed examples), G16 |
| 3 | **Sent** (the one big moment) | Sign and send: today's course drops onto the wall as the Sky block; the Closer's one full celebration; "Report sent. 17:42." in mono. The report travels to the owner's screen (fly, don't teleport). | T3; B5 (Family's spatial consistency); B8 |
| 4 | **Before anyone asks.** (owner) | The quiet register: plain words, the data wall, today's row. Two-line contrast (draft): "Problems don't start at 10 pm. That's just when you hear about them." Crew only as site-status avatars if Omar agrees (C3). | G16 (Granola's minimal register for insiders, Ramp's two-line contrast) |
| 5 | **The PDF every evening** | The report full size, annotated with drawing-style mono callouts, downloadable as a sample PDF (same sample day). No crew, no painting on the numbers. | B2 (output as hero), B5 (Interfaces' callouts), G16, B7 (Telli's try-first) |
| 6 | **Your data** (can merge into 5 or 8) | Who sees what (owner sees all sites, engineer sees own site, client sees nothing unless shared), where it is stored, export, that customer data is used nowhere else. Real labels in an HTML settings panel. Only true statements. | B2 (Dia's privacy panel), B4 (Mercury disclosure up top), B6 (Flock) |
| 7 | **The record** (cut first if the page runs long) | Every day saved and openable; "an indisputable record of work performed" in our words. The count wall labelled sample. | G23 N4, T3 |
| 8 | **Meet the crew.** (move off the home page second if long) | The full cast once, each next to the report part it stands for. The one place the playful dial goes up. | B8 (cast line-up once, at the end), G23 (playful after product claims) |
| 9 | **Built one day at a time.** | Founders' real photos, roles, site tie (only what Omar allows), the belief in two lines (being seen over watching; the foreman's side), scanned real signatures as the sign-off, trust rules written as rules. Any named construction adviser here, with permission. | G16 (Granola's co-founder hand, done honestly), B2 (Arc's 38 signatures), G7, G23 |
| 10 | **Finale** | Echo the hero promise (end where you began). "See it on your own sites. Start with one site." CTA plus second door. Optional free daily-report check-up offer (C22). Short qualifying form later: company type, active sites (1, 2 to 5, 6 to 20, 20+), how reports are done today, country. The site closed for the night: crew asleep, wall complete. | B4 (Ramp, Mercury echo), G16 (Linear's qualifying questions, Ramp audit), G23 N5 (pilot small), B6 3.9 (ask about size, not budget), B8 (end on rest) |
| 11 | **Footer** | Legal entity, Cairo address when public, contact, security link, "Made in Cairo" style sign-off (wit allowed), and a full-width Section wordmark in ink on white as the last thing. Later, intent pages (template, how the PDF works, per-trade and per-country pages). | B1 (Granola's wordmark sign-off and footer intent links), B4 (Ramp footer facts), B7 (Parloa "Born in the EU") |

**Proof order, before customers** (from G23, adopted): category and product
in the hero; rules under it; founder line and what happens next by the CTA;
the mess at the start of section 2; the product itself in sections 2 to 5
(with the sample download); the record; the founders block; a useful free
thing in the footer area.

**Order to add proof as it arrives** (G7, confirmed by G23): (1) founders,
backers, advisers now; (2) one named site engineer or PM quote with role and
firm described by type, size and place ("PM, MEP contractor, New Cairo"),
placed under the hero and beside the claim it proves; (3) a redacted real
report; (4) a small honest logo row of three to five firms, even unknown
ones, worded carefully ("Trusted by individuals at" if that is what is true);
(5) one story with a place and a measured number; (6) counts, checked; (7)
content at scale and press.

---

## 6. Crew budget

Adopted from B8 8.2, aligned with T3.

| Section | Crew | Job |
| --- | --- | --- |
| Hero | One inline glyph (optional) plus site avatars in the owner card | Show site states; the ten-second story |
| One day on site | Small, only where a part is finished (Counter at people, Planner at tomorrow), if it reads as the part, not decoration | State |
| Sent | Closer, the one full celebration | The page's big emotion |
| Owner | Site-status avatars only, if Omar agrees; otherwise none | State |
| PDF, Your data, FAQ, pricing | **None** | No-character zone |
| Meet the crew | Full cast once | Brand |
| Founders | Real photos; at most one small block beside them | People are the trust cue |
| Finale | Closer asleep (site closed) or a nod when the demo is booked | End on rest |

Mobile: H1 first, glyph inside it, product card with small avatars (about 28
to 36 px). No large crew row above the H1.

---

## 7. Craft specs (starting values, tune on a phone)

| Item | Spec | Source |
| --- | --- | --- |
| Type family | IBM Plex Sans (display and UI), IBM Plex Mono (times, IDs, captions, figure labels) | FINAL.md |
| H1 | 64 px desktop / 40 px mobile, weight 500 or 600, line height 1.0 to 1.05, tracking -0.02em to -0.025em (current site uses -0.02em on the H1, which fits) | B3 |
| H2 | 44 to 48 px / 30 px mobile; closing H2 64 to 72 px centred | B3 |
| Lead | 20 px, line height 1.4, optional two-tone with a contrast-safe grey | B3, C16 |
| Body | 16 to 17 px, line height 1.55 | B3 |
| Mono labels | Plex Mono 12 to 13 px, uppercase, +0.04em, `tabular-nums` | B3, B5 |
| Size count | Seven at most | B3 (Vercel uses four) |
| Headings | `text-wrap: balance`; paragraphs `pretty` | B3, B5 |
| Colour | White ground, ink text, Sky only for today, deep for links and focus, sun and coral on art only | FINAL, taste.md, B5 |
| Lines | 1 px hairlines and frames, not boxes; optional thin vertical rules at the content edge like a drawing sheet | B3 (Attio) |
| Shadows | One soft lift under floating mocks, layered ambient plus key; 1 px inset outline at about 8% ink on photos | B5 |
| Max width | About 80 rem, 16 px side padding on mobile, 40 px desktop | B1 |
| Interaction | 150 to 250 ms, ease-out `cubic-bezier(.23,1,.32,1)` | B3 (Raycast and Attio's most used curve) |
| Entrance | 8 px rise plus opacity, 400 to 600 ms (lay token 420 ms), 80 to 100 ms stagger, once per element, never on scroll-back | B5, T3 |
| Exit | About 70% of entrance travel, opacity, optional 2 to 4 px blur, about 200 ms | B5 |
| Hero sequence | Text paints first (by about 300 ms), product next, wall and crew last, settled by about 2 s; crew story under 8 s, then idle blinks only | B3, B8 |
| Overshoot | Only the crew bounces; UI never overshoots | FINAL, B5 |
| Buttons | Ink, white label, 44 px minimum, press `scale(0.97)` 160 ms ease-out, hover inside `@media (hover: hover)` | B5 |
| Focus | 2 px deep-blue ring, 3 px offset, on every link and button (site has 2 rules today) | B5 |
| Callouts on the PDF | 1 px ink leader, 4 px dot, Plex Mono 12 px tag, draw-in 240 ms, 80 ms stagger, once | B5 |
| Live date | Server-rendered (Africa/Cairo default), client refresh to the visitor's zone, work week by country (Egypt Sat to Thu, KSA Sun to Thu, UAE Mon to Fri) | B5, B4 |
| Performance | H1 is the LCP element (inline SVG crew is not an LCP candidate); lab LCP under 1.2 s, field under 2.5 s, CLS 0 | B3, B8, Google CWV |
| Tuning | DialKit (MIT) in development only, Omar picks values by feel on a phone, export to tokens | B5 |

---

## 8. Art direction, consolidated

1. **One metaphor:** the day's work, laid course by course. Every image
   answers "what got built today?" (B2, G16: Granola's "a working day well
   spent").
2. **Three art sources, three jobs.** Coded product mocks carry the
   explanation; the coded wall and crew carry the brand and the state; real
   site photography carries "this is a real place". (B2 section 10, B6 3.4)
3. **Photography brief (when the Cairo shoot happens):** Bedrock's brief.
   Warm light, eye level, crews as people, the machine or structure in
   frame, real smiles, never posed stock. Include the Samsara composition (a
   site engineer with his phone at dusk, one clean card floating beside him:
   "Daily report sent. 18:04") and the Stripe idea (a running-bond course
   where one unit is blue or catches the light). Credit every frame. (B4,
   B6)
4. **Commissioned hand-made art is optional, not core.** If budget allows,
   a named Egyptian artist paints two to four pieces in the brand palette,
   framed on white, credited "painted by", process filmed. (B2)
5. **Build the wall into a generator.** `wall.js` / `Wall.tsx` as a small
   internal page (courses, which unit is today, crew member, ratio, export
   PNG/SVG), so OG images, LinkedIn posts, slides and stickers come from one
   source. This is Granola's "findings generator" for our metaphor. (G16)
6. **Mono figure labels.** A small set of line drawings labelled "FIG 01"
   (a site board, a phone, a PDF) is a shared Linear and Raycast device that
   fits a drawing-literate audience. Optional; open question for Omar. (B3)
7. **No generated imagery as the show.** The owned metaphor, built in code,
   with motion, is harder to copy. (G16, Dive Club, medium)

---

## 9. Klarable.com today, against this synthesis

Fetched 4 Dec 2026 (my own check), plus the audits in B5 and B8.

**Already right:** literal H1 in HTML ("Every site's daily report, on your
phone by evening."), H1 tracking -0.02em with `text-balance`, product mocks
in HTML from the second screen, reduced-motion rules, tabular figures, pale
Sky selection colour, crew mouthless and silent.

**Gaps, most important first:**

1. **No product in the first screen.** The hero is the H1 plus two large
   crew groups and about 20 orbiting props; on mobile a 250 px crew row sits
   above the H1. (B8)
2. **Banned clichés in the hero** (hard hat, cone, sparkles, bolt). (B8,
   insights.md)
3. **Founders shown as blocks**, not people. (B8)
4. **Crew in about 9 of 10 sections**, including beside the FAQ whose first
   answer is the price, and standing on the owner dashboard mock. (B8)
5. **Crew watches the cursor at rest** (mutual gaze). (B8 R6)
6. **Sample date fixed at "Wed 2 Dec"**, already stale. (B5)
7. **No canonical, no JSON-LD, no `llms.txt` (404), generic title**
   ("Klarable: operations software for contractors") and a meta description
   that does not say "daily site reports". (B5, my fetch)
8. **Two `:focus-visible` rules** in the CSS. (B5)
9. **H1 word reveal** runs on a slow curve (700 to 900 ms per B3). (B3)
10. **mascot-role.md still says no hero crew.** (B5, B8)

---

## 10. Ideas bank

Ranked by expected value. Each says how proven it is.

| # | Idea | Proven? | Source |
| --- | --- | --- | --- |
| 1 | Rough-to-clean hero demo with a typed-versus-formatted colour rule | Proven device (Granola kept it through a rebrand) | B1, G16 |
| 2 | Crew as site-status avatars in the owner view | Proven pattern (Grok Bot), untested for this audience | B8 |
| 3 | Sample PDF to open and download, from the same sample day | Pattern (Retool worked examples, Ramp self-guided tour) | G7, B4 |
| 4 | Drawing-style callouts on the PDF | Proven on Interfaces; fit is strong | B5 |
| 5 | Sample data dated today, by work week | Proven pattern (Family) | B5 |
| 6 | Sticky report-parts rail with the phone filling as you scroll | Proven pattern (Attio, Family), native scroll | B3, B5 |
| 7 | Free daily report check-up service | Archived precedent (Ramp 2020); depends on founders' time | G16 |
| 8 | Founders' scanned real signatures as the sign-off | Precedent (Arc's 38 signatures, Granola's co-founder script) | B2, G16 |
| 9 | Running-bond progress course under the nav, CTA riding it | Precedent (DD's datum line, Rauno's ruler) | B5 |
| 10 | Full-width wordmark as footer sign-off | Precedent (Granola) | B1 |
| 11 | Problem/Solution toggle for the mess | Precedent (incident.io, Relato) | B7 |
| 12 | Hidden-wall photography on real sites | Precedent (Stripe's parallelograms); costs only art direction | B4 |
| 13 | Wall generator for the team | Precedent (Granola's findings generator) | G16 |
| 14 | Tenant and permission panel drawn as a real settings UI | Precedent (Dia's privacy panel) | B2 |
| 15 | Ten-second crew story in the hero (begin, middle, end, rest) | Craft principle (Pixar, Servais); untested here | B8 |
| 16 | Dated "Field notes" or changelog page with a Cairo dateline and makers' bylines | Precedent (Dia's newspaper release notes); fresh crawlable content | B2 |
| 17 | Free daily report template (PDF and Excel) as launch asset | Precedent (Jobber, Raken, Mercury) | B6, G7, G23 |
| 18 | Launch day as one spike (page, founder post, template, 60-second video) | Precedent (Raycast) | G16 |
| 19 | Fanned deck of the week's reports | Untested idea | B5 |
| 20 | Sites stepper that redraws the owner view | Untested idea | B5 |
| 21 | Founder-signed confirmation after a demo request | Precedent (Superhuman) | G7 |
| 22 | Pricing principle stated once near the CTA (for example per company, not per user), if Omar settles one | Precedent (PlanGrid, Fieldwire, Fonn) | G23 |
| 23 | Self-aware announcement chip, later, when there is news | Precedent (Fibery) | B7 |

---

## 11. What not to copy (consolidated)

- Dark grounds, black bands, lime or green bands (Linear, Raycast, Attio's
  interlude, Granola's bands, Anduril, Oxide). For a change of pace, use a
  Sky field with ink text or a full-bleed real photo.
- Slogan H1s; no CTA in the hero (Linear, Brex, Anduril).
- Logo walls, star ratings, live counters, "#1", press rows, investor quotes
  presented as customer quotes.
- "Download for free" or "Get started" sign-up boxes.
- Flanking the H1 with large characters and props (Family, current site).
- Horizontal scroll strips, scroll hijacking, smooth-scroll libraries
  (Rauno).
- Ambient motion that never stops (Linear's dot grids, Family's 120 s
  marquee).
- Licensed display serifs; Geist-tight tracking (-0.06em) on Plex.
- Generic AI look: purple gradients, chrome 3D, glowing circuits (Cyera,
  Ebury, Motive).
- Gifts for demos, stacked pop-ups, cookie banners over the hero on phones.
- Crawler-voiced FAQs (Brex); mass pages before there is anything to say
  (Granola's 290 posts came after traction).
- Stale or contradictory machine copy (Granola's and Attio's `llms.txt`).
- Twitter-first and Product Hunt launches (Klarable's buyers trust people,
  WhatsApp, LinkedIn and referrals).
- Duplicate desktop and mobile DOM; many H1s (Family has 13); empty alt at
  scale.
- Museum paintings as the main art (cultural risk).

---

## 12. Decisions for Omar

1. **Crew on the owner view:** allow blocks as site-status avatars with text
   labels, never touching numbers? (C3)
2. **Hero composition:** accept the merged composition (product leads,
   crew as state, wall as strip) over T3's wall-plus-Closer hero? (C4)
3. **Which site rules are true today:** offline capture, no training, PDF by
   a set time, tenant separation? (Rule 12)
4. **What ties the founders to sites that we may say in public**, given the
   rule against naming Alunaut or Argonaut until the transfer is signed?
5. **Contact path:** email only now, and is WhatsApp "coming"? (C9)
6. **Free check-up offer:** can the founders deliver it, and how will the
   sent WhatsApp data be handled? (Tier 3 #22)
7. **Advisers:** approach one or two named construction advisers (an
   Egyptian contractor, a university construction department)? (Tier 3 #23)
8. **Pricing principle:** is there one he will state?
9. **Mono "FIG" line drawings and a Sky "big idea" band:** yes or no?
   (B3 open questions)
10. **Commissioned painted series:** worth the budget, or keep art to wall,
    crew and photos?
11. **Crew role names in public**, and rename "Chaser"? (C18)

---

## 13. What to test before shipping (cheap, no customers needed)

From B8 8.5 and G16, adopted:

1. **Five-second test**, current hero versus the merged composition, 10 to
   15 owner-like people from Mohammed's network, on phone screenshots. Ask
   what the company sells and who it is for. Target: 8 of 10 say "daily site
   reports" or close. Also ask "how serious does this look, 1 to 7".
2. **Say-it-back test of the H1 and descriptor** with five owners or PMs on
   a call, before more art spend.
3. **First-click test** on the full page: expect "See a sample report" or
   the product card, not the crew.
4. **Real-phone pass** on a mid-range Android on mobile data: LCP, motion
   feel, tap targets.

---

## 14. Gaps this cluster could not close

- Designer interviews and agency write-ups (Ragged Edge, Samsara's and
  Motive's agencies, An at Dia): no search budget.
- True pre-traction pages of Linear 2019, Ramp 2020, Raycast 2020, Granola
  2024, Raken 2015 to 2017, Fieldwire 2014 to 2016: Wayback refused, Arquivo
  has none.
- Built Robotics (403), Opteam (no captures), Land-book and Lapa Ninja
  (403), Godly (redirects).
- No conversion data from any benchmark. Nothing here proves that art,
  characters or live dates lift demo bookings; the case rests on research
  about comprehension, attention and credibility plus consistent practice.
- MENA and Arabic-region competitor pages were out of scope here; see the
  `competitors/` cluster.
- Motion was read from CSS and frames, not felt on a phone.

---

## 15. Key sources

The detail and every URL live in the eleven input files. The sources that
carry the most weight in this synthesis:

Research and standards
- Fessenden, "Scrolling and Attention", NN/g, 2018: https://www.nngroup.com/articles/scrolling-and-attention/
- Nielsen, "Top 10 Guidelines for Homepage Usability", NN/g: https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/
- Nielsen, "Tagline Blues": https://www.nngroup.com/articles/tagline-blues-whats-the-site-about/
- NN/g, "Photos as Web Content": https://www.nngroup.com/articles/photos-as-web-content/
- NN/g, "Scrolljacking 101": https://www.nngroup.com/articles/scrolljacking-101/
- NN/g, "Animation Duration": https://www.nngroup.com/articles/animation-duration/
- NN/g, "The Impact of Tone of Voice on Users' Brand Perception": https://www.nngroup.com/articles/tone-voice-users/
- NN/g, "Trustworthiness in Web Design": https://www.nngroup.com/articles/trustworthy-design/
- Tuch et al. 2012, IJHCS: https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/
- Brom, Stárková and D'Mello 2018: https://doi.org/10.1016/j.edurev.2018.09.004
- Garretson and Burton 2005: https://doi.org/10.1509/jmkg.2005.69.4.118
- Cerf, Frady and Koch 2009: https://doi.org/10.1167/9.12.10
- Sajjacholapunt and Ball 2014: https://doi.org/10.3389/fpsyg.2014.00166
- Stanford Web Credibility guidelines: https://credibility.stanford.edu/guidelines/index.html
- WCAG 2.2 SC 2.3.3: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- Google Search Central, title links: https://developers.google.com/search/docs/appearance/title-link
- Google Search Central, JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Google Search Central, AI features: https://developers.google.com/search/docs/appearance/ai-features
- Google Search Central, Core Web Vitals: https://developers.google.com/search/docs/appearance/core-web-vitals

First-party decisions
- Sam Stephenson, "Meet the new look Granola": https://www.granola.ai/blog/a-new-look-for-granola
- Ragged Edge, Granola case study: https://raggededge.com/partnerships/granola
- Jim Fisher, "How to evolve a product": https://www.granola.ai/blog/how-to-evolve-a-product
- Charlie Deets, "The strategy behind Dia's design": https://browsercompany.substack.com/p/the-strategy-behind-dias-design
- xAI, "Designing Grok Bot": https://grok.com/news/designing-grok-bot
- GitHub mascot guidelines: https://brand.github.com/graphic-elements/mascots
- Tuomas Artman, "Rethinking the startup MVP": https://linear.app/now/rethinking-the-startup-mvp-building-a-competitive-product
- Karri Saarinen, "Why is quality so rare?": https://linear.app/now/why-is-quality-so-rare
- Attio, "Behind Attio's latest brand campaign": https://attio.com/blog/behind-attios-latest-brand-campaign
- Eric Glyman, "Lessons learned": https://ramp.com/blog/eric-glyman-lessons-learned
- Kyle Slager (Raken), The Boss Magazine: https://thebossmagazine.com/article/software-rollout/
- Benji Taylor, "Family Values": https://benji.org/family-values
- Jakub Krehel, "Interface cheat sheet": https://interfaces.dev/issues-md/cheat-sheet

Archived pages (Arquivo.pt)
- Ramp, Sept 2020: https://arquivo.pt/wayback/20200916005819/https://ramp.com/
- Mercury, June 2019: https://arquivo.pt/wayback/20190619221904/https://mercury.co/
- Superhuman, Mar 2019: https://arquivo.pt/wayback/20190324193935/https://superhuman.com/
- Granola, Mar 2025: https://arquivo.pt/wayback/20250313183833/https://granola.ai/
- Raken, June 2019: https://arquivo.pt/wayback/20190626144855/https://www.rakenapp.com/
- Fieldwire, June 2019: https://arquivo.pt/wayback/20190626105123/https://www.fieldwire.com/
- PlanGrid, May 2016: https://arquivo.pt/wayback/20160518165318/http://www.plangrid.com/en
- Buildertrend, June 2019: https://arquivo.pt/wayback/20190620010544/https://buildertrend.com/
