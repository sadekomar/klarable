# Plan 2: "One site, one day" home page for klarable.com

Written 4 Dec 2026. Angle: story first. The page follows one invented site through one working day, from first light on site to the evening PDF on the owner's phone, then on to the next morning and the end of the month. It sells Klarable Field and shows that Klarable will grow.

Built on `docs/landing/BRIEF.md` (read in full) and all seven syntheses in `docs/landing/synthesis/` (art, benchmarks, buyers, competitors, conversion, seo, taste), plus `brand/FINAL.md`, `brand/taste.md`, `brand/canon.md`, `brand/platform.md`, `brand/discovery/insights.md`, the live site (fetched 4 Dec 2026) and the live sample data in `apps/website/src/components/v2/data.ts` and `apps/website/src/lib/sample.ts`.

Every ruling in BRIEF section 2 (R1 to R20) and every rule in BRIEF section 3 is treated as binding. Where this plan goes further than the brief, it says so and gives a default plus an **Ask** for Omar. Nothing here invents a customer, testimonial, number, logo or price. Anything in [brackets] must be true before it ships. Copy is draft until Omar approves it.

**Research note.** The shared web-search budget for this run was already spent when this track started, so no new searches were possible. I fetched five primary pages directly instead (listed in section 14): the live klarable.com, the live granola.ai, MDN on `animation-timeline`, NN/g Scrolljacking 101, the Méndez and Such CHI 2026 scrollytelling study and the van Laer et al. 2014 narrative-transportation meta-analysis record. Everything else is cited to the repo's research files, which hold the original URLs.

---

## 0. The plan in twelve lines

1. **Start at the end.** The hero shows the day's result first: the engineer's phone report becoming the owner's evening PDF. A visitor who never scrolls still knows what Klarable sells (57% of viewing time is above the fold, 74% in the first two screens; BRIEF rule 1, R8).
2. **Then tell how it got there.** Below the hero, the scroll walks one site, Tower B in New Cairo (invented), through one day: morning, during the day, sign and send, the evening PDF, the owner's evening, the next morning, the 28th, and night.
3. **The phone's clock is the story's clock.** Time lives inside the product (the phone's status bar and the report's own stamps), never as a mono label above a heading. This keeps Omar's "no eyebrows" rule and still gives the page a sense of a day passing.
4. **Ten content sections, about 950 words of visible copy, plus a collapsed FAQ.** Each section is one moment of the day and answers one silent question. The H2s read alone tell the whole story (BRIEF rule 8).
5. **Five seats, one day.** The site engineer writes it, the project manager sees it, the owner reads it, the consultant has it next morning, the technical office finds it on the 28th (BRIEF 5.3; `synthesis/buyers.md` s6 idea 3).
6. **One sample day, one set of numbers, everywhere.** Today the page shows 17, 26 and 46 people on Tower B in three places. This plan fixes one canonical day (section 3).
7. **Four showpieces, one each, never two on one screen:** the report builds itself (sticky, native scroll), Try it (phone and PDF side by side, ending in the one Sent celebration), the annotated evening PDF, the owner's evening with Remind. Plus the wall of days as the brand thread.
8. **Real art, used sensibly, on a white ground.** Our own world only by default (art option A): the coded wall and one canonical block, coded product mocks, real credited site photography and one photographed paper still life. The 10x move is a commissioned five-frame "one day on one site" photo series shot at the story's times of day.
9. **One action, one label: "Book a 30-minute demo".** A second door everywhere: "See a sample evening report". Seven placements, each after a doubt is answered.
10. **Show the brand will grow in words, not in products.** Field is sold. One plain line near the founders and in the footer says a CRM and a technical-office app come next, on the same projects and people. No links, no mocks, no lockups. **Ask** (FINAL.md says CRM and Office are "not for the website yet").
11. **The machine layer is part of the story.** Title, H1, definition line, one keyword H2, the sample report as HTML text, the FAQ in visible HTML, one JSON-LD graph. Every fact in server HTML (BRIEF rules 39, 40).
12. **"Way more" means depth and finish, not more sections.** The extra resources go into the photo series, the four showpieces built to devouringdetails.com standard, a real sample PDF, the reference template, and testing the story with Egyptian owners before launch.

---

## 1. Why story first, and its limits

### What the evidence supports

| Claim | Evidence | Strength |
| --- | --- | --- |
| Stories persuade by "transporting" the reader into the story's world; the effect is well studied across consumer research | van Laer, de Ruyter, Visconti and Wetzels, "The Extended Transportation-Imagery Model", *Journal of Consumer Research* 40(5), 2014: a meta-analysis of "132 effect sizes ... from 76 published and unpublished articles" (record fetched: https://academic.oup.com/jcr/article-lookup/doi/10.1086/673383). The page I could reach did not show effect sizes, so I do not quote any | Strong that the mechanism exists; effect sizes not read |
| A scroll-driven narrative improves the reading experience without hurting comprehension | Méndez and Such, CHI 2026, n = 454 after exclusions, five formats: "Scrollytelling improved user experience over text, yielding higher engagement, lower cognitive load"; accuracy about 75.5% vs 73.6% for text, not reliably different; "Changes in perceived understanding, transparency, and trust were small and statistically inconclusive" (https://arxiv.org/html/2603.04367). Their design principles: reveal complexity step by step, show where the reader is, put interactive tools after the narrative, not inside it | Moderate (one controlled study, privacy policies, UK sample) |
| Animation that shows a change beats static pictures modestly; decoration hurts | Höffler and Leutner 2007, d = 0.40 for representational animation; Rey 2012 on seductive details (BRIEF rule 29) | Strong |
| Interactivity is the active ingredient in animated explanations | Tversky, Morrison and Bétrancourt 2002 (BRIEF idea 3) | Strong |
| Nobody in construction software tells the day as a story in time | About 90 vendor pages read (BRIEF 4.2 point 2; `synthesis/competitors.md` s0) | Moderate |
| Content that serves the whole buying group raises consensus | Gartner 2025: +20% consensus with group-relevant content, -59% with individually targeted content (BRIEF rule 5) | Moderate |
| Granola, the named benchmark, tells exactly this kind of story: "before, during and after your meetings", then memory across the week | Live granola.ai fetched 4 Dec 2026; `research/benchmarks/b1-granola.md` | Practice, not proof of lift |

### What story first must not do

- **Hide the answer below the fold.** Story pages fail when the point only arrives at the end. So the hero is the ending (the evening PDF), and the scroll is the explanation. Méndez and Such found scrollytelling does not raise comprehension on its own; the plain words do that.
- **Hijack the scroll.** NN/g: "we advise against including important content inside of a scrolljack section" and, on mobile, the benefits are "in most cases, they are not" worth it (https://www.nngroup.com/articles/scrolljacking-101/). Native scroll speed always (R6, rule 28).
- **Turn into a film.** "Scroll selects states; it does not scrub a film" (`synthesis/taste.md` 4.6). Each chapter reads as a still with a caption.
- **Grow the page.** "Do way more" is depth, not length (BRIEF section 6, t1 M23). Ten content sections, no more.
- **Claim a time of day as a market fact.** R13: "filled in through the day, sent before the engineer leaves site, in the owner's hands by evening." Stamps like "Sent 17:42" are sample product data, labelled.

---

## 2. The story spine

One site, one day, five readers. Every section is a moment in that day.

| Moment | Who | What happens | Section |
| --- | --- | --- | --- |
| The ending, shown first | Owner | The evening PDF on his phone | 1 Hero |
| Before 7 am | Everyone | Yesterday still lives in five places | 2 Morning |
| 7:00 to 16:30 | Site engineer (foreman feeds) | The report fills in as the day happens | 3 During the day |
| 17:40 | Site engineer | Sign and send: the visitor does it | 4 Try it |
| 17:42 onward | Owner | One signed PDF per site | 5 Evening PDF |
| Early evening | Owner, project manager | Which sites have sent; Remind the late one | 6 Owner's evening |
| Next morning, the 28th, months later | Consultant, technical office | The record: one block per day | 7 The record |
| Your first day with Klarable | The buyer | How it starts, how pricing works | 8 Start |
| Who you'll meet | The buyer | Your records, the founders | 9 Records and founders |
| Leftover doubts | All | Questions | 10 Questions |
| Night | The site | Site closed, wall complete, block asleep | Close |

This follows the spine in BRIEF 5.3 ("the engineer fills it at 2 pm, the owner reads it in the evening, the consultant has it next morning, the technical office finds it on the 28th") and the blueprint in BRIEF section 8, re-ordered as a timeline. Two changes from the blueprint: the owner's evening (blueprint 6) now sits right after the PDF so the evening stays one continuous stretch, and the record (blueprint 7) becomes "the day after", which is where its value is felt.

---

## 3. The canonical sample day (fix this first)

Today's site uses three different head counts for Tower B (17 in `lib/copy.ts`, 26 in `components/v2/data.ts`, 46 in `lib/sample.ts`) and two report IDs. BRIEF section 6 ("fix 26 vs 17 people") makes this a gate. One record, in one file (`lib/sample-day.ts`), feeds every mock, the sample PDF, the HTML text and the OG image.

| Field | Value (invented, labelled "Sample company and invented data. Times are illustrative.") |
| --- | --- |
| Company | Sample company: "Nile Line Contracting (sample)" [or keep "Sample company"; **Ask**] |
| Site | Tower B, New Cairo |
| Date | Today, rendered server-side in Africa/Cairo with daily revalidation; skips Friday for an Egyptian site (R14). Fallback: no weekday shown |
| Site engineer | Eng. Hany (writes and signs) |
| Foreman | Saeed (feeds counts and photos) [only if a foreman path exists] |
| Project manager | Eng. Karim |
| Weather | 24°C, clear morning, wind from 11:00 |
| Manpower | 26: steel fixers 8 (subcontractor, rebar), carpenters 6 (formwork), masons 7 (blockwork, level 7), labourers 5 |
| Equipment | 2: tower crane, concrete pump |
| Work done | Blockwork level 7 (82%); slab formwork level 8 (46%); rebar fixing level 8; MEP sleeves level 8 |
| Deliveries | Rebar, arrived 13:20 (planned 9:00); concrete blocks, 2,400 units |
| Issue | Wind stopped the tower crane, 11:00 to 14:00; slab work waited. Open |
| Photos | 11, each with the time it was taken (09:12, 11:40, 15:05 shown) [photo time only if kept] |
| Tomorrow | Pour slab level 8 at 7:00, pump booked |
| Sent | 17:42, signed by Eng. Hany |
| Report ID | KLR-TB-[date] (one format everywhere) |
| Other sites (owner view) | Villa 12, Sheikh Zayed (sent 16:58, 14 people); Warehouse 3, Sokhna (17:15, 19); Office block, Obour (17:30, 22); Clinic fit-out, Maadi (not sent yet) |

Rules: Egyptian sites only on the home page (the KSA and UAE sites move to `/field` or a later Gulf page, where the work week per country is shown). No real developers, no state or army sites (FINAL.md). Every place the day appears carries the method note.

---

## 4. Global systems

### 4.1 The day clock (time without eyebrows)

- **Where time lives:** in the phone's status bar and in the report's own entries ("10:20 Manpower 26"), in Plex Mono, as product data. That is the one place mono is allowed besides captions (BRIEF rule 34).
- **How it moves:** in section 3 the sticky phone's clock steps forward as each report part becomes active (07:10, 09:12, 10:20, 11:00, 13:20, 16:30). It is state selection by scroll position, not scrubbing. Under reduced motion, each step's still shows its own time.
- **What it never does:** no time labels above H2s, no "07:00" chapter numbers, no time-aware hero (R14; `synthesis/taste.md` 2.16).
- **Optional (Ask, D11 family):** a thin running-bond course under the sticky header, one block per section; the block for the section in view is Sky (`synthesis/benchmarks.md` s5 row 0). It doubles as a progress indicator, which the Méndez and Such principles recommend ("show users where they are"). If it reads as decoration in testing, cut it.

### 4.2 Art system (option A by default)

Following `synthesis/art.md` s4 and BRIEF section 10.

| Piece | Role | Where |
| --- | --- | --- |
| Coded product mocks (phone, PDF, owner view) | Explanation; the biggest thing in most views | 1, 3, 4, 5, 6 |
| The wall of days (one component) | Brand and state; today is the one Sky block | 1 strip, 4 (laid on Sent), 7 (full), close (complete) |
| The canonical block (option-14 holes, colour only, never Sky) | Feeling, at four real moments | 1, 4, 6, close |
| Paper still life, photographed on white | The "before" | 2 |
| One-day photo series (10x, section 11) | "This is a real place"; the full-width rhythm break | Band between 2 and 3; small frames at 3 and close |
| The report seal | Graphic device on the PDF only, one press moment | 5 [**Ask**, R17] |
| Real founder photos on a site or in an office | Trust | 9, close |

Placement rule: art leads at the open (1, 2) and the close; it sits behind product in the middle (3 to 6); none on the owner numbers, pricing, records, founders' facts or FAQ. One art piece per screen. Art never carries words (`synthesis/art.md` 4.3).

Never: stock, AI images, 3D, gradients, blueprints, hard hats as props, cones, sparkles, paper planes, safety yellow, mood paintings, WhatsApp logo or green (BRIEF rule 35; `brand/discovery/insights.md`).

### 4.3 Crew budget

Four moments, one at a time, each tied to a state with a text label (BRIEF rule 36; R3, R4).

| Moment | Section | State label |
| --- | --- | --- |
| Today's block lands on the hero wall strip, one block wakes, eyes on the product | 1 | none needed; the block sits under the product |
| The one Sent celebration, inside the crew's zone, settles level | 4 | "Sent 17:42" |
| Remind: one block outside the owner panel reacts; the coral hole fills and lands Sky | 6 | "Not sent yet" then "Sent" |
| Asleep on the complete wall | Close | "Site closed for the night" (caption) |

Idle life stops within 5 seconds or on first scroll; off-screen stages pause; one engine at a time (rule 30). Never on the PDF, pricing, records, founders or FAQ.

### 4.4 Motion budget

- One moving thing per screen. No stagger on text, cards, lists, icons or images. The only sequence is the wall, because one block per day is the content (R5).
- Text and CTAs never animate in. The H1 is the LCP element at full opacity in first paint (rule 38).
- Scroll-linked effects use native CSS `animation-timeline` inside `@supports` and `prefers-reduced-motion: no-preference`. MDN marks `animation-timeline` "Baseline 2026: Newly available" (since October 2026), so it is safe as progressive enhancement, with older browsers seeing the end state (https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline).
- Image reveal: one style across the page, `clip-path: inset()` from bottom to top, like a course rising (`synthesis/art.md` 6.1 idea 6).
- Durations from tokens: UI 100 to 250 ms; `duration-lay` 420 ms; hero settled by about 600 ms (rule 29).
- Press 0.97 on everything clickable; hover is a soft tint on fine pointers only; no lift, no zoom (R16, rule 31).

### 4.5 Type and layout

IBM Plex Sans and Plex Mono only, sentence case, no em dashes, about seven sizes, body 16 to 17 px at 1.55, H1 about 64 px desktop and 40 px phone. Paragraphs below headings, never beside. One left edge. A single CTA is centred on its own row. One card, one grey container, one radius scale. White ground; ink buttons with white labels; Sky only for today (BRIEF rules 32 to 34; R2).

---

## 5. Navigation

**Desktop sticky header** (about 64 px, white, a visible hairline edge, nothing paints over it):

- Left: the R15 Section wordmark alone (no K beside it; FINAL.md).
- Centre: four anchors, plain ink text with tint on hover: "How it works" (section 3), "Sample report" (section 5), "Pricing" (section 8), "Questions" (section 10). Four not three because the sample report is the honest proof and the strongest second door (rule 21).
- Right: "Book a 30-minute demo", ink, smaller and lighter than the hero button.
- Optional: the progress course (4.1).

**Phone header:** wordmark and "Book a demo" (the only allowed short label, rule 20). No hamburger on the home page; the anchors repeat in the footer. If Omar wants a menu, it opens a sheet with the four anchors, `/field`, About and the template page. **Ask**.

Rules: `html { scroll-padding-top: 5rem; }`; the header never covers a focused element (WCAG 2.4.11); same position on every page (BRIEF section 6). No WhatsApp bubble (R10).

---

## 6. The page, section by section

Each section lists: its single job; the visitor's question; evidence; draft H2 and the plain line under it; what is shown; CTA; how it serves BRANDING and COMMUNICATING; build and truth gates; phone composition.

Word counts are visible copy targets.

---

### Section 1. Hero: the ending, shown first

- **Job:** say what Klarable sells, to whom, and what to do next, inside the first screen.
- **Visitor question:** "What is this, is it real, what do I do?"
- **Evidence:** BRIEF rules 1 to 5, 20 to 23, 37, 38; R1, R3, R14; NN/g 10-second finding (https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/); StatusCake real-UI test (+96% trials, `synthesis/conversion.md`); Granola's hero product shows rough notes becoming clean ones (`research/benchmarks/b1-granola.md`); the live hero failed a five-second read ("a kids' app, a game, or a design tool", `research/taste/t4-current-audit.md`).
- **H1 (keep):** "Every site's daily report, on your phone by evening."
- **Definition line (plain HTML, right under the H1):** "Klarable Field is a daily site report app for construction and contracting companies in Egypt."
- **Who line:** "Your site engineers fill it in on their phones during the day. You get one clean PDF per site every evening."
- **CTA row:** primary "Book a 30-minute demo"; second door "See a sample evening report (PDF)".
- **Under the button:** "30 minutes with Omar or Mohammed, the founders. On a call [or at your office]." [office visits only if confirmed]
- **What is shown:** the hero composition is the story's last frame. On the left, Eng. Hany's phone with Tower B's report, rough shorthand ("26 on site", "crane stopped wind 11-2") resolving into clean report lines: what he typed is ink at reduced weight, what Klarable formatted is full ink (Granola's black and grey rule, BRIEF idea 1). The report is sent and becomes the owner's evening PDF on the right, readable key fields: people on site 26, one photo, one open delay. Under both, a short wall strip of the week's reports; today's Sky block is lowered and lands last. One block, laid at the end of the top course, wakes and looks at the PDF.
- **Motion:** text and buttons static at first paint. The phone and PDF are server-rendered stills that are already correct. Then one sequence, about 6 seconds, once: shorthand resolves, "Sent 17:42", the PDF settles, today's block lands. Then rest. Reduced motion: the end frame.
- **Crew:** one block, the most alive thing, never the biggest.
- **Method note under the mocks:** "Sample company and invented data. Times are illustrative."
- **BRANDING:** a white, calm, specific first screen in a category of dark heroes and orange buttons (9 of 15 dark, 11 of 15 loud warm buttons, BRIEF rule 33) reads as reputable by contrast. The wall and the block are ownable; the product mock is crafted.
- **COMMUNICATING:** H1 plus definition line name the product, the category, the buyer and the market in under 20 words, quotable by assistants (under 150 characters). The ending tells a non-scroller the whole promise.
- **Phone (375 x 667):** H1, definition line, who line, CTA, then the phone mock peeks in below the button. The button's bottom edge sits above about 550 px (rule 37). The PDF sits behind the phone, offset, not side by side. The wall strip goes under the mock.
- **Words:** about 60.

---

### Section 2. Morning: yesterday is still in five places

- **Job:** name the status quo without contempt, so the visitor feels recognised before he sees the fix.
- **Visitor question:** "Is this mess normal? Is this about me?"
- **Evidence:** BRIEF rules 10, 18; `brand/discovery/insights.md` insights 1 and 2; `synthesis/buyers.md` s6 idea 2; `synthesis/competitors.md` s8 ideas 2 and 3 (no regional competitor shows this picture); R7 for art. Hypothesis that the WhatsApp-plus-Excel pile is the main rival (Weak, founders' experience; test in Mohammed's calls, BRIEF 13.1).
- **H2:** "Before 7 am, yesterday is still in five places."
- **Plain line:** "WhatsApp groups, voice notes, photos with no date, a sheet typed at night, and a phone call to fill the gaps. Keep WhatsApp for talking. Keep the record in Klarable."
- **Alternative H2 (closer to the blueprint):** "Today, the site's day lives in five places." **Ask** which reads better in a headings-only test.
- **What is shown:** the photographed paper still life on white (a carbon-copy site diary with invented lines like "pour slab B3 tomorrow, 7 am", a phone showing a generic chat full of photos, an Excel printout), five objects, captioned in mono. Beside it, one clean signed page (yesterday's Tower B report, a miniature). One gesture on scroll: the pile's objects slide together and become the page ("the pile becomes a page", BRIEF idea 7). No WhatsApp logo or green; a generic chat only.
- **Optional plate (option B fallback, R7):** the 1846 Lachaise account book of hours as a single credited plate beside the still life, captioned "People have always written down the day." **Ask** (D8). Default: none.
- **CTA:** none.
- **BRANDING:** a real photographed object, crafted and quiet, signals a company that knows sites. No fear, no mockery.
- **COMMUNICATING:** names the enemy as the scroll, not the app (BRIEF point 8). The "Keep WhatsApp for talking" line removes objection 1 early.
- **Phone:** the still life full width, then the page under it; the gesture becomes a simple before then after, one tap or scroll step.
- **Words:** about 60.

**Full-width rhythm break (between 2 and 3).** The one deliberate break in the page's rhythm (rule 32): a full-width photograph of a real site at first light, from the one-day series (section 11), with a single mono caption: "Site at 6:40 am. Photo: [photographer], [place]." Until the shoot, an interim credited Wikimedia frame (`synthesis/art.md` 4.2, r13-01 or r13-02) or no band at all. Revealed with the course-rise clip-path, once. No text on the photo.

---

### Section 3. During the day: the report fills in as the day happens

- **Job:** show that the engineer records the day as it happens, quickly, and that every part of the report has a real place.
- **Visitor question:** "How does it work? Will my engineers actually use it?"
- **Evidence:** BRIEF rules 4, 5, 9, 17; R12 (the engineer writes, the foreman feeds); 36 site-role job ads name the engineer (`research/buyers/g12-egypt-engineer-voice.md`); field users praise "fill it as you walk the job" and kill tools that lose work (`synthesis/buyers.md` finding 5, about 5,400 reviews); Attio's sticky rail and Housecall Pro's day sequence (`synthesis/benchmarks.md` s5 row 2); Granola's before, during, after sticky tabs (`research/benchmarks/b1-granola.md` section 4); NN/g Scrolljacking 101.
- **H2 (keyword H2 lives here or in section 5; see 9.3):** "Your engineer fills in one report, on site, during the day."
- **Plain line:** "Each part is added when it happens, not rebuilt from memory at night. What goes into a daily site report: manpower, equipment, work done, photos, issues, tomorrow's plan and a signature."
- **What is shown:** the one sticky stage on the page (R6, D11). Left, a rail of the report's parts as plain HTML list items, each with one sentence and its moment in the day. Right, a sticky phone whose screen and status-bar clock change as each part becomes active:
  1. 07:10, start: weather, working hours. "Clear, 24°C. Work from 7:00 to 17:00."
  2. 09:12, photos: three photos with their times. "Photos keep the time they were taken." [only if true]
  3. 10:20, manpower: "26 on site", by trade. Foreman's counts feed it [only if a foreman path exists]. Copy yesterday [only if true].
  4. 11:00, issue: "Wind stopped the tower crane. Slab work waited." Flagged open.
  5. 13:20, deliveries: rebar arrived late.
  6. 16:30, tomorrow's plan: "Pour slab level 8 at 7:00. Pump booked."
  Rough to clean continues here: the engineer's words in reduced-weight ink, the report's formatting in full ink.
- **Inline objection answers (each only if true):** under the phone: "On the phone he already has." At the photo step: "Photos go to your company's account only." At manpower: "We record the work, not the people. No location tracking." [founders decide the refusal, `brand/platform.md` value 2]
- **Mechanics:** native scroll; the stage is sticky for at most about one extra viewport; the rail items are real headings (H3) and text, so every step is readable with no JavaScript and on reduced motion. On phones, no pin: each step is a stacked card with its own still phone screen (tap-through, R6). Dwell-to-play for any small drawing inside a step (`synthesis/taste.md` 4.6).
- **Alternative centrepiece (D28):** "Drag the day", a dial through the site's day (`synthesis/taste.md` 5 rank 3). Prototype both in Paper; five-second test; the loser goes to `/field`.
- **Crew:** none. The phone carries this section.
- **CTA:** none (the next section is the hands-on proof).
- **BRANDING:** a precise, accurate, hands-on explainer in the devouringdetails.com tradition Omar praised most ("out of this world", t1 M52). Accuracy is the delight.
- **COMMUNICATING:** the field list as plain text answers "what is a daily site report" for people and machines. The timeline answers "when does he write it" without inventing a market fact.
- **Words:** about 130.

---

### Section 4. 17:40, sign and send: try it yourself

- **Job:** let the visitor check the claim with his own hands.
- **Visitor question:** "Can I see it myself without a sales call?"
- **Evidence:** BRIEF rule 21 (Gartner: buyers spend about 17% of buying time with all suppliers combined; 67% prefer rep-free); Tversky et al. 2002 (interactivity); BRIEF idea 3; keep the live 4-step Try-it (BRIEF section 6, "Keep"); Méndez and Such: put interactive tools after the narrative, not inside it.
- **H2:** "Fill in a sample report yourself."
- **Plain line:** "Add the day's people, a delay and a photo, then sign and send. The PDF beside it updates as you go."
- **What is shown:** phone and PDF side by side (BRIEF idea 3). Four steps, matching the four the live site has: people on site, work done, a delay, sign. Each tap updates the PDF live. Sign uses a drawn signature. Send triggers the page's one big celebration: the block's full celebration inside its zone, today's course laid on a wall strip under the phone as the Sky block, "Sent 17:42" in mono. The report travels to the owner's phone (fly, don't teleport; `synthesis/benchmarks.md` s5 row 3). A "Start again" link.
- **Below it (optional, 10x):** a 45 to 60 second screen recording of a real engineer's flow on a real phone, poster frame, click to play, captions, no autoplay (`synthesis/conversion.md` s5 row 4). Only once the real app is final.
- **CTA:** primary "Book a 30-minute demo" centred after the demo, with the line "See it with your own sites and your own report format." [format matching only if true]
- **BRANDING:** the celebration is the one moment the brand's playful dial goes up, earned by an action, inside the rules ("big moment needs more celebration", `brand/taste.md`).
- **COMMUNICATING:** cause and effect in one view: the engineer's taps become the owner's PDF.
- **Build gates:** INP under 200 ms on a 4x-throttled phone; one engine running; loads near the viewport as an island; still frame in the HTML; keyboard operable; announcements via a polite live region.
- **Phone:** the phone mock full width; the PDF becomes a small preview card under it that expands on tap. 44 px targets.
- **Words:** about 40.

---

### Section 5. 17:42, the evening PDF

- **Job:** show the artefact the owner pays for, in full, and let him take it away.
- **Visitor question:** "What exactly do I get every evening?"
- **Evidence:** BRIEF rule 12 (the PDF is the reference customer; reviewers praise the report that makes the sender "look professional"); BRIEF 4.2 point 1 (nobody leads with the artefact); Interfaces' redline callouts (`synthesis/benchmarks.md` s5 row 5); outsiders refuse to log in, so the report must travel as a file (BRIEF 5.2 truth 8); keyword H2 rule (`synthesis/seo.md` 4.2 rule 7).
- **H2:** "Every evening, one signed PDF per site."
- **Plain line:** "Sent before your engineer leaves site. Your client or consultant can get it too, without an account. You choose who."
- **What is shown:** Tower B's PDF full size, as live HTML styled as paper, with drawing-style mono callouts on 1 px leaders: "Manpower 26 on site", "Delay logged 11:00, still open", "Photo 09:12", "Signed by the site engineer, 17:42", "Page 1 of 3". The seal pressed once, if approved (R17: scale 1.15, rotate at most 6 degrees, 380 ms, no bounce). Under it, the field list as a plain text definition list. Synonyms once: "Also called a site diary, a daily log or a DPR."
- **Callouts motion:** each leader draws in once (240 ms). Per R5 these must not stagger: either draw all at once, or draw each one only when the reader hovers or focuses that field. Default: all at once, then rest.
- **CTA:** primary "Book a 30-minute demo" and second door "Download the sample PDF" (`/sample`, ungated, stable URL, clean OG preview for WhatsApp).
- **BRANDING:** the PDF is the most crafted object on the page: sharp photos with burned-in times [if true], page numbers, print date, engineer's name and signature, a sample company logo, "Sample" marked calmly. It is the honest substitute for logos.
- **COMMUNICATING:** answers "what do I get" literally. The text field list and synonyms catch searches for site diary, daily log and DPR.
- **Phone:** the PDF page one fills the width at a readable size; callouts become numbered dots with a list below (overlays never cover what the reader needs, BRIEF section 6).
- **Words:** about 80.

---

### Section 6. Early evening: before anyone asks

- **Job:** show the owner every site's day on one screen, and keep the live page's best moment.
- **Visitor question:** "Can I see all my sites without calling anyone?"
- **Evidence:** approved line (`brand/taste.md`, FINAL.md); R4 (no faces inside the owner panel); the Remind hop is "the best moment on the current page" (`research/taste/t3-brand-concept.md`); R11 (slogan plus plain line); "Before anyone asks." is a test line (BRIEF 5.4: no Egyptian source yet shows owners chasing sites by phone).
- **H2 (display):** "Before anyone asks."
- **Plain line:** "See which sites have sent today's report, and remind the one that hasn't."
- **What is shown:** the owner's evening view: "4 of 5 sites sent" with the five sample sites, people on site and open issues per site, as HTML text in a grey container. Clinic fit-out, Maadi is a coral dashed hole labelled "Not sent yet". The visitor presses Remind; one block outside the panel reacts; a moment later the hole fills and lands Sky with "Sent 18:05". Weekly line beneath (only if weekly totals exist): "Tower B this week: 130 person-days, 1 open delay."
- **Crew:** one block, outside the panel (R4 default). **Ask** D4.
- **CTA:** none (the next ask comes after price).
- **BRANDING:** the quiet register: data, no decoration, one moment of life on a real action.
- **COMMUNICATING:** answers the owner's job in one view. The PM sees "one report, the same shape, from every site".
- **Truth gates:** Remind must be a real feature [confirm]; "Not sent yet" is framed as the company's record, never a person's score (`synthesis/taste.md` 4.8).
- **Phone:** the panel as a stacked list; Remind button full width on the late site's row.
- **Words:** about 50.

---

### Section 7. The day after: built one day at a time

- **Job:** show why a daily record matters later, to the people who read it after the owner, without selling fear.
- **Visitor question:** "Why does a record kept every day matter? Who else uses it?"
- **Evidence:** BRIEF rule 9 and buyer truth 2 (the daily report feeds the monthly payment claim; SCL Protocol: records "must be generated contemporaneously"; *Walter Lilly v Mackay*); rule 19 (no legal effect claims); the five seats (BRIEF 5.3); the technical office as hidden champion (`research/buyers/u5-personas-jtbd.md`, "the 28th"); the wall of days (BRIEF idea 2; `synthesis/taste.md` 5 rank 6).
- **H2 (display):** "Built one day at a time."
- **Plain line:** "Every report is kept, dated and easy to find. Written today, there when it matters."
- **What is shown:** three short beats, in order, on one native-scroll column, each a small product moment:
  1. **Next morning, the consultant.** "Your consultant has yesterday's report before the morning meeting." A small email or file card with the PDF attached. [only if sending to outside people works]
  2. **The 28th, the technical office.** "At month end, the technical office searches '14 Nov' and opens the day." A search field, a result, an "Export" button. [only if search and export exist; otherwise a calm version without the search]
  3. **Months later, the record.** The wall of days: one block per report, laid bottom up in running bond, today the Sky block, a missed day a coral dashed hole labelled "Missed". Hover or tap a block to see that day's summary line (find-any-day [if true]). The wall is laid course by course as it enters the view, the page's one allowed sequence (R5).
  Under the wall, the record lines, each only if true: "Signed and dated, with who and when." "Once signed, a report can't be quietly changed. Any edit is saved as a new version." "Your monthly payment claim, backed by every day's report." [roll-up only if built]
- **The five readers, in one line diagram:** engineer to PM to owner, with consultant and main contractor as side branches (`synthesis/buyers.md` s6 idea 4). Drawn in the brand's pen, labelled in HTML.
- **Optional (option B, D8):** the four-plate "people have always written down the day" strip lives here, ending in today's Tower B report in the same frame. Default: off.
- **Crew:** none; laid blocks have no faces.
- **CTA:** none.
- **BRANDING:** the brand idea made literal: the company's days become a wall it owns. Nobody in construction software has this.
- **COMMUNICATING:** the money reason in plain words, for the PM, technical office and consultant, never "evidence" or "litigation".
- **Phone:** the three beats stack; the wall is 6 to 8 columns wide; tap a block for its day.
- **Words:** about 110.

---

### Section 8. Your first day: how it starts and how pricing works

- **Job:** take away the cost and risk questions on the open page.
- **Visitor question:** "What does it cost to try? What does it cost after?"
- **Evidence:** BRIEF rules 25, 26; R9 (pricing floor at launch); NN/g State the Price (https://www.nngroup.com/articles/show-price/); 9 of 16 regional SMB products show a number, nobody prices per site (`research/conversion/g15-egypt-saas-pricing-cta.md`); no construction page says what happens next (BRIEF 4.2 point 5); JOLT no-decision research (rule 26).
- **H2:** "Start with one site. Pricing is per site, everyone included." [per-site pricing if adopted, P1]
- **Plain line:** "Here is what happens after you book, and what it costs."
- **What is shown:** the story's frame flips to the buyer's own first days, as three dated steps with durations, in one row on desktop, stacked on phones:
  1. "Day 1: a 30-minute call with Omar or Mohammed. We walk through one day on a sample site, then look at how your sites report today."
  2. "Week 1: we set up one site with your team, on their own phones." [on site if confirmed]
  3. "About 30 days: you use it, then decide." [pilot length, P2]
  Then "How pricing works", open by default, plain server HTML (floor): unit (per active site per month [confirm]); everyone on the site included, viewers never pay; in Egyptian pounds; [before 14% VAT]; term; no setup fee; payment methods; when the written price arrives. Target: a real founding price in EGP if the founders commit. Risk line: "Start with one site. Leave any time with every report."
- **CTA:** primary "Book a 30-minute demo", centred, with the risk line beside it.
- **BRANDING:** plain, specific money talk reads as a confident company; no tiers, sliders or "most popular" badges.
- **COMMUNICATING:** pricing is 12% of AI claims about brands but 24% of wrong ones (Profound, Moderate, BRIEF R9): one honest sentence protects how assistants describe Klarable.
- **Words:** about 120.

---

### Section 9. Your records, and who is behind them

- **Job:** answer data and "who are you" before the final ask, and say "we're new" once.
- **Visitor question:** "Where does my data go? Who are these people? Will they vanish?"
- **Evidence:** BRIEF rules 13, 15, 16; R18 (no origin line until the transfer is signed); data security is the region's top stated barrier (Procore How We Build Now MENA 2023); Egypt PDPL fully enforceable since 1 Nov 2026 (A&O Shearman); two-sided messages (O'Keefe and Eisend); real faces vs AI faces (Nightingale and Farid 2022).
- **H2:** "Your records stay yours. Two founders set up every company."
- **Plain line:** "You own every report. You'll talk to us, not a sales team."
- **What is shown, left to right on desktop, stacked on phones:**
  - **Your records** (grey container, plain lines, only true ones): who owns the reports; who can see them; where they are stored [provider, region]; export everything any time; read access after leaving or during a billing problem; never used elsewhere. Link: "How we keep your records" to `/security`, with "in place today" and "planned".
  - **The founders:** two real photos on a site or in an office, never studio grey, stock, AI or blocks. "Omar Sadek, product and engineering. Builds the app." "Mohammed Shoukry, customers. Sets it up with your engineers." LinkedIn links. City: Cairo.
  - **The one admission:** "Klarable is new. So the founders set up every company themselves, and what you tell us decides what we build next."
  - **The growth line (Ask):** "Klarable Field is the first Klarable product. A CRM and a technical-office app come next, on the same projects and people." Plain text, no links, no mocks. If Omar says no, it lives only on `/about`.
  - Optional (10x): scanned real signatures of both founders as the sign-off (BRIEF idea 16).
- **Crew:** none.
- **CTA:** none (the FAQ and close follow).
- **BRANDING:** real people and plain rules are the trust signal of a pre-traction company. The growth line tells a buyer this is a company, not a one-off app.
- **COMMUNICATING:** founders in text with roles feed the entity that assistants answer "who makes Klarable" from (`synthesis/seo.md` 4.2 rule 10).
- **Words:** about 130.

---

### Section 10. Questions owners ask us

- **Job:** close leftover doubts in the buyer's own words, for people and assistants.
- **Visitor question:** whatever is left.
- **Evidence:** BRIEF 5.5 (order of worry); `synthesis/conversion.md` s6 FAQ; `synthesis/seo.md` 4.2 rule 12; Google FAQ rich result gone since 7 May 2026 (BRIEF section 0, re-checked), so the FAQ is for readers and assistants, not snippets.
- **H2:** "Questions owners ask us."
- **What is shown:** 6 to 8 `<details>` items, first two open, each with an `id`, each answer opening with a self-contained sentence under 150 characters:
  1. How much does it cost? (open)
  2. How do we start? (open)
  3. Who fills in the report, and how long does it take? [time only once measured]
  4. Who gets it? Do our clients or consultants need an account?
  5. Can we keep using WhatsApp?
  6. Where is our data, and is it ours?
  7. Klarable is new. Why trust it?
  8. Does it work without signal? [only the true answer]
  Contact line: "Not answered here? Email contact@klarable.com. Omar or Mohammed replies the same working day." [reply time only once kept 9 in 10]
- **CTA:** primary "Book a 30-minute demo" plus "Questions first? Email us".
- **BRANDING:** calm, exact answers; no crew.
- **COMMUNICATING:** question-shaped HTML is what assistants lift. FAQPage JSON-LD from the same list once wording is final.
- **Words:** about 200, collapsed.

---

### Close: night, the site is closed

- **Job:** the last, largest ask, ending where the page began.
- **Visitor question:** "Who will I meet, and what happens if I book?"
- **Evidence:** Granola ends on the art it opened with (`research/benchmarks/b1-granola.md` section 9); end on rest (`synthesis/benchmarks.md` s5 row 10); BRIEF rule 20.
- **H2 (large, centred):** "See it on your own sites in 30 minutes."
- **Plain line:** "One site first. Priced per active site, in pounds. Everyone included." [price wording as decided]
- **What is shown:** the founders' faces and names small beside the button; the CTA "Book a 30-minute demo" and "See a sample evening report". Behind and below, the week's wall complete, today's Sky block in place, the block asleep on the top course with a mono caption "Site closed for the night." Default still; if Omar wants life, the last block is lowered once and settles when the close enters view, then stops (BRIEF section 10, "Footer", **Ask**).
- **10x art:** the last frame of the one-day photo series, the same site at dusk, empty, lights on, as a small credited frame beside the wall.
- **BRANDING:** one family with the footer; the story ends at rest, the brand's motion idea (things are lowered into place and settle level).
- **COMMUNICATING:** the promise repeats in the same words as the hero.
- **Words:** about 40.

---

## 7. Footer

One family with the close; muted, slim on phones (BRIEF section 6).

- **Columns:** Klarable Field (How it works, Sample evening report, Pricing, Questions, `/field`); Free resources (Daily site report format, What is a daily site report, How to write a daily site report); Company (About, Security, Privacy in English and Arabic, Terms, Credits); Contact (Book a 30-minute demo, contact@klarable.com with a copy button, LinkedIn).
- **Facts line:** legal name and form, commercial registration number, tax card number, Cairo street address, +20 phone when staffed, last-updated date (BRIEF rule 14; L1 blocks launch).
- **Market and growth line:** "Cairo. Egypt first, then the Gulf." Then "Operations software for contractors. Klarable Field first; a CRM and a technical-office app next." (R15 moves "operations software" here.) **Ask** for the second half.
- **Sign-off:** a full-width R15 Section wordmark in ink on white, `aria-hidden` (BRIEF idea 17).
- **Never:** old v1 `/crm` and `/office` links, social icons for profiles that do not exist, "Customers".

---

## 8. CTA strategy

### 8.1 One action, one label

"Book a 30-minute demo" everywhere; "Book a demo" only in the phone header (rule 20). Never "Contact us", "Get started", "Learn more", "Talk to sales".

### 8.2 Placements, each after a doubt is answered

| # | Placement | Doubt just answered | Primary | Second door | `data-cta` |
| --- | --- | --- | --- | --- | --- |
| 1 | Sticky header | none (always there) | Small | none | `header` |
| 2 | Hero | What is it | Yes | See a sample evening report (PDF) | `hero` |
| 3 | After Try it | Can I see it myself | Yes | none | `try` |
| 4 | After the evening PDF | What do I get | Yes | Download the sample PDF | `pdf` |
| 5 | After pricing | What does it cost | Yes, with risk line | none | `pricing` |
| 6 | After the FAQ | Leftover doubts | Yes | Questions first? Email us | `faq` |
| 7 | Close | Who will I meet | Yes, large | See a sample evening report | `close` |

No CTA in sections 2, 3, 6, 7 and 9: those are story beats and trust, and a button there would break the narrative. Seven placements are within the brief's six plus header.

### 8.3 What the button opens

One shared native `<dialog>` in the layout (there are 11 copies today): title "Talk to Omar or Mohammed." Phase 1 rows: "Pick a time" (a pooled calendar for both founders, loaded on click, some early-evening slots; Chili Piper's pooled 76% vs single-rep 18% is observational, Moderate) and email with a copy button. Phase 2 adds WhatsApp first, with a desktop QR of the `wa.me` link, once a company +20 number is staffed (R19, rule 22). Every link carries its placement in the subject, UTM or message text.

### 8.4 The second doors

- `/sample`: the evening PDF, ungated, stable URL, OG image of page one. The page's "reference customer".
- Try it (section 4).
- 10x: the forwardable pack (BRIEF idea 8): the sample PDF, a one-page "what it is, how pricing works, how to start" PDF, and the 60-second film, each with a short URL and a clean preview, because owners decide with partners on WhatsApp.

### 8.5 Never

Chatbot, live chat, floating bubble, exit-intent or timed modal, countdown, "slots left", gifts, gated sample or pricing, inline calendar embed on home (rule 24).

---

## 9. SEO and AI-assistant structure

### 9.1 Head

- **Title:** `Klarable: daily site report app for construction companies` (58 characters; BRIEF rule 39).
- **Meta description:** "Site engineers send the day's report from their phone. The owner gets a clean PDF every evening and every site on one screen. Egypt first, then the Gulf." (Check "every site on one screen" stays true.)
- `og:title` equal to the title; `og:url`, `og:type`, `og:site_name` "Klarable", `og:locale`; a 1200 x 630 OG image of the hero's last frame (the PDF on the wall), generated from the same sample-day record.
- Self-referencing canonical via `pageMeta()`; `<html lang="en">`; no hreflang yet.

### 9.2 Heading outline (one H1; every H2 a full statement)

1. H1: Every site's daily report, on your phone by evening.
2. H2: Before 7 am, yesterday is still in five places.
3. H2: Your engineer fills in one report, on site, during the day.
   - H3s: the six report parts (Start of day, Photos, Manpower, Issues, Deliveries, Tomorrow's plan)
4. H2: Fill in a sample report yourself.
5. H2: Every evening, one signed PDF per site.
   - H3: What goes into a daily site report
6. H2: Before anyone asks.
7. H2: Built one day at a time.
   - H3s: The next morning; At month end; Every day on the record
8. H2: Start with one site. Pricing is per site, everyone included.
   - H3s: How it starts; How pricing works
9. H2: Your records stay yours. Two founders set up every company.
10. H2: Questions owners ask us.
11. H2: See it on your own sites in 30 minutes.

Read alone, these tell the story: the promise, today's mess, how the engineer writes it, try it, what arrives, the owner's view, why the record matters, how to start and what it costs, who is behind it, questions, the ask. Run the headings-only read-aloud with an Arabic-first reader and the Chrome Translate test (rule 6; BRIEF 13.2).

### 9.3 The keyword H2

"What goes into a daily site report" as an H3 inside section 5 (or promote it to the plain line's lead in section 3). Leaders put the job phrase in the title and an H2 (`synthesis/seo.md` 4.2 rule 7). **Ask** whether Omar prefers it as an H2 in place of section 5's line; default: keep section 5's H2 and use the H3.

### 9.4 Machine-readable facts

- Definition line, synonyms ("site diary, daily log, DPR"), market line ("Egypt first, then the Gulf."), founders with roles, the field list, the sample report and the FAQ are plain server HTML. Mocks are `role="img"` with one-sentence labels and no headings inside (rule 40).
- Any illustration meant for image search or shares (the wall, the PDF page one) is a real `<img>` with meaningful alt; decorative inline SVG is `aria-hidden` (`synthesis/seo.md` 4.3 rule 21).
- Static rendering, no `cookies()` or `headers()` in pages.

### 9.5 Structured data on `/`

One `@graph` from `entity.ts` and the sample-day record:

- `WebSite`: name "Klarable", url, publisher.
- `Organization`: `@id https://klarable.com/#org`, logo PNG 512 x 512, email, address Cairo EG, `areaServed` Egypt only, `knowsAbout` (daily site reports, construction site records), `founder` (Omar Sadek, Mohammed Shoukry), sales `contactPoint`, `sameAs` only to profiles that exist.
- `SoftwareApplication` stub for Klarable Field: name, `applicationCategory` BusinessApplication, description from the definition line; no `operatingSystem` until D-runs is answered; no price, rating or review.
- `WebPage`: name equal to the title.
- `FAQPage` from the visible FAQ once wording is final.
- Never: `aggregateRating`, `review`, `offers` with a price, `SearchAction`, `LocalBusiness`, any mention of Klarna (BRIEF 7.3).

### 9.6 Plumbing (before launch)

PR A (robots, sitemap, canonical, OG, JSON-LD, `llms.txt`, logo PNG, JSON-LD check in CI), PR B (LCP and HTML weight), and Omar's by-hand list (Search Console, Bing Webmaster, IndexNow, AI features on, Vercel "Block AI Bots" off) from BRIEF 7.4.

---

## 10. Extra pages

Ranked by what they do for both goals. Story-first pages extend the same day.

| Rank | URL | Job | Ties to the story | When |
| --- | --- | --- | --- | --- |
| 1 | `/sample` | The evening PDF, ungated, downloadable, shareable | The day's ending as a file | Launch |
| 2 | `/privacy` (EN and AR), `/terms`, `/security` | Launch blockers (PDPL; rule 14) and the records promise in detail | Section 9 | Launch |
| 3 | `/field` | The product page: the full report, "Drag the day" or whichever explainer lost D28, the KSA and UAE work weeks, the month-end beat in full | The same Tower B day, longer | Launch (head fixes now) |
| 4 | `/about` | Founders, the belief, "What we shipped" dated notes, the growth line, Person schema | Who wrote the story | Launch |
| 5 | `/daily-site-report-template` | Free format (Excel, PDF with text layer, Word, Sheets), no gate; the reference format for Egypt and the Gulf | Tower B's report as a filled example | Days 1 to 21 |
| 6 | `/guides/what-is-a-daily-site-report` | Definition, synonyms, fields, one table, FAQ | Explains each report part from section 3 | Days 1 to 21 |
| 7 | `/guides/how-to-write-a-daily-site-report` | Numbered steps through a day | Section 3 as a how-to | Days 1 to 30 |
| 8 | `/demo` | The chooser as a page, for links in WhatsApp and email | | Launch |
| 9 | `/credits` | Every photo and artwork, holder, licence, download date | | Launch |
| 10 | `/compare/whatsapp-vs-daily-report-app` | Honest comparison | Section 2 expanded | Days 22 to 45 |
| 11 | `/guides/a-day-on-site` (10x) | The one-day photo series as an essay with captions, times and the report built from it | The story as journalism | After the shoot |
| 12 | "How Egyptian sites write the daily report" study (10x) | Original research from Mohammed's interviews, with method and counts | Tests the story's assumptions | After interviews |

Never: city or country doorway pages, one page per format word, AI-written filler (BRIEF 7.5).

---

## 11. What 10x the resources buys for this angle

Ordered by impact on both goals.

1. **The one-day photo series.** One private, invented-name site in Greater Cairo, with the contractor's written permission, shot across one real working day by a named photographer: first light (6:40), the morning count, midday work, a delivery, the engineer with his phone at dusk with one clean card floating beside him ("Daily report sent. 17:42", the Samsara composition, `research/benchmarks/b6-trades-industrial.md`), and the empty site at night. Backs and hands, helmets on, no identifiable faces on any safety claim, warm light, eye level. Ink duotone, one baked grain, credited in mono. It gives the story a real place, supplies the rhythm-break band, the close frame, the OG image, LinkedIn posts and the `/guides/a-day-on-site` essay. This is the single biggest step up from "nice site" to "world-class" for this angle.
2. **A 60-second film of the same day,** cut from the shoot plus screen recording of the real app, with captions, poster, no autoplay, on `/sample` and YouTube (BRIEF 7.6: YouTube mentions correlate with AI visibility, Weak to Moderate).
3. **The real sample PDF** designed to print standard: three pages, burned-in photo times, page numbers, print date, signature, sample logo, seal [if approved].
4. **A commissioned Egyptian illustrator** (option C) for the line diagram of the five readers and the six report-part drawings in section 3, in the brand's pen and palette, credited "drawn by".
5. **Prototype and test the story before launch** (section 13).
6. **The wall as a generator** (`synthesis/benchmarks.md` s8 point 5): one internal page that exports the week's wall for OG images, posts and slides.
7. **The reference template and the original study** (BRIEF ideas 9 and 10): the compounding assets that Google ranks and assistants quote.

---

## 12. Gates and checks

Every item marked **[check]** in BRIEF section 3 and section 6 applies. Specific to this plan:

- One sample-day record; a CI check fails if any mock prints a head count, ID or sent time not from it.
- H1 at full opacity in first paint; lab LCP under 1.5 s on a 4x-throttled phone; CLS 0; INP under 200 ms including Try it and Remind.
- Exactly one sticky stage (section 3), at most about one extra viewport, none on phones.
- No per-index animation delays anywhere except the wall component.
- Reduced motion: every scene shows its end frame and caption.
- Every `CONFIRM` and every [bracket] off the live page until cleared.
- Lighthouse 100 in four categories, React Doctor 100, screenshots at 1440 and 390, no horizontal overflow, no console errors.
- Ban list and em dash grep on all copy.

---

## 13. How to test the story before launch

1. **Five-second test, 15 Egyptian contractor owners and PMs on their own phones** (BRIEF 13.2): hero only. Bar: at least 12 of 15 say "daily site reports" or an equivalent unprompted.
2. **Story comprehension test, new for this plan:** five participants scroll the full page on a phone, then retell the day in their own words. Bar: at least 4 of 5 name who writes it, when it is sent, who reads it, and one later use (consultant or month end). If they retell the crew or the art instead of the product, cut art.
3. **Headings-only read-aloud** by an Arabic-first reader; Chrome Translate pass on every H2.
4. **First-click test:** expect "See a sample evening report" or the product, not the crew.
5. **D28 centrepiece test:** "the report builds itself" vs "Drag the day" in Paper, five-second and retell.
6. **Scroll-depth by section after launch:** move or cut any section reached by under 30% that drives no clicks (BRIEF section 14).

---

## 14. Decisions for Omar

| # | Decision | Default in this plan |
| --- | --- | --- |
| S-1 | Story-first order (hero shows the ending, then the day in time) | Yes |
| S-2 | Section 2 H2: "Before 7 am, yesterday is still in five places." or "Today, the site's day lives in five places." | Test both, headings-only |
| S-3 | The day clock: time only inside the phone and report; optional progress course under the header | Phone clock yes; progress course off until tested |
| S-4 | Growth line ("A CRM and a technical-office app come next") on home | One line in section 9 and footer; else `/about` only |
| S-5 | Sample company name | "Sample company" |
| D4 | Owner section crew | One block outside the panel |
| D8 | Art option | A, with B's single 1846 plate as an option in section 2 |
| D11 | One sticky stage | Yes, section 3, desktop only |
| D28 | Centrepiece explainer | Prototype both |
| R17 | Seal on the PDF | Yes, one press moment |
| 10x-1 | Commission the one-day photo series | Yes, schedule now |
| P1, P2 | Pricing unit, pilot length | Per active site; about 30 days, one site |

Blocking facts before launch: legal entity details, privacy policy (EN and AR), terms, hosting provider and region, every `CONFIRM` claim in BRIEF section 11.

---

## 15. Sources

**Fetched for this plan (4 Dec 2026):**

- Live klarable.com: https://klarable.com (title "Klarable: operations software for contractors"; sections and sample times read)
- Live granola.ai: https://www.granola.ai/ (before, during, after; memory across the week)
- MDN, `animation-timeline`, "Baseline 2026: Newly available": https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline
- NN/g, Scrolljacking 101: https://www.nngroup.com/articles/scrolljacking-101/
- Méndez and Such, scrollytelling as a privacy policy format, CHI 2026: https://arxiv.org/html/2603.04367
- van Laer et al. 2014, The Extended Transportation-Imagery Model, *Journal of Consumer Research*: https://academic.oup.com/jcr/article-lookup/doi/10.1086/673383

**Repo files cited:** `docs/landing/BRIEF.md`; `docs/landing/synthesis/{art,benchmarks,buyers,competitors,conversion,seo,taste}.md`; `docs/landing/research/benchmarks/b1-granola.md`, `b6-trades-industrial.md`; `docs/landing/research/buyers/g12-egypt-engineer-voice.md`, `u5-personas-jtbd.md`; `docs/landing/research/taste/t3-brand-concept.md`, `t4-current-audit.md`; `docs/landing/research/conversion/g15-egypt-saas-pricing-cta.md`; `brand/FINAL.md`, `brand/taste.md`, `brand/canon.md`, `brand/platform.md`, `brand/discovery/insights.md`; `apps/website/src/lib/copy.ts`, `lib/sample.ts`, `components/v2/data.ts`.

All other URLs (NN/g, Gartner, Google Search Central, SCL, statutes, Chili Piper, StatusCake, Höffler and Leutner, Tversky et al.) are as listed in BRIEF section 16 and the syntheses.
