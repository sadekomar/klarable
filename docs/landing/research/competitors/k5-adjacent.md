# K5. Adjacent verticals: equipment rental, MEP, EPC project controls, facades and fabrication, construction CRM and technical office

Track: the software Klarable will meet as it grows from Klarable Field into a CRM and a technical-office app, and as it sells to EPC, MEP, facade and equipment-rental companies. Vendors read: Point of Rental (and Record360, which it owns), Wynne Systems, Texada, Quipli, EZRentOut, Tenna, BuildOps, eSUB, MSUITE, Trimble MEP, BigChange, Oracle Aconex, Primavera P6, Primavera Unifier, InEight, Ascertra (was Coreworx), Kahua, Cleopatra Enterprise, Logikal (was Orgadata), A+W, Emmegisoft, Tekla PowerFab, STRUMIS, Schüco, Unanet CRM (was Cosential), BuildingConnected, ConstructConnect, Newforma, Quickbase, Bluebeam, Asite, PlanRadar, Odoo, Daftra.
Fetched: 4 December 2026.
Companions: `k1-global-field.md` (Procore, Autodesk, Fieldwire, Raken), `k2-smb-tools.md` (Buildertrend, Contractor Foreman, Fonn, Kojo and others), `k3-ai-startups.md` (Trunk Tools, Zepth, Benetics and others). This file does not repeat them.

---

## 0. The point in twelve lines

1. **Nobody in these five verticals sells the daily site record as the product.** In every suite I read, the daily report is one word in a module list (Aconex, BuildOps, Quickbase, eSUB, Odoo). The record that settles disputes is treated as plumbing. Klarable can make it the hero.
2. **The strongest "evidence" language lives here, not in field apps.** Aconex: "Nothing can be deleted or edited." Record360: "Every Unrecorded Handoff Is a Dispute Waiting to Happen." This is Klarable's insight 3 ("the daily report is written for a fight that hasn't happened yet"), already proven to sell at the top and bottom of the market. Nobody says it in plain words to a 2 to 20 site contractor.
3. **The contractor who rents equipment has no evidence tool.** Record360, Texada and Point of Rental protect the rental company against the contractor. Tenna protects owned fleets with its own hardware. A daily report that logs each rented machine's hours, idle days and breakdowns is the contractor's side of that argument. Nobody offers it.
4. **Facade software stops at the factory door.** Logikal (18,000+ users, 450+ suppliers), A+W, Emmegisoft and STRUMIS run design, quoting and CNC. None of their home pages covers installation on site. That is Klarable Field's job, and the technical office (shop drawings) sits between the two.
5. **The adjacent market is folding into suites, and brand names are disappearing.** Orgadata is now Forterro Logikal; Forterro also bought Klaes and 3E. Coreworx is now Ascertra. Cosential is now Unanet CRM. MSUITE is "part of DEWALT Construction Technology". Record360 is "by Point of Rental". Autodesk Construction Cloud is now "Autodesk Forma". A small, clear, single-purpose brand is easier to remember in this market than it was five years ago.
6. **"Built by contractors, for contractors" is taken.** Tenna has trademarked "Built By Contractors For Contractors™". Bluebeam says "Designed by the industry, for the industry". BuildOps says "Built from the ground up for contractors". K2 found the same at Contractor Foreman and Leap. Klarable's version must be specific (which companies, which sites, which year) or it reads as filler.
7. **"One platform, one source of truth" is the most common line in the set.** Kahua, Newforma, Quickbase, Aconex, Quipli, EZRentOut, BuildOps and Zepth all say it in some form. It tells a visitor nothing.
8. **The Middle East is almost invisible, and Egypt is fully invisible.** Of 24 adjacent home pages that rendered, PlanRadar is the only one with Gulf locales (`en-ae`, `en-sa`, `ar-ae`, `ar-sa`), and it has none for Egypt. Trimble files the region under "UK, Ireland & Middle East". The enterprise tools (Aconex, Unifier, P6) dominate Gulf giga-projects by reputation, but their pages do not speak to the region either.
9. **WhatsApp appears only as a share icon.** Every WhatsApp hit on these sites was a share-button icon font, except Odoo, which sells a WhatsApp app for sending invoices and quotes to customers. No one uses WhatsApp as the way site data comes in, and no one names it as the problem. K3 found the same in AI startups.
10. **Visually, the category is dark, orange and stock.** Nine of 15 hero screenshots are dark (navy, black, deep purple or dark green), and 11 of 15 use orange, yellow, red or coral for the main button. Klarable's light cream ground and ink buttons stand apart without trying.
11. **Craft is weak even at large vendors.** Live placeholder tokens (Point of Rental "REPLACE_WITH_WP_URL", eSUB's llms.txt "[CONFIRM: one line on what it does]"), counters stuck at "0" (Record360), a cut-off meta description (Primavera P6), stats used as H2 headings (Wynne), a page titled "Home" with raw template tags (GTP Stratus). A page that is simply correct already looks better than most of this set.
12. **AI-assistant readiness is half done.** 12 of 24 adjacent domains serve a real `llms.txt`. The best (Point of Rental, InEight, Kahua, eSUB) state key facts, pricing model and who the product is *not* for. Klarable should ship one like that on day one.

---

## 1. How this was gathered, and its limits

- **Web search was not available.** The shared search budget for this run was used up before my first query (the tool said so). I could not check rankings, reviews, funding news, regional resellers or Arabic-language competitors by search. Everything below comes from fetching known vendor pages directly. Regional MENA players are probably covered by a separate track; I touch them only where an adjacent vendor sells in the Gulf.
- **Raw HTML** was pulled with curl and parsed for `<title>`, meta description, canonical, H1 to H3, JSON-LD `@type`, CTA labels and keyword counts. This is **Strong** evidence of what the page serves.
- **Body text** was read two ways: by stripping the raw HTML myself (Strong) and through WebFetch, which summarises through a small model (Medium). Where the two disagreed I say so (BuildOps, section 3.2).
- **Screenshots**: I rendered 16 home pages at 1440 x 900 in headless Chrome and read them as two contact sheets. Visual judgements are mine (**Inference**), from the first screen only. Odoo's page returned 403 to the headless browser.
- **`llms.txt`**: checked on 24 domains. A 200 response with `text/plain` counts as present; HTML 404 pages do not.
- **Blocked**: hexagon.com (EcoSys, Smart Build) and simprogroup.com returned Cloudflare challenges. WebFetch got 403 from oracle.com (curl worked). Klaes, InTempo and logikal.com did not respond.
- **All customer numbers below are the vendors' own claims.** I verified none.

Evidence key: **Strong** = raw HTML or my own text extraction of it. **Medium** = page read through the WebFetch summariser. **Inference** = my judgement from the evidence.

---

## 2. The map: who sells what, and where Klarable touches it

| Vertical | Vendors read | Their buyer | What they sell | Where Klarable touches it | Threat to Klarable Field today |
|---|---|---|---|---|---|
| Equipment rental | Point of Rental, Record360, Wynne, Texada, Quipli, EZRentOut | The rental company | Contracts, availability, dispatch, billing, inspections | The contractor renting the machine; Klarable records its hours on site | Low. Different buyer. Opportunity on the contractor's side |
| Fleet (owned) | Tenna | Contractor with its own fleet | Telematics hardware, maintenance, now production tracking | Equipment section of the daily report | Low to medium for civil and earthworks contractors |
| MEP contractors | BuildOps, eSUB, MSUITE, Trimble MEP, BigChange | US and UK mechanical, electrical, plumbing firms | Service dispatch plus projects; prefab; estimating | MEP subs are Klarable customers too; they report to a main contractor | Low in Egypt and the Gulf (no regional presence on the pages) |
| EPC project controls | Aconex, Primavera P6, Unifier, InEight, Ascertra, Kahua, Cleopatra | Owners, tier-1 EPCs, capital programmes | Document control, scheduling, cost, contracts, audit trail | The consultant's and owner's system that Klarable's customer must feed | Low as a competitor, high as a reference point in buyers' heads ("big software") |
| Facades and fabrication | Logikal, A+W, Emmegisoft, Tekla PowerFab, STRUMIS, Schüco | Window, curtain-wall, glass and steel fabricators | Design, quoting, cutting lists, CNC, shop MES | Site installation and shop-drawing control | None on site. Natural partner, not rival |
| Construction CRM and preconstruction | Unanet CRM, BuildingConnected, ConstructConnect, Texada CRM | GCs, AEC firms, equipment dealers (US) | Pursuits, proposals, bid boards, project leads | Future Klarable CRM | Low in the region today |
| Technical office and information management | Newforma, Bluebeam, Asite, Quickbase, PlanRadar, Aconex | Architects, engineers, GCs, document controllers | RFIs, submittals, drawings, markups, CDE, QA | Future Klarable Office app | Medium in the Gulf (PlanRadar, Aconex, Asite are known there) |
| Generic ERP | Odoo, Daftra | SMBs of every kind | Accounting, CRM, projects, WhatsApp messaging (Odoo), e-invoicing (Daftra) | The system many Egyptian contractors already run through a partner | Medium. The real "good enough" alternative for the office side |

All "who sells what" cells are Strong (from the pages). The threat column is Inference.

---

## 3. Vertical by vertical

### 3.1 Equipment rental

**Point of Rental** (point-of-rental.com). Strong unless marked.
- Title "Point of Rental | Rental and Inventory Management Software". H1 "Performance is the point". Sub: "With AI built on 40 years of rental experience, your business runs at its best. This is Rental Performance."
- The "Rental Performance System" is three AI pillars (Medium, via WebFetch): Operation Performance ("Agents watch the whole operation and act on what's slipping ... Give it a goal, not a rulebook"), Decision Performance ("Options, not hunches"), Execution Performance ("That's how twenty people do what used to take thirty").
- The hero photo is a green event tent. For a buyer who rents excavators this is the wrong picture; it shows the company serving five rental segments with one home page (Inference from the screenshot).
- The "Customers on Point." section has no customers in it, only four benefit headings (Medium). Logos sit elsewhere under "Join our community of 70,000+ passionate rental experts".
- Live craft bug: some background images point to an unresolved "REPLACE_WITH_WP_URL" placeholder (Medium, via WebFetch reading the markup).
- `llms.txt` is the best in the set: founding year, HQ, "more than 5,000 rental companies", every product, and the pricing model in plain words: "quote-based, not a public price list ... Every plan includes at least 2 users". It even explains that "hire" means rental in the UK. Klarable should copy this structure.
- Pricing page H1 "Flexible, scalable pricing" with no price; a "How it was / With" comparison table instead.
- Point of Rental owns **Record360** (Record360's logo reads "by Point of Rental"; the llms.txt lists it as a product).

**Record360** (record360.com). Strong unless marked.
- Title "Record360 | Digital Inspections and Damage Documentation". The served HTML has no H1. The visible hero (screenshot) is "Streamline inspections. Cut downtime & disputes." over a purple gradient, with an icon grid "How can we help?" that routes visitors by job.
- This is the clearest dispute-and-evidence page in the whole research set. H2s: "Defensible Documentation", "Every Damage Dispute Is Revenue Lost Forever", "Every Unrecorded Handoff Is a Dispute Waiting to Happen." Body: "Turn every inspection into dispute-ready damage documentation with photos, videos, and signatures tied to real events." and "Every inspection is timestamped, geo-located, customer-signed, and AI-verified before the asset leaves the yard" (Medium).
- Trust line on AI: "We surface the evidence; your team makes the final call." (Medium). Same pattern K3 found ("drafts, you sign").
- Comparison table "Record360 vs. The Old Way" with three columns: Paper & Pen, Competition, Record360 (Medium).
- Live craft bug: the "Locations / Inspection Photos / Inspection Videos" counters render as "0" in the served page (Medium).
- **Why it matters for Klarable:** Record360 sells the photo-plus-signature record to the rental company, to use against the contractor. The contractor has nothing equivalent. Klarable Field already ends in the engineer's signature and carries photos. See white space W3.

**Wynne Systems** (wynnesystems.com). Strong.
- H1 "Enterprise Rental ERP Software for Smarter Equipment Management". Three H2 headings are bare numbers: "2.2x", "62%", "40%". Stats as headings say nothing to a screen reader or a search engine.
- Hero (screenshot): a crane photo under a heavy purple overlay. No `llms.txt`.

**Texada** (texadasoftware.com). Strong unless marked.
- H1 "Drive Growth Across Sales, Service, and Rental Teams", for heavy-equipment dealers and rental firms.
- Notable 2026 move: "Projects in CRM: Turn Every Job Site Into a Revenue Engine". The article says rental reps had tracked sites with "fake prospect accounts, spreadsheets, or pins on personal phones". The new record links "general contractors, subcontractors, and specific contacts to a single project", plus the equipment deployed there, and pulls project leads from Dodge Construction Network (Medium). It estimates rental opportunity at about 2% of project value (Medium).
- **Why it matters:** equipment sellers and traders want a record of *sites*, not just accounts. That is the same object Klarable Field creates every day. A Klarable CRM for trading companies could start from sites (W6).

**Quipli** (quipli.com). Strong unless marked.
- H1 "Equipment Rental Software to Run a Leaner, Smarter Rental Business". Problem section names four kinds of "Rental Gridlock" (Operational, Silos, Visibility, Mindset). Invented labels; they make the reader learn a word before getting a point.
- Public price in the FAQ: "a simple $6,000 flat fee per rental location per year ... No implementation fees, unlimited users, and unlimited inventory" (Medium). One of only two public prices in this file.
- AI agent "Quinn": "Quipli runs your rentals. Quinn grows your revenue." (Medium).
- Visual: a dark rounded panel with stepped, block-like notches cut into its edges, and a yellow highlighter on the headline (screenshot). **Watch-out for Klarable:** a blocky stepped edge is close to Klarable's masonry device. Klarable's walls are running bond with mortar beds, which is different, but avoid square notches cut into panels.
- FAQPage schema with 13 real questions (multi-location, data import, QuickBooks, mobile). A good model for a buyer's-questions FAQ.

**EZRentOut** (ezo.io/ezrentout). Strong.
- H1 "Equipment Rental Software". JSON-LD carries an `Offer` at 399.00 USD and an `AggregateRating` of 4.6 from 211 reviews. Klarable must not add rating schema until it has real reviews.
- H2 "Stop Being the Router Between Disconnected Tools" is a sharp line: it names the owner's actual job today. Klarable's equivalent is the owner as the person who assembles the day from WhatsApp.

**Tenna** (tenna.com). Strong unless marked.
- H1 "Equipment management software powering mixed fleet operations". H2 "Built By Contractors For Contractors™" (trademark symbol on the page).
- Founder-story copy: "We've walked in your boots. We've worked in your trailers. ... We're straight shooters." This is the closest any vendor in this file gets to Klarable's "built inside working contractors". Tenna says "over a century in the construction industry" behind the company.
- Proof is a wall of named, specific dollar claims: "Nor-Cal Pipeline recovers $500k in stolen assets", "Boudreau Pipeline saves $15,000 – $19,000 per month with Tenna's Idle Reports". Klarable cannot do this yet and must not imitate it with invented numbers.
- October 2026: "Virtual Superintendent", starting with automatic load tracking for earthmoving from telematics: "the end of tallying loads in a notebook" (Medium). This is production capture with no human report. For civil contractors with telematics, part of the daily report can fill itself. Klarable should expect that question from larger buyers.

### 3.2 MEP contractors

**BuildOps** (buildops.com). Strong unless marked.
- Raw HTML H1: "More jobs. More margin. Less chaos." The WebFetch reading returned a different hero, "Mission Control for Commercial Contractors" (Medium). The screenshot shows "MISSION CONTROL FOR COMMERCIAL CONTRACTORS" as a small eyebrow above "More jobs. More margin. Less chaos." So both are on the page; the eyebrow is the category, the H1 is the promise.
- Visual: dark green, monospace "Analyzing ..." scanning overlay on a blurred dashboard. AI shown as a terminal.
- Stats: "+76% More revenue per tech", "x2.6 Tools replaced on average", "+80% More work without more overhead".
- The best trade-specific block in the set: "Whether you run pipe, wire, or refrigerant, we get it", with one line per trade naming real equipment ("RTUs, chillers, VRF systems", "Switchgear, panels, tenant work", "NFPA 25, NFPA 72") (Medium). Naming the actual kit is what makes a specialist believe you know the work. Klarable's version: name formwork, rebar, block work, curtain-wall brackets, a 50-tonne crane.
- "OpsAI is built in, not bolted on". PlanRadar's H2 is "AI Built In, Not Bolted On" too. A cliché already.
- Pricing page: no price, but the FAQ explains how it is priced (by field and office users; subs need no licence) and what happens after the form: "Quick discovery (within 24 hours)", "Personalized demo", "The custom proposal". Telling the visitor what happens after they click is worth copying for Klarable's demo CTA.
- Daily reports appear only inside the plan contents list.

**eSUB** (esub.com). Strong.
- H1 "Introducing: Fusion by eSUB". Body: "Built exclusively for commercial subcontractors". "There's a reason SUB is in our name."
- `llms.txt` states who it is *not* for: "Not built for: residential construction, service work or general contractors." This is the clearest negative positioning in the file, and exactly what AI assistants need to recommend correctly.
- The same file still contains a drafting note: "Fusion Time launches in November 2026 [CONFIRM: one line on what it does]". The home page still says "eSUB Cloud", which the llms.txt says is retired. Two versions of the truth on one domain.

**MSUITE** (msuite.com). Strong.
- Title "BIM to Fabrication Software | MEP Prefab Automation | MSUITE". H1 "NEW RELEASE! MSUITE FAB 4.0": a release banner used as the page's main heading. Footer: "MSUITE is part of DEWALT Construction Technology."
- Organises by role: "VDC Manager / Designer", "Fabrication Shop Manager", "Project Manager".

**Trimble MEP** (trimble.com/en/industries/construction/mep). Strong.
- H1 "MEP construction". A region picker lists "UK, Ireland & Middle East" as one market. Egypt, Qatar and Saudi Arabia appear only in a long country list.

**BigChange** (bigchange.com, UK). Strong.
- H1 "Job management software for UK field service businesses". H2 "A job management system you can ask questions". Lists "Equipment rental and hire" as one of eight trades. Rich schema (FAQPage, SoftwareApplication, BusinessAudience, DefinedTerm). No `llms.txt`.

### 3.3 EPC project controls and information management

**Oracle Aconex** (oracle.com/construction-engineering/aconex). Strong (own extraction of raw HTML).
- H1 "Aconex Construction Management from Oracle". Intro: "Backed by an unalterable audit trail that minimizes disputes".
- The record argument, in Oracle's words: "Aconex tracks and captures all documents, correspondence, and every project decision in one system, creating a complete and unalterable project record. Nothing can be deleted or edited." And: "Unlike email, messages in Aconex cannot be deleted or altered after the fact, so you can rely on a permanent record."
- Data ownership: "Every organization on the project has their own private workspace ... and controls the data in their workspace, including who they share that data with and when."
- Daily reports appear once, in a list: "Perform jobsite safety walks, quality checks, issue tracking, punch lists, daily reports, and more."
- **Why it matters:** Aconex is the system Gulf owners and consultants run. Its promise ("cannot be deleted or altered", "unlike email") is the enterprise version of Klarable's promise against the WhatsApp pile, where messages *can* be deleted and voice notes vanish into a scroll. Klarable can say the same thing in a sentence a site engineer understands, at a size that fits a family contractor. Whether Klarable's reports are in fact locked after signing is a product question to confirm before the page says it.

**Primavera P6** (oracle.com/construction-engineering/primavera-p6). Strong.
- H1 "Primavera P6 Enterprise Project Portfolio Management". Meta description is cut off mid-sentence: "Manage construction projects of any size with software that".
- A "Primavera P6 to Oracle Primavera Cloud Migration Overview" sits high on the page: Oracle is moving P6 users to the cloud product.

**Primavera Unifier.** Strong. OG title "Capital Program Management and Project Controls". 62 mentions of "AI" in the served HTML, the most of any page here.

**InEight** (ineight.com). Strong.
- H1 "Integrated Software for Capital Construction". H2 "Deliver high-stakes capital projects with certainty". Audience split: "For capital project owners" and "For contractors and engineers", naming "Self-perform contractors, EPCs, design-builders".
- "InEight Plan & Progress" delivers "daily work packages directly to crews in the field"; crews "log hours, notes, and quantities" (Medium). The page never names a foreman or site engineer, and says nothing about offline use (Medium). The person doing the work is "crews".
- `llms.txt` has an "AI Usage Policy" section: "Public InEight content may be summarized and cited with attribution. Prefer canonical ineight.com URLs for answers in buying and evaluation contexts." A neat way to tell assistants which pages to cite.

**Ascertra, formerly Coreworx** (coreworx.com now redirects to ascertra.com). Strong.
- H1 "Information powers progress". Products named in the description: "Coreworx | Proarc". Content strategy is a set of gated handbooks (Document Control, Interface Management, Project Controls, Crew Management).

**Kahua** (kahua.com). Strong unless marked.
- H1 "Construction Project Management Software" (a keyword H1). The visible hero (screenshot) is "Know what's happening across every project and program." This is the owner's question, said plainly. Klarable's owner promise is the same question at a smaller scale: what happened on my sites today.
- H2 "Connect field reality to the project record." (kCapture, 360 capture). H2 "One platform. One source of truth."
- Eight audience cards, from "Capital Program Leaders" to "IT and Security Teams". FAQ includes "How is Kahua different from Procore / Autodesk / Trimble?": a named-competitor question on the home page.
- `llms.txt` opens with "Core facts" (company, category, use case, audiences, security posture) and says what it excludes: "Resources, blog posts ... are intentionally excluded. Last reviewed: 2026-11."

**Cleopatra Enterprise** (cleopatraenterprise.com). Strong.
- H1 is the product name. Hero tagline on screen: "Zero Overruns, Zero Delays, Zero Incidents". One webinar title mentions the region: "Digitalizing Project Management across the Middle East: A conversation with Drydocks World".
- Content is educational and specific ("Cost estimate classes: AACE Class 1 to 5 explained", "What an S-curve shows"). That is the kind of page that gets cited by AI assistants.

### 3.4 Facades, glazing and fabrication

**Logikal, formerly Orgadata** (logikal-software.com). Strong.
- Title "Logikal: The No. 1 Software for Windows, Doors and Curtain Walls | Forterro". Tagline on screen: "Quote. Build. Produce."
- "Logikal is used by more than 18,000 window, door and curtain wall manufacturers, planners and architects worldwide." "Profiles, fittings and fixtures from more than 450 suppliers in one software."
- News items on the home page: "Orgadata is now Forterro Logikal GmbH" and "Forterro Completes Klaes and 3E Acquisitions".
- Scope, from its own menu: BIM, CAD, design and calculation, ordering, CNC, component labelling ("SimplyTag"), shop MES. **No site installation, no site progress, no daily report.** The chain stops when the element leaves the factory.

**A+W** (a-w.com). Strong. H1 "A+W Software". "Software for Glass, Windows & Doors". Factory and machine focus ("allow our machines to communicate with one another").

**Emmegisoft** (emmegisoft.com, Voilàp group). Strong. Italian home page by default. Products: FP Pro, FP Facade, FP Cam, FP Opti2D, FP WorkShop. All design, quoting and production.

**Tekla PowerFab** (Trimble) and **STRUMIS**. Strong. Steel fabrication MRP: estimating, inventory, production control, traceability. STRUMIS lists "STRUMIS Mobility", for the shop and yard.

**Schüco** (schueco.com). Strong. Corporate group page; the system maker whose profiles fabricators design with in Logikal. Not a software competitor.

**Pattern:** facade and fabrication software is excellent and deep inside the factory, and absent on site. The installer's day (brackets fixed, panels hung per elevation and floor, glass breakage, scaffold and crane waiting time, client sign-off) has no home in these products (Inference from what the menus cover). This is where an aluminium and facade company's daily site report sits, and where the technical office's shop-drawing register connects site and factory.

### 3.5 Construction CRM, preconstruction and technical office

**Unanet CRM, formerly Cosential** (cosential.com redirects to unanet.com/crm-aec/crm-overview). Strong.
- H1 "AI-first CRM to win better business and grow at scale". Built for AEC pursuits and proposals.
- Its own FAQ says why construction CRMs fail: "low user adoption, inconsistent processes, and incomplete data. Successful firms treat CRM implementation as a change-management initiative ... limit unnecessary data entry". And it sells a CRM as memory: "When senior leaders retire or employees leave, the firm retains a searchable record of who knows each client".
- **Why it matters for the Klarable CRM:** the incumbent admits the problem is data entry and adoption. A CRM that is partly fed by what already happens on site (which clients, which sites, which consultants) starts with data instead of an empty form.

**BuildingConnected** (now under Autodesk Forma). Strong. H1 "Find partners for every job on the Builders Network." Network effects (bid invitations), US-centred.

**ConstructConnect.** Strong. H1 "All the products you need to Find." (the H1 is cut, the last word is styled separately). Project-lead data plus takeoff. "Not sure where to start? Tell us what kind of business you run." routes by business type.

**Newforma.** Strong. H1 "Newforma Delivers One Single View of Truth for Every Project". Generic blue hero (screenshot).

**Quickbase for construction** (quickbase.com/solutions/construction-industry). Strong.
- H1 "The only construction management software that adapts to you". Low-code apps: Project Hub, CRM & Bid Management, Prefab Tracking, each with its own free-trial button.
- Field claim: "Capture daily logs, inspections, punchlists, photos, and signatures on mobile. Sync updates directly to the office in real time even when you're offline."

**Bluebeam.** Strong. H1 "Construction software built for collaboration". "Trusted by over 4 million professionals worldwide". "Designed by the industry, for the industry".

**Asite.** Strong. Eight H1 tags on one page. "Find Out Why 84,000+ Companies trust Asite". CDE for owners and tier-1s.

**PlanRadar.** Strong. H1 "Construction & Real Estate Platform". Over 120,000 users (meta). Locales include `en-ae`, `en-sa`, `ar-ae`, `ar-sa`, and the region menu shows KSA and UAE in Arabic. No Egypt locale. The only adjacent vendor here that visibly localises for the Gulf.

**Odoo** (odoo.com/industries/construction). Strong.
- Redirects to the "General Contractor" page. H1 "Construction toolkit for General contractor". H2s: "Convert leads faster", "Professional quotes signed instantly", "Control costs and protect margins", "Centralized digital site command", "Real-time visibility into labor profit".
- Field side is thin: "Empower site managers to log hours, upload photos, and report progress via mobile". No daily report object.
- Testimonial worth noting: "the sense of calm that has permeated our daily work life." Calm is the emotional promise; Klarable's "Before anyone asks." lives in the same place.
- Odoo sells a **WhatsApp app** (odoo.com/app/whatsapp, H1 "WhatsApp for businesses"): templates to send quotes, invoices and receipts to customers. It is an outbound channel, not a way for sites to report in. Since Egyptian contractors often reach Odoo through partners (insight 6), expect "can Odoo do this with WhatsApp?" as an objection.

**Daftra** (daftra.com). Strong. Arabic-first cloud ERP for the region, e-invoicing compliance in the hero area, "more than 50" business types. Not construction-specific. Shows what a regional, Arabic-native SMB software brand looks like; out of scope for an English-only page, but relevant to the buyer's frame.

---

## 4. Patterns across the five verticals

### 4.1 Messaging

| Pattern | Where (all Strong unless marked) | What it means for Klarable |
|---|---|---|
| "One platform / single source of truth" | Kahua, Newforma, Quickbase, Aconex, Quipli ("One platform. Every rental management workflow."), EZRentOut ("one connected record"), BuildOps (Medium), Zepth | Do not use. Say the object instead: one report per site per day, a PDF by evening. |
| "Built by contractors for contractors" | Tenna (™), Bluebeam, BuildOps; Contractor Foreman and Leap in K2 | Only usable with specifics: "Started inside two contracting companies in Cairo" (if true and approved), with the year and the kind of work. |
| Evidence and disputes | Aconex ("Nothing can be deleted or edited"), Record360 ("Every Unrecorded Handoff Is a Dispute Waiting to Happen"), Buildertrend in K2 ("he said she said") | Klarable's strongest borrowed argument. Say it for the small contractor: the record you will need when the client disputes. |
| Coined labels | Quipli "Rental Gridlock", Point of Rental "Rental Performance System", BuildOps "Mission Control" | Avoid. Omar's rule: no invented labels. |
| AI as agent | Point of Rental ("Give it a goal, not a rulebook"), Quipli "Quinn", BuildOps "OpsAI", Unanet "Champ AI", Kahua "Noa" | Klarable does not need a named AI. If AI drafts anything, say "drafts, the engineer signs" (Record360: "We surface the evidence; your team makes the final call"). |
| Trade-specific naming | BuildOps per-trade equipment lines; eSUB trades list; MSUITE roles | Name real site things in each section: formwork, rebar, block work, curtain-wall brackets, crane hours. |
| Explicit "not for" | eSUB llms.txt; Buildertrend in K2 | Say who Klarable is not for (megaprojects that already run Aconex for everything; companies with one site and no office). Helps people and AI assistants. |

### 4.2 Proof, pricing and CTA

- **Demo is the CTA everywhere.** Every vendor except Bluebeam, ConstructConnect and Quickbase (which add free trials) leads with a demo. Klarable's "Book a 30-minute demo" is the norm. (Strong.)
- **Prices are mostly hidden.** Public: Quipli ($6,000 per location per year, Medium) and EZRentOut (399 USD in schema). Everyone else is quote-based. Several explain *how* they price (Point of Rental llms.txt, BuildOps FAQ) without a number. Klarable can do the same: say what the price depends on (number of sites, number of engineers) before it has a price list.
- **Proof is numbers and logos.** Tenna, BuildOps, Wynne, Record360, InEight, Kahua all lead with customer metrics. None of it is available to Klarable. The honest substitutes (as K3 also concluded): the real artefact (sample PDF, sample phone screen, labelled as sample), the founders, and the fact that the product was built inside working companies.
- **"What happens after you click" is rare and good.** BuildOps lists three steps after the pricing form. Buildertrend (K2) shows an onboarding timeline. Klarable's demo section should say: you email, Omar or Mohammed replies within a working day (Sat to Thu in Egypt), 30 minutes, we show your kind of site. Only promise what will happen.

### 4.3 Visual conventions (Inference, from 15 rendered hero screens)

- **Dark heroes:** 9 of 15 (Quipli, Record360, Tenna, BuildOps, InEight, Logikal, MSUITE, Cleopatra, Wynne).
- **Warm, loud button colour:** 11 of 15 use orange, yellow, red or coral for the main CTA (Quipli, Tenna, BuildOps, InEight, Logikal, MSUITE, Cleopatra, Record360, Kahua, eSUB, Point of Rental's lime green aside).
- **Imagery:** stock jobsite photos under dark overlays (InEight, Wynne, Cleopatra, Tenna), device mock-ups (Tenna, Quipli), generic stock people (Logikal), an illustrated hard-hat crowd (Aconex). Point of Rental's event tent is off-target for construction buyers.
- **Cookie walls cover the hero** on at least 8 of 15 screens at first load (Point of Rental, Quipli, Record360, BuildOps, Kahua, InEight, Unanet, MSUITE, Cleopatra). The first impression of many of these brands is a legal dialog.
- **Nobody uses a character.** The only cartoon in the set was Cookiebot's own mascot inside Cleopatra's cookie banner. Klarable's crew is unique here, which is a reason to keep it small and well placed (as `system/mascot-role.md` already rules), not a reason to push it forward.
- **Typography:** wide-tracked caps (InEight), condensed caps (MSUITE), default grotesques elsewhere. Nobody in this set uses a mono for times and IDs the way Klarable's IBM Plex Mono is meant to.

**Takeaway:** a light, warm, cream page with ink buttons, real site photography and a quiet crew reads as a different kind of company in this category. Keep the cookie banner small and out of the hero (or avoid needing one: a static site with no third-party trackers may not need a consent wall at all; confirm with counsel).

### 4.4 Search and AI discoverability

- `llms.txt` present on 12 of 24 domains checked: Point of Rental, Texada, Quipli, Record360, MSUITE, eSUB, InEight, Kahua, Cleopatra, A+W, Newforma, Zepth. Absent on Wynne, EZRentOut (ezo.io), Tenna, BuildOps, Ascertra, Logikal, STRUMIS, ConstructConnect, Odoo, BigChange, Oracle. Daftra returns 200 with an empty body. (Strong.)
- Three are auto-generated by WordPress SEO plugins (Record360 "All in One SEO Pro", A+W "Rank Math", Cleopatra "LLMs.txt Curator"). These are link dumps. The hand-written ones (Point of Rental, InEight, Kahua, eSUB, Zepth) carry facts, pricing model, audience and exclusions. Those are the ones worth copying.
- **FAQPage schema** is common on the better pages (Quipli, Kahua, BuildOps pricing, Unanet CRM, Quickbase, BuildingConnected, BigChange). Unanet's FAQ is written as long-tail search answers ("What software helps general contractors manage prequalification packages ..."). That is a deliberate play for AI-assistant answers.
- **Category pages per vertical**: Trimble (MEP), Odoo (General Contractor, Developer), Kahua (eight industries), BigChange (eight trades). Klarable can later add one page per company type (EPC, MEP, facades and aluminium, equipment-heavy civil, trading) with a sample report for each. Each page answers "daily site report software for facade contractors" style queries that no one in this set targets.

### 4.5 Market structure

- **Consolidation:** Point of Rental + Record360; Forterro + Orgadata (Logikal) + Klaes + 3E; DEWALT + MSUITE; Ascertra = Coreworx + Proarc; Unanet + Cosential; Autodesk Forma + BuildingConnected; Trimble + Tekla PowerFab + MEP tools; Hexagon + EcoSys. (All Strong, from the vendors' own pages.)
- **Effect on buyers (Inference):** product names change under customers' feet, and suites get broader and harder to explain. A brand that does one visible thing well (the day's site record) is easy to remember and easy to recommend.
- **Region (Strong for what pages say, Inference for the market):** none of the vendors writes for Egyptian contractors. Gulf presence on the pages is limited to PlanRadar's locales and Trimble's "UK, Ireland & Middle East". Enterprise tools (Aconex, P6, Unifier) are known in the region through owners and consultants, not through their landing pages.

---

## 5. White space for Klarable

Each item: the gap, the evidence, and how the page could use it. Ranked by how much it helps the two goals (look world-class; be understood in seconds).

**W1. The daily site record as the product, for companies between apps and enterprise systems.**
- Gap: every adjacent suite buries the daily report in a list. SMB apps (K2) have a daily-log page but sell an all-in-one. Enterprise tools sell an audit trail to owners.
- Evidence: Aconex lists "daily reports" among nine items; BuildOps lists it inside plan contents; Odoo has no daily report object; InEight never names the person who writes it.
- Use: the hero says what Klarable Field is in one line (the site engineer sends the day's report from his phone; the owner gets a clean PDF every evening). The scroll page is the life of one report. This is already the site's direction; the adjacent research says no one else owns it.

**W2. "A record nobody can quietly change", said for a family contractor.**
- Gap: the most persuasive line in enterprise construction software ("Nothing can be deleted or edited", "Unlike email ...") has never been said to a 2 to 20 site contractor in plain words.
- Evidence: Aconex page (section 3.3); Record360's dispute language (3.1).
- Use: one section on the evening PDF as evidence: dated, signed by the engineer, with photos, kept. Contrast with the WhatsApp pile (a voice note no one can find, a photo with no date). **Confirm product behaviour first** (is a signed report locked? are edits versioned?). Never imply legal admissibility.

**W3. The contractor's side of the equipment story.**
- Gap: rental software protects the rental company (Record360's photos and signatures, Texada's AI damage detection). Fleet telematics (Tenna) needs hardware and owned fleets. A contractor renting a crane, a loader or a generator has no daily record of hours worked, idle days or breakdowns to check against the rental invoice.
- Evidence: Record360 "Every inspection is timestamped, geo-located, customer-signed ... before the asset leaves the yard" (the yard is the rental company's); Texada and Point of Rental pages are written to rental firms; Tenna requires its trackers.
- Use: on the page, the equipment part of the sample report shows a rented crane with hours, an idle half-day for wind, a breakdown note. One line: "When the rental invoice comes, you have the hours." **Test with Mohammed's interviews** whether hire disputes are a real pain in Egypt and the Gulf before making it a headline. Keep the sample data invented.

**W4. Facade and aluminium installation on site, and the shop-drawing bridge.**
- Gap: Logikal, A+W, Emmegisoft, STRUMIS and Tekla PowerFab cover design to CNC. None covers the installer's day on site.
- Evidence: Logikal's own product menu (3.4).
- Use: a company-type page (later) for facade and aluminium contractors: panels per elevation, brackets, glass, crane time, client sign-off; and the technical office's shop-drawing register (the site already has a "Shop drawing register (sample data)" mock). On the main page, a single line in the "who it's for" list is enough. Do not mention Logikal by name on the page, and do not reference Alunaut or Argonaut anywhere (CLAUDE.md).

**W5. Subcontractors (MEP and specialist trades) keeping their own record.**
- Gap: eSUB is the only product built for subcontractors' own reporting, and it is US-only and English-only. In the region, MEP and specialist subs report to a main contractor through his forms, or through WhatsApp.
- Evidence: eSUB home and llms.txt (3.2); no regional presence on BuildOps, Trimble MEP or eSUB pages.
- Use: in the "who it's for" section, name MEP and specialist subcontractors alongside main contractors. Their reason is the same as the owner's: evidence when the main contractor disputes progress or delay.

**W6. A CRM that starts from sites, not from empty forms (for the later CRM).**
- Gap: Unanet admits construction CRMs fail on adoption and data entry. Texada built "Projects in CRM" because reps tracked sites on personal phones.
- Evidence: Unanet CRM FAQ; Texada article (3.1, 3.5).
- Use: not for the website yet (FINAL.md: CRM and Office are not for the website yet). Record the insight for the CRM product brief: for contracting and trading companies, the site is the central object; the daily report already creates it.

**W7. Coexist with the big systems instead of fighting them.**
- Gap: smaller contractors in the Gulf often have to feed an owner's or consultant's system (Aconex, Unifier, a P6 schedule) (Inference, to test). Big software reads as "not for us" (insight 7). No vendor tells the small contractor "keep your schedule in Primavera; send your day from here".
- Evidence: the enterprise pages speak only to owners and tier-1s (Aconex, InEight, Kahua); P6 is pushing users to the cloud product.
- Use: an FAQ answer, not a headline: "Does Klarable replace Primavera or Aconex? No. Your planner keeps the schedule in Primavera, and the consultant can keep Aconex. Klarable is what your site sends every day; you can export the PDF and attach it wherever the consultant asks." Only promise exports that exist.

**W8. Egypt first, with the Gulf's work week built in.**
- Gap: no adjacent vendor writes for Egypt; only PlanRadar localises for KSA and UAE.
- Evidence: section 4.5.
- Use: in English, show local truth in the details: Sat to Thu work week on Egyptian sample reports, Sun to Thu for KSA, Mon to Fri for UAE (FINAL.md); EGP and SAR where money appears in mocks (only invented amounts); Cairo-area invented sites. Say plainly on the page where Klarable works today.

**W9. A brand that looks like a calm, crafted company in a dark, loud category.**
- Evidence: section 4.3.
- Use: hold the line on FINAL.md (cream ground, ink buttons, sun only as an accent, never black, never dark mode). Use real site photography with credits, not dark stock overlays. Keep the crew small. Avoid square notched panels (Quipli).

**W10. Be the easiest construction-software company for an AI assistant to describe correctly.**
- Evidence: section 4.4. Half the category has no `llms.txt`; the best ones state facts, pricing model and exclusions.
- Use: ship `/llms.txt` with: what Klarable is, Klarable Field in one paragraph, who it is for (and not for), where it works (Egypt first, then the Gulf), languages, how pricing works (once decided), how to book a demo, founders, and canonical URLs. No customer counts until true. Add FAQPage schema to the real FAQ. Keep one version of the truth across the page, the llms.txt and the meta tags (eSUB shows what happens when they drift).

---

## 6. Lines and habits to avoid (seen in this set)

- "Single source of truth", "one platform", "one connected system".
- Unqualified "built by contractors, for contractors" (Tenna holds it as a trademark).
- "AI built in, not bolted on" (BuildOps and PlanRadar both use it).
- "Mission control", "intelligence", "performance system", "gridlock": coined frames that cost the reader a step.
- Stats as headings ("2.2x" as an H2), release banners as the H1 ("NEW RELEASE! MSUITE FAB 4.0"), a keyword-only H1 with the real promise in a span.
- Template tokens and drafting notes in production (REPLACE_WITH_WP_URL, [CONFIRM: ...], counters that render 0). Add a build check that fails on `{`, `REPLACE_`, `CONFIRM`, `TODO` and `lorem` in rendered HTML and in `llms.txt`.
- A cookie dialog covering the hero.
- Off-target stock photos (an event tent on a page for equipment renters).
- Rating schema without real reviews (EZRentOut's is legitimate because it has 211 reviews; Klarable has none).

---

## 7. What this means for the scroll page (concrete)

1. **Hero:** say the product and the evening in one line; the PDF and the phone, as real artefacts labelled "sample". (W1)
2. **"Who it's for" strip:** contractors, EPC and MEP firms, facade and aluminium installers, equipment-heavy civil contractors, trading companies with site teams. Each with one real site noun (formwork, switchgear, curtain-wall brackets, a rented crane). Copy BuildOps' "name the kit" habit, not its layout. (W4, W5)
3. **The day of one report:** manpower, equipment (rented crane hours), work done, photos, issues, tomorrow, signature. Keep the "Sky block = today" device here. (W1, W3)
4. **Evening, owner side:** the PDF arrives; every site on one screen. Kahua's line shows the owner's question works as a promise: "know what happened today" is Klarable's smaller, sharper version.
5. **The record:** a short section on why a signed, dated, photographed report beats a WhatsApp thread when a client disputes. Only claims the product supports. (W2)
6. **How it fits with what you have:** Primavera, the consultant's system, Odoo, Excel. Two or three honest sentences. (W7)
7. **Demo CTA with "what happens next":** 30 minutes, with Omar or Mohammed, reply within one working day, your kind of site. (4.2)
8. **FAQ** (with FAQPage schema), including: "Does it replace Primavera or Aconex?", "We already use Odoo; why this?", "Most of our equipment is rented; can the report track it?", "We are a subcontractor; does the main contractor need it too?", "Does it work with no signal on site?", "Who sees the reports?". Answer only what is true today.
9. **`/llms.txt` and per-company-type pages later** (EPC, MEP, facades, civil, trading), each with its own invented sample report. (W10)

---

## 8. Open questions for customer interviews

1. Do contractors in Egypt and the Gulf dispute rental invoices (hours, idle days, breakdowns)? How do they prove their side today? (W3)
2. How often must a small contractor feed a consultant's or owner's system (Aconex, Unifier, a P6 update)? What does he send, in what format? (W7)
3. For facade and aluminium companies: who reports installation progress, to whom, and how often? Does it connect back to the factory's cutting lists? (W4)
4. Do MEP subcontractors keep their own daily record, or only fill the main contractor's? (W5)
5. Where Odoo is already installed, does anyone use its project or WhatsApp apps for site reporting? What broke? (3.5)
6. Is "a report nobody can change after it is signed" something owners want, or something site engineers fear? (W2, insight 5)

---

## 9. Sources (all fetched 4 December 2026)

Equipment rental and fleet
- Point of Rental home: https://www.point-of-rental.com/
- Point of Rental pricing: https://www.point-of-rental.com/pricing/
- Point of Rental llms.txt: https://www.point-of-rental.com/llms.txt
- Record360: https://record360.com/
- Wynne Systems: https://wynnesystems.com/
- Texada: https://texadasoftware.com/
- Texada, "Projects in CRM": https://texadasoftware.com/blog/projects-in-crm-turn-every-job-site-into-a-revenue-engine/
- Quipli: https://www.quipli.com/
- EZRentOut: https://ezo.io/ezrentout/
- Tenna: https://www.tenna.com/
- Tenna, Virtual Superintendent press release: https://www.tenna.com/press_releases/tenna-production-management-virtual-superintendent/

MEP
- BuildOps: https://buildops.com/
- BuildOps pricing: https://buildops.com/pricing
- eSUB: https://esub.com/ and https://esub.com/llms.txt
- MSUITE: https://www.msuite.com/
- Trimble MEP: https://www.trimble.com/en/industries/construction/mep
- BigChange: https://www.bigchange.com/

EPC project controls and information management
- Oracle Aconex: https://www.oracle.com/construction-engineering/aconex/
- Oracle Primavera P6: https://www.oracle.com/construction-engineering/primavera-p6/
- Oracle Primavera Unifier: https://www.oracle.com/construction-engineering/primavera-unifier-project-controls-asset-management/
- InEight: https://ineight.com/ and https://ineight.com/llms.txt
- InEight Plan & Progress: https://ineight.com/products/ineight-plan-and-progress/
- Ascertra (Coreworx): https://www.ascertra.com/
- Kahua: https://kahua.com/ and https://kahua.com/llms.txt
- Cleopatra Enterprise: https://cleopatraenterprise.com/

Facades and fabrication
- Logikal (Forterro), English: https://www.logikal-software.com/en
- A+W: https://www.a-w.com/
- Emmegisoft: https://www.emmegisoft.com/it/home
- Tekla PowerFab: https://www.tekla.com/products/tekla-powerfab
- STRUMIS: https://strumis.com/
- Schüco: https://www.schueco.com/com

CRM, preconstruction, technical office, ERP
- Unanet CRM: https://unanet.com/crm-aec/crm-overview
- Unanet: https://unanet.com/
- BuildingConnected: https://construction.autodesk.com/products/buildingconnected/
- ConstructConnect: https://www.constructconnect.com/
- Newforma: https://www.newforma.com/
- Quickbase for construction: https://www.quickbase.com/solutions/construction-industry
- Bluebeam: https://www.bluebeam.com/
- Asite: https://www.asite.com/
- PlanRadar: https://www.planradar.com/
- Odoo General Contractor: https://www.odoo.com/industries/construction/general-contractor
- Odoo WhatsApp app: https://www.odoo.com/app/whatsapp
- Daftra: https://www.daftra.com/

Not reachable in this session: hexagon.com (EcoSys, Smart Build Insight), simprogroup.com, klaes.com, intempo-software.com, gtpstratus.com (served a template shell titled "Home").
