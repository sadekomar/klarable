# Plan 1: a conversion-first home page for klarable.com

Written 4 Dec 2026. Angle: every section removes one objection on the way to "Book a 30-minute demo". Sells Klarable Field first and shows that Klarable will grow.

Built on `docs/landing/BRIEF.md` (read in full) and the seven syntheses in `docs/landing/synthesis/` (conversion, buyers, competitors and the section plans of taste, benchmarks, art and SEO read in full or by section). Where this plan cites "BRIEF R4" it means ruling R4 in BRIEF section 2; "rule 12" means BRIEF section 3, rule 12. Brand facts come from `brand/FINAL.md`. Sample data comes from `apps/website/src/lib/sample.ts` (Tower B, New Cairo; 46 people; sent 17:42).

Nothing here invents a customer, number, logo, quote or price. Anything in [brackets] is a founder or product decision that must be true before it ships. Every line marked `CONFIRM` stays off the live page until Omar clears it (rule 17).

**Fresh checks for this plan.** The shared web-search budget was spent before this track ran, so new evidence comes from direct fetches of primary pages only:

- Google's software app structured data page (https://developers.google.com/search/docs/appearance/structured-data/software-app) lists `offers.price` and one of `aggregateRating` or `review` as required for the rich result. So Klarable's `SoftwareApplication` node can never earn a rich result while we have no price and no reviews. It stays as an entity stub only. Strong (official rule).
- NN/g, Top 10 Guidelines for Homepage Usability (https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/): "Start the page with a tagline that summarizes what the site or company does"; "Begin the TITLE tag with the company name, followed by a brief description"; "Specifics beat abstractions"; "show photos of real people actually connected to the topic". Strong.
- NN/g, About Us information (https://www.nngroup.com/articles/about-us-information-on-websites/): "users now expect companies to demonstrate a heightened level of authenticity and transparency"; "Content with an honest and straightforward tone of voice eased fears and skepticism". Strong.
- NN/g, FAQs (https://www.nngroup.com/articles/faqs-deliver-value/): "Questions should echo the real concerns people contact you about"; "People don't search for your solution, they search for their problem"; invented questions are a long-standing bad practice. Strong.
- NN/g, Accordions on desktop (https://www.nngroup.com/articles/accordions-on-desktop/): use accordions when "users need only a few pieces of information"; avoid them when the audience needs most of the content. Strong. This is why pricing is open and the FAQ is collapsed.
- NN/g, Sticky headers (https://www.nngroup.com/articles/sticky-headers/): keep them compact, opaque, and "it's best to not use animation at all and simply keep the header in place". Strong. This settles the fixed, small header.

---

## 1. The idea in ten lines

1. The page is a salesperson who answers sixteen doubts in the order a contractor feels them, then asks once more each time a doubt is gone.
2. The first screen must do three things only: say what it is, show it, offer the next step. Everything else waits.
3. The product carries the meaning. One block carries the feeling. The evening PDF is our reference customer.
4. There is one action, "Book a 30-minute demo", repeated six times in the page and once in the header. Each repeat sits right after a section that removed a doubt.
5. There are three softer doors that are not a sales call: the sample PDF, the "Try it" phone, and a "Send this to your partner" share. They catch the buyers who are not ready, and they travel on WhatsApp without us.
6. The button opens a chooser, not a form: "Talk to Omar or Mohammed." Pick a time, email, and WhatsApp once a staffed company number exists.
7. Price and risk are answered on the open page, before the founders and the FAQ, because a contractor will not book a call to find out if he can afford it.
8. Trust comes from craft, checkable facts, two real founders and plain rules the product keeps, never from proof we do not have.
9. The machine layer (title, definition line, schema, server HTML, `llms.txt`) is built from the same record the page prints, so Google, Bing and assistants say the same thing the page says.
10. Growth is shown with restraint: "Klarable Field" is the first product under the Klarable wordmark, "Egypt first, then the Gulf" is said once, and the footer lists what comes next without links to empty pages.

---

## 2. The objection ledger (the spine of the page)

A conversion-first page is designed backwards from what stops people. This ledger lists every doubt the research found, ranked by when it bites and how much it costs us. Each doubt has one home section where it is answered in full, and at most one echo elsewhere. Evidence is cited by file.

| # | Doubt, in the buyer's words | Who feels it | When it bites | Home section | Echo | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| D01 | "What is this? Is it for me?" | Everyone | First 10 seconds | 1 Hero | 1b Fit strip | BRIEF rule 1, rule 3; NN/g dwell time and tagline guidance; conversion s2 rank 1 |
| D02 | "Is this a real product or a concept?" | Owner, PM | First 10 seconds | 1 Hero (live product) | 4 Try it | BRIEF rule 4; StatusCake +96% (conversion s2 rank 6) |
| D03 | "Is this for big companies like Procore?" | Owner of a 2 to 20 site firm | First screen or right after | 1b Fit strip | 8 How it starts | buyers s5.1 rule 2 (u5 O14); competitors s8 item 1 |
| D04 | "We already use WhatsApp. Why change?" | Owner, PM, engineer | First scroll | 2 The mess | FAQ 5 | BRIEF rule 10; buyers s8 row 1; competitors s4.2 point 3 |
| D05 | "My engineers will not use it" | Owner | Middle | 3 One day | 8 How it starts (we set it up) | BRIEF 5.5 objection 2; buyers s4 (quiet veto); k6 review themes |
| D06 | "Is this to watch me?" | Site engineer | Middle | 3 One day (one line) | FAQ, Your records | buyers s5.2 ("track", "monitor"); copy.ts `CONFIRM` "We record the work, not the people." |
| D07 | "Can I see it for myself without a call?" | Owner, PM (67% prefer rep-free) | Middle | 4 Try it | 5 sample download | BRIEF rule 21; Gartner via conversion s1 line 1 |
| D08 | "What exactly do I get every evening?" | Owner, consultant | Middle | 5 Evening PDF | Hero | BRIEF rule 12; competitors s6 item 1 |
| D09 | "Will it match my consultant's format?" | PM, consultant | Middle | 5 Evening PDF (one line) | FAQ | buyers s4 (PM anxiety), s8 format row |
| D10 | "Can I see all my sites at once?" | Owner | Middle | 6 Before anyone asks | Hero sub | taste s5 rank 4; BRIEF R4 |
| D11 | "Why does a daily record matter to my money?" | Owner, technical office | Late middle | 7 The record | none | BRIEF rule 9; buyers truth 1 and 2 (SCL Protocol, Walter Lilly) |
| D12 | "What does it cost? What does it cost to try?" | Owner, finance | Late | 8 How it starts and pricing | FAQ 1, close | BRIEF rule 25, rule 26; NN/g State the Price |
| D13 | "Where is my data? Can I leave?" | Owner | Late | 9 Your records | FAQ 6 | BRIEF rule 15; Procore MENA 2023 via conversion s2 rank 16 |
| D14 | "Who are you? You are new. Will you vanish?" | Owner | Late | 9 Founders | Close | BRIEF rule 13, rule 16; NN/g About Us; Stanford credibility |
| D15 | "Is this a registered company?" | Owner, Gulf procurement | Last | Footer | `/about` | BRIEF rule 14; Egypt PDPL (A&O Shearman) |
| D16 | "What happens after I click?" | Everyone at the button | At each CTA | Microcopy under the hero button; chooser | 8 How it starts, close | BRIEF rule 23; g23 (no construction page says it) |

How to read it: the order of sections follows the "When it bites" column. Sixteen doubts, ten content sections plus the fit strip and footer. No section exists that does not own at least one doubt. That is the test for adding anything later.

---

## 3. The conversion model

### 3.1 Three kinds of visitor, one page

| Visitor | How he arrives | Device | What he needs first | What we want him to do |
| --- | --- | --- | --- | --- |
| **The forwarded owner** (most likely in Egypt) | A link in a WhatsApp group from Mohammed, a peer or his PM | Android, inside WhatsApp's in-app browser | The OG preview and the first screen to say "daily site reports" in one look | Open the sample PDF or book |
| **The researching PM or engineer** | Search for "daily site report format" or "site diary app", or a guide | Phone or desk | The format, the field list, the free template | Try it, download the template, send the page to his owner |
| **The desk buyer** (Gulf procurement, an owner at the office) | Search, LinkedIn, an assistant's answer | Desktop | Price model, data, company facts | Book, or copy the email |

Evidence: buyers s5.5 (first visit often from a WhatsApp link; desktop a third of visits); BRIEF 7.1 (Egyptian search demand below Trends' floor, so Egyptian buyers come through Mohammed and referrals). Hypothesis until the first 20 to 30 bookings show the split.

Design consequence: the page must work as a **forwarded object**. The OG card, the first screen and the sample PDF each make sense alone.

### 3.2 The ladder of yeses

A booked demo is a big step for a cautious, cash-funded firm (World Bank Enterprise Survey via BRIEF rule 26). The page offers small yeses that lead to it. Each rung is measured.

| Rung | Action | Cost to visitor | Where | What it proves to him |
| --- | --- | --- | --- | --- |
| 1 | Reads the H1 and the definition line | 3 seconds | Hero | It is what he needs |
| 2 | Opens the sample evening report | One tap, no gate | Hero, section 5, close | The output is real and good |
| 3 | Fills a sample report in "Try it" | 40 seconds | Section 4 | His engineer could do it |
| 4 | Sends the page or the PDF to a partner | One tap (Web Share API, falls back to copy link) | Section 5, close | He is building consensus |
| 5 | Reads "How pricing works" | 20 seconds | Section 8 | He can afford to try |
| 6 | Opens the chooser | One tap | Six placements | He is ready |
| 7 | Books, emails or messages | One minute | Chooser | Done |

Evidence: Gartner buying-group consensus (+20% when content serves the whole group, conversion s2 rank 14); interactivity as the active ingredient (Tversky, Morrison and Bétrancourt 2002, BRIEF section 9 idea 3); forwardable pack (BRIEF section 9 idea 8). The share rung is new in this plan and is a hypothesis; it costs almost nothing to build and it is measured.

### 3.3 CTA strategy

**One label.** "Book a 30-minute demo" everywhere. "Book a demo" only in the compact phone header. Never "Contact us", "Get started", "Learn more", "Talk to sales". (BRIEF rule 20; NN/g label consistency.)

**Seven placements, each after a doubt is gone:**

| # | Placement | Follows the removal of | Form | `data-cta` tag |
| --- | --- | --- | --- | --- |
| 0 | Sticky header | n/a, always there | Small ink pill, lighter than the hero button | `header` |
| 1 | Hero | D01, D02 | Large ink pill, centred on phone, left on desktop with the text | `hero` |
| 2 | After Try it | D05, D07 | Ink pill, centred on its own row | `try` |
| 3 | After the evening PDF | D08, D09 | Ink pill plus "Download the sample (PDF)" as a text link below | `pdf` |
| 4 | After How it starts and pricing | D12 | Ink pill with the risk line above it | `pricing` |
| 5 | After the FAQ | Leftovers | Ink pill plus "Questions first? Email us" | `faq` |
| 6 | Close | All | The largest button on the page, founders' faces beside the label | `close` |

No CTA in sections 2, 3, 6, 7 and 9. They add reasons, but asking there breaks the story and adds noise (conversion s4.2 rule 12). The header button covers anyone who is ready earlier.

**The second door** sits below every in-page primary button as a text link, never as an equal button: "See a sample evening report (PDF)" in the hero, "Download the sample (PDF)" after the PDF, "Send this page to your partner" at the close. (BRIEF rule 21; conversion s4.1 rule 8.)

**Microcopy under the hero button (one line only):** "30 minutes with Omar or Mohammed, the founders. [On a call or at your office.]" (`CONFIRM` for office visits.) Risk and price lines live at placement 4 and the close, not in the hero (conversion s3 row 7).

**The chooser** (one native `<dialog>` in the layout, not 11 copies, BRIEF 7.2):

- Title: "Talk to Omar or Mohammed."
- Line: "30 minutes. We walk through one day on a sample site, then look at how your sites report today."
- Row 1 (phase 2, only once a staffed company +20 number exists): "WhatsApp us", prefilled text with the source tag ("Hello, I'd like a 30-minute demo of Klarable Field. (from: pricing)"), desktop QR code generated at build time.
- Row 2: "Pick a time": pooled calendar for both founders, same and next-day slots, some early evenings, Africa/Cairo, loaded on click. Two booking questions at most: company type, number of active sites (1, 2 to 5, 6 to 20, more than 20).
- Row 3: "Email us": contact@klarable.com in full, "Write an email" and "Copy". Subject carries the source tag.
- Reply line (only once kept 9 times in 10): "We reply to email the same working day." (BRIEF rule 23.)
- One more line, new in this plan: "Bring your site engineer if you can. And tell us about one real site: we'll show you its report." This turns the demo into a fit check and pre-empts D05 (buyers s5.4 "Invite the engineer"; conversion s7 idea 3 "Bring a real day").

Evidence: pooled availability booked 76% vs 18% for one person's calendar, 40% of bookings outside business hours (Chili Piper, observational, Moderate, BRIEF rule 22); reply within an hour about 7x more likely to qualify (HBR 2011, Moderate); choice among three clear options is not overload (conversion s2 rank 24, Strong).

**Never:** a form on the home page, a chatbot, a floating WhatsApp bubble (BRIEF R10), exit-intent, timed modal, countdown, "slots left", a gated sample, an inline calendar embed (BRIEF rule 24).

### 3.4 What happens after you book (a promise the page makes and keeps)

No construction page says this (g23 via BRIEF 4.2 point 5). It is a free trust gain. It appears as three steps in section 8 and is repeated in the confirmation email and on `/demo`.

1. **Same working day:** a founder confirms the time and asks one question about your sites.
2. **The 30 minutes:** one sample day, then how your sites report today. Bring your site engineer.
3. **If it fits:** we set up one site with your team [on site] and you use it for about 30 days before deciding.

Only times the founders keep go on the page (BRIEF C2).

---

## 4. The page, section by section

Word targets are visible copy. Total before the FAQ: about 950 words, inside BRIEF R8 (800 to 1,000). Headlines are drafts for Omar. Every H2 is a full statement, and the H2 list read alone tells the story (section 6.3).

Shared rules for every section, so they are not repeated below: white ground; ink text; one Sky unit per view meaning today; Plex Sans and Plex Mono only; sentence case; no eyebrows, badges or numbered labels; paragraphs below headings; press 0.97; hover tint only on fine pointers; no stagger; text never animates in; reduced motion shows end states; every mock is `role="img"` with a one-sentence label and its facts repeated in prose (BRIEF rules 29 to 36, 40; taste checklist).

### 0. Sticky header

- **Job:** keep the one action and three answers one tap away.
- **Visitor question:** "Where do I act? Where is the price?"
- **Doubts:** D12 (by making "Pricing" visible from the first second).
- **What is shown:** the Section wordmark at left (links home); three anchors: "How it works", "Pricing", "Questions"; at right "Book a 30-minute demo" (phone: "Book a demo"). Fixed, compact, opaque white with a 1 px bottom edge. No hide-on-scroll.
- **Optional detail:** a thin running-bond course under the nav as a progress line, the section in view drawn Sky (benchmarks s5 row 0). Only if it costs nothing in CLS and reads as calm.
- **Evidence:** NN/g sticky headers (fetched above); conversion s3 rows 2 and 16; BRIEF section 8 row 0.
- **Branding:** the wordmark alone, as FINAL.md says; the course line is the brand world doing a job.
- **Communicating:** "Pricing" in the nav tells a desk buyer the price is not hidden before he scrolls (NN/g State the Price). `scroll-padding-top: 5rem` so anchors and focus clear the header (WCAG 2.4.11).

### 1. Hero

- **Job:** win the two clocks: look reputable in 50 ms, say what it is in 10 seconds, offer the next step.
- **Visitor question:** "What is this, is it real, and what do I do?"
- **Doubts:** D01, D02, D16.
- **Evidence:** NN/g dwell time and fold research (BRIEF rule 1); NN/g tagline guideline (fetched); Lindgaard 2006 and Tuch 2012 on fast, simple first impressions (conversion s2 rank 3); StatusCake product over cartoon +96% (rule 4); live hero read as "a kids' app, a game, or a design tool" (BRIEF line 3).
- **Headline (H1, keep):** "Every site's daily report, on your phone by evening."
- **Definition line (plain `<p>`, full opacity at first paint):** "Klarable Field is a daily site report app for construction and contracting companies in Egypt."
- **Sub (one line, the two people):** "Your site engineer fills it in on site during the day. You get one clean PDF per site every evening." [Evening PDF confirmed for launch.]
- **CTA:** "Book a 30-minute demo". Under it: "30 minutes with Omar or Mohammed, the founders. [On a call or at your office.]" Second door as a text link: "See a sample evening report (PDF)".
- **What is shown:** the product is the biggest thing. Desktop: text left, composition right inside 1366 x 768. The engineer's phone with today's report for Tower B, New Cairo (46 people, two work items, one delay, a photo) and behind it, slightly larger, the evening PDF it becomes. One motion: what the engineer typed in rough shorthand ("46 on site", "pump late 40 min") settles into clean report lines, typed text in ink at reduced weight and Klarable's formatting in full ink (benchmarks via BRIEF section 9 idea 1, Granola's "black is you, grey is us"). Then "Sent 17:42" in mono, and the PDF slides to the front. Beneath both, a short wall strip standing at first paint; only today's Sky block is lowered and lands (BRIEF R5, D12). One block on the top course, awake, eyes on the phone (BRIEF R3, rule 36). Settled by about 600 ms after the text, then still.
- **Phone composition (375 x 667):** header 56 px; H1 at 40 px on three lines, about 140 px; definition line about 48 px; sub about 48 px; button 48 px with its bottom edge above 550 px; microcopy 20 px; the top of the phone mock peeks in below (no false floor). The wall strip and block sit under the phone, not above the H1 (conversion s3 row 12).
- **Date:** the sample report shows today's date, server-rendered in Africa/Cairo with daily revalidation (BRIEF R14). Under the mock, small: "Sample company and invented data."
- **Branding:** a white, calm, exact first screen in a category of dark heroes and orange buttons (BRIEF 4.2 point 8). The block is the one surprise and the only thing alive. The wordmark and the craft say "company"; the words say "Klarable Field".
- **Communicating:** category ("daily site report app"), buyer ("construction and contracting companies"), place ("Egypt"), product name, output ("PDF every evening") and next step are all above the fold in plain text. The definition line is a quotable span under 150 characters for assistants (BRIEF rule 3).

### 1b. Fit strip (directly under the hero, part of the same screen band on desktop)

- **Job:** tell the right buyer "this is for you" and the wrong one "this is not", before he scrolls a mile to find out.
- **Visitor question:** "Is this for a company like mine, or for giants?"
- **Doubts:** D03, D16 (founder line).
- **Evidence:** buyers s5.1 rule 2 ("Who it's for" in the first screen or right after, u5 O14); competitors s8 item 1 and item 8; benchmarks s5 row 1b (G23 hero pattern); NN/g About Us on transparency (fetched). A qualifying line also protects two founders' calendars.
- **Copy (draft, three short lines in one row on desktop, stacked on phone):**
  - "For contracting, MEP, facades and aluminium, finishing and equipment rental companies with [2 to 20] active sites."
  - "Your engineers use the phones they already have. [No training day needed.]" (`CONFIRM`)
  - "Built by Omar Sadek and Mohammed Shoukry, in Cairo. You'll talk to us."
- **What is shown:** text only, ink on white, one hairline above. Optionally four tiny trade line icons from the brand's 16-icon grid (FINAL.md), never as decoration without a label.
- **CTA:** none (the hero button is a thumb away).
- **Branding:** quiet confidence: a company that says who it is not for reads as expert.
- **Communicating:** adds the trade nouns Google and assistants map to the query ("MEP", "facades", "equipment rental") once, honestly.

### 2. The mess, then one page

- **Job:** name the status quo without contempt and show the one change.
- **Visitor question:** "Is this mess normal? Why change from WhatsApp?"
- **Doubts:** D04.
- **Evidence:** BRIEF rule 10 (never lead with WhatsApp; Opteam owns that hook); buyers s6 idea 2; competitors s8 items 2 and 3; taste s5 rank 7; art s4.2 row 2 (paper still life). No statistic (rule 18).
- **H2:** "Today, the site's day lives in five places."
- **Sub:** "A WhatsApp group, voice notes, photos with no date, a sheet written at night, and the engineer's memory. Klarable puts the day in one signed report."
- **Line under the art:** "Keep WhatsApp for talking. Keep the record in Klarable."
- **What is shown:** the one full-width rhythm break on the page. Desktop: a real photographed still life on white (a carbon-copy site diary with invented lines such as "pour slab B3 tomorrow, 7 am", a phone with a generic chat full of photos, an Excel printout), and to its right one clean page of the report. One gesture on entry: the pile's five labels collapse into one line on the page, once (BRIEF section 9 idea 7). No WhatsApp logo or green; generic chat UI only. Credited in a mono caption. Phone: the still life stacks above the page. Option B art (BRIEF 10): the 1846 account book of hours as a single plate here with the line "People have always written down the day." only if Omar says yes (D8).
- **Optional second beat (text, no art, 5 rows):** the Today / With Klarable Field table from conversion s6, as real HTML. Rows: where the day lives; when the owner sees it; same format every day; finding a report from March; who signed it. Drop "proof in a dispute" here; that belongs in section 7.
- **CTA:** none.
- **Branding:** the only place real photography carries the page; it shows that the brand looks at real sites, not stock.
- **Communicating:** the synonyms land here once in a caption-sized sentence: "Also called a site diary, a daily log or a DPR." (SEO rule 8.)

### 3. One day, one report, five readers

- **Job:** show how it works in time, and settle the engineer's doubts in his own words.
- **Visitor question:** "Does it work like that on a real site? Will my engineers use it?"
- **Doubts:** D05, D06; partly D09 and D10 by foreshadowing.
- **Evidence:** BRIEF rule 5; buyers s4 (five seats) and the spine "2 pm, evening, next morning, the 28th"; Gartner consensus finding (conversion s2 rank 14); Méndez and Such CHI 2026 (scrollytelling raises engagement, not comprehension) and NN/g Scrolljacking 101, so native scroll and every beat readable as a still (rule 28).
- **H2:** "Your engineer fills in one report, on site, during the day."
- **Sub:** "The same report then reaches everyone who needs it."
- **Beats (each a short heading-level line plus one sentence, H3s):**
  1. "2 pm. The site engineer adds the slab pour." He adds people by trade, the work done, two photos, one delay. [Yesterday's manpower copied in one tap.] (`CONFIRM`) Privacy line at the photo: "Photos go to your company's account only."
  2. "Before he leaves. He signs and sends." His name goes on the report. "We record the work, not the people. No location tracking." (`CONFIRM`; this line answers D06 at the moment it arises, conversion s4.3 rule 29.)
  3. "Evening. The owner reads one PDF per site."
  4. "Next morning. The consultant has it." [If sharing to outside readers ships: "No account needed to read it."]
  5. "The 28th. The technical office finds the day." [Search and export, only if built; otherwise "Every day is kept, by date and site."]
- **What is shown:** a sticky rail of the report's parts (Manpower, Equipment, Work done, Photos, Issues, Tomorrow, Signature) beside the live phone; as each beat scrolls past, the active part goes ink and the phone fills that part. Native scroll, no pin in v1 (BRIEF R6; D11 asks whether one short pin is wanted at all, and this is the only candidate). Phone: the rail becomes a stack of five still frames with captions, tap to advance. A small line diagram after beat 5: engineer, then PM, then owner, with consultant and main contractor as side branches (buyers s6 idea 4); a subcontractor line under it: "Report to your main contractor the same evening."
- **CTA:** none. The next section is the payoff.
- **Branding:** the craft showpiece in the middle of the page: drawing-sheet precision, hairlines, mono timestamps.
- **Communicating:** the field list appears as plain text in the rail, so the page names every part of a daily site report in the trade's words. Crew: none, or one small state at "Sent" only if it reads as the part (taste s5.1).

### 4. Try it

- **Job:** let the visitor check the claim himself, in 40 seconds, with no call.
- **Visitor question:** "Can I see it myself? Is it really that short?"
- **Doubts:** D07, D05 (proof by doing), D02.
- **Evidence:** Gartner rep-free preference (BRIEF rule 21); Tversky et al. 2002 on interactivity; Trunk Tools' "Try it" (competitors s6 item 3); the live four-step phone is a keeper (BRIEF section 6 "Keep").
- **H2:** "Fill in a sample report yourself."
- **Sub:** "Tap through a day on Tower B. The PDF beside it updates as you go."
- **What is shown:** phone and PDF side by side (desktop), PDF below on phone. Four steps: people, work done, a photo, sign. Every tap updates the PDF in place. On "Send": the one Sent celebration on the page: the block on the top course does its one full reaction, today's course is laid, "Report sent. 17:42" in mono (BRIEF section 9 idea 3, rule 36). Reset link. Below: a 45 to 60 second real screen recording, poster image, click to play, captions, no sound by default (conversion s3 row 15). Method note under both: "Sample company and invented data. Times are illustrative."
- **CTA (placement 2):** "Book a 30-minute demo", centred on its own row. Microcopy: "See it with one of your own sites."
- **Branding:** play lives in response, not decoration (BRIEF line 10). This is where the crew earns its place.
- **Communicating:** the visitor learns the product by using it; the steps and their order are also in plain HTML for crawlers. INP under 200 ms on a throttled mid-range Android (rule 38).

### 5. The evening PDF

- **Job:** show the deliverable the owner pays for, full size, and let him take it.
- **Visitor question:** "What do I actually get every evening? Will my consultant accept it?"
- **Doubts:** D08, D09.
- **Evidence:** BRIEF rule 12 (excellent, ungated, shareable sample); reviewers' strongest praise is the report that makes them "look professional" (competitors s6 item 1, k6); owners forward to partners (Software Advice via CMAA); drawing-style callouts (BRIEF section 9 idea 4, Interfaces' redline hero).
- **H2:** "Every evening, one signed PDF per site."
- **Sub:** "Who worked, what got done, what stopped work, with photos and your engineer's signature."
- **What is shown:** the PDF of Tower B, New Cairo, full size and readable, rendered as HTML (never an image, SEO rule 11). Drawing-style mono callouts on 1 px leaders: "Manpower 46 on site", "Delay logged, still open", "Photos keep their time" (`CONFIRM`), "Signed by the site engineer", "Page 1 of 3". The report seal pressed once, if approved (BRIEF R17). Beside it, the field list as plain text: manpower, equipment, work done, photos, issues, tomorrow's plan, signature. One line for D09: "[Your logo and project details on every page.]" or "[Bring your consultant's template to the demo.]" (pick the true one, buyers s8). One line for outside readers: "Your client or consultant can get it too. You choose who."
- **CTA (placement 3):** "Book a 30-minute demo". Below it, text links: "Download the sample (PDF)" and "Send it to your partner" (Web Share API; falls back to copy link). The sample lives at `klarable.com/sample` with its own OG card.
- **Branding:** the PDF is the most crafted object on the page; it is the brand's real product and its honest substitute for logos.
- **Communicating:** "daily site report" appears in this section's alt text, file name (`klarable-field-sample-daily-site-report.pdf`) and caption. The PDF has a real text layer.

### 6. Before anyone asks

- **Job:** show the owner his evening: every site in one view, and what happens when one is late.
- **Visitor question:** "Can I see all my sites at once? What if a site doesn't send?"
- **Doubts:** D10.
- **Evidence:** taste s5 rank 4 and t3 ("the best moment on the current page"); BRIEF R4 (no faces inside the owner panel); approved line in FINAL.md; the line "Before anyone asks." is a test line (BRIEF 5.4), so a plain sentence carries the meaning.
- **H2 (approved line):** "Before anyone asks."
- **Plain line under it:** "See which sites have sent today's report, and remind the one that hasn't."
- **What is shown:** the owner's evening panel with the sample sites from `sample.ts`: Tower B, Villa 12, Clinic fit-out sent, with people and photo counts; Warehouse 3, Sokhna shown as a coral dashed hole labelled "Not sent yet"; "3 of 4 sites sent" (Egypt sites only, so the count is honest for one country's week). A "Remind" button: press it, one block outside the panel reacts, the hole fills and lands Sky. Only if Remind is a real feature (`CONFIRM`); otherwise the panel is still and the line reads "See which sites have sent today's report."
- **CTA:** none.
- **Branding:** the second, smaller crew moment, outside the data, never on it (FINAL.md).
- **Communicating:** speaks to the owner's personal value, "no surprises" (Google/CEB via conversion s2 rank 15).

### 7. Built one day at a time (the record)

- **Job:** connect the daily report to money, calmly, without a legal claim.
- **Visitor question:** "Why does a daily record matter? What happens a year from now?"
- **Doubts:** D11.
- **Evidence:** SCL Delay and Disruption Protocol on contemporaneous records; *Walter Lilly v Mackay* [2012] EWHC 1773; Egyptian delay studies ranking payment delay first (Abd El-Razek 2008; Marzouk and El-Rasas 2014) (all via BRIEF rule 9 and buyers truths 1 and 2). Legal limits from rule 19.
- **H2 (approved line):** "Built one day at a time."
- **Plain line:** "Every report is kept, dated and easy to find. Written today. There when it matters."
- **Body (only true lines, each `CONFIRM`):** "Every report is dated, signed by your engineer and stamped with the time it was sent." "Once a report is signed, any edit is saved as a new version, with who and when." "Your monthly payment claim, backed by every day's report." [only if the roll-up exists]
- **What is shown:** the wall of days: one block per sent report for Tower B, laid bottom up in running bond, today the one Sky block, a missed day a coral dashed hole. The wall is laid course by course on entry, the one sequence allowed on the page because it is the content (BRIEF R5). If find-any-day ships: tap a block to open that day's report beside the wall. Otherwise the wall is still and labelled "Sample: 214 days of reports".
- **CTA:** none.
- **Branding:** the brand's own explainer made literal; nobody in construction software has it (BRIEF section 9 idea 2).
- **Communicating:** the H2 is a slogan, so the plain line carries "report", "dated", "find". Never "evidence", "litigation" or "court" here (rule 9).

### 8. How it starts, and how pricing works

- **Job:** remove the cost and risk of trying, and say how the price works, in the open.
- **Visitor question:** "What does it cost me to try? What does it cost? What happens after I book?"
- **Doubts:** D12, D16, D05 (we set it up).
- **Evidence:** NN/g State the Price ("evasive and untrustworthy" when hidden, BRIEF rule 25); 9 of 16 regional SMB tools show a number and nobody prices per site (g15); fear of a wrong choice and "no decision" (Dixon and McKenna, BRIEF rule 26); NN/g accordions (fetched): pricing is content most visitors need, so it is open, not collapsed; assistants fill pricing silence with competitors' prices (Profound via BRIEF R9).
- **H2:** "Start with one site. Pricing is per site, everyone included." [if the unit is adopted, P1]
- **Left: three steps (H3s, with durations you keep):**
  1. "Book 30 minutes." "A founder confirms the same working day. Bring your site engineer."
  2. "We set up one site with your team." "[On site], on your engineers' own phones."
  3. "Use it for about 30 days, then decide." "Leave any time with every report."
- **Right: "How pricing works" (open by default, plain server HTML):**
  - "One price per active site, per month." [P1]
  - "Everyone on the site is included. People who only read reports never pay."
  - "Priced in Egyptian pounds, before 14% VAT." [accountant confirms]
  - "No setup fee. Monthly. Stop any month."
  - "[Founding price: EGP X per site a month, fixed for 12 months.]" Or the floor: "You get the price in writing [the same working day] after the demo."
- **Risk line above the CTA:** "One site first. Leave any time with every report." (At most two offers, identical everywhere, no asterisks, never "risk-free".)
- **CTA (placement 4):** "Book a 30-minute demo".
- **Branding:** calm type, no crew, no art (crew never near money, FINAL.md). Precision as character.
- **Communicating:** units and currency in words so assistants can read them (conversion s4.4 rule 34). This block is the source for the `llms.txt` pricing paragraph and FAQ item 1.

### 9. Your records, and the two people behind Klarable

- **Job:** answer data and lock-in plainly, then show the founders as real people, then say "new" once as a benefit.
- **Visitor question:** "Where does my data go? Can I leave? Who are you? Will you vanish?"
- **Doubts:** D13, D14.
- **Evidence:** data security as the top MENA barrier (Procore MENA 2023 via BRIEF rule 15); Egypt PDPL enforceable since 1 Nov 2026; Stanford "show the people behind the site"; NN/g About Us and homepage guideline 10 "show photos of real people actually connected to the topic" (fetched); AI faces over-trusted then a scandal (Nightingale and Farid 2022); two-sided messages (O'Keefe, Eisend; Ein-Gar et al. 2012) via rule 16.
- **H2:** "Your records stay yours. Two founders set up every company."
- **Part A, "Your records" (four or five lines, only true ones):**
  - "Your reports are yours. Export every report, photo and PDF any time, free." (`CONFIRM`)
  - "Each company's records are kept apart. Only people you add can see them." (multi-tenant by design, `CONFIRM` wording)
  - "We record the work, not the people. No location tracking." (`CONFIRM`)
  - "Stored on [provider] in [region]." (L1)
  - "If you stop paying, you can still read and export everything." (`CONFIRM`)
  - Link: "How we look after your data" to `/security`, with "in place today" and "planned" columns.
- **Part B, founders:** two real photos on a site or in an office (never studio grey, stock or AI). "Omar Sadek, product and engineering. He builds the app and reads every message about it." "Mohammed Shoukry, customers. He meets each new company and sets up the first site with your engineers." (`CONFIRM`) LinkedIn links. Optional: their scanned real signatures as the sign-off (BRIEF section 9 idea 16).
- **Part C, the one admission:** "Klarable is new. So the founders set up every company themselves, and what you tell us decides what we build next."
- **No origin line** about the two contracting companies until the code transfer is signed and Omar approves anonymous wording (BRIEF R18; `klarable/CLAUDE.md`).
- **CTA:** none. The FAQ and close follow at once.
- **Branding:** real people and plain rules are the reputation; Option C's engraved tool plate may sit beside the founders if commissioned.
- **Communicating:** founders named in text with roles (entity for Google and assistants, SEO rule 10); "Cairo" stated.

### 10. Questions owners ask us

- **Job:** catch the leftover doubts in the buyer's own words, and give assistants quotable answers.
- **Visitor question:** "What about my specific worry?"
- **Doubts:** leftovers, echoes of D04, D06, D09, D12, D13, D14.
- **Evidence:** NN/g FAQs (fetched): real questions in visitors' words, written for the problem; NN/g accordions: collapse when users need only a few answers; FAQ rich result gone since 7 May 2026 (BRIEF section 0), so this is for people and assistants, not snippets.
- **H2:** "Questions owners ask us."
- **Items (`<details>` with `id`s, first two open, each answer opens with a self-contained sentence under 150 characters):**
  1. How much does Klarable Field cost? (open)
  2. How do we start? (open)
  3. Who fills in the report, and how long does it take? [time only once measured]
  4. Who gets the report? Do our clients or consultants need an account?
  5. We already use WhatsApp. Why change?
  6. Where is our data, and is it ours?
  7. Klarable is new. Why trust it?
  8. Does it work without signal? [only the true answer]
  Held for `/field` until true or asked often: Arabic input, consultant formats, Odoo or Primavera, Excel, mid-project start, photo timestamps, claims and disputes (careful answer in buyers s8).
- **Rule:** after the first 20 demo calls, rewrite the questions in the words buyers actually used (NN/g: "echo the real concerns people contact you about").
- **CTA (placement 5):** "Book a 30-minute demo". Under it: "Questions first? Email us at contact@klarable.com" (full address, copy button).
- **Branding:** none; calm text.
- **Communicating:** FAQPage JSON-LD generated from the same list once wording is final.

### 11. Close

- **Job:** ask once more, warmly, with the faces of who he will meet and the two lines that remove the last risk.
- **Visitor question:** "Who will I meet? What am I signing up for?"
- **Doubts:** D14, D16, D12 (echo).
- **Evidence:** conversion s5 row 11; BRIEF section 8 row 11; benchmarks s5 row 10 (end where you began, Ramp and Mercury echo).
- **H2 (largest heading after the H1, centred):** "See it on your own sites in 30 minutes."
- **Lines:** "One site first. Leave any time with every report." "Priced per active site, in pounds. Everyone included." [P1]
- **What is shown:** the two founders' small round photos beside the button; the wall complete with today's Sky block in place; the block asleep on the top course (site closed). Still by default; if Omar wants life, the last block is lowered once when the close enters view, then stops (BRIEF section 10, footer).
- **CTA (placement 6):** "Book a 30-minute demo", the biggest button on the page. Text links under it: "See a sample evening report (PDF)" and "Send this page to your partner".
- **Branding:** end at rest, where the hero began. The close band and the footer are one family (taste checklist).
- **Communicating:** repeats the promise in one line; nothing new.

### Footer

- **Job:** prove this is a registered, reachable company, and hand off to useful pages.
- **Doubts:** D15.
- **Contents, muted and slim on phones:**
  - Column 1: "Klarable Field" (link `/field`), "Sample evening report" (`/sample`), "Book a demo" (`/demo`), "Free daily site report template" (`/daily-site-report-template`, when live).
  - Column 2: "Guides" (when live), "About" (`/about`), "Security" (`/security`), "What we shipped" (`/changelog`, when live).
  - Column 3: contact@klarable.com, [+20 phone when staffed], "Cairo, Egypt", LinkedIn (only when the page exists).
  - Growth line, one sentence, no links to empty pages: "Klarable makes operations software for construction, contracting and trading companies. Field is the first product. Egypt first, then the Gulf."
  - Legal line: [legal name and form], [commercial registration number], [tax card number], [street address, Cairo]; Privacy (English and Arabic), Terms; "Last updated [date]".
  - Last: the full-width Section wordmark in ink on white (BRIEF section 9 idea 17).
- **Evidence:** BRIEF rule 14; NN/g homepage guideline 3 ("group all corporate information in one distinct area"); PDPL Arabic notice requirement.
- **Branding:** the wordmark as the final image is the company brand's signature.
- **Communicating:** "operations software" lives here and in schema, not in the H1 (BRIEF R15). The growth line lets assistants answer "what else does Klarable make" truthfully.

---

## 5. How the page shows Klarable will grow, without diluting Field

The research is clear that the words must sell Field (BRIEF R15; NN/g: specifics beat abstractions). But Omar's brand is the company. This plan shows growth in five quiet places only:

1. The wordmark is "Klarable"; the product lockup is "Klarable Field" (FINAL.md). The header uses the wordmark; the hero names Field in the definition line.
2. The footer growth line (above).
3. `/about` tells the company story: what Klarable is for, the three products planned, the founders, Cairo.
4. Schema: `Organization` with `knowsAbout` and a `SoftwareApplication` for Field only. No stubs for CRM or Office until they exist.
5. URL structure: `/field` is the product page, which leaves room for `/crm` and `/office` later. The old v1 `/crm` and `/office` links stay removed (BRIEF section 6 "Drop").

Never: a product switcher in the nav, "coming soon" cards, a waitlist, or "one platform" language (rule 7).

---

## 6. SEO and AI-assistant structure

### 6.1 Head

- **Title:** `Klarable: daily site report app for construction companies` (58 characters). Company name first, then the job (NN/g homepage guideline 2; Google title links).
- **Meta description:** "Site engineers send the day's report from their phone. The owner gets a clean PDF every evening and every site on one screen. Egypt first, then the Gulf."
- **OG:** `og:title` equals the title; `og:description` equals the meta; `og:url`, `og:type` "website", `og:site_name` "Klarable", `og:locale` "en". OG image 1200 x 630: the evening PDF on white with the wordmark and the H1 as live type, designed to read at WhatsApp thumbnail size. Test by sending the URL in WhatsApp on Android and iPhone (buyers s5.5).
- **Canonical:** self-referencing, set per page by `pageMeta()`, never in the root layout.
- `<html lang="en">`; no hreflang until Arabic pages exist.

### 6.2 H1 and definition

- **H1:** "Every site's daily report, on your phone by evening." (one H1 only; build check).
- **First paragraph:** "Klarable Field is a daily site report app for construction and contracting companies in Egypt."

### 6.3 H2 list (read alone, it tells the whole story)

1. Today, the site's day lives in five places.
2. Your engineer fills in one report, on site, during the day.
3. Fill in a sample report yourself.
4. Every evening, one signed PDF per site.
5. Before anyone asks.
6. Built one day at a time.
7. Start with one site. Pricing is per site, everyone included.
8. Your records stay yours. Two founders set up every company.
9. Questions owners ask us.
10. See it on your own sites in 30 minutes.

Keyword H2: "Every evening, one signed PDF per site." carries "PDF" and the job; the phrase "daily site report" sits in the H1 area and in H2 2's sub. If Omar wants an exact keyword H2 (SEO rule 7), change H2 2 to "A daily site report your engineer fills in on site." Slogan H2s 5 and 6 each have a plain sentence directly under them (BRIEF R11).

H3s: the five beats in section 3, the three steps in section 8, the FAQ questions (as `<summary>` text, not headings, to keep the outline clean).

### 6.4 Section anchors

`#how-it-works` (section 3), `#try-it` (4), `#sample` (5), `#pricing` (8), `#your-records` (9), `#questions` (10), and each FAQ item (`#cost`, `#start`, `#who-fills`, `#who-gets`, `#whatsapp`, `#data`, `#new`, `#signal`). Assistants and WhatsApp messages can deep-link to one answer.

### 6.5 Structured data (one `@graph` on `/`, built from `entity.ts`)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://klarable.com/#website",
      "name": "Klarable",
      "url": "https://klarable.com/",
      "publisher": { "@id": "https://klarable.com/#org" }
    },
    {
      "@type": "Organization",
      "@id": "https://klarable.com/#org",
      "name": "Klarable",
      "url": "https://klarable.com/",
      "logo": "https://klarable.com/logo-512.png",
      "email": "contact@klarable.com",
      "address": { "@type": "PostalAddress", "addressLocality": "Cairo", "addressCountry": "EG" },
      "areaServed": { "@type": "Country", "name": "Egypt" },
      "knowsAbout": ["daily site reports", "site diaries", "construction site records"],
      "founder": [
        { "@type": "Person", "name": "Omar Sadek", "jobTitle": "Product and engineering" },
        { "@type": "Person", "name": "Mohammed Shoukry", "jobTitle": "Customers" }
      ],
      "contactPoint": { "@type": "ContactPoint", "contactType": "sales", "email": "contact@klarable.com", "availableLanguage": ["en", "ar"] }
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://klarable.com/field#app",
      "name": "Klarable Field",
      "applicationCategory": "BusinessApplication",
      "description": "A daily site report app for construction and contracting companies in Egypt.",
      "publisher": { "@id": "https://klarable.com/#org" },
      "url": "https://klarable.com/field"
    },
    {
      "@type": "WebPage",
      "@id": "https://klarable.com/#webpage",
      "url": "https://klarable.com/",
      "name": "Klarable: daily site report app for construction companies",
      "isPartOf": { "@id": "https://klarable.com/#website" },
      "about": { "@id": "https://klarable.com/field#app" }
    }
  ]
}
```

Notes: `availableLanguage` "ar" only if the founders answer in Arabic (they will, but confirm). No `operatingSystem` until D-runs. No `offers`, `aggregateRating` or `review`: Google requires price and a rating or review for the software app rich result (fetched today), so this node earns no rich result by design and exists for entity understanding. Add `sameAs` only for profiles that exist. `FAQPage` is added when the FAQ wording is final, generated from the same list. Never `LocalBusiness`, `SearchAction`, or any Klarna mention (BRIEF 7.3).

### 6.6 Other machine files

- `robots.txt`: one `User-agent: *` / `Allow: /` rule, AI crawlers included; sitemap line.
- `sitemap.xml`: hand-set `lastModified` per page.
- `llms.txt`: hand-written from the same record: what Klarable is, Field in one paragraph, who it is for and not for, how pricing works, how to book, founders, canonical URLs, "no public customers, reviews or prices yet", "last reviewed" date.
- Search Console Domain property, Bing Webmaster Tools, IndexNow (Omar, this week, BRIEF 7.4).

### 6.7 Internal links from the home page

Descriptive `<a href>` only: "free daily site report template" (`/daily-site-report-template`), "what goes into a daily site report" (`/guides/what-is-a-daily-site-report`), "everything Klarable Field does" (`/field`), "how we look after your data" (`/security`), "sample evening report" (`/sample`). Each link appears once.

---

## 7. Extra pages, ranked by what they do for booking

| Rank | URL | Job | Conversion role | When |
| --- | --- | --- | --- | --- |
| 1 | `/sample` | The sample evening PDF, viewable and downloadable, its own OG card | Rung 2 of the ladder; the forwardable object | Launch |
| 2 | `/demo` | The chooser as a page: what the 30 minutes contain, the three steps, the founders, reply times | Destination for footer, emails, LinkedIn, ads; works with no JavaScript | Launch |
| 3 | `/privacy` (English and Arabic), `/terms` | Legal | Launch blocker (PDPL) | Launch |
| 4 | `/security` | "In place today" and "planned", hosting provider and region, export, access rules | Removes D13 for careful buyers and Gulf procurement | Launch |
| 5 | `/field` | Everything Field does, only confirmed features, the held FAQ items, Drag the day or the other scroll explainer (BRIEF D28) | Depth for the PM and engineer; ranks for "daily site report app" | Launch, then grows |
| 6 | `/about` | Company story, founders, Cairo, the products planned, legal facts | D14 and D15 in depth; entity page for assistants | Launch |
| 7 | `/daily-site-report-template` | The reference format: Excel, PDF with text layer, Word, Sheets, every field explained, no email gate; bilingual PDF if Omar agrees | Top-of-funnel for PMs and engineers; soft CTA "Or let your engineers fill it on their phones" | Days 1 to 21 |
| 8 | `/guides/what-is-a-daily-site-report` | Definition, synonyms (site diary, daily log, DPR), field list, one table | Assistants quote it; links to the template and `/field` | Days 1 to 21 |
| 9 | `/guides/how-to-write-a-daily-site-report` | Numbered steps, an invented Egyptian sample site, FAQ at the end, Omar's byline | Captures engineers at the moment of need | Days 1 to 30 |
| 10 | `/compare/whatsapp-vs-daily-report-app` | Honest comparison in our words: "Keep WhatsApp for talking" | Removes D04 for the searcher | Days 22 to 45 |
| 11 | `/changelog` ("What we shipped") | Dated notes | Answers "will they vanish?" (Stanford: updated often) | When there are three real entries |
| 12 | `/credits` | Holder links for every photo and artwork | Required if any borrowed art ships | With art |
| Later | `/compare/daily-site-report-apps`, one Gulf page with real Gulf content, `/ar` template page, the original study "How Egyptian sites write the daily report" | | | When real |

Never: city or country doorway pages, one page per format word, thin AI-written pages at volume (Google spam policies, BRIEF 7.5).

---

## 8. Crew and art budget across the page

| Section | Art role | Crew |
| --- | --- | --- |
| 1 Hero | Lead: product plus short wall | One block, awake, eyes on the phone |
| 1b Fit strip | None | None |
| 2 The mess | Lead: real photographed still life; the one full-width break | None |
| 3 One day | Ground: hairline drawing sheet behind live UI | None, or one state at "Sent" |
| 4 Try it | Product | The one Sent celebration |
| 5 Evening PDF | Product, seal pressed once | None |
| 6 Before anyone asks | Product | One block outside the panel reacts to Remind |
| 7 The record | Lead: the wall of days | None on laid blocks |
| 8 Pricing | None | None |
| 9 Records and founders | Real founder photos; optional engraved plate | None |
| 10 FAQ | None | None |
| 11 Close | Lead: the wall complete | Block asleep |

Four crew moments, one at a time, each tied to a state (BRIEF rule 36). Art option A by default; B's single plate in section 2 only on Omar's yes (D8).

---

## 9. Measurement, wired to the ledger

Every doubt in section 2 gets a signal, so we learn which doubt costs bookings.

| Signal | Event | Tells us |
| --- | --- | --- |
| Hero reach and chooser opens from `hero` | `cta_open{source}` | Whether the first screen alone converts |
| Sample PDF opens and downloads | `sample_open`, `sample_download` | D08 strength; rung 2 |
| Try-it completions | `try_complete` | D05 and D07 |
| Share taps | `share{source}` | Consensus behaviour (rung 4); new hypothesis |
| Pricing block in view for 5 seconds | `pricing_view` | D12 |
| FAQ items opened, by id | `faq_open{id}` | Which leftover doubt is biggest; reorder quarterly |
| Booking question answers | company type, active sites | Whether the fit strip attracts the right firms |
| Lead questions | "What almost stopped you from booking?" | The doubt we did not answer |
| Weekly | time to first reply | The number to watch most (BRIEF section 14) |

No A/B tests until about 500 conversions a month. Before launch: the 15-person five-second test with Egyptian owners and PMs (bar: 12 of 15 say "daily site reports" unprompted), a headings-only read-aloud to an Arabic-first reader, and a first-click test where we expect "See a sample evening report" or the product (BRIEF 13.2). Move or cut any section reached by under 30% of visitors that drives no clicks.

---

## 10. What this plan changes or adds to the BRIEF blueprint

The order matches BRIEF section 8 because the evidence converges on it. This plan adds:

1. **The objection ledger** as the design rule: each section must own a doubt, which is how future additions get judged.
2. **The fit strip (1b)** under the hero: who it is for, one true reassurance, the founder line. The BRIEF blueprint has no explicit "who it's for" moment, though buyers s5.1 asks for it in the first screen or right after.
3. **"Pricing" in the nav** from the first second, and pricing before founders, so the desk buyer never feels the price is hidden.
4. **The share rung**: "Send it to your partner" after the PDF and at the close, measured, to serve the buying group on WhatsApp.
5. **The chooser line "Bring your site engineer, and tell us about one real site"**, which turns the demo into a fit check and pre-empts the engineer veto.
6. **A dated "what happens after you book"** promise repeated in section 8, the chooser, the confirmation email and `/demo`.
7. **A verified schema note**: the Field `SoftwareApplication` node can never earn a rich result without a price and reviews, so it is an entity stub by design.
8. **Section anchors per FAQ item**, so a founder can answer a WhatsApp question with a deep link.

---

## 11. Decisions this plan needs (defaults in brackets)

- P1 pricing unit and disclosure [per active site, everyone included; "how pricing works" at minimum].
- P2 pilot and risk offers [one site, about 30 days; leave any time with every report].
- The size band in the fit strip [2 to 20 active sites].
- Office visits in the microcopy [off until confirmed].
- Remind as a real feature [panel still and line changed if not].
- Find any day [wall still if not].
- Share rung [yes, Web Share API with copy-link fallback].
- Keyword H2 swap in section 3 [keep current; swap if Omar prefers the exact phrase].
- Art option [A; B's single plate in section 2 only on yes].
- One short pin in section 3 [no pin in v1].
- Every `CONFIRM` line in sections 1b, 3, 5, 7, 9 [off until cleared].

---

## Sources

Internal: `docs/landing/BRIEF.md`; `docs/landing/synthesis/conversion.md`, `buyers.md`, `competitors.md`, `taste.md`, `benchmarks.md`, `art.md`, `seo.md`; `brand/FINAL.md`; `apps/website/src/lib/sample.ts`, `copy.ts`; `klarable/CLAUDE.md`.

Fetched for this plan (4 Dec 2026):
- Google Search Central, Software app structured data: https://developers.google.com/search/docs/appearance/structured-data/software-app
- NN/g, Top 10 Guidelines for Homepage Usability: https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/
- NN/g, About Us information on websites: https://www.nngroup.com/articles/about-us-information-on-websites/
- NN/g, FAQs still deliver value: https://www.nngroup.com/articles/faqs-deliver-value/
- NN/g, Accordions on desktop: https://www.nngroup.com/articles/accordions-on-desktop/
- NN/g, Sticky headers: https://www.nngroup.com/articles/sticky-headers/

Carried from the BRIEF (see its section 16 for the full list): NN/g dwell time, scrolling and attention, Tagline Blues, State the Price, Scrolljacking 101; Lindgaard 2006; Tuch 2012; Gartner rep-free and buying-group research; Chili Piper mid-market benchmark; HBR 2011 and 2022; Conversion Rate Experts on StatusCake; Tversky et al. 2002; Höffler and Leutner 2007; Méndez and Such CHI 2026; SCL Delay and Disruption Protocol; *Walter Lilly v Mackay*; Procore How We Build Now MENA 2023; A&O Shearman on Egypt PDPL; Google Search Central title links, site names, Organization data, JavaScript SEO, spam policies.

Limit: the shared web-search budget was used up before this track, so no new searches ran. New evidence above comes from direct fetches of known primary pages.
