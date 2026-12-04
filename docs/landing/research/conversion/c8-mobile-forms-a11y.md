# C8. Mobile-first landing page, accessibility and plain language

Track: thumb zones, tap targets, mobile reading, WCAG 2.2 items that affect conversion, and legibility for readers whose first language is not English.

Date: 4 December 2026. Sources fetched and read on this date. A live audit of https://klarable.com at four phone sizes (360x640, 375x667, 390x844, 412x915) was run with headless Chrome.

Research note: the shared web search budget for this run ran out early. I worked from primary sources I could fetch directly by URL. Two claims I wanted (Google/BCG figures on B2B buyers using phones, WhatsApp use in Egypt) could not be checked and are left out on purpose. See "Gaps" at the end.

---

## 1. The point first

1. **Most visitors from Egypt will be on a phone.** StatCounter puts Egypt at 63.7% mobile, 33.5% desktop, 2.7% tablet for November 2026. Design and test the phone layout first; treat desktop as the adaptation.
2. **The "thumb zone" chart is a myth, by its own author's account.** People touch the center of the screen most accurately and scroll what they want into the middle. Do not move the main action to the bottom corner because of a heat-map drawing. Make it big, keep it near the center line, and keep it always reachable (the sticky header already does this).
3. **The current site already gets the basics right.** Every real control is 44 px tall. Text colors pass contrast. The copy reads at about a US grade 4 level. The signature pad has a "Sign for me" button, so it passes the new dragging rule.
4. **Five things to fix, found on the live site:**
   - On a small phone (375x667, iPhone SE class), the hero's "Book a 30-minute demo" button sits at 603 to 647 px, below the visible area once the browser bar is counted. The crew picture above the headline takes about 250 px. Only the header button is visible on load.
   - The product mock-ups contain 87 text nodes under 13 px, many at 9 to 11 px, and they are exposed to screen readers and crawlers as real text ("Eng. Hany", "KLR-TB-1202").
   - `scroll-padding-top` is not set, so a keyboard user tabbing up the page can have a focused link hidden under the 64 px sticky header (WCAG 2.4.11 risk).
   - Several section headings are slogans ("Before anyone asks.", "Built one day at a time.", "Made for real sites."). On phones, people scan headings (layer-cake pattern). For a reader whose English is a second language, a slogan heading carries no meaning on its own.
   - The footer logo link is 117x22 px, under the 24 px WCAG 2.2 minimum (it may pass on the spacing exception, but it costs nothing to fix).
5. **Plain language is not "dumbing down".** NN/g found that highly educated experts also prefer short, scannable text. For Egypt, where the EF English Proficiency Index gives a score of 452 (rank 83), it is the difference between understood and skipped.

---

## 2. Who reads on what

| Fact | Source | Strength |
| --- | --- | --- |
| Egypt, Nov 2026: mobile 63.73%, desktop 33.54%, tablet 2.74% of page views | [StatCounter, Egypt platform share](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/egypt) | Strong for general traffic; not specific to business buyers |
| Egypt, Jan 2025: 96.3 million internet users (81.9%); median mobile download 24.17 Mbps, fixed 76.67 Mbps | [DataReportal, Digital 2025 Egypt](https://datareportal.com/reports/digital-2025-egypt) | Strong (aggregates GSMA, Ookla and others) |
| Egypt EF EPI score 452, global rank 83 (2026 edition, inferred from the fact sheet label) | [EF EPI, Egypt](https://www.ef.com/wwen/epi/regions/africa/egypt/) | Moderate (self-selected test takers, skews to people who already study English) |

What this means for Klarable:

- An owner of a contracting company in Cairo is likely to first open klarable.com from a link sent on his phone. Desktop is for the second look, maybe with a partner or a finance person.
- Mobile download speeds are fine for a well-built page but not for heavy art. 24 Mbps median means half of users are slower. Keep the hero's first paint light; load the 3D crew after the headline and button.
- English is the page's only language. The reader may be fluent (many owners and engineers studied in English), or may read English slowly. Write for the slow reader; the fluent one loses nothing.

---

## 3. Thumb zones: what the evidence actually says

### The study everyone cites

Steven Hoober observed 1,333 people in public places in 2012 to 2013; 780 were touching the screen. ([UXmatters, 2013](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php))

| Grip | Share |
| --- | --- |
| One hand, thumb | 49% (67% right thumb) |
| Cradled (one hand holds, other thumb or finger taps) | 36% |
| Two hands | 15% (90% portrait) |

People changed grip "sometimes every few seconds", tied to what they were doing. One-handed to scroll, second hand to reach, two hands to type.

### The correction

In a 2017 reply on that same article, Hoober asks readers to "please, please everyone ignore those drawings" (the green-yellow-red thumb reach charts). His later work says: ([UXmatters, 2017, part 1](https://www.uxmatters.com/mt/archives/2017/03/design-for-fingers-touch-and-people-part-1.php))

- People touch and read best at the **center** of the screen and scroll content toward the middle.
- A center target can be as small as **7 mm**. A corner target needs about **12 mm** to catch 95% of taps.
- The thumb-sweep chart is "well-known, but incorrect". Reach depends on grip, and people shift grip without noticing. They reach the top-left Back button all the time.

Strength: moderate to strong. Large field observation plus lab work, but by one practitioner, not peer-reviewed. It agrees with Henze et al. on error rates at the edges (cited in [Hoober, Common Misconceptions About Touch](https://www.uxmatters.com/mt/archives/2013/03/common-misconceptions-about-touch.php)).

### What to do

- **Do not chase the bottom corner.** A floating action button in the bottom right has no evidence behind it for a landing page and covers content.
- **Keep the demo action in the center column and full-width-ish on phones.** A centered button 44 px tall and at least about 200 px wide (the current one is 205x44) is in the accurate zone.
- **Keep one always-reachable action.** The sticky header's "Book a demo" does this. NN/g's sticky header guidance supports a small opaque header with a ~1 cm target and ~16 px text ([NN/g, Sticky headers](https://www.nngroup.com/articles/sticky-headers/)). The current header (64 px, opaque white, 44 px button) fits.
- **Optional, test before keeping:** a header that hides on scroll down and returns on a small scroll up (NN/g: trigger after a few pixels, slide in 300 to 400 ms). It gives the reading area back, but it hides the demo button while reading. For a page whose only goal is one action, keep the header fixed unless a test shows otherwise.

---

## 4. Tap targets: the numbers

| Guideline | Size | Type |
| --- | --- | --- |
| WCAG 2.2, 2.5.8 Target Size (Minimum), AA | 24x24 CSS px, or spaced so a 24 px circle around each target does not touch another | Legal baseline in many places ([W3C, Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)) |
| WCAG 2.5.5 Target Size (Enhanced) | 44x44 CSS px, encouraged for important controls | Same document |
| NN/g | 1x1 cm minimum; about 2 mm between targets; bigger for primary actions and on the move | [NN/g, Touch target size](https://www.nngroup.com/articles/touch-target-size/), based on Parhi, Karlson and Bederson (2006) |
| Hoober | 6 mm minimum, 8 mm preferred, 15 mm max useful; centers 8 mm apart, 10 mm preferred; error rates above 40% under 8 mm | [UXmatters, 2013](https://www.uxmatters.com/mt/archives/2013/03/common-misconceptions-about-touch.php) |

Why 24 px in WCAG and not 44: the W3C says the rule covers mouse and stylus too, so it set a lower floor after looking at real sites. For a phone-first page, 44 px is the right target for anything that matters.

Two more points from Hoober worth keeping:

- **The touch area can be larger than what you see.** Extend a small link's hit area with padding instead of making its text bigger.
- **Interference is the worst error.** Two small targets side by side (for example "Clear" and "Sign for me") must have enough space between centers. The current pair are each 44 px tall with 8 px horizontal padding. Their centers are well over 10 mm apart. Fine.

### Live audit

At all four phone sizes, the only targets under 24 px were the visually hidden "Skip to content" link (fine; it grows on focus) and the footer logo link (117x22). Everything else is 44 px or larger. **Fix:** give the footer logo link `min-h-11 inline-flex items-center` like the header one.

---

## 5. How people read on phones

### Comprehension is about equal; hard text is slower

NN/g ran four studies, 276 people, 1,629 reading cases. On phones, comprehension was about the same as desktop (3 points higher, judged not meaningful). But on **hard** articles, people read about 30 ms per word slower on the phone to keep their understanding. The authors read this as more working-memory load on small screens. ([NN/g, Reading content on mobile](https://www.nngroup.com/articles/mobile-content/)) Strength: strong (several studies, real stats, clearly reported limits).

Their advice: keep phone content short, keep hard language to a minimum, push secondary content down, and test complex B2B content on phones.

### Scanning patterns hold on phones

- The **F-pattern** shows up on phones too. People read the first lines and the first words of each line, then slide down the left edge. ([NN/g, F-shaped pattern](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)) Strength: strong (eye tracking, repeated over 11 years).
- Phone users show more **marking**: eyes stay still while the page scrolls under them. So content that passes the middle of the screen gets read; content in the margins does not.
- The fix is the **layer-cake** pattern: strong headings that carry the meaning, so a reader who reads only headings still gets the story. Put the most useful words first; the first two words of a heading should give the gist.
- Arabic readers show a mirrored F. Relevant later if an Arabic page is added.

### People read little

On an average web page visit, users read about **28%** of the words ([NN/g, Legibility, readability and comprehension](https://www.nngroup.com/articles/legibility-readability-comprehension/)). Every word must work.

### The fold still matters, less than it did

On desktop in 2018, 57% of viewing time was above the fold and 81% in the first three screens ([NN/g, Scrolling and attention](https://www.nngroup.com/articles/scrolling-and-attention/)). This is desktop data; I found no equivalent phone number. NN/g's advice stands: put the main action above the fold and avoid "false floors" that look like the end of the page.

### What this means for the Klarable page

- **Headings are the page for most visitors.** Read only the current H2s in order: "Before anyone asks. / See how fast your engineer sends it. / A PDF every evening. / How it starts. / Questions, answered. / Made for real sites. / Built one day at a time. / See it on your own sites." Three of them say what the product does. The rest are mood. A scanner learns "something about a report and a PDF". Rewrite so each H2, read alone, says one fact. Keep the brand line as a small eyebrow or the first sentence, not the heading.

  | Now | Suggested (draft, for Omar to tune) |
  | --- | --- |
  | Before anyone asks. | Every site on one screen, before anyone asks. |
  | Made for real sites. | In Arabic, with photos, on the engineer's own phone. |
  | Built one day at a time. | Built in Cairo with two contracting companies. (only if Omar confirms the claim) |
  | Questions, answered. | Questions owners ask us. |

- **The hero on a small phone puts the demo button below the fold.** Measured on the live site at 375x667: H1 starts at 317 px; the demo button sits at 603 to 647 px. With Safari's bars, the visible height is roughly 550 px, so the button is hidden on load. At 360x640 it is at 648 to 692 px. The crew band above the headline (about 250 px including top padding) causes this. Options, in order of preference:
  1. On phones under about 700 px tall, shrink the crew band (size 70 to about 48, less top padding) so the H1, sub line and button fit in the first screen.
  2. Or move the crew band below the buttons on phones. The art stays; the message and action come first.
  3. Keep the sticky header's button either way; it is the safety net.
- **The hero sub line is centered and four lines long on a phone.** Centered text over three lines is harder to read because each line starts in a new place. Left-align the sub line on phones, or cut it to two lines. (Typographic convention, moderate evidence.)
- **The page is about 10,700 px tall on a phone, about 16 screens.** That is fine for a Granola-style story page, as long as each screen has one idea and the demo action reappears. It does now (header, hero, start section, finale).

---

## 6. WCAG 2.2 items that touch conversion

WCAG 2.2 added nine success criteria and dropped 4.1.1 Parsing ([W3C, What's new in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)). The ones that matter for a landing page and a demo request:

| Criterion | What it asks | Klarable status | Action |
| --- | --- | --- | --- |
| 2.5.8 Target Size (Min), AA | 24x24 px or spacing | Pass, except footer logo link (22 px tall) | Make it 44 px tall |
| 2.4.11 Focus Not Obscured (Min), AA | Focused item not fully hidden by sticky content | Risk: sticky 64 px header, `scroll-padding-top` is `auto` | Add `html { scroll-padding-top: 5rem; }` (W3C technique C43) ([W3C, Understanding 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)) |
| 2.5.7 Dragging Movements, AA | A one-tap alternative to any drag | Pass: signature pad has "Sign for me" and Enter key | Keep it when the pad changes |
| 3.2.6 Consistent Help, A | Help or contact shown in the same place on every page | Header "Book a demo" on every page | Keep it in the same spot on /about and product pages |
| 3.3.7 Redundant Entry, A | Don't ask for the same info twice | No form yet | When a demo form arrives, don't ask for email twice; prefill from WhatsApp or email if known |
| 3.3.8 Accessible Authentication, AA | No memory or puzzle tests to log in | Not on the site | For Klarable Field login later: allow paste and password managers, no CAPTCHA puzzles without an alternative |

Older criteria that most sites still fail. WebAIM's 2026 scan of one million home pages found 95.9% with detected failures: low-contrast text on 83.9%, missing alt on 53.1%, missing form labels on 51%, empty links on 46.3%, empty buttons on 30.6%, missing page language on 13.5% ([WebAIM Million](https://webaim.org/projects/million/)). Strength: strong for automated checks; it undercounts real problems.

Klarable on those six:

- **Contrast (1.4.3, 4.5:1 for normal text).** I computed the main pairs. Text #1D2B45 on white 14.2:1. Secondary #556176 on white 6.3:1. Link #2D6AA3 on white 5.7:1. Status pills: green #15803D on #ECF8F0 4.6:1, amber #8A5A00 on #FFF4D6 5.4:1, red #C4320A on #FFF1EC 5.0:1. All pass. **Watch:** the token `text-3` (#7C8799) is 3.6:1 on white and 3.4:1 on the grey band. It is unused in components today; keep it for borders and large text only, never for small body text.
- **Alt text.** No `<img>` on the home page; art is SVG and canvas with labels. Fine. The crew scenes carry labels ("Closer, the crew's blue concrete block"); check that decorative art is `aria-hidden` and only meaningful art is labelled.
- **Form labels, empty links, empty buttons.** None found. The contact dialog uses a native `<dialog>` with a labelled title and a Close button.
- **Page language.** `lang="en"` set.

Other items that matter on phones:

- **1.4.10 Reflow and 1.4.4 Resize text.** No horizontal scroll at any of the four widths. Test also at 200% text zoom (iOS Larger Text) so the header's three items do not collide.
- **Reduced motion.** The CSS already has `prefers-reduced-motion` blocks for reveals, the dialog and the "fresh" pulse. Make sure the hero word-by-word reveal and the crew drop-in are also off under reduced motion, and that the H1 is never hidden when scripts fail. (The reveal is already gated on `(scripting: enabled)`, good.)
- **Mock-ups as content.** The product mock-ups are built in HTML with 9 to 11 px text and sample names. A screen reader reads every cell, and search engines index "Villa 12", "Eng. Karim" as page text. Options: wrap each mock in `role="img"` with an `aria-label` that says what it shows ("Sample dashboard: four sites, three reports sent, one delay open"), and mark the inner text `aria-hidden`. Visually, on phones, crop or zoom the mock to the one part the section talks about so the important number is at least 12 to 14 px.

Why this is a conversion issue, not only compliance: the same fixes (bigger targets, readable text, visible focus, short words) make the page faster to use for everyone on a phone in a site office with glare and one free hand. The evidence for "accessibility raises conversion" as a direct measured effect is weak; the evidence that each of these fixes reduces errors and effort is strong.

---

## 7. Plain language for non-native English readers

### What the research and standards say

- **Experts want plain text too.** NN/g tested domain experts in science, technology and medicine: they "crave succinct information that is easy to scan". Guidance: under half the words you would use in print, 15 to 20 words per sentence, one idea per paragraph, grade 10 to 12 for experts and 6 to 8 for general readers. Plain language matters more for international and ESL readers. ([NN/g, Plain language for experts](https://www.nngroup.com/articles/plain-language-experts/)) Strength: moderate (qualitative usability studies).
- **Rewriting raises recall.** In an NN/g case study, users recalled 65% of product facts after a rewrite against 33% before ([NN/g, Legibility, readability and comprehension](https://www.nngroup.com/articles/legibility-readability-comprehension/)). Strength: moderate (single case study).
- **W3C cognitive accessibility guidance (COGA), section 4.4:** use common words (it points to the most common 1,500 words), present tense and active voice, literal language, explain metaphors, short sentences with one point each, break paragraphs over 50 words, three or more steps as a numbered list, separate each instruction, no double negatives or nested clauses. ([W3C, Making Content Usable, Working Group Note 2021](https://www.w3.org/TR/coga-usable/)) Strength: strong as consensus guidance; not a WCAG requirement.
- **Microsoft's global writing rules** (written for translation and non-native readers): short simple sentences; keep "that", "who" and articles ("the"), since they help readers and translation tools parse the sentence; include verbs in short headings when needed ("Access is denied", not "Access denied"); no idioms or culture-specific references; no stacks of modifiers; active voice; subject-verb-object order; one word per concept, used every time; few sentence fragments; care with "-ing" and "-ed" words that can be read two ways. ([Microsoft Style Guide, Global communications](https://learn.microsoft.com/en-us/style-guide/global-communications/writing-tips)) Strength: strong practitioner guidance from a large localization program.

### Klarable's copy today

I ran a rough Flesch-Kincaid estimate on the strings in `apps/website/src/components/v2/copy.ts`: about 8.7 words per sentence, grade about 4, reading ease about 83. That is very plain and a real strength. Keep it.

Where it slips, by the rules above:

- **Fragments as headings.** "Before anyone asks." "Made for real sites." "Built one day at a time." These are sentence fragments with no subject, and two lean on idiom ("one day at a time"). A slow reader cannot decode what they refer to. Microsoft's rule: add the verb and the noun. See the table in section 5.
- **Idioms and phrasal verbs.** "as the day goes", "fill in", "what's next". "Fill in" is common enough in Egypt (school English) to keep. "As the day goes" can be "during the day". "What's next" is fine in a step title but "You decide" alone is plainer.
- **One word per concept.** The page uses "report", "daily report", "PDF" and "sample report". Good. Watch "people", "manpower", "workers" and "labourers" drifting in later sections; pick "people on site" and keep it, since the hero already says "how many people worked".
- **Dates and times.** "Wed 2 Dec", "17:42" are clear in Egypt (24-hour clock is common in writing). Keep one format everywhere.
- **Spelling.** The copy uses British spelling ("labourers"). Egypt's schools mostly teach British English. Keep British spelling consistently.

### Rules to adopt for the page (a checklist for whoever writes copy)

1. Every H2 is a full statement a scanner understands alone. Most useful word in the first two.
2. Sentences of 15 words or fewer on the landing page; never more than 20.
3. One idea per paragraph; no paragraph over 40 words on phones.
4. No idioms, puns or wordplay in headings. Keep personality in the art and the crew, not in the grammar.
5. Keep "the", "a", "that" and "who". Do not telegraph.
6. Numbers as digits ("30 minutes", "9 parts").
7. One name per thing, used every time: "site engineer", "daily report", "owner".
8. Steps as numbered lists (the "How it starts" section already does this).
9. Before publishing, read the headings only, out loud, to someone whose first language is Arabic. If they can say what Klarable does, ship.

---

## 8. The demo request on a phone

The current action opens a native dialog with: the email shown in full, "Write an email" (mailto), "Copy the email", and WhatsApp when the number is set. This is a sound choice. A bare mailto link does nothing on a phone with no mail app set up, and the dialog has a fallback (copy).

When a form is added later, the phone rules with good evidence:

- **Labels above the field, full-width fields.** Baymard tested 18 mobile sites and over 1,000 form fields: labels to the left leave fields too short to show an email address and raise errors ([Baymard, Mobile form label position](https://baymard.com/blog/mobile-form-usability-label-position)). Strength: strong.
- **Few fields.** For a demo request: name, phone (WhatsApp), company, optional message. No job title or company size dropdowns at this stage.
- **The right keyboard.** `type="tel"` and `autocomplete="tel"` for phone, `type="email"` and `autocomplete="email"` for email, `autocomplete="name"`, `autocomplete="organization"`. (HTML standard; strong.)
- **Input text at 16 px or larger.** iOS Safari zooms the page when a focused input's font is under 16 px, which breaks the layout mid-form. (Well-known platform behavior; I could not fetch an Apple primary source in this run, so treat as moderate.)
- **Errors next to the field, in words, not color alone** (WCAG 3.3.1, 1.4.1).
- **No CAPTCHA puzzle.** Use a honeypot field and server-side rate limits (keeps 3.3.8 in spirit and avoids a known form killer).
- **Never ask twice** for what the person already gave (3.3.7).

---

## 9. Speed on phones, briefly

Google's responsiveness metric INP counts as good at 200 ms or less at the 75th percentile of real users, and phones are judged separately from desktop ([web.dev, INP](https://web.dev/articles/inp)). The crew scenes listen to `pointermove` on the window. On mid-range Android phones, check that the 3D crew does not push INP past 200 ms or delay the headline's first paint. Load the crew after the H1 and button are on screen.

Google indexes the mobile version of the page; content in tabs and accordions is fine, but content that needs a tap or swipe to load is not seen ([Google Search Central, Mobile-first indexing](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing)). The FAQ answers must be in the HTML on load (in a `<details>` element is fine), not fetched on open.

Side note for the SEO track: the live `<title>` is "Klarable: operations software for contractors" and the meta description is "Operations software for construction, contracting and trading companies." Neither says "daily site reports", which is what the page is about.

---

## 10. Prioritized fixes

Each item has a check that proves it is done.

| # | Fix | Why | Check |
| --- | --- | --- | --- |
| 1 | On phones under ~700 px tall, shrink or move the hero crew band so the hero demo button is in the first screen | Demo button is below the fold at 375x667 and 360x640 | At 375x667, the hero button's bottom is under 550 px |
| 2 | Rewrite slogan H2s into full statements; keep slogans as eyebrows | Phone readers scan headings; ESL readers cannot decode fragments | Headings alone, read in order, explain what Klarable Field does |
| 3 | Add `html { scroll-padding-top: 5rem; }` | WCAG 2.4.11 with a sticky header | Shift+Tab up the page; every focused item stays visible |
| 4 | Make mock-ups `role="img"` with a short `aria-label`; hide inner text from assistive tech; on phones, crop to the part that matters so key numbers are 12 px or larger | 87 text nodes under 13 px; sample names read aloud and indexed | VoiceOver reads one sentence per mock; no text under 12 px that the copy refers to |
| 5 | Footer logo link 44 px tall | WCAG 2.5.8 | No target under 24x24 at 360 px width |
| 6 | Left-align the hero sub line on phones, or cut it to two lines | Centered multi-line text is harder to read | Sub line is at most 3 lines at 375 px |
| 7 | Confirm reduced-motion turns off the word reveal and crew drop-in | Vestibular comfort; WCAG 2.3.3 spirit | With reduced motion on, the hero appears in its final state at once |
| 8 | Keep `text-3` (#7C8799) out of small text | 3.6:1, fails 4.5:1 | Lint or grep rule: no `text-text-3` on text under 18.66 px bold or 24 px |
| 9 | Test at 200% text size on iOS and Android | 1.4.4, 1.4.10 | Header items do not overlap; no sideways scroll |
| 10 | Field test: five owners or engineers, on their own phones, read the page for 30 seconds, then say what Klarable does | The only real proof of "understood in seconds" | At least four of five say "daily site reports" unprompted |

---

## 11. Evidence table

| Claim | Source | Type | Strength |
| --- | --- | --- | --- |
| Grips: 49% one hand, 36% cradled, 15% two hands; grips change every few seconds | [Hoober 2013](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php) | Field observation, n=1,333 | Moderate-strong |
| Center touch most accurate; 7 mm center, 12 mm corners; thumb chart wrong | [Hoober 2017](https://www.uxmatters.com/mt/archives/2017/03/design-for-fingers-touch-and-people-part-1.php) | Field and lab, practitioner | Moderate |
| 6/8/15 mm targets; 8 to 10 mm between centers; error >40% under 8 mm | [Hoober 2013](https://www.uxmatters.com/mt/archives/2013/03/common-misconceptions-about-touch.php) | Review of studies incl. Henze, Lee and Zhai | Moderate |
| 1x1 cm minimum target | [NN/g](https://www.nngroup.com/articles/touch-target-size/) (Parhi et al. 2006) | Peer-reviewed basis | Strong |
| 24 px AA, 44 px enhanced | [W3C 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) | Standard | Strong |
| WCAG 2.2 new criteria | [W3C](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) | Standard | Strong |
| Sticky header must not hide focus; use scroll-padding | [W3C 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) | Standard | Strong |
| 95.9% of home pages fail; low contrast 83.9% | [WebAIM Million 2026](https://webaim.org/projects/million/) | Automated scan, 1M pages | Strong (undercounts) |
| Mobile comprehension equal; hard text slower on phones | [NN/g](https://www.nngroup.com/articles/mobile-content/) | 4 studies, n=276 | Strong |
| F-pattern on phones; marking; layer-cake | [NN/g](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/) | Eye tracking | Strong |
| 57% above fold, 81% in first 3 screens (desktop) | [NN/g](https://www.nngroup.com/articles/scrolling-and-attention/) | Eye tracking, desktop | Strong for desktop only |
| Users read ~28% of words; recall 65% vs 33% after rewrite | [NN/g](https://www.nngroup.com/articles/legibility-readability-comprehension/) | Summary of studies, case study | Moderate |
| Experts prefer plain language; grade targets | [NN/g](https://www.nngroup.com/articles/plain-language-experts/) | Qualitative usability | Moderate |
| Clear content patterns (common words, short sentences, literal language) | [W3C COGA](https://www.w3.org/TR/coga-usable/) | W3C Note | Strong consensus |
| Global English writing rules | [Microsoft](https://learn.microsoft.com/en-us/style-guide/global-communications/writing-tips) | Practitioner standard | Strong practitioner |
| Labels above fields on phones | [Baymard](https://baymard.com/blog/mobile-form-usability-label-position) | Usability benchmark | Strong |
| Sticky header sizing and behavior | [NN/g](https://www.nngroup.com/articles/sticky-headers/) | Expert guidance, no data | Weak-moderate |
| INP 200 ms at p75, phones separate | [web.dev](https://web.dev/articles/inp) | Google metric definition | Strong |
| Mobile-first indexing rules | [Google Search Central](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing) | Primary | Strong |
| Egypt device share | [StatCounter](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/egypt) | Page-view panel | Strong (general traffic) |
| Egypt internet and speeds | [DataReportal](https://datareportal.com/reports/digital-2025-egypt) | Aggregated | Strong |
| Egypt English proficiency 452, rank 83 | [EF EPI](https://www.ef.com/wwen/epi/regions/africa/egypt/) | Self-selected test | Moderate |
| Live site measurements | Headless Chrome on klarable.com, 4 Dec 2026 | First-hand | Strong for that date |

## 12. Gaps

- **B2B buyers on phones.** I wanted the Google/BCG study on B2B buyers using smartphones. The old Think with Google URL now redirects, and the search budget ran out. Not cited.
- **WhatsApp in Egypt.** Not verified in this run. The site's plan to add WhatsApp is reasonable but the share of owners who prefer it over email is unmeasured. Mohammed Shoukry's first customer calls are the best source.
- **Apple and Material target sizes** (44 pt, 48 dp). Widely known, but the Apple page did not render for fetching, so not cited as read.
- **Phone-specific fold data.** None found; the 57% figure is desktop.
- **Direct conversion lift from accessibility fixes.** No strong primary study found. Claims online that "accessible sites convert X% better" are mostly vendor marketing.
