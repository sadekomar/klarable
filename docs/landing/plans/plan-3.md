# Plan 3: a search-and-trust-first home page for klarable.com

Written 4 Dec 2026. Angle: a cold visitor arrives from Google, Bing or an AI assistant's answer, knows nothing about Klarable, and must leave sure of four things: what Klarable is, that it is real and run by named people, what it costs to try, and what to do next. Every section is built so a person, a search engine and an assistant read the same facts in the same words.

Sells Klarable Field first. Shows, in a few calm lines, that Klarable is a company that will make more products.

Built on `docs/landing/BRIEF.md` (read in full) and all seven syntheses in `docs/landing/synthesis/` (seo.md in full; buyers s7 to s10, competitors s6 to s8, conversion, taste and benchmarks by section), plus `plans/plan-1.md` (conversion-first) so this plan adds a different angle instead of repeating it. Brand facts from `brand/platform.md` s11 (branded house) and `brand/FINAL.md`. Sample data from `apps/website/src/lib/sample.ts` (Tower B, New Cairo; 46 people; sent 17:42). "BRIEF R4" means ruling R4 in BRIEF section 2; "rule 12" means BRIEF section 3, rule 12.

Nothing here invents a customer, number, logo, quote or price. Anything in [brackets] is a founder or product decision that must be true before it ships. Every line marked `CONFIRM` in `copy.ts` stays off the live page until Omar clears it (rule 17).

---

## Fresh evidence for this plan

The shared web-search budget ran out early in this track (one search attempt, refused). So new evidence comes from direct reads of primary pages, all fetched 4 Dec 2026. Ratings use the BRIEF scale.

| # | Source | What it says (quoted) | Rating | What it changes here |
| --- | --- | --- | --- | --- |
| F1 | Microsoft Advertising, "Optimizing your content for inclusion in AI search answers" (Oct 2025): https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers | "Consistent alignment between title, H1, and description improves both discoverability and confidence signals for AI systems." Headings "act like chapter titles that define clear content slices." Write "one- to two-sentence responses that directly address a question" and make sentences "self-contained". "Don't hide important answers in tabs or expandable menus." Avoid "relying on PDFs for core information". "A period or semicolon is usually clearer" than an em dash. | Strong (the engine that grounds ChatGPT search and Copilot, writing about its own systems) | The lead-sentence rule (every section opens with one self-contained sentence). No important fact lives only in a closed FAQ answer, a tab or the PDF. |
| F2 | Google, "AI features and your website": https://developers.google.com/search/docs/appearance/ai-features | You "don't need to create new machine readable files, AI text files, markup, or Markdown"; there is "no special schema.org markup you need to add"; organise text with "paragraphs and sections, along with headings"; keep "important information accurate and up to date"; a page must be "indexed and eligible to be shown in Google Search with a snippet". | Strong | No tricks. Plain, well-sectioned, accurate HTML is the whole AI strategy for Google. `llms.txt` stays a one-hour extra, not a lever. |
| F3 | Google, robots meta tag: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag | `nosnippet` "applies to all forms of search results (at Google: web search, Google Images, Discover, AI Overviews, AI Mode)". `data-nosnippet` marks parts of a page so they are not used as snippets; valid only on `span`, `div` and `section`; do not add it with JavaScript after load. The page does not say whether `data-nosnippet` also covers AI Overviews. | Strong (rule), Hypothesis (AI coverage of `data-nosnippet`) | New in this plan: wrap invented sample data in `data-nosnippet` so a snippet never quotes "46 people on site" as a fact about Klarable. |
| F4 | Google, featured snippets: https://developers.google.com/search/docs/appearance/featured-snippets | "Scrolling to the position that appeared in the snippet happens automatically, without any additional annotation by the site." | Strong | Visitors can land mid-page, on the exact sentence a snippet used. So every section must make sense without the hero above it. |
| F5 | Google, site names: https://developers.google.com/search/docs/appearance/site-names | `WebSite` markup "must be on the home page"; Google also reads `og:site_name`, `<title>`, headings and home page text. If the wrong name shows, add `alternateName`, and "as a backup, add your lowercase domain as the final alternate name". | Strong | `WebSite.alternateName: ["klarable.com"]`, the cheapest guard against "Did you mean klarna". |
| F6 | Google, Organization structured data: https://developers.google.com/search/docs/appearance/structured-data/organization | No required properties; recommended include `legalName`, `foundingDate`, `numberOfEmployees`, `taxID`, `vatID`, `iso6523Code`, `address`, `contactPoint`, `logo`, `sameAs`. "Some properties are used behind the scenes to disambiguate your organization from other organizations." Place it "on your home page, or a single page that describes your organization". | Strong | The footer's legal facts and the JSON-LD `Organization` node are one record. Add `legalName` and `taxID` the day Omar supplies them, on the page and in markup together. |
| F7 | Google, "Creating helpful, reliable, people-first content": https://developers.google.com/search/docs/fundamentals/creating-helpful-content | "Of these aspects, trust is most important." "Something that helps people intuitively understand the E-E-A-T of content is when it's clear who created it." "Do bylines lead to further information about the author ... such as through links to an author page or a site's About page." | Strong | Founders named on the home page and linked to `/about`; Omar's byline on every guide; "who, how, why" for the sample data ("Sample company and invented data"). |
| F8 | Stanford Web Credibility Guidelines: https://credibility.stanford.edu/guidelines/index.html | "Make it easy to verify the accuracy of the information on your site." "Show that there's a real organization behind your site." "Make it easy to contact you." "Update your site's content often (at least show it's been reviewed recently)." "Use restraint with any promotional content." "Avoid errors of all types, no matter how small they seem." | Strong (long-standing primary research guidelines) | A "How to check us" line; a visible "Last reviewed" date; legal facts in the footer; zero errors gate. |
| F9 | NN/g, "Trustworthiness in Web Design: 4 Credibility Factors": https://www.nngroup.com/articles/trustworthy-design/ | Four factors: design quality ("Typos, broken links, and other mistakes quickly degrade credibility"); upfront disclosure ("Asking for information before providing any value is a breach of trust"); comprehensive, correct and current; connected to the rest of the web ("An isolated website that does not link to and cannot be found on third-party review sites" loses trust; "Linking to these outside sources shows you are transparent and confident"). | Strong | The fourth factor is the one a five-day-old company fails by default. Plan: LinkedIn links for the company and both founders on the page, and guides that cite primary sources (the SCL Protocol) by link. |
| F10 | NN/g, "FAQs Still Deliver Great Value": https://www.nngroup.com/articles/faqs-deliver-value/ | "Questions should echo the real concerns people contact you about." Answers should "seem factual and frank" and "openly acknowledge the problems or limitations that everyone knows about". "Good, large FAQs are chunked by topic." "Put an FAQ link in the footer." | Strong | Home FAQ of 8 items in the order of worry; a full `/questions` page chunked by topic; FAQ link in the footer; an honest "Klarable is new" answer. |
| F11 | NN/g, "Accordions on Desktop": https://www.nngroup.com/articles/accordions-on-desktop/ | Use accordions "when the information in each section is independent and users are unlikely to need simultaneous access" (FAQs); avoid them "when your audience requires the majority or all the content on the page". | Strong | Settles the clash between F1 and F10: the home FAQ may use `<details>` because every critical fact (price, data, start, WhatsApp) also has an open home in the body. |

Re-checked live today (curl, 4 Dec 2026): `/robots.txt` 404, `/sitemap.xml` 404, title "Klarable: operations software for contractors", meta description is the 73-character descriptor, no JSON-LD, no canonical, 325 KB of HTML. Same as `synthesis/seo.md`. Inline SVGs also carry their own `<title>Klarable</title>` elements; harmless to Google but noise for text extractors, so decorative SVGs get `aria-hidden` and no `<title>`.

---

## 1. The idea in twelve lines

1. **The home page is Klarable's entity home.** It is the one page that says, in text, what Klarable is, what Klarable Field is, who makes them, where, for whom, and how pricing works. Every other surface (title, OG card, JSON-LD, `llms.txt`, LinkedIn, Crunchbase, G2) copies it word for word.
2. **One canonical sentence, used everywhere unchanged:** "Klarable Field is a daily site report app for construction and contracting companies in Egypt." (94 characters.) It sits under the H1, opens the meta description's job, the `SoftwareApplication.description`, `llms.txt`, the LinkedIn tagline.
3. **Every section is a landing page.** Google scrolls visitors to the sentence a snippet used (F4); an assistant links to a passage. So each section opens with one self-contained sentence under 150 characters that makes sense with nothing above it (F1, BRIEF rule 3).
4. **The H2s read alone tell the whole story and carry the search words once.** One H2 holds "daily site report"; one holds "pricing"; one holds "who it is for". No slogan H2 without a plain sentence under it (BRIEF R11).
5. **Facts live in open server HTML.** Price model, data, how it starts, founders, market, field list. Never only in art, animation, PDF, tab or a closed FAQ answer (F1, BRIEF rule 40).
6. **Invented data is fenced.** Sample mocks are `role="img"` with a one-sentence label, wrapped in `data-nosnippet`, and labelled "Sample company and invented data" (F3). A snippet should never quote Tower B as a Klarable fact.
7. **Trust is built from checkable facts, not claims.** Named founders with LinkedIn links, legal entity facts in the footer, a "How to check us" line, a visible "Last reviewed" date, zero errors (F8, F9).
8. **Fit is stated plainly, including who it is not for.** Assistants recommend tools by fit ("for a small contractor in Egypt"). A "Who it's for" section names company types, a site-count band [founders confirm] and who should look elsewhere.
9. **Price is answered on the open page and on its own URL.** "How pricing works" in the body, as FAQ item 1, and on `/pricing`, because pricing is the claim assistants get wrong most often when a site is silent (Profound via `synthesis/seo.md` finding 14).
10. **The FAQ is real depth, not decoration.** Eight items on home in the order of worry; a `/questions` page with about 24 answers chunked by topic, each with an anchor id, built from Mohammed's call notes as they arrive (F10).
11. **Growth is said as facts, not hype.** "Klarable Field is the first Klarable product. A sales app and a technical office app come next." No links to empty pages, no dates, no `SoftwareApplication` for products not on sale.
12. **Branding and communicating are the same act here.** In a loud, dark, stat-heavy category, a white, exact, error-free page whose every claim can be checked is the reputable look (BRIEF 4.2 point 8). Craft goes into the product objects, the type and the one living block, never into decoration that carries no fact.

---

## 2. Who arrives, and what each needs in the first ten seconds

The search-and-trust angle starts from how people arrive, not from the page we want to show.

| # | Arrival | What he already knows | First question | Lands on | What must be true where he lands | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| A1 | **Brand search** ("klarable") after Mohammed, a WhatsApp forward or LinkedIn | The name, maybe the idea | "Is this the company I heard about, and is it real?" | Top of `/` | Title, site name and H1 area say Klarable and daily site reports; founders named in the first screen's microcopy | Site names doc (F5); BRIEF 7.1 (Egyptian buyers come through Mohammed and referrals) |
| A2 | **AI answer** ("what is Klarable", "daily site report app Egypt") | A two-line summary written by a machine | "Is what the assistant said true?" | `/` or a passage on it, sometimes `/pricing` or a guide | The canonical sentence matches what `llms.txt`, LinkedIn and the schema say, word for word; the price model is stated | F1, F2; seo.md findings 5, 14 |
| A3 | **Category search** ("daily site report app", "site diary app") | Knows the job, not us | "Is this one of the tools I should compare?" | `/` or `/field` | Category words above the fold; "Who it's for"; price model; a way to see it without a call | seo.md finding 7; BRIEF rule 21 |
| A4 | **Template or how-to search** ("daily site report format", "what is a daily site report") | Wants the document, not software | "Where is the template?" | Usually the template page or guide, sometimes the keyword section of `/` | The keyword section on `/` defines the report, lists the fields and links to the free format in one tap | seo.md finding 8 (all ten suggestions are about the paper) |
| A5 | **Forwarded link** in WhatsApp | Whatever the sender typed | "What is this?" | Top of `/` or `/sample`, inside WhatsApp's in-app browser | The OG card and first screen make sense alone on a 360 px Android | BRIEF rule 37; plan-1 s3.1 |
| A6 | **Procurement check** (an owner's partner, a Gulf buyer) | That a team is considering it | "Is this a registered company? Where is the data?" | Footer, `/about`, `/security` | Legal name, CR, tax card, address, privacy in English and Arabic, hosting region | BRIEF rule 14; F6, F8 |

Design consequence: **the first screen serves A1, A2 and A5; sections 2 to 4 serve A3 and A4; sections 7 to 9 and the footer serve A6.** Search demand inside Egypt is below Google Trends' floor (seo.md finding 7), so A1, A2 and A5 are the volume in year one and A3 and A4 grow with the Gulf and the template. Hypothesis until Search Console and "How did you hear about us?" give real splits.

---

## 3. The entity record (one source for page, markup and every profile)

`src/lib/entity.ts` holds these values. The page prints them; `schema.ts`, `llms.txt`, the OG image text and the LinkedIn copy are generated from or pasted from them. A field ships everywhere on the same day or nowhere (seo.md s7).

| Field | Value | On the page | In markup | Status |
| --- | --- | --- | --- | --- |
| Company name | Klarable | Wordmark, footer, about block | `Organization.name`, `WebSite.name` | Ready |
| Site name fallback | klarable.com | Footer | `WebSite.alternateName: ["klarable.com"]` | Ready (F5) |
| Company line | "Klarable makes operations software for construction, contracting and trading companies." | About block and footer | `Organization.description` | Ready (approved `DESCRIPTOR`, reworded as a sentence; Omar confirms) |
| Canonical product sentence | "Klarable Field is a daily site report app for construction and contracting companies in Egypt." | Under the H1 | `SoftwareApplication.description` | Omar approves (BRIEF S1) |
| What it does, one sentence | "Site engineers fill in the day's report on their phone, and the owner gets one PDF per site every evening." | Hero second line | `WebPage.description` support | Omar approves; true only when the evening PDF ships (claims register) |
| Market | "Egypt first, then the Gulf." | Section 6 and footer | `areaServed: Egypt` only | Ready (seo.md row 21) |
| City | Cairo, Egypt | Footer | `address.addressLocality`, `addressCountry: EG` | Ready |
| Founders | Omar Sadek, product and engineering; Mohammed Shoukry, customers | Hero microcopy, section 8, close | `founder` as `Person` nodes with `jobTitle`, `sameAs` LinkedIn | LinkedIn URLs needed |
| Contact | contact@klarable.com | Chooser, footer | `email`, `contactPoint` (sales) | Ready |
| Pricing model | [Per active site per month, everyone on the site included, in EGP, before 14% VAT] | Section 7, FAQ 1, `/pricing` | Nothing (no `offers` until a real price) | Founders decide (BRIEF P1) |
| Legal name, form, CR, tax card, street address, phone | [supplied] | Footer | `legalName`, `taxID`, `address.streetAddress`, `telephone` | Missing; launch blocker (BRIEF L1) |
| Founding date | [date of registration] | `/about` | `foundingDate` | Omar supplies |
| Profiles | LinkedIn company page, founders' LinkedIn | Section 8, footer | `sameAs` (only profiles that exist) | To create (seo.md s5) |
| Last reviewed | [date set by hand when the page changes] | Footer | `WebPage.dateModified` | Ready; never `new Date()` |

**Never in the record:** a count of customers, users or sites; a price that is not decided; `aggregateRating`, `review`, award; "Klarna" anywhere; `alternateName: "Klarable Field"` on the organization; a Gulf address.

---

## 4. Rules this plan adds to the BRIEF

These sit on top of the BRIEF's 40 rules. Each is checkable.

1. **Lead-sentence rule.** The first sentence under every H2 is self-contained, under 150 characters, and has a concrete subject (Klarable Field, the site engineer, the owner, the report), never "it" or "this". Evidence: F1 (self-contained snippets), BRIEF rule 3 (citation spans). **[check]**: a script lists each H2's next sentence with its length.
2. **One fact, one home, one echo.** Each fact has one open home section and at most one echo (FAQ or close). The FAQ never holds a fact that is not also open in the body. Evidence: F1, F11, BRIEF "each thing said once".
3. **Sample fence.** Every mock that shows invented data is a `div` or `section` with `data-nosnippet`, `role="img"`, an `aria-label` of one sentence, and a visible caption "Sample company and invented data." The attribute is in the server HTML, never added by JavaScript (F3). Real facts (field names, the word "Sample") sit outside the fence in prose.
4. **Stable anchors.** Every section and FAQ item has a short, permanent `id` in plain words (`#pricing`, `#who-its-for`, `#q-whatsapp`). They never change once published, because assistants, guides and WhatsApp messages link to them.
5. **No split text.** Headings and lead sentences are single text nodes: no per-word spans, no text drawn in SVG or canvas. This keeps copy, translation, find-in-page and scroll-to-snippet clean (F4) and agrees with the BRIEF's "no H1 word reveal".
6. **Visible freshness.** A "Last reviewed [date]" line in the footer and at the top of `/questions` and `/pricing`, changed only when content changes; the sitemap `lastmod` matches it (F2, F8).
7. **Connected to the web.** The page links out to at least the Klarable LinkedIn page and both founders' LinkedIn profiles once they exist, with `rel="me"` on profile links where we control both ends. Guides link to primary sources. No `sameAs` to a profile that does not exist (F9).
8. **Same words, every surface.** The title, H1 area, meta description, `og:title`, `WebPage.name`, `llms.txt` first line and LinkedIn tagline are diffed in CI against `entity.ts`. **[check]**

---

## 5. Navigation

**Desktop header** (fixed, compact, opaque white, 1 px bottom edge, no hide-on-scroll; NN/g sticky headers via plan-1):

`Klarable` wordmark (links to `/`) · How it works · Pricing · Questions · About · **Book a 30-minute demo**

- Four text links, not three. "About" is added for this angle: A1, A2 and A6 visitors want proof of a real company in one click (Stanford "show that there's a real organization", F8; NN/g About Us via plan-1). "How it works", "Pricing" and "Questions" are in-page anchors on `/`; "Pricing" goes to `#pricing` on home and to `/pricing` from other pages.
- No "Products" menu, no "Customers", no "Resources" until there are at least three guides. Klarable Field is the only product on sale, so the home page is its page; `/field` holds depth.
- **Phone:** wordmark, "Book a demo" (the only short form of the label, BRIEF rule 20), and a menu button. The menu is a plain list with the same four links plus "Free daily site report format" and "contact@klarable.com". No hamburger animation beyond a 150 ms fade.
- `html { scroll-padding-top: 5rem; }` so anchors and focus clear the header (WCAG 2.4.11, BRIEF rule 37).
- Optional, from the BRIEF: a thin running-bond course under the nav as a progress line, today's block Sky. Only if it costs no CLS and adds no DOM weight worth noticing. Default off in v1; the brand already lives in the hero.

**Branding:** wordmark alone, calm, the same on every page. **Communicating:** "Pricing" and "About" visible from the first second tell a cold visitor nothing is hidden (NN/g State the Price, BRIEF rule 25).

---

## 6. The page, section by section

Shared rules, said once: white ground; ink text; one Sky unit per view meaning today; Plex Sans and Plex Mono only (mono for data inside product objects and captions); sentence case; no eyebrows, badges or numbered labels; paragraphs below headings; press 0.97; hover tint on fine pointers only; no stagger; text and CTAs never animate in; reduced motion shows end states; every mock follows the sample fence (rule 3 above). Word targets are visible copy. Headlines are drafts for Omar.

Total visible copy before the FAQ: about 1,000 words, at the top of BRIEF R8. The extra words over plan-1 come from two sections this angle needs (section 4 "What goes into a daily site report" and section 6 "Who it's for"); the owner's screen is folded into section 3 to pay for them.

### Section 1. Hero `#top`

- **Single job:** say what Klarable is, prove it is a real product, and offer the next step, all in the first screen on a 375 x 667 phone and a 1366 x 768 desktop.
- **Visitor question:** "What is this, is it the thing the search result or the assistant described, and what do I do?"
- **Evidence:** BRIEF rules 1 to 5 (NN/g 10-second window and 57% of viewing above the fold; Tagline Blues); R1 (no eyebrow, definition line instead); R3 (product leads meaning, one block leads feeling); F5 (home page text feeds the site name); seo.md 4.2 rule 6; StatusCake real UI over cartoon (conversion s2 rank 6, Moderate).
- **H1:** "Every site's daily report, on your phone by evening." (keep; BRIEF rule 2)
- **Definition line (p, directly under H1):** "Klarable Field is a daily site report app for construction and contracting companies in Egypt."
- **Second line:** "Your site engineers fill in the day's report on their phone. Every evening you get one clean PDF per site." [true only when the evening PDF ships]
- **CTA row:** "Book a 30-minute demo" (ink button, white label). Under it, as a text link: "See a sample evening report (PDF)" linking to `/sample`.
- **Microcopy (one line):** "30 minutes with Omar Sadek or Mohammed Shoukry, the founders." Full names here, not first names: this line is the first place the entity's people appear in text, and A1 and A2 visitors check names. [Add "On a call or at your office." only when `CONFIRM` clears.]
- **What is shown:** the product is the biggest thing. Left on desktop: the copy block. Right: the engineer's phone showing the Tower B report being filled, rough entries turning into clean lines (BRIEF idea 1: what he typed in ink at reduced weight, what Klarable formats in full ink), then sent, then the evening PDF beside it. Below, a short wall strip; today's Sky block is lowered once and lands (BRIEF R5, D12). One crew block sits on the wall with its eyes on the product, the most alive thing in the hero and never the biggest. All of it under the sample fence, captioned "Sample company and invented data. Times are illustrative." in mono. Phone: copy, button and sample link first; the product peeks in under the fold edge; the wall strip sits under the product.
- **Interaction:** none required. The phone-to-PDF transformation plays once, settled by about 600 ms (BRIEF rule 29). Pointer follow on the block within about 200 px only.
- **CTA:** primary, placement `hero`.
- **Branding:** white ground, ink, the wall, one Sky block, a crafted product object. Looks like a calm, specific company in a loud category (BRIEF 4.3).
- **Communicating:** H1 names the job; the definition line names the product, the category, the buyer and the country in 94 characters; the second line names sender, device, reader and time; the founders' names make it real. A1 sees the brand; A2 sees the exact sentence the assistant quoted; A5 gets it all in one screen.

### Section 2. Today `#today`

- **Single job:** name the status quo the visitor lives in, without contempt, so he recognises himself.
- **Visitor question:** "Is this a problem I actually have?"
- **Evidence:** BRIEF rule 10 (name the scroll, never lead with WhatsApp; Opteam owns the WhatsApp hook); R7 (no mood art); buyers truth 3 (the engineer writes it; employers call it paperwork); competitors s8 item 2 and 3 (before list without numbers).
- **H2:** "Today, a site's day is spread across WhatsApp groups, voice notes and a sheet written at night."
- **Lead sentence:** "On most sites, the day's report is pieced together after work from chats, photos and memory." [hypothesis wording until Mohammed's calls; keep it descriptive, no statistic]
- **Body (two short lines):** "Photos lose their date. The owner calls each site to ask. A month later, nobody can find the 12th." Then: "Keep WhatsApp for talking. Keep the record in Klarable Field."
- **What is shown:** "the pile becomes a page" (BRIEF idea 7): a generic chat scroll, a voice-note bar, a photo with no date and a late-night spreadsheet, drawn as product-style objects (no WhatsApp logo or green, BRIEF rule 35), collapsing once into one signed page when the section enters view. Reduced motion: the end state with both shown side by side. Alternative if Omar wants a real object: the paper still life photographed on white (BRIEF section 10 base cast). Under the sample fence.
- **CTA:** none (story section).
- **Branding:** honest, warm, no fear; the brand's "enemy is the scroll" (BRIEF line 8) drawn with the same craft as the product.
- **Communicating:** the visitor's own words ("WhatsApp", "voice notes", "sheet") appear in text, which is also how he would search. The WhatsApp line answers objection 1 before it forms.

### Section 3. How it works: one day, one report, five readers `#how-it-works`

- **Single job:** show how the product works across one real day and who reads the report, including the owner's view of every site.
- **Visitor question:** "How does it actually work, and will my engineers use it?"
- **Evidence:** BRIEF rule 5 and idea 5 (Gartner: content for the whole buying group raised consensus 20%); buyers s4 (five seats); R12 (the engineer writes it, the foreman feeds it); R4 and idea 6 (owner panel without faces, the Remind moment); F1 ("numbered steps ... break complex details into clean, reusable segments"); BRIEF rule 28 (native scroll, at most one short pin, captions in HTML).
- **H2:** "Your site engineer fills in one report during the day. Everyone who needs it reads the same one."
- **Lead sentence:** "With Klarable Field, the site engineer records the day on his phone, and the report goes to the owner, the office and the consultant."
- **Body, as an ordered list of four steps (real `<ol>`, each a short sentence, each with a time from the one sample day):**
  1. "On site, the engineer adds people, equipment, work done, photos and issues as the day goes." (sample stamp: 14:05, slab formwork, level 8)
  2. "Before he leaves, he signs and sends it." (17:42)
  3. "By evening, the owner sees which sites have sent today's report and opens each PDF." (the owner panel: "4 of 5 sites sent"; the coral dashed "Not sent yet" slot for Warehouse 3; press Remind and one block outside the panel reacts, the slot fills and lands Sky, BRIEF R4)
  4. "Next morning the consultant has it. At month end, the technical office finds any day by date." [find any day only if it ships; otherwise "has every day's report in one place"]
- **One line for the engineer (objection 6):** "The report carries the engineer's name. It records the work, not where anyone is." [`CONFIRM`: no location tracking, as a founder policy]
- **What is shown:** a sticky rail of the report's parts on desktop, native scroll, steps selected as each enters (BRIEF "the report builds itself"; scroll selects states, never scrubs). Step 3's visual is the owner panel. Phone: four stacked stills, each with its caption; no pin. If Omar allows one pinned stage (D11), this is the only candidate, at most one extra viewport, captions repeated in HTML.
- **Crew:** the one Remind reaction, outside the panel. No faces in the panel.
- **CTA:** none. The header button covers anyone ready.
- **Branding:** the day told in time is the white space nobody in the category uses (BRIEF 4.2 point 2); the Remind moment is the page's warmest beat.
- **Communicating:** the ordered list is exactly the shape answer engines lift for "how does a daily site report app work" (F1). The four readers answer "who is it for" from the inside before section 6 says it plainly.

### Section 4. What goes into a daily site report `#daily-site-report`

This section is new relative to the BRIEF blueprint. It merges the BRIEF's "evening PDF" section with the keyword H2 the SEO cluster asked for, and gives A4 visitors (template seekers) and assistants a definition on the home page.

- **Single job:** define the daily site report, list its fields as plain text, and show the evening PDF that carries them.
- **Visitor question:** "What exactly is in the report, and what do I get every evening?"
- **Evidence:** seo.md 4.2 rules 7 and 8 (one keyword H2; synonyms once); seo.md finding 10 (cited category pages share a "What is" heading with a one or two sentence answer, a list or table, a downloadable file); BRIEF rule 12 (the evening PDF as the reference customer, ungated); BRIEF idea 4 (annotated PDF with drawing-style mono callouts); competitors s6 item 6 (Daftra's Arabic template has six fields and no photos, issues or tomorrow's plan); F1 (do not rely on PDFs for core information).
- **H2:** "What goes into a daily site report."
- **Lead sentence:** "A daily site report records one site's day: who worked, with what equipment, what was done, what stopped work, and the plan for tomorrow."
- **Synonym line (once, plain):** "It is also called a site diary, a daily log or a DPR."
- **Field list (real `<dl>`, seven items, each a field name and one line with a real site noun):**
  - Manpower: "Who was on site, by trade: masons, steel fixers, carpenters, helpers."
  - Equipment: "What ran and for how long, like a rented crane's hours."
  - Work done: "Progress on each item, like blockwork on level 7."
  - Photos: "Taken on site, inside the report." [add "with the time they were taken" only when photo timestamps ship]
  - Issues: "What stopped or slowed work, written the day it happened."
  - Tomorrow's plan: "What the site will do next."
  - Signature: "The site engineer's name, and the time he sent it."
- **Under the list:** "Every evening, Klarable Field turns these into one PDF per site. Your client or consultant can get it too, with no account." [no-account line true only if PDF delivery to outsiders ships]
- **Links (descriptive, real `<a href>`):** "Download the sample evening report (PDF)" to `/sample.pdf` and "Get the free daily site report format (Excel and PDF)" to `/daily-site-report-template`. The second link is the A4 visitor's exit and Klarable's biggest search door (seo.md finding 8).
- **What is shown:** the evening PDF full size, as live server HTML (not an image), with 1 px leader callouts in Plex Mono ("Manpower 46 on site", "Delay logged, pump 40 minutes late", "Signed by the site engineer, sent 17:42"). The seal pressed once if Omar approves (BRIEF R17: from scale 1.15, at most 6 degrees, 380 ms, no bounce). The PDF mock is under the sample fence; the field list above is outside it, so the snippet-ready text is the definition and fields, never the invented numbers.
- **CTA:** "Book a 30-minute demo" centred on its own row, placement `pdf`, with the sample download as the second door.
- **Branding:** the PDF is the most crafted object on the page; drawing-style callouts speak the buyer's visual language (redlines on drawings).
- **Communicating:** the one place on the home page that answers "what is a daily site report" in one sentence, for people and assistants. It makes Klarable a teacher of the category, not only a seller in it.

### Section 5. Try it `#try-it`

- **Single job:** let a visitor fill a sample report himself and see the PDF change, without booking a call.
- **Visitor question:** "Can I see it for myself?"
- **Evidence:** BRIEF rule 21 and idea 3 (interactivity is the active ingredient, Tversky, Morrison and Bétrancourt 2002, Strong); Gartner rep-free preference (Moderate); F9 upfront disclosure ("Asking for information before providing any value is a breach of trust").
- **H2:** "Fill in a sample report yourself."
- **Lead sentence:** "Add a few lines to a sample Klarable Field report, sign it and send it, and watch the evening PDF update."
- **What is shown:** the live 4-step Try-it phone (kept from the live site) beside the PDF, ending in Sign and Send with the page's one Sent celebration (the block). Below: an optional 45 to 60 second screen recording, poster frame, click to play, captions, transcript in a `<details>` (the transcript is also text for crawlers). Under the sample fence. Works with keyboard and touch; `pan-y` so it never traps scroll. INP under 200 ms (BRIEF rule 38).
- **CTA:** "Book a 30-minute demo", placement `try`.
- **Branding:** the play lives in response, not decoration (Omar: alive, BRIEF line 10).
- **Communicating:** the visitor proves the claim to himself. No form, no email, no gate.

### Section 6. Who it's for, and how it fits `#who-its-for`

New relative to the BRIEF blueprint (competitors s8 items 8 and 9; plan-1's fit strip made a full section). For this angle it is the most important section after the hero: it is what an assistant needs to recommend Klarable to the right buyer, and what a cold visitor needs to rule himself in or out.

- **Single job:** say plainly which companies Klarable Field is for, which it is not for, where it works, and how it sits next to the tools they already use.
- **Visitor question:** "Is this for a company like mine, or is it for Procore-size firms?"
- **Evidence:** buyers s5.1 (the private middle: owner-run contractors and specialist subcontractors with roughly 2 to 20 sites); competitors s8 items 8 and 9 and s7 item 5 (state who it is for and not for, as Kahua, InEight and Point of Rental do in `llms.txt`); BRIEF 4.2 point 6 (0 of 11 strong category pages name Egypt or the Gulf); F1 ("Add context ... described ... for a specific setting"); BRIEF 4.1 (Daftra, Odoo, Primavera as "we already have a system").
- **H2:** "Klarable Field is for contractors who run several sites at once."
- **Lead sentence:** "Klarable Field is made for owner-run contractors and subcontractors in Egypt with about [2 to 20] active sites." [band: founders confirm]
- **Body, three short groups:**
  - *Company types* (one line, real nouns): "General contractors, MEP subcontractors, aluminium and facade installers, finishing contractors, steel contractors and equipment rental firms."
  - *Where:* "Egypt first, then the Gulf." (the approved line; no Gulf claim beyond it)
  - *Not for:* "If you run one site and visit it every day, you may not need it. If your project already runs every record in Aconex, Klarable is not trying to replace that." (honest limit, F10)
  - *Fits with what you have* (one sentence each): "Keep WhatsApp for talking." "Your accountant keeps his system." "Your planner keeps Primavera." "Every report is a PDF you can attach anywhere." [add Excel export only if it ships]
- **What is shown:** no art. A calm two-column text layout on desktop (types and where on the left, fits on the right), stacked on phone. Optionally, small line drawings of the trades if art option C (commissioned Egyptian maker) is chosen; never icons from a library.
- **CTA:** none.
- **Branding:** confidence comes from saying who you are not for. That is rare in this category and reads as reputable.
- **Communicating:** this section answers the recommendation prompt "best daily site report app for a small contractor in Egypt" with facts an assistant can quote. It is also the honest answer to "We aren't large enough for Procore" (competitors s8 item 1).

### Section 7. The record, how it starts, and how pricing works `#pricing`

Two blocks under one section band, because both answer "what does it cost me". The anchor is `#pricing` because that is what visitors and the nav look for; `#how-it-starts` sits on the first block.

**Block 7a. Built one day at a time (the record) `#record`**

- **Single job:** connect the daily report to the money the owner cares about, without a legal claim.
- **Visitor question:** "Why does a daily record matter to my money?"
- **Evidence:** BRIEF rule 9 (records must be made at the time; SCL Delay and Disruption Protocol; *Walter Lilly v Mackay*); buyers truth 1 and 2 (payment delay and cash flow top Egyptian delay causes, Moderate); rule 19 (ban list on legal effects).
- **H2:** "Built one day at a time."
- **Lead sentence:** "Klarable Field keeps every daily report dated, signed and easy to find, so your monthly payment claim rests on what was written that day."
- **Body:** "Written today. There when it matters." Then only true facts: [Signed reports can't be quietly changed; any edit is saved as a new version, with who and when.] [Find any day by date.] Link: "Why daily site records matter for claims" to the guide (when it exists; it cites the SCL Protocol by link, satisfying F9's "connected to the rest of the web" without case names on the home page).
- **What is shown:** the wall of days (BRIEF idea 2): one block per report, today the one Sky block, a missed day a coral dashed hole; laid blocks have no faces. If find-any-day ships, tap a block to open that day's report beside the wall (details dock beside, never over).
- **CTA:** none here.

**Block 7b. How it starts and how pricing works `#how-it-starts`**

- **Single job:** remove the cost and risk doubt with plain, true terms, open on the page.
- **Visitor question:** "What does it cost to try, and what does it cost after?"
- **Evidence:** BRIEF rules 25 and 26, R9 (NN/g: hiding price reads "evasive and untrustworthy"; 9 of 16 regional SMB tools show a number; JOLT no-decision research); seo.md finding 14 (pricing is 24% of wrong AI claims); Forrester (agents struggle with pricing in JavaScript); F9 upfront disclosure.
- **H2:** "Start with one site. Pricing is per site, with everyone included." [if adopted]
- **Lead sentence:** "Klarable Field is priced per active site per month, in Egyptian pounds, with everyone on that site included." [founders confirm]
- **How it starts (real `<ol>`, three steps, with times the founders keep):** "We talk for 30 minutes." "We set up one site with your team." "You use it for about 30 days, then decide." [`CONFIRM` each]
- **How pricing works (open, plain text, a short definition list):** unit; who is included ("everyone on the site; people who only read the PDF never pay"); currency in words; "before 14% VAT" [accountant confirms]; term; "no setup fee" [confirm]; payment methods; "You get the price in writing after the demo" or, the target, a founding price in EGP if the founders commit to it.
- **Risk line, identical everywhere:** "Start with one site for about 30 days, set up with your team. Leave any time with every report." [`CONFIRM` export]
- **What is shown:** no art, no crew (BRIEF rule 36). One grey container for the pricing list. The founders' small faces may sit beside "We talk for 30 minutes".
- **CTA:** "Book a 30-minute demo", placement `pricing`, with the risk line above it.

- **Branding (whole section):** the wall is the brand's own explainer; the pricing block shows a company that does not hide.
- **Communicating:** the pricing lead sentence is the line we want assistants to repeat instead of PlanRadar's per-user dollars. It also lives on `/pricing`.

### Section 8. Your records, and who makes Klarable `#about`

- **Single job:** answer "where does my data go" and "who are these people" with checkable facts, and show that Klarable is a company with more to come.
- **Visitor question:** "Can I trust a new company with my site records? Who is behind this? Will they be here next year?"
- **Evidence:** BRIEF rules 13, 15, 16 (founders twice, real photos; records block; "Klarable is new" once, as a benefit; two-sided messages); F7 (clear who created it; links to an About page); F8 (real organisation, easy to contact, verify accuracy); F9 (connected to the web); Procore MENA 2023 (data security the top stated barrier, Moderate); Egypt PDPL fully enforceable since 1 Nov 2026 (BRIEF rule 14).
- **H2:** "Your records stay yours. Two founders set up every company."
- **Block 8a, your records (lead sentence):** "Your company owns its reports, chooses who sees them, and can export every one at any time." Then only true lines: [stored with provider, region]; "Each company's records are kept apart."; "Never used for anything else."; "If you stop paying, you can still read and export your reports for [period]." Link: "How we keep your records" to `/security` with "in place today" and "planned".
- **Block 8b, who makes Klarable (lead sentence):** "Klarable is a software company in Cairo, founded by Omar Sadek and Mohammed Shoukry."
  - Two founder cards: real photo on a site or in an office (never studio grey, stock, AI or drawn as blocks), full name, role, one line on what each does for the customer ("Omar builds the product." "Mohammed meets each new company and sets up the first site with your engineers." [`CONFIRM`]), LinkedIn link. Optional: their scanned real signatures (BRIEF idea 16).
  - The one honest line: "Klarable is new. So the founders set up every company themselves, and what you tell us decides what we build next."
  - **Growth, in two sentences:** "Klarable Field is the first Klarable product. A sales app and a technical office app come next, under the same name." No links, no dates, no screenshots of unbuilt products (brand/platform.md s11 branded house; BRIEF "growth with restraint").
  - **"How to check us" line (new, Stanford "make it easy to verify"):** "Klarable [legal name] is registered in Egypt, commercial registration [number]. Find us on LinkedIn, or write to contact@klarable.com." Ships only when the facts are supplied; until then the line is "Write to contact@klarable.com. A founder answers." The facts block is a small definition list in the grey container: Company, Product, Made in, Founded, Founders, Contact. Labels in Plex Sans grey, sentence case, no mono caps (BRIEF no-eyebrow rule).
- **What is shown:** real photos (Cairo shoot, BRIEF D-photos); no crew (BRIEF rule 36 bans crew on founders and security). Optional engraved tool plate if art option C.
- **CTA:** none; the close follows soon.
- **Branding:** real people and plain facts are the most reputable thing a company with no customers can show.
- **Communicating:** this block answers "Who founded Klarable?", "Where is Klarable based?" and "Is Klarable a real company?" in text, which are three of the day-90 brand prompts (seo.md s10). The growth sentences tell people and assistants that Klarable is the company and Field is the product, which also defends the brand name against "Klarna".

### Section 9. Questions `#questions`

- **Single job:** answer the doubts left after the story, in the buyer's words, with frank answers an assistant can quote.
- **Visitor question:** "What about the thing I still worry about?"
- **Evidence:** F10 (real concerns, frank answers, chunked by topic, FAQ link in footer); F11 (accordions suit independent FAQ items); F1 (Q&A mirrors how people search; do not hide important answers, solved by rule 2 above); BRIEF 5.5 (order of worry; each answer opens with a self-contained sentence under 150 characters); Google FAQ rich result gone since 7 May 2026 (BRIEF, verified).
- **H2:** "Questions owners ask us."
- **Lead sentence:** "These are the questions contractors ask most before a demo, with short, honest answers." [replace "ask most" with "ask us" until call notes exist]
- **Format:** eight `<details>` items, each with an `id` and a question as the `<summary>`; the first two open. Each answer opens with one self-contained sentence under 150 characters, then one or two lines. Every important fact here also has an open home in the body (rule 2). "See all questions" as the last item, linking to `/questions` (BRIEF "See all is the last card").
- **The eight, in order of worry (answers only where true):**
  1. `#q-cost` "How much does Klarable Field cost?" (open) Opens with the pricing lead sentence.
  2. `#q-start` "How do we start?" (open) "We set up one site with your team, and you use it for about 30 days before deciding."
  3. `#q-whatsapp` "Can we keep using WhatsApp?" "Yes. Keep WhatsApp for talking; Klarable Field keeps the record, one report per site per day."
  4. `#q-engineers` "Will our site engineers use it?" "[It takes a few taps on his phone, and we set it up with your engineers on site.]"
  5. `#q-readers` "Do our clients or consultants need an account?" "[No. They get the PDF.]"
  6. `#q-data` "Where is our data, and is it ours?" Opens with the records lead sentence.
  7. `#q-new` "Klarable is new. Why trust it?" "Klarable is new, so the founders set up every company themselves, and you can leave any time with every report."
  8. `#q-signal` "Does it work without signal?" [only the true answer; if not yet, "It needs a connection to send. Offline sending is being built."]
- **What is shown:** text only. No crew, no art.
- **CTA:** "Book a 30-minute demo", placement `faq`, plus "Questions first? Email contact@klarable.com".
- **FAQPage JSON-LD:** generated from the same eight items once wording is final; expect no Google rich result; other parsers may read it (seo.md row 10).
- **Branding:** frank answers, including "we're new" and "not yet", are the voice of a company that respects the buyer.
- **Communicating:** questions written as people type them, answers that stand alone. These eight are the most likely passages an assistant cites.

### Section 10. Close `#book`

- **Single job:** ask once more, with the founders' faces, and end the page at rest.
- **Visitor question:** "Who will I meet, and what happens when I click?"
- **Evidence:** BRIEF rules 20, 22, 23 (one label; chooser; what happens next); plan-1 s3.4 (three-step promise after booking); BRIEF section 10 footer (wall complete, block asleep).
- **H2:** "See it on your own sites in 30 minutes."
- **Lead sentence:** "Book 30 minutes with Omar Sadek or Mohammed Shoukry, and we'll walk through one day on a site like yours."
- **What happens next (three short lines):** "A founder confirms the time [the same working day]." "We walk through one sample day, then how your sites report today." "If it fits, we set up one site with your team."
- **What is shown:** the founders' faces beside the button; the wall complete with the block asleep (site closed). The largest button on the page.
- **CTA:** primary, placement `close`. Second door: "Send this page to your partner" (Web Share API, falls back to copy link; plan-1 rung 4).
- **Branding:** end where you began, at rest; the close and the footer are one family (BRIEF taste checklist).
- **Communicating:** names, time, next steps. Nothing new to learn, only to do.

---

## 7. Footer

The footer is the procurement check (A6) and the entity's fine print. Muted, slim on phones, one family with the close.

- **Row 1, the company line:** "Klarable makes operations software for construction, contracting and trading companies. Klarable Field is the first product. Egypt first, then the Gulf."
- **Row 2, links in three short groups:**
  - Klarable Field: How it works (`/#how-it-works`), Sample evening report (`/sample`), Pricing (`/pricing`), Questions (`/questions`), Book a demo (`/demo`)
  - Free resources: Daily site report format (`/daily-site-report-template`), What is a daily site report? (`/guides/what-is-a-daily-site-report`), [How to write a daily site report, when live]
  - Company: About (`/about`), Security (`/security`), Privacy (English and Arabic), Terms, Credits (`/credits`), What we shipped (`/changelog`), LinkedIn
- **Row 3, legal facts (Stanford, F6, F8):** [Legal name and form], commercial registration [number], tax card [number], [street address], Cairo, Egypt. contact@klarable.com. [+20 phone, only when staffed.]
- **Row 4:** "Last reviewed [4 Dec 2026]." and "© 2026 Klarable."
- **Coming next, as plain text, no links:** "Coming later: Klarable Sales and Klarable Office." Names per brand/platform.md s11 (the code calls the sales product "CRM"; Omar picks one name and it is used everywhere).
- **Art:** the full-width wordmark sign-off with the wall complete (BRIEF idea 17). Still by default.

---

## 8. CTA strategy

Builds on plan-1 s3.3 and BRIEF rules 20 to 24; this angle changes three things.

1. **One label, six in-page placements plus the header:** `header`, `hero`, `pdf` (section 4), `try` (section 5), `pricing` (section 7), `faq` (section 9), `close`. None in sections 2, 3, 6 and 8: they build understanding and trust, and asking there is noise.
2. **The second door is a resource, not a softer sales step.** For a search arrival the lowest-risk next step is to take something useful: the sample evening report (`/sample`, `/sample.pdf`) and the free format (`/daily-site-report-template`). Both ungated (F9: "Asking for information before providing any value is a breach of trust"). Each carries a small "Made by Klarable" line and a link back to `/`, so the file travels and brings people back.
3. **The chooser carries the entity.** Title "Talk to Omar or Mohammed." Rows: "Pick a time" (pooled calendar, loaded on click), "Email us" (address in full, copy button), and WhatsApp in phase 2 only when a staffed company number exists (BRIEF R19). One question on booking: "How did you hear about us?" with "Search engine", "ChatGPT or another AI assistant", "LinkedIn", "WhatsApp from someone", "Mohammed or Omar", "Other". This is the only first-party way to count AI-assistant referrals that do not pass a referrer (seo.md s10).

**Never:** a form on home, chatbot, floating bubble, exit-intent or timed modal, countdown, gated sample, gated template, inline calendar embed (BRIEF rule 24).

---

## 9. SEO structure

### 9.1 Head

| Item | Value | Notes |
| --- | --- | --- |
| `<title>` | `Klarable: daily site report app for construction companies` | 58 characters; brand first (NN/g homepage guideline via plan-1); matches H1 area (F1) |
| Meta description | "Site engineers send the day's report from their phone. The owner gets one PDF per site every evening. Klarable Field, made in Cairo. Egypt first, then the Gulf." | About 160 characters; names Field, outcome, city, market. Omar approves |
| `og:title`, `og:description` | Same as title and description | |
| `og:site_name` | Klarable | F5 |
| `og:url`, canonical | `https://klarable.com/` | Via `pageMeta()`, never in the root layout (seo.md 4.1 rule 4) |
| `og:type`, `og:locale` | `website`, `en` | |
| OG image | 1200 x 630: wordmark, the H1, the phone and PDF, "Sample" in small type | Real text in the image is fine here because the same words are in HTML. Must read at WhatsApp thumbnail size (A5) |
| `<html lang>` | `en` | No hreflang until Arabic pages exist |
| Robots | `index, follow`; no `nosnippet` on the page; `data-nosnippet` on sample mocks only | F3 |

### 9.2 Heading outline (one H1, H2s that tell the story alone)

1. H1: Every site's daily report, on your phone by evening.
2. H2: Today, a site's day is spread across WhatsApp groups, voice notes and a sheet written at night.
3. H2: Your site engineer fills in one report during the day. Everyone who needs it reads the same one.
4. H2: What goes into a daily site report.
5. H2: Fill in a sample report yourself.
6. H2: Klarable Field is for contractors who run several sites at once.
7. H2: Built one day at a time.
8. H2: Start with one site. Pricing is per site, with everyone included.
9. H2: Your records stay yours. Two founders set up every company.
10. H2: Questions owners ask us.
11. H2: See it on your own sites in 30 minutes.

H3s only where real sub-blocks exist: in section 8 ("Your records", "Who makes Klarable"), in section 7b ("How it starts", "How pricing works"), and the FAQ questions are `<summary>` text, not headings, to keep the outline clean. Mock-ups contain no heading tags (BRIEF rule 40).

Search words placed once each, where they read naturally: "daily site report" (title, definition line, section 4 H2), "site diary, daily log, DPR" (section 4, once), "construction and contracting companies" (definition line), "Egypt" (definition line, section 6), "pricing" (section 7 H2), "founders" (section 8 H2). No repetition for its own sake; C-SEO Bench found such rewrites mostly ineffective (seo.md finding 15).

### 9.3 Structured data on `/` (one `@graph`, built from `entity.ts`)

- `WebSite`: `@id https://klarable.com/#website`, `name: "Klarable"`, `alternateName: ["klarable.com"]`, `url`, `publisher: #org`, `inLanguage: "en"`. No `SearchAction`.
- `Organization`: `@id https://klarable.com/#org`, `name`, `url`, `logo` (512 x 512 PNG), `description` (the company line, only once it is visible), `email`, `address` (Cairo, EG; street when supplied), `areaServed: {"@type": "Country", "name": "Egypt"}`, `knowsAbout: ["daily site reports", "construction site records"]`, `founder` (two `Person` nodes: `name`, `jobTitle`, `sameAs` LinkedIn when live), `contactPoint` (`contactType: "sales"`, email), and, the day they are supplied and printed in the footer, `legalName`, `taxID`, `foundingDate` (F6). `sameAs` to real profiles only.
- `SoftwareApplication` (or `WebApplication` if Field runs in the browser): `@id https://klarable.com/field#app`, `name: "Klarable Field"`, `applicationCategory: "BusinessApplication"`, `description` (the canonical sentence), `publisher: #org`, `url: https://klarable.com/field`. No `offers`, no `aggregateRating`, no `review`, no `operatingSystem` until Omar confirms. Google requires price and a rating for the rich result (plan-1 fresh check), so this node is an entity label only, and that is fine.
- `WebPage`: `name` equal to the title, `description` equal to the meta description, `isPartOf: #website`, `about: #app`, `dateModified` from the hand-set "Last reviewed" date.
- `FAQPage`: generated from the eight visible items once wording is final.

A CI script (`scripts/check-jsonld.mjs`) fails on placeholders, on `aggregateRating`, `review` or `offers`, on a `WebPage.name` that differs from `<title>`, and on any `sameAs` that does not return 200.

### 9.4 Internal links from home

Descriptive anchor text, real `<a href>`: "free daily site report format (Excel and PDF)" (section 4 and footer), "sample evening report" (hero, section 4), "how pricing works" (`/pricing`, nav from other pages), "how we keep your records" (`/security`), "why daily site records matter for claims" (guide, when live), "all questions" (`/questions`), founders' names to `/about`. Never "learn more" (F1: replace vague headings and links with specific ones).

### 9.5 Machine files

- `robots.txt`: one `User-agent: *` / `Allow: /` rule plus the `Sitemap:` line. AI crawlers allowed (seo.md finding 3).
- `sitemap.xml`: every real page with hand-set `lastModified` matching "Last reviewed".
- `llms.txt`: generated from `entity.ts`: the canonical sentence, the company line, who it is for and not for (section 6, word for word), how pricing works, how to book, founders, canonical URLs, "No public customers, reviews or prices yet.", "Last reviewed". Low priority, one hour (F2: Google ignores it).
- IndexNow key and a post-deploy ping for Bing.

### 9.6 Speed and rendering (because page experience is part of eligibility)

BRIEF rule 38 holds: H1 is the LCP element at full opacity on first paint; lab LCP under 1.5 s on a 4x-throttled phone; CLS 0; home JS at most 250 KB compressed; under 1,000 DOM nodes and 150 KB raw HTML; one shared `<dialog>`; static rendering (no `cookies()` or `headers()`). F2 lists "good page experience" among Google's AI-feature best practices.

---

## 10. Extra pages

Ranked by what they do for search and trust. Each follows the shape cited pages share (seo.md finding 10): definition first, numbered steps, one table, a downloadable file where it fits, FAQ at the end, a real "Last updated" date, Omar's byline linked to `/about` (F7), and an invented Egyptian sample site.

| Rank | URL | Job | Search phrase | Trust job | When |
| --- | --- | --- | --- | --- | --- |
| 1 | `/about` | The full company page: founders with photos, LinkedIn, roles, why Klarable exists [origin line only after the transfer is signed, BRIEF R18], legal facts, founding date, "How to check us" | "who founded Klarable", "Klarable company" | `AboutPage` with full `Person` nodes; the byline target for every guide | Launch |
| 2 | `/field` | Depth on Klarable Field: every field, the engineer's flow, the owner view, the record, how it runs (browser, Android, iOS) | "daily site report app" | `SoftwareApplication` and `BreadcrumbList` | Launch (head fixes now) |
| 3 | `/pricing` | The pricing block on its own URL, with "Last reviewed" | "Klarable pricing", "daily site report app price" | The page assistants can fetch for the pricing prompt (seo.md finding 14) | Launch |
| 4 | `/sample` and `/sample.pdf` | The evening report as an indexable HTML page and a PDF with a text layer; "Sample company and invented data" at top | "daily site report example", "daily site report sample" | Proof without customers; clean OG card for WhatsApp | Launch |
| 5 | `/daily-site-report-template` | Free format: real `.xlsx`, PDF, Word, Google Sheets; every field explained; Sat to Thu week; no email gate | "daily site report format", "template" | The thing others link to (BRIEF idea 9) | Days 1 to 21 |
| 6 | `/guides/what-is-a-daily-site-report` | The definition page: daily site report vs site diary vs daily log vs DPR | "what is a daily site report" | Category authority | Days 1 to 21 |
| 7 | `/questions` | All questions (about 24), chunked by topic: the report, your engineers, your data, price and terms, Klarable the company; each with an `id`, all answers open; "Last reviewed" | Long-tail questions people type | NN/g large-FAQ pattern (F10); feeds the `faq` CTA | Launch with 12, grow with call notes |
| 8 | `/security` | Where data lives [provider, region], who can see what, export, retention, what is "in place today" and "planned" | "Klarable security" | Answers the region's top stated barrier (Procore MENA 2023) | Launch |
| 9 | `/privacy` (English and Arabic), `/terms` | Required by Egypt PDPL | | Launch blocker (BRIEF rule 14) | Launch |
| 10 | `/demo` | The chooser as a page, the three-step promise, "How did you hear about us?" | "Klarable demo" | Linkable from email signatures and LinkedIn | Launch |
| 11 | `/guides/how-to-write-a-daily-site-report` | Numbered steps with a filled example | "how to write a daily site report" | Omar's expertise, bylined | Days 1 to 30 |
| 12 | `/compare/whatsapp-vs-daily-report-app` | Honest comparison, no mockery | "daily report WhatsApp" | Shows we respect the status quo | Days 22 to 45 |
| 13 | `/guides/daily-site-records-and-claims` | Records and payment claims, from primary sources (SCL Protocol, Egyptian Civil Code), lawyer-checked, no legal advice | "daily site records delay claims" | The outbound links F9 asks for live here, not on home | Days 46 to 90 |
| 14 | `/changelog` ("What we shipped") | Dated notes, one line each | | Answers "will they vanish?" (BRIEF idea 18; Stanford "update often") | Launch, then weekly |
| 15 | `/credits` | Holders and links for every photo and artwork | | Honest sourcing (F8) | Launch |
| Later | `/compare/daily-site-report-apps` | Disclosed comparison for Egypt and the Gulf, facts checked that week | "best daily site report app Egypt" | Only with Omar's yes and the honesty rules (seo.md row 3) | Days 22 to 60 |
| Later | `/research/how-egyptian-sites-write-the-daily-report` | The original study from Mohammed's interviews, method and sample size shown (BRIEF idea 10) | Press and assistant citations | The most citable page Klarable can own | When interviews are done |

**Do not build:** country or city pages with swapped names; "construction management software" pages; one template page per format word; AI-written filler (Google spam policies, seo.md s9).

---

## 11. How the page shows Klarable will grow

The brand architecture is a branded house: "Klarable" always first, a plain descriptor after (brand/platform.md s11). For search and trust, the growth story must do two jobs: make clear that Klarable is the company and Field is the product (entity clarity, and a guard against "Klarna"), and tell a cautious buyer the company has a plan, without selling anything that does not exist.

| Where | What it says | Why |
| --- | --- | --- |
| Wordmark | "Klarable" alone | The company is the look (BRIEF R15) |
| Definition line | "Klarable Field is ..." | The product is the words |
| Section 8 | "Klarable Field is the first Klarable product. A sales app and a technical office app come next, under the same name." | Two plain sentences; no links, dates or screenshots |
| Footer row 1 | Company line plus "Klarable Field is the first product." | The organisation's description, matching `Organization.description` |
| Footer | "Coming later: Klarable Sales and Klarable Office." as text | Honest, no empty pages |
| Markup | `Organization` plus one `SoftwareApplication` for Field only | No nodes for products not on sale (seo.md s5) |
| Old `/crm` and `/office` routes | Removed or redirected to `/` until each is on sale (BRIEF taste "drop old v1 links") | Thin pages hurt trust and search |

---

## 12. Measurement for this angle

- **Indexing:** Search Console and Bing URL Inspection on day 7 and day 14 for `/`, `/pricing`, `/about`, `/field` (not `site:`).
- **Entity:** brand query "klarable" first on Google and Bing by day 30; no "Did you mean klarna" by day 60; if it persists, apply F5's steps in order.
- **AI answers:** the 30-prompt panel at baseline, day 45 and day 90 (seo.md s10). Score each answer on three facts: the canonical sentence's meaning, the founders' names, the price model. Day-90 targets as in seo.md.
- **Citations:** Bing Webmaster AI Performance (cited pages, grounding queries); which section anchors appear in referrer URLs.
- **Passage health:** a monthly script that lists every H2's lead sentence and its length, and every FAQ answer's first sentence, and flags any over 150 characters or starting with "it" or "this".
- **On-page:** `data-cta` per placement; sample PDF and template downloads; FAQ items opened (which `<details>`); "How did you hear about us?" split.
- **Trust leaks:** any broken link, console error, `CONFIRM`, placeholder or stale "Last reviewed" older than 90 days fails CI.

---

## 13. What this plan changes relative to the BRIEF blueprint and plan-1

| Change | BRIEF / plan-1 | Plan 3 | Why |
| --- | --- | --- | --- |
| Keyword section | Keyword H2 suggested but no section | Section 4 "What goes into a daily site report", merged with the evening PDF | Template and definition seekers (A4) and assistants get a definition and field list on home (seo.md 4.2 rules 7 and 8, finding 10) |
| Fit | A fit strip under the hero (plan-1) | A full section 6 "Who it's for", with "not for" and "fits with what you have" | Recommendation prompts need fit facts; honest limits build trust (F10) |
| Owner view | Its own section 6 | Folded into section 3, step 3 (Remind moment kept) | Pays for sections 4 and 6 inside R8 |
| Founders in hero | "Omar or Mohammed" | Full names in hero microcopy | First appearance of the entity's people in text for A1 and A2 |
| Sample data | Labelled "Sample" | Labelled and fenced with `data-nosnippet` | F3: keep invented numbers out of snippets |
| Lead sentences | Plain line under slogan headings | Every H2 has a self-contained lead sentence under 150 characters | F1, F4 |
| Nav | Three anchors | Three anchors plus About | F8 real organisation; A6 visitors |
| Verification | Legal footer | Legal footer plus "How to check us" line and visible "Last reviewed" | F8 guidelines 1 and 8 |
| FAQ | 6 to 8 on home | 8 on home plus `/questions` with about 24, chunked by topic, all open | F10 large-FAQ pattern; F1 do not hide answers |
| Pricing | On home | On home plus its own `/pricing` URL | Assistants fetch a pricing URL; the wrong-price risk |
| `WebSite.alternateName` | Not set | `["klarable.com"]` | F5 backup for the Klarna risk |
| Second door | Sample PDF, Try it, share | Sample PDF and free format as useful resources, both ungated, both linking back | Search arrivals take something useful first (F9) |

---

## 14. Decisions this plan needs (defaults in brackets)

1. Approve the canonical sentence, title, meta description and the eleven headings in 9.2. [As drafted]
2. Site-count band for "Who it's for", and whether to state who it is not for. [2 to 20 sites; yes]
3. Full founder names in the hero microcopy. [Yes]
4. `data-nosnippet` on sample mocks. [Yes]
5. Nav with four links including About. [Yes]
6. Pricing unit and disclosure level, and a separate `/pricing` page. [Per active site, everyone included; yes]
7. Legal name, CR, tax card, street address, founding date, for the footer, `/about` and markup together. [Supply before launch]
8. Product names for the two next products: "Klarable Sales" (brand/platform.md) or "Klarable CRM" (current code). [Sales, per the brand file]
9. LinkedIn company page and both founders' profiles, and `rel="me"` back-links on them. [Create this week]
10. Home FAQ: `<details>` with two open, or all answers open. [`<details>` with two open on home; all open on `/questions`]

Every `CONFIRM` in sections 3 to 9 stays off until cleared: no location tracking, office visits, find any day, signed-report versions, photo timestamps, offline sending, no-account PDF delivery, export after leaving, setup times.

---

## Sources

Fetched for this plan (4 Dec 2026):

- Microsoft Advertising, Optimizing your content for inclusion in AI search answers (Oct 2025): https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers
- Google, AI features and your website: https://developers.google.com/search/docs/appearance/ai-features
- Google, Robots meta tag, data-nosnippet and X-Robots-Tag: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag
- Google, Featured snippets: https://developers.google.com/search/docs/appearance/featured-snippets
- Google, Site names: https://developers.google.com/search/docs/appearance/site-names
- Google, Organization structured data: https://developers.google.com/search/docs/appearance/structured-data/organization
- Google, Creating helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Stanford Web Credibility Guidelines: https://credibility.stanford.edu/guidelines/index.html
- NN/g, Trustworthiness in Web Design: https://www.nngroup.com/articles/trustworthy-design/
- NN/g, FAQs Still Deliver Great Value: https://www.nngroup.com/articles/faqs-deliver-value/
- NN/g, Accordions on Desktop: https://www.nngroup.com/articles/accordions-on-desktop/
- Live klarable.com checks by curl: https://klarable.com/

From the repo (all URLs inside them):

- `docs/landing/BRIEF.md` (rules, rulings R1 to R20, blueprint, ideas, claims register, decisions)
- `docs/landing/synthesis/seo.md` (head, page rules, schema, page plan, measurement)
- `docs/landing/synthesis/buyers.md` s4, s5, s7 to s10 (seats, FAQ in the order of worry, content to build)
- `docs/landing/synthesis/competitors.md` s6 to s8 (honest proof, search rules, section ideas)
- `docs/landing/synthesis/conversion.md`, `taste.md`, `benchmarks.md`, `art.md` (via BRIEF rulings and section plans)
- `docs/landing/plans/plan-1.md` (conversion-first plan; NN/g homepage, About Us, sticky header fetches)
- `brand/platform.md` s11 (branded house architecture)
- `apps/website/src/lib/copy.ts`, `products.ts`, `sample.ts` (current copy, `CONFIRM` flags, sample day)

Limit, said once: no live search result page or AI answer was observed for this plan either (search budget spent). Every ranking or citation effect here is a hypothesis to check with the human-run panel in seo.md s11.
