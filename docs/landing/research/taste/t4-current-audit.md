# T4. Audit of the current klarable.com

Date: 4 Dec 2026. Commit audited: `136c574` (main). The live site at https://klarable.com serves the same build (same title, H1, OG tags; Vercel).

Method:
- Built and ran it locally (`pnpm --filter website build && start`), and checked live.
- Playwright + Chrome screenshots at 1440x900 (desktop) and 390x844 @2x (mobile): fold, every section, full page. Files in `docs/landing/research/taste/t4-shots/` (`desktop-*.png`, `mobile-*.png`, `desktop-page-field|crm|about.png`).
- Lighthouse 12 (headless Chrome, default mobile throttling and `--preset=desktop`), local and live. Raw JSON in `t4-shots/lh-*.json`.
- Read every file under `apps/website/src/components/v2`, `site/`, `app/`, `lib/copy.ts`, `lib/products.ts`, and the brand rules in `brand/FINAL.md`, `brand/taste.md`, `brand/canon.md`, `brand/system/mascot-role.md`.

Note: the web search budget for this run was used up by other tracks, so I could not check Google's index for klarable.com. I used WebFetch on primary sources instead.

---

## 1. Verdict in five lines

1. The bones are good: one clear product (daily site reports), honest sample data, interactive phone mocks, the PDF receipt, calm grey containers, fast desktop, 100 on accessibility, best practices and SEO.
2. The hero fails the job Omar set it. Its biggest visual is four cartoon blocks, not the product. Nothing above the fold shows a report, a phone or a PDF, and the words "Klarable Field" never appear in the hero.
3. The crew is everywhere: 20 character instances across 9 sections, including the founders' portraits. This breaks the brand's own rule (`mascot-role.md`: "One at a time", "a wall of faces is surveillance", hero crew "≤ 28 px inside a product card").
4. Search basics are missing: no `robots.txt`, no `sitemap.xml`, no canonical, no structured data, a generic title and meta description that never say "daily site report".
5. 26 claims in the code are still marked `CONFIRM`; several shipped claims (offline, photo location, 30-minute office visits, "their engineers use them every day") are unverified.

---

## 2. What the page is today (home, top to bottom)

| # | Section (component) | What it shows | Crew on screen |
| --- | --- | --- | --- |
| 1 | Hero (`v2/hero.tsx`) | H1 "Every site's daily report, on your phone by evening." Sub, 2 buttons, "We show it to you in 30 minutes..." Left: big blue block (190 px) in a scatter of 12 props. Right: 3 blocks (180 px) and 10 props. Mobile: all 4 blocks above the H1 | 4 |
| 2 | "Before anyone asks." (`v2/owner.tsx`) | Owner's phone + laptop, 4 of 5 sites sent, press Remind for the late site; Chaser hops over | 1 |
| 3 | "See how fast your engineer sends it." (`v2/try.tsx`) | 4-step phone demo: people by trade, delay, photo, sign | 3 |
| 4 | "A PDF every evening." (`v2/pdf.tsx`) | Inbox + PDF receipt, SENT stamp lands, paper plane flies to inbox | 1 |
| 5 | "How it starts." + FAQ (`v2/rest.tsx`) | 3 step cards with a block each; 10 FAQ items, sticky left column with a block | 4 |
| 6 | "Made for real sites." (`v2/rest.tsx`) | Bento: Arabic toggle, timestamped photo, tomorrow's plan, calendar | 1 |
| 7 | "Built one day at a time." | Founders, each drawn as a crew block, no photos | 2 |
| 8 | "See it on your own sites." | Final CTA, whole crew on a wall | 4 |

Totals: 16 headings, about 775 words, desktop page 7,295 px (8.1 screens), mobile 10,723 px (12.7 screens). 8 "Book a 30-minute demo" buttons on the page plus the header. No console errors.

Section order oddity: the FAQ sits in the middle (section 5), before the features bento and founders. Most B2B pages put FAQ near the end, after proof and before the last CTA.

---

## 3. Keep / drop

### Keep (Omar likes these, and the evidence backs them)

| Keep | Why | Notes for the rebuild |
| --- | --- | --- |
| **The PDF receipt** (`PdfPage` in `v2/mocks.tsx`, section 4 and the "See a sample report" dialog) | It is the product's output, the thing the owner pays for. It reads in a second: site, date, report number, people 26, equipment, work done, deliveries, delays, safety, tomorrow, two signatures. It is the most "real" object on the page. | Promote it to the hero. Fix: the SENT stamp covers the project manager's signature line (desktop and mobile). On mobile the receipt overlaps the inbox and wraps "New Cairo · Wed 2 Dec 2026" over three lines. |
| **The containers** (rounded 24-28 px grey `#F5F7FA` cards on white) | Calm, consistent, make every mock feel like an object on a table. Simple and premium. | Keep the radius scale and the one-grey system. Consider one warmer or Sky-tinted container per page for rhythm. |
| **The simplicity** | One product, one action, short sentences, no jargon, honest "Klarable is new". 775 words is lean. | Keep the copy rules. Don't let the rebuild bloat. |
| **The "Made for real sites" bento** (`Details`) | 4 concrete, checkable facts, each with a small real UI fragment (language toggle, timestamped photo, plan list, calendar). Asymmetric grid (tall left card, wide bottom card) gives rhythm. | Keep the layout. Replace the tall left card's big block with a product fragment (Arabic report screen); keep the crew out or tiny. Add more cards (offline, signatures, PDF to consultant, weekly totals) once each is confirmed true. |
| **Interactive owner dashboard** ("press Remind") | Lets the owner feel the product. "Before anyone asks." is an approved line. | Keep the interaction. Remove the Chaser from the dashboard: `mascot-role.md` says "Never on the owner dashboard". |
| **The 4-step "Try it" phone** | Shows how little the engineer types. Real trades, real counts. | Keep. Drop the 3 blocks beside it (on mobile they push the phone down by about 250 px). |
| **Sample data discipline** (`v2/data.ts`) | Invented private sites, Egyptian work week, consistent Wed 2 Dec 2026. Calendar is correct (1 Dec 2026 is a Tuesday). | Keep. Fix the 17 vs 26 people conflict between `/field` (old `DAY` data) and home. |
| **Contact dialog** (`site/contact-button.tsx`) | A native `<dialog>` with copy-email, so the CTA works on a laptop with no mail app. "Talk to Omar or Mohammed." is human. | Keep. Add WhatsApp when there is a number. Add a calendar booking link later. |
| **Technical base** | Static, 3 runtime deps (next, react, react-dom), ~320 KiB total, CLS 0, a11y 100, skip link, `aria-live` on demo state, reduced-motion path in the crew engine. | Keep the no-dependency discipline. |

### Drop or change

| Drop / change | Why |
| --- | --- |
| **The mascot-led hero** | Omar: "unclear and mascot-focused". The crew blocks take 55% of the desktop hero width and the first 27% of the mobile screen. No product is visible above the fold. NN/g: users decide in about 10 seconds; "you must clearly communicate your value proposition within 10 seconds" ([NN/g, How long do users stay](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/), strong evidence: Microsoft Research, 2 billion dwell times). It also breaks `mascot-role.md` ("Website hero: No, or tiny in a product card ≤ 28 px"; "Lead the website with the headline and a real site photo"). Note the conflict: `taste.md` (2 Dec) says "The character leads the website". Omar's new feedback supersedes that; the rebuild should update `taste.md` so the next agent doesn't revert. |
| **Crew on every section** | 20 instances. Mascot rules: "One at a time", "Has a job. If you can't name the state, cut it", "A wall of faces is surveillance (canon 7)". Most appearances have no state: step cards, FAQ, founders. Keep at most 2-3 earned moments (report Sent, maybe the final CTA as a quiet "one Sky block = today" wall). |
| **Founders drawn as blocks** | A 55-year-old owner wants to see who he'll meet. Mascot faces in place of people weaken trust in a zero-customer company. Use real photos (or a clean typographic card until photos exist). |
| **12-prop confetti around the hero** (sparkles, bolts, dots, trowel, brick, cone, plane, sun) | Reads as generic illustration kit, competes with the H1, and adds to mobile main-thread work. Canon 9 "Crafted: nothing that looks generated". |
| **Hero subline fade with 600 ms delay** | The LCP element on mobile is the hero subline, and it is hidden by the `k-fade-up` animation with `--d: 600ms`. web.dev lists "The element is being hidden by some other code" as an LCP render-delay cause ([web.dev, Optimize LCP](https://web.dev/articles/optimize-lcp)). Show hero text at once. |
| **FAQ in the middle** | Move after the features and founders. |
| **Old product pages** (`/field`, `/crm`, `/office`, `/about`) | Built from the v1 components (`components/home/*`, `crew/live-block`), different container width (content starts at x=72 while header starts at x=192 on desktop), different sample data (17 people), an "All products" button linking to `/#products`, an anchor that no longer exists on home. `FINAL.md` says "CRM and Office exist but are not for the website yet", yet the footer links to both. Either rebuild `/field` on v2 and remove `/crm` and `/office`, or noindex them. |
| **Dead code** | `components/home/*`, `crew/*`, `field/*`, `mocks/*` are only used by the old pages; `crew/awake-wall`, `brand/Wall` etc. need a check. Delete with the old pages. |

---

## 4. Communication: does a stranger get it in seconds?

Five-second read of the desktop fold, as a stranger:
- I see four cartoon blocks with eyes and scattered icons. First guess: a kids' app, a game, or a design tool.
- The H1 helps: "Every site's daily report, on your phone by evening." But "site" is ambiguous (website? building site?). Nothing says construction until "site engineers" in the sub.
- No product name in the hero. "Klarable" appears only as the logo; "Klarable Field" appears first in section 4 (inbox sender).
- No picture of the output (PDF, dashboard) above the fold.
- Who it's for (contractors, Egypt) is not on the page above the fold. "Construction" appears nowhere on the home page body; only in the meta description.

NN/g homepage guideline: "Start the page with a tagline that summarizes what the site or company does", especially for a new company; and "Begin the TITLE tag with the company name, followed by a brief description" ([NN/g, Top 10 homepage guidelines](https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/), strong, long-standing). The title passes ("Klarable: operations software for contractors"). The tagline half-passes.

Fix direction (for the hero track): say construction explicitly ("Daily site reports for construction companies" as an eyebrow or in the H1), name Klarable Field, and put the phone-to-PDF object in the hero.

---

## 5. Branding: does it look world-class?

What works:
- R15 wordmark, IBM Plex Sans/Mono, ink buttons, generous whitespace, consistent radii. Typography is tight and well set (tracking -0.02 to -0.03 em on display).
- Mocks are drawn in code, crisp at any size, with real-feeling data.

What holds it back:
- **No real site photography anywhere.** `FINAL.md` and `mascot-role.md` both name real site photography as Level 1 identity ("everywhere, always present"). The only "photo" is an SVG crane drawing. Canon 8: "Real context. Shown on a phone, a site...; never only on a white page." The page is entirely on white.
- **Palette drift.** `FINAL.md`: cream ground, Sky 10%, sun and coral 1.5% each. The site is white + greys (Omar's 2 Dec override, fine), but the confetti props push sun, coral and Sky far above their proportions in the hero.
- **The crew render is 2D, flat, warm**, which follows canon 10. But at hero size, with crude flat sides and simple faces, it reads closer to a children's brand than to Linear/Granola craft. At small sizes it is charming.
- **Section rhythm is repetitive**: text-left/mock-right, mock-left/text-right, centred, cards, cards, centred, text-left/art-right. Each section is the same light-grey-card-on-white. There is no visual climax, no full-bleed moment, no colour field.
- **Mobile**: the PDF card is cramped (receipt overlaps inbox; block mascot overlaps receipt); hero spends the top 27% of the screen on blocks before any words.

---

## 6. SEO and AI discoverability

| Check | Status | Evidence |
| --- | --- | --- |
| Lighthouse SEO | 100 (local and live) | `lh-live-mobile.json` |
| `robots.txt` | **404** (local and live) | curl |
| `sitemap.xml` | **404** | curl. Google: a small site may not need one, but "Googlebot might not discover your pages if no other sites link to them" ([Google, Sitemaps overview](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview)). A new domain with no backlinks is exactly that case. Add `app/sitemap.ts` and `app/robots.ts`, submit in Search Console and Bing Webmaster Tools. |
| IndexNow | Not set up | Bing, Yandex, Naver, Seznam, Yep use it; "your submission will be shared across all IndexNow-enabled search engines" ([IndexNow FAQ](https://www.indexnow.org/faq)). Cheap way to get into Bing (which also feeds ChatGPT search and Copilot). |
| Canonical | **Missing** | No `alternates.canonical` in metadata |
| Structured data | **None** | No JSON-LD. Google recommends Organization markup "on your home page" to set the logo and identity ([Google, Organization](https://developers.google.com/search/docs/appearance/structured-data/organization)). Add `Organization` (name, url, logo, email, address Cairo) and `SoftwareApplication` for Klarable Field. Skip fake ratings. |
| Title | "Klarable: operations software for contractors" | Lacks the query people type: "daily site report", "construction daily report app". Suggest "Klarable Field: daily site reports for construction companies". |
| Meta description | "Operations software for construction, contracting and trading companies." | Generic; says nothing about the daily report, PDF or phone. |
| H1 | "Every site's daily report, on your phone by evening." | Contains "daily report" but not "construction" or "site report". |
| Body copy | 775 words | Thin for ranking. FAQ is good crawlable text (native `<details>`). |
| `llms.txt` | 404 | Optional; low evidence it matters, but cheap. |
| OG image | Present, 1200x630, wordmark + descriptor | Good. |
| Product pages | `/field` title "Klarable Field: daily site reports" | Best-titled page, but on the old design. `/crm`, `/office` describe unbuilt products and are indexable. |
| Indexing status | **Not verified** | Search budget exhausted this run. Next step: check `site:klarable.com` in Google and Bing, and Search Console coverage. |

---

## 7. Lighthouse

Run 4 Dec 2026, Lighthouse 12, headless Chrome. Mobile = default Moto G Power emulation with 4x CPU slowdown and slow 4G.

| Run | Perf | A11y | Best pr. | SEO | FCP | LCP | TBT | CLS | Speed Index | Weight |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Live, mobile | **87** | 100 | 100 | 100 | 1.3 s | **2.8 s** | **340 ms** | 0 | 2.7 s | 318 KiB |
| Live, desktop | 100 | 100 | 100 | 100 | 0.4 s | 0.6 s | 20 ms | 0 | 0.8 s | 326 KiB |
| Local, mobile | 83 | 100 | 100 | 100 | 1.4 s | 3.5 s | 350 ms | 0 | 2.1 s | 324 KiB |
| Local, desktop | 100 | 100 | 100 | 100 | 0.4 s | 0.7 s | 30 ms | 0 | 0.8 s | 332 KiB |

Mobile problems (live):
- **LCP 2.8 s, above the 2.5 s "good" line** ([web.dev](https://web.dev/articles/optimize-lcp)). LCP element = the hero subline, delayed by its 600 ms fade-in.
- **Main thread 5.3 s, JS boot 2.0 s, 4 long tasks** (longest 259 ms). Cause: the crew engine (`crew3/stage.tsx`) runs one `requestAnimationFrame` physics loop per stage at a 1/120 s step, and the home page mounts about 13 stages (20 characters). Each also tracks the cursor.
- DOM 1,423 elements (Lighthouse flags above ~800): mostly hand-drawn SVG props and crew paths.
- 30 KiB unused JS, 14 KiB legacy JS polyfills, one render-blocking CSS file.
Fixes: fewer crew stages; pause loops off-screen (IntersectionObserver) and when idle; render hero text without delay; lazy-mount stages below the fold.

---

## 8. Every unverified claim

Marked `CONFIRM` in code: 26 lines. The ones shipped on the live home page, plus product-page claims with no marker:

| Claim (where) | Risk |
| --- | --- |
| "We show it to you in 30 minutes, at your office or on a call." (hero line, finale, start step 1) | Office visits outside Cairo or in the Gulf may not be offered. |
| "Photos keep their time. Every photo shows when it was taken and on which site." (bento) | Needs to be true in the app (EXIF or server time, site tag). |
| "Find any day. Pick a date and read that day's report." (bento) | Needs a date picker in the app. |
| "Klarable Field started as apps Omar built for two contracting companies in Egypt. Their engineers use them on site every day." (founders) | "Every day" is a usage claim about client companies (Alunaut, Argonaut). Also touches the unsigned code-transfer rule in `CLAUDE.md`: the page says Field "started as" those apps. |
| "Mohammed Shoukry... Meets you and sets up your first site." | Role claim. |
| "Tell us about one site and we set up its first report." (finale) | Service promise. |
| "How much does it cost? A monthly price... we send you the price in writing." (FAQ) | Pricing model not decided publicly. |
| "Will my engineers use it? On the first day we sit with your engineers..." (FAQ) | Service promise. |
| "Who can see our records? ...Each company's records are kept apart." (FAQ) | Security claim; true by design per `CLAUDE.md`, needs the product to exist that way. |
| "Does it track where my people are? No." (FAQ) | Conflicts with "Photos with time and place" on `/field` and "on which site" on home. Location on photos is location data. Reconcile. |
| "Press Remind and the engineer gets a message." (owner) | Needs a reminder feature (push, SMS or WhatsApp). |
| "Weekly totals, from the daily reports." (owner) | Needs the week view. |
| "Each evening the report also comes as a PDF by email, to the people you choose." (pdf) | Core claim; `FACTS` says checked in the app's code. Confirm the "people you choose" part. |
| "Every report is saved. Open any day again." (pdf) | Same as "Find any day". |
| "See how fast your engineer sends it." / "Four short steps" (try) | Implies speed; the real report has 9 parts, not 4. |
| "In Arabic for your engineers... Each engineer picks their own." (bento) | Per-user language switch must exist. |
| "Works without signal... It sends when the phone is back online." (`/field`, no marker) | Offline sync is a hard feature; high risk if untrue. |
| "Photos with time and place" (`/field`, no marker) | See tracking conflict above. |
| "Signed by the site engineer, the project manager and the safety officer" (`FACTS`, old pages) | Home PDF shows only 2 signatures. |
| All of `/crm` and `/office` features ("Reminders go to the person who owns the deal", "every Sunday morning", "RFQs into quotes") | Products not launched; `FINAL.md` says not for the website yet. |

No invented customers, logos, testimonials, numbers or prices were found. Good.

---

## 9. Smaller bugs found

- SENT stamp covers the project manager's signature on the PDF (desktop and mobile).
- Mobile PDF card: receipt overlaps inbox; mascot overlaps receipt.
- Section screenshots show the sticky header covering section headings after anchor jumps on some sections; `scroll-mt-20` is set only on `#owners`, `#try`, `#start`, `#faq`. Check the others.
- "Send it again" and "Play again" links are kept in layout as `invisible` (empty gaps below CTAs).
- Header nav "How it works" jumps to the owner dashboard, not a how-it-works section.
- Footer: no legal line yet (noted in code), links to unbuilt products.
- Mobile header shows "Questions" as the only nav item; no menu.
- `/field` hero misaligned with the header container (x=72 vs x=192).
- Sample data mismatch: home says 26 people on Tower B; `/field` and `lib/copy.ts DAY` say 17.

---

## 10. What to carry into the new page

1. Hero = the product: phone report becoming the evening PDF, with the H1 naming construction and Klarable Field. Crew at most tiny, inside the Sent card.
2. Keep the PDF receipt, containers, bento, Remind demo, 4-step try, contact dialog, sample data.
3. One earned crew moment (report Sent), optionally the quiet wall with one Sky block at the end. Remove the other 18 instances.
4. Real photography (licensed interim set, then the Cairo shoot), and real founder photos.
5. Ship `robots.ts`, `sitemap.ts`, canonical, Organization + SoftwareApplication JSON-LD, keyword-bearing title and description, IndexNow, Search Console and Bing Webmaster.
6. Mobile LCP under 2.5 s: no delayed hero text, off-screen crew loops paused.
7. Clear every `CONFIRM` with Omar before launch; drop `/crm` and `/office` from the index.
8. Update `brand/taste.md` with Omar's new hero verdict so the 2 Dec "character leads the website" line stops steering agents.

## Sources

- NN/g, How Long Do Users Stay on Web Pages?: https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/ (strong: large log study)
- NN/g, Top 10 Guidelines for Homepage Usability: https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/ (strong: long-running usability research)
- Google Search Central, Sitemaps overview: https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview (primary)
- Google Search Central, Organization structured data: https://developers.google.com/search/docs/appearance/structured-data/organization (primary)
- web.dev, Optimize Largest Contentful Paint: https://web.dev/articles/optimize-lcp (primary)
- IndexNow FAQ: https://www.indexnow.org/faq (primary)
- Local evidence: screenshots and Lighthouse JSON in `docs/landing/research/taste/t4-shots/`.
