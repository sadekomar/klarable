# Section deep dive: Footer

Written 4 Dec 2026 for `docs/landing/STRATEGY.md` section 6, item "Footer" (lines 515 to 519), and the objection row it owns (D15, "Is this a registered company?"). Revised the same day after a harsh review (end of file). Reader: Omar first, then the agents who build.

Evidence scale is the BRIEF's: **Strong**, **Moderate**, **Weak**, **Omar** (his recorded words), **Hypothesis** (ours, untested with an Egyptian buyer). Copy is a draft. Nothing here invents a customer, number, logo or price. Every legal fact is a bracketed slot that a founder fills from real papers (B1); CI already blocks a build with brackets left in.

Sources read for this: STRATEGY.md (sections 2.5, 4, 5.1, 5.3, 5.5 to 5.7, 6, 7, 9.3 to 9.9, 10, 13), BRIEF.md (rules 14, R8, R10, R15, the footer rows at lines 385, 444, 508, 526, 554, 555, 611), `brand/FINAL.md`, `brand/system/mascot-role.md`, `synthesis/taste.md`, `synthesis/art.md` 2.7, `synthesis/conversion.md`, `synthesis/benchmarks.md`, `synthesis/buyers.md`, `sections/6.10.md` (the close directly above), `research/conversion/c3-trust-zero-customers.md`, `research/seo/s4-entity-schema.md`, `research/buyers/g5-legal-claims-verify.md`, `research/benchmarks/b1-granola.md`, `research/taste/t2-alunaut-ideas.md`, the live footer (`apps/website/src/components/site/footer.tsx`), the live colour tokens (`apps/website/src/app/globals.css`), and the primary sources in section 3. The two Egyptian law texts the design leans on (Law 34 Art. 5 and penalties; Law 119 regulations Art. 133) were re-downloaded and grepped during the review; the quotes hold word for word.

---

## 1. The point first

The footer has one job no other section can do: **prove that a real, registered Egyptian company stands behind the page, and say how to reach it.** Its second job is to hand the visitor and the crawler to the useful pages. Omar's own brief for it is short: "current, muted, not edgy; slim on mobile; final CTA and footer feel like one family" (taste finding 22). Every choice below is checked against those words.

What this deep dive adds to STRATEGY:

1. **The live footer breaks two rules today.** It lists "Klarable CRM" and "Klarable Office" with links to `/crm` and `/office` (`footer.tsx` lines 5 to 9). STRATEGY C13 and `brand/FINAL.md` keep next-product names off the site. Fix it this week, before the redesign: five minutes.
2. **Egyptian law defines what a trader prints, and punishes printing it early.** Law 34 of 1976, Art. 5: the trade name "accompanied by an indication of the commercial registry office with which he is registered and the registration number" on all "printed materials" (E1). The penalties article also punishes anyone who "indicates that he is registered without having actually been registered" (E16). So the legal plate shows the registry office, and it does not exist at all until B1 is done. No "registration pending".
3. **The Egyptian "who is selling" list is six facts.** Law 181 of 2018, Art. 37: name, address, phone, email, CR number, tax card number (E2). It probably does not bind B2B sales, but it is the list an Egyptian buyer has seen on every serious Egyptian site. Matching it reads as "a proper company" (Hypothesis on a Strong text).
4. **The art idea is the building-site licence board.** Building Law regulations Art. 133 make the licensee and contractor fix a sign on the front of every licensed site, "in clear colour and letters that are easy to read", and make them "each be responsible for the information stated on such sign" (E3). Our legal facts sit on a plain plate in that grammar. An engineer reads "site board"; everyone else reads a tidy fact table. No caption explains it, and no decoration is added to sell it.
5. **One wall, not two.** The close (6.10) ends on the complete wall, its bottom course flush with the footer's top edge. On a desktop the close and footer share one viewport. A second stone course under the footer wordmark would repeat the same motif in the same view, breaking "say each thing once". So the footer has no course and no Sky. The wordmark signs off plain, full width, in ink, Granola-style (E15).
6. **Slim on mobile means about one screen.** The first draft targeted 1.6 screens at 375 x 667. That is not slim. Cutting the duplicate links, the duplicate contact row and the copy buttons gets it to about 1.1 to 1.2 screens (section 9).
7. **Launch with email only.** The brief says email now, WhatsApp later. The footer renders the WhatsApp row, the phone and the hours only when B4 and B8 are real. The footer never blocks launch on them.

**Recommendation in one line:** ship option B, the site board: three link groups, a "Talk to us" block (email at launch), the legal facts in a bordered plate on white with one fact per row, the sample note, and the wordmark plain at the bottom. No JavaScript, no motion. Option C's "how to check" lines come later, row by row, only when each is true. Section 6.

---

## 2. The exact visitor question

**In the visitor's words: "Who is behind this, can I check them, and how do I reach a person?"**

Three clauses, three parts of the footer: the plate answers the first two, "Talk to us" the third. STRATEGY's shorter form, "Is this a registered company?", is the core. Three people ask it:

| Who | When | Their words | What settles it |
| --- | --- | --- | --- |
| The owner, before he books | After the close, still unsure | "Is there a company here, or two guys and a domain?" | Legal name and form, CR with registry office, tax card, a Cairo street address |
| Procurement or the accountant, after the demo | Opening a vendor file | "What is their CR and tax card?" | The same facts, one per row, easy to select, in invoice order |
| The owner's partner, forwarded the link | On WhatsApp, on a phone, scrolling straight to the bottom | "Send me something I can check." | The facts, plus a way to reach a person today |

Smaller questions it also answers: "Where is the thing I saw earlier?" (NN/g: users "immediately scrolled down to the footer" when navigation failed them, E5), and "Is the data on this page real?" (the sample note).

---

## 3. Evidence

| # | Finding | Source | Strength | What it means here |
| --- | --- | --- | --- | --- |
| E1 | Law 34 of 1976, Art. 5: every registered trader writes "on all correspondence, printed materials, and documents relating to his trade, his trade name accompanied by an indication of the commercial registry office with which he is registered and the registration number" | Andersen Egypt English translation, https://eg.andersen.com/wp-content/uploads/2025/12/Law-No.-34-of-1976.pdf (re-checked in review) | Strong for the text; Moderate for whether a website is "printed materials" (lawyer) | Print "[Office] Commercial Registry Office, no. [x]" |
| E2 | Law 181 of 2018, Art. 37: before a distance contract the supplier gives "name, address, telephone number, email (if available), commercial registration number, tax card number, professional affiliation (if applicable)". "Consumer" is a buyer for "nonprofessional, non-occupational, or non-commercial needs" | Andersen Egypt English translation, https://eg.andersen.com/wp-content/uploads/2025/07/Law-No.-181-of-2018.pdf (Art. 1, Art. 37) | Strong for the text; probably not binding on B2B (lawyer) | The Egyptian norm. The plate carries the same facts in the same order |
| E3 | Building Law regulations, Art. 133: "The licensee and the contractor shall place a sign in a visible place on the front façade of the property, on which the data indicated in the attached form shall be written in clear colour and letters that are easy to read ... The licensee, the supervising engineer and the contractor shall each be responsible for the information stated on such sign" | Law 119 of 2008 with Executive Regulations, Andersen translation, https://eg.andersen.com/wp-content/uploads/2026/08/Law-No.-119-of-2008.pdf (re-checked in review) | Strong (law text). That buyers read a bordered fact plate as this board is a Hypothesis | Borrow the grammar (labelled rows on a fixed plate), not the official form |
| E4 | Users go to the footer for "contact information, customer service, privacy policy, and terms of use"; "do not hide or collapse the footer"; vague labels like "Resources" confuse | NN/g, Fessenden, "Footers 101", 2019, https://www.nngroup.com/articles/footers/ | Moderate (expert synthesis) | No accordion. Literal group labels |
| E5 | Users "heavily relied on the footer as a fallback"; they want "multiple channels to connect with a real person"; they "wonder who's behind a business" | NN/g, Kaley and Nielsen, "About Us Information on Websites", 2019, https://www.nngroup.com/articles/about-us-information-on-websites/ | Moderate to Strong (qualitative, several countries) | Email at launch; WhatsApp and phone as soon as they exist; About linked |
| E6 | "Show that there's a real organization behind your site" (street address); "Make it easy to contact you"; show "it's been reviewed recently"; "Avoid errors of all types" | Stanford Web Credibility guidelines, Fogg 2002, https://credibility.stanford.edu/guidelines/index.html | Moderate (US, 2002) | Street address, email, a hand-set update date, zero broken links |
| E7 | `legalName`: "The registered, legal name"; `vatID` is "an important trust signal"; Organization data on the home page or one page about the organisation | Google Search Central, Organization structured data, https://developers.google.com/search/docs/appearance/structured-data/organization | Strong | Plate and JSON-LD from one record |
| E8 | "Ensure that the date ... match between the equivalent user-visible and structured values" | Google Search Central, publication dates, https://developers.google.com/search/docs/appearance/publication-dates | Strong | "Page updated" equals `WebPage.dateModified` |
| E9 | Gary Illyes: "changing the copyright date is not significant" | Search Engine Roundtable, 6 Feb 2025, https://seroundtable.com/google-lastmod-date-copyright-38861.html | Moderate (reported posts) | The © year never moves `lastModified` |
| E10 | "Are you changing the date of pages to make them seem fresh when the content has not substantially changed?" is a warning sign | Google, Creating helpful content, https://developers.google.com/search/docs/fundamentals/creating-helpful-content | Strong | Hand-set date only; never `new Date()` |
| E11 | Anchor text should be "descriptive, reasonably concise, and relevant" | Google Search Central, links, https://developers.google.com/search/docs/crawling-indexing/links-crawlable | Strong | "Free daily site report format", not "Template" |
| E12 | `https://wa.me/<number>`, full international number, no zeros, brackets or dashes; `?text=` carries a prefilled message | WhatsApp Help Center, https://faq.whatsapp.com/5913398998672934 | Strong (vendor docs) | When B4 lands: `https://wa.me/20XXXXXXXXXX?text=...` |
| E13 | Targets "at least 24 by 24 CSS pixels" | W3C, WCAG 2.2 Understanding 2.5.8, https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html | Strong | 44 px rows on phones |
| E14 | Egypt PDPL: the privacy notice must be "concise, intelligible, visible and in Arabic" | `research/buyers/g5-legal-claims-verify.md` 7.1, citing CMS and A&O Shearman (not re-fetched) | Moderate until a lawyer confirms | An Arabic privacy link, once the Arabic notice exists |
| E15 | Granola ends on four link columns, "Made with ♥ in Shoreditch", and a full-width wordmark, `aria-hidden` | `research/benchmarks/b1-granola.md` section 10 | Moderate (one benchmark Omar admires) | The plain wordmark sign-off is the precedent |
| E16 | Law 34 penalties: anyone who includes in "printed materials, or documents relating to his trade, a trade name or registration number that is not his own, or indicates that he is registered without having actually been registered" | Same Law 34 translation (penalties article, re-checked in review) | Strong for the text | No legal plate, no "registered" wording and no `legalName` until B1 is real |
| E17 | Live tokens: `stone-600` `#8C8C87` on white is 3.4:1; `stone-500` is 2.1:1 | `apps/website/src/app/globals.css`, contrast computed in review | Strong (measured) | Plate labels cannot be stone. Use `text-2` |

What is missing: no study measures whether printing a CR number lifts B2B demo bookings, in Egypt or anywhere. The case rests on law, credibility guidelines and the "checkable facts" rule (c3). Do not claim a conversion number.

---

## 4. What the footer must contain (the fixed list)

This list does not change between options. Only the presentation does. Each item renders only when it is true and its page exists.

| Group | Items | Source |
| --- | --- | --- |
| Company line | "Klarable makes operations software for construction, contracting and trading companies. Klarable Field, for daily site reports, is the first." | STRATEGY 2.5; approved descriptor, tightened |
| Klarable Field | How it works, Sample evening report, Pricing, Questions | STRATEGY 6, 10 |
| Free resources | Free daily site report format; What is a daily site report?; How to write a daily site report (when live) | STRATEGY 10 |
| Company | About, Security, Privacy, الخصوصية (when the Arabic notice exists), Terms | STRATEGY footer; E14 |
| Talk to us | contact@klarable.com at launch. Then WhatsApp a founder, the +20 number as text, the hours (when B4, B8 are real) | STRATEGY C17, B4, B8 |
| Legal plate | Company [legal name, form]; Commercial register [Office] Commercial Registry Office, no. [x]; Tax card [x]; VAT [x, only if registered]; Address [street], Cairo, Egypt | E1, E2, E16, B1 |
| Sample note | "Mock-ups on this page use a sample company and invented data." | STRATEGY 5.3 rule 10 |
| Sign-off | The wordmark, full width, ink, `aria-hidden` | E15; point 5 |
| Bottom line | © [year] [legal name] · Page updated [date] · Credits · LinkedIn (when it exists) | Convention; E8 |

**Cut from the first draft, and why.** "Book a demo" from the link list: the close's button sits directly above, and the header carries it on every other page. The "Contact" row inside the plate: email and phone already live in "Talk to us"; say each thing once. "Last reviewed" inside the plate: there it reads as "the legal facts were checked on this date", yet it is wired to the page's `dateModified`, which moves on any copy change. It becomes "Page updated" in the bottom line, where it means what it says. The copy buttons: values are plain selectable text with `user-select: all`, so one tap or click selects the whole number. No JS, nothing to crowd the plate.

**Never in the footer:** next-product names (C13), social icons for profiles that do not exist, a newsletter field (O28; PDPL consent), a floating WhatsApp bubble, WhatsApp logo or green (R10, 5.7), testimonials or "as seen in", any count of customers, users or sites, a Gulf address, "Klarna", a top border rule (the close's wall is the edge).

**If B1 is not done by launch:** STRATEGY calls it a blocker, and it is. If the founders still overrule, the plate is left out entirely, the address reads "Cairo, Egypt" in the bottom line, the © line uses "Klarable", and `legalName`, `taxID` and `streetAddress` stay out of the JSON-LD. Printing a registration that does not exist is an offence (E16), not just a trust risk.

---

## 5. Three ways to show it

### Option A: The plain ledger (simple, static)

**What it is.** The conventional SaaS footer done carefully. Company line, three link columns plus "Talk to us", then one line of legal facts joined by middots, the sample note and the wordmark.

**What it communicates.** "A normal, tidy company." Every fact is there. Nothing about it is ours.

**Cost.** Half a day. No JS.

**Risk.** Low on function, high on goal 1. One long line of facts wraps into an unreadable string on a 360 px phone ("Klarable LLC · CR 12345, Cairo Office · Tax card 123-456-789 · ..."), so procurement cannot select one value cleanly. It wastes the one place where "accountable Egyptian company" can be said without words.

### Option B: The site board (static, art-directed). Recommended

**What it is.** Same links and contact as A. The legal facts sit on a **plate**: a rectangle on the white ground, 1 px border in `line`, the site's standard small radius, padding equal to the gutter. Inside, a two-column `<dl>`: labels in Plex Sans 14 px `text-2`, values in Plex Sans 15 px ink with tabular figures and `translate="no"`. No corner screws, no mono, no stamp.

```
 ┌──────────────────────────────────────────────────────────┐
 │  Company              [Legal name], [legal form]         │
 │  Commercial register  [Office] Commercial Registry       │
 │                       Office, no. [x]                    │
 │  Tax card             [x]                                │
 │  Address              [street], Cairo, Egypt             │
 └──────────────────────────────────────────────────────────┘
```

Under the plate: the sample note. Then the wordmark, full width, ink. Then the bottom line.

**Why no screws.** The first draft drew four ink dots as screws. They explain nothing and exist to sell the metaphor, which is the definition of decoration Omar rejects ("art explains; it is never mood decoration", taste 4.9). If the plate only reads as a site board with screws, the metaphor is too weak to carry, and the plate still works as a clean fact table. Without screws it cannot read as a joke or an official imitation.

**Why Sans, not Mono.** Taste ruling 2.13 keeps Plex Mono for data inside product objects and for image captions. A stone mono label column is one step from the "mono eyebrow" Omar dislikes. Tabular Sans figures keep numbers aligned without it.

**What it communicates.** "A registered company that stands behind what it prints", in the buyer's own visual grammar, with each value on its own row.

**Cost.** Under a day: HTML and CSS only. About 70 DOM nodes plus the wordmark SVG. Screen readers announce "Commercial register: ...".

**Risk.**
- The site-board reading is a Hypothesis. If owners do not see it, nothing is lost: it is still the clearest way to show the facts. **[check]** five-second test with three owners: "What is this box?" Pass = "company details".
- Imitating an official form: we copy labelled rows on a plate, not the regulation's form. Low.

### Option C: The board that says how to check (later, row by row)

**What it is.** Option B, plus one line under a row saying how to verify that fact, inside a native `<details>` opened by "How to check these". The facts stay visible; only the check lines fold (E4). The founders can send `klarable.com/#check` when procurement asks for papers.

| Row | Check line (draft; each true or cut) |
| --- | --- |
| Commercial register | "[How a third party confirms a CR number in Egypt]." [Only once the founders' accountant confirms the real route. The first draft's "Ask any registry office" is unverified and is cut.] |
| Tax card | "Printed on every invoice we send." [Only once we invoice.] |
| Address | "Visit us by appointment." [Only if it is a staffed office; F-1.] |
| Founders | "Omar Sadek and Mohammed Shoukry, on LinkedIn." [Links with `rel="me"` once profiles exist.] |

**Cut from the first draft:** the screw turn and the block settle (motion with no meaning, on the least-seen screen, right under the close's own reveal), and the changelog behind "Last reviewed" (a changelog belongs on its own page, linked from About; three entries in a footer read as thin).

**Cost.** One day once the lines are true. No JS needed; an optional 1 KB hash listener opens it at `#check`.

**Risk.** Truth. Each line is a promise; a false check line is worse than none (STRATEGY D14). Ships row by row, never as a set.

### Side by side

| | A ledger | B site board | C with checks |
| --- | --- | --- | --- |
| Answers "who, can I check, how to reach" | Yes, hard to read on a phone | Yes, one fact per row | Yes, plus how to verify |
| Goal 1, crafted and ours | Weak | Strong | Strong |
| Goal 2, crawlable facts | Yes | Yes | Yes |
| JS / motion | 0 / none | 0 / none | 0 to 1 KB / none |
| Build | 0.5 day | Under 1 day | +1 day, after facts |
| Truth risk | Low | Low (B1 only) | High until each line is confirmed |
| At launch | Fallback | **Yes** | Later |

---

## 6. Recommendation

**Ship option B at launch.** It answers the question fully, looks like nobody else's footer, costs under a day, has no motion and carries no truth risk beyond B1.

**Add option C rows after launch,** each only when its line is true. Founders' LinkedIn will likely be first.

**Fix the live footer now,** independent of the redesign: remove "Klarable CRM" and "Klarable Office" and their links; point "Questions" at `/#questions` (the section 6.9 anchor); remove the `border-t` (the close's wall will be the edge); keep the email.

---

## 7. Copy draft

A footer has no headline. The company line does the headline's job; the plate does the body's.

**Company line (body, 16 px, ink, max 52ch):**
> Klarable makes operations software for construction, contracting and trading companies. Klarable Field, for daily site reports, is the first.

"Egypt first, then the Gulf" is cut from the visible line: a Gulf visitor reads it as "not for me yet", and the address row already says Egypt. The market plan stays in `/about` and `Organization.areaServed`. **[Omar]** if he wants it back.

**Link groups (label Plex Sans 600 15 px ink; links 16 px `text-2`, ink on hover, 44 px rows on phones):**

| Klarable Field | Free resources | Company | Talk to us |
| --- | --- | --- | --- |
| How it works (`/#how-it-works`) | Free daily site report format (`/daily-site-report-template`) | About (`/about`) | contact@klarable.com |
| Sample evening report (`/sample`) | What is a daily site report? (`/guides/what-is-a-daily-site-report`) | Security (`/security`) | WhatsApp a founder (when B4) |
| Pricing (`/#pricing`, or `/pricing` once it exists) | How to write a daily site report (when live) | Privacy (`/privacy`) | +20 [x xxx xxx xxxx] (when B4) |
| Questions (`/#questions`, or `/questions` once it exists) | | الخصوصية (`/privacy/ar`, `lang="ar" dir="rtl"`, when the notice exists) | [Sunday to Thursday, 9:00 to 18:00 Cairo time] (when B8) |
| | | Terms (`/terms`) | |

Labels are literal on purpose (E4, E11). "Free daily site report format" carries the search phrase the page targets. The hours bracket uses Egypt's Sunday to Thursday week; the founders confirm their real hours (B8).

**The plate:** as drawn in option B. Order follows Art. 37 and an Egyptian invoice: company, register, tax card, (VAT), address.

**Sample note (Plex Sans 14 px, ink, under the plate, `data-nosnippet`):**
> Mock-ups on this page use a sample company and invented data.

**Bottom line (14 px, `text-2`):**
> © [year] [Legal name] · Page updated [3 Dec 2026] · Credits · LinkedIn

**Microcopy.**
- WhatsApp prefilled text (when B4, URL-encoded, E12): "Hello, I have a question about Klarable Field. (from the site footer)". Short, and the source tag reads as a normal sentence, not a code.
- `aria-label` on the WhatsApp link: "WhatsApp a founder (opens WhatsApp)".
- Option C toggle: "How to check these". Open: "Hide".
- Wordmark: `aria-hidden="true"`; no extra "Klarable home" link (the header wordmark links home).

**What not to write.** No wit in the plate. No sign-off line: "Made in Cairo" would repeat the address row and the hero's market line. The wordmark is the sign-off.

---

## 8. SEO and AI role

1. **The entity in plain HTML.** The footer is the one place on every page where the legal name, the registry facts, the street address and the email appear as visible text. One source, `src/lib/entity.ts`, renders both the plate and the JSON-LD (`legalName`, `taxID`, `vatID`, `address.streetAddress`, `email`, later `contactPoint.telephone`). CI's same-words diff covers the footer.
2. **Same day, everywhere.** When B1 lands, the footer, `/about`, JSON-LD, LinkedIn and Crunchbase get the facts in one sitting (STRATEGY 9.9 item 3).
3. **The company line is the assistant's answer.** It appears verbatim in the footer, `/about` and `Organization.description`, and states a category, which separates Klarable from Klarna without naming it (2.6).
4. **Internal links** pass equity to the free format and the guides with descriptive anchors (E11).
5. **Dates.** "Page updated" is hand-set and equals `WebPage.dateModified` and the sitemap `lastModified` for `/` (E8, E10). The © year never moves either (E9).
6. **Snippets.** The sample note gets `data-nosnippet`, so "invented data" never becomes the search snippet. The plate does not.
7. **No markup tricks.** No `LocalBusiness` until there is a staffed office (`s4-entity-schema.md`). No `aggregateRating` until real reviews exist.

---

## 9. Accessibility and mobile

**Structure.**
- One `<footer>` (`contentinfo`) per page. Each link group is a `<nav aria-label="...">`; "Talk to us" is an `<address>`.
- Group labels are `<p>`, not headings, so the heading outline stays at one H1 and ten H2s. If an accessibility review wants a heading, add one visually hidden `<h2>Company details and contact</h2>`.
- The plate is a `<dl>`. No table, no image of text.
- The Arabic privacy link carries `lang="ar"` and `dir="rtl"`.
- The wordmark is an inline SVG, `aria-hidden="true"`, `focusable="false"`.

**Contrast.** Plate labels and the bottom line use `text-2`, never stone: `stone-600` is 3.4:1 on white and fails 4.5:1 (E17). The sample note is ink: it is a truth statement, not fine print. 14 px is the floor here.

**Targets.** Every link a 44 px row on phones (the live `min-h-11` does this). `tel:` and `wa.me` links 44 px when they exist.

**Phone layout (360 to 375 px), top to bottom:** company line; "Talk to us" (email; WhatsApp first once it exists); the three link groups in a two-column grid (Klarable Field beside Free resources, Company below left); the plate full width, labels above values below 420 px so no value wraps mid-number; the sample note; the wordmark; the bottom line, wrapping to two lines. Target height: **about 1.1 to 1.2 screens at 375 x 667** (estimate from the type scale, not measured). **[check]** Playwright measures it; fail above 1.3 screens.

**Family with the close.** Same white ground, no top rule. The close's wall bottom course sits on the footer's top edge (6.10). The footer's left edge and column grid match the close's container.

**No accordion** (E4). **No motion** in option B or C.

**Real-phone pass (11.2).** WhatsApp in-app browser: `wa.me` opens the chat on Android and iPhone. 200% text: the plate reflows with no horizontal scroll. Chrome Translate to Arabic: plate values marked `translate="no"` stay untouched.

---

## 10. Questions for Omar and the founders

| # | Question | Default |
| --- | --- | --- |
| T-F1 | Footer sign-off: the wordmark plain (one wall on the page, the close's), or the wordmark on its own stone course as STRATEGY first said? | Plain |
| T-F2 | The plate: 1 px border on white, or the site's grey container with no border? (Show both at 375 px.) | Border on white |
| T-F3 | Keep "Egypt first, then the Gulf" in the visible company line? | Cut; keep in About and schema |
| B1 (exists) | Legal name and form, registry office and CR number, tax card, VAT if any, street address | Launch blocker for the plate |
| B4, B8 (exist) | WhatsApp number, who carries it, the hours | Not a footer blocker: email ships alone |
| F-1 | Is the street address a staffed office we would welcome a visitor to? If not, print "Cairo, Egypt" and leave `streetAddress` out | Ask |
| F-2 | Lawyer: does Law 34 Art. 5 apply to the website, and is the B2B reading of Law 181 Art. 37 right? | Print the facts either way, once real |
| F-3 | Remove CRM and Office from the live footer this week | Yes |

---

## 11. Build notes for agents

- Source of truth: `src/lib/entity.ts`. The footer reads `legal`, `contact`, `pageUpdated` and the company line from it; nothing hard-coded in `footer.tsx`.
- Rows and links render only when their value is non-null and their route exists at build time. A check walks the link list against `app/` routes and fails on a 404. A group left with one link merges into its neighbour; never a label over a single link (Omar: empty slots read as broken).
- Brackets never reach HTML (existing CI rule). `legalName` and the plate are absent until B1 (E16).
- Sky and stone audit: the footer contains no wall art and zero Sky fills.
- Events (11.3): `whatsapp_open{source:"footer"}` once WhatsApp exists; `email_open{source:"footer"}` on the mailto.
- Measure later: footer clicks by link. Any link with zero clicks in 60 days is a candidate to cut.

---

## Sources

- Law 34 of 1976 (Commercial Register), Andersen English translation: https://eg.andersen.com/wp-content/uploads/2025/12/Law-No.-34-of-1976.pdf (Art. 5 and penalties re-checked in review)
- Law 181 of 2018 (Consumer Protection), Andersen English translation: https://eg.andersen.com/wp-content/uploads/2025/07/Law-No.-181-of-2018.pdf
- Law 119 of 2008 (Building Law) with Executive Regulations, Andersen English translation: https://eg.andersen.com/wp-content/uploads/2026/08/Law-No.-119-of-2008.pdf (Art. 133 re-checked in review)
- NN/g, Footers 101 (2019): https://www.nngroup.com/articles/footers/
- NN/g, About Us Information on Websites (2019): https://www.nngroup.com/articles/about-us-information-on-websites/
- Stanford Web Credibility guidelines: https://credibility.stanford.edu/guidelines/index.html
- Google, Organization structured data: https://developers.google.com/search/docs/appearance/structured-data/organization
- Google, publication dates: https://developers.google.com/search/docs/appearance/publication-dates
- Google, Creating helpful content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google, crawlable links and anchor text: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- Search Engine Roundtable on Illyes and copyright dates (2025): https://seroundtable.com/google-lastmod-date-copyright-38861.html
- WhatsApp Help Center, click to chat: https://faq.whatsapp.com/5913398998672934
- W3C, WCAG 2.2 Understanding 2.5.8: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- Internal: `synthesis/taste.md`, `sections/6.10.md`, `apps/website/src/app/globals.css`, `research/buyers/g5-legal-claims-verify.md` (PDPL, not re-fetched), `research/benchmarks/b1-granola.md`, `research/seo/s4-entity-schema.md`, `research/taste/t2-alunaut-ideas.md`.

Note on a STRATEGY citation: the footer row quotes Google, "Avoid changing a page's date unless the content has substantially changed". That sentence was not found on Google's current publication-dates page. Replace it in STRATEGY with E10's wording.

---

## Review (4 Dec 2026)

A harsh pass as a cold visitor, a conversion reviewer and Omar's taste (`synthesis/taste.md`). The research held; the design drifted from Omar's rules in eight places, now fixed above.

1. **Cream ground.** The plate was "cream ground" and contrast was checked "on cream". Omar overrode cream for white (taste 2.6; `globals.css`). Now white.
2. **Not slim.** 1.6 phone screens against Omar's "slim on mobile". Cut "Book a demo" (the close is directly above), the plate's Contact row (duplicate of "Talk to us") and the copy buttons. Target now about 1.1 to 1.2 screens, with a Playwright fail at 1.3.
3. **Two walls in one view.** The close ends on the full wall into the footer; a second stone course under the wordmark repeated it in the same desktop viewport. Dropped (T-F1 lets Omar overrule). The first draft's "slightly sagging" string line was also inaccurate: a mason's line is pulled taut, and taste says a wrong drawing is a bug.
4. **Decoration.** The corner screws sold the metaphor without explaining anything. Cut. Mono labels in stone broke ruling 2.13 and failed contrast (`stone-600` 3.4:1). Now Sans labels in `text-2`.
5. **A date with the wrong meaning.** "Last reviewed" inside the legal plate implied the facts were checked that day, while being wired to the page's `dateModified`. Moved to the bottom line as "Page updated".
6. **WhatsApp as a launch dependency.** The brief says email now, WhatsApp later. The footer now ships with email alone.
7. **Option C overreach.** "Ask any registry office" was an unverified promise, the screw and block motions had no meaning, and a footer changelog would read thin. All cut; C is now check lines only, each shipped when true.
8. **Small errors.** "Questions" pointed at `/questions` in one table and `/#questions` in another; the © year was hard-coded to 2026; hours assumed Saturday to Thursday. Fixed or bracketed.

Added: the Law 34 penalty clause (E16), which turns "no plate before B1" from a trust preference into a legal reason. Both Egyptian law quotes were re-downloaded and match. The question is sharper: "Who is behind this, can I check them, and how do I reach a person?" Each clause maps to one part of the footer.

Still open and unmeasured: whether owners read the plate as a site board (five-second test), and the footer's real phone height.
