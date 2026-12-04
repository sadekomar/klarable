# Competitors: synthesis for the Klarable home page

Date: 4 December 2026.
Inputs: all 12 files in `docs/landing/research/competitors/` (k1 to k6, g3, g8, g10, g11, g20, g21), read in full.
Checks made for this synthesis: the live klarable.com home page, `klarable.com/llms.txt`, and Google's 2023 FAQ rich-result post (both fetched today). One extra web search was tried and refused: the run's shared search budget was spent. No new ranking or review data was gathered here.

---

## 0. The point in ten lines

1. **Nobody, global or regional, sells "the owner's signed evening PDF, one per site" as the product.** In about 90 vendors read, the daily report is one bullet in a suite. Klarable's current H1 already owns the gap. Keep it.
2. **The finished report is the best proof Klarable can show, and the one thing competitors never lead with.** Reviews say the report that makes the sender "look professional" is the strongest emotional praise. Make the PDF the hero object and the sample report the second CTA (both already live).
3. **"Same evening" is not unique on its own.** SiteDay (US) and Taqnix (Saudi) both say it. Win on the combination: the artefact, the owner as reader, the engineer's signature, the region, and the craft.
4. **Do not lead with WhatsApp.** Opteam (Dubai, funded, GCC logos) owns "Turn your WhatsApp chats into daily reports". Use WhatsApp as the "before" and, once shipped, as the delivery channel. Never as the hook.
5. **Do not say "clarity".** PlanRadar's headline in English and Arabic is "Clarity at every step" / "وضوح في كل خطوة". Show clarity with the PDF instead.
6. **Buyers fear money and lock-in more than missing features.** Surprise renewals, hidden fees, conditional guarantees, per-seat charges, losing access to old records. Promise the opposite in plain words near the CTA, only what is true.
7. **Field users kill tools that lose work, fail on weak signal, or add steps.** The page must show the engineer's side is easy and safe, or the owner will not believe adoption.
8. **The category looks the same everywhere:** dark heroes, orange buttons, stock photos, logo strips, "#1", "all-in-one", "single source of truth", "AI-powered", "intelligence". A calm, cream, specific, correct page stands out without trying.
9. **Hygiene is weak even at the leaders** (missing H1s, four H1s, template tokens, counters stuck at 0, "Home" titles). A page that is simply correct already reads as more reputable.
10. **Biggest open gap:** no buyer review, Reddit thread, Arabic search result or Egyptian engineer has confirmed that WhatsApp plus Excel is the main rival. It is very likely, but it rests on desk research and the founders' own experience. Test it in Mohammed Shoukry's calls.

---

## 1. Evidence base and how much to trust it

| Source type | Files | Size | Strength |
| --- | --- | --- | --- |
| Vendor pages (titles, H1s, meta, schema, pricing, sitemaps) | k1, k2, k3, k4, k5, g8, g10, g21 | about 90 vendors, global and regional | **Strong** for what each page says (raw HTML). Medium where read through a summariser (Raken, most of k3) |
| User reviews (Google Play, App Store, Trustpilot, SourceForge, PeerSpot) | k6, g3, g11, g20 | about 5,430 reviews | **Moderate** for recurring themes in the US, UK and Australia. Self-selected, skewed to angry and delighted. Weak for Egypt and the Gulf (about 80 Arab-store reviews, mostly of accounting software; 2 Egyptian reviews of a field tool) |
| Regional market (Odoo store, Wamda deals, Khamsat, Officena, store graphs, domain probes) | k4, g8, g10, g21 | 300 Odoo modules, 40 Wamda deals, 74 related iOS apps, about 150 domains | Strong for what was found. **"Not found" is not "proven absent"**: no keyword, store or YouTube search ever ran |
| Primary guidance | k2, k3 (Google Search Central spam, AI features, review snippets; NN/g B2B 2006) | 5 pages | Strong (Google), Medium (NN/g, old) |

Never read by any track, despite four attempts: G2, Capterra, Software Advice, GetApp, TrustRadius, Reddit, Gartner Peer Insights, Arabic forums, Facebook groups, YouTube, Telegram, any Arabic or English SERP. Every "who ranks" statement in this cluster is a prediction.

Review-drive warnings (praise used for wording only, complaints at full weight): SafetyCulture on SourceForge, Contractor Foreman on App Store and SourceForge, Daftra on the Saudi and Egyptian App Store.

---

## 2. Contradictions between files, resolved

| # | Files disagree on | Resolution | Basis |
| --- | --- | --- | --- |
| 1 | **Does any competitor mention WhatsApp?** k1: none. k5: only share icons. k2: Fonn names it as the enemy. k3: Onsite, Powerplay, Benetics as the enemy. k4/g21: Opteam uses it as the input channel. | All true for their sample. Pattern: WhatsApp appears as **the enemy** (Fonn "No more WhatsApp threads", Onsite "WhatsApp chaos") or as **the input** (Opteam). **Nobody uses it as the output** ("the PDF lands in the group you already read"). | Strong, vendor pages |
| 2 | **Should Klarable lead with WhatsApp?** k3: open lane, "works with WhatsApp" is unclaimed. k4, g21: no, Opteam owns it, a WhatsApp H1 looks like a copy. | **Not in the H1.** Use it twice: the "before" (the busy group) and, once it ships, the delivery line. "Replace WhatsApp" is also wrong in tone: Klarable sits next to it. | Strong (Opteam H1) + Inference |
| 3 | **Is "the owner gets it every evening" unique?** k1: no competitor tells a story in time. k4/g8/g21: SiteDay "the owner sees every job against plan the same evening"; Taqnix "the same day". | **Timing is not unique; the story told in time still is.** Nobody shows the day as a scroll (site morning to owner evening). Lead with reader + artefact + signature, then time. | Strong |
| 4 | **Arabic.** k3 says the product runs in Arabic; the live page says engineers can fill in Arabic. g10/g20 warn: a false language claim earns 1-star reviews (Daftra "It just say it support English"). | Keep the line **only if it is true end to end today** (form, saved data, the PDF in Arabic or English). Confirm with Omar. Never say "first" or "only". | Strong (live page, Daftra review) |
| 5 | **Admit a limit to build trust (c6 says "no offline sync yet").** g3, g11 say offline and lost work are top reasons tools are dropped. | **Do not pick offline or autosave as the frank admission.** Pick "we're new" or "one standard PDF layout today". Build offline drafts before launch if at all possible. | Moderate, reviews (k6 8.8% sync, 3.8% lost work, angriest) |
| 6 | **What does "data" worry mean?** u5: security. g11: ownership and export. g20: in Egypt, "Not safe" means "All our data lost". | Lead "Your data" with **never lost, yours to export, yours if you leave, never locked during a billing problem**. Storage location after. | Moderate (US), Weak (region) |
| 7 | **FAQPage schema.** k1, k2, k5 recommend it. k3 notes Google limited FAQ rich results (from memory). | Verified today: since 8 Aug 2023 FAQ rich results "will only be shown for well-known, authoritative government and health websites" ([Google](https://developers.google.com/search/blog/2023/08/howto-faq-changes)). **Still add it** to a visible FAQ for clean machine-readable answers; expect no snippet. | Strong |
| 8 | **llms.txt.** k3, k5 recommend; k2 quotes Google saying Search ignores it. | **Ship a hand-written one; it is not a ranking lever.** Cheap, some assistants may read it. klarable.com/llms.txt returns 404 today. | Strong (Google), Weak (effect) |
| 9 | **Is the owner's job emotional or financial?** u5: emotional first. g3: buyer reviews are about money, contracts, data. | Both. Reviews are written when angry about money. **Pair calm with hard facts** on price and data. Do not lean on calm alone. | Moderate |
| 10 | **Origin claim.** k2: "built inside two working companies" is stronger than "by contractors, for contractors". k5: that phrase family is taken (Tenna trademark) and needs specifics. Repo rule: no Alunaut or Argonaut names, code or data until the transfer is signed. | Use a **specific but anonymous** origin only if Omar approves the wording (kind of work, city, year). Never name the companies. If in doubt, use the founders' names and roles alone. | Strong (pages, CLAUDE.md) |
| 11 | **Arabic keyword ownership.** k4: no vendor uses "التقرير اليومي للموقع" in a title. g10: Daftra has a template page titled "نموذج تقرير يومي لمهندس الموقع". | g10 corrects k4. The searcher's phrase is **not empty**. A future `/ar` page must be the best answer, not the first. | Strong (sitemap) |
| 12 | **PlanRadar never says "daily report" in Arabic** (g1, cited by g10). | Corrected by g10: it does, in a blog H1 and one H2, plural "التقارير اليومية". Its main term is still "سجلات الموقع". | Strong |
| 13 | **Elmawkaa dead or renamed** (k4). | Explained by g8: acquired by Ayen (KSA) in Oct 2024. | Strong |
| 14 | **The playful layer.** k5: nobody in the category uses a character, so the crew is unique. g3: "Sounds like a kids cartoon" (Mitti rename). | Consistent once read together: the crew is a differentiator **because it is rare, so keep it small**, away from price, data, contracts and the product name (already the rule in `brand/system/mascot-role.md`). | Strong (k5 screens), one review (g3) |
| 15 | **"WhatsApp is the main rival"** (c6, u5, g8). Reviews: one Play review ("Can do more on a simple whatapp") and one paraphrase ("replaced text threads"). | **Plausible, not confirmed.** Keep it on the page (founders know the market) but test it in calls before making it louder than one section. | Weak (reviews), Inference |

---

## 3. Findings ranked by evidence and impact on the home page

Score: Evidence (Strong / Moderate / Weak) x Impact on the two goals (branding, being understood). Ranked best first.

| Rank | Finding | Evidence | Impact | Page consequence |
| --- | --- | --- | --- | --- |
| 1 | No one leads with the daily report as the product, or with the finished report as the hero image. | Strong (every vendor file) | Very high: this is the positioning | Keep H1. PDF at reading size above or just below the fold. |
| 2 | "Easy" is the top praise everywhere (23% of 4 to 5 star Play reviews; 18 of 41 Raken iOS); login, slowness, crashes, lost work and weak signal are the top complaints. | Moderate, about 5,400 reviews, 5 sources | Very high: owners buy what engineers will use | Show the engineer's flow: few taps, copy yesterday, survives a phone call, sends when signal returns (only what is true). |
| 3 | The report that makes the sender look professional is the strongest emotional praise ("the owners love getting my reports"; "makes me look like the professional I believe I am"; "Our customers always inquire"). | Moderate | Very high | The sample PDF must be excellent: sharp photos with burned-in timestamps, page numbers, print date, signature, company logo, a file not a link. |
| 4 | Buyers' anger is about money: surprise renewals, hidden or climbing prices, add-ons, per-seat charges, conditional guarantees ("Scammers", twice). | Moderate (g3, g11, g20, incl. Egypt and Saudi) | High | A plain "How pricing works" block: unit, everyone included, no setup fee, price in writing, renewal notice, no asterisks. |
| 5 | Lock-in and being cut off is a named fear (after cancelling: Raken, Buildertrend; during a billing dispute: Odoo Qatar). | Moderate | High, cheap to answer | "Your reports stay yours" line under the CTA, with mechanism. |
| 6 | Category words are interchangeable across brands ("construction management software", "#1", "all-in-one", "one platform", "single source of truth", "AI-powered", "X intelligence", "mission control", "built by contractors for contractors"). | Strong (dozens of H1s) | High for branding | Ban list (section 5). |
| 7 | Proof in the category is huge logos and soft numbers that often do not add up (Buildertrend 20,000 builders vs 1 million users; Kojo four saving figures; PlanRadar 120,000 vs 200,000 users; counters stuck at 0). | Strong | High: Klarable has no proof and must invent none | Proof by artefact, people and process (section 6). |
| 8 | Opteam owns "WhatsApp into daily reports"; PlanRadar owns "clarity". | Strong | High: avoids looking derivative | Neither in the hero. |
| 9 | Global tools feel foreign: US terms, USD per user, no Egypt locale; only PlanRadar has Arabic UI on iOS. Regional Arabic products sell office ERP ("من مكان واحد"), not the site day. | Strong (pages), Weak (2 Gulf reviews) | High for "who is this for" | Name the region and the size band near the hero, in site English ("site engineer", "manpower", "snags"). |
| 10 | People outside the company refuse to log in (clients, subs); the PDF must travel as a file. | Moderate (g3) | Medium-high | "No account needed to read it." Show it arriving by email (and WhatsApp once shipped). |
| 11 | Setup is a buyer cost; some bought tools never got set up ("haven't had the time to develop it fully"). Odoo route means a partner and a hidden implementation fee. | Moderate (g3, g20) | Medium-high | "How it starts": founders set up the first site with you. No partner, no implementation project. |
| 12 | Pushy sales and demo gates are punished (calls 6 hours after download; demo refused unless implementing soon; charged after demo). | Moderate | Medium-high: the CTA is a demo | Under the CTA: no commitment, no card, no chasing calls. |
| 13 | The dispute and evidence argument sells at both ends of the market (Aconex "Nothing can be deleted or edited"; Record360 "Every Unrecorded Handoff Is a Dispute Waiting to Happen"; Procore "better evidence ... in court"; Fonn "Prove who saw what, and when"). Never said plainly to a small contractor. | Strong (pages) | Medium-high | One "the record" section, only claims the product supports (is a signed report locked? edits versioned?). No legal promises. |
| 14 | The simple field tool keeps getting bought and buried (PlanGrid, Fonn, CoConstruct, Orgadata, Cosential, MSUITE, Record360). | Strong | Medium (brand story) | One name per thing, one domain. Supports "does one job" framing. Do not over-claim permanence. |
| 15 | Voice capture is now standard in new field tools (Procore, Fieldwire, Raken, Benetics, Opusense, CompanyCam); Site Log proves "speak your language, get a clean document". | Strong (pages) | Medium now, high later | Do not claim voice until shipped. When shipped, say the action: "say the day's work, check it, sign". |
| 16 | Category visuals: 9 of 15 heroes dark, 11 of 15 warm loud buttons, stock photos, cookie walls over heroes, no characters. | Inference from 15 screenshots (k5) | Medium for branding | Hold the cream ground, ink buttons, real site photos, quiet crew. Avoid a consent wall if no trackers. |
| 17 | Basic SEO and craft hygiene slips at every size. | Strong | Medium | Build checks (section 7). |
| 18 | Regional VC money in 2025-26 went to procurement, materials credit and giga-project sensing; only Opteam does daily reports. | Strong (Wamda deals) | Low for the page, high for strategy | Nothing on the page. Watch WakeCap moving down-market, Opteam adding owner PDFs, Kuadra (Egypt). |
| 19 | The real alternative for a small Egyptian contractor: WhatsApp group + Excel/Word sheet written at night + the accountant's ERP. Excel costs 0 to $50 (Khamsat gigs from $5). | Strong (prices), Weak (preference) | High if true | The before/after section. Compete on effort and result, not price. |
| 20 | Arabic demand for the site day is barely contested: Daftra's one template page and PlanRadar's translated blog. Office words (مستخلص) are crowded. | Strong (sitemaps), rank Not observed | Medium (future `/ar`) | English twin now: a "daily site report template" page. `/ar` later. |

---

## 4. What the live page already does right (checked today)

The live home page (title "Klarable: operations software for contractors", H1 "Every site's daily report, on your phone by evening.") already follows most of the research:

- Outcome H1, not a category label. Beats Procore, Autodesk, Raken, Buildertrend, Contractor Foreman on the five-second test.
- Dual CTA: "Book a 30-minute demo" plus "See a sample report".
- Sections "A PDF every evening", "How it starts", "Questions, answered", founders by name, Arabic entry line, pricing explained without a figure (monthly, in writing, by number of sites), sample data labelled as sample.

Gaps against the research (detailed in sections 5 to 8):

1. No `llms.txt` (404) and no JSON-LD seen in the served HTML.
2. The title tag leads with "operations software", a category phrase. Search phrase "daily site report" is not in it.
3. No visible before/after against the WhatsApp group and the night-time Excel sheet.
4. No "your reports stay yours" promise near the CTA.
5. No explicit no-pressure line under the demo CTA.
6. No answer to the field-user fears (lost work, weak signal, extra steps) on the page.
7. No size band or "who it is not for".

---

## 5. Rules (must and must not)

### 5.1 Positioning and copy

1. **Keep the outcome H1.** Put category words in the `<title>`, meta description and one H2 (the Leap pattern: promise in H1, keyword in H2).
2. **Name the reader and the artefact in the first screen:** the owner, a signed PDF per site, every evening. Name the sender: the site engineer, on his phone.
3. **Never use:** "#1", "all-in-one", "one platform", "من مكان واحد", "single source of truth", "seamless", "AI-powered", "AI built in, not bolted on", "X intelligence", "operations system", "mission control", "agents", "the new hire", unqualified "built by contractors, for contractors", "clarity" as the headline noun, "the first", "the only".
4. **No invented labels** (Quipli "Rental Gridlock", Point of Rental "Rental Performance System"). Say the object.
5. **Use site English used in Egypt and the Gulf:** "daily site report", "site engineer", "manpower", "equipment", "snags", "site diary" as synonym. "Daily log", "dailies", "DPR" only as secondary keywords in the FAQ or guide.
6. **Name real site things** in each section (formwork, rebar, block work, curtain-wall brackets, a rented crane's hours). This is what makes a specialist believe you know the work (BuildOps' per-trade lines).
7. **Do not name competitors** on the home page. Compare to "today" (the group chat and the sheet), not to brands.
8. **Do not quote other companies' reviews.** Use their words, not their sentences.

### 5.2 Claims and proof

9. **No logos, counts, ratings, testimonials, case studies, savings figures or badges until real.** No SOC 2 or ISO badge. No AggregateRating schema.
10. **Every fact is the same everywhere:** page, title, Open Graph, JSON-LD, llms.txt, any store listing. eSUB, Buildertrend and PlanRadar each show two versions of the truth on one domain.
11. **No time claim ("under 2 minutes") until measured in real use.** SiteDay's "Under 90 seconds" shows the shape to aim for later.
12. **Claim only shipped features.** Voice, WhatsApp delivery, offline, locked reports, Arabic PDF: each only when it works end to end.
13. **Any guarantee is stated in full, in one line, or not at all.**

### 5.3 Money, data, demo

14. **Say how pricing works without a number** (already live): unit (per site), everyone on the site included, viewers never pay, no setup fee, price in writing after the call. Add, only if true: renewal notice, price fixed for a stated period, plan limits never shrink.
15. **Say who owns the data, with mechanism:** every report is a PDF the company keeps; export everything any time; read access after leaving or during a billing problem; never lost (backups) if true.
16. **Demo CTA promises no pressure:** 30 minutes, with a founder, no commitment, no card, no chasing calls. Keep the form to name, company, phone or email, and optional number of sites. Never gate the sample report or any video.
17. **Support promise is a person, with real hours** (Sat to Thu for Egypt). Never a bot that asks for a rating.

### 5.4 Brand and craft

18. **Hold the light, warm system** (cream ground, ink buttons, sun as accent) against a dark, orange category. Real site photography with credits, not dark stock overlays.
19. **Crew stays small and away from price, data, contracts and the product name.**
20. **One name per thing:** "Klarable Field". Plan redirects before any rename.
21. **Zero placeholders in production** (see build checks, section 7).

---

## 6. Proof without customers: the honest substitutes

Ranked by how hard each is for a competitor to fake, and how directly it answers what reviewers judge.

1. **The real sample PDF**, full size, openable and downloadable, invented data labelled "Sample". Show what reviewers check: photo detail, timestamp on each photo, page numbers, print date, engineer name and signature, logo. It is also the honest answer to the free-template culture (Daftra's 328 templates, Khamsat $5 sheets).
2. **The transformation shown in motion:** the engineer's phone at 5 pm, the owner's PDF at 7 pm. Opusense animating the report being built is the most persuasive "what does it do" pattern in k3. Describe any animation in text too (Leap does), for accessibility and crawlers.
3. **An interactive sample** (flip the PDF, tap a site on the owner's screen). Trunk Tools' "Try it" without needing customers.
4. **Founders by name and role**, with a plain line on why. Opteam's founder page is the regional benchmark.
5. **"What happens after you book"** as three dated steps you can keep (Fonn "Day 1 to 2 / 3 to 4 / 5 to 7"; BuildOps "within 24 hours"). Live page has "How it starts"; make the steps concrete.
6. **Precise field list** (manpower, equipment, work done, photos, issues, tomorrow's plan, signature). Daftra's Arabic template has six fields and no photos, issues or tomorrow; Klarable's is fuller.
7. **Exact local detail in the mocks:** Sat to Thu week on Egyptian samples, EGP or SAR where money appears (invented amounts), invented Cairo-area sites.
8. **Plain data and privacy statement**, and later a small "Made with Klarable Field" footer on real PDFs so peers can ask (reviews show peers asking "what program do you use").

---

## 7. Search and AI-assistant rules from the competitor set

1. **Title:** move the search phrase in, for example "Klarable Field: daily site reports for contractors" or "Daily Site Report App for Contractors | Klarable". Keep one version and reuse it in Open Graph and schema. Omar decides the brand-vs-product balance.
2. **Meta description with Fonn's density and Knowify's receiver:** who fills it, on what, what it contains, who gets it, when, where. Example shape: "Your site engineers fill one daily report on their phones: manpower, equipment, work done, photos, issues. You get a signed PDF of every site each evening. Egypt and the Gulf."
3. **One H1.** Headings carry words, not bare stats (Wynne's "2.2x" as an H2 is the anti-pattern).
4. **JSON-LD:** `Organization`, `WebSite`, `SoftwareApplication` (no `Offer` price, no rating), `FAQPage` only on the visible FAQ.
5. **Hand-written `/llms.txt`** modelled on Point of Rental, Kahua, InEight and eSUB: what Klarable is, Klarable Field in one paragraph, who it is for and **not for** (megaprojects already running Aconex for everything; one-site firms with no office), where it works, languages (only if true), how pricing works, how to book, founders, canonical URLs, "Last reviewed" date. No counts.
6. **Server-render all copy.** The same plain definition in the first paragraph of the page.
7. **FAQ in buyers' own questions:** "Does it work with no signal?", "What if I get a call while filling it in?", "Can I send the report as a PDF file?", "Do photos have timestamps?", "Can photos stay internal?", "Do our clients or consultants need an account?", "What happens to our reports if we stop?", "Will the price change under us?", "Is there a setup or implementation fee?", "Does it replace our accounting system or Primavera?", "Can engineers fill it in Arabic?", "Why not just WhatsApp?". Answer only what is true.
8. **Content after the home page, in this order:** `/field` product page; "Daily site report template (Excel and PDF)" guide with a filled sample, the full field list and the "daily report vs site diary vs daily log" definition; an honest "WhatsApp and Excel vs a daily report" page; later, one page per company type (EPC, MEP, facades and aluminium, equipment-heavy civil, trading) each with its own invented sample; `/ar` template page built to beat Daftra's.
9. **Avoid:** city doorway pages (Siteline's 4,841 empty city pages), glossary farms with empty sections (Contractor Foreman), self-ranked "Top 9" listicles (Mitti). Google's spam policy names doorway and scaled content abuse.
10. **Build check** that fails on `{`, `}` in visible text, `REPLACE_`, `CONFIRM`, `TODO`, `lorem`, `Ipsum`, a stat that renders `0`, duplicate `<title>`, more than one H1, and a missing meta description, across HTML and llms.txt.

---

## 8. Section-by-section ideas for the scroll page

Each idea cites the competitor evidence. Items marked (if true) need a product fact confirmed first.

1. **Hero.** Keep H1. Subline names the sender, the device and the reader. Visual: phone on the left, the signed evening PDF on the right, labelled "Sample". One line under the CTAs for region and size: "For contractors with 2 to 30 active sites in Egypt and the Gulf" (band to be set by founders; answers "We aren't large enough for Procore" and "oriented mostly for US market").
2. **Before (today).** Name the alternative once, without mocking it: the WhatsApp group, the voice notes, the photo with no date, the Excel sheet written at night. A busy invented group chat on one side, the clean PDF on the other. Fonn's "No more WhatsApp threads. No more chasing paperwork." shows the rhythm; write Klarable's own. No regional competitor shows this picture.
3. **Old way / Klarable way list, no numbers** (Siteline pattern): "Photos lost in a group chat" / "Photos in the report, dated and placed"; "Report typed at night from memory" / "Filled on site before leaving"; "The owner calls each site" / "Every site in one place by evening".
4. **The engineer's day.** Fields in order, each with a real site noun. Show three reassurances in motion (if true): a call interrupts and the draft is still there; no signal, it waits and sends; yesterday's manpower and equipment copied in one tap. These answer the top three field complaints.
5. **The evening PDF.** Full size. Call out timestamps, signature, page numbers, print date, logo, "a PDF file, not a link". Line in the reviewers' spirit: a report your client will ask about (without implying any client).
6. **The owner's screen.** Which sites sent, who worked, what stopped work. Kahua's "Know what's happening across every project" is the enterprise version; Klarable's is "what happened on my sites today".
7. **The record.** Why a dated, signed, photographed report beats a thread when a client disputes progress or a rental invoice arrives (equipment hours: the contractor's side of Record360's argument). Only claim locking or versioning if the product does it. No legal promises.
8. **Who it is for.** Contractors, EPC and MEP firms, facade and aluminium installers, equipment-heavy civil, trading companies with site teams, specialist subcontractors. One real noun each. Add who it is not for.
9. **Fits with what you have.** "Your accountant keeps his system. Your planner keeps Primavera. The consultant can keep Aconex. Klarable records the site day and sends a PDF you can attach anywhere." Answers the ERP objection without "one platform".
10. **How pricing works.** The live copy plus the money promises in rule 14. Keep the crew out of this section.
11. **Your reports stay yours.** One short block next to the CTA (rule 15).
12. **How it starts.** Three steps with owners and times you can keep: you email, a founder replies within one working day, 30 minutes on your kind of site, first site set up with you, first evening PDF.
13. **Founders.** Names, roles, one honest line on why, the city. Support is a person.
14. **FAQ** with the questions in section 7.
15. **Close.** A dated close like Fonn's ("Your first site could be live before the end of next week") only if the founders can keep it.

---

## 9. Ideas held for later (do not ship until true)

- "The PDF lands in your WhatsApp group every evening." The unclaimed delivery stance. Ship when WhatsApp delivery works.
- "Say the day's work in Arabic; the owner gets a clean English PDF." Site Log and Benetics prove the language bridge sells. Ship with voice.
- Self-serve recorded demo (Raken "Access the Demo") for visitors not ready to email.
- Company-type pages with their own sample reports.
- A shareable sample PDF link with a clean preview, so engineers who like it carry it to the next company (reviews show this flow).
- Arabic store listing written by a person (only PlanRadar has Arabic UI among global apps on iOS).
- Comparison pages against named tools, once there are real, checkable differences.

---

## 10. Copy bank (words to borrow, in Klarable's voice)

From reviewers (words, not quotes): "as you walk the site", "a breeze", "easy for foremen", "as if you visited the site today", "so I don't have to think back", "everything was on paper or it didn't exist", "look professional", "a real person", "start all over" (the fear), "too many steps" (the fear), "built for the office" (the fear), "everyone included", "no account needed".

Patterns from vendors worth re-writing in Klarable's words: Fieldwire "Real work, not paperwork"; Contractor Foreman "Lose the yellow notepad for good"; Fonn "Prove who saw what, and when"; Knowify "Daily reports done before your crew leaves the site"; Kojo "just like online shopping" (one-clause metaphor, only if the product feels like that); Zepth "drafts everything and signs nothing" (Klarable: the engineer signs every report; nothing is sent without it); Document Crunch "Every dispute started somewhere" (story in nine words).

Arabic for later (verified vendor or app wording, g10): "التقرير اليومي لمهندس الموقع", "مهندس الموقع", "العمالة", "المعدات", "الأعمال المنجزة", "خطة الغد", "التوقيع", "مالك المشروع". Traps: "يومية" alone (accounting journal), "الموقع" alone (website), "تقرير"/"Taqreer" (taken product name), "وضوح" (PlanRadar).

---

## 11. Competitive map in one table

| Who | What they own | Threat to Klarable Field | What Klarable takes or avoids |
| --- | --- | --- | --- |
| Procore, Autodesk Forma, Fieldwire, Raken | Global field suites; Raken is the daily-report specialist | Low in Egypt (USD per user, English, US terms); medium in the Gulf | Take Raken's focus and Fieldwire's plain lines. Avoid category H1s and soft stats |
| Buildertrend, Contractor Foreman, Knowify, Fonn, Mitti | SMB suites; Knowify has the best daily-log page | Low | Take Knowify's meta pattern, Fonn's local-pain hero and flat pricing. Avoid "#1" and module walls |
| Benetics, Opusense, CompanyCam, Site Log | Voice to report | Medium later | Show the transformation. No voice claim until shipped |
| Opteam (UAE) | "WhatsApp chats into daily reports", P6 planners at big GCC contractors | Medium on search, low on buyer | Do not copy the hook; lead with the owner's PDF |
| PlanRadar | Only global tool in Arabic with public Gulf pricing ($32 to $159 per user); "Clarity" | Medium in the Gulf | Avoid "clarity". Compete on focus and per-site pricing |
| SiteDay (US), Taqnix (Saudi, Odoo) | Same-evening owner view; field-literate form | Low (no regional brand presence) | Same-evening is not unique; be at least this concrete |
| Daftra, Odoo partners, Onyx, Tashyeed, Ishraf | Office ERP for contractors in Arabic; Daftra's template page for the Arabic phrase | Low as product, high as "we already have a system" | "Works next to your accountant's system." Beat Daftra's template later |
| Aconex, P6, Unifier, InEight | Enterprise record and controls | Low; reference point for "big software" | Borrow the evidence argument in plain words. Coexist in the FAQ |
| WhatsApp + Excel | The real status quo (to be confirmed) | Highest | Before/after section; compete on effort and result |

---

## 12. Open questions and how to close them

1. **Is WhatsApp plus Excel the main rival for 20 to 300 person firms?** Mohammed's calls: ask what they use today, what they tried, why it stopped.
2. **What words do engineers use for the report?** Five voice notes from Egyptian site engineers ("what do you call it, what do you hate about writing it"). Decides "daily report" vs "site report" vs "DPR" vs "الريبورت".
3. **Rankings.** Run the protocols in g10 section 8 and g21 section 7 first in a turn with fresh search budget (about 50 queries, Arabic and English, plus Play and YouTube via `site:`).
4. **Buyer reviews.** Omar's one-hour browser checklist (g11 section 7): G2, Capterra "switched from", TrustRadius "alternatives considered", Reddit searches.
5. **Product facts the page depends on:** offline queue, autosave, copy yesterday, burned-in photo timestamps, internal-only photos, signed-report locking, PDF as file, Arabic end to end, export, access after leaving, backups, support hours. Each unlocks a line above.
6. **Do contractors dispute rental invoices** (hours, idle, breakdowns)? Decides how loud the equipment story is.
7. **Is "a report nobody can change after signing" wanted by owners or feared by engineers?**

---

## 13. Sources

Synthesised files (all in `/root/repos/klarable/docs/landing/research/competitors/`): `k1-global-field.md`, `k2-smb-tools.md`, `k3-ai-startups.md`, `k4-mena.md`, `k5-adjacent.md`, `k6-reviews-mining.md`, `g3-reviews-forums.md`, `g8-mena-arabic-long-tail.md`, `g10-arabic-serp-playstore.md`, `g11-review-sites-reddit.md`, `g20-reviews-reddit-via-search.md`, `g21-arabic-apps-store-search.md`. Every vendor, review and deal URL is listed in those files.

Checked for this synthesis (4 December 2026):
- Live page: https://klarable.com (title, H1, sections, CTAs, Arabic and pricing lines)
- https://klarable.com/llms.txt (404)
- Google Search Central, "Changes to HowTo and FAQ rich results", 8 Aug 2023: https://developers.google.com/search/blog/2023/08/howto-faq-changes

Primary guidance cited by the inputs: Google spam policies https://developers.google.com/search/docs/essentials/spam-policies ; Google AI features https://developers.google.com/search/docs/appearance/ai-features ; Google review snippets https://developers.google.com/search/docs/appearance/structured-data/review-snippet ; NN/g B2B usability https://www.nngroup.com/articles/b2b-usability/ (2006).

Not done: web search (shared budget spent; one query refused today). No new rankings, Reddit or review-site data.
