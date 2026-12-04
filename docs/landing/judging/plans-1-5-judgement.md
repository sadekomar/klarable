# Judging plans 1 to 5 as a cold visitor

Written 4 Dec 2026. All five plans read in full (plan-1 to plan-5 in `docs/landing/plans/`).

The judge: the owner of an Egyptian contracting company with six sites. He typed "daily site report app" or "تقرير يومي للموقع" plus "app" into Google on his Samsung, tapped through, and gives the page 10 seconds before he goes back. He reads English but thinks in Arabic. He has never heard of Klarable, he has been sold software before, and he is wary of anything that looks like a toy.

Scores run from 1 to 10. A 10 means nothing better could be built with what we have. Scores are harsh on purpose.

## 0. The headline verdict

1. **The five plans are one plan with five coats of paint.** Every one keeps the same H1 ("Every site's daily report, on your phone by evening."), the same definition line, the same CTA label, the same title tag, the same JSON-LD, and nearly the same order of ten sections. That is because they all come from the same BRIEF. **For the 10-second visitor they are nearly identical, so the 10-second test cannot pick a winner. The differences that matter are below the fold, in what each plan adds or risks.**
2. **The shared hero is good.** It names the job, the buyer, the country, the product and the next step in about 40 words of plain HTML. NN/g says the first 10 seconds decide whether people stay, and a page has to "communicate your value proposition within 10 seconds" (https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/, fetched today, Strong). The shared hero does that.
3. **The shared hero has three weak spots that no plan fixes:**
   - **On a phone, the 10 seconds are all text.** Every plan stacks the H1 (three lines at 40 px), the definition line, a second line, the button and the microcopy, and lets the product only "peek in" under the fold. So the phone visitor gets the claim but not the proof or the craft. The branding goal is mostly met on desktop. That inverts the market: Statcounter Nov 2026 puts Egypt at 63.7% mobile (via `research/buyers/g4`). **Fix to graft:** a small, readable evening-PDF thumbnail (page one, a few key fields legible) inside the first 667 px on phones, next to or right above the button, with one line of copy cut to make room.
   - **"On your phone by evening" mixes up the two phones.** The engineer fills it in on *his* phone and the owner gets it on *his*. A skimming owner reads "on your phone" and may think he has to type. The second line clears it up, but only if he reads it. Worth testing a clearer H1 variant in the five-second test, for example "Every site's daily report, in your hands by evening."
   - **WhatsApp is pushed to "phase 2" in every plan.** BRIEF R19 holds it back until a company +20 number is staffed. For an Egyptian owner, a calendar picker and an email address are the two most foreign ways to start a conversation. 7 of 19 regional vendors sell on WhatsApp (BRIEF rule 22). A staffed WhatsApp Business number costs one SIM and a founder's attention. **This is the biggest conversion leak common to all five plans. Get the number staffed before launch, not after.**
4. **Every plan stands on unbuilt features.** Remind, find any day, photo timestamps, locked versions, no-account PDF delivery, roles, offline sending, even the evening PDF itself carry `CONFIRM` or [if true]. Each plan has an honest fallback, which is right. But the fallback page is much thinner than the page in the plan, and no plan sketches what launch-day actually looks like with every unconfirmed feature removed. **Before choosing, write the "everything unconfirmed removed" version of the winner and judge that.**
5. **Recommendation:** build on **plan 1's spine (the objection ledger and CTA logic) with plan 3's machine layer**. Then add plan 2's single sample day and photo series, plan 4's still-first demo contract and its cheapest two demos, and plan 5's week ribbon and brand linkage test. Leave plan 5's "Meet the crew" band and progress course off the home page, and keep plan 4's full Drag the day dial on `/field`.

## 1. Scores

| Plan | Clarity | Conversion | Branding | SEO and AI | Feasibility | Mean |
| --- | --- | --- | --- | --- | --- | --- |
| 1 Conversion-first | 8 | 8.5 | 6.5 | 7.5 | 7 | 7.5 |
| 2 Story-first | 7.5 | 7 | 8 | 7 | 6 | 7.1 |
| 3 Search-and-trust-first | 8.5 | 7.5 | 5.5 | 9 | 8 | 7.7 |
| 4 Demonstration-first | 7 | 7 | 8.5 | 7.5 | 4.5 | 6.9 |
| 5 Brand-first | 6.5 | 6 | 7.5 | 7 | 5 | 6.4 |

Plan 3 has the best mean but the weakest branding. Plan 1 converts best. Plan 4 has the most craft and is the hardest to ship. Plan 5 takes the biggest risk with the cold owner.

## 2. Plan by plan

### Plan 1: conversion-first

**What works**
- **The objection ledger (D01 to D16) is the best design tool in any plan.** Every section has to own a doubt or go. It gives a rule for cutting sections later. Graft it.
- **The fit strip (1b) directly under the hero:** trade nouns ("MEP, facades and aluminium, finishing, equipment rental"), a site-count band and "You'll talk to us." That answers "is this for Procore-size firms?" inside the first scroll, where the 10-second owner might actually see it.
- **Pricing sits in the nav and comes before the founders.** "Pricing" is visible from the first second.
- **The chooser line "Bring your site engineer, and tell us about one real site"** turns the demo into a fit check and gets ahead of the engineer veto. It costs nothing. Graft it.
- **The share rung ("Send this page to your partner", Web Share API)** fits an owner who decides with a partner on WhatsApp.
- **Measurement is wired to the doubts** (`faq_open{id}`, `pricing_view`, the question "What almost stopped you from booking?").
- **It checked Google's software app rule itself:** the rich result needs `offers.price` plus a rating or review, so the node is only an entity stub.

**What fails**
- **The branding is the thinnest after plan 3's.** The plan is a sales argument. Art and crew sit in a table at the end, and nothing in it would make the owner remember the page tomorrow.
- **Seven CTAs plus three "softer doors"** (sample, Try it, share) is a lot of asking on a 15-screen phone scroll. Each one can be defended, but together they read like a salesman. Cut it to five in-page placements.
- **It does not spot the sample-data mismatch.** It builds on `sample.ts` (46 people) while `copy.ts` says 17 and `data.ts` says 26. Plan 2 caught this.
- **H2 7, "Start with one site. Pricing is per site, everyone included."**, writes a pricing decision (P1) into a headline before anyone has made it.
- **The phone-hero numbers add up too tight.** Header 56, H1 140, definition 48, sub 48 and button 48, plus gaps, puts the button at the 550 px limit with little room for the second door and microcopy. Expect it to overflow on a 360 px Android at 110% system font. Test it.

**Scores:** clarity 8, conversion 8.5, branding 6.5, SEO/AI 7.5, feasibility 7.

### Plan 2: story-first ("one site, one day")

**What works**
- **The single sample day (`lib/sample-day.ts`), with a CI check against stray numbers.** This is the most important finding in the whole set. The live site shows 17, 26 and 46 people for the same Tower B. Stanford's guideline is "Avoid errors of all types, no matter how small" (via plan 3, F8). A sharp owner who notices three head counts will close the tab. Graft it in full, as plan 4 already does.
- **Local, believable detail:** Eng. Hany, Saeed the foreman, wind stopping the tower crane from 11:00 to 14:00, rebar arriving late, an Egyptian work week with Friday skipped, Egyptian sites only on the home page.
- **"Start at the end": the hero is the story's last frame**, so a visitor who never scrolls still has the promise.
- **The day clock lives inside the product's status bar, not in eyebrows.** It is clever and respects the no-eyebrow rule.
- **The one-day photo series is the best "10x" spend in any plan.** One real site shot across one day gives the rhythm band, the close, the OG image, LinkedIn posts and a guide.
- **The story comprehension test** (four of five people retell who writes it, when, who reads it and one later use) tests the angle itself, not just the hero.

**What fails**
- **"Before 7 am, yesterday is still in five places." is the worst H2 in the set.** It is a riddle, and an Arabic-first reader will stumble on it. Use the plain version, "Today, the site's day lives in five places."
- **Story pacing hurts the cold visitor.** Pricing does not arrive until section 8 of 10. The owner who wants "how much?" has to go through seven story beats or find the nav link. Plan 1's ledger order serves him better.
- **The full-width photo band between sections 2 and 3 is a dependency.** Until the shoot happens, it is a Wikimedia frame or nothing. The plan admits this, but most of its branding score depends on a shoot that has no date.
- **It gives four nav anchors and no phone menu on the home page.** Fine, but the sample report link it adds is already the hero's second door.
- **Its evidence for the angle is weak.** It cites van Laer 2014 but admits it never read the effect sizes, and it cites Méndez and Such, who found scrollytelling does *not* raise comprehension. The plan is honest about this, which is to its credit, but the evidence for story-first is mostly "Granola does it".

**Scores:** clarity 7.5, conversion 7, branding 8, SEO/AI 7, feasibility 6.

### Plan 3: search-and-trust-first

**What works**
- **The arrival table (A1 to A6)** is the only plan that starts from how people actually arrive: brand search after Mohammed, an AI answer, a category search, a template search, a WhatsApp forward, a procurement check. It ties each to what has to be true where they land.
- **The entity record (`entity.ts`)**, with the same words on every surface and a CI diff of title, H1 area, meta, `og:title`, `llms.txt` and the LinkedIn tagline. This is the strongest lever for "later recommended by AI assistants". It matches Microsoft's guidance that "consistent alignment between title, H1, and description improves... confidence signals for AI systems" (F1).
- **The lead-sentence rule:** each H2 is followed by a self-contained sentence under 150 characters that never starts with "it" or "this", and a script checks it. Cheap, checkable, and useful to people landing mid-page from a snippet (F4). Graft it.
- **"What goes into a daily site report" as a real section with a `<dl>` of fields**, merged with the evening PDF. It is the one home-page answer to the template seeker, and it links to the free format.
- **"Who it's for", including who it is *not* for:** "If you run one site and visit it every day, you may not need it." This is the most credible sentence in all five plans. Graft it.
- **A `/pricing` URL, "How did you hear about us?" in the chooser** (the only first-party count of AI referrals), **`WebSite.alternateName: ["klarable.com"]`** as a guard against the Klarna confusion, and **a visible "Last reviewed" date**.

**What fails**
- **Its branding score is low because the plan never tries.** The owner's evening is folded into step 3 of a list, so "Before anyone asks.", the best moment on the current page, loses its showpiece. The H2s are long and flat: "Today, a site's day is spread across WhatsApp groups, voice notes and a sheet written at night." is 17 words. On a phone that is a paragraph pretending to be a heading. The page will read as correct and forgettable.
- **`data-nosnippet` on sample mocks rests on an assumption it flags but then builds on.** I re-checked Google's robots meta page today: `data-nosnippet` is valid only on `span`, `div` and `section`, and the page says nothing about it covering AI Overviews or AI Mode. Only page-level `nosnippet` is said to cover them (https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag). It is still worth doing, because it is free and keeps classic snippets clean. But do not count on it to keep "46 people on site" out of AI answers. The visible "Sample company and invented data" caption does more.
- **Nav with About plus a phone menu** is reasonable, but "About" costs a slot that "Sample report" would use better for a cold owner.
- **"These are the questions contractors ask most"** is a claim with no calls behind it yet. The plan catches this in a bracket. Make sure the bracket survives copy editing.
- **"A sales app and a technical office app come next, under the same name"** contradicts `approved-copy.md` (plan 5 notes that no CRM or Office names are approved). Pick one rule.

**Scores:** clarity 8.5, conversion 7.5, branding 5.5, SEO/AI 9, feasibility 8.

### Plan 4: demonstration-first

**What works**
- **The demonstration contract, especially "still first, and the still teaches".** It is backed by Aisch (about 85% of NYT readers never pressed the button on a graphic) and by Google ("Google Search does not interact with your page"). This is the most useful engineering rule in the set: the server-rendered default state has to make the claim with no interaction. Graft it for every mock on the page, whatever plan wins.
- **"The step list is the control and the text":** one `<ol>` of buttons that serves keyboard, tap, screen reader and crawler. It is elegant and it settles the "facts only in animation" risk.
- **It gets WCAG 2.5.7 right:** keyboard alone does not satisfy the dragging rule, so every dial and slider needs a tap path, and the signature pad gets "type your name instead".
- **The "who sees what" panel** answers the region's top stated barrier (data) by showing permissions instead of promising them. Nobody in the category does this. It is honest about its fallback (facts list only until roles exist).
- **Demo-aware CTA tagging (`data-demo`) and shareable demo states in the URL.** The founders know what the visitor already saw, and an owner can send his partner the exact state. Both are cheap and smart.
- **It plans for low engagement:** demos are judged by whether the still passes a five-second test, not by engagement rate.
- **It has a build order** (plumbing PR first, the PDF demo as the first consumer of the kit, D3-lite if the art is late).

**What fails**
- **Feasibility is the problem.** Eight demos, a demo kit, a commissioned line drawing, a dial, a time slider, a segmented permissions panel, a signature pad, NumberFlow, URL state, all within 250 KB of JS and under 1,000 DOM nodes on a throttled Android. That is months of craft for two founders who also have to build the product. The live site already pushed mobile TBT to 340 ms with 13 crew engines (t4).
- **Drag the day is the wrong centrepiece for this visitor.** Omar loved the Alunaut sun dial, but Omar is not the buyer. A 50-year-old owner on a phone who drags a time slider to watch a crane stop for wind is being shown how we think, not what he gets. Méndez and Such and Aisch both say most visitors will not drive it. Put it on `/field` and make D3-lite the home section.
- **Two sliders on the home page (D3 day dial, D6 owner's evening 16:00 to 21:00)** is one control pattern too many. Keep the Remind button and drop the evening slider.
- **"Every demo has a fallback" means launch is mostly fallbacks** (no Remind, no roles, no find any day). The demonstration-first angle then has fewer demonstrations than plan 1.
- **No crew or art budget for the phone hero beyond "dwell to play after 4 s".** Most phone visitors scroll within 4 s, so most will never see it play.

**Scores:** clarity 7, conversion 7, branding 8.5, SEO/AI 7.5, feasibility 4.5.

### Plan 5: brand-first

**What works**
- **The best evidence on brand and craft in the set:** the aesthetic-usability effect, with its caveat that beauty does not forgive large problems; Fogg on prominence driving credibility; GitHub's "Don't use mascots to explain, interrupt, or sell"; and the 95-5 rule. It fetches and rates them honestly, including a Weak rating on Romaniuk because the book was not read.
- **The week ribbon in the PDF header.** Every forwarded report then carries the brand into WhatsApp groups. It is the single best branding idea in the set, because it puts the brand on the object owners actually pass around. Graft it (it needs a product decision).
- **"What goes into a daily site report." as the PDF section's H2** settles the keyword H2 question cleanly.
- **One Sky per view, with a Playwright check.** It turns a brand rule into a test.
- **The brand linkage test the next day** (can people name the wall or the block 24 hours later?) and **the crew grown-up test with a kill rule** ("kids", "game" or "toy" in three or more answers loses). These are the right tests for the riskiest bets. Graft both whatever the plan.
- **The count wall uses one SVG path per tone, not 214 nodes.** It respects the DOM budget.
- **The Friday caption, "Friday is the rest day in Egypt. Thursday's reports below."** shows local knowledge in one line.

**What fails**
- **The live hero already failed a five-second read as "a kids' app, a game, or a design tool"** (t4). Plan 5 answers that with *more* crew: five moments, a "Meet the crew." band on the home page, sticker downloads and a `/crew` page. For a cautious Egyptian contracting owner, the band sits right before pricing, at the moment he decides whether this is a serious vendor. GitHub's own rule says not to use mascots near serious topics. **"Meet the crew." on the home page is the most dangerous single choice in all five plans.** Move it to `/crew`.
- **The progress course defaults to on.** It is a 6 px running-bond strip under the header with its own Sky logic, hidden over the hero and the close. It is clever, but it is decoration the visitor has to learn, and it adds a Sky-collision rule the page needs CI to police. Default it off.
- **The archival plate (the 1846 account book) defaults to on in section 2.** A French decorator's ledger is a curiosity on a page for Egyptian contractors. It adds a credit line and a "what is this?" moment to the problem section. Leave it off home and use it in the history article.
- **The owner panel shows "Riyadh sends on its own week" and "Dubai is resting today"** on a page whose definition line says "in Egypt". That puts Gulf sites in front of an Egyptian owner, muddles the market, and breaks plan 2's "Egyptian sites only on home" rule. Cut them.
- **Eleven sections plus the close, two wall-laying sequences, a seal, callouts, a ribbon and five crew states** is the most motion and the most art of any plan. Its feasibility depends on porting `crew.py` and the v3 engine to 2D, real photos and a shoot.
- **It asks to rewrite four brand files** (`mascot-role.md`, the crew README, `taste.md`, `FINAL.md`) to allow more crew on the site. When a plan needs the rules changed to fit, that is a warning sign.

**Scores:** clarity 6.5, conversion 6, branding 7.5 (it would be 9 if the crew risk did not exist), SEO/AI 7, feasibility 5.

## 3. Cross-plan problems nobody solved

1. **No launch-day version.** Strip every `CONFIRM` and every bracket from the winning plan and see what is left. If Remind, find any day, photo times and no-account delivery are all off, then sections 6 and 7 become pictures with captions. That page is the one that will meet the first visitors.
2. **WhatsApp at launch** (see 0.3). The plans accept R19 without pushing back. Getting a number staffed is a founder task, not a design task. Do it before launch.
3. **The phone hero shows no proof** (see 0.3). Add a legible PDF thumbnail above 667 px.
4. **Arabic.** The site is English only, and that rule holds. But no plan proposes even a one-line Arabic hint, such as "تقرير الموقع اليومي" as a small caption or `alt`, which an Arabic-searching owner would recognise at once. Raise it with Omar as a test, not a change.
5. **Page length.** About 950 words over 11 or 12 sections is 15 to 20 phone screens. NN/g's distribution says the visitors who stay past 30 seconds often stay two minutes or more. But each extra section has to earn its place against plan 1's ledger. No plan sets a hard cap on phone screens. Set one: 14 screens at 375 x 667.
6. **No plan budgets the founders' time.** Pooled calendar, same-day replies, setting up on site, Mohammed's interviews, a photo shoot, an illustrator, a template, three guides: the page promises a lot of founder hours. Promise only what two people can keep.

## 4. Best ideas to graft, ranked

1. **One sample-day record with a CI check** (plan 2, also plan 4). It removes a visible error today.
2. **The objection ledger as the rule for adding or cutting sections** (plan 1).
3. **The entity record and same-words CI diff** (plan 3).
4. **The still-first demo contract, with the step list as both control and crawlable text** (plan 4).
5. **"Who it's for", including "not for", right after the hero** (plan 3's wording, placed where plan 1 puts its fit strip).
6. **The lead-sentence rule:** a self-contained sentence under 150 characters after every H2, checked by script (plan 3).
7. **The week ribbon printed in the PDF header** (plan 5).
8. **The demo chooser line "Bring your site engineer, and tell us about one real site"** (plan 1).
9. **"How did you hear about us?" in the chooser**, with an AI-assistant option (plan 3).
10. **A keyword section, "What goes into a daily site report", merged with the annotated PDF** (plans 3 and 5).
11. **The one-day Cairo photo series** (plan 2), shot once and used everywhere.
12. **The "who sees what" permissions panel, only once roles exist; the facts list until then** (plan 4).
13. **Demo-aware CTA tagging and shareable states** (plan 4); **the share rung** (plan 1).
14. **The brand linkage test the next day, plus the crew grown-up kill rule** (plan 5); **the story retell test** (plan 2).
15. **`/pricing` as its own URL with "Last reviewed"**; **`WebSite.alternateName: ["klarable.com"]`** (plan 3).
16. **The Friday rest-day caption** (plan 5).

**Do not graft:** plan 5's "Meet the crew." band, progress course, archival plate and Gulf sites on home; plan 4's full Drag the day dial and evening slider on home (send them to `/field`); plan 2's "Before 7 am" H2; plan 3's 17-word H2s.

## 5. Sources

Fetched today:
- NN/g, How long do users stay on web pages: https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/ (first 10 seconds critical; the value proposition has to land within 10 seconds). Strong.
- Google Search Central, Robots meta tag: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag (`data-nosnippet` valid on `span`, `div`, `section`; AI Overviews and AI Mode named only under page-level `nosnippet`). Strong.

From the repo: `docs/landing/BRIEF.md` (R10, R19, rules 17, 18, 22, 35, 37); `docs/landing/research/buyers/g4-egypt-whatsapp-digital.md` (Statcounter Nov 2026 Egypt 63.7% mobile; NUQ messaging data); the five plans and the sources they cite.

Limit: the shared web-search budget was used up during this run, so I could not search for fresh data on WhatsApp Business use in Egypt. The WhatsApp point rests on BRIEF rule 22 (7 of 19 regional vendors sell on WhatsApp) and g4.
