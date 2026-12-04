# Taste synthesis: what the Klarable home page must look and feel like

Synthesis of the five taste research files, written 4 Dec 2026:

- `research/taste/t1-omar-messages.md`: Omar's 62 Alunaut messages, turned into rules with message numbers.
- `research/taste/t2-alunaut-ideas.md`: the Alunaut showpieces he praised, why they worked, and 30 Klarable equivalents.
- `research/taste/t3-brand-concept.md`: the original brand concept (the wall, the block, Sky = today) and how far the live site drifted from it.
- `research/taste/t4-current-audit.md`: an audit of the live klarable.com at commit `136c574` (screenshots, Lighthouse, claims).
- `research/taste/g6-conflicts-decisions.md`: every conflict across the research files, with a default and a question for Omar.

All five were read in full. Four load-bearing outside sources were re-fetched for this synthesis and hold as quoted: Höffler and Leutner 2007 (effect sizes), NN/g on animation purpose, NN/g Scrolljacking 101, and NN/g on how long users stay. I also checked the repo: Omar's newer verdict that the hero is "unclear and mascot-focused" appears only in t4 and g6. No brand file records it yet (grep of `brand/` on 4 Dec).

Nothing here invents a customer, quote, logo, number or price.

---

## 0. The point first

1. **The taste is clear and mostly consistent.** Omar wants a page that is readable, calm, exact and alive. Play lives in response and discovery (hover, press, a demo you can handle), not in decoration. He praised accurate, explanatory, moving line art and hands-on demos most. He never praised a decorative effect (t1 section 15).
2. **One real conflict decides the hero.** On 2 Dec Omar said "the character leads the website". Later he called the resulting hero "unclear and mascot-focused". Both can hold: **the product carries the meaning, one canonical block carries the feeling.** This is my ruling; it must be written into `brand/taste.md` so the next agent does not swing back.
3. **The brand already owns the best art idea, and the live site dropped it.** Each report is a block; the days build a wall, which is the record; today is the one Sky block; the one awake block is the crew member who laid it (t3). It explains the product before a word is read, and nobody in construction software has it.
4. **The live crew v3 must go back to the canonical block.** It breaks at least 12 written brand rules, including 3D, Sky on a character, and a face close to Grok Bot's signature (t3). Keep its motion engine; it is good craft.
5. **The Alunaut recipe transfers as ideas, not code.** Claim, then proof drawn. One object, one stage. The real order. A real model the reader controls. Static first. Never block the page. Accuracy is the delight (t2 section 3).
6. **"Do way more" is about depth and polish, not more sections.** Omar asked for "way more" and in the same breath "not drastically change it" (t1 M23). The extra effort goes into four showpieces built to devouringdetails.com standard, and into the details: optical alignment, press states, readable type, exact facts.

---

## 1. How to read the ratings

**Evidence**

- **Omar, repeated**: he said it two or more times. Highest weight on taste.
- **Omar, direct**: he said it once in plain words.
- **Omar, recorded**: in a brand file he approved (`taste.md`, `FINAL.md`, `canon.md`, `crew/README.md`).
- **Omar, reported**: quoted by an agent file but not in any brand file.
- **Strong**: meta-analysis, large measured study, standards body, search engine docs, or measured on our own site (Lighthouse).
- **Moderate**: NN/g qualitative study, one solid study, consistent observation of several sites.
- **Weak**: one opinion, agent summary, agent grading.
- **Inferred**: my reading.

On taste questions Omar's words outrank research. Research outranks taste on facts: speed, accessibility, what users do in the first seconds, the law (g6's rule, which I keep).

**Impact** on the home page goals (branding and communicating): **High** changes whether a stranger gets it or whether the page looks world-class; **Medium** changes polish or trust; **Low** is a detail.

---

## 2. Contradictions, and how I resolve them

Each row: the conflict, the ruling, and why. Where the ruling still needs Omar, it is flagged **Ask**. Everything else is a default an agent can build on today.

### 2.1 Character leads, or product leads?

- **Side A:** `taste.md` 2 Dec: "The character leads the website ... the block is the hero: big, alive." (Omar, recorded.) He had just rejected a sober photo-led page as "so far away from any design direction I wanted".
- **Side B:** `taste.md` 30 Nov: "They're not going to take us seriously if we put our mascot at the forefront"; `mascot-role.md`: hero crew "≤ 28 px inside a product card"; and the later verdict on the live hero, "unclear and mascot-focused" (Omar, reported in t4).
- **Research:** NN/g: "you must clearly communicate your value proposition within 10 seconds", from more than 2 billion dwell times (Strong, re-fetched). t4's five-second read of the live fold: "a kids' app, a game, or a design tool". c1 via g6: StatusCake replaced a cartoon with real UI and trial signups nearly doubled (Moderate, vendor case).
- **Ruling:** product leads the meaning, one block leads the feeling. The product object (phone report becoming the evening PDF) is the biggest thing in the hero. The canonical block is the most alive thing, never the biggest. The later verdict wins where they clash, because it is newer and it is about the very build that followed the 2 Dec line.
- **Why both survive:** "The quiet wall with one block awake" won two of Omar's pairwise votes, and he leaned "inline glyph beats the big hero" (`taste.md` leans, via t3). So a small, alive block on a wall is his own taste, not a compromise.
- **Ask** (D1, D2). Then write the answer into `taste.md` and add a website section to `FINAL.md`.

### 2.2 "Do way more" versus "don't drastically change it"

- t1: "I want to be blown away by way more" and "I'm not saying drastically change it. What we already have is pretty nice" (M23). The user's message that triggered this run: "you're wrapping up too early ... we have 10x their resources."
- t2 caps heavy showpieces at about four; g6 D24 sets 9 to 10 sections and 900 to 1,100 words.
- **Ruling:** depth, not sprawl. Four showpieces on home, each hill-climbed against Granola, Linear and devouringdetails.com. Extra ideas go to `/field` and the journal. Keep what t4 lists as working (PDF receipt, containers, bento, Remind demo, Try-it phone, contact dialog, sample data discipline). "Way more" shows up as finish: alignment, motion quality, accuracy, art.

### 2.3 Staggered entrances versus the brand's course-by-course laying

- Omar on Alunaut: "don't do unnecessary animations such as staggering components when entering the screen. I think this is the thing you tend to do a lot of the time" (M37, Omar, direct and firm).
- Brand motion README: courses 140 ms apart, list items 40 ms (Omar, recorded). t3's hero lays courses bottom to top.
- **Ruling:** no stagger on text, cards, lists, icons or logos. The only sequence on the page is the wall being laid, because it is a representational animation: it shows "one block per day", which is the content. Höffler and Leutner: representational animation d = 0.40, procedural d = 1.06 (Strong, re-fetched). In the hero it finishes in under 600 ms or is replaced by a wall that is already built with only today's block lowered in. Below the fold, scroll drives it.
- Safest hero default: the wall is already standing at first paint; only today's Sky block is lowered and lands. One motion, not a stagger. This satisfies both rules completely.
- **Ask** (D12) only if the full laying beat is wanted in the hero.

### 2.4 Hover lift on cards

- a3 (via g6): hover lift 4 px. Omar: "when I hover on a project, I don't want to see the image move upwards" (M40); no zoom on hover (M27).
- **Ruling: settled by Omar.** Hover changes background tint only. Press scales to 0.97. No lift, no zoom, no title fade.

### 2.5 Eyebrow above the H1

- c1, t4: add a category eyebrow ("Daily site reports for construction companies").
- Omar: "no badges before the headers. Badges signify that something is AI generated" (M40, direct). S3: no mono eyebrows, no all-caps (Weak, agent summary quoting him).
- **Ruling: settled by Omar.** No eyebrow. The category goes in one plain sentence directly under the H1. t4's goal (say "construction" and "Klarable Field" above the fold) is still met.

### 2.6 White ground or cream

- `FINAL.md`: cream `#F8F2E8`. `taste.md` 2 Dec: "use white background please", "no cream" (Omar, recorded and later).
- Research for warmth: over-50s rate plain colourless pages least appealing (Reinecke and Gajos 2014, Strong, via g6).
- **Ruling:** white, as Omar said. Warmth comes from the stone wall, real site photos, one Sky field per view, and photo bands. `FINAL.md` needs a line recording the override.

### 2.7 Museum paintings

- a1 proposes a curated public-domain set; a2 and b2 say oil paintings are a 2026 AI-startup trend and fail canon test 3 ("swap the name").
- **Ruling:** no mood paintings on home. The art medium is the wall, the crew, real photos and the product's own paper. At most one "records have always been kept" object (the 1846 account book of hours) if Omar likes it. **Ask** (D8).

### 2.8 Scroll: pinned showpieces or free scroll?

- Alunaut (Omar praised it): pinned stage in a 220 to 240 svh track, scroll selects states. Brand: "backgrounds never move", "reveal once". NN/g: if used, keep it below the fold and short, "we advise against including important content inside of a scrolljack section", and "Most usability issues observed on desktop were exacerbated on mobile" (Moderate, re-fetched).
- **Ruling:** native scroll speed always. At most one pinned stage on home, below the fold, about 1.5 viewports or less, step captions repeated in plain HTML, tap-through steps on phones, end state under reduced motion. Nothing pinned in the hero. **Ask** (D11) whether one pin is welcome.

### 2.9 Which demo is the centrepiece?

- t2 ranks "Drag the day" first for delight (it is the sun-and-shade mechanism, his strongest praise, M52), "The report builds itself" for explanation, and "Phone and PDF side by side" as the strongest hands-on proof. t4 and g6 say keep the existing 4-step Try-it phone. c5 (via g6): sliders and steppers lose people (NYT, Moderate).
- **Ruling:** one hands-on centrepiece: the existing Try-it phone upgraded into "Phone and PDF side by side" (t2 #22), ending in Sign and Send. One scroll-driven explainer: "The report builds itself" or "Drag the day". Prototype both explainers in Paper and pick by five-second test. Interactivity carries most of the learning (Tversky et al. 2002, Strong), so the hands-on one matters more than the movie. **Ask** (D28).

### 2.10 Does the crew follow the cursor?

- `taste.md` 2 Dec: "follows the cursor". Canon 7: "Not watching". A face looking at the viewer holds attention on itself; a face looking toward the text moves attention to the message (Sajjacholapunt and Ball 2014, Medium, via g6).
- **Ruling:** resting gaze on the product or the headline; follow the pointer only when it is near (about 200 px), then return.

### 2.11 Crew on the owner's view

- `FINAL.md`: "Never on the owner dashboard". t3 calls the Chaser's Remind hop "the best moment on the current page".
- **Ruling:** no faces inside the owner panel. The late site is a coral dashed hole labelled "Not sent yet". Press Remind; one block outside the panel reacts; the hole fills and the unit lands Sky. This keeps the moment and the rule. **Ask** (D4).

### 2.12 Idle life versus "nothing loops"

- `taste.md`: alive, blinks. Brand motion README: "Nothing loops except a loading indicator". W3C SC 2.2.2: moving content that starts automatically, lasts more than five seconds and sits beside other content needs a pause control (Strong, via g6). t4: 13 crew engines push mobile TBT to 340 ms (Strong, measured).
- **Ruling:** idle life stops within 5 seconds or on first scroll; one engine instance runs at a time; off-screen stages pause; reduced motion gets still poses.

### 2.13 Plex Mono versus "no mono eyebrows"

- The brand type is IBM Plex Sans and Plex Mono. Omar dislikes mono eyebrows (S3).
- **Ruling:** Plex Mono only for data inside product objects (times, report numbers, counts, "Sent 17:42"), and for captions under images. Never above a heading.

### 2.14 Company brand or Klarable Field

- `taste.md`: "Company brand, character-led, not Field/CRM product branding". Search and clarity files: lead with the thing people search, daily site reports.
- **Ruling:** the company is the wordmark and the look; the words sell Klarable Field. Title, the line under the H1, and the first paragraph agree on "Klarable Field" and "daily site reports for construction". "Operations software" lives in the footer, schema and About. **Ask** (D22).

### 2.15 Slogan headings

- Approved lines ("Before anyone asks.", "Built one day at a time.") versus scanning readers with English as a second language (c8 via g6).
- **Ruling:** keep each approved line as the display heading, and make the first sentence under it say the job in plain words. "Built one day at a time." goes on the record or wall section, where it is literal. **Ask** (D23).

### 2.16 The time-aware hero (t2 #28) versus a stable hero

- t2 likes a hero that reflects Cairo time. t4 and g6 want the product object fixed and fast.
- **Ruling:** not in v1 of the hero. Hydration risk, testing cost, and a different hero per visit fights the five-second test. Keep the idea for a small detail (for example the hero report card shows "Sent 17:42" all day) or for later.

### 2.17 Dynamic favicon

- Listed as a topic, but no message mentions it (t1). `brand/decisions.md`: the favicon is the Coursed K; the mascot is "never the app icon or favicon".
- **Ruling:** static Coursed K. A dynamic favicon is a new proposal for Omar, not a recorded wish.

---

## 3. Findings ranked by evidence and impact

| # | Finding | Evidence | Impact | Source |
| --- | --- | --- | --- | --- |
| 1 | The live hero fails the 10-second test: no product, no "construction", no "Klarable Field" above the fold; strangers guess "kids' app" | Strong (NN/g) + Omar, reported + t4 observation | High | t4 s1, s4; g6 D1 |
| 2 | Typography must be easy to read; this was his loudest complaint (four times in one message) | Omar, repeated | High | t1 M23, M37 |
| 3 | Motion must be graceful and representational, never decorative or staggered | Omar, repeated + Strong (Höffler and Leutner; NN/g "unobtrusive, brief, and subtle") | High | t1 M5, M9, M27, M37; t2 2.6 |
| 4 | The wall concept (one block per day, Sky = today, missed day = gap) is the strongest ownable explainer | Omar, recorded (pairwise wins) + Inferred | High | t3 s1.4, s4 |
| 5 | Crew v3 breaks at least 12 brand rules (3D, Sky character, Grok-like eyes, cliché props) and reads childish at hero size | Omar, recorded + t3 count + t4 observation | High | t3 s2; g6 D3 |
| 6 | Hands-on, accurate demos are what delighted him most (sun and shade "out of this world") | Omar, repeated + Strong (Tversky: interactivity is the active ingredient) | High | t1 M41, M51, M52; t2 2.2 |
| 7 | Ambition bar: agency-grade, devouringdetails.com standard; judged on intent, not the letter | Omar, repeated | High | t1 M1, M23, M37, M41, M43, M53, M60 |
| 8 | No invented facts; 22 tagged CONFIRM claims plus untagged ones (offline, photo place, reminders) are unverified | Omar, repeated + brief rule + code check | High | t1 M7, M23; t4 s8; g6 s4 |
| 9 | One system everywhere: same nav position, one card, one tab style, one link style, shared layout components | Omar, repeated | Medium | t1 M23, M32, M37 |
| 10 | Things "breathe": subtle hover tint and 0.97 press on everything clickable; whole cards clickable | Omar, repeated | Medium | t1 M27, M28, M35, M51 |
| 11 | Paragraphs sit below headings, never beside (he rejects the Linear split); single CTAs centred on their own row | Omar, direct, later praised | Medium | t1 M27, M37 |
| 12 | No eyebrows, no badges, no em dashes, no underlines, sentence case, short headlines | Omar, direct (several) | Medium | t1 M23, M36, M40 |
| 13 | Too many crew instances (20 in 9 sections); founders drawn as blocks weaken trust | t4 count + Omar, recorded rule ("one at a time") | High | t4 s2, s3 |
| 14 | Mobile LCP 2.8 s, caused by a 600 ms delayed hero subline and 13 physics loops | Strong (Lighthouse, measured) | Medium | t4 s7 |
| 15 | No real photography anywhere; brand puts it at level 1 | Omar, recorded | Medium | t4 s5; g6 D10 |
| 16 | Search basics missing: robots, sitemap, canonical, JSON-LD, keyword title | Strong (Google docs) | High for goal 2 | t4 s6 |
| 17 | Empty slots read as broken; do not build logo walls or stat rows for proof we do not have | Omar, direct | Medium | t1 M23; t2 2.5 |
| 18 | Every interactive extra must teach something; tooltips only when they add information | Omar, repeated | Medium | t1 M40, M54 |
| 19 | Performance as design: Lighthouse 100 in every category, React Doctor 100, no frame drops | Omar, direct | Medium | t1 M23, M26 |
| 20 | Section rhythm is repetitive (same grey card on white, alternating sides, no climax) | t4 observation (Weak to Moderate) | Medium | t4 s5 |
| 21 | Poor photos drag a whole section down; product shots sit on light grey tiles | Omar, repeated | Low to Medium | t1 M23, M27, M29 |
| 22 | Footer: current, muted, not edgy; slim on mobile; final CTA and footer feel like one family | Omar, direct | Low | t1 M30, M33, M36, M40 |

---

## 4. The rules

Written so an agent can build to them and a Playwright script can check most of them. Rules marked **[check]** should become automated checks every round, as on Alunaut (t1 S3).

### 4.1 Gates before any PR

- Lighthouse 100 in Performance, Accessibility, Best Practices and SEO, mobile and desktop. Mobile LCP under 2.5 s. CLS 0. **[check]** (t1 M23, M26; t4 s7)
- React Doctor 100; zero lint warnings. **[check]** (t1 M23)
- No frame drops while scrolling on a mid-range phone profile. (t1 M23)
- Screenshots at 1440 and 390 wide every round; no horizontal overflow, no clipped text. **[check]** (t1 S3)
- No console errors. **[check]**
- Every claim on the page is either a confirmed product fact or clearly labelled sample data. **[check]** by grepping for `CONFIRM` in shipped copy. (t4 s8)

### 4.2 Typography and copy

- Readability first. Body size and line height chosen for reading, checked on a phone. (t1 M23, four times)
- Hierarchy from an ink first line plus a grey second line, and from space more than size. (t1 S3)
- Sentence case for every heading and title. **[check]** (t1 M36)
- Short headlines; cut every word that does not earn its place. (t1 M23)
- No em dashes anywhere. **[check]** (t1 M23)
- No eyebrows, badges, chips, all-caps labels, "(01)" numbers or italic-serif accents above or inside headings. **[check]** (t1 M40, S3)
- Plex Mono only for data inside product objects and for image captions. (ruling 2.13)
- Say each thing once; no repeated words in labels or attributions. (t1 M34)
- Under every slogan heading, one plain sentence that states the job. (ruling 2.15)
- Never headline the word "clarity" (PlanRadar owns it, g6 D34). Keep "clear" in the art (see-through eyes).
- English only. Plain words for readers whose English is a second language.

### 4.3 Layout and composition

- Paragraphs go below headings, never beside them. (t1 M27, M37)
- A single CTA is centred and sits on its own row. (t1 M27)
- Fewer competing buttons. "See all" becomes the last card in a list, not a button beside the header. (t1 M27)
- Titles and content share one left edge. (t1 M23)
- Align by eye, not by box; size marks by optical weight. (t1 M23)
- Few rules and separators. No "subtle separator" lines. (t1 M23)
- Panels balanced left to right; padding fits the container; panel padding equals the gutter. (t1 M40, S3)
- Overlays never cover content the reader needs; details dock beside the thing. (t1 M55)
- Illustrations sit with their text. (t1 M28)
- No empty slots: no stat row, logo wall or image frame without real content. (t1 M23)
- Final CTA band and footer are one family. (t1 M30)
- Break the rhythm on purpose: one full-width moment (a photo band or the wall), not eight grey cards in a row. (t4 s5)

### 4.4 One system

- One nav component in a layout, in the exact same position on every page, with a visible edge on white, sitting high. **[check]** (t1 M23, M28, M37)
- Nothing paints over the nav. (t1 M48)
- One card, one tab style (sliding tabs), one link style, one radius scale, one grey container colour, site-wide. (t1 M23, M32; t4 s3)

### 4.5 Links and interactive text

- No underlines on links, in headings or paragraphs, and no growing underlines. Ink text with a soft tint on hover. **[check]** (t1 M27, M40, S3)
- Make words clickable only where it helps; never every word. (t1 M35)
- A tooltip or hotspot exists only if it adds information. (t1 M40, M54)
- Whole cards and containers are clickable, not a small link inside. (t1 M51)

### 4.6 Motion and interaction

- Everything clickable scales to 0.97 on press. (t1 M27)
- Hover: a subtle background tint, fine pointers only, 100 to 250 ms, one ease curve. (t1 M27, S3)
- No stagger on text, cards, lists or icons. **[check]** by searching for per-index delays. (t1 M37; ruling 2.3)
- No entrance animation on content that already animates. (t1 M27)
- No image zoom, no card or image lift, no title fade on hover. (t1 M27, M40, M56)
- Hero text is at full opacity in the first paint. (t4 s7)
- Content reveals once and stays. Backgrounds never move. (brand motion README via g6)
- Scroll selects states; it does not scrub a film. Native scroll speed always. (t2 rule 6, 7)
- At most one pinned stage on home, below the fold, about 1.5 viewports or less, captions also in plain HTML, tap-through on phones. (ruling 2.8)
- Scroll showpieces never block scrolling or break the page; horizontal scrollers never scroll vertically. (t1 M27, M41)
- Moving content stops within 5 seconds or has a pause control. (W3C SC 2.2.2)
- Reduced motion shows the end state of every animation. **[check]**
- Animated drawings play when the reader stops scrolling (dwell-to-play), and their still is the first frame. (t2 2.6)
- NumberFlow and Torph allowed, sparingly. (t1 M27)
- Sliders and segmented controls feel like Josh Puckett's DialKit. Touch slop and `pan-y` so phones still scroll. (t1 M42; t2 2.2)
- Motion timing tokens: 100, 200, 350 ms; brand laying tokens `duration-lay` 420 ms, `cure` 360 ms. (t1 S3; t3 s5)
- No real 3D. (t1 M41; `taste.md`)

### 4.7 The crew

- One body: the 1.90:1 block, `stone-400` face on a `stone-500` bed, flat 2D. (t3 s6)
- Eyes are option 14 arches cut as see-through holes, with plain round centred ink pupils. (t3 s1.3)
- Members differ by colour only: stone, sun, deep, coral. Never Sky. (t3 s1.3)
- Keep the v3 motion engine (weighted springs, eyes lead the body, crouch before hop, held squash), ported to the flat block, motion in the image plane only. (t3 s6)
- Every appearance is tied to a real state with a text label beside it (sent, not sent yet, asleep, offline). The crew never explains the pitch, never speaks, never sells. (g6 D6)
- Budget on home: the hero block, the one Sent celebration, the Remind reaction, and one sign-off at the close. Four or five moments, one at a time. (g6 D5)
- None on the PDF, price, data, safety, FAQ or founders. Founders are real people. (t4 s3; `mascot-role.md`)
- Laid blocks in a wall have no faces. Only the awake block has eyes. (t3 s1.3)
- No props: no hard hats, cones, sparkles, paper planes, scattered dots. (t3 s6; `insights.md` cliché list)
- Crew names stay internal unless Omar says otherwise. (g6 D33)

### 4.8 The wall and colour

- One Sky unit per view, and it always means today. Sky is never text, never a character, never a prop. (t3 s1.4)
- Running bond with continuous mortar beds, laid bottom up from the left; today's course is the top one. (t3 s1.4)
- A missed day is a hole edged in dashed coral with a word ("Missed", or "Not sent yet" before the deadline). Frame it as the company's record, never a person's score. (t3; t2 #12)
- Deep blue for links and focus only. Sun and coral are rare accents. White ground; ink buttons. (t3 s2; ruling 2.6)
- Every wall comes from one component. (t3 s5)

### 4.9 Art and imagery

- Art explains; it is never mood decoration. (t1 M2; NN/g: decorative images are ignored, via g6)
- One owned medium: the wall, the crew, real site photos, and the product's own paper (PDF, signatures). No second illustration style. (g6 D9)
- Explanatory line drawings, if used, are drawn in the brand's pen and palette by a Klarable renderer. No Alunaut code, drawings or assets until the code transfer is signed. (`klarable/CLAUDE.md`; t2 s4)
- Every drawing is accurate; a broken frame is a bug. (t1 M8, M29)
- Real photos: licensed, credited, clean workmanship, helmets on, no identifiable faces on safety claims. Replace poor photos; one bad photo drags the section down. (t1 M23; t2 #7)
- Product shots on very light grey tiles. (t1 M29)
- No WhatsApp logo, green or UI; a generic chat only. (t2 #6)
- No clichés: cranes as emblems, blueprints, isometric cubes, safety yellow. A crane may appear in content. (t2 s4)
- New poses or character forms need Omar's yes. Vector art written in code from the brand system is allowed; image-model output is not. (g6 D32)

### 4.10 Facts, samples and claims

- No invented customers, testimonials, logos, numbers or prices. (brief)
- Sample data is invented, private and labelled ("Sample company", "Tower B, sample site"). One consistent sample day everywhere (fix 26 vs 17 people). (t4 s9)
- Under any model or demo, a method note: "Sample company and invented data. Times are illustrative." (t2 rule 4)
- Every CONFIRM item stays off the live page until Omar clears it. Highest risk: offline sync, photo location, reminders, weekly totals, find any day, signatures (2 or 3), office visits, the origin story. (g6 s4)
- Photos are "on which site", never "where" or GPS, until the product's behaviour is known. (g6 D31)
- Never claim a legal effect ("legally binding", "court-admissible", "tamper-proof"). (g6 D30)
- Remove the origin and usage claim about the two contracting companies until the transfer is signed and Omar approves wording. (g6 D29)

### 4.11 Engineering

- Static first: a good still in the HTML; interactive islands load near the viewport; boxes sized before load. (t2 rule 8)
- Server components, small lazy client islands, CSS reveals over a motion library. (t1 S3)
- One pure view function per demo, rendered by server and client; no tweening on user-driven values. (t2 6.3)
- next/image for every photo. (t1 M22)
- nuqs for any URL state (a demo step, a selected day). (t1 M50)
- Latest Next.js, same version across apps. (t1 M11; `klarable/CLAUDE.md`)
- Apply the interfaces.dev cheat sheet. (t1 M51)

### 4.12 Process

- Research the audience and message first. Build section by section; score each against Granola, Linear and devouringdetails.com; critique; improve. (t1 M1)
- Delegate to sub-agents; keep the lead's context clean. (t1 M1, M23)
- Before calling a round done, reread Omar's messages and audit every request against the build. (t1 M37)
- Use emil-design-eng, React Doctor, improve-codebase-architecture and the review skill. Fix all findings. (t1 M9, M14, M23)
- Small cleanups without asking. When blocked, ask Omar to change the environment; no workarounds. (t1 M39, M59)
- Every grading round checks against `canon.md` and `crew/README.md` before scoring charm, so "liveliness" grading cannot drift the brand again. (t3 s8)
- Short, phone-friendly messages to Omar. (t1 M45)

---

## 5. The ideas, ranked for the home page

From t2's 30 ideas and t3's section plan, re-ranked with the rulings above. "Home" means it belongs on the home page; the rest go to `/field` or the journal.

| Rank | Idea | Why | Where |
| --- | --- | --- | --- |
| 1 | **Hero: product on a short wall, today's Sky block lands, one block wakes** | Meets the 10-second test and Omar's "one block awake" lean together; one motion, no stagger | Home, hero |
| 2 | **Phone and PDF side by side** (t2 #22), grown from the existing Try-it, ending in Sign and Send with the one celebration (t2 #14) | Strongest hands-on proof; cause and effect in one view; absorbs Count the people (#10) and Plan vs actual (#17) | Home, centrepiece |
| 3 | **The report builds itself** (t2 #1) or **Drag the day** (t2 #2) | The one scroll or dial explainer; pick by Paper prototype and five-second test | Home, one of the two; the other on `/field` |
| 4 | **Before anyone asks: owner's evening** (t2 #18 with t3's data wall) | Approved line; keeps the Remind moment; coral "Not sent yet" hole fills and lands Sky | Home |
| 5 | **The sample PDF with hotspots, and the download** (t2 #8, #26) | The deliverable the owner pays for; the honest substitute for logos | Home |
| 6 | **The wall of days, then open any day** (t2 #12 into #11) | "Built one day at a time." made literal; the record value without fear-selling. Needs "find any day" confirmed | Home, if confirmed; else a calm version without the open-a-day step |
| 7 | **The pile becomes a page** (t2 #6) | Names the enemy as the scroll, not the app; one gesture before and after | Home, short; or the opener of the Day section |
| 8 | One report's journey on one line (t2 #3) | The factory-line mechanism; long by nature | `/field` |
| 9 | Wind stops the crane (t2 #9), delays that stay open (#24) | Good detail inside Drag the day | Inside rank 3 or `/field` |
| 10 | Nine small drawings, one per report part (t2 #20) | Prerequisite art for ranks 3 and 7, and for in-text cards (#27) | Shared asset |
| 11 | Your work week (t2 #23): Egypt, KSA, UAE weekends | Quiet regional signal | Detail inside rank 6 |
| 12 | The site notebook (t2 #30) | Expertise and search; Omar's goal 2 | Journal, linked from home |

Not for v1: time-aware hero (#28, ruling 2.16), sample-company map (#4, surveillance risk), gloves on (#16, gimmick), offline toggle (#15) and photo stamps (#25) until confirmed, the rising tower (#13, close to Alunaut's curtain wall and heavy).

### 5.1 A page skeleton

Section names are working names. Copy marked draft needs Omar.

| # | Section | Showpiece | Crew | Heading anchor |
| --- | --- | --- | --- | --- |
| 1 | Hero | H1, one plain line naming Klarable Field and construction, one CTA, the phone's Sent screen becoming the evening PDF, standing on a short wall; today's Sky block lands; one block wakes, eyes on the product | One block | Draft: "Every site's daily report, on your phone by evening." Line under it, draft: "Klarable Field is a daily site report app for construction and contracting companies in Egypt." |
| 2 | The problem | The pile becomes a page, short | None | Draft: the day's work spread across WhatsApp groups, voice notes and a sheet written at night |
| 3 | One day on site | The report builds itself, or Drag the day | None, or Counter at "people" only if it carries a state | Draft: "Your engineer fills in one report a day." |
| 4 | Try it | Phone and PDF side by side, ending in Sign and Send | The one celebration on Sent | v2: "See how fast your engineer sends it." (fix "four steps" vs nine parts) |
| 5 | Owner | Owner's evening; coral hole fills at Remind | One block beside the panel | Approved: "Before anyone asks." |
| 6 | The PDF | Sample PDF with hotspots and a download | None | v2: "A PDF every evening." |
| 7 | The record | Wall of days, open any day | None on laid blocks | Approved: "Built one day at a time." |
| 8 | Made for real sites | The bento, product fragments only, confirmed facts only | None | v2 |
| 9 | Founders | Real photos or a clean type card | None | Plain |
| 10 | FAQ and pricing | 6 to 8 questions, "How pricing works" with confirmed facts only | None | Plain |
| 11 | Close | CTA band and footer as one family; the week's course complete | Optional sign-off (asleep or a nod) | v2: "See it on your own sites." |

Four showpieces (ranks 2, 3, 4, 6) plus the hero. One pin at most (rank 3, if chosen). One full-width moment (a real photo band between 2 and 3, or the wall in 7).

---

## 6. Keep and drop from the live site

**Keep** (t4 s3): the PDF receipt (promote it to the hero), the rounded grey containers, the simplicity and short sentences, the "Made for real sites" bento, the Remind interaction, the 4-step Try-it phone, sample data discipline, the native `<dialog>` contact with copy-email, the no-dependency technical base, and the crew engine's craft.

**Drop or change** (t4 s3, t3 s6):

- The mascot-led hero and the 12-prop confetti.
- 15 or more of the 20 crew instances, including the founders drawn as blocks.
- Crew v3's four silhouettes, 3D extrusion, pupil-less white eyes, Sky Planner, deep-blue Closer.
- The 600 ms delayed hero subline (it is the mobile LCP element).
- FAQ in the middle; move it after founders.
- Old v1 product pages: rebuild `/field` on the new system; remove `/crm` and `/office` from the footer and the index.
- Dead v1 components, after the old pages go.

**Bugs to fix on the way** (t4 s9): SENT stamp covers the PM signature; mobile PDF card overlaps; sticky header covers headings after anchor jumps; invisible "Send it again" gaps; "How it works" nav goes to the owner section; mobile header has no menu; `/field` hero misaligned; 26 vs 17 people.

---

## 7. What the brand files need

So research written on the 2 Dec premise stops steering builds (g6 s0, t4 s10):

1. `brand/taste.md`: one dated section recording Omar's answers to D1 to D4, starting with the newer hero verdict.
2. `brand/FINAL.md`: a website section recording the white ground and the hero ruling.
3. `brand/handoff/motion/README.md`: a note that on the website, stagger is limited to the wall being laid.
4. A correction to a3: hover changes tint only, no lift.

---

## 8. Questions for Omar, in priority order

Short versions of g6's sheet, limited to the ones that decide taste. The rest (pricing facts, WhatsApp number, Arabic privacy notice) live in g6 section 6.

1. **Hero:** product as the hero with one block alive on a wall beside it? Or the crew as the hero?
2. **Crew:** back to one body (the wall's block, option-14 holes with pupils, colour only)? Or keep v3's four shapes and change the brand rules?
3. **Owner section:** no crew, one block beside the panel, or blocks inside as site avatars?
4. **Centrepiece:** the phone you fill yourself, or the report that builds as you scroll? Both, with one on `/field`?
5. **Scroll:** is one short pinned showpiece allowed below the fold?
6. **Stagger:** is the wall being laid the one exception to "no staggered entrances"?
7. **Celebration:** may the Sent moment be bigger on the website than in the product?
8. **Art:** no museum paintings, or one "records have always been kept" moment?
9. **Photos:** when is the Cairo shoot, and do founder photos exist?
10. **Claims:** which CONFIRM items are true today (offline, photo place, reminders, find any day, signatures, office visits, origin story)?

---

## 9. Sources

Internal (all under `/root/repos/klarable/`):

- `docs/landing/research/taste/t1-omar-messages.md`, `t2-alunaut-ideas.md`, `t3-brand-concept.md`, `t4-current-audit.md`, `g6-conflicts-decisions.md`
- Via those files: `brand/FINAL.md`, `brand/taste.md`, `brand/canon.md`, `brand/decisions.md`, `brand/system/mascot-role.md`, `brand/discovery/insights.md`, `brand/handoff/crew/README.md`, `brand/handoff/device/README.md`, `brand/handoff/motion/README.md`, `brand/handoff/copy/approved-copy.md`, `brand/research/09-grok-aave-bots.md`
- Code at commit `136c574`: `apps/website/src/components/v2/*`, `crew3/*`, `lib/copy.ts`, `lib/products.ts`
- Lighthouse JSON and screenshots: `docs/landing/research/taste/t4-shots/`

External, re-fetched for this synthesis (4 Dec 2026):

- Höffler and Leutner 2007, meta-analysis of instructional animation: https://www.leibniz-ipn.de/en/research/publications/instructional-animation-versus-static-pictures-a-meta-analysis (Strong). d = 0.37 overall, 0.40 representational, 0.76 realistic, 1.06 procedural-motor.
- NN/g, The Role of Animation and Motion in UX: https://www.nngroup.com/articles/animation-purpose-ux/ (practice guidance). "Animation in UX must be unobtrusive, brief, and subtle."
- NN/g, Scrolljacking 101: https://www.nngroup.com/articles/scrolljacking-101/ (Moderate, qualitative study). Below the fold, short, no important content inside, worse on mobile.
- NN/g, How Long Do Users Stay on Web Pages?: https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/ (Strong, more than 2 billion dwell times). "You must clearly communicate your value proposition within 10 seconds."

External, as cited and rated in the source files (not re-fetched here):

- Tversky, Morrison and Bétrancourt 2002, Animation: can it facilitate?: https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf (Strong, via t2)
- W3C, Understanding SC 2.2.2 Pause, Stop, Hide: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html (Strong, via g6)
- Bret Victor, Explorable Explanations: https://worrydream.com/ExplorableExplanations/ (expert essay, via t2)
- Stanford Web Credibility Guidelines: https://credibility.stanford.edu/guidelines/index.html (Moderate, via t2)
- NN/g, Trustworthy Design: https://www.nngroup.com/articles/trustworthy-design/ (Moderate, via t2)
- NN/g, Top 10 Guidelines for Homepage Usability: https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/ (Strong, via t4)
- web.dev, Optimize LCP: https://web.dev/articles/optimize-lcp (primary, via t4)
- Google Search Central, Sitemaps and Organization structured data (primary, via t4)
- Rey 2012, seductive details meta-analysis (Strong, via t2); Reinecke and Gajos 2014; Sajjacholapunt and Ball 2014; Brom et al. 2018 (via g6)
- devouringdetails.com: the quality bar Omar set (reference, not evidence)
