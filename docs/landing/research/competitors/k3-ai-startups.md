# K3. AI-native and new construction startups (2023-2026): how they frame AI, voice and messaging

Track: Trunk Tools, Buildots, Doxel, OpenSpace, Slate, Document Crunch, Kojo, Field Materials, Mastt, Sitemate/Dashpivot, Bluebeam AI, plus the voice-first and AI-native field tools found along the way (Benetics, Opusense, CompanyCam AI, Cogram, Constructable, Zepth, FYLD, Onsite, Powerplay) and the AI pages of the incumbents (Procore AI, Fieldwire AI, Raken).
Fetched: 4 December 2026.

## 0. The point in ten lines

1. **"Intelligence" is the crowded word.** Four hero headlines lean on it: "Construction intelligence" (Buildots), "Visual Intelligence Platform" (OpenSpace), "Physical Intelligence" (Doxel), "Frontline intelligence" (FYLD). Document Crunch adds a "Risk Intelligence System". Procore's H2 is "The system of intelligence for the built world" (see K1). Klarable should not coin an "X intelligence" category. It would sound like everyone and say nothing.
2. **"AI" in the headline is now table stakes, not a differentiator.** Trunk Tools, Opusense, Constructable, Zepth, Cogram, Benetics, Fieldwire and Procore all put AI in the main line. The ones that read best say a job, not a technology: Benetics ("Dictate reports, defects and tasks on site"), Document Crunch ("It was probably page 47").
3. **Voice capture is the new default for field reports.** Benetics ("Talk, don't type"), Opusense (voice notes to inspection reports), CompanyCam ("Speak and photograph, then generate a shareable report"), Fieldwire ("talk-to-action"), Procore's Daily Log Agent ("field photos, emails, video, and voice into completed daily logs"), Cogram ("Spoken notes and photos become site reports"), and even Raken ("voice-to-text recording"). A daily-report product launched in 2027 without voice will look a step behind.
4. **Nobody leads with WhatsApp.** Not one page I read offers WhatsApp as a channel. WhatsApp appears only as the enemy: Onsite's hero says "Stop losing money on WhatsApp chaos and Excel errors"; Powerplay and Benetics quote customers who left WhatsApp behind. Trunk Tools' TrunkText shows "no app, just text" works (SMS, 224,013 questions to date, per its page), but on SMS and Teams, not WhatsApp. This is an open lane for Egypt and the Gulf, where site work runs on WhatsApp.
5. **The trust pattern has settled: "drafts, you sign".** Zepth: the AI "drafts everything and signs nothing". Procore: agents gather and draft, "the team makes the final call". Document Crunch: "If we can't cite it, we don't say it". Fieldwire, Procore and Slate all promise customer data is not used to train models. Klarable Field already ends in an engineer's signature, so it can say this honestly and simply.
6. **Proof is numbers, everywhere.** Every established startup leads with metrics (Trunk Tools "74% reduction in submittal cycle time", Buildots "reduce delays by up to 50%", OpenSpace "84 billion square feet captured"). Klarable has none and must not invent any. The substitute is showing the real artefact: the actual evening PDF, the actual phone screens, sample data labelled as sample.
7. **Demo is the primary CTA for almost all of them.** Free trial leads only where the product is self-serve (Document Crunch, CompanyCam, Benetics). Klarable's "book a 30-minute demo" fits the norm. Benetics uses almost the same words: "See it live. 30 minutes."
8. **No one targets Arabic-speaking sites on the landing page.** Onsite claims India and UAE in its title tag but its UAE page mentions no Arabic and no WhatsApp channel. Zepth's home page names no region. Klarable Field already runs in Arabic (the current site's screenshots show it). That is a real, checkable difference worth saying in English on the site.
9. **AI-assistant discoverability is being worked on deliberately.** 9 of the 18 sites I checked serve a real `llms.txt`. Zepth's is written as a pitch for language models ("Zepth is not a system of record ... Zepth holds the record AND does the work on it") and notes every URL is server-rendered. klarable.com has no `llms.txt` (the URL returns the HTML page).
10. **The best-written page is the most specific one.** Document Crunch's hero "Every dispute started somewhere. It was probably page 47." is the only hero that tells a story in nine words. Klarable's equivalent is the evening: the engineer's day turned into the owner's PDF by tonight.

---

## 1. How this was gathered, and its limits

- **Web search was not available.** The shared search budget for this run was used up before my first query. I could not search for rankings, reviews, funding news or third-party commentary. Everything below comes from fetching known company pages directly.
- **Page text** was read with WebFetch, which summarises through a small model. Headlines and quotes are probably right but are **Medium** strength, not verbatim-guaranteed.
- **Title tags, meta descriptions, JSON-LD types and `llms.txt`** were pulled with curl from the raw HTML. These are **Strong**.
- **Blocked or missing:** sitemate.com and its Dashpivot pages returned 403; dashpivot.com only served a loading screen. bluebeam.com via curl hit a Cloudflare challenge (WebFetch got the home page). kaya.ai did not resolve in this session's network. Slate's, Buildots' and others' deeper pages were not read.
- **Visuals were not assessed.** I read text and markup only, no screenshots. Visual judgement belongs to the brand track.
- **All customer numbers below are the vendors' own claims.** I did not verify any.

Evidence key: **Strong** = raw HTML. **Medium** = page read through a summariser. **Inference** = my judgement.

---

## 2. One-table overview

| Company | What it does | Hero headline (Medium) | Primary CTA | AI framing | Voice / messaging |
|---|---|---|---|---|---|
| Trunk Tools | AI over project documents for GCs | "The AI platform built for construction." | Book a demo | One "brain" (Cortex) plus 8 tools that hand off to each other | TrunkText: ask by SMS, Teams, web, Outlook; answers cite sources |
| Buildots | Progress tracking from 360 capture | "Construction intelligence to power your whole operation." | Get a demo | "Data backbone", predictive, objective | none |
| OpenSpace | 360 and phone capture, site record | "The Visual Intelligence Platform for the built world" | Get a demo | Visual record, "AI Agents & APIs" | none |
| Doxel | Computer-vision progress tracking | "Physical Intelligence for Construction" | Get a Demo | Objective "plan vs actual", "by builders, for builders" | none |
| Document Crunch | Contract risk review | "Every dispute started somewhere. It was probably page 47." | Start a Free Trial | "Cited" and "Contained"; vs "General AI" | none |
| Slate | Analytics over existing tools | "Build Smart" | Request a Demo | "Don't abandon your construction software, connect it" | none |
| Kojo | Materials procurement for trades | "Take control of your materials" | Get a demo | AI only for invoice matching | none |
| Field Materials | Procurement and AP | "Construction procurement software" | See Demo | "AI agents for procurement, AP automation, and inventory" | Suppliers notified by email and SMS |
| Mastt | Owner-side cost and reporting | "Capital project management Software" | See It In Action | "Human + AI", personal "Agent" per team member | none |
| Bluebeam | PDF markup and collaboration | "Construction software built for collaboration" | Get Started | Premium "Bluebeam Max ... powered by AI" | none |
| Benetics (Zurich) | Voice assistant for site docs | "Your AI voice assistant for the jobsite and the building." | Try it free for one week / See it live. 30 minutes. | Assistant named "Ben" does the paperwork | Voice first, "100+ languages and any accent" |
| Opusense (YC S25) | Inspection reports from voice and photos | "The AI-native field operations platform." | Book a demo | Report generation shown step by step | Hands-free voice notes, real-time speech to text |
| CompanyCam | Photo documentation for trades | "How field work moves forward." | Start a Free Trial | "AI shortcuts" per phase | Voice notes, AI walkthrough reports, translation |
| Cogram | AI agents for architects and engineers | "AI agents for architects & engineers." | Book a demo | Agents do admin inside your tools | "Spoken notes and photos become site reports" |
| Constructable (YC S23) | All-in-one PM for mid-size GCs | "We're transforming construction teams into AI-native powerhouses." | Book a Demo | Named agent for invoices, submittal precheck | Daily logs, no voice |
| Zepth | AI construction ERP | "AI-powered construction management software." | Book a meeting | "The new hire"; "drafts everything and signs nothing" | none on home page |
| FYLD (UK) | Frontline field ops | "Frontline intelligence. Driving operational excellence." | Book a free demo | "AI-native", predictive | none on home page |
| Onsite (India, UAE) | Construction ERP | "Construction Project Management Software Built to Save Money" | Get Free Demo | "Onsite AI" (no detail) | Positioned against "WhatsApp chaos"; "Create DPRs in a click" |
| Powerplay (India) | Site management app | "Simplify Your Construction Management!" | Request a demo | none | WhatsApp only in a testimonial |

Incumbents' AI pages (Medium):

| Page | Headline | Daily-report AI |
|---|---|---|
| procore.com/ai | "Construction AI built to get work done" | Daily Log Agent: "Turn field photos, emails, video, and voice into completed daily logs" |
| fieldwire.com/ai | "AI built for the jobsite" | "talk-to-action": site updates become structured reports; voice task creation, "no typing required" |
| rakenapp.com daily reports | "Construction Daily Report App & Software" | "voice-to-text recording"; no AI or summaries mentioned |

Sources: [trunktools.com](https://trunktools.com), [buildots.com](https://buildots.com), [openspace.ai](https://www.openspace.ai), [doxel.ai](https://doxel.ai), [documentcrunch.com](https://www.documentcrunch.com), [slate.ai](https://slate.ai), [usekojo.com](https://www.usekojo.com), [fieldmaterials.com](https://www.fieldmaterials.com), [mastt.com](https://www.mastt.com), [bluebeam.com](https://www.bluebeam.com/), [benetics.ai/en](https://www.benetics.ai/en), [opusense.com](https://www.opusense.com/), [companycam.com](https://companycam.com), [cogram.com](https://www.cogram.com), [constructable.ai](https://www.constructable.ai), [zepth.com](https://www.zepth.com), [fyld.ai](https://www.fyld.ai), [onsiteteams.com](https://www.onsiteteams.com), [getpowerplay.in](https://www.getpowerplay.in), [procore.com/ai](https://www.procore.com/ai), [fieldwire.com/ai](https://www.fieldwire.com/ai/), [rakenapp.com/features/daily-reports](https://www.rakenapp.com/features/daily-reports).

---

## 3. The framing patterns, one by one

### 3.1 Category coinage: "X intelligence" (avoid)

Buildots, OpenSpace, Doxel and FYLD each invent an "intelligence" category for their hero. Procore and Document Crunch use the same word lower down. They all target enterprise buyers (logos like Intel, Skanska, DPR, Mortenson) who are used to analyst-style categories. **Inference:** for a first-time visitor from an Egyptian contractor, "construction intelligence" explains nothing. NN/g's long-standing finding that users scan and need concrete, plain words applies; the category label tells them no task. Klarable's goal (2) is "understand in seconds what it does", so a category coinage works against it.

### 3.2 "AI agents", "teammate", "the new hire"

- Mastt: "The Future is Human + AI", an "Agent" for each team member, "building the first agentic AI for construction project teams".
- Zepth: a section literally titled "The new hire"; "An AI construction ERP that works the project with your team".
- Trunk Tools: tools that each "pick up where the last one left off".
- Cogram and Field Materials: "AI agents" in the headline or subhead.
- Constructable: "AI-native powerhouses".

**Inference:** "agent" language peaked across 2025 and 2026 and is now generic. It also overpromises for a daily-report product. Klarable Field's honest story is smaller and better: the engineer fills the report, the software formats, checks and sends it. If Klarable uses AI, describe the effect ("your voice note becomes the work-done section"), not the agent.

### 3.3 "Talk, don't type": voice as the input

This is the strongest new framing for Klarable's exact job.

| Who | Exact framing (Medium) | Notes |
|---|---|---|
| Benetics | "Talk, done. In 100+ languages and any accent." "Get reports signed right on the phone." | Closest analogue to Klarable Field. Claims a site manager's diary went "from over an hour to about five minutes". Pro: 25 euro per user per month, annual. |
| Opusense (YC S25) | Hands-free voice notes, real-time speech to text, a preview of the report being built (parse inputs, match template, write prose, format) | Inspectors, not site engineers. Public pricing: $49 / $79 / $149 per user per month ([pricing](https://www.opusense.com/pricing)). |
| CompanyCam | "Speak and photograph, then generate a shareable report", "Instant recaps", "Instant translations" | Trades and residential. |
| Fieldwire | "talk-to-action", "no typing required" | Hilti's product; voice is now an incumbent feature. |
| Procore | Daily Log Agent turns "voice" among other inputs into "completed daily logs" | The market leader says this, so voice is no longer novel. |
| Cogram | "Spoken notes and photos become site reports" | A&E firms. |
| Raken | "voice-to-text recording" | Dictation only, no AI. |

What works on these pages (Inference):
- **Show the transformation.** Opusense animates the report being assembled. That is the most persuasive pattern I saw for "what does it do". For Klarable, the Granola-style scroll can do the same: a voice note or a few taps on the phone at 5 pm, then the clean PDF arriving at the owner at 7 pm.
- **Name the time saved in the user's words**, without inventing a number: "fill today's report before you leave site" is a promise, not a statistic.
- **Languages and accents matter.** Benetics makes "any accent" a headline benefit. For Egypt, Egyptian Arabic voice notes turned into an English or Arabic PDF would be a true and rare claim, but only if the product does it. **Do not claim voice until it ships.**

### 3.4 "No app, just message it"

- TrunkText: "Texting works from any phone with nothing to install", "get the answer on the jobsite instead of walking back to the trailer". Channels: SMS, Teams, web, iPhone, Outlook, browser extension. **No WhatsApp.** ([page](https://trunktools.com/tools/trunktext/))
- Field Materials notifies suppliers by email and SMS.
- **WhatsApp as a product channel: absent from every page I read.** It appears only as the problem: Onsite ("Stop losing money on WhatsApp chaos and Excel errors", "replace WhatsApp and Excel"), Powerplay and Benetics testimonials.

Implication for Klarable (Inference):
- In Egypt and the Gulf, the owner already gets site updates as WhatsApp photos and voice notes. Two stances are possible: "replace WhatsApp" (Onsite) or "works with WhatsApp" (nobody yet). The second is friendlier and unclaimed.
- Klarable's plan already has WhatsApp later for demo booking. A later "the PDF lands in your WhatsApp every evening" is a strong, concrete line once it exists. Until then, the site can name the pain honestly: "Site updates scattered across WhatsApp groups become one signed report."
- Keep the claim to what ships. Do not show a WhatsApp delivery mock until it works.

### 3.5 Trust: cited, contained, human signs

- Zepth: AI "drafts everything and signs nothing"; its `llms.txt` adds "Every consequential decision carries a confidence score and a human sign-off".
- Procore: "always in control"; answers traced to sources with numbered citations; customer data "never used to train third-party models, including ChatGPT, Claude, or Gemini".
- Document Crunch: "Cited" ("If we can't cite it, we don't say it") and "Contained" ("Your contracts stay yours").
- Fieldwire: "Your data is always yours"; no training on customer data without permission.
- Badges: SOC 2 appears on Trunk Tools, Document Crunch, Kojo, Field Materials, Opusense, Cogram, Slate.

For Klarable: the signature step is already in the product. "The engineer signs every report. Nothing is sent without it." is true, short and on-brand. A small "Your data stays yours. One company's data is never visible to another." line is honest given the multi-tenant design. **Do not show a SOC 2 badge or any certification Klarable does not hold.**

### 3.6 Proof without numbers

Every startup here leads with metrics or logos. Examples (all vendor claims, Medium): Trunk Tools "74% reduction in submittal cycle time" and "1,000 active U.S. projects"; Buildots "reduce delays by up to 50%"; Doxel "11% faster project delivery"; OpenSpace "84 billion square feet captured; 153 countries"; Kojo "4% savings per project"; Benetics "more than 5,000 jobsites".

Klarable cannot do this. What the strongest pages do besides numbers, which Klarable can copy:
- **Interactive product moment.** Trunk Tools: "Try it. Ask a project question" on the home page. OpenSpace and Kojo: "See it in action" interactive tour. For Klarable: an interactive sample report (flip through a real Klarable Field PDF with invented data) is proof that costs no false claim.
- **Specific, visible artefact.** Opusense shows the report forming. Klarable should show the actual PDF at reading size, not a blurred mock.
- **Founder presence.** Opusense's YC page leans on the founder being a former site inspector. Klarable's founders (Omar Sadek and Mohammed Shoukry) can appear by name with a plain line on why they built it.
- **Transparent process instead of results.** "What happens in the 30-minute demo" (we set up one of your sites, you file a report, you see tonight's PDF) is concrete and true.

### 3.7 Hero copy that stands out

Ranked by how fast a stranger knows what the product does (Inference):

1. Benetics: "Your AI voice assistant for the jobsite and the building. Talk through reports, punch lists, and tasks right on site." (job and input both clear)
2. Document Crunch: "Every dispute started somewhere. It was probably page 47." (story; product needs the subhead)
3. Kojo: "Take control of your materials" (object clear)
4. Opusense: "The AI-native field operations platform." (category, vague)
5. Buildots / OpenSpace / Doxel / FYLD "intelligence" lines (category, vaguest)

Klarable should aim between 1 and 2: name the job and the moment. Draft directions, all claim-safe:
- "Today's site report, on the owner's desk tonight."
- "Your engineers fill it on their phone. You get a clean PDF every evening."
- "Every site. Every evening. One signed report."

---

## 4. Egypt and Gulf angle

- **Onsite** is the nearest regional competitor on paper. Title tag: "Construction Management Software | #1 ERP in India, UAE Onsite" (Strong). Meta: "used by 10,000+ companies in India, UAE & globally" (Strong). Its UAE page is a cash-flow article with AED figures and no Arabic or WhatsApp channel (Medium). Its pitch is anti-WhatsApp and money-saving ("Save up to 7-10%").
- **Zepth** describes itself in its `llms.txt` across real estate, infrastructure and hospitality, with modules including "daily-reports", "snag-list", "authority-approvals". Its home page names no region (Medium). I could not verify where it is based in this run.
- **Powerplay** (India, "700K+ downloads") is the mass-market site app pattern: app-store buttons, big download numbers, no AI.
- **No page I read offers Arabic on the landing page or shows an Arabic product.** Klarable's current site already shows Klarable Field screens in Arabic with sample data. Keep this, and say it plainly in English: "The app works in Arabic and English. Reports go out in either."

**Inference:** the regional field is ERP-shaped and generic. A focused daily-report product with a beautiful, specific site and real Arabic support has room.

---

## 5. Search and AI-assistant findings (for goal 2)

### 5.1 Title tags (Strong)

The common formula is "[Category] Software | Brand":
- "AI Construction Management Software | Constructable"
- "AI Construction Management Software | Zepth"
- "Capital Project Management Software | Mastt"
- "AI Construction Risk Management Platform | Document Crunch"
- "Opusense | AI Field Inspection & Reporting Software for Construction"
- "Bausoftware mit KI-Sprachassistent | Benetics AI"
- "Field Materials AI - construction procurement software"

Weak ones: FYLD's title is "Home" with meta description "Home"; CompanyCam's title is its tagline ("How Field Work Moves Forward") with no category keyword. For Klarable Field, the K1 track already found incumbents ranking for "construction daily report software/app". A title such as "Daily Site Report App for Construction | Klarable Field" matches how people search. Ranking is untested here (no search access).

### 5.2 Structured data (Strong)

- `SoftwareApplication` (often with `Offer`): Kojo, Field Materials, Mastt, Benetics (with `AggregateOffer`), Opusense, Onsite, OpenSpace.
- `FAQPage`: Constructable, Zepth, Onsite (and Procore, per K1).
- `Organization` plus `WebSite`: nearly all.
- None: Doxel, FYLD.

Klarable should ship `Organization`, `WebSite` and `SoftwareApplication` (without an `Offer` price, since there is no price yet). An FAQ section with `FAQPage` markup is common; note Google limited FAQ rich results to government and health sites in 2023 (from memory, not re-checked this run), so the value is mainly for clear answers and AI extraction, not search snippets.

### 5.3 `llms.txt` (Strong for presence; evidence of effect: weak)

Real `llms.txt` files: Trunk Tools, OpenSpace, Doxel, Kojo, Mastt, Benetics, Opusense, Zepth, Onsite (Yoast-generated). That is 9 of 18 checked. Constructable, Cogram and FYLD redirect (not followed). Buildots, Document Crunch, Slate, Field Materials, CompanyCam return 404. klarable.com serves its HTML page at `/llms.txt`, so it has none.

What the good ones do:
- Trunk Tools: a one-paragraph definition, then a clean list of product pages and a `llms-full.txt` with combined Markdown.
- Zepth: a positioning essay for models, a "Last updated" date, and the line "Every URL below is server-rendered".
- Kojo: "Use the linked pages below as the canonical public sources for current product capabilities".

**Evidence strength: weak.** There is no published evidence I could check in this run that assistants rank or recommend from `llms.txt`. It is cheap, so add one: a two-sentence definition of Klarable and Klarable Field, who it is for (construction, contracting and trading companies in Egypt and the Gulf), what it does, and links to the main pages. Server-rendered HTML with the same plain definition in the first paragraph matters more.

---

## 6. What Klarable should take and what it should skip

**Take**
1. A job-first hero, like Benetics: name the report, the phone and the evening PDF.
2. Show the transformation on scroll: engineer's phone, then the signed PDF, then the owner's dashboard. Opusense proves an animated "report being built" explains faster than any copy.
3. An interactive sample: flip through a real Klarable Field PDF with invented data, labelled as sample. This is Trunk Tools' "Try it" without needing customers.
4. "The engineer signs every report" as the trust line, in the "drafts, you sign" family.
5. Name the WhatsApp pain honestly. Be the first to say "works with how your sites already talk" once delivery to WhatsApp exists.
6. Arabic support stated in English, shown with real screens.
7. A "What happens in the 30-minute demo" block, like Benetics' "See it live. 30 minutes."
8. `llms.txt`, `SoftwareApplication` schema, a category-plus-brand title tag, server-rendered copy.

**Skip**
1. Any "X intelligence" category.
2. "AI agents", "AI-native powerhouse", "the new hire". Too generic and overpromising for a reporting tool.
3. Logo strips, metric counters, ratings, badges. Klarable has none, and fakes would break goal 1.
4. Voice or WhatsApp claims before they ship.
5. FYLD's mistakes: a page titled "Home" and a placeholder "Ipsum" logo in the carousel (Medium). Small sloppiness reads as not reputable.

---

## 7. Open questions for a later run (needs web search)

- Who ranks on Google and Bing for "daily site report app", "construction daily report Egypt", "تقرير يومي موقع" and Gulf equivalents.
- Funding and traction of the voice-first players (Benetics, Opusense) and whether any WhatsApp-native construction bot exists in MENA, India or Latin America.
- Sitemate/Dashpivot and Bluebeam AI feature pages (blocked here).
- Whether AI assistants (ChatGPT, Claude, Perplexity, Gemini) currently recommend any of these when asked for "daily report software for contractors in Egypt".
- Zepth's base and regional focus.
