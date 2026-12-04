# Plan 4: a demonstration-first home page for klarable.com

Written 4 Dec 2026. Angle: the page is a series of signature demonstrations, each built to the level of Alunaut's curtain wall, and each one explains one thing about Klarable Field. Words state the claim. The demonstration proves it. The visitor can watch it or handle it.

Built on `docs/landing/BRIEF.md` (read in full) and the seven syntheses in `docs/landing/synthesis/` (taste, art and benchmarks read in full or in their relevant sections; conversion, buyers, competitors and SEO through the BRIEF, which merges them). The demonstration recipe comes from `research/taste/t2-alunaut-ideas.md` (read in full). I also read `brand/FINAL.md`, `brand/canon.md`, `brand/platform.md`, and plans 1 and 2, so this plan can say where it differs.

Nothing here invents a customer, testimonial, number, logo or price. Anything in [brackets] is a founder or product fact that must be true before it ships. Every demo uses the one sample day (section 4) and carries the method note.

**Research note.** The shared web-search budget was spent before this track started. I fetched six primary sources directly instead (W3C, Google Search Central, web.dev, Distill, Gregor Aisch) to close gaps the BRIEF did not cover: what happens when most visitors never touch a demo, what crawlers see of an interactive page, and the accessibility rules for drags, dials and signatures. They are listed in section 15.

---

## 0. The plan in twelve lines

1. **The page is eight demonstrations and four rests.** Each demonstration has one job, one claim sentence as its H2, one object on one stage, one control, named states, a still that teaches on its own, and a method note.
2. **The still is the real product, the interaction is the bonus.** Most visitors will never touch a demo. At the New York Times, about 85% of readers did not click a prominent button on a graphic, and Aisch's rule is "If some information is crucial, don't make the user click or hover to see it" (vis4.net, Moderate). So every demo's server-rendered default state must make its claim with zero interaction.
3. **Google never presses our buttons.** "Google Search does not interact with your page" (Google Search Central, Strong). Every state caption, number and claim lives in visible HTML next to the stage. The step list under each demo is both the control and the crawlable text.
4. **Hero: the claim in one picture.** H1 kept, definition line under it, the engineer's phone and the owner's evening PDF side by side, the short wall with today's Sky block landing. It plays once more only if the visitor stops to look (dwell to play).
5. **Signature demo: Drag the day.** Omar's strongest praise on Alunaut was the sun and shade dial ("out of this world", M52). Here the dial is the clock of one site's day, and the report fills part by part as the day passes. It merges t2 #1 and #2, which settles D28 without giving up either.
6. **Hands-on demo: phone and PDF side by side.** Change the numbers on the phone and tonight's PDF changes beside it. It ends in Sign and Send, the one crew celebration, and today's block laid on the wall.
7. **Three owner demos follow:** the annotated PDF (what you get), the owner's evening slider (every site on one screen, "Before anyone asks."), the wall of days (every day kept, open any day).
8. **One trust demo nobody in the category has:** a "who sees what" panel. Switch the reader (owner, project manager, site engineer, client) and see exactly which reports each can open. It answers the region's top stated barrier, data, by showing rather than promising [only if the permissions are real].
9. **Rests are deliberate.** The problem section, pricing and how it starts, founders, FAQ and the close carry no demo, or a very light one. Rhythm comes from heavy, light, rest, not from eight showpieces in a row.
10. **Every demo has a fallback that ships today.** If a feature is `CONFIRM`, the demo ships in its honest reduced form, never with the unconfirmed state.
11. **One demo kit.** Stage, step list, dial, method note, still, island loader and sample-day record are shared components. That is how eight demos stay one system, stay under the JS budget and stay accessible.
12. **Growth shows in the system, not in sections.** The wall, the block and the stage are a grammar the next products reuse. On the home page growth is one footer line and `/about`. No switcher, no "coming soon".

---

## 1. Why demonstration first, and where it stops

### What the evidence supports

| Claim | Evidence | Strength | Where |
| --- | --- | --- | --- |
| Animation that represents the thing being learned beats static pictures; procedures gain most | Höffler and Leutner 2007: d = 0.37 overall, 0.40 representational, 1.06 procedural-motor | Strong (meta-analysis); later meta-analyses smaller, g about 0.23 | t2 s2.1; taste synthesis s9 |
| The active ingredient is interactivity, and discrete steps beat continuous film | Tversky, Morrison and Bétrancourt 2002: "benefits may be due to interactivity rather than animation"; procedures are best shown "in discrete steps" | Strong (review) | t2 s2.1, s2.2 |
| Hands-on demos and accurate moving drawings are what delighted Omar most; he never praised decoration | M41, M51, M52 | Omar, repeated | t1; taste synthesis s0 |
| B2B buyers want to check a claim themselves; 67% prefer rep-free | Gartner 2025 fieldwork | Moderate (press release, 403 on re-fetch) | BRIEF rule 21 |
| Showing the real product beats a cartoon | StatusCake: real UI replaced a cartoon, signups +96% | Moderate (one vendor case, verified) | BRIEF rule 4 |
| Nobody in construction software tells the day as a demonstrable story, or leads with the artefact | about 90 vendor pages read | Moderate | BRIEF s4.2 points 1 and 2 |

### What the evidence warns about

| Risk | Evidence | What this plan does |
| --- | --- | --- |
| Most people never interact | Aisch: the 85% "didn't ignore the graphic, they just didn't click the button"; "15% of readers aren't nobody". Hohman et al. (Distill 2020): "only a fraction of readers interact with non-static content", but readers do interact when interactivity is central to the message; "limited empirical evaluation" overall | Still-first contract (section 3, rule 2). Interactivity rewards the curious 15%; the still serves everyone |
| Interactivity can distract or go unused | Hohman et al.: "In the worst case, interactivity may be distracting to readers or the functionality may go unused." Rey 2012: seductive details hurt learning | Each demo teaches one thing, tied to the H2. No demo exists for delight alone |
| Scrollytelling raises engagement, not comprehension | Méndez and Such, CHI 2026, n = 454 | At most one scroll-driven stage; comprehension carried by the still and the HTML captions |
| Scrolljacking hurts, worse on phones | NN/g Scrolljacking 101 | Native scroll speed, one pin on desktop only, tap-through on phones |
| Demos cost speed | Measured: 13 crew engines pushed mobile TBT to 340 ms (t4) | Shared kit, islands loaded near the viewport, one engine at a time, INP under 200 ms (section 11) |
| "Way more" can become sprawl | Omar M23: "not drastically change it"; BRIEF R8: depth, not sections | Eight demos, but only two heavy ones. Extra demos go to `/field` |

**Net position.** Demonstration first is right for this product because the product is a procedure (a day becomes a record) and the deliverable is an object (the PDF). Both are exactly what representational, interactive demos explain best. But the page must still win the 10-second test with words, and every demo must still work as a picture.

---

## 2. How this plan differs from plans 1 and 2

| | Plan 1 (conversion first) | Plan 2 (story first) | Plan 4 (demonstration first) |
| --- | --- | --- | --- |
| Spine | The objection ledger | One site's day in time | One claim per demo, proven by a working model |
| Centrepiece | Try-it phone | Scroll-pinned "report fills as the day happens" | Drag the day (dial) plus phone and PDF side by side |
| D28 (which explainer) | Prototype both | Report builds itself, pinned | Merged: the dial drives the report building itself |
| Data block | Text list | Text list | A working "who sees what" panel, with text list fallback |
| Wall of days | Section 7 | Section 7 | Section 7 plus "open any day" as a demo with a month-end task |
| New system | Ladder of yeses | Day clock | The demo contract and shared demo kit |

Where this plan agrees with both, it says so and cites the BRIEF rather than repeating it.

---

## 3. The demonstration contract

Every demo on the page passes these twelve rules. They are adapted from Alunaut's recipe (t2 s3) and checked against the BRIEF's rules. Rules tagged **[check]** become automated checks.

1. **Claim, then proof.** The H2 is a full plain statement of the one thing the demo explains. One plain line under it says what to do with the demo. The stage follows. (t2 rule 1; BRIEF rule 8)
2. **Still first, and the still teaches.** The server-rendered default state is chosen so that a screenshot of it alone makes the claim. Test: show only the still for five seconds; a stranger can say what it shows. (Aisch; Google lazy-loading doc; t2 rule 8) **[check]** by screenshot review each round
3. **One object, one stage.** One hero object on a quiet light-grey stage. Read in under a second. (t2 rule 2; BRIEF rule 32)
4. **The real order and the real numbers.** Every state comes from `lib/sample-day.ts`. A CI check fails if a mock prints a number, time or ID not in that record. (t2 rule 3; BRIEF s6 "one consistent sample day") **[check]**
5. **Named discrete states, 2 to 4 words.** Scroll or input selects a state; nothing scrubs a film. (t2 rule 6; Tversky 2002)
6. **The step list is the control and the text.** Under or beside each stage, an ordered list of the states, in visible HTML, each a button. It is the keyboard path, the tap path, the screen-reader path and the crawlable copy at once. (Google: "Google Search does not interact with your page"; WCAG 2.5.7) **[check]** that each state caption exists in server HTML
7. **Single pointer, no drag needed.** Any drag (dial, slider, signature) has a tap alternative: tap the track, tap a state, or type. "All functionality that uses a dragging movement for operation can be achieved by a single pointer without dragging" (WCAG 2.2 SC 2.5.7, AA). Keyboard alone does not satisfy it. Arrow keys also work (SC 2.1.1). **[check]** with a Playwright tap-only run
8. **Touch never traps the scroll.** `touch-action: pan-y`, 6 px of mostly sideways travel before a drag starts, `pointercancel` returns the value. (t2 s2.2, Alunaut sun demo)
9. **Motion shows the product changing, nothing else.** One moving thing per screen. No stagger except the wall being laid. User-driven values never tween. Reduced motion shows each state's end frame at once. (BRIEF rules 29, 30; R5) **[check]**
10. **Method note under every model.** "Sample company and invented data. Times are illustrative." in Plex Mono caption size. (t2 rule 4)
11. **Honest fallback.** Each demo names the state it drops if a feature is `CONFIRM`. The fallback must still pass rule 2. (BRIEF rule 17)
12. **Budget.** Each demo island at most 30 KB compressed JS and about 100 DOM nodes at rest; loaded about one viewport early; boxes sized before load (CLS 0); INP under 200 ms on a 4x-throttled phone. (BRIEF rule 38; web.dev INP) **[check]**

### Demo weights

Not every demo is a showpiece. Weight sets art effort and motion budget.

| Weight | Meaning | Demos |
| --- | --- | --- |
| Heavy | Custom art, a dial or several inputs, the craft showcase | Drag the day (D3), Phone and PDF (D4) |
| Medium | One control over product UI, one moment | Owner's evening (D6), Wall of days (D7), Who sees what (D8) |
| Light | One gesture or one dwell, mostly a still | Hero (D1), The pile becomes a page (D2), Annotated PDF (D5) |

Two heavy demos, three medium, three light. That respects t2's cap of "about four heavy showpieces" and the taste synthesis's "four showpieces plus the hero" while still making the whole page demonstrable.

---

## 4. The one sample day

Adopt plan 2's record (plan-2.md s3) unchanged, in `lib/sample-day.ts`, so plans can be compared and the build has one truth. Key values: Tower B, New Cairo; site engineer Eng. Hany writes and signs; 26 people by trade (steel fixers 8, carpenters 6, masons 7, labourers 5); tower crane and concrete pump; wind stopped the crane 11:00 to 14:00, open; rebar arrived 13:20; tomorrow: pour slab level 8 at 7:00; sent 17:42; four other sample sites for the owner view, one not sent yet. Date rendered server-side in Africa/Cairo with daily revalidation, Friday skipped (BRIEF R14).

Field list used by every demo: the seven confirmed parts in the BRIEF claims register (s11): manpower, equipment, work done, photos, issues, tomorrow's plan, signature. Deliveries sit under work done or issues until the product confirms a separate part. This fixes the live "four steps vs nine parts" mismatch (taste synthesis s5.1 row 4).

Before any demo is built, a practising Egyptian site engineer reads the day script and the stage drawing for realism, paid and credited if he agrees (10x item, section 13).

---

## 5. Navigation

**Desktop header, sticky, white with a visible bottom edge:** Klarable wordmark (links to `/`) · How it works (`#day`) · Sample report (`/sample`) · Pricing (`#pricing`) · Questions (`#questions`) · button "Book a 30-minute demo" in its own slot, smaller and lighter than the hero button.

**Phone header:** wordmark, "Book a demo", and a menu button opening a sheet with the same four links plus "Klarable Field" (`/field`). The live site has no phone menu (taste synthesis s6 bugs).

**Rules:** same position on every page; nothing paints over it; `scroll-padding-top: 5rem` so anchor jumps never hide a heading (BRIEF rules 32, 37). No product switcher, no "Customers", no "Platform" (BRIEF rule 7, plan 1 s5).

**Optional, Ask (D-index):** a thin running-bond course under the header with one block per demonstration. The block for the demo in view is Sky (today = where you are). Hover shows the demo name; tap jumps to it. It doubles as a progress indicator, which Méndez and Such recommend for scrolly pages. Default off until a five-second test shows it reads as navigation, not decoration.

**Why:** BRANDING, one quiet nav is half of "one system" (Omar, repeated). COMMUNICATING, four links that are the buyer's own questions (how, what do I get, how much, what else).

---

## 6. The page, section by section

Twelve blocks: header, hero, eight content sections carrying demos D2 to D8, three rests (start and pricing, founders, questions), and the close. About 950 words of visible copy before the FAQ (BRIEF R8: 800 to 1,000).

Each section gives: **Job** · **Visitor question** · **Evidence** · **Headline and line** (drafts; Omar approves copy) · **What is shown** (product, art, crew, interaction) · **States and still** · **Fallback** · **CTA** · **Branding** · **Communicating**.

---

### 1. Hero, with D1 "The claim in one picture"

- **Job:** say what Klarable Field is, for whom, and what to do, inside the first screen.
- **Visitor question:** "What is this, is it real, and what do I do?"
- **Evidence:** NN/g 10-second rule and 57% of viewing time above the fold (Strong; BRIEF rule 1). Literal H1 (BRIEF rule 2, R1). Product biggest, block most alive (R3, taste synthesis 2.1). H1 as LCP at full opacity (BRIEF rule 38). Dwell-to-play is an Alunaut moment Omar liked (t2 s2.6).
- **H1:** Every site's daily report, on your phone by evening.
- **Definition line (plain HTML, directly under):** Klarable Field is a daily site report app for construction and contracting companies in Egypt.
- **Second line:** Your site engineer fills it in on his phone during the day. You get one clean PDF per site every evening.
- **CTA row:** "Book a 30-minute demo" (primary, ink, white label) · "See a sample evening report (PDF)" (second door, text link with a soft tint on hover). Under it, one line: "30 minutes with Omar or Mohammed, the founders." [plus "On a call or at your office." only if office visits are confirmed].
- **What is shown:**
  - Product: on the right (desktop) or below the button (phone), the engineer's phone showing today's Tower B report with "Sent 17:42", and the evening PDF overlapping it, larger. The PDF is the biggest object. Key fields readable at phone size: 26 on site, one photo, one open issue.
  - Art: a short wall strip under both, running bond, laid blocks faceless, today's Sky block the last unit in the top course.
  - Crew: one canonical block on the strip, eyes on the PDF; follows the pointer only within about 200 px; idle life stops within 5 s.
  - Interaction: none required. **Dwell to play:** if the visitor stays 4 s without scrolling, the phone's Send is pressed once, the PDF slides forward from behind the phone (transform only, 420 ms), and the Sky block is lowered into place. The last frame equals the still. Runs once per visit; never under reduced motion.
- **States and still:** the still is the end state (sent, PDF in front, Sky block laid). First paint: text, phone and PDF; the Sky block's 420 ms landing is the only motion on load, done by about 600 ms.
- **Fallback:** none needed; everything shown is in the core promise [confirm the evening PDF ships at launch].
- **CTA:** primary and second door.
- **Branding:** the wall, the Sky block and one awake block are the brand's own world, the one thing no competitor has (taste synthesis s0.3). The calm, white, specific first screen stands out in a category of dark heroes and orange buttons (BRIEF s4.2 point 8).
- **Communicating:** H1, definition line and product say the same thing three ways: words, category, object. The definition line is a 94-character span assistants can quote (BRIEF rule 3).

---

### 2. The problem, with D2 "The pile becomes a page" (light)

- **Job:** name the status quo without contempt and show the before and after in one gesture.
- **Visitor question:** "Is this mess normal? Is it my problem?"
- **Evidence:** the enemy is the scroll, not WhatsApp (BRIEF s1 line 8, rule 10; platform.md s2). Opteam owns the WhatsApp hook, so never lead with it (competitors via BRIEF s4.1). t2 #6 scored C5 D5. Generic chat only, no WhatsApp marks (t2 #6 risk; BRIEF rule 35).
- **H2:** Today, the site's day lives in five places.
- **Line:** WhatsApp groups, voice notes, photos with no date, calls, and a sheet written at night. Keep WhatsApp for talking. Keep the record in Klarable.
- **What is shown:**
  - Product: on desktop, two panels side by side. Left: a generic grey chat column (no logo, no green): a voice note "0:47", a photo with no date, "how many workers today?", "I'll call you and tell you", "ok". Right: the same facts set into one page of the report (Manpower 26, Issue: wind, crane stopped 11:00, Photo 11:40).
  - Interaction: one sliding segmented control, "Today" and "In one report" (the site's one tab style). Switching moves each fragment from the chat to its place in the page (FLIP, 350 ms, one ease, no physics, no stagger: all fragments move together).
  - Art: none. Crew: none.
- **States and still:** two states. The still shows both panels at once, so the before and after are visible with no tap. On phones the panels stack (pile, then page) and the control animates the swap in place.
- **Fallback:** the static pair. Option (Ask, D8): Plan B's single archival plate, the 1846 account book of hours (Met 432618, CC0), as a small credited figure beside the line "People have always written down the day." Default off.
- **CTA:** none (no doubt answered yet).
- **Branding:** laughs at the chaos, never at people (platform.md voice rule 3). The tidy page against the scroll is the brand idea in one picture.
- **Communicating:** the visitor recognises his own day in five seconds and sees the outcome in one gesture.

---

### Band: one full-width rhythm break

A full-width real photograph: a site engineer's back and hands at dusk, phone in hand, helmet on, warm light (Cairo shoot, BRIEF s10 option A; plan 2 s11 item 1). One mono caption with credit. Interim: a credited Wikimedia frame (Cairo blocks r13-02). No words on the image. `clip-path` reveal from bottom to top, once. This is the page's one deliberate break (BRIEF rule 32) and it tells the visitor the next demo is about a real place.

---

### 3. How it works, with D3 "Drag the day" (heavy, the signature demo)

- **Anchor:** `#day` (the nav's "How it works").
- **Job:** show that the report is filled in as the day happens, on site, part by part, and sent before the engineer leaves.
- **Visitor question:** "How does it actually work on a site? Is this another thing my engineer types at night?"
- **Evidence:** Omar's single strongest praise was the sun and shade dial (M52); t2 ranks Drag the day first (C5 D5 F4) and notes "time *is* the product". Procedures gain most from representational animation (d = 1.06, Strong). Discrete states and reader control fix animation's failures (Tversky 2002, Strong). Insight: the report is written at night from memory today (platform.md s2; insights.md insight 3). Five seats and the 2 pm beat (BRIEF s5.3).
- **H2:** Your engineer fills in one report, on site, during the day.
- **Line:** Drag through a sample day on Tower B. Each part goes in when it happens, and the report is sent before he leaves site.
- **What is shown:**
  - Art: one line drawing of the sample site in Klarable's own pen (ink line on white, 1.0 and 0.7 weights): a building at level 8, formwork, a tower crane, a concrete pump, a site gate. A sun travels an arc above it. Drawn by Klarable's own renderer or a commissioned Egyptian illustrator (option C), never Alunaut's code or drawings (`klarable/CLAUDE.md`). The crane is content, not an emblem (t2 s4).
  - Product: the engineer's phone beside the drawing, showing the report. Parts fill in as the clock passes each event.
  - Control: a DialKit-style time slider from 06:30 to 18:30 under the stage, with event marks. Above the slider, the step list as tappable chips:

| Time | State (2 to 4 words) | Drawing | Report |
| --- | --- | --- | --- |
| 07:10 | Day starts | Gate opens, low sun | Date, site, weather |
| 10:20 | Count by trade | Figures at work (backs, helmets) | Manpower 26, by trade |
| 11:00 | Wind stops crane | Crane hook stops, wind mark | Issue opened: wind, crane stopped |
| 13:20 | Rebar arrives | Flatbed at gate | Work done updated; delivery noted |
| 14:00 | Crane back | Hook moves | Issue: 3 hours, still open for follow-up |
| 15:05 | Photos taken | Phone frame on level 8 | Photos, each with its time [if photo time is kept] |
| 16:30 | Tomorrow's plan | Pump in position | Tomorrow: pour slab level 8, 7:00 |
| 17:42 | Signed and sent | Sun low, gate closing | Signed by Eng. Hany, Sent 17:42 |

  - Crew: none (the stage already moves; one moving thing per screen).
  - Desktop scroll (Ask, D11): the stage may pin for at most one extra viewport, and scroll selects the next state, never scrubs. The dial always overrides. Phones: no pin; tap chips or drag.
- **States and still:** default server state is 17:42 with every chip shown as done with its time. So the still reads as a full day: eight timed entries and a sent report. Reduced motion: each state appears at once.
- **Accessibility:** the slider is a native range input styled as DialKit, `aria-valuetext` like "11:00, wind stops crane"; tapping the track or a chip jumps (SC 2.5.7); arrow keys move one event; Home and End jump to 06:30 and 17:42.
- **Fallback:** if the art is not ready for launch, ship D3-lite: the step list beside the phone, with no drawing; the phone still fills by state. That is t2 #1 ("the report builds itself") and needs no new art.
- **CTA:** none here; the hands-on demo follows.
- **Branding:** the craft showcase. A dial over an accurate line drawing is the Alunaut-level piece Omar asked for, made Klarable's own by its subject (a site's day) and its pen. It passes canon test 3: swap in Procore's name and it no longer fits.
- **Communicating:** the visitor learns the product's rhythm without reading a paragraph: things are logged as they happen, and the report is sent at the end of the day. The HTML step list gives search engines and assistants the same story in text. It also names real site nouns (formwork, rebar, crane, pump), which tells a specialist "they know the work" (competitors synthesis via BRIEF s5.4).

---

### 4. Try it, with D4 "Phone and PDF side by side" (heavy, the hands-on demo)

- **Anchor:** `#try`.
- **Job:** let the visitor do the engineer's job and see the owner's PDF change, so he believes the effort is small and the result is good.
- **Visitor question:** "Can I see it myself? Will my engineers actually use this?"
- **Evidence:** interactivity is the active ingredient (Tversky 2002, Strong). t2 #22 scored C5 D5; Bret Victor's reactive document. The engineer is the quiet veto; he adopts tools that save time or raise his standing (BRIEF s5.2 truth 4, s5.3). Field users praise "fill it as you walk the job" and kill tools that add steps (BRIEF truth 5). Keep the live 4-step Try-it phone and grow it (BRIEF s6 "Keep").
- **H2:** Fill in a sample report yourself.
- **Line:** Change the numbers on the phone. Tonight's PDF changes beside it.
- **What is shown:**
  - Product, desktop: the phone on the left, the PDF on the right at readable size. One state, two pure views.
  - Inputs on the phone, in the report's real order: manpower steppers by trade (total updates with NumberFlow, used once here); equipment toggles (crane, pump); one issue picked from a short list (wind, late delivery, waiting for drawings) with start time; one of three sample photos; tomorrow's plan from two choices; then Sign and Send.
  - The PDF line that changed takes a brief ink tint for 600 ms (not Sky: Sky means today only), so cause and effect are visible.
  - Sign: a signature pad. Alternative "Type your name instead", because a signature "may be inherently path-based" but confirming identity need not be (WCAG SC 2.5.1 Understanding). Pointer events use the touch-slop pattern so the page still scrolls.
  - Send: "Sent 17:42" stamp on the phone, the one crew celebration inside the crew's zone under the stage (settles level), and today's Sky block is lowered into a short wall strip under the stage. "Send it again" resets.
  - Phone layout: phone first; a docked strip at the bottom of the stage shows the PDF line that just changed ("PDF: Manpower 28"); "See the full PDF" scrolls to section 5. Nothing important sits behind a tab (BRIEF rule 28).
- **States and still:** default server state is the filled sample report and its PDF, before Send. The still already shows "phone entries become PDF lines" side by side.
- **Fallback:** every input shown must exist in the product. Drop any part that is not confirmed (copy yesterday, voice, Arabic input stay off until true, BRIEF s9 "Held until true"). Never show a time per report until measured (BRIEF rule 17).
- **CTA:** "Book a 30-minute demo" centred on its own row, with "See a sample evening report (PDF)" under it. A doubt has just been answered (BRIEF rule 20).
- **Branding:** the crew's one big celebration happens here, at the one moment that earns it, tied to a real state with its label ("Sent 17:42"). Play lives in response (taste synthesis s0.1).
- **Communicating:** the visitor proves the core promise to himself: his engineer taps a few things, and the owner gets a clean page. That is the strongest substitute for testimonials a company with no customers has.

---

### 5. What you get, with D5 "The annotated evening PDF" (light)

- **Anchor:** `#pdf`.
- **Job:** show the deliverable the owner pays for, full size, and let him take it home.
- **Visitor question:** "What exactly do I get every evening? Would my client or consultant accept it?"
- **Evidence:** the evening PDF is our reference customer (BRIEF s1 line 5, rule 12). The strongest emotional praise in about 5,400 field-app reviews is a report that makes the sender look professional (Moderate). Drawing-style callouts speak the buyer's visual language (BRIEF s9 idea 4; Interfaces' redline hero, b5). People outside the company refuse to log in (BRIEF truth 8).
- **H2:** Every evening, one signed PDF per site.
- **Line:** This is what the owner gets. Your client or consultant can get it too [with no account to open it, if true].
- **What is shown:**
  - Product: the PDF page full width on a light-grey stage, built in live HTML from the sample day. Burned-in photo times [if kept], page numbers, print date, engineer's name and signature, sample company logo, "Sample" marked calmly.
  - Callouts: Plex Mono 12 px tags with 1 px ink leaders: "Manpower 26 on site", "Issue logged 11:00, still open", "Photo taken 15:05", "Signed by the site engineer", "Tomorrow: pour slab level 8". Tap or hover a callout and a short note docks beside the page, never over it, saying who reads that part and why (owner, project manager, consultant). Omar: details dock beside (M55).
  - Seal (Ask, R17): pressed once when the PDF is 40% in view, from scale 1.15, at most 6 degrees, 380 ms, no bounce. Graphic only, never an imitation of an official seal.
  - Art: none beyond the PDF. Crew: none.
- **Keyword block (H3, plain HTML, under the PDF):** "What goes into a daily site report": a short definition list of the seven parts, one line each, plus "Also called a site diary, a daily log or a DPR." (BRIEF s7.2 keyword H2 and synonyms.) Omar decides whether this is an H2 or H3 (S1); search value is the same either way as long as it is a visible heading.
- **States and still:** the still is the annotated page with all callouts visible. Interaction only adds the docked notes.
- **Fallback:** drop any callout for an unconfirmed feature (photo time, report ID).
- **CTA:** "Download the sample PDF" (the file, ungated, at `klarable.com/sample` with a clean Open Graph preview for WhatsApp) and the primary button centred under it.
- **Branding:** the PDF designed to print standard is the brand's most forwarded object; it travels in WhatsApp groups without us (BRIEF s9 idea 8).
- **Communicating:** the owner sees the exact artefact. The callouts and definition list make the field list readable for people and machines.

---

### 6. Before anyone asks, with D6 "The owner's evening" (medium)

- **Anchor:** `#owner`.
- **Job:** show that the owner sees every site's report on one screen, and who has not sent yet.
- **Visitor question:** "I have five sites. Can I see all of them without calling anyone?"
- **Evidence:** approved line "Before anyone asks." (FINAL.md), kept as a display heading with a plain line under it (R11). The Remind moment was the best moment on the live page (t3 via taste synthesis 2.11). No faces inside the owner panel (R4; FINAL.md). Owner's job: know every site's day without chasing (BRIEF s5.3). "Before anyone asks." is still a test line (BRIEF s5.4).
- **H2:** Before anyone asks.
- **Line:** See which sites have sent today's report, on one screen.
- **What is shown:**
  - Product: the owner's phone view for the sample company: five sites as rows (Tower B, Villa 12, Warehouse 3, Office block, Clinic fit-out), each with sent time and head count.
  - Control: a DialKit time slider from 16:00 to 21:00 with tap stops at each send time (16:58, 17:15, 17:30, 17:42). Moving it flips rows from "Waiting" to "Sent 17:15". Header count reads "4 of 5 sent".
  - The late site: a coral dashed row labelled "Not sent yet". [If reminders exist:] a "Remind" button. Press it: one block outside the panel reacts (a short hop toward the panel), the row fills when the sample report arrives, and its marker lands Sky.
  - Art: none inside the panel. Crew: one block outside the panel only (Ask, D4).
- **States and still:** default server state is 18:30: four sent, one coral "Not sent yet". The still alone says "you see every site, and the one that is late".
- **Fallback:** if Remind is not built, no button and no crew; the coral row stays, and the line under the H2 does the work.
- **CTA:** none (keeps the owner register quiet).
- **Branding:** coral and Sky used exactly as the brand intends: coral dashed for "not yet", Sky for today. The owner register is plain and calm (benchmarks synthesis s5 row 4).
- **Communicating:** "every site on one screen" is understood in one glance at the still; the slider adds "by evening".

---

### 7. The record, with D7 "The wall of days" (medium)

- **Anchor:** `#record`.
- **Job:** show that every report is kept, dated and signed, and that any day can be found again, which is the record behind the monthly payment claim.
- **Visitor question:** "Why does a daily record matter? Can I find last month's reports when I need them?"
- **Evidence:** records "must be generated contemporaneously" (SCL Protocol; *Walter Lilly*), Strong; money is the daily pain (Moderate, Egyptian delay studies) (BRIEF rule 9, truth 2). Lead with calm, never fear; no legal effect claimed (BRIEF rules 9, 19). Wall of days scored D5 F5 and is brand-native (t2 #12). The technical office is the hidden champion at month end (BRIEF s5.3; s9 idea 14).
- **H2:** Built one day at a time.
- **Line:** Every report is kept, dated and signed. Written today, there when it matters.
- **What is shown:**
  - Art and product in one: the sample site's month as a running-bond wall. One block per report sent; Fridays are mortar only (site closed); today is the one Sky block. Laid blocks have no faces.
  - Motion: the wall is laid course by course as it scrolls into view (the page's only stagger, because one block per day is the content; R5). 140 ms between courses, 420 ms per lay. Reduced motion: standing wall.
  - Control: tap any block. A panel docks beside the wall with that day's summary: date, manpower, issues, signed by, sent time, and "Open the PDF". [If find any day exists:] a date field above the wall with a task line: "Month end. The technical office needs 14 [month]." Typing or picking the date highlights that block and opens it.
  - [If locked reports and versions exist:] the day panel shows "Signed 17:42. No edits." or "Edited 18:05 by Eng. Hany. Version 2." (BRIEF safe line: "can't be quietly changed").
  - Crew: none.
- **States and still:** default server state is the full month with one day opened in the panel, so the still shows both the record and what is inside it.
- **Fallback:** without find any day, the wall plus tapping a block to see a sample summary is still honest if past reports can be opened at all [confirm]. If not, the wall alone with the line "Every report is kept and dated." No missed-day hole on this wall by default: a gap could read as surveillance of the engineer (t2 #12 risk). The coral hole lives in D6, where it means "not sent yet".
- **Payment claim line:** "Your monthly payment claim, backed by every day's report." only if a monthly roll-up exists (BRIEF truth 2). Otherwise leave it out.
- **CTA:** none.
- **Branding:** "Built one day at a time." made literal by the brand's own device. This is the moment the brand idea and the product are the same picture.
- **Communicating:** the hidden value (records) told calmly, with a month-end task the technical office recognises.

---

### 8. Your records, with D8 "Who sees what" (medium)

- **Anchor:** `#records`.
- **Job:** answer "where is my data, who can see it, and is it mine" by showing the permissions, then stating the plain facts.
- **Visitor question:** "Who can see our reports? Can my client see everything? Can we leave with our data?"
- **Evidence:** data security is the top stated barrier to construction tech in MENA (Procore How We Build Now MENA 2023, Moderate). Lock-in and losing old records are named fears (reviews, Moderate). Egypt PDPL fully enforceable since 1 Nov 2026 (Official) (BRIEF rules 14, 15; truth 9). Dia's privacy toggles as a benchmark for showing data rules as live UI (art synthesis s4.2 row 8; benchmarks synthesis s5 row 6). Engineers fear surveillance software (canon test 7; insights.md).
- **H2:** Your records stay yours.
- **Line:** See who can read what. Export everything, any time.
- **What is shown:**
  - Product: a settings-style panel. A sliding segmented control picks the reader: Owner · Project manager · Site engineer · Client or consultant. The panel below shows the sample company's sites and what that reader can open (owner: all sites; site engineer: his own site; client: only the PDFs you send him) [exact rules from the product].
  - Under the panel, the plain facts as a short list, true statements only: who owns the reports; where they are stored [provider, region]; export everything any time [format]; read access after leaving or during a billing problem [if true]; never used for anything else; [what Klarable never tracks, for example no location, if the founders decide]. Link: "Security, in place today and planned" to `/security`.
  - Art: none. Crew: none (never on data, BRIEF rule 36).
- **States and still:** default state "Owner" with the facts list fully visible. The facts never depend on the panel.
- **Fallback:** if roles are not built yet, ship the facts list alone. No demo is better than a demo that implies permissions we do not have.
- **CTA:** none.
- **Branding:** values shown, not claimed ("being seen over watching", platform.md value 2).
- **Communicating:** the most-asked trust question answered by the product itself. Nobody in the category demonstrates permissions on the home page (inferred from the competitor set in BRIEF s4.1).

---

### 9. Rest: how it starts, and how pricing works

- **Anchor:** `#pricing`.
- **Job:** remove the cost of trying and the price question.
- **Visitor question:** "What does it cost me to try? What does it cost?"
- **Evidence:** hiding price reads as evasive (NN/g, Strong); 9 of 16 regional SMB tools show a number (Moderate); assistants fill pricing silence with competitors' prices (Profound, Moderate) (BRIEF R9, rule 25). At most two risk offers (rule 26). What happens after you book is an open gap in the category (BRIEF s4.2 point 5).
- **H2:** Start with one site. Pricing is per site, everyone included. [if adopted; P1]
- **Line:** Here is how the first month works, and what you pay for.
- **What is shown:** no demo on purpose. Three steps in one row (stacked on phones), each with a duration: (1) a 30-minute demo with Omar or Mohammed; (2) we set up one site with your team [in N days]; (3) use it for about 30 days, then decide. Then the "How pricing works" block in plain server HTML, open by default: unit (per active site per month), everyone on the site included, viewers never pay, currency (Egyptian pounds), [before 14% VAT], term, no setup fee, payment methods, when the written price arrives. A real founding price if the founders commit to one. Risk line: "Start with one site for about 30 days, set up with your team. Leave any time with every report."
- **CTA:** "Book a 30-minute demo", centred.
- **Branding:** a calm, honest money block, with no tiers, badges or sliders, reads as grown-up (canon test 2).
- **Communicating:** the price question is answered on the open page for people and for assistants (BRIEF rule 25).

---

### 10. Rest: the two people behind it

- **Anchor:** `#founders`.
- **Job:** show real, reachable people, and say "Klarable is new" once, as a benefit.
- **Visitor question:** "Who are these people? Will they still be here next year?"
- **Evidence:** show the people behind the site (Stanford, Strong); real staff photos are studied, stock is ignored (NN/g); two-sided messages that refute the doubt are more credible (meta-analyses, Strong) (BRIEF rules 13, 16). Origin story off until the transfer is signed (R18).
- **H2:** Two founders set up every company.
- **Line:** Klarable is new. So the founders set up every company themselves, and what you tell us decides what we build next.
- **What is shown:** two real photos on a site or in an office. Omar Sadek, product and engineering. Mohammed Shoukry, customers. One line each on what they do for the customer, LinkedIn links, Cairo. Optional (Ask): their scanned real signatures as the sign-off (BRIEF s9 idea 16). No crew, no blocks as faces.
- **CTA:** none (the close follows soon).
- **Branding:** real faces and real signatures are craft nobody can fake.
- **Communicating:** the founders are entities in the page text and schema, which helps assistants answer "who makes Klarable" (BRIEF s7.2).

---

### 11. Rest: questions owners ask us

- **Anchor:** `#questions`.
- **Job:** clear leftover doubts in buyers' words.
- **Visitor question:** whatever is left.
- **Evidence:** BRIEF s5.5 (order and answers), FAQ visible HTML, FAQPage JSON-LD from the same list, no rich result expected since 7 May 2026 (Strong, BRIEF s0).
- **H2:** Questions owners ask us.
- **Items (6 to 8, `<details>`, first two open, each with an `id`, each answer opening with a self-contained sentence under 150 characters):** How much does it cost? · How do we start? · Who fills in the report, and how long does it take? [time only once measured] · Who gets it, and do our clients need an account? · Can we keep using WhatsApp? · Where is our data, and is it ours? · Klarable is new. Why trust it? · Does it work without signal? [only the true answer].
- **Demo link-backs:** where an answer is shown by a demo, the answer ends with a quiet link to it ("See it in the owner's evening above" to `#owner`). This ties the FAQ to the demonstrations and gives skimmers a way back.
- **CTA:** "Book a 30-minute demo" and "Questions first? Email us at contact@klarable.com" with the reply promise [the same working day, if kept 9 times in 10].
- **Branding and communicating:** plain, complete, correct answers are themselves a credibility cue (Fogg: design look and correctness; BRIEF rule 14).

---

### 12. Close

- **Job:** one last clear invitation, at rest.
- **Visitor question:** "Who will I meet, and is this a registered company?"
- **Evidence:** end where you began (benchmarks synthesis s5 row 10); final CTA band and footer one family (Omar, M30).
- **H2:** See it on your own sites in 30 minutes.
- **Line:** Talk to Omar or Mohammed. Start with one site. Leave any time with every report.
- **What is shown:** the two founders' small photos and names; the primary button centred; the second door under it. The wall complete for the week, today's Sky block in place, the block asleep on the top course with a mono caption "Site closed for the night." Still by default; if Omar wants life, the last Sky block is lowered once when the close enters view, then stops (BRIEF s10 footer).
- **CTA:** primary and second door.
- **Branding:** the day ends; the brand rests. The same wall as the hero, now complete, closes the loop.
- **Communicating:** one action, one label, same as the top.

---

### Footer

Same family as the close, muted, slim on phones.

- **Columns:** Klarable Field (`/field`, `/sample`, `#pricing`, `/demo`) · Free (`/daily-site-report-template`, `/guides/what-is-a-daily-site-report`, `/guides/how-to-write-a-daily-site-report`) · Company (`/about`, `/security`, `/credits`, contact@klarable.com).
- **Growth line:** "Klarable makes operations software for construction, contracting and trading companies. Field is the first product. A CRM and a technical-office app come next. Egypt first, then the Gulf."
- **Legal line:** legal name and form, commercial registration number, tax card number, Cairo street address, [+20 phone when staffed], Privacy (English and Arabic), Terms, last updated date (BRIEF rule 14). Launch blocker until supplied.
- **Last thing:** a full-width Section wordmark in ink on white (Granola's wordmark sign-off, b1).

---

## 7. Crew, art and motion budgets across the page

| # | Section | Demo | Weight | Art | Crew | Moving thing |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hero | D1 claim in one picture | Light | Wall strip | One awake block | Sky block lands; dwell to play once |
| 2 | Problem | D2 pile becomes a page | Light | None (option: 1846 plate) | None | Fragments move on toggle |
| Band | Photo | | | Real photo | None | Clip reveal once |
| 3 | How it works | D3 drag the day | Heavy | Site line drawing | None | User-driven only |
| 4 | Try it | D4 phone and PDF | Heavy | Wall strip | The one Sent celebration | User-driven; one celebration |
| 5 | PDF | D5 annotated PDF | Light | PDF, seal | None | Seal press once [Ask] |
| 6 | Owner | D6 owner's evening | Medium | None | One block outside panel [if Remind] | User-driven |
| 7 | Record | D7 wall of days | Medium | The wall | None | Wall laid on scroll (only stagger) |
| 8 | Records | D8 who sees what | Medium | None | None | Tab slide |
| 9 to 11 | Rests | None | | None | None | None |
| 12 | Close | | | Wall complete | Block asleep | Optional one settle |

Crew: four moments at most, one at a time, each tied to a labelled state (BRIEF rule 36). Art: option A by default, our own world only (BRIEF s10). One engine instance runs at a time; off-screen stages pause (BRIEF rule 30).

---

## 8. CTA strategy

- **One label everywhere:** "Book a 30-minute demo" ("Book a demo" only in the compact phone header). Never "Contact us", "Get started", "Learn more" (BRIEF rule 20).
- **Placements, each after a doubt is answered:** header (persistent, small), hero, after D4 (Try it: "my engineers can do this"), after D5 (the PDF: "this is what I get"), after pricing, after the FAQ, the close. Seven placements, four of them after a demonstration or a price answer. No CTA after D2, D3, D6, D7 or D8: those sections end on the demo's end state, and a button there would compete with the control.
- **Second door wherever the first appears:** "See a sample evening report (PDF)". Plus the demos themselves, which are a rep-free way to check every claim (BRIEF rule 21).
- **What the button opens:** one shared native `<dialog>` chooser, "Talk to Omar or Mohammed." Phase 1: "Pick a time" (pooled calendar for both founders, loaded on click) and email with a copy button. Phase 2: WhatsApp first once a company +20 number is staffed, with a desktop QR code (BRIEF rules 22, R19). One dialog in the layout, not 11.
- **Demo-aware tagging (new):** every CTA carries `data-cta` (placement) and `data-demo` (the last demo the visitor completed, for example `try-sent` or `owner-remind`). Both pass into the calendar UTM and the mailto subject ("Demo request, after Try it"). The founders then know what the visitor already saw and can start the call from it. No personal data is captured by this; it is a page state. Check the privacy notice covers it.
- **Shareable demo states (new):** each demo's state is in the URL (nuqs, for example `/?day=11:00#day` or `/?reader=client#records`), so an owner can send a partner "look at this" in WhatsApp and land on the same state. The canonical stays `https://klarable.com/`. This serves the buying group deciding together (Gartner +20% consensus, BRIEF rule 5).
- **Never:** chatbots, floating bubbles, exit-intent, countdowns, gated sample, gated pricing, inline calendar on the home page (BRIEF rules 24, R10).

---

## 9. SEO and AI-assistant structure

The demonstrations must be invisible to nobody. The principle: **every fact a demo shows is also a sentence in server HTML.**

### 9.1 Head

- Title: `Klarable: daily site report app for construction companies` (58 characters) (BRIEF rule 39).
- Meta description: "Site engineers send the day's report from their phone. The owner gets a clean PDF every evening and every site on one screen. Egypt first, then the Gulf." (BRIEF s7.2)
- `og:title`, `og:description`, `og:url`, `og:type`, `og:site_name` "Klarable", 1200 x 630 OG image (the hero composition as a still). Self-referencing canonical. Static rendering, no `cookies()` or `headers()`.

### 9.2 Headings (read alone, they tell the story)

- H1: Every site's daily report, on your phone by evening.
- H2: Today, the site's day lives in five places.
- H2: Your engineer fills in one report, on site, during the day.
- H2: Fill in a sample report yourself.
- H2: Every evening, one signed PDF per site.
  - H3 (or H2, S1): What goes into a daily site report
- H2: Before anyone asks. (plain line: See which sites have sent today's report, on one screen.)
- H2: Built one day at a time. (plain line: Every report is kept, dated and signed.)
- H2: Your records stay yours.
- H2: Start with one site. Pricing is per site, everyone included. [if adopted]
- H2: Two founders set up every company.
- H2: Questions owners ask us.
- H2: See it on your own sites in 30 minutes.

Exactly one H1. Mock-ups contain no heading tags (BRIEF rule 40).

### 9.3 How each demo is marked up

- Each demo is a `<figure>`. The stage is `role="img"` (or a group with an `aria-label` when it holds controls) with a one-sentence label. Decorative SVG inside is `aria-hidden`.
- The step list is an `<ol>` of buttons in server HTML with full captions ("11:00. Wind stops the crane. The issue is logged in the report."). These sentences are what crawlers and assistants read; Google does not click (Google Search Central, Strong).
- The `<figcaption>` carries the method note.
- Islands load when near the viewport, never on a click or scroll gesture, and the server HTML already contains every state's text (Google: load content "whenever it is visible in the viewport"; do not rely on "scrolling or clicking").
- Any image meant for image search or shares (the OG still, the photo band, the PDF preview on `/sample`) is a real `<img>` with meaningful alt (BRIEF s7.2).

### 9.4 Structured data on `/`

One JSON-LD `@graph` built from `lib/entity.ts`: `WebSite` (name "Klarable"), `Organization` (`@id https://klarable.com/#org`, logo 512 x 512 PNG, email, Cairo EG address, `areaServed` Egypt, founders as `Person`, sales `contactPoint`), `SoftwareApplication` for Klarable Field (no `operatingSystem` until D-runs is decided; no price, rating or review), `WebPage` whose name equals the title, and `FAQPage` generated from the visible FAQ. No `VideoObject` on `/` (no video there); put one on `/sample` when the 60-second film exists. Never `aggregateRating`, `review`, `SearchAction`, `LocalBusiness`, or any mention of Klarna (BRIEF s7.3).

### 9.5 Machine files and plumbing

`robots.txt` allowing all (AI crawlers included), sitemap with hand-set `lastModified`, `llms.txt` hand-written from the same record, Search Console and Bing Webmaster verified, IndexNow (BRIEF s7.4). Ship PR A (plumbing) before any demo work; it changes indexing, demos do not.

### 9.6 Internal links

Descriptive links from the home page to `/field`, `/sample`, `/daily-site-report-template`, `/guides/what-is-a-daily-site-report` and `/security`. Quiet in-text links (no underline, ink with a tint on hover) where they add something, for example "daily site report" in section 5 to the guide (t2 #27; Omar M35).

---

## 10. Extra pages

Ranked by what they do for both goals.

| Rank | URL | What | Demos it carries |
| --- | --- | --- | --- |
| 1 | `/sample` | The sample evening PDF as HTML and as a downloadable PDF with a text layer; clean OG preview for WhatsApp; later the 60-second film with captions | D5 full size |
| 2 | `/field` | The product page: everything the home page leaves out | The demo gallery (below) |
| 3 | `/daily-site-report-template` | The reference format: real `.xlsx`, PDF, Word, Sheets, no email gate (BRIEF s7.5 rank 2; s9 idea 9) | A small "fill the template, see the PDF" demo reusing D4's view |
| 4 | `/guides/what-is-a-daily-site-report` and `/guides/how-to-write-a-daily-site-report` | Definition first, numbered steps, one table, a file, FAQ, real date, Omar's byline | Still figures from D3 and D5 |
| 5 | `/security` | "In place today" and "planned", hosting provider and region, PDPL notes without compliance claims | D8 full version |
| 6 | `/about` | The company: what Klarable is for, Field first, a CRM and a technical-office app next, the founders, Cairo, a dated "What we shipped" log (BRIEF s9 idea 18) | None |
| 7 | `/privacy` (English and Arabic), `/terms` | Launch blockers (BRIEF rule 14) | None |
| 8 | `/demo` | A no-JS fallback for the chooser, linked from emails and the footer | None |
| 9 | `/credits` | Every photo and artwork with holder links and dates | None |
| Later | `/compare/whatsapp-vs-daily-report-app`, `/compare/daily-site-report-apps` | With disclosure and method (BRIEF s7.5) | D2 full version |

**The `/field` demo gallery** (the demos that are good but would make the home page sprawl):

- **One report's journey, one line** (t2 #3): the factory-line mechanism, a pure-CSS line down the page with stations from written on site to found months later.
- **Your work week** (t2 #23): Egypt, Saudi Arabia, UAE segmented control shifting the weekend on the wall.
- **Yesterday's plan, today's work** (t2 #17): plan against actual, one unmatched item in coral.
- **Delays that stay open** (t2 #24): threads across day columns until closed.
- **The week builds from the days** (t2 #19): one restrained chart, if weekly totals ship.
- Held until true: offline toggle (t2 #15), photo that keeps its time (t2 #25), voice to report.

---

## 11. The demo kit (engineering)

One set of components so eight demos read and behave as one system.

| Piece | What | Notes |
| --- | --- | --- |
| `lib/sample-day.ts` | The one sample record | CI check: no number, time or ID in any mock that is not from it |
| `Stage` | Light-grey rounded container, fixed aspect per breakpoint, reserves its box | CLS 0 |
| `Still` | Server-rendered default state, same markup as the live view | "So the swap moves nothing" (Alunaut pattern, t2 s2.2) |
| `Island` | Imports the interactive view about one viewport early (`rootMargin: 100%`) | Never on click; text already in HTML |
| `StepList` | `<ol>` of state buttons with captions | Keyboard, tap, screen reader, crawler |
| `Dial` | Native range input styled as DialKit, track tap, event marks, `aria-valuetext` | SC 2.5.7, 2.1.1; touch slop 6 px, `pan-y` |
| `Segmented` | The site's one sliding tab style | D2, D8 |
| `MethodNote` | The caption line | Every demo |
| `Wall` | The one wall component | Hero, D4, D7, close |
| `Crew` | One engine instance, mounted where the current moment is | Stops within 5 s |
| `useDemoState` | nuqs URL state per demo | Shareable states; canonical unchanged |

**Rules:** one pure view function per demo, rendered by server and client; no tweening on user-driven values; transform, opacity and clip-path only on scroll; CSS `animation-timeline` inside `@supports` and `prefers-reduced-motion: no-preference` (MDN: Baseline 2026, newly available, via plan 2); keep interaction handlers to the next frame's visual update, then yield ("Yielding indiscriminately is better than not yielding at all", web.dev INP); `content-visibility: auto` on sections below the fold to keep presentation delay low.

**Budgets:** home page JS at most 250 KB compressed in total, each demo island at most 30 KB; under 1,000 DOM nodes at rest (each demo about 100); first load under 1 MB; LCP under 1.5 s lab on a 4x-throttled phone; CLS 0; INP under 200 ms including every demo input; Lighthouse 100 in all four categories; React Doctor 100 (BRIEF rule 38).

**Build order:**

1. PR A plumbing (robots, sitemap, canonical, OG, JSON-LD, llms.txt).
2. `sample-day.ts` and the kit, with D5 (static, cheapest, highest clarity) as the first consumer.
3. Hero D1, D4 (grown from the live Try-it), D6 (grown from the live owner section).
4. D2, D7 (wall), rests, close, footer.
5. D3: D3-lite at launch if the drawing is not ready; the full dial after the art is drawn and checked.
6. D8 when roles are confirmed; facts list from day one.

---

## 12. Measurement and testing

**Events per demo:** `demo_view` (50% in view for 2 s), `demo_engaged` (first input), `demo_complete` (reached the end state, for example Sent, Remind, a day opened). Plus the BRIEF's events (chooser opened, booking completed, sample PDF opened, FAQ item opened) (BRIEF s14).

**Expect low engagement and judge the stills.** If Aisch's numbers hold, 10 to 20% engaging with a demo is normal. The pass bar for a demo is not its engagement rate. It is whether its still passes the five-second test and whether visitors who complete it open the chooser more often. A demo that is rarely used and whose still fails comprehension is turned into a plain figure.

**Before launch (no customers needed):**

1. **Still test per demo:** each default-state screenshot shown alone for five seconds to Egyptian contractor owners and PMs on their own phones. Question: "What does this show?" Bar: at least 4 of 5 name the claim in the H2.
2. **Hero five-second test** (BRIEF s13.2): 15 people, bar 12 of 15 say "daily site reports" or an equivalent unprompted.
3. **D3 vs D3-lite test** in Paper before the art commission: five-second and retell. If the drawing does not raise comprehension or a "how professional does it look" rating, ship D3-lite and move the drawing to `/field`.
4. **Hands-on pass:** a mid-range Android at 4x CPU throttle, inside WhatsApp's in-app browser, at 200% text, keyboard only, tap only (SC 2.5.7), screen reader, reduced motion.
5. **Realism review** of the sample day and the drawing by a site engineer (section 4).
6. **Headings-only read-aloud** to an Arabic-first reader, and a Chrome Translate pass on every H2 (BRIEF rule 6).

---

## 13. What ten times the resources buys for this angle

Omar asked us not to wrap up early. These are the moves that turn "eight good demos" into "the best demonstration page in construction software", in order of effect on both goals.

1. **A demo lab, run like Alunaut's.** Each demo prototyped in Paper first, then hill-climbed against Granola, Linear and devouringdetails.com, critiqued against canon and the contract in section 3, improved, and screenshot at 1440 and 390 every round (taste synthesis s4.12). One owner per demo.
2. **A commissioned Egyptian illustrator** for the D3 site drawing and the `/field` station drawings, in the brand's pen and palette, credited "drawn by", process filmed for LinkedIn (BRIEF s10 option C). This is what makes D3 Klarable's own and not a copy of Alunaut's look.
3. **A paid site engineer as accuracy reviewer** for the sample day, the drawing and every caption, credited if he agrees. Accuracy is the delight (t2 rule 9).
4. **The one-day photo series in Cairo** (plan 2 s11 item 1): the photo band, the close frame, the OG image, and real stills for D3's chips on `/field`.
5. **A motion pass with DialKit in development:** Omar tunes the dial, the celebration, the seal and the wall lay by feel on a phone, and the values export to tokens (benchmarks synthesis s7).
6. **The 60-second film** of the real app and the real day, captioned, poster, no autoplay, on `/sample` and YouTube (YouTube mentions correlate with AI visibility, Weak to Moderate; BRIEF s7.6).
7. **The forwardable pack:** each demo exports a still with a short URL and OG image, so founders can drop "how the owner's evening works" into a WhatsApp chat (BRIEF s9 idea 8).
8. **Demos reused as sales tools:** the D4 view in the founders' demo calls, filled with the prospect's own site name on the call (never stored without consent).
9. **The reference template and the original study** (BRIEF s9 ideas 9 and 10): the compounding assets Google ranks and assistants quote. D4's view powers the template page's "fill it, see the PDF".
10. **Measure the first real number honestly** with pilot companies from day one (minutes per report, reports sent by evening), so one demo can later show a real figure with consent (BRIEF s13.5).

---

## 14. Decisions this plan needs

Defaults in brackets. BRIEF section 12 decisions still apply.

| # | Decision | Default |
| --- | --- | --- |
| P4-1 | Demonstration-first structure: eight demos, two heavy, four rests | [Yes] |
| P4-2 | Merge "report builds itself" into "Drag the day" (D28) | [Yes; D3-lite at launch if art is late] |
| P4-3 | D3 pinned on desktop for at most one extra viewport (D11) | [Yes, desktop only; phones tap] |
| P4-4 | Hero dwell to play once after 4 s still | [Yes] |
| P4-5 | D8 "who sees what" panel | [Yes, once roles are confirmed; facts list now] |
| P4-6 | Shareable demo states in the URL | [Yes] |
| P4-7 | Demo-aware CTA tagging into calendar and email subject | [Yes, after the privacy notice covers it] |
| P4-8 | Progress course under the header as a demo index | [Off until tested] |
| P4-9 | Keyword block as H2 or H3 | [H3 under section 5] |
| D4 | Crew outside the owner panel | [One block, only if Remind exists] |
| R17 | Seal on the PDF | [Yes, one press] |
| D8 | 1846 plate in section 2 | [Off] |
| C1 | Features behind demo states: photo time, reminders, find any day, locked reports and versions, roles, no-account reading, monthly roll-up, office visits | [Off the page until confirmed; each demo has its fallback] |

---

## 15. Sources

**Fetched for this plan (4 Dec 2026):**

- W3C, Understanding SC 2.5.7 Dragging Movements (Level AA): https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html. "All functionality that uses a dragging movement for operation can be achieved by a single pointer without dragging"; "achieving keyboard equivalence for a dragging operation does not automatically meet this success criterion". Strong (standard).
- W3C, Understanding SC 2.5.1 Pointer Gestures: https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html. A signature "may be inherently path-based"; confirming identity need not be. Strong (standard).
- Google Search Central, Fix lazy-loaded content: https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading. "Google Search does not interact with your page"; load content "whenever it is visible in the viewport"; do not rely on "scrolling or clicking". Strong (official).
- web.dev, Optimize Interaction to Next Paint: https://web.dev/articles/optimize-inp. Good INP is "200 milliseconds or less"; "Yielding indiscriminately is better than not yielding at all"; large DOMs raise presentation delay. Strong (official).
- Hohman, Conlen, Heer and Chau, Communicating with Interactive Articles, Distill, 11 Sep 2020: https://distill.pub/2020/communicating-with-interactive-articles/. "only a fraction of readers interact with non-static content"; "limited empirical evaluation"; readers do use interactivity "when it is central". Moderate (peer-reviewed review article; thin underlying data).
- Gregor Aisch, In Defense of Interactive Graphics: https://www.vis4.net/blog/in-defense-of-interactive-graphics/. The 85% "didn't ignore the graphic, they just didn't click the button"; "15% of readers aren't nobody"; "If some information is crucial, don't make the user click or hover to see it." Moderate (practitioner, NYT graphics data from 2015).

**Tried and not reachable:** Dominikus Baur's essay on interactive graphics (Medium, 403); the Conlen et al. reading-behaviour paper page at UW IDL (404). Not cited.

**Internal, all under `/root/repos/klarable/`:**

- `docs/landing/BRIEF.md` (rules 1 to 40, rulings R1 to R20, sections 4, 5, 7, 8, 9, 10, 11, 12, 13, 14)
- `docs/landing/synthesis/taste.md`, `art.md`, `benchmarks.md` (s5, s7), and through the BRIEF `conversion.md`, `buyers.md`, `competitors.md`, `seo.md`
- `docs/landing/research/taste/t2-alunaut-ideas.md` (the recipe, the 30 ideas, sources), `t1-omar-messages.md` (via the taste synthesis)
- `docs/landing/research/benchmarks/b1-granola.md`
- `docs/landing/plans/plan-1.md`, `plan-2.md` (sample day, s3; 10x list, s11)
- `brand/FINAL.md`, `brand/canon.md`, `brand/platform.md`

**Key external sources carried from the BRIEF and syntheses (not re-fetched here):** Höffler and Leutner 2007; Tversky, Morrison and Bétrancourt 2002; Rey 2012; NN/g Scrolljacking 101, How Long Do Users Stay, Scrolling and Attention, State the Price; Méndez and Such CHI 2026; Gartner 2025 rep-free; Stanford Web Credibility Guidelines; SCL Delay and Disruption Protocol; *Walter Lilly v Mackay*; Procore How We Build Now MENA 2023; Google Search Central title links, structured data and FAQ deprecation; Bret Victor, Explorable Explanations; Conversion Rate Experts, StatusCake. Full URLs in BRIEF section 16 and t2 section 8.
