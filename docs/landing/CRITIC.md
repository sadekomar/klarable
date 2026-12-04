# Critic log

## Round 1: completeness critic (4 Dec 2026)

Read: `STRATEGY.md` (all), `COPY.md` (all), `BRIEF.md` (sections 0 to 7 skimmed, 7 in full), the "point first" of every file in `sections/`, the live site (klarable.com) and its code (`apps/website/src`).

### The point first

1. **The plan is strong and the copy is close to shippable.** The hero is clear in two lines, every section answers a buyer doubt about the product, and nothing invents a customer, number, logo or price.
2. **The three files disagreed with each other.** STRATEGY revision 3 kept revision 2 words in its machine layer: a different canonical sentence, title, meta, `WebPage.name`, heading outline and market line from `COPY.md`. CI's "same words" diff and `check-jsonld.mjs` (`WebPage.name` must equal `<title>`) would have failed the build, or worse, passed with the stale words. **Fixed** in STRATEGY.
3. **The live site breaks the repo's own rule today.** klarable.com says "Klarable Field started as apps Omar built for two contracting companies in Egypt. Their engineers use them on site every day." (`apps/website/src/components/v2/copy.ts` line 60; also `src/lib/copy.ts` line 55). `CLAUDE.md` forbids leaning on Alunaut and Argonaut until the code transfer is signed, and "every day" is a usage claim nobody has checked. `sections/2.md` flagged it this morning. **Still open** (code, not docs).
4. **None of the SEO plumbing is live.** `robots.txt`, `sitemap.xml` and `llms.txt` all return 404 on klarable.com today, and the home page has no canonical tag and no JSON-LD. PR A in STRATEGY 9.8 is "this week" work and has not started. **Still open.**
5. **The persona rounds were simulated, and COPY did not say so.** Lines like "every person who writes, reads, buys or checks the report put it first" read as real buyers. **Fixed:** COPY now says once that the 10 reads are AI-written personas, rated Hypothesis, and that the five-second test with 15 real owners still decides the H1.

### Is the hero instantly clear?

Mostly yes. "Your site engineers send the daily report. You read it by evening." says who writes, who reads and when. The sub's first sentence says "daily site report app for construction and contracting companies", and the PDF shows "Tower B, New Cairo, 26 on site", which settles "site" as a building site, not a website. Two risks stay:

- The H1 alone never says "construction" or "app". A visitor who reads only the H1 could still read "site" as a website. The image and sub fix this for anyone who looks for two seconds. The five-second test (COPY 1.3) is the right check, and its kill rule already covers it. Evidence: Hypothesis until that test runs.
- The hero is now about 60 words plus a risk strip. STRATEGY said 35. **Fixed** in STRATEGY 1.11, so the two files agree. The sub repeats "Your site engineers" from the H1; "Your engineers fill it in on their phones" would say it once. Left for Omar (a nit; the line was tested as written).

### Does every section explain the product?

Yes. Each section carries at least one concrete product fact: who it serves (4), the report's fields and a live try (5), the day's flow and who reads it (6), the owner's view and Remind (7), lock, versions and keeping by date (8), price unit and how setup works (9), ownership, export and the founders (10), twelve plain answers (11). The close states what the 30 minutes contain. No section is mood alone. The wall of days has a collapse rule, so it never runs without a true claim beside it.

### Fixed directly in this round

In `STRATEGY.md`:

| # | Problem | Fix |
| --- | --- | --- |
| 1 | Canonical sentence still said "construction, contracting and trading companies" (2.1, 9.6, 9.7) while COPY's hero, schema and `llms.txt` say "construction and contracting companies" | All three now match COPY; 2.1 says why "trading" left the product line |
| 2 | Market line "Made in Cairo for Egypt first, then the Gulf." contradicted "We are not selling in Saudi Arabia or the UAE yet" and promised a market | Now "Made in Cairo. Available to contractors in Egypt. Not sold in Saudi Arabia or the UAE yet." in 2.1, 9.6 and the footer item |
| 3 | 9.3 title and meta were revision 2 ("Klarable Field: daily site report app for contractors") | Now COPY 14.2's 57-character title, meta and og lines |
| 4 | 9.7 `WebPage.name` differed from the new title, which `check-jsonld.mjs` blocks | Name and description match COPY |
| 5 | 9.4 heading outline was revision 2 (old H1 placeholder, "Before anyone asks." alone, "Questions owners ask us") | Replaced with COPY's final headings, with the ship conditions |
| 6 | FAQPage schema: BRIEF 7.2 said generate it, STRATEGY 9.7 said no, COPY 11 and 14.2 said yes | Settled: yes, generated from the same array that renders the visible questions, never the "not yet" list. Google ignores it; Bing reportedly uses schema for its LLMs (Fabrice Canel at SMX Munich, March 2025, via https://www.seroundtable.com/schema-llms-copilot-bing-microsoft-39093.html and https://searchengineland.com/microsoft-bing-copilot-use-schema-for-its-llms-453455; secondhand, no transcript: Weak). A December 2024 study found no link between schema and citation rates (same Search Engine Land coverage), so it is worth only its near-zero cost |
| 7 | `SoftwareApplication.url` points to `/field`, which may not exist at launch | Falls back to `/` until `/field` ships |
| 8 | robots plan only said "Vercel Block AI Bots off" | `robots.ts` names search and assistant crawlers as allowed (Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Claude-User); training crawlers are a new Omar question, O32, default allow |
| 9 | No Arabic form of the brand name for Arabic brand queries | `entity.ts` row for an Arabic `alternateName`, Omar picks the spelling |
| 10 | Analytics tool unnamed, so a cookie banner and a PDPL problem could land on the hero | 11.3: cookieless tool (Vercel Web Analytics or Plausible), no personal data in events, Omar picks in week 1 |
| 11 | Section 0's page list, section 1 point 8, the message hierarchy, C10, C15, 7.2, 12.2, D07 and O23 still said rental firms, "clean PDF", "fill in the day", "eight answers", "a week of reports", "How it starts, and what it costs", "any claim" | Updated to revision 3; section 6 carries one note that its inner copy is revision 2 and `COPY.md` wins |
| 12 | Section 6 item headings and anchors (`#about`, "Built one day at a time.", "Before anyone asks.") differed from COPY | Headings now point to COPY's H2s and `#your-data` |
| 13 | Sample day (5.1) had no 13:30 MEP event and called the row "Issue"; the report ID did not match COPY | "Delays" row with both events; ID only if numbering ships |
| 14 | Phone wireframe (6.0) was revision 2 | Note lists what changed and points to the measured strip in `sections/6.0.md` |

In `COPY.md`:

| # | Problem | Fix |
| --- | --- | --- |
| 1 | Persona reads presented like real buyers | One paragraph says they are simulated, rated Hypothesis, never quoted as buyer words |
| 2 | Hero text link said "(PDF, [size] KB)" but went to the `/sample` page | Link says "See a sample daily report"; the size sits on the PDF download on `/sample` |
| 3 | FAQ schema line did not say where the data comes from | Generated from the rendered array; "not yet" list excluded |

### Still open (material)

1. **Take the origin line off the live site now.** `components/v2/copy.ts` line 60 and `lib/copy.ts` line 55 say Field grew out of apps that two Egyptian contracting companies "use every day". That breaks `CLAUDE.md` (no Alunaut or Argonaut material before the signed transfer) and is an unchecked usage claim. While in that code, two more live lines break the plan: `lib/copy.ts` line 170 ("Ask us in the demo") and line 172 (price "in writing"). Line 174's "Yes" to Arabic is flagged in `sections/6.9.md`. It may have moved since; check it. This is a one-line PR, and it should not wait for the redesign.
2. **Ship PR A (robots, sitemap, canonical, JSON-LD, `llms.txt`) and do the by-hand steps.** All three files 404 today. Until Search Console, Bing Webmaster Tools and IndexNow are set up, nothing in the SEO and AI plan can be measured. Every day without them is a day the brand query and Bing (which grounds ChatGPT search and Copilot) learn nothing.
3. **Launch rests on one founders' session that has not happened.** The price in EGP (B3), a staffed WhatsApp or founder phone (B4), legal name and registration (B1), hosting region and the PDPL basis (B2), and the install answer (B5) each block a section or a CTA. COPY section 16 ranks them. Without B3 and B4 the hero's status line, the risk strip, the pricing section and the second action all fall back to their thinnest form.
4. **No real buyer has seen any of this.** The hero pick, the risk strip and the FAQ order all come from simulated personas. The five-second test (15 owners and PMs) and at least the first 10 interviews must run before copy freeze, as STRATEGY 12.3 plans. If recruiting slips, launch waits for them, as 16.2 says.
5. **Real art does not exist yet.** Founder photos, the wall texture, the still life and the handmade layer (T8) are launch blockers for the "crafted, world-class" goal. Without them the page falls back to grey containers and drawn trades, which is the look the live-site audit rejected. Book the shoot in week 1.

### Smaller notes (not blocking)

- **Close CTA weight.** COPY 12 puts WhatsApp "next to it, same weight on phones". Omar's rule is "a single CTA is centred on its own row" (`synthesis/taste.md` rule 11). Two equal buttons may be fine, since it is no longer a single CTA, but it is a taste call. Put two phone mocks to Omar with T5.
- **`sections/*.md` predate revision 3.** They were written against revision 2 (14:52 to 15:58, before COPY at 16:39). Their jobs, evidence and measured mocks still hold, but some of their copy and rulings are now superseded by COPY: hero variant R with the market line, eight FAQ questions, "How it starts" order, and the still life in section 8. That makes it two levels of out of date. A builder should read COPY first and use the sections for stage design and measurements only.
- **FAQ 12 and the record section.** The claim words are banned in section 8, while FAQ 12 talks about disputes. The wording is careful ("Disputes are argued over records like these. We don't write notices or give legal advice."). Have a lawyer read FAQ 12 with B2.
- **"By evening" for night shifts.** It is kept on purpose. Interviews should ask Ramadan and night-shift owners how they read it.
- **The A/B test will probably never run.** At tens of visits a week, 1,350 hero views per variant takes many months. COPY's 12-week abandonment rule is right; plan on the five-second test being the only decision.

## Round 2: completeness critic (4 Dec 2026)

Read: `COPY.md` (all), `STRATEGY.md` sections 0 to 2 and 9 to 13 in full, the rest by heading, `brand/handoff/copy/approved-copy.md`, the live site code at commit `136c574`, and the file list of `sections/`. Checked the round 1 open items against the code.

### The point first

1. **The hero is clear.** H1 says who does what, and the sub's first sentence names the category ("daily site report app for construction and contracting companies") in its first 12 words. The five-second test still decides, and that is right.
2. **Every section explains something about the product.** Who it's for, what the report holds, how a day becomes one, the owner's view, the record, the price, data and founders, questions, close. No section is decoration.
3. **Round 2 found contradictions, not gaps.** Six are fixed in the files. Four material items stay open, all outside copy.

### Fixed in the files this round

| # | Problem | Fix | File |
| --- | --- | --- | --- |
| 1 | Section 8 H2 said reports are "locked when sent" while body line 2 says "a sent report can still be corrected". The consultant and technical office read that as a contradiction, on the one topic they care about most | H2 now "Every daily site report, kept by date. The first version always stays." (if versions are real; same fallback). FAQ 12's bracket now adds the versions sentence, not "locked when sent". "Locked" only ever sits with "cannot be backdated" | COPY 8, 11, row 18; STRATEGY 9.4 |
| 2 | `/ar` was "first page after launch" in STRATEGY 10 and COPY 16, against Omar's English-site rule and against STRATEGY 9.2, which calls it his decision (O31) | Back to an Omar decision after launch, not a planned page | STRATEGY 10; COPY 16, 17 |
| 3 | WhatsApp was a "launch blocker" in STRATEGY 1, C17, 7.1 and B4, while Omar's brief says "email now, WhatsApp later" and COPY 1.4 lets the button stand alone | Strongly wanted, not a blocker; a founder's phone is the stopgap; email-only launch is allowed | STRATEGY 1 line 8, C17, 7.1, B4 |
| 4 | `/pricing` said "Launch (the price exists now)". No price exists (B3 open) | "Launch, once B3 sets the price" | STRATEGY 10 |
| 5 | `/field` targeted "daily site report app", the home title's phrase, while COPY 2.1 row 42 says home owns the app queries. Two pages for one query split the signal | `/field` targets "Klarable Field features" | STRATEGY 10 |
| 6 | PR A had no sitemap rule and IndexNow was a by-hand step, but IndexNow needs a key file hosted on the site (https://www.indexnow.org/documentation, Strong) | Sitemap lists only URLs that return 200 at deploy, never `/field` or `/pricing` early; key file in `public/` plus a post-deploy ping | STRATEGY 9.8 |
| 7 | FAQ rule said every answer opens "Yes.", "No." or "Not yet.", but FAQ 7, 8, 11 and 12 are not yes-or-no questions | Rule applies to yes-or-no questions only | COPY 11 |
| 8 | Stale cross-references after revision 3: install question is FAQ 5 not FAQ 1; PM review is step 6 and FAQ 1; six trade drawings (now five); five steps (now seven) | Corrected | STRATEGY 12.1, 12.2, 13.2 |

### Checked and fine

- Head: title 57 characters, meta 155, `og:title` 53, `og:description` 101 (counted). The meta carries the three fixed parts plus "Egypt".
- No em dashes in COPY or STRATEGY. "Clean" appears only in the record of rejected heroes. No Klarna, no "clarity", no invented customer, number, logo or price.
- Approved lines are used verbatim ("Before anyone asks.", "Built one day at a time.", "Sent it." only with the crew drawing). The approved market line "Egypt first, then the Gulf." is replaced on purpose by "Not sold in Saudi Arabia or the UAE yet."; STRATEGY 2.1 says why, and it sits with Omar under O7.
- The SEO and AI plan is complete for launch: head, heading outline, one entity record diffed in CI, one JSON-LD graph with no fake offers or ratings, robots naming search and assistant crawlers, `llms.txt` with no brackets, Search Console, Bing Webmaster Tools, IndexNow, a fixed prompt panel with targets set after the baseline, off-site corroboration in order. With the sitemap and IndexNow fixes above, PR A can ship as written.

### Still open (material)

1. **The live site still claims the origin story.** At commit `136c574`, `components/v2/copy.ts` line 60 and `lib/copy.ts` line 55 still say Field grew out of apps two Egyptian contracting companies "use every day". `lib/copy.ts` lines 170 and 172 still say "Ask us in the demo" and price "in writing". This breaks `CLAUDE.md` (no Alunaut or Argonaut material before the signed transfer) and is an unchecked usage claim. It needs a one-line PR now, separate from the redesign. Round 1 raised it; nothing has changed.
2. **PR A is still not built.** `apps/website/src/app` has no `robots.ts` or `sitemap.ts`, and `public/` has no `llms.txt`. Nothing in the SEO and AI plan can be measured until it ships and Omar does the by-hand steps (Search Console, Bing Webmaster Tools).
3. **This whole plan is not in git.** `docs/` is untracked in the klarable repo. One cleaned-up session loses `STRATEGY.md`, `COPY.md`, the research and this log, and Omar can't review it in a PR. Commit it on a branch and open a docs PR.
4. **Launch still waits on facts and people, not words.** The founders' session (B1 legal facts, B2 hosting and PDPL, B3 price, B5 install, B6 evening PDF), the five-second test with 15 real owners, and the real art shoot (founder photos, wall texture, still life). Round 1 items 3 to 5 stand unchanged.

### Smaller notes

- **`sections/*.md` are now three revisions behind** on the section 8 H2 and `/ar`. Builders read `COPY.md` first; that rule is in STRATEGY 0 and holds.
- **FAQ 8 names Procore** as an example of a suite. No claim is made about it, so it is fine, but Omar may prefer "a full project management suite" alone, in keeping with STRATEGY 2.4.
- **Two five-second tests in STRATEGY 11.2** (H1 F1 against D, and hero visual A against B for T1) need about 30 owners in total, or one combined design. Recruiting should plan for that number.

## Round 3: completeness critic (4 Dec 2026)

Read: `COPY.md` (all), `STRATEGY.md` sections 0, 1, 9, 10 and 11 in full and the rest by heading, the round 1 and 2 logs, and the live site code at commit `136c574` (branch `feat/website`). Checked the open items again. Fetched https://llmstxt.org/ and https://ogp.me/.

### The point first

1. **The hero is clear, and the page explains the product in every section.** Nothing new to add there. Rounds 1 and 2 covered it; the five-second test still decides F1 against D.
2. **Round 3 found small breaks, not gaps.** One FAQ answer broke the page's own 40-word rule, links to two pages that may not exist at launch had no condition, the `llms.txt` draft did not follow the format it is named after, and two lines in STRATEGY still said what revision 2 said. All fixed below.
3. **The SEO and AI plan is shippable.** Two by-hand steps were missing (sitemap submission, a launch-day indexing request) and one wording check before the title freezes. Added. Nothing else blocks PR A except building it.
4. **The material open items are the same four as round 2.** None is a copy problem. They are listed again so they don't fall off.

### Fixed in the files this round

| # | Problem | Fix | File |
| --- | --- | --- | --- |
| 1 | FAQ 8 was 48 words; the rule in COPY 11 is 40 or fewer (counted with a script) | Rewritten to 38 words, same meaning; the template sentence ships only when the template page is live | COPY 11 |
| 2 | The template link (section 5, menu, FAQ 8, footer, doors) and the guide link (section 5) had no condition, though both pages are separate launch items that can slip | One rule: every template or guide link ships only when its page returns 200, same as the sitemap rule | COPY 5, 11 |
| 3 | `llms.txt` was loose lines. The proposal at llmstxt.org asks for an H1, a blockquote summary, then H2 link lists | Rewritten in that shape, with a Pages and a Free resources list, URLs only when live | COPY 14.2, sources |
| 4 | COPY 0 point 5 still called WhatsApp or a phone "the top blocker", against the round 2 ruling (email-only launch allowed) | "Most wanted door, not a launch blocker" | COPY 0 |
| 5 | STRATEGY 1 line 10 still said the approved lines are standalone H2s and the H1 is a "marked placeholder" | Now matches COPY: approved line as a sentence in the section 7 H2, the other on the wall art and footer; H1 final with a tested runner-up | STRATEGY 1 |
| 6 | STRATEGY section 6.2 still had "one clean PDF" ("clean" is a banned word) | "clean" removed (the section's revision 2 note already says COPY wins) | STRATEGY 6 |
| 7 | `og:locale` was `en`; the Open Graph spec wants `language_TERRITORY` (https://ogp.me/, Strong) | `en_GB`, since the copy uses British spelling | STRATEGY 9.3 |
| 8 | By-hand list had no sitemap submission and no launch-day indexing request | Submit `sitemap.xml` in Search Console and Bing Webmaster Tools; Request indexing for `/` on launch day; brand and `site:` checks on day 3 | STRATEGY 9.8 |
| 9 | The title, H2s and entity record all bet on "daily site report", with no check of what Egyptian buyers type in English ("daily progress report" and "DPR" are common in the region) | A cheap pre-freeze check in Keyword Planner (Egypt) and Bing Keyword Research, plus the interview transcripts; raise it with Omar only if another phrase clearly leads. Hypothesis until checked | STRATEGY 9.8 |

### Checked and fine

- No invented customer, number, logo, price or testimonial anywhere in COPY. Every fact is a bracket or a `CONFIRM` with a fallback.
- Every other FAQ answer is 40 words or fewer (counted).
- The FAQPage, `SoftwareApplication` and robots rulings from rounds 1 and 2 are consistent across COPY and STRATEGY.

### Still open (material)

1. **The live site still claims the origin story.** At `136c574`, `apps/website/src/components/v2/copy.ts` line 60 and `src/lib/copy.ts` line 55 say Field grew out of apps two Egyptian contracting companies "use every day"; `lib/copy.ts` lines 170 and 172 still say "Ask us in the demo" and price "in writing". This breaks `CLAUDE.md` (no Alunaut or Argonaut material before the signed transfer). Third round in a row. A one-line PR, now.
2. **PR A is not built.** `apps/website/src/app` has no `robots.ts` or `sitemap.ts`; `public/` has no `llms.txt` or IndexNow key. Search Console and Bing Webmaster Tools can't measure anything until it ships.
3. **The plan is still not in git.** `docs/` is untracked in the klarable repo (`git status` shows `?? docs/`). One cleaned-up container loses every file here. Commit it on a branch and open a docs PR.
4. **Launch waits on facts and people.** The founders' decision session (B1 legal facts, B2 hosting and PDPL, B3 price, B5 install, B6 evening PDF), the five-second test with 15 real owners, and the art shoot (founder photos, wall texture, still life). Unchanged since round 1.

### Smaller notes

- `sections/*.md` stay a revision behind COPY. The rule "COPY wins" is in STRATEGY 0 and 6.
- STRATEGY 6.1 still quotes revision 2's hero ("then the Gulf", "trading", "clean"). The section's own note lists them as stale words, so it was left as a record, but a builder skimming 6.1 alone could pick them up. Deleting the old hero text from 6.1 would be safer.
