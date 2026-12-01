# 13: Curating creative work at AI scale, and keeping the founder aligned

Question: the agent team made about 500 sketches, about 40 research and review
documents and several rounds of brand concepts in one night. Omar can't read
it all and missed whole concepts. How do teams that generate at AI scale
curate, and what is the state of the art (2024-2026)? The document ends with
a concrete system for Klarable (section 6).

This builds on `10-fast-review.md`, which already covers contact sheets,
Lightroom culling, the Sprint "Decider", Pixar dailies, decision fatigue and a
phone protocol. It is not repeated here; this note adds what changes when the
volume comes from machines, and how to capture Omar's taste so it steers the
agents.

**About the sources.** Page fetches were blocked in this session (arxiv.org
and superside.com did not resolve; allowing them in the session's network
settings would let a later pass read the full papers). Facts below come from
search results that quote the primary page. **Verified** means the primary
source's own abstract or page snippet says it. **Vendor** means a company's
claim about itself, unaudited. **Inference** is my recommendation.

---

## 1. How studios use generative tools at volume

**What the record shows (verified unless marked):**

- **Pentagram, performance.gov (late 2024).** About 1,500 icons for a
  federal site. The team made a bespoke illustration style by hand (paint,
  cut paper), then used Midjourney to produce icons in that style. Paula
  Scher defended it as a tool whose use is the designer's responsibility,
  and argued that over 1,000 icons were not possible for five designers in
  three months. The backlash was large
  (https://www.creativebloq.com/design/ive-never-seen-anything-like-this-before-paula-scher-on-the-backlash-to-pentagrams-ai-government-website-design,
  https://gdusa.com/pentagram-federal-website-generates-ai-controversy/).
  The pattern: **humans set the style and the system; the machine fills the
  volume; humans select.** The concept was never delegated.
- **Collins.** Brian Collins writes that his studio used generative design
  systems well before the current wave and urges the industry to face AI,
  framing it as serving brand value and human judgment
  (https://www.thedrum.com/opinion/2025/04/30/ai-fear-and-the-future-design-there-nothing-less-creative-panic).
  No formal policy page was found.
- **Creative Boom's 2024 agency survey.** Agencies use generative tools
  mostly for art direction and mood boards; one used the output as the brief
  for a real photo shoot; UNLIMITED said AI artwork rarely makes the final
  pitch (https://www.creativeboom.com/tips/special-report-how-design-agencies-are-using-ai-in-2024/).
- **Critical Mass for Lipton (vendor case study via Adobe).** Over 500
  prompts, over 2,000 generated images, over 100 storyboards for one
  campaign (https://business.adobe.com/uk/blog/how-lipton-and-critical-mass-crushed-advertising-targets-with-generative-ai).
  Ratio worth noting: roughly 20 images per storyboard that survived.
- **Superside (vendor).** Says it has run over 12,000 AI-assisted projects
  with "50+ AI workflows" across briefing, production and QA, a "Brand Brain"
  context engine, and every brief, review and asset in one platform; its own
  framing is "AI handles the high-volume design work, humans focus on
  judgment" (https://www.superside.com/ai-excellence,
  https://superside.com/enterprise, https://superside.com/blog/scale-creative-production-with-ai).
  Its early retrospective reported one client project with 3,300+ images
  where AI did not save time or money but gave "a wealth of unique images to
  choose from" (https://superside.com/blog/ai-design-projects, snippet only).
  That is the honest version of the problem Omar has: volume is cheap,
  choosing is the cost.
- **In-house brand teams (Airbnb, Spotify, Duolingo).** I found no primary
  source describing their brand teams' generative exploration workflows;
  roundups that claim it cite nothing. Duolingo's CEO Luis von Ahn was
  reported in 2026 saying AI cannot yet match top designers and Duolingo
  won't trade quality for AI use
  (https://www.businessinsider.jp/article/2605-duolingo-ceo-luis-von-ahn-ai-cannot-top-designers-creativity/).
  **Treat any claim about these teams as unverified.**

**How they avoid drowning (common pattern, inference from the above plus
`10-fast-review.md`):**

1. **A human-made system comes first** (Pentagram's hand-made style,
   Superside's brand guidelines). Generation happens inside it, so most
   output is already on-brief.
2. **A layer of people between machine and client.** Art directors cull
   2,000 images to 100 storyboards; the client never sees the 2,000.
3. **The client sees routes, not outputs.** Generated work is a brief, a
   mood board or a stand-in, rarely the final pitch.
4. **One place holds everything** (Superspace, Frame.io), so nothing is lost
   even when most of it is never shown.

The failure in Klarable's night run is that layer 2 and 4 were missing: the
agents produced, and Omar was the first and only filter.

---

## 2. Selection interfaces and how fast people judge

| Method | What it gives | Cost | Evidence |
| --- | --- | --- | --- |
| **Swipe / keep-kill** (one item, 2-3 buttons, auto-advance) | coarse filter | ~1-3 s per item | Lightroom Pick/Reject culling (`10-fast-review.md` §2.6); Stitch Fix Style Shuffle: "Is this your style?", thumbs up or down, 10 billion+ ratings by 2022, ~1 million players a month (https://newsroom.stitchfix.com/blog/10-billion-interactions-and-counting-on-style-shuffle-the-data-powering-your-personalized-shopping-experience/) |
| **Pairwise "this or that"**, fitted with Bradley-Terry or Elo | a ranking among close options | many pairs: 14 comparisons per item for reliability 0.70, 37 for 0.90 | comparative-judgement literature (https://en.wikipedia.org/wiki/Adaptive_comparative_judgement); No More Marking reports 38 s average per essay pair, but essays are slow to read; adaptive pairing can inflate reliability (https://arxiv.org/html/2405.12694v1) |
| **Best-worst scaling** (see 4, pick best and worst) | fine ranking, fewer judgments | one tap pair per 4 items | with equal total annotations, BWS was significantly more reliable than rating scales; ~2N tuples suffice for N items (Kiritchenko & Mohammad, ACL 2017, https://aclanthology.org/P17-2074/) |
| **Star ratings / 1-10 scores** | absolute scores | slow, drifts | the worst of the four for a single tired rater (BWS paper above) |
| **Dot voting / supervote** (FigJam voting, Sprint) | group signal, then one decider | minutes | Sprint method (`10-fast-review.md` §2.5); FigJam voting not verified this session |
| **Status approval** (Frame.io "Needs Review" to "Approved") | a record of what is decided | per asset | Adobe/Frame.io docs (https://experienceleague.adobe.com/en/docs/platform-learn/tutorial-one-adobe/production/crpr5/ex2) |

**How fast can a person judge?**

- **Verified:** visual appeal of web pages flashed for 50 ms correlated
  strongly with ratings at 500 ms (Lindgaard et al. 2006, *Behaviour &
  Information Technology* 25:115-126,
  https://www.nature.com/news/2006/060109/full/news060109-13.html).
- **Verified:** Reinecke & Gajos (CHI 2013) explained about half the variance
  in appeal ratings after 500 ms exposure using visual complexity and
  colourfulness plus demographics (450 sites, 548 raters); complexity
  mattered more than colour
  (https://kgajos.seas.harvard.edu/papers/reinecke13aesthetics.pdf). Their
  2014 follow-up (2.4 million ratings, ~40,000 people) found the preferred
  level of colour and complexity **varies strongly by group**, e.g. by
  education and country (https://kgajos.seas.harvard.edu/papers/reinecke14visual.pdf).
  For Klarable: Omar's gut is fast and stable, but it is one person's gut,
  and Egyptian foremen may like a different level of complexity. His taste
  decides the brand; it doesn't replace the field test.
- **Inference on throughput:** gut keep/kill on a single image: 2-4 s, so
  ~15-25 per minute, sustainable for ~5-10 minutes. A this-or-that pair:
  3-6 s. A concept that needs a sentence read: 10-15 s. A research finding:
  a 1-line claim to agree or disagree with, 5-10 s. So in 12 minutes he can
  judge about 150 raw thumbnails **or** about 50 argued concept cards, not
  500 sketches plus 40 documents. Curation upstream is not optional.
- **Caveat (from `10-fast-review.md` §3):** first impressions are about
  liking the look. They say nothing about meaning, fit with the platform, or
  whether a mark works at 16 px. A fast kill is trustworthy; a fast keep
  still needs the critic checks.

---

## 3. Learning his taste from quick ratings

**State of the art, verified from abstracts:**

- **Reward models from pairwise choices.** Pick-a-Pic collected over a
  million real-user pairwise choices between two generated images and trained
  PickScore (a CLIP model fine-tuned with an InstructGPT-style reward
  objective); it predicts human preference better than earlier scorers, and
  images it selected beat an aesthetics predictor's picks 85% of the time in
  human tests (https://arxiv.org/abs/2305.01569). This is RLHF's reward
  model applied to images: **pairs in, a scoring function out.**
- **Personal profiles from few ratings.** Midjourney's personalization
  (June 2024) builds a per-user style profile from pairwise "which do you
  prefer" rankings plus likes; it started at 200 ratings, later 40 to start
  and "fairly stable by 200"; the profile is applied with `--p`
  (https://the-decoder.com/midjourneys-new-personalized-image-feature-lets-you-generate-images-in-your-preferred-style/,
  https://updates.midjourney.com/profiles-and-moodboards/). A heavy user who
  did over 6,000 ratings found many pairs uninformative
  (https://gwern.net/blog/2024/personalization): **random pairs waste the
  rater; pairs should be chosen where the model is unsure.**
- **Few-shot personal preference.** PPD conditions a diffusion model on a
  preference embedding extracted from a user's pairwise examples; with as
  few as four examples it won 76% against the base model
  (https://arxiv.org/abs/2501.06655). ViPer asks the user to comment on a
  handful of images, has an LLM turn the comments into liked and disliked
  visual attributes, and steers generation with those, no fine-tuning
  (https://arxiv.org/abs/2407.17365). ViPer is the closest to what Klarable
  can do today: **words and verdicts become an explicit attribute list.**
- **Personal taste differs, even among professionals.** DesignPref (Nov
  2025) collected designers' pairwise judgments on UI designs and found
  substantial disagreement between professional designers, and its title
  and framing argue for modelling each person's preferences rather than an
  average (https://arxiv.org/html/2511.20513v1; I saw only the abstract
  snippet, not its personal-vs-aggregate numbers). Stitch Fix's Latent
  Style puts clients and items in one learned "style space" from thumbs
  up/down, and treats dislikes as just as informative as likes
  (https://multithreaded.stitchfix.com/blog/2018/06/28/latent-style/).

**LLM-as-judge for design, verified:**

- GPT-4 heuristic evaluation vs 12 expert designers on 51 UIs: feedback
  sometimes wrong, still found useful (https://arxiv.org/html/2403.13139v1).
- Multimodal LLMs as UI judges: track human perception on some dimensions,
  diverge on others (https://arxiv.org/abs/2510.08783).
- On UICrit, expert human critiques still beat every LLM method tested;
  few-shot prompting yields shallow comments (https://arxiv.org/pdf/2606.05697).

**What this means for Klarable (inference):** Klarable will not train a
reward model; 200-500 of Omar's judgments is too few for a fine-tune and it
isn't needed. The workable version is the ViPer pattern plus calibration:

1. Store every verdict and every pair Omar makes.
2. An agent turns them into **written taste rules** with evidence ("kills
   faces drawn with two dots: 6 of 6 kills, 0 keeps").
3. The creative-director agent scores new work against those rules **and**
   predicts Omar's verdict before he sees it.
4. **Calibrate**: each round, compare predictions to his actual verdicts.
   Report agreement (e.g. "predicted 41 of 50, 82%"). Only when agreement on
   kills is high (say 90% over two rounds) may the agent hide predicted kills;
   until then it only reorders.
5. Always show him a few **predicted kills on purpose** (about 10% of the
   deck) to catch the model being wrong and his taste moving. Midjourney's
   lesson: spend his taps where the model is unsure, not on easy calls.

---

## 4. Briefing a leader in two minutes

- **BLUF.** US Army writing standard (AR 25-50): the recommendation,
  conclusion or reason for writing goes first, background after
  (https://en.wikipedia.org/wiki/BLUF_(communication),
  https://apps.dtic.mil/sti/pdfs/ADA402203.pdf). Bryan Garner's critique:
  sometimes "problem first, answer next" is clearer
  (https://www.abajournal.com/columns/article/should-the-bottom-line-be-up-front-only-with-context-says-bryan-garner).
  For Omar: one line of context, then the ask.
- **Decision memo shape** (inference, standard practice): *Decision needed*
  (one line, with deadline) / *Options* (2-3, each with one picture and one
  line) / *Recommendation* (which and why, in one sentence) / *What happens
  if you say nothing* (default). Each option links to its evidence.
- **The briefing reports coverage, not just picks.** The thing Omar lost
  overnight was not detail but **awareness that a concept existed**. So the
  first lines must be counts: "Overnight: 7 concepts, 512 sketches, 38 docs.
  Shown to you: 3 concepts. Held back: 4 (why, one line each)." A leader who
  sees what was held back can ask for it; a leader who doesn't know it
  existed can't.
- **Pipeline dashboard** (inference, Frame.io-style statuses): each concept
  has one status, shown as counts: New, Waiting for Omar, Keep, Deepen,
  Parked, Killed (with reason). This is the creative version of a sales
  pipeline view, and it is what makes "nothing missed" checkable.

---

## 5. Progressive disclosure: decision first, evidence on demand

- **Verified:** Nielsen defines progressive disclosure as showing only the
  most important options first and revealing specialised ones on request,
  on a secondary screen; he has recently applied it to briefing on long AI
  agent runs (https://jakobnielsenphd.substack.com/p/progressive-disclosure,
  https://en.wikipedia.org/wiki/Progressive_disclosure).
- **Layers for Klarable (inference):**
  1. **Brief** (2 min): the decision, the counts, 3 pictures.
  2. **Deck** (10-15 min): one card per concept or finding, keep/kill.
  3. **Concept page** (on tap): rationale, critic scores, contexts, sketches.
  4. **Source** (on tap): full research doc, all 80 thumbnails, the thread.
  Each layer links down; nothing in a lower layer is the *only* place a
  concept is mentioned. Every concept has a line in layer 1's index.

---

## 6. The system for Klarable

### 6.1 Roles

- **Makers** (designer, research agents): produce freely, but every concept
  is registered the moment it exists.
- **Creative director agent (CD):** the layer between machine and Omar. It
  culls, groups, writes cards, predicts Omar's verdicts and keeps the index.
  It never kills a *concept* on its own; it can drop *sketches* inside a
  concept.
- **Critics** (existing, `PROCESS.md`): score blind with the rubric.
- **Omar:** the only decider. Mohammed Shoukry can run the same deck as a
  straw poll.

### 6.2 The concept index: never miss a concept again

One file, `brand/index.md` (generated from `brand/index.json`), one row per
concept, every concept ever made, whatever round:

| id | name | one line | round | status | thumbnail | critic score | Omar's verdict | why | next | links |
|---|---|---|---|---|---|---|---|---|---|---|

- **Statuses:** New, Waiting for Omar, Keep, Deepen, Parked, Killed. Only
  Omar moves a concept to Keep, Deepen or Killed. The CD may move one to
  Parked with a one-line reason, and it still appears in his brief as
  "parked by CD" until he confirms.
- **Rule: nothing exists outside the index.** A concept folder without an
  index row fails a check script (`tools/index-check.mjs`: every
  `concepts/R*-*` folder and every research doc has a row). Runs before every
  brief is sent.
- **Rule: every concept is seen by Omar at least once**, as one card,
  before it can be Killed or Parked for good. "Seen" is recorded by the deck
  (card shown, verdict tapped), not assumed.

### 6.3 What the CD pre-filters, per overnight run

1. **Group** 500 sketches into concepts (the index rows). Typically 5-10.
2. **Inside each concept**, cull sketches to the best 3-6 by the rubric and
   the black-and-white, 16 px and silhouette tests (`tools/sheet.mjs`
   already renders sizes). Dropped sketches stay in the folder, linked.
3. **Research docs** become **claim cards**: one finding per card, in one
   sentence, with the source and the implication ("Gulf buyers distrust
   cartoon mascots. So: characters stay small in sales material. Agree?").
   At most 5 per day; the rest wait in the index under "Findings".
4. **Predict** Omar's verdict per card from the taste rules (6.5) and order
   the deck: uncertain first, likely keeps, about 10% predicted kills as
   controls. Until calibration passes (6.5), nothing is hidden, only
   ordered.

### 6.4 What Omar sees, and when

- **Morning brief** (2 minutes, phone, one page, published as the review
  page's first screen):
  1. *Decision needed today* (one line) and the CD's recommendation.
  2. *Counts*: concepts made / shown / parked by CD / waiting; sketches;
     docs; claim cards.
  3. *Three pictures*: the CD's top concepts in context (phone, report,
     WhatsApp avatar).
  4. *Held back*: every concept not in the deck, one line each, with a
     "show me" button.
  5. *What changed in the rules* since yesterday (6.5), in plain words.
- **Deck** (10-15 minutes, when he has time): the protocol in
  `10-fast-review.md` §4: Pass 1 Keep / Maybe / Kill per card with optional
  chips ("too cute", "too generic", "Arabic weak") and a voice note; Pass 2
  this-or-that between survivors (best-worst on groups of 4 when there are
  more than 8 survivors); Pass 3 one supervote.
- **Weekly** (15 minutes): the index page, filtered to Parked and Killed, so
  he can revive anything. One minute is enough to scan 30 rows.

### 6.5 Turning reactions into rules that steer the next round

1. **Capture**: `brand/rounds/<date>/reactions.json` (card, verdict, chips,
   voice-note transcript, pairs, time on card, predicted verdict).
2. **Extract** (ViPer pattern): an agent writes candidate rules from the
   reactions, each with its evidence count and card ids, into
   `brand/taste.md`:
   - *Hard rule* (3+ consistent verdicts, or Omar said it): makers must obey.
   - *Lean* (2 verdicts): makers should follow, the CD flags exceptions.
   - *Retired*: a rule broken by a card Omar kept, with the date.
   Omar sees new and retired rules in the brief and can strike any with one
   tap. A rule he didn't strike for two briefs is confirmed.
3. **Steer**: every maker prompt includes `taste.md` and the platform. The
   next deck mixes about 50% deepening of supervotes, 30% variants of keeps,
   20% new exploration (from `10-fast-review.md` §4.6), so the work doesn't
   converge on his first instincts.
4. **Calibrate**: the brief reports how well the CD predicted his verdicts
   ("predicted 41 of 50; missed 3 keeps"). The CD may hide predicted kills
   only after two rounds above 90% agreement on kills, and the hidden ones
   still show as a count and a list in the brief.
5. **Pairs feed a ranking**: this-or-that results update a Bradley-Terry
   score per surviving concept, shown in the index, so "which is ahead"
   is a number, not a memory.

### 6.6 Limits to keep in mind

- His fast taste is about look, not meaning; the critics and stress tests
  still gate (`PROCESS.md`).
- Taste rules learned from one person can lock the brand into his first
  instincts; the 20% exploration and the control cards are the guard.
- Reinecke's results say preferred complexity varies by audience; the
  foreman and owner tests matter as much as Omar's verdicts.

---

## Sources (all cited inline)

Verified from primary snippet: Lindgaard 2006; Reinecke & Gajos 2013, 2014;
Kiritchenko & Mohammad 2017; Pick-a-Pic; PPD; ViPer; DesignPref; the LLM-UI
judge papers; Stitch Fix; Midjourney personalization; BLUF/AR 25-50;
Nielsen; Pentagram via interviews. Vendor claims: Superside, Critical Mass /
Adobe. Not found: primary sources on Airbnb, Spotify or Duolingo brand teams'
generative exploration; FigJam voting details. Inference: the throughput
estimates, the decision memo shape and all of section 6.
