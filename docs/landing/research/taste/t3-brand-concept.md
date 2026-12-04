# T3: The brand concept, the mascots, and how the concept can carry the page

Track: read every file in `brand/` and explain the original concept and the idea behind the mascots. Check whether the current site honours it. Show how the concept could carry the landing page story.

What I read in full: `FINAL.md`, `platform.md`, `canon.md`, `decisions.md`, `taste.md`, `index.md`, `brief.md`, `R9-brief.md`, `system/mascot-role.md`, `discovery/insights.md`, `research/03-character-systems.md`, `research/09-grok-aave-bots.md`, `handoff/BRAND.md`, `handoff/crew/README.md`, `handoff/device/README.md`, `handoff/motion/README.md`, `handoff/copy/approved-copy.md`, `handoff/AUDIT-2dec.md`. Images I looked at: `handoff/crew/sheet.png`, `review/img/r1-blocks.png`, `runthrough/img/r4-hero.jpg`, `runthrough/img/r4-headline.jpg`, `eye-choice/img/14-hero.jpg`. Code: `apps/website/src/components/crew3/geometry.ts`, `crew3/stage.tsx`, `v2/hero.tsx`, `v2/owner.tsx`, `v2/props.tsx`, `v2/copy.ts`, `crew/awake-wall.tsx`, `app/globals.css`, and git history. I also took a screenshot of https://klarable.com on 4 Dec 2026 (1440 px wide).

Evidence labels: **[Repo]** a brand file or Omar's quoted words in it. **[Code]** the current site's source. **[Seen]** what I saw in an image or the live screenshot. **[Inferred]** my reading. Outside sources are cited through the brand research files that checked them. Where those files rated a source, I keep their rating.

---

## 0. Short answer

1. **Omar is right.** The brand had one strong idea, and the current mascots dropped most of it. The idea is **"every working day is a block laid on yesterday's, and today is the one Sky block."** [Repo: `handoff/BRAND.md`, `device/README.md`] The mascot was never a separate character dropped onto that world. **It is the wall's own unit, waking up**: a hollow concrete block whose cores are its eyes. It sits on the same mortar bed, has the same 1.90:1 shape and is made of the same stone. [Repo: `crew/README.md`, `sheet.png`]
2. **Crew v3 on the live site** (commit `92c843c`, 3 Dec) swapped that for four new shapes: a block, a pier, a kerb and a lintel. They come in saturated blue, yellow, red and Sky, with extruded 3D sides, **no pupils**, and white pill and slash eyes. Their props include hard hats and traffic cones. [Code, Seen] By my count it breaks **at least 12 written brand rules**. The worst: it moves toward Grok Bot's signature (white pill eyes on a flat coloured body), which `research/09` says Klarable must not use. It uses Sky for a character, when Sky is kept for "today". And it brings back 3D, which Omar said he hates.
3. **The wall, which carried the concept, is gone from the home page.** The old `AwakeWall` (a running-bond wall where today's Sky block is lowered in and one block wakes up) still exists, but only on About, the product pages and the 404. On home, the crew stands on rows of plain grey pills. [Code: `crew/awake-wall.tsx` is no longer imported by `app/page.tsx`]
4. **The concept can carry the whole page story**, which suits a Granola-style scroll page. It explains the product: one report a day, laid on the last, today's highlighted, the record growing. It also gives the art a reason to exist. See section 5 for a section-by-section plan.

---

## 1. The original concept, rebuilt from the record

### 1.1 Where it started: an insight about good work nobody sees

The platform (draft 2, 29 Nov) begins with two people [Repo: `platform.md` §1]:

> The foreman wants his day's work to count, but it disappears into a WhatsApp scroll, because the only things anyone notices on a site are the problems.
> The owner wants to know what happened today, but he has to chase it, because the truth of the site lives in other people's phones.

Where they meet: **"good work that nobody can see."** The enemy is "the WhatsApp pile": voice notes, blurry photos and reports written at night from memory (§2). The purpose: "Make the work of building visible, so the people who do it get the credit and the people who pay for it get the truth" (§7). Two values cost something: "the foreman's thumb over the manager's dashboard" and "**being seen over watching**" (§9).

`discovery/insights.md` adds the parts that later shaped the character:
- Insight 3: "The daily report is written for a fight that hasn't happened yet." The record matters because it builds up.
- Insight 4: "The person who does the work rarely gets seen doing it."
- Insight 5: "Field users fear surveillance software." The brand must be on the foreman's side.
- Insight 8: humour is how Egyptian site talk copes. "Laugh at the chaos, never at people."
- The category: "Nobody in construction software uses characters." The friendly, distinctive corner is empty.

### 1.2 The idea set the character's job. The form was left free.

The platform followed Jenni Romaniuk on distinctive assets: "the idea sets the character's **job and attitude**; its **form is free** and should be arbitrary and ownable, not a picture of the idea." [Repo: `platform.md` §5]

- **Job:** "arrives when a day is closed, and marks it. It thanks the person who closed it. It never appears on errors, money, safety."
- **Attitude:** "dry, on the crew's side, a little proud of a day done. Never cheerleading, never watching."
- **Graphic device to explore:** "a strip of days. Closed days solid, a missing day a visible gap."
- **Not:** "eyes as the concept, construction lines as decoration."

The line "Close the day" was later banned. Omar called it "generic and kind of stupid". The meaning under it survived in the approved line **"Built one day at a time."** [Repo: `approved-copy.md`]

### 1.3 Why a hollow block won, and what each detail meant

Round 1 tried six characters (Blocks, Board, Stamp, Level, Letterfolk, Tool crew). All four judges ranked **Blocks** first. [Repo: `decisions.md`, 29 Nov] The others died for reasons that became rules. Level had one eye in a frame, which reads as watching. Tool crew's tripod read as CCTV. Letterfolk looked like a kids' alphabet. Each later round made the block mean more:

| Detail | What it means | Source |
|---|---|---|
| **A hollow concrete block** | The most common unit on an Egyptian site; the smallest piece of a building. Rounded rectangle = "stable and reliable", rounded = "friendly". | `decisions.md` R1-R3; `research/03` §1.1 [I] |
| **The cores are the eyes** | A hollow block really has two cores. Giving it a face takes nothing away and adds nothing: the face was already in the material. | R4 direction, `decisions.md` 29 Nov |
| **The eyes are see-through holes** | "You see the background through the block's holes, which is literally true of a hollow block, and quietly 'clear'." Klar = clear. Omar later made this a hard rule: "the eyes were just supposed to be passthrough." | `decisions.md` R4; `taste.md` 30 Nov evening |
| **Plain round ink pupils, centred, no highlight** | "The eyes must read smart and helpful, not dopey." A colleague, not a toy. | `taste.md` 30 Nov |
| **Eyes option 14: tall arches, close-set, flat upper lid** | A calm, competent look. Lid position does the expressions (focused, pleased, drowsy). | `taste.md`; `crew/README.md` |
| **The crew block is the wall's unit** | Same 1.90:1 ratio, same stone-400 face, same stone-500 mortar bed. "On a wall it is laid like the next block." The character and the brand world are one object. | `crew/README.md`, `sheet.png` |
| **Only today's block has a face; laid blocks are quiet** | Yesterday is done and on the record. Faceless laid blocks also avoid "walls have ears" and the surveillance read of a wall of faces. | `decisions.md` R3; `index.md` D7 (Final) |
| **The crew is never Sky** | Sky means one thing only: today's unit. | `crew/README.md`; `device/README.md` |
| **No chips, drips or cracks** | "A site brand can't celebrate bad masonry." Good work, not defects. | `decisions.md` R3; `canon.md` test 6 |
| **Flat, no 3D** | "I hate the 3D stuff." Keep the tactility and softness in 2D. | `taste.md` hard rules |
| **One body, four colours, four jobs** | Closer (stone, finishes the report), Counter (sun, counts what comes in), Planner (deep, plans the week), Chaser (coral, chases sign-offs). "Same face, own colour." | `crew/README.md`; `sheet.png` |
| **Silent, has a job, never cheers routine things** | A Mailchimp-style silent character "can't say the wrong thing at a bad moment". Every appearance is tied to a real state (sent, empty, offline). | `mascot-role.md` §4; `research/03` §2.2 [V] |

### 1.4 The brand world: the wall

The concept is not only the character. It is a **system of three parts that explain each other** [Repo: `device/README.md`, `motion/README.md`]:

1. **The wall (the device).** Running bond, continuous mortar beds, laid bottom up from the left. "Today's course is always the top one." **"One Sky block per wall = today, the last unit laid in the top course."** A mason's line runs from today's last unit to the end of the run, with a tick: "the day is not finished."
2. **The wall has jobs:** a brand wall (hero bands), a **data wall** (stack bond, one column per site, one row per working day; today's row has one Sky unit per site that reported; "a missed day is a hole edged in dashed coral, always with the word 'Missed'"), a **count wall** (every unit is one whole day), a divider (three units, the last one Sky), and photos laid in units.
3. **Motion works like laying a course.** "Lowered, not thrown." "Settle, not bounce." "Level at rest." "Sky means today": today's unit lands Sky and stays Sky, and yesterday's "cures to its batch stone" when today lands. "**The crew is the only thing with life.**" "Celebration is earned and lives in the crew."

In one sentence: **each report is a block. The days build a wall, which is the record. Today is the one blue block, and the one block that is awake is the crew member who just laid it.** This is what made the early work feel like a concept rather than a mascot. Omar's own leans back this up. **"The quiet wall with one block awake" won two of his pairwise votes.** The "inline glyph beats the big hero". His R1 note was "Love the idea", so the idea was right even while the early drawing was plain. [Repo: `taste.md`, leans]

### 1.5 How Aave and Grok Bot fit in

On 30 Nov Omar said "focus on Aave and the Grok bot". [Repo: `decisions.md`] `research/09` read that carefully as **principles, not signatures**:

- Take: one simple body; eyes are the only face; motion is the personality; "**the character has a job**" (Grok's bot *is* the status indicator); restraint around it; a cast where each member has a job.
- **Do not take:** "a smooth blob with two white tilted pills (that is Grok Bot's signature and is now crowded)." The note adds an unconfirmed report that Grok Bot's own face is already the subject of a copying claim. "Klarable must not use it." [Repo: `research/09` §1.4 and addendum, rated unverified there]

The block fits these principles without copying anything. Its eyes are not stuck on; they are holes in a real object, so they are Klarable's own.

---

## 2. The current site against the concept

Sources: `crew3/geometry.ts`, `v2/hero.tsx`, `v2/props.tsx`, `v2/owner.tsx` [Code], and the live screenshot [Seen].

| Concept rule (source) | Current site | Verdict |
|---|---|---|
| The crew is **the wall's unit**, 1.90:1 (`crew/README.md`) | Four new silhouettes: Closer 1.15:1, Counter a tall pier 0.8 x 1.3 with a cap, Chaser a kerb with a sloped corner, Planner a lintel 1.7 x 0.5 | **Lost.** The tie between the character and the wall is gone |
| **One body**, same face, own colour (`crew/README.md`) | Four bodies with four different eye designs (rounded rects, stadium pills, slanted slashes, half-moons) | **Lost** |
| **Eyes option 14**: tall arches, close-set, flat lid (`taste.md`) | Not option 14 on any member | **Lost** |
| **Plain round ink pupils, centred** (`taste.md`: "smart and helpful") | **No pupils at all.** The eyes are blank white shapes | **Lost.** The faces read as blank or sleepy-cute, not "smart and helping you out" |
| **Not Grok Bot's signature** (`research/09`, `canon.md` test 4) | Flat saturated bodies with white pill or slash eyes and no pupils. The yellow pier with two tall white pills is close to the pattern `research/09` warns about | **Broken.** This is the main ownership risk |
| **Flat 2D, no 3D** (`taste.md`: "I hate the 3D stuff") | Extruded profiles with a shaded side face and a darker inner wall, rotated in 3D (yaw, pitch, roll) | **Broken** |
| **Never Sky; Sky = today** (`crew/README.md`, `colour.md`) | The Planner is Sky `#7AB3E0`. Sky is also used for props (hard hat, bolts, dots) | **Broken.** Sky no longer means today anywhere on home |
| **Deep blue is for links and focus only** (`BRAND.md` rule 4) | The Closer, the lead character, is a solid deep-blue fill `#2D6AA3` | **Broken** |
| **Colours: stone, sun, deep, coral** for the members | Closer deep, Counter sun, Chaser `#C45439` (a new red, not coral `#E6775A`), Planner Sky | **Changed** without a decision on record |
| **No clichés**: "hard hats, cranes, cones, blueprints" (`insights.md`) | Hero props include `hardhat` and `cone`, plus sparkles, paper planes and a trowel. Sparkles are also on the cliché list | **Broken** |
| **The wall: running bond, mortar, one Sky unit = today** (`device/README.md`) | Under the crew: a row of grey rounded pills with an inset shadow, raw hex `#E4E9F0`. No bond, no mortar bed, no today | **Lost** |
| **Laid blocks are quiet; only today's block is awake** (`index.md` D7) | No laid wall at all, so no contrast between awake and quiet | **Lost** |
| **Motion: lowered, settle, crew is the only life** (`motion/README.md`) | The crew has a good weighted spring engine (damping 0.65+, "weight, never jelly", eyes lead the body). Props also pop in, so the crew is not the only thing moving | **Partly kept.** The engine's craft is good and worth keeping |
| **The crew has a job tied to a real state** (`mascot-role.md` §4) | The Chaser frets over a late site and hops over when you press Remind. That gives him a job | **Kept, and well done.** This is the best moment on the page |
| **Never on the owner dashboard** (`FINAL.md`) | The Chaser sits on the owner's laptop and phone panel | **Conflicts** with the written rule. Omar's 2 Dec "character leads the website" may cover it. Ask him |
| **Light, cream ground** (`BRAND.md` rule 1) | White ground, neutral greys (`globals.css`) | **Allowed.** Omar overrode this himself on 2 Dec ("use white background", "no cream") |

**Count:** of the 16 rules above, 1 is kept, 2 are partly kept, 1 is allowed by Omar's override, 1 is a conflict to ask him about, and 11 are lost or broken. One more is changed with no decision on record.

### 2.1 What happened

[Inferred, from git history and the code comments]

1. On 2 Dec Omar rejected a sober, photo-led page: "so far away from any design direction I wanted... what I had in mind was Aave or Grok Bot." `taste.md` then recorded "**The character leads the website**". This overrode "never above the fold" and "only the shipped motion" for the site. [Repo]
2. That gave permission to make the character **big and alive**. It did not give permission to **redesign** it. Yet commit `92c843c` says crew v3 came "from a research swarm on why Grok Bot's and Family's mascots feel alive", with "saturated colours alternating dark and light, a different eye design each". The team copied what makes Grok and Family lively (contrast between members, colour, silhouette variety, a scatter of props) and left behind what made Klarable's character Klarable's.
3. Five grading rounds then tuned that new design ("smiles that read", "friendlier idle faces"). No round checked it against the brand's own concept. Optimising for liveliness pulled it further from canon.

The lesson for the next build: **"the character leads" means the *concept* leads, through the character.** It does not mean a new cast.

---

## 3. Is there real tension in Omar's own rules?

Yes. It should be named so the next build does not swing back the other way.

- **The written system** (`mascot-role.md`, `crew/README.md`, 30 Nov to 2 Dec): professional first, the crew is small, at most one crew moment per page, none above the fold on home, never on the owner dashboard.
- **Omar on 2 Dec**: the character leads the website, big and alive, Aave and Grok style.

Both can hold if **the hero leads with the wall plus one awake block, not with a cast of mascots.** One hero shot does three jobs at once:
- The block is big, alive, follows the cursor and celebrates. That is the Aave and Grok energy Omar asked for.
- The wall around it is quiet, grown-up masonry that explains the product. That keeps it "professional first" for the 55-year-old owner (`canon.md` test 2).
- "One block awake" is Omar's own two-time pairwise winner.

The full cast of four stays for one dedicated section ("Meet the crew."), which `crew/README.md` already allows on the site.

---

## 4. Brand assets ranked for the page

| Asset | Strength for the page | Why |
|---|---|---|
| The wall with one Sky block = today | **Highest** | It is an explainer, not decoration (a request Omar repeats in `t1-omar-messages.md`: "Diagrams are explainers"). It maps directly onto the product: one report a day, the record builds, today is marked, a missed day is a visible gap. Nobody in the category owns it |
| The block with see-through eyes (option 14, pupils) | **High** | Charm at a glance (canon 1), drawable from memory (canon 5), and it is literally the wall's unit. The holes give it an ownable "clear" twist |
| "Built one day at a time." | **High** | Approved. It is the concept said in words |
| "Before anyone asks." | **High** | Approved. The owner's benefit |
| Lowering motion (lay, settle, cure) | **High** | Gives scroll animation a meaning. Each scroll beat lays a course |
| The four members with jobs | **Medium** | Good for the "Meet the crew." section and as section hosts, but only as one body in four colours |
| "On the record." | **Medium, ask first** | Fits the count wall and disputes (insight 3). Marked "maybe" |

---

## 5. How the concept could carry the landing page story

The page tells one story: **a working day becomes a block, the blocks become a record, and the owner sees today before anyone asks.** Each section lays the next course. This is the Granola-style scroll page Omar wants, but every animation means something.

Rules for every section:
- Every wall comes from `wall.js` / `Wall.tsx`.
- One Sky unit per view.
- Laid blocks have no faces. Only the awake block or a crew member has eyes.
- Motion uses the existing tokens (`ease-lay`, `duration-lay` 420 ms, course stagger 140 ms, `cure` 360 ms).
- Reduced motion shows the end state.

| # | Section | What the art does (the concept) | Copy anchor |
|---|---|---|---|
| 1 | **Hero** | A wide, quiet running-bond wall across the bottom of the hero. On load, courses are lowered in bottom to top (140 ms apart). Today's **Sky unit is lowered into the top course last**, level before it touches. Yesterday's unit cures to stone. Next to it the **Closer, at the wall's own course height, opens its eyes**, watches the Sky block land, does its one celebration hop, then settles and follows the cursor. The mason's line runs on to the edge: the day isn't finished. The block can also sit inline in the headline as a glyph (Omar's "inline glyph beats the big hero"), but only if the headline reads well with it | Plain headline that says what it is (draft, for example the current "Every site's daily report, on your phone by evening.") plus the factual descriptor. CTA: book a 30-minute demo |
| 2 | **One day on site** | The day's parts (people, equipment, work done, delays, photos, plan, signature) show as the report fills on the phone. Each finished part is a **small unit lowered into a short course** beside the phone. Counter appears at "people" (counts what comes in); Planner appears at "tomorrow's plan" | "Your engineer fills in one report a day." |
| 3 | **Sent** (the one big moment) | Sign and send: the whole course drops onto the wall as **today's Sky block**, and the Closer gets the full celebration (motion README §8: "earned, lives in the crew"). Numbers sit right under it: "Report sent. 17:42." | Klarable speaks, the block stays silent |
| 4 | **Before anyone asks.** (owner) | The owner's view as a **data wall**: stack bond, one column per site, one row per working day in each country's week. Today's row has **one Sky unit per site that reported**. The late site is a **coral dashed hole with the word "Missed"** (or "Not sent yet" before the deadline). Press Remind: the Chaser (whose job is late sites) hops over, the hole fills, and the unit lands Sky. This keeps the best moment on the current page and gives it the concept's meaning | Approved line. Points: who sent today, remind, weekly totals |
| 5 | **The PDF every evening** | The day's course turns into the PDF page. Its header shows a small strip of the week's units with today in Sky, like a ribbon on the report | "A PDF every evening." |
| 6 | **The record** ("On the record." if Omar approves) | A **count wall** grows as you scroll: one unit per working day across a sample project (say 214 days, the number used in the handoff examples, labelled as sample). Scrolling lays courses. Hover or tap a unit to show that day's report. This is insight 3: the report is written for a fight that hasn't happened yet | "Every day is saved. Open any day again." |
| 7 | **Meet the crew.** (the one cast section) | The four members, **one body, same option-14 face, own colour**, each next to the part of the product it stands for: Closer (finishes the report), Counter (counts people and deliveries), Planner (tomorrow's plan), Chaser (late sites). They sit on a short wall, laid like units. Playful, the one place the dial goes up | Approved line "Meet the crew." |
| 8 | **Built one day at a time.** (founders, origin) | A small wall laid under the founders' block of text. Fine to use the real origin claim once Omar confirms it | Approved line |
| 9 | **Finale** | The week's course is complete. The Closer goes drowsy (site closed) next to the CTA, or gives a small nod when the demo form is sent (pleased) | "See it on your own sites." CTA |

Why this works for the two goals:
- **Branding:** one ownable system (wall, Sky today, holes for eyes) repeated everywhere is what makes a brand look crafted. The current scatter of generic props (cones, hard hats, sparkles) is the opposite.
- **Communicating:** a visitor who sees blocks laid one per day, today in blue and a missing day as a gap understands the product before reading a word. The art does the explaining.

---

## 6. What to do with the crew (practical)

1. **Bring the crew back to one master.** One 1.90:1 block, `stone-400` face on a `stone-500` bed, option-14 arched holes, **plain round ink pupils**. Members only change colour (stone, sun, deep, coral). `handoff/crew/crew.py` is the source of truth.
2. **Keep the v3 engine, put it on the canonical block.** The engine is good work: weighted springs (damping 0.65+), eyes leading the body, blinks before glances, a crouch before a hop, a held squash on landing. Port it to the flat block. **Drop the yaw and pitch extrusion** (no 3D). Keep motion in the image plane: tilt (roll), hop, squash, and eye glances inside the holes.
3. **Let expressions come from the lids and cheeks of option 14**, as in the sheet: neutral, focused, thinking, pleased, sent, drowsy, offline. The v3 expression code (lid, tilt, cheek, blink) can drive these on the arched hole.
4. **Remove the off-brand props:** hard hats, cones, sparkles, paper planes, scattered dots. If the hero needs more than the wall, use units, half-bats and a trowel line in the wall's own stone. A loose unit waiting to be laid is a better "prop" than a cone.
5. **Take Sky back.** No Sky character and no Sky props. One Sky unit per view, and it always means today.
6. **Fix the holes on white.** On the white ground the holes show white, which works. On grey panels (like the owner section's `#F5F7FA` panel) the holes show grey. Check pupils against each ground, as `grounds-test.png` does. Use the plate rule on busy grounds.
7. **Ask Omar before** putting the Chaser on the owner panel (the written rule forbids it; his 2 Dec override may allow it). Also ask about the members' colours if he actually likes v3's brighter red.

---

## 7. Questions for Omar

1. Is "the wall with one block awake" the hero, as in your two pairwise wins, now that the character leads the site?
2. Should the crew return to one body (the 1.90:1 block, option-14 eyes with pupils), with members told apart only by colour? Or do you want distinct silhouettes, and if so, should they still be masonry units laid in the wall?
3. Can the Chaser appear next to the owner's view on the website (not in the product)?
4. May we use "On the record." for the record or count-wall section?
5. Keep the white ground (your 2 Dec call) with stone-grey walls? Or let the wall bring back some warmth?

---

## 8. Risks

- **Over-correcting** back to a tiny, polite crew would fail Omar's 2 Dec brief. The fix is to make the *canonical* block big and alive, not to shrink it.
- **Concept drift through "liveliness" grading.** Every future grading round should check against `canon.md` and `crew/README.md` before scoring charm.
- **Grok Bot resemblance** is a legal and ownership risk as well as a taste one (`research/09` §1.4, unverified claim). Pupils inside see-through arched holes, on a masonry body, steer well clear.
- **Explainer overload.** Not every section needs a wall animation. Use the full laying beat at hero, Sent, owner and record. Elsewhere, use the divider (three units, last one Sky).

---

## 9. Sources

Internal (all in `/root/repos/klarable/`):
- `brand/FINAL.md`, `brand/platform.md`, `brand/canon.md`, `brand/decisions.md`, `brand/taste.md`, `brand/index.md`, `brand/brief.md`, `brand/R9-brief.md`
- `brand/system/mascot-role.md`, `brand/discovery/insights.md`
- `brand/handoff/BRAND.md`, `brand/handoff/crew/README.md`, `brand/handoff/crew/sheet.png`, `brand/handoff/device/README.md`, `brand/handoff/motion/README.md`, `brand/handoff/copy/approved-copy.md`, `brand/handoff/AUDIT-2dec.md`
- `brand/research/03-character-systems.md`, `brand/research/09-grok-aave-bots.md`
- `brand/review/img/r1-blocks.png`, `brand/runthrough/img/r4-hero.jpg`, `brand/runthrough/img/r4-headline.jpg`, `brand/eye-choice/img/14-hero.jpg`
- `apps/website/src/components/crew3/geometry.ts`, `crew3/stage.tsx`, `v2/hero.tsx`, `v2/owner.tsx`, `v2/props.tsx`, `v2/copy.ts`, `crew/awake-wall.tsx`, `app/page.tsx`, `app/globals.css`; commit `92c843c`
- `docs/landing/research/taste/t1-omar-messages.md`

External, as cited and rated in the brand research files above:
- Duolingo on silhouette first: https://blog.duolingo.com/reshaping-duo/ ([V] in research 03)
- Mailchimp's silent character rule: https://styleguide.mailchimp.com/writing-about-mailchimp/ ([V] in research 03)
- GitHub keeps logo and mascot separate: https://brand.github.com/graphic-elements/mascots ([V] via excerpt in research 03)
- Hello Kitty, mouthless faces: https://en.wikipedia.org/wiki/Hello_Kitty ([V/S] in research 03)
- Baby-schema cuteness study, Glocker et al. 2009: https://pmc.ncbi.nlm.nih.gov/articles/PMC3260535 ([V] in research 03)
- Grok Bot icon, Benji Taylor's post: https://x.com/benjitaylor/status/2087227155076046995 ([verified] in research 09)
- Grok Bot recreations: https://github.com/sheng-yh/Reproduce-grok-bot-icon ([inferred] in research 09)
- Claim that Grok Bot's face copies a startup's logo: https://x.com/GivnerAriel/status/2126337312917221406 ([unverified] in research 09)
- Aave brand kit (Ronnie, eye-only variants): https://aave.com/brand , https://github.com/aave-dao/aave-brand-kit ([verified] in research 09)
