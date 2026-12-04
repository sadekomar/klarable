# C6. FAQ, objection handling and pricing transparency

Track: how klarable.com answers the questions and doubts a buyer has before
he books a demo, how it explains pricing before there is a public price, when
a comparison table helps, and how to take the risk off the buyer.

Date: 4 Dec 2026. Researcher: Claude session for Omar. Status: research, not
decisions. Items marked **FOUNDERS DECIDE** need Omar and Mohammed. Builds on
C3 (trust with zero customers) and C4 (B2B buying); where they already cover a
point, this file links to them instead of repeating it.

Evidence ratings: **Strong** = peer-reviewed meta-analysis, repeated
usability findings, or a primary platform's own documentation. **Moderate** =
one peer-reviewed study, a large vendor survey with stated method, or
consistent expert guidance. **Weak** = single case, vendor blog, or claim I
could not check at the source.

---

## 1. The answer in twelve lines

1. Pricing is the information B2B visitors want most. Hiding it makes a
   company look "evasive and untrustworthy" (NN/g). Klarable cannot publish a
   price yet, but it can publish **how pricing works**: the unit, what is
   included, what is never charged, how long the commitment is, and when the
   written price arrives.
2. When a final number exists, show **a few typical scenarios** ("one site,
   about 15 people", "three sites") instead of a calculator. NN/g has said
   this since 2006.
3. Write objections into the story, not only into a FAQ at the bottom. Two
   meta-analyses agree: naming an objection **and answering it** persuades
   more than ignoring it. Naming it without an answer persuades less.
4. Answer frankly. NN/g's test for a good FAQ is whether answers read as
   "factual and frank or more like marketing hype". Admitting one real limit
   (we are new; no offline sync yet, if true) raises belief in the rest.
5. Use only real questions, in the buyer's words. Invented questions were on
   Nielsen's list of top web design mistakes. Today the questions come from
   Mohammed's calls; until then, from the discovery insights.
6. Keep the home page FAQ to 6 to 8 questions. Put longer answers on their
   own pages later (security, pricing, data).
7. The FAQ is native `<details>` with clear headings, more than one open at a
   time, all text in the server-rendered HTML. Never put an answer in an
   image or behind JavaScript.
8. Google stopped showing FAQ rich results for every site on 7 May 2026. Do
   not build the FAQ for a search snippet. Build it because buyers and AI
   assistants read the visible text. FAQPage JSON-LD is optional and harmless.
9. Klarable's biggest competitor is not Procore. It is "WhatsApp and Excel,
   as we do today". People stick with the status quo out of habit and fear of
   a mistake. The comparison worth drawing is **today vs with Klarable**, not
   a feature grid against named brands.
10. If a comparison table is used: 2 or 3 columns, rows the buyer cares
    about, every cell filled, honest cells where Klarable loses, readable on a
    phone.
11. Risk reversal works, but it is a small, supporting signal, and its effect
    depends on how believable the seller already is. Make it simple and
    unconditional: one site first, a fixed trial period, leave any time, take
    your reports with you. No asterisks.
12. Keep the crew (mascot) away from price, data, contracts and the
    guarantee (brand rule in `brand/system/mascot-role.md`). These blocks
    should look calm, factual and serious.

---

## 2. Evidence table

| # | Finding | Source | Strength |
|---|---|---|---|
| E1 | Business customers name pricing as "the top most needed piece of information online"; users go to competitors when prices are missing; "People view companies that hide costs as being evasive and untrustworthy." | Loranger, NN/g, 2013, [State the Price](https://www.nngroup.com/articles/show-price/) | Strong (repeated usability studies, NN/g) |
| E2 | If exact prices are hard, show "representative cases and their prices". A simple table of common shipments beat a ZIP-code calculator. Configurators are used only by highly engaged buyers. | Nielsen, NN/g, 2006, [Show Prices for Common Scenarios](https://www.nngroup.com/articles/show-prices-for-common-scenarios/); Loranger 2013 | Strong |
| E3 | "The first site to show a price can anchor users' expectations." If prices vary, show a starting price or range; explain the pricing model; say up front what can be customised; address switching costs on pricing or FAQ pages; B2B budgets are set once a year so buyers fear "unforeseen expenses". Buyers fear reps will be "pushy" or "upsell". | Fessenden, NN/g, 2019, [B2B trust from B2C](https://www.nngroup.com/articles/b2b-trust-from-b2c/) | Strong |
| E4 | Plain writing builds trust: "Clear copy builds trust because it tends to be perceived as honest and transparent." Do not gate "what if" answers behind a login. | Same as E3 | Strong |
| E5 | FAQs help pre-purchase: prospects use them to judge credibility, honesty and responsiveness. "People don't search for your solution, they search for their problem." Use real questions in users' words; answers must be frank and admit known limits; chunk by topic; link the FAQ from the footer; keep it current. | Farrell, NN/g, 2014, [FAQs Still Deliver Great Value](https://www.nngroup.com/articles/faqs-deliver-value/) (summary of a 94-guideline report on 23 organisations) | Strong |
| E6 | Good FAQ format: questions in bold or as headings, jump links or accordions, navigation back up on long pages, casual factual tone "conveys credibility". | Farrell, NN/g, 2015, [An FAQ's UX Deconstructed](https://www.nngroup.com/articles/faq-ux-deconstructed/) | Moderate (one case) |
| E7 | Accordions fit FAQs (independent sections, rarely compared). Rules: headings that describe the content, a caret or plus icon, whole header clickable, several open at once, never hide crucial information inside. Cons: hidden text is missed, extra clicks, accessibility work, poor printing. | Wang, NN/g, 2023, [Accordions on Desktop](https://www.nngroup.com/articles/accordions-on-desktop/) | Strong |
| E8 | Comparison tables: options as columns, attributes as rows, 5 options or fewer, only attributes users care about, short cells, sticky column headers, about 2 columns on mobile, let users hide identical rows. "The biggest problem with most comparison tables isn't design, it's content." Incomplete data makes a table useless. | Moran and Dykes, NN/g, 2024, [Comparison Tables](https://www.nngroup.com/articles/comparison-tables/) | Strong |
| E9 | Refutational two-sided messages (raise the objection, then answer it) are more credible and persuasive than one-sided ones on non-advertising topics; two-sided messages that do not refute are no better, or worse. In consumer advertising the gain was not significant (few studies). | O'Keefe 1999, *Communication Yearbook* 22: 209 to 249; Allen 1991 (both via abstracts and secondary summaries, e.g. [Frontiers review](https://www.frontiersin.org/articles/10.3389/fpsyg.2021.664160/pdf)) | Strong (meta-analyses), but read via abstracts only |
| E10 | Two-sided ads are more credible; the amount of negative information has a curvilinear effect (a little helps, a lot hurts); voluntary disclosure is more credible than forced. | Eisend 2006, *Int. J. Research in Marketing* 23(2) (via abstract fragments, [record](https://data.zhenzhi.com/details/1/862192765)) | Strong (meta-analysis), read via abstract |
| E11 | "Blemishing effect": a small negative detail placed **after** strong positives makes people like the product more, when they read quickly. | Ein-Gar, Shiv, Tormala 2012, *J. Consumer Research* 38(5), [RePEc](https://econpapers.repec.org/RePEc:oup:jconrs:doi:10.1086/660807) | Moderate (4 studies, lab and field) |
| E12 | Voluntarily disclosing costs raised sales (working paper: +44% daily unit sales in a field test); only when voluntary; weaker when high margins are made salient. | Mohan, Buell, John 2020, *Marketing Science* 39(6), [Harvard DASH](https://dash.harvard.edu/bitstream/handle/1/13360007/15-017.pdf?sequence=4), [INFORMS release](https://www.informs.org/News-Room/INFORMS-Releases/News-Releases/New-Research-Finds-Cost-Transparency-Can-Increase-Sales-20) | Moderate (one paper, retail goods; transfer to B2B SaaS is an inference) |
| E13 | Transparent pricing has been B2B tech buyers' number one wish-list item for vendors four years running. Demos and free trials are among the most influential resources. 83% shortlisted 3 or fewer products. Survey: 1,862 buyers, 444 vendors, Jan 2026. | TrustRadius 2026 Buying Disconnect, via [HG Insights release](https://hginsights.com/news/trustradius-2026-b2b-buying-disconnect-report-reveals-ai-has-changed-how-buyers-research-but-not-what-they-trust/) | Moderate (vendor survey, US-weighted tech buyers) |
| E14 | 67% of B2B buyers prefer a rep-free experience (646 buyers, Aug to Sep 2025). Buyers spend about 17% of buying time with suppliers (2018). | Gartner press releases ([2026](https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience), [2018](https://www.gartner.com/en/newsroom/press-releases/2018-08-08-gartner-says-b2b-buyers-want-more-simplicity-in-accessing-the-right-information-with-or-without-a-sales-rep)); also in C1 and C4 | Moderate |
| E15 | AI buying agents "frequently struggle to retrieve pricing and packaging information"; about 30% of agent runs hit a retrieval error (Siteline benchmark); agents "are not going to submit a form"; if AI cannot read your pricing "someone else may end up defining it for you". Advice: no login, no JavaScript-only tables, explicit units and limits. | Singer and Caplow, Forrester blog, 5 Aug 2026, [link](https://www.forrester.com/blogs/ai-agents-cant-read-your-pricing-thats-becoming-a-revenue-problem/) | Moderate (analyst opinion citing a third-party benchmark) |
| E16 | Google retired FAQ rich results for all sites: limited to government and health sites in Aug 2023, then "no longer shown in Google Search" from 7 May 2026; the documentation was removed 15 Jun 2026. | Google, [Aug 2023 post](https://developers.google.com/search/blog/2023/08/howto-faq-changes); Google [FAQPage doc page](https://developers.google.com/search/docs/appearance/structured-data/faqpage) (deprecation notes); coverage: [SE Roundtable](https://www.seroundtable.com/google-drops-faq-rich-results-41298.html) | Strong (primary) |
| E17 | No special markup or AI files are needed for Google's AI features; llms.txt is ignored; offer a unique point of view; keep facts accurate and current; clear headings; page must be indexable with a snippet. | Google Search Central, [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) | Strong (primary) |
| E18 | In generative engine tests, adding quotations (+41%), statistics (+33%) and cited sources (+28%) raised a source's visibility in answers; keyword stuffing lowered it. | Aggarwal et al., GEO, KDD 2024, [arXiv 2311.09735](https://arxiv.org/html/2311.09735) | Moderate (benchmark study, fast-moving systems) |
| E19 | People disproportionately stick with the status quo, in lab choices and in real health and pension plan choices. | Samuelson and Zeckhauser 1988, *J. Risk and Uncertainty* 1(1), [PDF](https://scholar.harvard.edu/files/rzeckhauser/files/status_quo_bias_in_decision_making.pdf); 2020 replication supported 3 of 4 scenarios ([Meta-Psychology](https://doi.org/10.15626/mp.2020.2470)) | Strong |
| E20 | B2B deals stall from buyer indecision; fear of making a mistake drives it more than fear of missing out; arguing the status quo again backfires. Based on 2.5 million sales conversations. | Dixon and McKenna 2022, *The JOLT Effect* ([publisher](https://www.penguinrandomhouse.com/books/697165/the-jolt-effect-by-matthew-dixon-and-ted-mckenna/9780593538111/)) | Weak to moderate (book, proprietary data, not peer reviewed; read via summaries) |
| E21 | Money-back guarantees raise purchase intention and willingness to pay, partly through a positive emotional response; for experience goods the terms should be stricter. | Suwelack, Hogreve, Hoyer 2011, *J. Retailing* 87(4), [RePEc](https://ideas.repec.org/a/eee/jouret/v87y2011i4p462-478.html) | Moderate (two experiments) |
| E22 | A guarantee's effect is small and depends on other quality cues; "A retailer with high credibility can influence regular customers less by guarantees." A double guarantee did no better than a simple one. | Desmet 2014, *J. Business Research* 67(9), [RePEc](https://ideas.repec.org/a/eee/jbrese/v67y2014i9p1971-1978.html) | Moderate |
| E23 | Guarantees signal quality because a weak product would be returned and cost the seller. | Moorthy and Srinivasan 1995, *Marketing Science* 14(4), [RePEc](https://ideas.repec.org/a/inm/ormksc/v14y1995i4p442-466.html) | Strong (theory, widely cited) |
| E24 | A meta-analysis of 22 papers on return policies: lenient policies help purchase, but too lenient can backfire (more returns, lower perceived quality). | Janakiraman, Syrdal, Freling 2016, *J. Retailing* (read via search abstract; publisher page blocked) | Moderate, unverified detail |
| E25 | Address fears, uncertainties and doubts on the pricing page: list objections from surveys of leads; guarantee, proof and FAQ right below the plans. Three plans beat four for RingCentral (+37%); say what happens next. | Laja, CXL, 2019 (upd. 2022), [10 Principles of Effective Pricing Pages](https://cxl.com/10-principles-of-effective-pricing-pages/) | Weak to moderate (expert guidance, single cases) |
| E26 | Baymard (US shoppers): 40% abandoned for extra costs, 12% because they could not see total cost up front, 13% for returns policy, 19% did not trust the site with card details. | Baymard, [Cart abandonment](https://baymard.com/lists/cart-abandonment-rate) | Strong for e-commerce; for B2B demos it is an analogy only |

**What I could not get.** Baymard's B2B and product-page FAQ findings are
behind Baymard Premium. NN/g's 94-guideline FAQ report is paid. Full texts of
the O'Keefe, Allen, Eisend and Janakiraman papers were not open to me; I used
abstracts. The web search budget for this run ran out before I could check
construction-specific adoption surveys and the Langer "because" study (cited
by NN/g in E3). Those gaps are noted where they matter.

---

## 3. What a FAQ is for on this page

A FAQ on a landing page has four jobs. Only the first is the classic one.

1. **Answer the doubts that stop a booking.** Price, risk, effort, who uses
   it, data. (E1, E3, E5.)
2. **Show character.** Frank answers say "these people will be straight with
   me". That is part of trust for a new company with no proof. (E5, E9 to
   E11, C3.)
3. **Be readable by machines.** Question-and-answer text in plain HTML is
   the easiest thing for a search engine or an AI assistant to quote. (E15,
   E17, E18.)
4. **Collect the next questions.** Every question Mohammed hears that the
   page does not answer goes into the FAQ or into the story. NN/g calls this
   the feedback loop. (E5, E6.)

What a FAQ is **not** for any more: a Google rich snippet. FAQ rich results
are gone for everyone since May 2026 (E16). Do not write questions to fish
for keywords. Keyword stuffing lowered visibility in AI answers in the GEO
study (E18).

### 3.1 Objection-first, not FAQ-last

The research on two-sided messages (E9, E10) says the gain comes from
refutation: say the doubt, then answer it, close to the claim it attacks. A
FAQ at the bottom does this too late for a visitor who leaves at the second
screen. So the plan is two layers:

- **Inline answers in the story.** Each big section carries one short line
  that answers the doubt it raises, in small type under the main claim.
  Example under the phone section: "Takes about N minutes. Works on any
  Android phone." (N to be measured, never guessed.)
- **The FAQ near the end** holds the rest, and repeats the big ones in full,
  for people who scroll straight down to it (many buyers do this on pricing
  and FAQ blocks).

### 3.2 Format rules for the FAQ block

From E5 to E7 and the brand system:

- 6 to 8 questions on the home page. Ten is the ceiling. Longer topics get
  their own page later and the FAQ links to it.
- Questions as real headings inside `<summary>` (an `h3` inside, or styled
  text with the right role), in bold Plex Sans. The question is in the
  buyer's words: "How much does it cost?", not "Pricing information".
- Answers: 1 to 3 short sentences. First sentence answers the question
  directly ("Yes." / "No." / "Per site, per month."). Then one fact. Then a
  link if there is more.
- Native `<details>`, no script (the current component already does this,
  `apps/website/src/components/home/faq.tsx`). Several can be open at once.
  The whole row is clickable. The plus turns to a cross (already done).
- Consider leaving the **first one or two open by default** (price and how
  it starts). NN/g warns that hidden content is missed and crucial facts
  should not hide in accordions (E7). Price is crucial.
- All answer text is in the HTML at first load. `<details>` content is in the
  DOM even when closed, so crawlers and AI agents can read it (E15, E17).
- Each question gets an `id` so it can be linked from the story, from emails
  and from Mohammed's WhatsApp ("klarable.com/#price").
- No crew in this block. It is the "serious" part of the page (mascot-role
  rule; C3 section on what reads as unserious).
- Next to the FAQ: the contact path, with a reason. NN/g notes people comply
  more when a request has a reason (E3, citing Langer and Chanowitz 1978,
  which I could not open myself). Example: "Not answered here? Email
  contact@klarable.com. Mohammed replies within one working day." (Reply
  time: **FOUNDERS DECIDE**, and only if it is kept.)

### 3.3 Structured data

Optional. Google says it still reads FAQPage markup to understand a page but
will not show it (coverage of the May 2026 notice; E16). It costs little.
If added, the markup must match the visible text word for word. More useful:
the Organization and Product facts C3 and C4 already list.

---

## 4. The objection map for Klarable Field

These are the doubts each person in the buying group is likely to have. They
come from `brand/discovery/insights.md` (desk hypotheses, not yet tested in
interviews), C4's buying-group table and the general research. Each must be
checked in Mohammed's first calls. **Answers are drafts. Any fact in
[brackets] is unknown and must not ship until a founder confirms it.**

### 4.1 Owner or general manager (the buyer)

| Doubt (in his words) | Why he has it | Where to answer | Draft answer |
|---|---|---|---|
| "How much?" | Budget is set once a year; fears surprise costs (E3) | Inline near CTA, FAQ first item, "How pricing works" block | "Priced per [active site] per month. Every person on the site is included. No setup fee. You get the price in writing [within one working day] after the demo." |
| "We already use WhatsApp. Why change?" | Status quo is free and familiar (E19, E20) | Story section "Today vs with Klarable" | "Keep WhatsApp for talking. Klarable is for the record: one report a day per site, the same shape every day, as a PDF in your inbox at [time]." |
| "My engineers won't use it." | Past tools died on site | Phone section, inline line | "One report a day, on the phone he already has. [Measured: about N minutes.] He sees it was received." |
| "You're new. Will you be here next year?" | No customers, no history (C3) | About / founders block, FAQ | "Yes, we're new. We started with a small number of companies and the founders set up each one. If we ever stop, you keep every report as PDF." (Second sentence only if true.) |
| "What does it cost me to try?" | Fear of a bad decision (E20) | "How it starts" block, next to the CTA | "One site first, for [N weeks]. If it doesn't help, stop. No contract for the trial." **FOUNDERS DECIDE** |
| "Is this Procore? That's for big companies." | Big software reads as "not for us" (insights #7) | Hero subline or the "built for" line | "Built for contractors with a few to a few dozen sites in Egypt, not for megaprojects." (Size band: **FOUNDERS DECIDE**) |
| "Can my client or consultant get the report?" | The report is evidence for disputes (insights #3) | FAQ | "Yes. You choose who gets each project's PDF every evening." (Already on the site.) |

### 4.2 Project manager

| Doubt | Draft answer |
|---|---|
| "Will it take me more time?" | "No new form to fill. You read one PDF per site each evening, and see all sites on one page." |
| "Can it match our report format?" | "[Yes, your logo and fields.] / [Today it follows one standard layout.]" Pick the true one. A frank "not yet" is better than a vague yes (E5, E11). |
| "Can I find an old report fast when there's a claim?" | "Every report is saved by date and site. Search by date or by word." (Only if search exists.) |

### 4.3 Site engineer (the user, sometimes asked by the owner)

| Doubt | Draft answer |
|---|---|
| "Is this to watch me?" | The brand stance (insights #4, #5): "Your day's work, sent and seen." Avoid "track", "monitor", "see everything". If the app records location, say exactly when and why. **FOUNDERS DECIDE** |
| "What if there's no signal on site?" | "[Fill it offline; it sends when you have signal.]" Only if true. If not built, say "needs a connection to send" in the FAQ. |
| "Do I have to type in English?" | Current answer: "Your engineers fill in the report in Arabic." Keep it if true. Note: the website is English only; the product language is a separate fact. |

### 4.4 Finance and IT (sometimes)

| Doubt | Draft answer |
|---|---|
| "Monthly or yearly? Which currency? Invoice?" | "[Monthly, in EGP, with a tax invoice.]" **FOUNDERS DECIDE** |
| "Where is our data? Who owns it?" | "You own your reports. Stored on [provider, region]. Export everything as PDF [and CSV] any time." Links to a short data page (C3). |
| "Can we cancel?" | "Yes, [any month / with 30 days' notice]. Your reports stay yours." |

### 4.5 Turning the map into a page

- The five biggest objections (price, why not WhatsApp, will engineers use
  it, you're new, what does trying cost) each get an **inline answer in the
  story** and a **FAQ entry**.
- The rest live only in the FAQ or on later pages.
- Order inside the FAQ follows the buyer's order of worry: cost, how it
  starts, who uses it, data, being new, format, language.
- The admission "we're new" goes after strong points, never first. That is
  where the blemishing effect works (E11) and where Eisend's "a little"
  negative information helps (E10).

### 4.6 Proposed home page FAQ (drafts, eight questions)

1. **How much does it cost?** Per [unit] per month, all users included, no
   setup fee. Written price [within one working day] after the demo. Link:
   "How pricing works".
2. **How do we start?** A 30-minute demo, then one site for [N weeks]. The
   founders set it up with your team on site. Stop any time.
3. **Who fills in the report?** The site engineer, once a day, on his own
   Android or iPhone. [About N minutes, measured.]
4. **Who gets it?** You choose: owner, PM, client, consultant. A PDF arrives
   every evening at [time], and the dashboard shows all sites.
5. **Can we keep using WhatsApp?** Yes. Klarable is the daily record, not a
   chat app.
6. **Where is our data, and is it ours?** Yours. Stored on [provider,
   region]. Export any time. Short page: "Your data".
7. **Klarable is new. Why trust it?** Honest answer about being new, the two
   founders by name, where the product came from (only what the code
   transfer allows; see the root CLAUDE.md), and what happens to your data if
   you leave.
8. **Does it work without signal?** True answer, whatever it is.

Remove "Is it in Arabic?" from the top eight only if the demo calls show it
is rarely asked; otherwise keep it as a ninth.

---

## 5. Pricing transparency without a price

### 5.1 Why it matters more for Klarable than for most

- Pricing is the most wanted information on B2B sites (E1, E13; C4 cites
  NN/g ranking it highest "by far").
- The visitor is an owner of a small or mid-size contractor. Insight #7: big
  software "reads as expensive". Silence about price confirms that fear: "If
  I have to ask, I can't afford it" (E1).
- AI assistants and agents cannot fill a form (E15). If Klarable says
  nothing, an assistant will guess, or say "pricing not public", which reads
  like Procore.
- A voluntary, clear disclosure is itself a trust signal (E12, E10).

### 5.2 Three levels of disclosure (FOUNDERS DECIDE which)

| Level | What the page says | Pros | Cons |
|---|---|---|---|
| **A. Public price** | "EGP X per site per month. All users included." | Strongest trust and anchor (E3). Fully readable by AI (E15). Filters out bad fits before the call. | Hard to change early. Gulf pricing later needs a second currency. |
| **B. Range or typical scenarios** | "Most companies pay between X and Y per month. Example: 3 sites, about 40 people: Z." | NN/g's recommended middle path (E2, E3). Still anchors. Room to learn. | Needs real numbers. A range that is too wide reads as evasive. |
| **C. How pricing works, no number** | The unit, what's included, what's never charged, the commitment, and a promise of a written price by a set time. | Honest now, with no number to defend. | Still a wall for the buyer who wants a number. Weaker anchor. |

**Recommendation:** ship **C now**, move to **B as soon as the first three
founding companies have signed**, and consider **A** once the price has held
for a quarter. Never leave the price question unanswered, and never write
"Contact sales for pricing" alone.

### 5.3 The "How pricing works" block (level C)

A small, calm block near the CTA, or the first FAQ answer, open by default.
Plain text, server-rendered, no crew, no illustration. Draft:

> **How pricing works**
> - One monthly price per [active site]. [A site is active in a month if at
>   least one report was sent.]
> - Everyone on the site is included: engineers, PMs, owner, client.
> - No setup fee. The founders set it up with you.
> - [Monthly. Cancel any month.] / [Yearly, paid monthly.]
> - Prices in [EGP], with a tax invoice.
> - You get the price in writing [within one working day] after the demo.

Every bracket is a decision. Some of these points help a lot if they are
true, because they answer the fears NN/g lists (E3):

- **"All users included"** answers the per-seat fear. Procore makes the same
  promise ("never charge you for adding more users"). Raken charges per
  user ($23 and $59, 3-user minimum) and Fieldwire per user ($0 to $89). A
  per-site unit is easier for a contractor to budget than per seat, and it
  does not punish adding the foreman.
- **"No setup fee"** answers the hidden-cost fear (E26 is the e-commerce
  version: 40% leave over extra costs, 12% because they cannot see the total).
- **"Cancel any month"** answers the switching-cost and lock-in fear (E3).

If an "active site" rule is used, it must be simple. CXL's first principle
is that buyers skim and prefer pricing they understand at once (E25).

### 5.4 Typical scenarios (level B, later)

When numbers exist, show two or three cases as a small table, not a slider.
NN/g found configurators slow and error-prone, used only by very engaged
buyers (E2). Example frame (numbers left blank on purpose):

| Company | Sites | People on site | Per month |
|---|---|---|---|
| Small contractor | 1 | about 15 | [ ] |
| Growing MEP firm | 3 | about 60 | [ ] |
| Several active projects | 8 | about 150 | [ ] |

Invented scenario labels are fine (they describe sizes, not customers). The
numbers must be real prices. No "most popular" badge until it is true.

### 5.5 Founding price

C3 recommends founding companies with a founding price. If adopted, say it
plainly next to "How pricing works": "Founding companies pay [X] for [N
months], then the normal price. We take [N] founding companies in 2027." A
real cap stated once is fine. Countdown timers and "2 spots left" are not
(C3 anti-patterns).

### 5.6 Machine readability

From E15 and E17:

- The pricing facts are plain HTML text on the home page and later on
  `/pricing`. Not in an image, canvas, Lottie or JS-rendered table.
- No login and no form in front of them.
- Use explicit units ("per site per month", "EGP"), not "starting at" with
  no unit.
- Keep the wording identical across the page, the FAQ, the sales PDF and any
  directory listing, so assistants see one consistent fact.
- If structured data is added later, use `Offer` with `priceSpecification`
  only once a real price is public. Never mark up a price that is not shown.

---

## 6. Comparison tables: when and how

### 6.1 Compare against today, not against brands

The status quo wins most decisions by default (E19), and buyers stall from
fear of a mistake (E20). For Klarable the real alternative is "WhatsApp
groups, voice notes, Excel and a report written at night from memory"
(insights #1, #3). A comparison of **today vs with Klarable** speaks to that
directly, needs no claims about competitors, and cannot go out of date when
Procore changes a plan.

Suggested frame, two columns, five rows, short cells (E8):

| | Today | With Klarable Field |
|---|---|---|
| Where the day's report lives | WhatsApp, photos, Excel | One report per site per day |
| When the owner sees it | When he asks | Every evening, as a PDF |
| Same format every day | Depends on who writes it | Yes |
| Finding a report from March | Scroll the group | By date and site |
| Proof in a dispute | Hard to collect | Dated, signed, with photos |

Rules: every cell filled; no checkmark-only cells; nothing claimed that the
product does not do today. Draw it as an illustrated split (left: a messy
phone screen of a chat, right: the clean PDF) only if the text above stays
as real, readable HTML. This is a good place for the brand's craft: the
Granola-style art can carry the "before" mood, while the facts stay text.

On a phone, NN/g says about two columns fit (E8). Two columns is exactly
this layout, so it can stay a table on mobile with a sticky header row.

### 6.2 Named competitor tables: not now

Reasons to wait:

- No public evidence yet to back claims, and C3's rule is to never invent.
- A table where Klarable wins every row reads as advertising. Honest tables
  need some rows Klarable loses (Procore does far more; Fieldwire has a free
  tier). E9 says the gain comes from refuting, but E10 says too much
  negative content hurts. That is a hard balance on a home page.
- Competitor facts change. NN/g's main failure mode is incomplete or stale
  content (E8).
- Comparative claims carry legal risk in some markets (Egypt's consumer
  protection law and Gulf rules). Check with a lawyer before naming anyone.

If one is wanted later, make it a separate page ("Klarable Field vs Procore
for mid-size contractors"), dated, with sources for every competitor fact,
and with the rows where the other product is better. That page also serves
search and AI queries of the "X vs Y" kind, which is where it earns its
keep.

### 6.3 Plan tables

Only if there are plans. If there is one product at one price per site, do
not invent tiers to fill a table. CXL's data point (three plans beat four
at RingCentral) is about choosing among plans, not about creating them
(E25).

---

## 7. Risk reversal

### 7.1 What the research supports

- Guarantees signal quality because a bad product would get returned and
  cost the seller (E23).
- They raise purchase intention and willingness to pay, partly by making
  people feel good about the offer (E21).
- The effect is **small**, and it matters most when other trust cues are
  weak (E22). Klarable has weak cues today (no customers), so a guarantee is
  worth more for Klarable now than it will be later.
- A bigger guarantee did not beat a simple one (E22). Too lenient terms can
  backfire (E24). So keep it simple and believable, not dramatic.
- For experience goods (software you only know by using it), terms can be
  stricter than for search goods (E21). A trial with a clear end date fits.
- C3 adds Hart's rules: unconditional, easy to understand, meaningful,
  painless to invoke, quick to pay out.

### 7.2 Offer ladder for Klarable (FOUNDERS DECIDE)

From smallest to biggest commitment by Klarable:

1. **Start small.** One site first. Costs almost nothing to promise.
2. **Fixed trial on real work.** "[N] weeks on one site. If your team isn't
   sending reports every day by the end, you don't pay." Ties the trial to
   the real outcome (daily reports sent), not to "satisfaction".
3. **Leave any time, keep your records.** Monthly, no lock-in, export
   everything as PDF. This answers the data-hostage fear, which matters
   because the reports are dispute evidence.
4. **First month back.** "If the first paid month doesn't help, tell us and
   we refund it." Strongest, and only if founders mean it.

Pick at most two and say them the same way everywhere: next to the CTA, in
"How it starts", in the FAQ. No asterisks or fine print. A condition hidden
under a guarantee cancels the signal (C3).

### 7.3 Copy drafts

- Under the CTA: "One site first. Stop any time. Your reports stay yours."
- In "How it starts": "Book a 30-minute demo. We set up one site with your
  team. Use it for [N] weeks. Then decide."
- Avoid "risk-free" (vague and hype-like; NN/g's hype test, E5) and "100%
  satisfaction guaranteed" (unbelievable from a new company; E22).

---

## 8. Where it all sits on the scroll page

A layout plan that fits the Granola-style long page in C1 to C4. Section
names are working names.

1. **Hero.** Main claim, CTA, and one risk line under the button ("One site
   first. Stop any time."). (C1, C2.)
2. **The day (story).** Site engineer's phone, then the owner's evening PDF.
   Inline answers: time to fill [measured], works on his phone, who receives
   it.
3. **Today vs with Klarable.** The two-column comparison (section 6.1).
   Illustrated mood, facts as text.
4. **What the owner gets.** Dashboard and sample PDF. Inline answer: "Your
   client or consultant can get it too."
5. **How it starts + How pricing works.** Side by side on desktop, stacked
   on mobile. Three steps with durations on the left; pricing facts on the
   right. Founding-company offer, if adopted, under both. No crew, plain
   cards on cream, ink text, deep-blue links.
6. **Founders and the frank admission.** "We're new" after the strong parts
   (E11). (C3.)
7. **FAQ.** Eight questions, first one or two open. Contact line with a
   reason and a reply time.
8. **Closing CTA.** Repeat the demo button and the risk line.

The nav keeps "Questions" (current site) and adds "Pricing" pointing at
block 5. NN/g found users shortlist the first sites that show prices (E1,
E3), and a nav item called "Pricing" tells them early that the answer is on
the page.

Mobile: the FAQ answers and pricing block must be fully readable at 360 px
with 16 px side gutters; no horizontal scroll on the comparison table.

Accessibility: `<details>` and `<summary>` are keyboard and screen-reader
friendly by default. Keep the visible focus ring (deep blue per FINAL.md).
Do not add `aria-expanded` by hand to native details.

---

## 9. Anti-patterns to avoid

| Do not | Why |
|---|---|
| "Contact sales for pricing" with nothing else | Reads evasive (E1); AI agents cannot get past it (E15) |
| A pricing slider or calculator | Slow, error-prone, used only by very engaged buyers (E2) |
| Invented FAQ questions ("Why is Klarable the best?") | Nielsen's top-ten mistake; buyers see through it (E5) |
| Marketing-speak answers ("seamless", "robust") | Fails NN/g's frank-vs-hype test (E5); banned words in insights.md |
| Hiding the price answer in a closed accordion only | Crucial content should not hide (E7) |
| Answers in images, canvas or JS-only components | Not readable by crawlers or AI (E15, E17) |
| Raising an objection without answering it | Non-refutational two-sided messages do no better or worse (E9) |
| Leading with "we're new" | The admission works after the positives (E11) |
| Feature-grid against Procore where Klarable wins every row | Reads as an ad; legal risk; goes stale (6.2) |
| Fake tiers to fill a plan table | No buyer need; adds choice cost (E25) |
| "Risk-free", "100% guaranteed", guarantees with asterisks | Unbelievable or self-cancelling (E22, C3) |
| "Most popular" badge, countdowns, "spots left" | Untrue social proof or fake scarcity (C3; brand rule) |
| The crew next to price, data or the guarantee | Mascot rule; playful in the wrong place reads unserious |
| FAQ JSON-LD that differs from the visible text | Misleading markup; no display benefit since May 2026 (E16) |

---

## 10. FOUNDERS DECIDE

- [ ] Pricing unit: per active site, per company, or per user. (Research leans
      per site with all users included; it is easier to budget and does not
      punish adding the foreman.)
- [ ] Disclosure level now: A, B or C (section 5.2). Recommendation: C now,
      B after three founding companies.
- [ ] Setup fee: none? Training included?
- [ ] Billing: monthly or yearly; currency; tax invoice.
- [ ] Cancellation terms and data export formats.
- [ ] Reply time for the written price, and who sends it.
- [ ] Trial length, and whether payment depends on reports actually being
      sent.
- [ ] Which one or two risk-reversal offers (section 7.2).
- [ ] Founding-company price, cap and length (with C3).
- [ ] Facts the FAQ needs: minutes to fill a report (measure it), offline
      support, PDF arrival time, data host and region, location tracking yes
      or no, custom report format yes or no.
- [ ] Size band for "built for" (how many sites or people).
- [ ] Whether to add a "Pricing" nav item now.

---

## 11. How to learn which answers work

With little traffic, A/B tests will not reach significance for months.
Better signals:

- **Ask on every demo call:** "What almost stopped you from booking?" and
  "What did you look for on the site and not find?" Log the words exactly.
  Rewrite FAQ questions in those words (E5).
- **Track FAQ opens.** A small event on each `<summary>` toggle (privacy
  friendly, no personal data). The most-opened questions move up, and their
  answers move into the story.
- **Track clicks to the pricing block and the "How pricing works" anchor.**
- **Ask assistants.** Monthly, ask ChatGPT, Gemini, Copilot and Perplexity
  "How much does Klarable Field cost?" and "What is Klarable?" and note
  whether the answers match the page. If not, the facts are not clear or not
  crawlable enough (E15, E18).
- **Review every quarter:** remove questions nobody opens; add ones
  Mohammed hears twice.

---

## 12. Gaps and limits of this research

- Most FAQ research is old (NN/g 2014 and 2015) and B2C or government
  focused. The core rules (real questions, frank answers, scannable) have not
  been contradicted, but there is no recent B2B-specific FAQ study I could
  open.
- No study I found measures the effect of a FAQ on B2B demo bookings. The
  Buttondown FAQ-removal test published no result.
- The two-sided message evidence is from persuasion research in general;
  O'Keefe found no significant gain in consumer advertising (few studies).
  A landing page sits between advertising and information, so expect a
  modest effect.
- Guarantee research is mostly consumer retail. Transfer to a B2B monthly
  service is an inference.
- Construction-specific buyer surveys and Egypt or Gulf data were not
  checked in this run because the search budget ran out. C4 covers some of
  this; the discovery interviews must fill the rest.
- Everything in section 4 is a hypothesis until Mohammed's calls confirm the
  objections and the founders confirm the facts.

---

## 13. Sources

NN/g
- Loranger, H. (2013). State the Price to Give B2B Sites a Competitive Advantage. https://www.nngroup.com/articles/show-price/
- Nielsen, J. (2006). Show Prices for Common Scenarios. https://www.nngroup.com/articles/show-prices-for-common-scenarios/
- Fessenden, T. (2019). What B2B Designers Can Learn from B2C About Building Trust. https://www.nngroup.com/articles/b2b-trust-from-b2c/
- Farrell, S. (2014). FAQs Still Deliver Great Value. https://www.nngroup.com/articles/faqs-deliver-value/
- Farrell, S. (2015). An FAQ's User Experience Deconstructed. https://www.nngroup.com/articles/faq-ux-deconstructed/
- NN/g report: Strategic Design for Frequently Asked Questions. https://www.nngroup.com/reports/strategic-design-faqs/
- Wang, H. (2023). Accordions on Desktop: When and How to Use. https://www.nngroup.com/articles/accordions-on-desktop/
- Moran, K., Dykes, T. (2024). Comparison Tables for Products, Services, and Features. https://www.nngroup.com/articles/comparison-tables/

Google and search
- Google Search Central (2023). Changes to HowTo and FAQ rich results. https://developers.google.com/search/blog/2023/08/howto-faq-changes
- Google Search Central. FAQPage structured data (deprecation notes, May and June 2026). https://developers.google.com/search/docs/appearance/structured-data/faqpage
- Search Engine Roundtable (2026). Google Search Drops FAQ Rich Results. https://www.seroundtable.com/google-drops-faq-rich-results-41298.html
- Google Search Central. AI features and your website. https://developers.google.com/search/docs/appearance/ai-features
- Aggarwal, P. et al. (2024). GEO: Generative Engine Optimization. KDD 2024. https://arxiv.org/html/2311.09735

Buyer surveys and analysts
- TrustRadius 2026 B2B Buying Disconnect, via HG Insights. https://hginsights.com/news/trustradius-2026-b2b-buying-disconnect-report-reveals-ai-has-changed-how-buyers-research-but-not-what-they-trust/
- Gartner (2026). 67% of B2B buyers prefer a rep-free experience. https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience
- Gartner (2018). B2B buyers want more simplicity. https://www.gartner.com/en/newsroom/press-releases/2018-08-08-gartner-says-b2b-buyers-want-more-simplicity-in-accessing-the-right-information-with-or-without-a-sales-rep
- Singer, L., Caplow, B. (2026). AI Agents Can't Read Your Pricing. Forrester. https://www.forrester.com/blogs/ai-agents-cant-read-your-pricing-thats-becoming-a-revenue-problem/
- Baymard Institute. Cart abandonment rate statistics. https://baymard.com/lists/cart-abandonment-rate
- Laja, P. (2019, upd. 2022). 10 Principles of Effective Pricing Pages. CXL. https://cxl.com/10-principles-of-effective-pricing-pages/

Persuasion, pricing and guarantee research
- O'Keefe, D. J. (1999). How to handle opposing arguments in persuasive messages. Communication Yearbook 22: 209 to 249. (abstract via secondary sources, e.g. https://www.frontiersin.org/articles/10.3389/fpsyg.2021.664160/pdf)
- Eisend, M. (2006). Two-sided advertising: a meta-analysis. Int. J. Research in Marketing 23(2): 187 to 198. https://data.zhenzhi.com/details/1/862192765
- Ein-Gar, D., Shiv, B., Tormala, Z. (2012). When Blemishing Leads to Blossoming. J. Consumer Research 38(5). https://econpapers.repec.org/RePEc:oup:jconrs:doi:10.1086/660807
- Mohan, B., Buell, R., John, L. (2020). Lifting the Veil: The Benefits of Cost Transparency. Marketing Science 39(6). https://dash.harvard.edu/bitstream/handle/1/13360007/15-017.pdf?sequence=4 ; https://www.informs.org/News-Room/INFORMS-Releases/News-Releases/New-Research-Finds-Cost-Transparency-Can-Increase-Sales-20
- Samuelson, W., Zeckhauser, R. (1988). Status Quo Bias in Decision Making. J. Risk and Uncertainty 1(1). https://scholar.harvard.edu/files/rzeckhauser/files/status_quo_bias_in_decision_making.pdf
- Revisiting status quo bias (2020). Meta-Psychology. https://doi.org/10.15626/mp.2020.2470
- Dixon, M., McKenna, T. (2022). The JOLT Effect. https://www.penguinrandomhouse.com/books/697165/the-jolt-effect-by-matthew-dixon-and-ted-mckenna/9780593538111/
- Suwelack, T., Hogreve, J., Hoyer, W. (2011). Understanding money-back guarantees. J. Retailing 87(4). https://ideas.repec.org/a/eee/jouret/v87y2011i4p462-478.html
- Desmet, P. (2014). How retailer money-back guarantees influence consumer preferences. J. Business Research 67(9). https://ideas.repec.org/a/eee/jbrese/v67y2014i9p1971-1978.html
- Moorthy, S., Srinivasan, K. (1995). Signaling Quality with a Money-Back Guarantee. Marketing Science 14(4). https://ideas.repec.org/a/inm/ormksc/v14y1995i4p442-466.html
- Janakiraman, N., Syrdal, H., Freling, R. (2016). The Effect of Return Policy Leniency on Consumer Purchase and Return Decisions: A Meta-analytic Review. J. Retailing. (publisher page blocked; read via search abstract)

Competitor pages (checked 4 Dec 2026)
- Procore pricing. https://www.procore.com/pricing
- Raken pricing. https://www.rakenapp.com/pricing
- Fieldwire pricing. https://www.fieldwire.com/pricing/
- Granola pricing (structure and FAQ tone reference). https://www.granola.ai/pricing

Repo context
- `brand/FINAL.md`, `brand/discovery/insights.md`, `brand/system/mascot-role.md`
- `apps/website/src/components/home/faq.tsx`, `apps/website/src/lib/copy.ts` (current FAQ)
- `docs/landing/research/conversion/c3-trust-zero-customers.md`, `c4-b2b-buying.md`
