# Section 6.0 deep dive: "Header"

Written 4 Dec 2026 for `docs/landing/STRATEGY.md` section 6, item "0. Header" (lines 339 to 344). Reader: Omar first, then the agents who build.

Evidence scale is the BRIEF's: **Strong**, **Moderate**, **Weak**, **Omar** (his recorded words), **Hypothesis** (ours, untested with an Egyptian buyer). Copy here is a draft unless marked Approved. Nothing here invents a customer, number, logo or price. Price lines carry `[B3]` until the founders set the number.

Research limit, said once: the shared web-search budget for this run was used up before my first search. Every web source below was fetched directly this turn from a known primary URL (NN/g, W3C, WAI-ARIA APG, MDN, Google Search Central, StatCounter, five live competitor and benchmark sites). Repo files were read in full where cited. I also built a measurement mock of the phone header and ran it in headless Chrome with real IBM Plex Sans at four widths and three text sizes (files in `docs/landing/sections/6-header/`).

---

## 1. The point first

The header is the one part of the page every visitor sees on every screen. Its job is small and it must be done perfectly: show where to act, and show that the price is not hidden. Restraint is the craft here. NN/g's 2024 menu checklist ends with "Avoid Innovative or Gimmicky Patterns for Navigation"; the signature budget belongs to sections 3 and 4, not to the bar at the top.

STRATEGY's header is mostly right. This deep dive confirms the shape, fixes five things, and adds one idea that makes the header *communicate* instead of just *navigate*.

**Five fixes to STRATEGY 6.0:**

1. **Link to real pages, not anchors.** STRATEGY points "How it works", "Pricing" and "Questions" at `#how-it-works`, `#pricing`, `#questions`. NN/g recommends against in-page links in the navigation area: "Users expect navigation to lead to new pages" (Schade 2017). Anchors also behave differently on `/about` than on `/`, which breaks Omar's "same nav on every page" rule. `/field`, `/pricing` and `/questions` all ship at launch (STRATEGY section 10), so the header links there. It also gives Google and assistants a sitewide link to the price page.
2. **Phone header is wordmark, "Book a demo" and "Menu". Nothing else fits.** Measured: adding a visible "Pricing" link needs 403 px at normal text; Egypt's most common phone width is 360 px (StatCounter, Nov 2026: 360x800 is 18.6% of mobile screens). The price answer moves *into* the menu instead (fix 3).
3. **The menu answers, it does not just list.** Each row in the phone menu carries its one-line answer, including the price itself. One tap on "Menu" shows "Pricing: EGP [x] per active site a month". That is the strongest honest answer to "Is the price hidden?" on a 360 px phone.
4. **White, not cream; wordmark alone, not the lockup.** `brand/taste.md` (2 Dec): "use white background please", "no cream". `brand/FINAL.md`: default logo is the wordmark alone and the symbol is never beside it. `brand/system/handoff-spec.md` lines 64 and 347 still say "Header uses the horizontal lockup"; that line is stale and should be corrected.
5. **Rename the home section id `#about`.** Section 8 uses `id="about"` while the header's "About" goes to `/about`. Same word, two destinations. Use `#your-records` for section 8 (the H3 keeps `#founders`).

**Recommendation in one line:** ship option A (the plain bar) with the answering phone menu from option B at launch; keep the desktop price card and the founder faces in the button as tested add-ons; do not build option C on home.

---

## 2. The exact visitor question

STRATEGY says: "Where do I act? Is the price hidden?" That is right but it hides three different people.

| Visitor | When they look at the header | Exact question | What answers it |
| --- | --- | --- | --- |
| Cold owner, first 5 seconds | Before reading the H1 | "Is this a real company, and what kind of site is this?" | A crafted wordmark, a calm white bar, familiar labels (Pricing, Questions, About), one dark button. No banner, no badge, no chat bubble |
| Owner halfway down | After the hero button has scrolled away | "Where do I act now? How much is it?" | The button, always in the same place; "Pricing" in plain sight on desktop, one tap away on the phone with the number shown in the menu |
| The site engineer or PM sent the link | Anywhere | "Is there something I can use or send without a sales call?" | The phone menu: sample evening report, free daily site report format |

The single question this section must make obvious, in the visitor's words: **"Where do I book, and what does it cost?"** Everything in the header serves that, and nothing else earns a place.

---

## 3. Evidence

| # | Finding | Source | Strength | What it means here |
| --- | --- | --- | --- | --- |
| E1 | Sticky headers "increase the discoverability of the elements in the header and the chance that users will take advantage of them." Use "the smallest amount of space that still provides appropriately readable text and tappable target sizes"; targets "a minimum of 1cm × 1 cm"; text "approximately 16pt"; "the sticky header must be an opaque color, different from the background"; "In general, it's best to not use animation at all and simply keep the header in place as the user scrolls." | NN/g, Laubheimer, "Sticky Headers: 5 Ways to Make Them Better", 4 Apr 2021, https://www.nngroup.com/articles/sticky-headers/ | Moderate (expert guidance from usability studies, no numbers given) | Fixed, small, opaque, no shrink, no hide-on-scroll. Confirms STRATEGY |
| E2 | Partially persistent headers: slide in "roughly 300–400ms", triggered "by the user scrolling up by a few pixels", but "can be distracting" | Same | Moderate | Not chosen. The page has one action; it should never disappear (conversion synthesis row 16 agrees) |
| E3 | In-page links in a navigation area: "we recommend against this placement." "Putting links in an area commonly used for navigation makes this problem worse." "Users expect navigation to lead to new pages." Sticky elements must not cover the target heading. Label in-page links "On this page". | NN/g, Schade, "Anchors OK? Re-Assessing In-Page Links", 7 May 2017, https://www.nngroup.com/articles/in-page-links/ | Moderate | The main change: header links go to `/field`, `/pricing`, `/questions`, `/about` |
| E4 | Hidden vs visible navigation, 179 people, 6 sites, desktop and phone: navigation used on desktop 27% hidden vs 48% visible vs 50% combo; on phones 57% hidden vs 86% combo. Hidden navigation cut content discoverability by more than 20%. Recommendation: on phones, show up to four top-level links; if more, hide some. | NN/g, Pernice and Budiu, "Hamburger Menus and Hidden Navigation Hurt UX Metrics", 26 Jun 2016, https://www.nngroup.com/articles/hamburger-menus/ | Strong for the direction (controlled remote study, regression analysis); older sites | Desktop shows all links. On the phone we cannot fit even one link at 360 px (E12), so the menu must be labelled "Menu", be easy to spot, and every page answer must also be reachable in the page body |
| E5 | 2024 checklist: show navigation on larger screens; "Indicate the User's Current Location in the Menu" ("probably the single most common mistake"); "Menus are not the place to get cute with made-up words"; click-activated, not hover-activated, submenus ("Hover is not universally available"); "Avoid Innovative or Gimmicky Patterns for Navigation" | NN/g, Laubheimer, "Menu-Design Checklist: 17 UX Guidelines", 7 Jun 2024, https://www.nngroup.com/articles/menu-design/ | Moderate | `aria-current` plus a visible marker; plain labels; any dropdown opens on click; no novel nav |
| E6 | Centered logos: users "6 times as likely to fail" to reach the homepage in one click than with left logos (50 users, 14 sites, p < 0.05) | NN/g, Whitenton, "Centered Logos Hurt Website Navigation", 10 Jul 2016, https://www.nngroup.com/articles/centered-logos/ | Moderate (one study, retail) | Wordmark on the left, linked to `/` |
| E7 | Mega menus: wait 0.5 s of stillness before showing hover content; "tiny options inside mega menus cause selection errors on touchscreens" | NN/g, Nielsen and Li, "Mega Menus Work Well for Site Navigation", 26 Mar 2017, https://www.nngroup.com/articles/mega-menus-work-well/ | Moderate | If the desktop price card ships (option B), it opens on click, never hover |
| E8 | WCAG 2.2 SC 2.4.11 (AA): a focused component must not be "entirely hidden due to author-created content". Sufficient technique C43: "Using CSS scroll-padding to un-obscure content". 2.4.12 (AAA): none of it obscured | W3C, https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html and https://www.w3.org/WAI/WCAG22/Techniques/css/C43 | Strong (standard) | `scroll-padding-top` equal to the header height plus breathing room |
| E9 | Disclosure navigation pattern: a `button` with `aria-expanded` and `aria-controls`; Escape closes and returns focus; one `aria-current="page"`; it "does not use the WAI-ARIA menu role" because "Typical site navigation does not need all the keyboard interactions specified by the menu and menubar pattern" | WAI-ARIA APG, https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/ | Strong (W3C pattern) | The phone menu is a disclosure, not `role="menu"` |
| E10 | Popover API is "Baseline 2025", "Since January 2025, this feature works across the latest devices and browser versions"; declarative `popovertarget` works without script | MDN, https://developer.mozilla.org/en-US/docs/Web/API/Popover_API | Strong for support status | The phone menu can open with no JavaScript; a fallback covers old browsers |
| E11 | Egypt mobile browsers, Nov 2026: Chrome 82.4%, Safari 12.7%, Samsung Internet 3.1% | StatCounter, https://gs.statcounter.com/browser-market-share/mobile/egypt | Moderate (tracker sample) | Popover support is near universal among current browsers; keep a fallback for stale Samsung and UC builds |
| E12 | Egypt mobile screen widths, Nov 2026: 360x800 18.6%, 414x896 9.2%, 384x832 7.0%, 393x873 4.2%, 360x780 3.6% | StatCounter, https://gs.statcounter.com/screen-resolution-stats/mobile/egypt | Moderate | Design and test the phone header at 360 px first |
| E13 | Our measurement (section 9.3): phone header with wordmark, "Book a demo", "Menu" needs 334 px; adding "Pricing" needs 403 px; icon-only menu plus "Pricing" needs 367 px. At 130% text the three-item header needs 373 px | `sections/6-header/measure-header.mjs`, headless Chrome, IBM Plex Sans loaded | Moderate (lab, our own; real wordmark replaced by a 93 px box of the same size) | Only the three-item header fits at 360 px. The "Menu" word must drop to an icon (with an accessible name) when text is enlarged or the screen is 320 px |
| E14 | Sitelinks: "Our systems analyze the link structure of your site to find shortcuts"; "Ensure that your internal links' anchor text is concise and relevant to the page they're pointing to" | Google Search Central, https://developers.google.com/search/docs/appearance/sitelinks | Strong (primary) | Plain, consistent header links to real pages are the cheapest sitelinks signal there is |
| E15 | Google finds links only in `<a>` elements with an `href` | Google Search Central, crawlable links (fetched in `research/seo/s1-technical.md`, Fix 14) | Strong | Every header item is a real `<a href>`; the demo button is an `<a href="/demo">` upgraded to open the chooser |
| E16 | Pricing is a top-level header link on every benchmark checked today: Granola (Features, Enterprise, Pricing, Blog, Careers, "Talk to sales"), Fieldwire (Solutions, Product, Resources, Pricing, "Request Demo"), PlanRadar (Product, Customers, Industries, Pricing, AI, "Book a demo"), Attio (Platform, Resources, Developers, Customers, Pricing) | Fetched 4 Dec 2026: granola.ai, fieldwire.com, planradar.com, attio.com | Moderate (convention, which is what visitors expect) | "Pricing" is where people look for it. Hiding it would itself read as a signal |
| E17 | Hiding price reads as "evasive and untrustworthy"; transparent pricing is buyers' first wish | NN/g State the Price; TrustRadius 2026 (cited in STRATEGY section 7; not re-fetched here) | Moderate | The price is in the header path on every screen size |
| E18 | Construction pages put a phone number in the header (PlanGrid, Raken, Buildertrend) | `research/benchmarks/g23-construction-pretraction-pages.md` (archived pages) | High that they did it; no evidence it lifts bookings | No staffed number yet (B4). WhatsApp goes in the phone menu once staffed; no number in the bar |
| E19 | One case where removing a prominent header "Get Quote" lifted conversion 39% because people skipped the education | `research/conversion/c1-hero-value-prop.md` via conversion synthesis row 2 | Weak (one case) | Keep the header button smaller and lighter than the hero button |
| E20 | Omar: "It can't have different padding in different pages. It must be in the same location in all the pages." "We don't know where the nav bar starts and where it stops." "navbar pill is too far down." "Nothing paints over the navbar." | `research/taste/t1-omar-messages.md` M37, M28, M27, M48 | Omar | One shared layout component, a visible edge, high on the screen, top of the stacking order |

What the evidence does not tell us: whether Egyptian owners use header navigation more or less than the NN/g samples, and whether "Pricing" in the menu rows is noticed. Both are covered by the tests in section 10.

---

## 4. Audit: STRATEGY 6.0 and the live site

### 4.1 STRATEGY 6.0, line by line

| Item in STRATEGY | Verdict | Why |
| --- | --- | --- |
| Job: "keep the actions and the buyer's three questions one tap away" | Holds | Sharpened to "Where do I book, and what does it cost?" (section 2) |
| Wordmark to `/` | Holds | E6. Wordmark alone, not the lockup (FINAL.md). Accessible name "Klarable home" |
| How it works (`#how-it-works`) · Pricing (`#pricing`) · Questions (`#questions`) | **Change** | E3: link to `/field`, `/pricing`, `/questions`. Anchors from `/about` jump back to home mid-scroll, so the same label does different things on different pages |
| About (`/about`) | Holds, with a fix | Rename the home section id `#about` (fix 5). One judge argued "About" in a new company's nav "sends people to the thinnest page". Keep it: for a company with no customers yet, "who are these people" is one of the biggest doubts (STRATEGY D-rows, section 8), and `/about` ships at launch with founders, legal facts and how to check us |
| Button "Book a 30-minute demo"; phone "Book a demo" | Holds | BRIEF rule 20. Also between 768 and 1023 px, where the full label does not fit beside four links |
| Phone menu: same links, "WhatsApp a founder", "Free daily site report format" | Holds, extended | Add "Sample evening report (PDF)", the email address in full, and one answer line per row (section 7) |
| Fixed, compact, opaque, 1 px bottom edge, no hide-on-scroll | Holds | E1, E2, E20. Implement as `position: sticky; top: 0` so it keeps its place in the flow (no layout shift) |
| `scroll-padding-top: 5rem` | Holds, made exact | 5rem (80 px) suits the 64 px desktop bar. Use a variable: header height plus 16 px (72 px phone, 80 px desktop) |
| Evidence list | Holds | Add E3, E4, E5, E9 and E13 |
| Missing | Add | Current-page marker (E5); heights (56 phone, 64 desktop); white ground; z-order; analytics events; no-JS behaviour; text-zoom rule; print rule |

### 4.2 The live site (`apps/website/src/components/site/header.tsx`, fetched klarable.com 4 Dec)

| Seen | Problem | Fix |
| --- | --- | --- |
| Links: How it works (`/#owners`), Try it (`/#try`), Questions (`/#faq`), About | "How it works" lands on the owner dashboard, not a how-it-works section (t4 audit). All anchors | Real pages, per fix 1 |
| No "Pricing" | The buyer's first question has no door | "Pricing" second in the list |
| Phone shows only "Questions" plus the button, no menu (t4 audit) | Most links unreachable from the header on a phone; "Questions" was chosen by space, not by need | Wordmark, "Book a demo", "Menu" |
| Height 64 px phone, 72 px desktop | 8 px more than STRATEGY's phone budget assumes | 56 px phone, 64 px desktop. The 44 px targets still fit with 6 px to spare |
| `bg-ground` with `border-line` | Good: opaque with a visible edge | Keep; ground is white per taste.md |
| `scroll-mt-20` only on four sections; no `scroll-padding-top` | WCAG 2.4.11 risk (c8 audit) | `html { scroll-padding-top: var(--header-offset) }` once, globally |
| Header is a shared layout component in `app/layout.tsx` | Good (Omar M23) | Keep |
| Skip link before the header, shows on focus | Good | Keep; make sure it sits above the header in z-order when focused (it uses `--z-header`; give it `--z-header + 1`) |

---

## 5. Three ways to show it

All three share the same base: white bar, 1 px line, wordmark left, ink button right, real page links, same component on every page. They differ in how much the header itself *answers*.

### 5.1 Option A: the plain bar (simple, static)

**What it is.**

- Desktop (1024 px and up): `Klarable` · How it works · Pricing · Questions · About · **[Book a 30-minute demo]**. Links in grey-ink at 16 px, the current page in ink with a 4 px ink dot before it. Button ink with white label, 40 px tall visible, 44 px hit area.
- Tablet (768 to 1023): same links, button reads "Book a demo".
- Phone: `Klarable` · **[Book a demo]** · ☰ Menu. "Menu" opens a plain list under the bar: How it works, Pricing, Questions, About, then the resources and contact.
- No motion at all, except the menu appearing (160 ms fade, none under reduced motion).

**What it communicates.** "A normal, serious software company. The price and the button are where you expect them." It earns trust by being exactly as expected (E16, E5 item 17), and leaves the stage to the hero.

**Cost.** About 1 day to build, half a day to test (keyboard, VoiceOver, TalkBack, 320 to 414 px, 200% zoom). No JavaScript on first load if the menu uses `popover` (E10).

**Risk.**

| Risk | Level | Mitigation |
| --- | --- | --- |
| On a phone, "Pricing" is hidden behind "Menu" (E4: hidden nav is used less) | Medium | The price also sits in the page body (section 7), and "See what it costs" style links can appear in FAQ answers. Option B's answer lines make the menu worth opening |
| Looks generic | Low | Craft is in the details: the real wordmark at the right optical size, exact spacing, a quiet press state, a crisp 1 px line. Generic would be a floating blurred pill with five CTAs |
| Visitors on home leave to `/pricing` instead of scrolling | Low | `/pricing` carries the same button and terms. Measure `nav_click{item}` then `cta_open` |

### 5.2 Option B: the answering header (signature, interactive)

The Alunaut test is "turn the company's core claim into a working model the visitor can handle" (`research/taste/t2-alunaut-ideas.md`). For the header, the claim is "nothing is hidden". So the header shows the answers, not just the doors.

**What it is. Three parts, each can ship alone.**

1. **The answering menu (phone).** Tapping "Menu" lowers a white sheet from under the bar (the brand's "set" motion, 240 ms, settles level, no bounce). Each row is the link plus the answer in one grey line:
   - How it works · "Your engineer fills in the day on site. You get one PDF per site by evening."
   - Pricing · "EGP [x] per active site a month. Everyone on the site included." [B3]
   - Questions · "Arabic, signal, installing, and where your data is kept."
   - About · "Omar Sadek and Mohammed Shoukry, in Cairo." with the two real founder photos at 32 px.
   - A thin rule, then: Sample evening report (PDF) · Free daily site report format.
   - Bottom line: "WhatsApp a founder" [B4] · contact@klarable.com in full.
   - The row for the page you are on says "You are here" in place of its answer line on secondary pages (E5).
   Every answer line is read from the same source files as the page (`entity.ts`, `product-truth.ts`, the pricing record), so the menu can never say something the page does not. CI fails if a menu line is not in the source of truth.
2. **The price card (desktop).** "Pricing" stays a link to `/pricing`. Beside it, a small chevron button (its own target, "Show price") opens a card on click, never on hover (E5, E7): the price line, "One site first. 30 days, then decide." and two actions: "Pricing details" (to `/pricing`) and "Book a 30-minute demo". Escape and click-outside close it. This is the header literally answering "Is the price hidden?" without leaving the page.
3. **Faces on the button (all sizes, optional).** The header button carries the two founders' real photos at 20 px, overlapped, left of the label: "[faces] Book a 30-minute demo". It says "you will talk to these two people" on every screen, which is the close section's promise brought forward. Phone: faces only appear at 375 px and up (measured budget: about 26 px extra).

**What it communicates.** "These people put the price, the faces and the answers in the first place you look." On a phone, one tap shows the whole page in four lines, which is also the fastest summary a skimming owner can get.

**Cost.** Part 1: 1.5 days plus the CI check (half a day). Part 2: 1 day (popover, focus return, positioning, tests). Part 3: half a day once the founder photos exist (they are a launch blocker for section 8 anyway). Total about 3.5 to 4 days on top of A.

**Risk.**

| Risk | Level | Mitigation |
| --- | --- | --- |
| A wrong or stale answer in the menu (price changes, Arabic answer changes) | High if hand-written | Generated from the truth files; CI diff; no line ships with a `[CONFIRM]` mark |
| Gimmick (E5 item 17) | Medium for part 2, low for 1 and 3 | Part 1 is a standard menu with descriptions. Part 2 is a standard click dropdown. No novel gestures, no motion while scrolling |
| The menu becomes a second page and gets long | Medium | Hard cap: four answered rows, two resource links, one contact line. Under 420 px tall at 360 x 800, so it never needs its own scroll |
| Price card duplicates section 7 | Low | It holds one line and links to the full terms. Section 7 stays the price's one home in the body |
| Faces at 20 px look like a gimmick or are unreadable | Medium | Test in the five-second test with and without (section 10). Real photos only; no illustration |
| Brand rules: crew in the header | None | No crew here at all (`brand/system/handoff-spec.md`: crew "never in the header"). No Sky block either; Sky means today's report |

### 5.3 Option C: the section-aware header (middle; scroll-linked)

**What it is.** After the hero, the middle of the desktop bar shows the name of the section in view ("How it starts, and what it costs") as plain text, with a thin 2 px ink progress line along the bottom edge. Clicking the name opens an "On this page" list of the ten sections (NN/g's label for in-page links, E3), which marks the current one. On the phone, the same list sits at the top of the menu, above the page links.

**What it communicates.** "You are here, and here is how much is left." It answers "where is the price" by showing the page's structure.

**Cost.** 2 to 3 days. Scroll-driven animations for the line; an `IntersectionObserver` for the section name; the list as a disclosure.

**Risk.** High for home, so I reject it:

- Constant change in the bar while reading, which NN/g says to avoid ("best to not use animation at all", E1) and which breaks STRATEGY's motion budget (one moving thing per screen).
- Section 1's deep dive already rejected the block version ("the course") because blocks mean days and Sky means today. A plain-line version avoids the brand clash but keeps the distraction.
- No room on a 360 px phone bar (E13). On the phone it only lives inside the menu, so it adds rows to a list that should be short.
- On a 13-screen page, an index helps little; the H2s already read as a summary (STRATEGY 9.4).

Where it fits: the "On this page" list (without the moving line) on long secondary pages, `/questions` and the guides, as section 1's deep dive also concluded.

### 5.4 Also considered and dropped

| Idea | Why not |
| --- | --- |
| Floating pill nav (Granola, Raycast) | Content scrolls past on both sides of the pill, so the bar has no clear edge on white, which Omar flagged twice (M27, M28). NN/g wants an opaque bar different from the content. A full-width bar with a 1 px line does the job with less fuss |
| Hide on scroll down, show on scroll up | E2. The page has one action; it should never disappear |
| Bottom action bar on phones | Sticky bottom bars test mixed in e-commerce (conversion c2: Weak and conflicting). Two persistent things on a phone is one too many; the header already holds the button |
| WhatsApp bubble | Ruled out (BRIEF R10, STRATEGY 7.6) |
| Phone number in the bar | No staffed line (B4). Revisit only when one exists, and then only in the menu on phones |
| Announcement bar | Nothing to announce; it would also push the hero down by about 36 px on the phone, where the budget is already tight |
| "Klarable Field" lockup in the bar | Measured: about 150 px wide at the same optical size, 57 px more than the wordmark, so the phone bar would need 391 px. The hero line names Klarable Field in its first five words |
| A visible "Pricing" link on phones | Needs 403 px (E13). It would fit only on about the 414 px class of phones; one header that changes contents by device class is harder to learn and test |

### 5.5 Compared

| | A plain bar | B answering header | C section-aware |
| --- | --- | --- | --- |
| Answers "where do I book" | Yes | Yes | Yes |
| Answers "what does it cost" on desktop | One click to `/pricing` | Visible in a click, without leaving | One click to `/pricing` or the section |
| Answers it on a 360 px phone | Two taps | One tap, the number is shown | Two taps |
| Communicates what Klarable is | No | Yes, four lines in the menu | Partly, through section names |
| Motion while reading | None | None | Constant |
| Build | 1.5 days | +3.5 to 4 days | +2 to 3 days |
| Risk | Low | Medium (truth drift, solved by generation) | High |

---

## 6. Recommendation

1. **Ship A as the base at launch.** It is the correct header and almost everything about it is settled by evidence.
2. **Ship B part 1, the answering menu, at launch.** It is the one change that lifts the header from navigation to communication, it costs about two days, and on a 360 px phone it turns "Is the price hidden?" into one tap. It depends on B3 (the price) and B4 (WhatsApp) only for two lines; until then those rows show the true fallback (no WhatsApp row; the price line ships only when the number exists, because STRATEGY says no number, no launch).
3. **Build B part 2 (desktop price card) and part 3 (faces on the button) as variants and test them** in the five-second and first-click tests (section 10). Keep whichever wins. Default off.
4. **Do not build C on home.** Use a plain "On this page" list on `/questions` and the guides.
5. **Change STRATEGY 6.0** to the rewritten text in section 11.

Taste question for Omar (add to STRATEGY 13.1 as T11): *"Header: plain bar (A), or the bar with the answering menu (A + B1)? Two phone mocks, menu open."* Default: A + B1.

---

## 7. Copy drafts

The header has no headline. Its copy is labels and microcopy, so every word is listed here.

### 7.1 Bar

| Element | Desktop (1024+) | Tablet (768 to 1023) | Phone |
| --- | --- | --- | --- |
| Wordmark | "Klarable" (SVG), accessible name **"Klarable home"** | Same | Same |
| Link 1 | **How it works** → `/field` | Same | In menu |
| Link 2 | **Pricing** → `/pricing` | Same | In menu |
| Link 3 | **Questions** → `/questions` | Same | In menu |
| Link 4 | **About** → `/about` | Same | In menu |
| Button | **Book a 30-minute demo** → opens chooser; `/demo` without JS | **Book a demo** | **Book a demo** |
| Menu button | none | none | **Menu** (icon plus word); icon only below 21.5 rem of header width, accessible name "Menu" |

Label rules: the link text matches the H1 of the page it opens (NN/g, E3, E14). So `/pricing` opens with "Klarable Field pricing", `/questions` with "Questions owners ask us", `/about` with "About Klarable". "How it works" opens `/field`, whose first H2 is "How it works". If Omar prefers the category in the bar, the alternative label for link 1 is **"Daily site reports"** (it names what Klarable does in the header itself); test it in the first-click test rather than guess.

Never in the header: "Contact us", "Get started", "Login" (no customers yet; add "Log in" only when Field has accounts), "Customers", "Products", "Solutions", any badge or "New".

### 7.2 Phone menu (option B part 1)

Heading for screen readers only: "Menu".

| Row | Link (ink, 17 px, 500) | Answer line (grey, 15 px) | Source of truth |
| --- | --- | --- | --- |
| 1 | How it works | Your engineer fills in the day on site. You get one PDF per site by evening. | Canonical sentence, STRATEGY 2.1 short form |
| 2 | Pricing | EGP [x] per active site a month. Everyone on the site included. | Pricing record [B3] |
| 3 | Questions | Arabic, signal, installing, and where your data is kept. | FAQ ids 2, 3, 1, 8 (topics only, no answers) |
| 4 | About | Omar Sadek and Mohammed Shoukry, in Cairo. (+ two 32 px photos) | `entity.ts` founders |
| rule | | | |
| 5 | Sample evening report (PDF) | none | `/sample.pdf` |
| 6 | Free daily site report format | No email needed. | Template page |
| contact | WhatsApp a founder [B4] · contact@klarable.com | | `entity.ts` contact |

On a secondary page, that page's row shows "You are here" instead of its answer line, and its link carries `aria-current="page"`.

Fallbacks until confirmed: row 2 does not ship without the number (it is a launch blocker anyway). The WhatsApp link is absent, not greyed out, until B4. Row 3 lists only topics whose FAQ answers exist.

### 7.3 Desktop price card (option B part 2, variant)

- Trigger: chevron button beside "Pricing", accessible name **"Show price"**.
- Card line 1 (ink, 17 px): **EGP [x] per active site a month.** [B3]
- Line 2 (grey): Everyone on the site included. One site first, 30 days, then decide.
- Actions: **Pricing details** (link to `/pricing`) · **Book a 30-minute demo** (button, `data-cta="header-price"`).

### 7.4 Button with faces (option B part 3, variant)

- Visible: two round photos, then **Book a 30-minute demo**.
- Images: `alt=""` (decorative inside the button); the button's name stays "Book a 30-minute demo". A `title` is not used.

### 7.5 Microcopy and states

- Menu open: the icon turns to a cross, the word changes to **Close**.
- Copy email (if a copy action is added in the menu): toast "Email copied", 2 s, `role="status"`.
- `/demo` page (no-JS destination): title "Talk to Omar or Mohammed." (STRATEGY 7.4, unchanged).

---

## 8. SEO and AI role

The header carries no ranking text of its own and should not try. Its job for search and assistants is structural.

1. **Sitewide links to the money pages.** Every page links to `/field`, `/pricing`, `/questions` and `/about` with the same short anchor text. Google builds sitelinks from "the link structure of your site" and asks for anchor text that is "concise and relevant" (E14). This is the strongest internal-link signal a five-page site can send, and anchors (`#pricing`) would send none, because fragments are not separate pages (E15, s1 Fix 14).
2. **A price page assistants can fetch.** When someone asks an assistant "how much does Klarable cost", the agent looks for a pricing URL. A plain HTML `/pricing`, linked from every header, is the easiest thing to find and quote. STRATEGY already notes pricing is the fact AI answers get wrong most often (Profound, Moderate).
3. **Real `<a href>` for every item**, server-rendered in the first 14.6 KB of HTML (STRATEGY 9 speed rule). The phone menu's links are in the HTML too (inside the popover element), not injected on tap. The button is `<a href="/demo">` enhanced to open the dialog, so crawlers and no-JS visitors reach `/demo`.
4. **Consistent naming.** The wordmark's accessible name "Klarable home" and the `WebSite` and `Organization` names in JSON-LD all say "Klarable". No "Klarable Field" in the bar, so the company entity and the product entity stay distinct (STRATEGY 2.5).
5. **No heading in the header.** No `<h1>` or `<h2>` inside `<header>`; the page's H1 is the hero line. Keeps the outline in STRATEGY 9.4 clean.
6. **No navigation schema.** `SiteNavigationElement` is not among Google's documented structured data features; skip it. The `<nav>` landmark is enough.
7. **Prefetch with care.** Next's `<Link>` prefetches header routes on viewport entry. Keep prefetch on the four header links (they are the likely next step); turn it off on footer links (s1 Fix 15) to save phone data.

---

## 9. Accessibility, mobile and build notes

### 9.1 Structure and keyboard

- `<header>` (banner landmark) containing `<a>` wordmark, `<nav aria-label="Main">` with a `<ul>`, and the button. The phone menu is `<nav aria-label="Menu">`; the desktop `<nav>` is `display: none` on phones so only one navigation landmark is exposed at a time.
- Tab order: skip link, wordmark, links, button (phone: wordmark, button, Menu). The skip link stays first and sits above the bar when focused.
- Phone menu: `<button aria-expanded aria-controls="site-menu" popovertarget="site-menu">` and `<div id="site-menu" popover>` (E9, E10). Escape and tap-outside close it (popover "auto" light dismiss); focus returns to the Menu button; tapping a link closes it. Check with VoiceOver and TalkBack that the expanded state is announced; if not, set `aria-expanded` with a 10-line script on the `toggle` event.
- Fallback for browsers without popover: `@supports not selector(:popover-open)` turns the Menu button into a link to `#footer-nav` (the footer repeats every header link).
- Current page: `aria-current="page"` plus the visible ink dot. Never colour alone; never an underline (Omar M40).
- Focus ring: 2 px deep blue (#2D6AA3) at 3 px offset on every header control (`research/benchmarks/b5-craft-sites.md` spec). Deep blue is for links and focus only (FINAL.md).

### 9.2 WCAG 2.2 checks

| Criterion | Rule | How we meet it |
| --- | --- | --- |
| 2.4.11 Focus Not Obscured (AA) | A focused item is never fully under the header | `html { scroll-padding-top: var(--header-offset) }` (72 px phone, 80 px desktop), technique C43 (E8). Aim for 2.4.12 (fully visible) too |
| 2.4.1 Bypass Blocks (A) | Skip the header | "Skip to content" to `#main` (exists) |
| 2.5.8 Target Size (AA) | 24 px minimum | All header targets 44 px tall; the wordmark link 44 px tall (exists) |
| 3.2.3 Consistent Navigation (AA) | Same order on every page | One shared component; CI snapshot of the header on `/`, `/field`, `/pricing`, `/questions`, `/about`, `/demo` |
| 3.2.6 Consistent Help (A) | Contact in the same place | Button and menu contact line identical on every page |
| 1.4.10 Reflow (AA) | No sideways scroll at 320 CSS px | Measured: the three-item bar needs 334 px with the word "Menu"; at 320 px the word drops to an icon (about 290 px) |
| 1.4.4 Resize Text (AA) | 200% text without loss | The "Menu" word hides via a container query in `rem` (header width under 21.5 rem), so it scales with Android font settings. At 200% the label stays "Book a demo" (one label rule); the wordmark drops to its 16 px minimum ascender (Logo.tsx) to make room |
| 1.4.3 Contrast (AA) | 4.5:1 for 16 px text | Grey links use `text-2`, never `text-3` (#7C8799 fails, c8 audit) |
| 2.3.3 / reduced motion | No motion needed | Menu appears with no slide under `prefers-reduced-motion: reduce` |

### 9.3 Phone measurements (headless Chrome, IBM Plex Sans loaded, 16 px links, 15 px button label, 16 px gutters)

| Variant | Width needed at 100% text | At 115% | At 130% | Fits 360 px at 100%? |
| --- | --- | --- | --- | --- |
| Wordmark · Book a demo · Menu (word) | 334 px | 353 px | 373 px | Yes (26 px spare) |
| Wordmark · Pricing · Book a demo · Menu (word) | 403 px | 430 px | 457 px | No |
| Wordmark · Pricing · Book a demo · Menu (icon) | 367 px | 388 px | 409 px | No |

The wordmark was a 93 px placeholder box (the real wordmark at an 18 px ascender is 93 px wide by `Logo.tsx`'s formula). Files: `docs/landing/sections/6-header/mock-header.html`, `measure-header.mjs`, `header-360.png`. Re-run with the real component before launch.

### 9.4 Sizes and layering

- Height 56 px phone, 64 px desktop. Wordmark ascender 18 px phone, 20 px desktop (above the 16 px minimum).
- `position: sticky; top: 0`, white `#FFFFFF`, 1 px bottom line in the `line` token. `theme-color` stays `#FFFFFF` so the browser bar and the header read as one surface (already in `layout.tsx`).
- Z-order: page content < header < popovers and the chooser dialog (top layer) < skip link on focus. Nothing in the page may paint over the bar (Omar M48); CI check: no element with a higher z-index than `--z-header` outside dialogs.
- `env(safe-area-inset-left/right)` padding on the bar for landscape phones with notches.
- Print: `@media print { header { position: static } }` and hide the menu button.
- Arabic later: build with logical properties (`padding-inline`, `inset-inline-end`) so the bar mirrors for `/ar` without a rewrite.

### 9.5 Analytics

Add to STRATEGY 11.3: `nav_click{item, page}`, `menu_open{page}`, `price_card_open` (if part 2 ships), and keep `cta_open{source: header}`. The question to answer by week 4: what share of bookings start from the header button, and do people who open the menu reach `/pricing`?

---

## 10. Tests that gate this section

| Test | Pass |
| --- | --- |
| Playwright at 320, 360, 375, 414 px and 100%, 130%, 200% text | No overlap, no sideways scroll; button and Menu always visible |
| Keyboard pass on six pages | Focus never hidden under the bar (2.4.11); Escape closes the menu and returns focus |
| VoiceOver (iPhone) and TalkBack (Android) | "Menu, button, collapsed/expanded"; current page announced |
| Five-second test, 10 Egyptian owners or PMs (STRATEGY 11.2) | At least 8 of 10 can say where to book; at least 7 of 10 say the price is shown or one tap away. Run A vs A+B1 vs A+B1+faces |
| First-click test: "Where would you find out what this costs?" on a 360 px mock | At least 8 of 10 tap Menu or Pricing first |
| Truth check in CI | Every menu answer line matches `entity.ts`, `product-truth.ts` or the pricing record; build fails on a mismatch or a `[CONFIRM]` mark |
| Header identical on all pages | Pixel snapshot diff of the bar on six routes is zero |

---

## 11. Section 6.0 rewritten (proposed text for STRATEGY.md lines 339 to 344)

> ### 0. Header
>
> - **Job:** show where to book and what it costs, on every screen and every page.
> - **Visitor question:** "Where do I book, and what does it cost?"
> - **Content:** wordmark alone (to `/`, "Klarable home") · How it works (`/field`) · Pricing (`/pricing`) · Questions (`/questions`) · About (`/about`) · button "Book a 30-minute demo" (`/demo`, opens the chooser; "Book a demo" under 1024 px). Phone: wordmark, "Book a demo", "Menu". The menu lists the four links, each with its one-line answer (price included), then "Sample evening report (PDF)", "Free daily site report format", "WhatsApp a founder" [B4] and the email. Answer lines are generated from the truth files.
> - **Form:** white, opaque, 1 px bottom line, sticky, 56 px phone and 64 px desktop, no motion, no hide-on-scroll, same component on every page, current page marked with `aria-current` and an ink dot. `scroll-padding-top: var(--header-offset)` (72 / 80 px). Home section 8 id becomes `#your-records`.
> - **Variants to test, default off:** price card on desktop; founder faces in the button.
> - **Evidence:** NN/g sticky headers (Moderate); NN/g in-page links: no anchors in navigation (Moderate); NN/g hidden navigation study (Strong for direction); NN/g menu checklist 2024 (Moderate); WCAG 2.4.11 and C43 (Strong); WAI-ARIA disclosure navigation (Strong); our 360 px measurement (Moderate).

---

## 12. Open questions

| # | Question | Owner | Default |
| --- | --- | --- | --- |
| H1 | A or A + answering menu (T11)? | Omar | A + answering menu |
| H2 | Link 1 label: "How it works" or "Daily site reports"? | Omar, then the first-click test | "How it works" |
| H3 | Is `/field` ready to be the "How it works" destination at launch? | Omar | Yes (STRATEGY section 10 says launch). If not, link 1 waits; do not point it at an anchor |
| H4 | Founder photos at 20 and 32 px: do the portraits read at that size? | Photographer brief | Shoot head-and-shoulders crops with plain backgrounds |
| H5 | Fix `brand/system/handoff-spec.md` lines 64 and 347 (lockup in header) to match FINAL.md | Brand owner | Change to "wordmark alone" |

---

## 13. Sources

Fetched this turn (4 Dec 2026):

- NN/g, Laubheimer, "Sticky Headers: 5 Ways to Make Them Better" (2021): https://www.nngroup.com/articles/sticky-headers/
- NN/g, Schade, "Anchors OK? Re-Assessing In-Page Links" (2017): https://www.nngroup.com/articles/in-page-links/
- NN/g, Pernice and Budiu, "Hamburger Menus and Hidden Navigation Hurt UX Metrics" (2016): https://www.nngroup.com/articles/hamburger-menus/
- NN/g, Pernice and Budiu, "Finding Navigation on Mobile, Even with a Hamburger" (2016): https://www.nngroup.com/articles/find-navigation-mobile-even-hamburger/
- NN/g, Laubheimer, "Menu-Design Checklist: 17 UX Guidelines" (2024): https://www.nngroup.com/articles/menu-design/
- NN/g, Whitenton, "Centered Logos Hurt Website Navigation" (2016): https://www.nngroup.com/articles/centered-logos/
- NN/g, Nielsen and Li, "Mega Menus Work Well for Site Navigation" (2017): https://www.nngroup.com/articles/mega-menus-work-well/
- W3C, Understanding SC 2.4.11 Focus Not Obscured (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
- W3C, Technique C43, Using CSS scroll-padding to un-obscure content: https://www.w3.org/WAI/WCAG22/Techniques/css/C43
- WAI-ARIA APG, Disclosure Navigation Menu example: https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/
- MDN, Popover API: https://developer.mozilla.org/en-US/docs/Web/API/Popover_API
- Google Search Central, Sitelinks: https://developers.google.com/search/docs/appearance/sitelinks
- StatCounter, mobile browser share, Egypt, Nov 2026: https://gs.statcounter.com/browser-market-share/mobile/egypt
- StatCounter, mobile screen resolution, Egypt, Nov 2026: https://gs.statcounter.com/screen-resolution-stats/mobile/egypt
- Live headers: https://www.granola.ai/ , https://www.fieldwire.com/ , https://www.planradar.com/ , https://www.attio.com/ , https://klarable.com/

Not reachable this turn: raken.com (DNS failure); Bing Webmaster Guidelines page returned only its title, so no Bing claim is made here.

Carried from repo research, not re-fetched: NN/g State the Price and TrustRadius 2026 (STRATEGY section 7); Google crawlable links (`research/seo/s1-technical.md`); construction pages with a header phone number (`research/benchmarks/g23-construction-pretraction-pages.md`); the +39% header-CTA case (`research/conversion/c1-hero-value-prop.md`); sticky bottom bars (`research/conversion/c2-cta-demo-booking.md`).

Internal: `docs/landing/STRATEGY.md` (sections 6.0, 7, 9, 10, 11, 13), `docs/landing/BRIEF.md` (rules 11, 20, 32; R10), `docs/landing/sections/1.md` (option C, the course), `docs/landing/research/taste/t1-omar-messages.md`, `t2-alunaut-ideas.md`, `t4-current-audit.md`, `research/conversion/c8-mobile-forms-a11y.md`, `research/benchmarks/b1-granola.md`, `b3-linear-attio-raycast.md`, `b5-craft-sites.md`, `judging/plans-1-5-*.md`, `brand/FINAL.md`, `brand/taste.md`, `brand/system/handoff-spec.md`, `apps/website/src/components/site/header.tsx`, `apps/website/src/app/layout.tsx`, `apps/website/src/components/brand/Logo.tsx`, `apps/website/src/lib/copy.ts`.
