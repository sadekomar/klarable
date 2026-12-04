# G6. Conflicts between the research files, and the decisions Omar must make

Date: 4 Dec 2026. Track: put the research files side by side, find every real
conflict that decides the page, and turn each into one question for Omar.

What I read:

- All 43 files under `docs/landing/research/` (the brief said 37; six more
  landed during this run: g1 to g5 and the t4 screenshots folder). The taste
  files (t1 to t4) in full. For the other files I read the short version,
  the recommendations, the "questions for Omar" and every section that
  touched a conflict listed below, plus targeted text searches across all
  files.
- `brand/FINAL.md`, `brand/taste.md`, `brand/canon.md`,
  `brand/system/mascot-role.md` in full. Also `brand/handoff/copy/approved-copy.md`
  and `brand/handoff/motion/README.md`, because several conflicts trace back
  to them.
- The live code at commit `136c574` (`apps/website/src/components/v2/copy.ts`,
  `lib/copy.ts`, `lib/products.ts`) to settle factual disagreements between
  files.
- Two targeted web sources, each to settle one conflict: W3C's
  Understanding SC 2.2.2 and NN/g's Scrolljacking 101.

Evidence labels used in this file, kept from the source files where they
rated a claim:

- **Strong**: peer-reviewed meta-analysis, large measured study, standards
  body, search engine's own docs, or the shipped code.
- **Moderate**: one solid study, NN/g qualitative work, consistent
  practitioner evidence, or direct observation of several sites.
- **Weak**: one site, one opinion, or an agent's inference.
- **Omar**: Omar's own words, quoted in a brand or taste file. For this
  page, Omar's words outrank research on taste questions, and research
  outranks taste only on facts (speed, law, what users do).

A warning that applies to every row: **almost every track ran with no web
search** (the shared budget of 200 searches was spent early; a1 to a3, b1
to b8, g1, g4, g5, k1, k4 to k6, s2, u1 to u5 all say so). They fetched
known pages directly, which is primary and good, but the evidence base is
narrower than it looks. Where a conflict rests on "we could not check", I
say so.

---

## 0. The point first

The files do not mostly disagree about facts. They disagree because they
were written against **two different versions of Omar's brief**:

1. `taste.md` (2 Dec): "The character leads the website ... the block is
   the hero: big, alive." b2, b5, b8, a2 and t2 were written on this.
2. A newer verdict, quoted only in `t4-current-audit.md`: the current hero
   is "unclear and mascot-focused". t4 and c1 were written on this. This
   verdict is **not recorded in any brand file**, so the next agent will
   read `taste.md` and swing back.

b5 even tells the next agent to edit `mascot-role.md` to match `taste.md`,
while t4 tells it to edit `taste.md` to match the newer verdict. Until Omar
settles which line governs, every other decision about the hero drifts.

**The eight decisions that shape the page most**, in order:

| # | Decision | Recommended default |
| --- | --- | --- |
| D1 | Which verdict governs: "character leads" (2 Dec) or "unclear and mascot-focused" (later)? | Both hold in one form: the product leads the meaning, the crew leads the feeling |
| D2 | What is in the hero? | H1 + one plain "what it is" line + the product (phone report becoming the evening PDF or the owner's evening card), with one canonical block on a short wall, Sky block = today |
| D3 | Crew v3 (four 3D shapes) or the canonical wall block? | The canonical block, flat, with v3's motion engine ported onto it |
| D4 | Crew on the owner's view? | No faces inside the owner panel; one block reacts beside it at "Remind" |
| D8 | Museum paintings? | Not as mood art. At most one "old record" object, if Omar likes it |
| D11 | How does scroll drive motion? | Native scroll; art may be scroll-linked and short; content reveals once; pins short, below the fold, no key text inside |
| D20/D22 | H1, and company vs Klarable Field | Keep the current H1 as a draft; add one sentence under it naming Klarable Field, daily site reports and construction |
| D16 | WhatsApp: enemy or channel? | The enemy is the scroll, not the app. WhatsApp is the contact channel once there is a number |

The full register (35 entries), the list of unverified claims (section 4)
and the one-page question sheet (section 6) follow.

---

## 1. How each entry is written

Each entry has: the conflict in one line; side A and side B with their
sources and evidence strength; what each choice costs; a recommended
default (what an agent should build if Omar says nothing); and **the one
question** Omar must answer. Where Omar's own words already settle it, I say
"settled" and give no question.

---

## 2. The decision register

### A. Character and hero

#### D1. Which of Omar's verdicts governs the website?

- **Side A: the character leads the website.** `taste.md` 2 Dec: Omar
  rejected a sober, photo-led page ("so far away from any design direction I
  wanted... what I had in mind was Aave or Grok Bot"); "On the site, the
  block is the hero: big, alive (blinks, follows the cursor, changes state
  with the story)". It explicitly overrides "never above the fold" and "only
  the shipped motion". Strength: **Omar**, recorded.
- **Side B: professional first, crew small.** `taste.md` 30 Nov ("They're
  not going to take us seriously if we put our mascot at the forefront"),
  `mascot-role.md` ("Website hero: No, or tiny in a product card, ≤ 28 px"),
  `FINAL.md` ("Crew (supporting, never leading)"). Plus Omar's newer verdict
  as quoted in t4: the current hero is "unclear and mascot-focused".
  Strength: **Omar** for 30 Nov; the newer quote is **Omar as reported** (I
  found it only in t4, not in any brand file).
- **Research behind B:** NN/g, users decide in about 10 s (Strong, 2 billion
  dwell times); prominence-interpretation: the most prominent thing sets the
  credibility verdict (Moderate); Garretson and Burton 2005, spokescharacters
  raise liking but lower recall of product facts when they drift from the
  message (Medium); NN/g tone study, humour cost 0.3 of 5 in trust (Medium);
  c1, A/B cartoon to screenshot nearly doubled signups (StatusCake, Moderate,
  vendor case).
- **Research that lets A survive:** Brom et al. 2018 meta-analysis, faces on
  the explanatory graphic raise comprehension (d about 0.3, Strong); Grok
  Bot's character *is* the status indicator (b8, Strong observation).
- **Which files assume which:** A: b2, b5, b8, a2, t2. B: t4, c1, g3, b6,
  u5.
- **Cost of A as written:** today's page (20 crew instances, 4 big blocks in
  the hero, no product above the fold, mobile LCP 2.8 s partly from 13 crew
  engines; t4). Strangers guess "kids' app or game" (t4 five-second read).
- **Cost of B as written:** a polite, photo-led page Omar already rejected
  once. It loses the one thing nobody in construction software owns
  (insights.md: "Nobody in construction software uses characters").
- **Recommended default:** both, in one form (b8 conflict 3, t3 section 3):
  the product and the words carry the meaning; one canonical block carries
  the feeling, big enough to be the most alive thing on the screen but never
  the biggest object. Then write the result into `taste.md` so the next
  agent does not revert either way.
- **Question:** "On 2 Dec you said the character leads the website. Later
  you called the hero unclear and mascot-focused. Which should the next
  build follow: the crew as the hero, or the product as the hero with one
  block alive beside it?"

#### D2. What exactly goes in the hero?

Seven files propose seven heroes. Side by side:

| Option | Source | What it is | Evidence for | Main cost |
| --- | --- | --- | --- | --- |
| A. The crew is the hero | taste.md 2 Dec, current site | Big blocks, alive, follow the cursor | Omar (2 Dec) | Fails the 10-second read (t4, c1); childish read at hero size (t4, g3 Mitti review) |
| B. Wall plus one awake block | t3 | A running-bond wall laid on load, today's Sky block lowered last, the Closer wakes beside it | Omar's pairwise wins ("quiet wall with one block awake" won twice); explains "one report a day" | No product visible unless added; laying the wall is a staggered entrance (see D12) |
| C. Inline glyph + crew as site-status avatars | b8 | A block as a glyph in the H1; an owner card "4 of 5 sites sent" with a block per site row | Omar's lean "inline glyph beats the big hero"; Grok pattern; Brom 2018 | Puts faces on the owner view (see D4) |
| D. Product leads, crew tiny | c1, t4, g3, u5, b2 T2, b4 | Phone report becoming the evening PDF; crew small or inside the Sent card | NN/g, Fogg, StatusCake A/B; the PDF is what owners praise (g3) | Close to the sober page Omar rejected |
| E. Real photo + floating card | b6, mascot-role example 1 | A site engineer on a real site, a product card "Daily report sent 18:04" beside him | Samsara pattern; NN/g photos of real people get attention | Needs the Cairo shoot; interim Wikimedia photos are weaker |
| F. Time-aware crew + report card | t2 #28 | The crew and a report card change with the time of day | Omar's love of the sun and shade demo | Untested, heaviest to build |
| G. Art panel | a1 (Breitner as "hero art panel"), a2 (block on a duotone wall course) | A painting or duotone beside the H1 | Granola's art-at-the-open pattern | Mood art fails canon 3 (a2) |

- **Recommended default:** D with B inside it. First screen on a phone: H1,
  one plain "what it is" line, the CTA, then the product object (the
  phone's Sent screen becoming the evening PDF, or the owner's evening
  card), standing on a short wall course with today's Sky block. One
  canonical block sits on that wall, eyes on the product, and does the one
  hop when the report lands. Inline glyph in the H1 only if the H1 still
  reads well with it (t3, b8 agree on this caveat). Test with a five-second
  test on 10 to 15 owner-like people from Mohammed Shoukry's network before
  launch (b8, c1: saturation at 9 to 17 people, Strong).
- **Question:** "Pick the hero: (1) product with one block on the wall
  beside it, (2) the wall with one block awake, (3) owner card with blocks
  as site avatars, (4) real site photo with a product card. Or say which to
  test against which."

#### D3. Crew v3 (four new shapes) or the canonical wall block?

- **Side A: crew v3** (commit `92c843c`, 3 Dec, then five grading rounds).
  Block, pier, kerb and lintel; saturated deep, sun, red `#C45439` and Sky;
  extruded sides with 3D rotation; white pill and slash eyes with no pupils;
  hard hats and cones as props. Built "from a research swarm on why Grok
  Bot's and Family's mascots feel alive". Strength: **Weak** (agent grading
  for liveliness; no check against the brand).
- **Side B: the canonical block** (`FINAL.md`, `taste.md`,
  `handoff/crew/README.md`). One 1.90:1 body that is the wall's own unit,
  flat, eyes option 14 cut as see-through holes, plain round centred ink
  pupils, four members told apart by colour only, never Sky. Strength:
  **Omar** ("I hate the 3D stuff"; "Go with 14"; "the eyes were just
  supposed to be passthrough"; "normal pupil ... centred").
- **What t3 found:** v3 breaks at least 12 written rules, the worst being
  closeness to Grok Bot's white-pill-eyes signature, which
  `brand/research/09` says Klarable must not use (rated unverified there),
  Sky used for a character, and 3D. t4 adds: at hero size it "reads closer
  to a children's brand". b5: the hero composition is "very close to
  Family's", which reads "crypto app".
- **Cost of A:** an ownership and copy risk (canon 4), loses the
  wall-and-today concept, contradicts four of Omar's recorded words.
- **Cost of B:** loses the variety of silhouettes and colour contrast that
  made v3 lively; some porting work.
- **Recommended default:** B, keeping v3's motion engine (weighted springs,
  eyes lead the body, crouch before hop, held squash) on the flat block,
  motion in the image plane only (t3 section 6). Remove hard hats, cones,
  sparkles, paper planes (all on the cliché list in `insights.md`).
- **Question:** "Do you want the crew back to one body, the wall's block
  with option-14 holes and pupils, told apart only by colour? Or do you like
  v3's four shapes enough to change the brand rules?"

#### D4. Can the crew appear on the owner's view?

- **Side A: never.** `FINAL.md`: "Never on the owner dashboard";
  `mascot-role.md`: "No faces on KPIs, money, tables, charts". t4: remove the
  Chaser from the owner mock. Strength: **Omar** (via the written system).
- **Side B: yes, as site-status avatars, never on numbers.** b8 8.1 and
  conflict 1: each site row shows a block whose expression is the state
  (sent, in progress, late, asleep). Grok Bot does this (Strong observation);
  Brom 2018 supports faces *on* the explanation (Strong).
- **In between:** t3 keeps the "press Remind, the Chaser hops over" moment
  ("the best moment on the current page") and says ask Omar.
- **Cost of A:** loses the best interaction on the current page if done
  strictly.
- **Cost of B:** a wall of faces on an owner screen reads as surveillance
  (canon 7) and breaks the written rule; owners may screenshot it.
- **Recommended default:** no faces inside the owner panel. The late site
  shows as a coral dashed hole with "Not sent yet" (t3, `device/README.md`).
  At "Remind", one block outside the panel reacts; the hole fills and the
  unit lands Sky.
- **Question:** "On the website's owner section, may a crew block appear,
  and if yes, beside the panel only or inside it as site-status avatars?"

#### D5. How many crew moments on the page?

- Current site: 20 instances in 9 sections (t4, counted).
- `mascot-role.md`: one small block per screen, only at real moments.
- t4: 2 or 3 earned moments. b8: 4 or 5. t3: hero, Sent, owner, record and
  one "Meet the crew." section, with laid blocks faceless. a3 and c5: one
  moving thing per screen (Tversky; NN/g "too many simultaneous animations
  overwhelm", Strong).
- **Recommended default:** b8's budget: hero, Sent (the one celebration),
  Remind, Try-it Send, and one sign-off ("Meet the crew." or the site
  asleep) at the close. None on PDF, pricing, data, FAQ. Founders shown as
  real people.
- **Question:** folded into D1 and D2; no separate question.

#### D6. Does the character carry meaning or only feeling?

- **Side A: the character leads, and acts out the story** (`taste.md` 2
  Dec: "changes state with the story"; b8: "the character *is* the
  explanation" when it shows site state).
- **Side B: character and art carry feeling; product carries meaning.** b2
  ("art carries feeling; product shots carry the explanation", Strong
  observation of Dia), a2 point 3 (same pattern at Granola), b8 point 1
  ("None of them asks the character to explain what the company sells"),
  GitHub's rule "Don't use mascots to explain, interrupt, or sell" (b8,
  Strong as a quoted policy).
- **They agree more than it looks.** b8's own reading of the research: a
  character helps comprehension only when it sits *on* the thing explained
  (R1) and hurts when it sits beside it (R3, R4).
- **Recommended default:** the crew may carry one kind of meaning, the
  state of a real thing (sent, late, asleep, offline), always with a text
  label next to it. It never explains the pitch, never speaks, never sells.
  Every claim lives in HTML text.
- **Question:** none; this follows from D1 and D4.

#### D7. Does the crew follow the cursor?

- **Side A:** `taste.md` 2 Dec, "follows the cursor". The current engine
  does it.
- **Side B:** b8 R6 (Sajjacholapunt and Ball 2014, Medium): a face looking
  at the viewer keeps attention on itself; a face looking toward the text
  raises attention to the message. Canon 7 "Not watching". a3 allows gaze to
  follow hover on the phones (a spring retargeted, the right use).
- **Recommended default:** resting gaze on the product or headline; follow
  the pointer only within about 200 px, then return (b8 8.3).
- **Question:** none unless Omar objects.

#### D33. Crew names

- `handoff/crew/README.md`: Closer, Counter, Planner, Chaser. b8: "Chaser"
  reads against the anti-surveillance stance; rename if names go public.
- **Default:** keep names internal; the site shows colours and jobs, not
  names. **Question:** "Will the crew's names appear on the site?"

### B. Art and imagery

#### D8. Museum public-domain paintings on the page?

- **Side A: yes, a curated set.** a1: 66 usable works with licences and
  URLs; "the twelve I would start with" include Breitner building sites,
  the 1846 account book, the Meketre scribes, Rekhmire brickmakers, Hine,
  Sheeler, Weir, Burnham's Plan of Chicago at dusk, Hiroshige's *Evening
  Glow at Seta Bridge*, Vermeer's *Woman Reading a Letter*, Mahmoud Said.
  Strength: **Strong on licence**, **Weak** on fit (a1 rates its own usage
  rules as judgement). b2: Dia uses NGA paintings inside its product with a
  mono caption (Strong observation).
- **Side B: no mood paintings.** a2: "Oil paintings are a trend from US AI
  startups and fail canon test 3 ('swap the name for any AI startup')"; use
  at most one painting, and only if it shows building work. b2 8.2: use
  "with care, and probably not as the main art"; Orientalist views fail
  canon 10; prefer commissioning an Egyptian painter. NN/g: decorative
  images are ignored, information-carrying images studied (Strong finding).
  FINAL's photography rule names real sites, not paintings.
- **Specific risks inside a1's own list:** Vermeer and Hiroshige show no
  building work (the exact mood art a2 rejects); Rekhmire and Meketre come
  from a tomb and a funerary model (close to FINAL's "no ruins ... religious
  sites" and the tourist-Egypt read, my judgement, Weak); Hine's workers
  have no harnesses (a1 itself keeps them away from safety copy); Mahmoud
  Said's status is "PD-Egypt", Moderate licence, a lawyer check for US use.
- **Cost of A:** looks like every 2026 AI startup (b7 lists painted
  landscapes as one of the gallery trends), dilutes the one-medium rule
  (a2 point 5), adds weight and credit duties.
- **Cost of B:** loses a cheap source of warmth and "world-class" signal for
  an older buyer who finds plain pages least appealing (Reinecke and Gajos
  2014, d = 1.8 for over-50s, Strong).
- **Recommended default:** no paintings as mood art on the home page. One
  optional "old record" moment (the 1846 account book of hours, Met, CC0)
  beside the evening PDF, captioned in Plex Mono, if Omar likes it. Warmth
  comes from the wall, real site photos and the product.
- **Question:** "Do you want museum art on the page at all? If yes, only
  as one 'records have always been kept' moment, or more?"

#### D9. One art medium, and who makes it

- `FINAL.md`, b7 5.3, a2 point 5: one owned medium. FINAL's medium is the
  masonry wall + the crew + real site photography.
- a2 also proposes paper objects, a carbon site diary and a Klarable seal
  stamped on the PDF; a1 paintings; b2 a commissioned Egyptian painter; t1
  (Omar on Alunaut) Hyperbound-style line drawings by "artist" agents.
- **Recommended default:** wall + crew + real photos + the product's own
  paper (the PDF, signatures, a stamp only if it is Klarable's own and never
  imitates an official seal, as a2 itself warns). No second illustration
  style. Explanatory line drawings (t2's report parts) only in the brand's
  pen and palette.
- **Question:** "Should we commission a named Egyptian illustrator or
  painter for the brand art, or keep everything drawn in code from the
  brand system?"

#### D10. Real photography: what, and when

- `FINAL.md` and `mascot-role.md` put real site photography at Level 1
  ("everywhere, always present"); canon 8 "never only on a white page". The
  live site has none (t4). b6 and c3: documentary photos and real founder
  photos carry trust (NN/g, Strong).
- The interim set is Wikimedia (credits needed; BY-SA derivatives stay
  BY-SA, a1 and a2). The Cairo shoot brief exists. Gulf imagery is thin in
  open collections (a1).
- **Recommended default:** interim licensed photos with visible credits now,
  replace with the Cairo shoot; real founder photos or a clean type card
  until they exist. **Question:** "When is the Cairo shoot, and do founder
  photos exist we can use?"

#### D32. "No AI-generated art" versus art drawn by agents

- `mascot-role.md` §6: "No AI-generated variants in public material", and
  only Omar and named illustrators draw new poses. a2: "No AI-generated
  images anywhere". Canon 9: "nothing that looks generated".
- Omar on Alunaut (t1 M5): "have agents that are artists draw them". The
  current crew is drawn in code by agents, and v3 was redesigned by agents
  without a decision on record.
- **Recommended default:** read "AI-generated" as output of an image
  model. Vector art written in code by an agent from `crew.py` and the
  brand system is allowed; any new pose or new character form needs Omar's
  yes first.
- **Question:** "Does 'no AI-generated art' ban only image-model output, or
  also art agents draw in code? And may agents add crew poses without your
  sign-off?"

### C. Motion

#### D11. How does scroll drive the story?

The files give five different rules:

| Source | Rule | Strength |
| --- | --- | --- |
| b1 (Granola, shipped CSS) | Native scroll-driven CSS; elements move while you scroll, then stop; three sticky moments incl. a 200vh hero runway | Strong (observed code) |
| a3 | Scroll is the only clock; art layers may be scroll-linked, small travel (max 24 px), ending by `cover 40%`; content reveals once; no pins over 1.5 viewports; no text inside a pinned or scrubbed area | Moderate (synthesis of NN/g, Emil, Apple) |
| c5 | Trigger once, then stay; never pin more than about one screen; content must read as a static picture with a caption | Moderate (NN/g, NYT Tse) |
| t1 S3 / t2 (Alunaut) | "Scroll that selects states instead of scrubbing a sequence"; dwell-to-play; pinned tracks of 200 svh or less; phones prefer tap-through | Omar (via the Alunaut build he praised; S3 is an agent summary) |
| brand motion README | "Backgrounds never move (no parallax)"; "reveal once" | Omar-approved brand system |

- **What settles part of it:** NN/g Scrolljacking 101 (fetched this run):
  if used at all, "only for showcasing critical pieces of information",
  place it "below the fold", keep it short ("severely exacerbated when
  scrolljacks were excessively lengthy"), "we advise against including
  important content inside of a scrolljack section", and the guidance
  heading "Avoid Scrolljacking on Mobile". Native scroll with a pinned
  stage is not scrolljacking in NN/g's sense, but the same advice on length,
  text and mobile applies.
- **Recommended default:** a3's rules, with t2's "select states" for the one
  showpiece: one pinned stage at most, below the fold, at most about 1.5
  viewports, step captions outside the pinned area or repeated in plain HTML
  after it, tap-through steps on phones, end state under reduced motion.
- **Question:** "Is one pinned scroll showpiece allowed (for example the
  report building itself part by part), or should every section scroll
  freely?"

#### D12. Staggered entrances: banned or the brand's own rule?

- **Side A: no stagger.** Omar on Alunaut (t1 M37): "don't do unnecessary
  animations such as staggering components when entering the screen. I
  think this is the thing you tend to do a lot of the time". Strength:
  **Omar**, said on another project.
- **Side B: stagger is in the brand.** `brand/handoff/motion/README.md`:
  "Siblings stagger in build order ... courses 140 ms, list items 40 ms (at
  most 6 staggered)". a3 keeps "stagger 40 ms, max 6". t3's hero lays
  courses 140 ms apart; b8's hero has reports arrive "one at a time". The
  current H1 rises word by word (60 ms), which c1, s1 and a3 all say to
  remove (it delays LCP; s1 measured the sub-line as the LCP element at
  2.46 s, Strong).
- **Cost of A:** the wall-laying beat, the brand's signature motion,
  becomes a fade.
- **Cost of B:** repeats the habit Omar named; hurts LCP if applied to text.
- **Recommended default:** no stagger on text, cards or lists. The only
  sequence is the wall being laid, treated as one representational animation
  (it shows "one block a day", which is the kind of motion that helps
  understanding, Höffler and Leutner 2007, Strong), kept under 600 ms in the
  hero (a3) or driven by scroll below it. Hero text at full opacity in the
  first paint.
- **Question:** "Your 'no staggered entrances' rule from Alunaut clashes
  with the brand's course-by-course laying. Is the wall being laid the one
  exception?"

#### D13. Hover lift on cards

- a3 4.1: "Hover lift on a card or phone, 240 ms, max 4 px up".
- Omar (t1 M40, M27): "when I hover on a project, I don't want to see the
  image move upwards"; no zoom on hover.
- **Settled by Omar.** a3 should be corrected: hover changes background
  tint only; press scales to 0.97.

#### D14. Loops, idle life, and the JavaScript crew engine

- `taste.md` 2 Dec: alive, blinks. Brand motion README: "Nothing loops
  except a loading indicator". c5: "Keep all motion in CSS ... with no
  animation library". t4: 13 crew stages each run a 120 Hz physics loop;
  mobile TBT 340 ms, main thread 5.3 s (Strong, Lighthouse).
- **What settles the accessibility part:** W3C SC 2.2.2 (fetched this run):
  for moving or blinking content that "starts automatically", "lasts more
  than five seconds" and "is presented in parallel with other content",
  "there is a mechanism for the user to pause, stop, or hide it". So an idle
  crew that blinks forever beside the H1 needs a pause control or must stop
  within 5 seconds.
- **Recommended default:** idle life stops within 5 s (or on first scroll),
  one engine instance runs at a time, off-screen stages pause, reduced
  motion shows still poses. Keep the engine (it is good craft, t3); cut the
  number of stages.
- **Question:** none; this is a build rule that serves both sides.

#### D15. How big is the one celebration?

- `taste.md` supervote: "big moment needs more celebration cause it's a big
  moment". `mascot-role.md`: Sent at 56 to 72 pt, "short burst (motion
  carries the celebration, not size)", "no confetti on routine saves". a3:
  2.8 s, spring overshoot, optional palette chips that fall within 1.2 s,
  once per page view.
- **Recommended default:** a3's spec at the Sent moment only, size within
  `mascot-role.md`, chips allowed once because Sent is not routine.
- **Question:** "On the website, may the Sent celebration be bigger than in
  the product (for example palette chips and a larger block)?"

### D. Copy, positioning and structure

#### D20. The hero headline

- **Status in the repo:** `approved-copy.md` lists the hero headline as
  **not approved** ("Omar picks it ... until then a marked placeholder").
  The live H1 is "Every site's daily report, on your phone by evening."
  (`v2/copy.ts`, checked).
- **Side A: keep it.** c1: passes NN/g's competitor and opposite tests,
  about a 5th-grade read (Strong method, applied by an agent). s2, g2:
  "great for people", keep it and add a definition line.
- **Side B: change it to name construction and Klarable Field.** t4: "site"
  is ambiguous (website or building site), "construction" appears nowhere in
  the body. s3 and g1: title, H1, og:title and first paragraph should agree
  (Google title-link guidance, Strong). b6 offers new options, including "The
  daily site report, written on site and sent by six" (a time claim, see
  section 4).
- **Factual error in two files:** s3 7.1 and g1 question 4 say today's home
  H1 is "Before anyone asks." It is not; that is the owner section's H2.
  Their H1 advice should be read against the real H1.
- **Recommended default:** keep the current H1 as a draft. Directly under
  it, one sentence under 150 characters (g2: one citation span holds it
  whole), for example "Klarable Field is a daily site report app for
  construction and contracting companies in Egypt." (g2's draft, 94
  characters). Title: "Klarable Field: daily site reports for construction
  companies" or similar, matching that line.
- **Question:** "Do you approve 'Every site's daily report, on your phone by
  evening.' as the H1, with one plain line under it that says Klarable
  Field, daily site reports and construction?"

#### D21. An eyebrow above the H1?

- **Side A: add one.** c1: "Keep the H1. Add an eyebrow" to front-load the
  category; t4: "Daily site reports for construction companies" as an
  eyebrow. b7: announcement chips are common in 2026 galleries.
- **Side B: no badges or eyebrows.** Omar (t1 M40): "no badges before the
  headers. Badges signify that something is AI generated." S3 (agent
  summary): no all-caps, no mono eyebrows.
- **Settled by Omar** unless he says the Alunaut rule does not carry over.
  The category goes in the line under the H1 (D20), not above it.

#### D22. Company brand or Klarable Field?

- **Side A: company first.** `taste.md` hard rule: "Company brand,
  character-led (Aave, Grok Bot), not Field/CRM product branding".
  `approved-copy.md` factual descriptor: "Operations software for
  construction, contracting and trading companies." s2's entity sentence
  starts there.
- **Side B: lead with Klarable Field and the job.** s3, g1, g2, t4, c1, b6,
  u5: the only thing to sell and to rank for is daily site reports; "operations
  software" is "a shelf that nobody searches" (s3); NN/g: say what you do,
  especially if new (Strong). `FINAL.md` itself names "Klarable Field" as the
  website lockup.
- **Cost of A:** a vague category for a stranger and for search; AI
  assistants repeat what the page says (c4, Gartner 2025, Strong).
- **Cost of B:** the company looks like a one-product shop; the later CRM and
  office app need a home.
- **Recommended default:** the company is the wordmark and the brand; the
  page's words sell Klarable Field. Keep the descriptor in the footer,
  Organization schema and `/about`. Remove `/crm` and `/office` from the
  index (FINAL: "not for the website yet"; t4, s1).
- **Question:** "May the home page lead with 'Klarable Field, daily site
  reports' in the title and the line under the H1, with 'operations
  software' kept for the footer and About?"

#### D23. Slogan section headings

- `approved-copy.md`: "Before anyone asks." is approved as the owner
  section's heading; "Built one day at a time." as a section headline.
- c8: on phones people scan headings; "for a reader whose English is a
  second language, a slogan heading carries no meaning on its own" (EF EPI
  Egypt 452, Moderate; NN/g layer-cake, Strong). c5: headings should state
  the answer, not tease.
- Also: t3 uses "Built one day at a time." for the founders section; t2 for
  the record section.
- **Recommended default:** keep each approved line as the large display
  line, and make the first sentence under it say the job in plain words
  ("Every site on one screen: who sent today's report..."). One home for
  "Built one day at a time.": the record or wall section, where it is literal.
- **Question:** "Can approved lines stay as headings if a plain sentence
  sits right under each? And where does 'Built one day at a time.' go: the
  record section or the founders?"

#### D24. Page length

- c5: 8 to 10 sections, 600 to 900 words. t4: 775 words is "thin for
  ranking". s3, g1: depth goes on `/field`, a template page and a guide, not
  the home page. t2: at most about four heavy showpieces. Omar (t1): "way
  more", but "not drastically change it".
- **Recommended default:** about 900 to 1,100 visible words, 9 to 10
  sections, four showpieces at most, FAQ answers in the HTML. Depth on
  linked pages. **No question.**

#### D25. Where objections and the FAQ sit

- t4: move the FAQ to the end. c6: objection-first, answers inside the story
  plus a FAQ (two meta-analyses on two-sided messages, Strong). b1: Granola
  answers objections right after the hero.
- **Recommended default:** answer the top three worries (engineers won't
  use it, data, price) inline where they arise; FAQ of 6 to 8 questions
  after founders, before the final CTA. **No question.**

#### D27. Role tabs or one story?

- b7: role or industry tabs are a 2026 pattern. c4 (Gartner 2024, Strong):
  content aimed at one person cut group consensus by 59%; group-relevant
  content made a high-quality deal 3 times more likely. u5: one story from
  each seat. c5: tabs hide content (NYT, Moderate).
- **Recommended default:** one story, one day, seen from each seat. No
  role tabs. **No question.**

#### D28. Hands-on demos: which, and how many

- t2: top ideas are "Drag the day" (a slider) and "The report builds
  itself"; DialKit-style controls (Omar on Alunaut). c4: a cost calculator
  with the visitor's own numbers (Gartner value affirmation, Strong that it
  helps, form untested). c5: "Steppers, tabs, sliders and hover reveals lose
  people" (NYT, Tse 2016, Moderate); "Try it" is the one tap allowed.
- **Recommended default:** one hands-on centrepiece (the 4-step Try-it
  phone ending in Send, already built and praised in t4), plus one
  scroll-driven explainer. No calculator in v1 (no real time data to anchor
  it, and it risks reading as an invented number).
- **Question:** "Which is the centrepiece: the phone you fill yourself, or
  the report that builds itself as you scroll? Both, with one on /field?"

#### D29. The origin story

- The live page says "Klarable Field started as apps Omar built for two
  contracting companies in Egypt. Their engineers use them on site every
  day." (`v2/copy.ts`, CONFIRM).
- `klarable/CLAUDE.md`: code from the Alunaut and Argonaut apps may not be
  imported until the written transfer is signed, and no Alunaut or Argonaut
  names appear. t4: "every day" is a usage claim about client companies.
  k5: "Built by contractors, for contractors" is taken (Tenna trademarks
  it).
- **Recommended default:** remove the origin and usage claims until the
  transfer is signed and Omar approves the wording; use the founders' own
  experience in plain words instead.
- **Question:** "May the site say Klarable Field grew out of apps you built
  for two contracting companies, before the code transfer is signed? If yes,
  in what words?"

#### D30. How far to lean on records and claims

- **Side A: records are money.** u3: "The day you don't write down is the
  day you can't charge for" (SCL Protocol, Walter Lilly, FIDIC 20.1 via
  Obrascon, Strong); t2 #11 "Eight months later" as the owners' emotional
  close; k5: Aconex's "Nothing can be deleted or edited".
- **Side B: never claim a legal effect.** g5 do-not-say: no "legally
  binding", "court-admissible", "tamper-proof", "FIDIC-compliant", "protects
  your claims"; no "evidence", "litigation" in the hero. Brand tone is calm
  (u3 agrees: "do not make the page about lawsuits").
- **Recommended default:** a second-layer section on the record, product
  facts only ("dated, signed, with photos, kept; open any day again"), g5's
  safe wording, using "On the record." only if Omar approves it.
- **Question:** "May we use 'On the record.' for the record section, and is
  a calm 'when someone asks, you have the record' section welcome?"

#### D34. "Clear" as a word

- t3: the see-through eyes are "quietly 'clear'. Klar = clear". k4:
  PlanRadar's global and Arabic headline leads with "Clarity" ("وضوح في كل
  خطوة"), so "clarity" as a bare word collides. **Default:** keep the idea
  in the art, never headline "clarity". **No question.**

### E. Brand surface

#### D26. White ground or cream?

- **Side A: white, no cream.** `taste.md` 2 Dec: "use white background
  please", "no cream". Strength: **Omar**.
- **Side B: cream or warmth.** `FINAL.md` (2 Dec, earlier) cream #F8F2E8; b6
  and k5: cream sets Klarable apart from a dark, orange category (Moderate,
  observed); b7: six of fifteen gallery picks open on warm grounds; a2:
  Reinecke and Gajos 2014, over-50s rate plain colourless pages least
  appealing (d = 1.8, Strong); b1 suggests "ink on cream" for the footer.
- **Note:** `FINAL.md` and the 2 Dec lines in `taste.md` disagree with each
  other. FINAL is "the single list of what is final", yet the later taste
  entries override it for the website. FINAL needs a line saying so.
- **Recommended default:** white, as Omar said. Bring warmth through real
  photos, the stone wall, one Sky field per view and full-width photo bands,
  never through cream.
- **Question:** "White stays for the website. Should FINAL.md say so, and
  may photo and wall bands bring the warmth back?"

#### D31. Photos with place versus "we don't track people"

- `lib/products.ts`: "Photos with time and place. Every photo keeps when and
  where it was taken." Home bento: "Every photo shows when it was taken and
  on which site." FAQ: "Does it track where my people are? No. We record the
  work, not the people."
- Canon 7 "Not watching"; insights 5 "Field users fear surveillance"; g5:
  no "GPS tracking of workers"; location in photos is personal data under
  Egypt's Law 151 (g5).
- **Recommended default:** say "on which site" (a site tag), never "where"
  or GPS, until the product's behaviour is confirmed.
- **Question:** "Does the app store GPS location on photos, or only the
  site name?"

### F. Contact and commercial

#### D16. WhatsApp: the enemy or the channel?

- **Side A: name WhatsApp as the enemy.** k2: Fonn's hero "No more WhatsApp
  threads" (Strong observation); k3: Onsite "Stop losing money on WhatsApp
  chaos"; t2 #6 "the pile becomes a page"; b1's example sub "No chasing, no
  WhatsApp photos"; `platform.md`: "the WhatsApp pile".
- **Side B: WhatsApp is the buyer's tool and our contact channel.** g4: work
  groups are normal (NUQ 2019, 43% of Egyptian group messagers have a
  co-worker group, A-rated survey); habit is the main adoption blocker, so
  "no more WhatsApp" enlarges it. k4: Opteam already owns "Turn your
  WhatsApp chats into daily reports". c2: WhatsApp first in the contact
  chooser once there is a number. u4: "Klarable keeps WhatsApp speed and
  adds the record."
- **Recommended default:** g4's framing. The enemy is the scroll, not the
  app ("Today the day's work is spread across WhatsApp groups, voice notes
  and an Excel sheet written at night."). Peace line: "Keep WhatsApp for
  talking. Keep the record in Klarable." No WhatsApp in the hero. "The PDF
  lands in your WhatsApp" only once it ships.
- **Question:** "Do you approve 'Keep WhatsApp for talking. Keep the record
  in Klarable.' as our stance, and is there a WhatsApp number for contact?"

#### D35. Calendar booking

- c2: chooser = WhatsApp, then "Pick a time" (calendar), then email. The
  brief: email now, WhatsApp later.
- **Default:** email now (the current dialog is good, c2); add calendar
  only if both founders keep a shared calendar. **Question:** "Do you want
  a 'pick a time' calendar link now, or email only until WhatsApp?"

#### D17. Pricing on the page

- **Side A: say how pricing works.** c6: hiding price reads "evasive and
  untrustworthy" (NN/g, Strong); ship level C now (unit, who is included,
  no setup fee, cancel any month, written price within one working day),
  level B after three founding companies. g3: buyers name hidden pricing,
  per-head charges, surprise renewal and lock-in as the betrayals (Moderate,
  reviews). AI assistants cannot fill a form (c6).
- **Side B: no prices yet.** The brief and `approved-copy.md`: no prices
  unless Omar supplies them. The live FAQ says only "A monthly price ... we
  send you the price in writing" (CONFIRM).
- **They are compatible** if level C contains only decided facts. Every
  bracket in c6's draft is undecided (unit, setup fee, billing, currency,
  reply time).
- **Recommended default:** a short "How pricing works" block with only the
  facts the founders confirm; never "contact sales" alone; no number.
- **Question:** "Which of these are true today: priced per site, everyone on
  the site included, no setup fee, monthly with cancel any month, price in
  writing within one working day?"

#### D18. Risk reversal and founding companies

- c3, c6: one site first, a fixed trial, leave any time, keep your reports;
  frame the first customers as founding companies with an honest deal
  (Eisend 2006, Strong for two-sided messages; risk reversal Moderate).
- **Question:** "Will you offer a founding-company deal or a trial on one
  site, and on what terms?"

### G. Language and search

#### D19. English only versus an Arabic plan

- **Side A: English only.** `FINAL.md`, `taste.md` hard rule (29 to 30
  Nov). c7: English is fine for this buyer if written plainly (K-rated
  reasoning). s1 and c7: no hreflang until Arabic pages exist; "Hreflang
  that points at a 404 is worse than none" (Google docs, Strong).
- **Side B: Arabic matters now.** g1 and k4: Arabic search is the open
  field; no vendor targets "تقرير يومي" in titles (B and Strong
  observations); g1 drafts `/ar/` pages and titles; s1 drafts the full
  `/ar/` plan with IBM Plex Sans Arabic (which FINAL does not list). g5: the
  Egyptian privacy notice must be in Arabic under Law 151 (B-rated via law
  firms and DLA Piper). The product itself is in Arabic (FACTS, CONFIRM
  wording), so screenshots will show Arabic on an English page (c7: a good
  local signal, "if and only if it does").
- **Recommended default:** English site. One Arabic privacy notice beside
  the English one, as a legal page, not a marketing page. Arabic UI shown in
  product shots only if the app ships it. No `/ar/` and no hreflang until
  Omar decides.
- **Question:** "Does 'English only' allow a legally required Arabic
  privacy notice? And is an Arabic site (`/ar/`) ever on the plan, or out for
  now?"

---

## 3. Factual disagreements between files (not decisions, just fixes)

| What | Files | What is true (checked) |
| --- | --- | --- |
| Live home H1 | s3 7.1, g1 Q4 say "Before anyone asks." | It is "Every site's daily report, on your phone by evening." (`v2/copy.ts` line 5). "Before anyone asks." is the owner H2 |
| Number of CONFIRM markers | t4 says 26 | 26 grep hits, but 3 are header comments and 1 marks the 4-item FACTS block. So 22 single tagged claims plus a block of 4 facts |
| Signatures on a report | FACTS: engineer, PM and safety officer; INSIDE: "engineer, then the project manager"; home PDF shows 2 | Product fact unknown; pick one and confirm |
| People on Tower B | home 26; `/field` and `lib/copy.ts DAY` 17 (t4) | Sample data mismatch; align |
| Report parts | "Four short steps" in Try-it; the real report has 9 parts (t4); INSIDE lists 7 | Say "four of the report's parts" or show all |
| Crew on Safety | `INSIDE` gives the Safety part a crew colour and expression | `mascot-role.md` puts safety in the no-character zone |
| Granola's "footer video" | Omar's memory | Not on the current site (b1, a2, two checks); Clay has one (a2) |
| The crew's render | c8 says "load the 3D crew" | The brand says flat 2D; v3 is extruded (t3) |
| `mascot-role.md` versus `taste.md` 2 Dec | b5 says update mascot-role; t4 says update taste | Depends on D1 |
| `FINAL.md` versus `taste.md` 2 Dec | FINAL: cream, crew never leading; taste: white, no cream, crew leads | FINAL needs a website section that records the 2 Dec overrides |
| `/crm` and `/office` | FINAL: not for the website yet | The footer links them and they are indexable (t4, s1) |

---

## 4. Claims used in copy that no file verified

Every item below is either marked `CONFIRM` in the code or is shipped or
proposed without a marker. None was verified by any research file. The
Field app's code is not in this repo, so I could not check any of them
either. They must be cleared with Omar before launch.

### 4.1 Tagged CONFIRM in the code (22 lines plus the FACTS block)

`apps/website/src/components/v2/copy.ts`:

1. "We show it to you in 30 minutes, at your office or on a call." (hero
   line; office visits outside Cairo or in the Gulf?)
2. "Photos keep their time. Every photo shows when it was taken and on which
   site."
3. "Find any day. Pick a date and read that day's report."
4. "We meet. At your office or on a call. You show us how reports work
   today."
5. "Klarable Field started as apps Omar built for two contracting companies
   in Egypt. Their engineers use them on site every day." (see D29)
6. Mohammed Shoukry "Meets you and sets up your first site."
7. "30 minutes, at your office or on a call. Tell us about one site and we
   set up its first report."

`apps/website/src/lib/copy.ts`:

8. "A 30-minute demo, at your office or on a call."
9. "It grew out of apps built inside two working companies in Egypt."
10. "Klarable didn't start in a software office ... their engineers use them
    on real projects."
11. Mohammed "meets each new company and sets up the first team with your
    engineers."
12. FAQ price: "A monthly price ... we send you the price in writing."
13. FAQ: "On the first day we sit with your engineers and set it up on their
    own phones."
14. FAQ: "Only the people in your company that you add. Each company's
    records are kept apart." (multi-tenant by design per `CLAUDE.md`, but
    the product must exist that way)
15. FAQ: "Does it track where my people are? No." (see D31)
16. "30 minutes. We walk through one day on a sample site ... we set up one
    team first."
17. "At your office or on a call. You show us how it works today: WhatsApp,
    paper or Excel." (visits)
18. "Klarable started as apps for two working companies in Egypt."
19. "We record the work, not the people. We don't follow anyone's location."

`FACTS` block (one CONFIRM comment covers four claims, said to be "checked in
its code", wording to confirm):

20. "In Arabic. Written for site engineers" (and the FAQ's per-engineer
    language choice).
21. "A PDF every evening. Each report goes out by email as a PDF when it's
    sent." (and "to the people you choose")
22. "Signed off: the site engineer, the project manager and the safety
    officer sign each report." (conflicts with the 2-signature PDF)
23. "Built on real sites: it grew out of apps two working companies in Egypt
    use every day."

`apps/website/src/lib/products.ts`:

24. "When a client or a consultant asks what happened on the 12th, open the
    12th." (earlier days open by date)
25. CRM: "The RFQ comes in by WhatsApp, phone or email. It becomes a cost
    sheet, then a quote." (unlaunched product)
26. Office: "When rev E is approved, rev D is marked superseded ..."
    (unlaunched product)

### 4.2 Shipped or proposed with no marker

- **Offline sync**: `products.ts` "Works without signal. Fill it in on the
  slab or in the basement. It sends when the phone is back online." Also
  proposed by s3 ("Works offline on any phone" as an H2), b1 ("works offline
  on site"), b7 ("Works with no signal"). g3 and k6: missing offline is one
  of the top reasons field users drop a tool, so a false claim here is the
  most costly one on the list. c6 suggests admitting "no offline sync yet, if
  true"; g3 adds: then say what protects the report (autosave).
- **Photo time stamps and place**: `products.ts` "Photos with time and
  place. Every photo keeps when and where it was taken." Is it EXIF or server
  time, a site tag or GPS? (D31)
- **Reminders**: "Press Remind and the engineer gets a message." (push, SMS
  or WhatsApp?)
- **Weekly totals**: "Weekly totals, from the daily reports."
- **Report speed and timing**: "See how fast your engineer sends it"; b6's
  "sent by six" and "Sent 18:04"; b7's "Report sent 7:00 pm"; u4's "5-minute
  phone form" (k4). No file measured fill time; c6 lists it as a founders'
  fact to measure.
- **Delivery to WhatsApp**: u5 "The PDF goes to the owner and the WhatsApp
  group by itself [if true]"; g3 "they get the PDF by email or WhatsApp".
- **No account needed for consultants and clients** (g3, u5).
- **Edit history and locked reports** (g5 safe wording "Can't be changed
  without leaving a trace"; k5 "confirm product behaviour first").
- **Export and "your reports stay yours"** (c6, g3).
- **Where data is hosted** (c3, g5: needed for the privacy policy and the
  Egyptian transfer permit).
- **Reply times** for leads (c2: "only a time you can keep").
- **How Field runs**: web app in the phone browser, Android app, or both
  (s4 lists it among six facts Omar must supply).
- **Company facts** for schema and footer: legal name, founding date,
  address, +20 phone, founders' LinkedIn (s4, c7).

---

## 5. Recommended defaults in one place (what to build if Omar is silent)

1. Product leads the meaning; one canonical flat block leads the feeling.
2. Hero: H1 (current, draft) + one plain definition line + CTA + the product
   object on a short wall with today's Sky block; one block on the wall,
   eyes on the product.
3. Crew back to the canonical block with v3's engine; no props; 4 to 5
   moments on the page; none on the owner panel, PDF, price, data or FAQ.
4. No mood paintings. Art = wall + crew + real photos + the product's paper.
5. Native scroll; at most one short pinned showpiece below the fold;
   content reveals once; no stagger except the wall being laid; no hover
   lift; idle life stops within 5 s.
6. Lead with Klarable Field and daily site reports in words; company
   descriptor in footer and schema.
7. No eyebrow. Approved lines stay as display lines with a plain sentence
   under each.
8. WhatsApp: enemy is the scroll, not the app; contact channel once the
   number exists.
9. Pricing: "How pricing works" with only confirmed facts, no number.
10. English site, Arabic privacy notice if the lawyer confirms, no `/ar/`.
11. Remove origin and usage claims until the code transfer is signed.
12. Every CONFIRM item stays off the live page until Omar clears it.

---

## 6. The question sheet for Omar (answer in one pass)

1. **D1** Character as the hero, or product as the hero with one block
   alive beside it?
2. **D2** Pick a hero: product + block on the wall / wall with one block
   awake / owner card with blocks as site avatars / site photo with a
   product card.
3. **D3** Crew back to one body (the wall's block, option-14 holes with
   pupils, colour only), or keep v3's four shapes?
4. **D4** On the owner section: no crew, crew beside the panel, or crew
   inside as site avatars?
5. **D8** Museum art: none, one "records have always been kept" moment, or
   more?
6. **D9** Commission a named Egyptian illustrator, or keep all art in code
   from the brand system?
7. **D10** When is the Cairo shoot? Do usable founder photos exist?
8. **D11** One pinned scroll showpiece allowed, or every section scrolls
   freely?
9. **D12** Is the wall being laid the one exception to "no staggered
   entrances"?
10. **D15** May the Sent celebration be bigger on the website than in the
    product?
11. **D20** Approve the H1 plus one plain line naming Klarable Field, daily
    site reports and construction?
12. **D22** Lead the home page with "Klarable Field, daily site reports",
    keeping "operations software" for footer and About?
13. **D23** Approved lines as headings with a plain sentence under each?
    Where does "Built one day at a time." go?
14. **D28** Centrepiece: the phone you fill yourself, or the report that
    builds as you scroll?
15. **D29** May the site mention the two contracting companies before the
    code transfer is signed? In what words?
16. **D30** Approve "On the record." and a calm record section?
17. **D26** White stays; record it in FINAL.md, and let photo and wall bands
    bring warmth?
18. **D31** Does the app store GPS on photos, or only the site name?
19. **D16** Approve "Keep WhatsApp for talking. Keep the record in
    Klarable."? Is there a WhatsApp number?
20. **D35** Calendar link now, or email only?
21. **D17** Which pricing facts are true today (per site, all users
    included, no setup fee, monthly, price in writing within one day)?
22. **D18** A founding-company deal or a one-site trial, and its terms?
23. **D19** Arabic privacy notice allowed? Is `/ar/` ever on the plan?
24. **D32** Does "no AI-generated art" cover only image-model output? May
    agents add crew poses without your sign-off?
25. **D33** Will crew names appear on the site?
26. **Section 4** Go through the 26 tagged lines and the unmarked claims:
    offline sync, photo time stamps and place, reminders, weekly totals,
    signatures (2 or 3), office visits, fill time, WhatsApp delivery,
    consultant access without an account, export, hosting region.

After Omar answers, the answers should be written into `brand/taste.md` (one
dated section) and `brand/FINAL.md` (a website section), so research files
written on the 2 Dec premise stop steering builds.

---

## 7. Sources

Internal (all under `/root/repos/klarable/`):

- `brand/FINAL.md`, `brand/taste.md`, `brand/canon.md`,
  `brand/system/mascot-role.md`, `brand/handoff/copy/approved-copy.md`,
  `brand/handoff/motion/README.md`, `brand/handoff/crew/README.md` (line 128)
- `docs/landing/research/` art a1 to a3; benchmarks b1 to b8; buyers g4, g5,
  u1 to u5; competitors g3, k1 to k6; conversion c1 to c8; seo g1, g2, s1 to
  s4; taste t1 to t4
- Code at commit `136c574`: `apps/website/src/components/v2/copy.ts`,
  `apps/website/src/lib/copy.ts`, `apps/website/src/lib/products.ts`
- `klarable/CLAUDE.md` (code transfer and customer data rules)

External, fetched this run to settle a conflict:

- W3C, Understanding SC 2.2.2: Pause, Stop, Hide (WCAG 2.2):
  https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
  (Strong, standards body). Settles D14.
- NN/g, Scrolljacking 101:
  https://www.nngroup.com/articles/scrolljacking-101/ (Moderate,
  qualitative usability study). Informs D11.

External sources cited inside entries are the source files' citations, with
their ratings; see each file's own source list for URLs (for example NN/g
"How Long Do Users Stay on Web Pages?", Brom et al. 2018, Garretson and
Burton 2005, Sajjacholapunt and Ball 2014, Reinecke and Gajos 2014, Höffler
and Leutner 2007, Gartner B2B buying reports, NUQ Media Use in the Middle
East 2017 and 2019, Google Search Central on title links and hreflang).
