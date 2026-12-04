# C1. Hero and value proposition

Track: what makes a cold visitor understand a product in seconds. 5-second tests, headline specificity, NN/g on scanning and the fold, value proposition and B2B message testing, product shot vs illustration in the hero, and real before/after examples.

Written 4 Dec 2026. Every claim has a source at the end. Evidence strength is rated on each finding:

- **Strong**: peer-reviewed study, or large-sample primary research (NN/g eyetracking, Microsoft Research logs, Google Research).
- **Moderate**: controlled A/B test or structured message test from a named practitioner, with the method published.
- **Weak**: vendor data, a correlation, a single case, or a second-hand report of a test.

---

## 1. The short version

1. **People judge how a page looks in 50 ms. They judge what it does in 5 to 10 seconds.** Looks settle almost at once and rarely change. Purpose takes longer, and gets clearer between 5 and 10 seconds. The hero has to win both. (Strong)
2. **The first 10 seconds decide whether they stay.** Leave risk is highest then, stays high until about 30 seconds, then flattens. A clear value proposition in the first 10 seconds is the way to earn minutes. (Strong)
3. **Above the fold still gets 57% of viewing time, the first two screens 74%.** The 100 px just above the fold get about twice the looks of the 100 px just below. (Strong)
4. **Specific beats clever, every time it has been measured.** NN/g's tagline tests, Wynter's B2B message tests and Unbounce's 2024 data all point the same way: name the thing, name the buyer, use plain words. Pages at a 5th to 7th grade reading level converted 56% better than 8th to 9th grade pages in Unbounce's data. (Strong on principle, Weak on the exact number)
5. **Clarity comes before persuasion.** Buyers who cannot say what you sell never get as far as judging whether it is good. Coined category names ("Pipeline Cloud") and missing categories ("agency or marketplace?") are the most common failures. (Moderate)
6. **Show the product. Users look at pictures that carry information and ignore decoration.** NN/g eyetracking: decorative images are "completely ignored". In A/B tests, swapping a cartoon for a product screenshot nearly doubled trial signups (StatusCake, +96%). Swapping a lifestyle video for a product video raised conversions 26% (Diamondback). (Strong for attention, Moderate for conversion)
7. **Art helps when it frames the product, not when it replaces it.** Granola, the reference Omar named, puts the product mockup at the centre of its hero with decorative art around it. Characters help memory and liking over time (System1, IPA data), not first-read comprehension. (Moderate)
8. **Our current headline already passes the hard tests.** "Every site's daily report, on your phone by evening." is concrete, beats Procore, Raken and Fieldwire on NN/g's competitor test, and survives the "opposite" test. The gaps are elsewhere in the hero (section 3).
9. **The biggest gap: the hero has no product in it.** On desktop the crew stands in a scatter of props; on phones the crew sits above the headline. Nothing in the first screen shows a report, a phone or the evening PDF. Several of the props (hard hat, cone, sparkles) are on our own cliché list in `brand/discovery/insights.md`.
10. **Test it, cheaply, before launch.** A 15-person qualitative test reaches most of what there is to find (saturation at 9 to 17 people). Run a 5-second test (with 2, 5 and 10 second variants) on Egyptian contractor owners, through Mohammed Shoukry's network.

---

## 2. The evidence, question by question

### 2.1 How fast does a visitor judge the page?

| Finding | Source | Strength |
| --- | --- | --- |
| Visual appeal is judged in 50 ms, and the 50 ms judgment matches the 500 ms one. Lindgaard et al. ran three studies; a later Google-hosted paper reports r = .97 between the two exposure times (second-hand figure). | Lindgaard et al. 2006, *Behaviour & Information Technology* 25(2) | Strong |
| Judgments form in 17 to 50 ms. Low visual complexity and high prototypicality (looks like what people expect of a website) are rated most beautiful. At 17 ms complexity matters most; by 50 ms familiarity matters as much. "If the design is unfamiliar ... users judge it as uglier, even if it's simple." | Tuch et al. 2012, *IJHCS* 70(11); Google Research blog | Strong |
| "Design look" was the most-mentioned factor when 2,684 people judged site credibility: 46.1% of comments. | Fogg et al., Stanford Web Credibility Project, 2002/2003 | Strong (old, but large) |
| The more prominent an element, the more it shapes the credibility verdict (prominence-interpretation theory). | Fogg 2003, CHI; NN/g summary | Moderate |
| In a peer-reviewed 5-second test study (2, 5, 10 s groups), attitudes were stable even at 2 s, but **identifying the site's purpose improved with time, with a notable jump from 5 to 10 s**. Complex pages needed more time. | UXtweak Research, reported in Smashing Magazine 2023 | Strong |
| Average page visit is under a minute. Leave risk is highest in the first 10 s, stays high to 30 s, then flattens. "To gain several minutes of user attention, you must clearly communicate your value proposition within 10 seconds." Based on 2 billion dwell times (Liu, White and Dumais, SIGIR 2010). | NN/g 2011 | Strong |

**What this means for us.** The 50 ms test is about craft and calm: a simple layout that still looks like a website. The 5 to 10 second test is about words and the product picture. A crowded hero (13 props on the left, 10 on the right, four characters) raises visual complexity, which hurts the 50 ms verdict and slows the purpose read. Our brand ambition and the evidence agree here: fewer, better things.

### 2.2 The fold and scanning

| Finding | Source | Strength |
| --- | --- | --- |
| 57% of viewing time above the fold, 74% in the first two screens, 81% in the first three (120 people, 1920x1080, 2018). Over 65% of above-fold time falls in the top half of the viewport. | NN/g, Scrolling and Attention | Strong |
| The 100 px just above the fold were viewed 102% more than the 100 px just below (57,453 fixations). Average difference above vs below: 84%. "Users scroll when there is reason to." | NN/g, Page Fold Manifesto | Strong |
| The F-pattern happens when there are "no strong cues". Readers scan headings (layer-cake pattern) and skip body text. Start headings with the most informative words. | NN/g, F-shaped pattern | Strong |
| Users see about 2 words (11 characters) of a scanned line. 35% of tested links were meaningless from their first 11 characters. Winners used plain, specific, front-loaded words. | NN/g, First 2 Words | Strong |
| Concise text scored 58% better on usability, scannable 47%, objective (non-promotional) 27%, all three together 124% (51 users, between-subjects). Promotional writing scored lower "on virtually all usability measures". | NN/g, Concise, Scannable, Objective (1997) | Strong (old, but replicated in practice) |
| Users ignore what looks like an ad: ad-like placement, ad-like treatment "such as animation", and things that stand out from their surroundings. | NN/g, Banner Blindness | Strong |

**What this means for us.** The hero's top half carries the most weight: eyebrow, H1, sub, CTA must sit there. Section headings down the page should read as a story on their own, because many visitors will read only those. Animated scatter around a headline risks being read as decoration and skipped, and animated text delays reading.

### 2.3 Headline specificity

**NN/g's two tests for a tagline** (Nielsen, "Tagline Blues"):

1. **Competitor test.** Put your tagline and your three strongest competitors' taglines in a list without names. Can someone tell who does what?
2. **Opposite test.** Write the exact opposite. Would any company say that? If not, the line carries no information. CSG Systems' "robust, integrated, efficient, and cost-effective" fails: "As opposed to what?"

NN/g's homepage guideline #1: "Start the page with a tagline that summarizes what the site or company does, especially if you're new or less than famous." We are new and not famous.

**Running both tests on our category today** (fetched 4 Dec 2026):

| Company | Hero H1 | Sub | Visual |
| --- | --- | --- | --- |
| Procore | "Construction Project Management Software" | "The system of intelligence for the built world" | Logos, no product in the text extract |
| Raken | "Construction Management Software" (H1), shown headline "Field management made easy" | "Get one app that's built for everything the field needs, from daily reports to time, scheduling, safety, RFIs, and more." | No product beside the hero copy |
| Fieldwire | "Jobsite Management For Construction Teams" | "Fieldwire powers over 4,000,000 jobsites worldwide" | App store badges, logos |
| **Klarable (live)** | **"Every site's daily report, on your phone by evening."** | "Your site engineers fill in one report a day on their phones. Each evening you see which sites sent it, how many people worked and what stopped work." | Crew and props, no product |

Procore, Raken and Fieldwire all lead with a category label and lean on scale and logos we do not have. Ours is the only line that names one job, one object, one time and one outcome. Remove the names and a reader can still tell ours apart. Opposite: "Some sites' reports, on paper, whenever." Real companies live like that, so our line carries information. **It passes both tests.**

**Why concrete words work** (beyond conversion data):

- Statements written in concrete words are judged more likely true than the same content in abstract words (Hansen and Wänke 2010, PSPB). A preregistered replication found smaller and less consistent effects (Henderson et al. 2019, *Collabra*). Strength: Moderate, effect probably real but small.
- Customers were more satisfied and bought more when staff used concrete language (Packard and Berger 2021, *Journal of Consumer Research*, five studies, 1,000+ real interactions). Strength: Strong, though the setting is service talk, not web copy.
- Easy-to-read statements are judged true more often (Reber and Schwarz 1999, *Consciousness and Cognition*). Strength: Strong. This is also why high contrast and plain type matter for the H1.
- Unbounce 2024 benchmark: pages at a 5th to 7th grade reading level converted at 11.1%, 56% better than 8th to 9th grade (7.1%) and twice professional-level copy (5.3%). For SaaS: 12.9% vs 2.1%. "Difficult words" had the strongest negative link to conversion (-24.3%). Strength: Weak (correlation across Unbounce customers, not experiments), but it agrees with everything above.

### 2.4 Value proposition and B2B message testing

**CXL's structure** (Peep Laja's framework): a headline with the end benefit, a 2 to 3 sentence sub saying what, for whom and why, about three bullets, and a visual. Tests: can it be read and understood in about five seconds; can a reader explain it to a friend in one sentence; does it say what you sell, the end benefit, the target customer and why you differ? "Always strive for clarity first."

**Wynter's B2B message tests** (real panels of verified buyers, 15 per qualitative test). Five published homepage cases:

| Company | What failed | Scores | Buyer quote | Fix |
| --- | --- | --- | --- | --- |
| Qualified | Coined category "Welcome to the Pipeline Cloud". Searches for the term turned up almost only Qualified employees. | Clarity 3.9/5, compelling 3.7/5 | "No idea what pipeline cloud meant originally" | Removed the coined term, stated the outcome in plain words |
| Mayple | No market category in the hero | Clarity 3.5, compelling 2.9 | "Am I hiring a consultant, freelancer, or employee? Not sure." | Pre-header naming the category; said who you can hire and how they are vetted |
| Chili Piper | No proof, too much jargon | Clarity 3.5, demo interest 2.5 | "There's no white paper to download or case study to read or price to review." | Led with the benefit, named the audience, stated the job |
| Zingtree | Use case buried below the fold | Clarity 3.9 | "The first page was a little vague" | Move the use case to the top |
| OpsLevel | Developers could not say what it did or how it differed | Qualitative | "How long will it take me to go from zero to a dashboard...?" | Not described |

Laja's recurring position: "clarity trumps persuasion", and in B2B "logic tends to perform better". Strength: Moderate (structured panels, but published by a vendor that sells the method).

**Usability sessions on six AI tool homepages** (Crazy Egg, 33 senior buyers, UserTesting): 97% felt the homepages lacked a clear explanation of how the product worked; 67% wanted in-product examples; 57% did not trust the claims. Strength: Weak to Moderate (small, vendor-run, but the method is stated).

**B2B buyers research alone first.** Buyers spend 17% of their buying time with suppliers (Gartner 2018/2020); 67% prefer a rep-free experience (Gartner, March 2026, 646 buyers). In TrustRadius data, demos and free trials are the most influential resources (73% and 77% in their 2026 figures). NN/g: incomplete product descriptions "were the cause of much skepticism" across 179 B2B sites. Strength: Moderate (surveys).

**What this means for us.** Our hero must do the selling a rep would do, before anyone books a demo. The "See a sample report" button is the right instinct: it is a self-serve demo, the strongest proof we can offer without customers. Our category words must be the buyer's words ("daily site report", "daily report"), never a coined one. "Klarable Field" is a product name, not a category; the hero should not depend on the visitor knowing it.

### 2.5 Product shot, photo or illustration in the hero

| Finding | Source | Strength |
| --- | --- | --- |
| Users attend to images that carry task information and ignore decoration. Big feel-good images are "completely ignored". "Jazzed-up = ignored." Real people who work at the company got more attention than the bios beside them. | NN/g, Photos as Web Content (eyetracking) | Strong |
| Decorative images "take up space and bring little additional value". Information-carrying images (product photos, data) help people decide. Mixed illustration styles "break cohesion". | NN/g, Imagery in Visual Design | Strong |
| **StatusCake**: hand-drawn cartoon of a customer whose site goes down, replaced by a montage of the real UI on laptop, phone and tablet. **Trial signups +96%.** Research found buyers wanted to see the UI and thought the cartoons "ill-suited to an enterprise application". | Conversion Rate Experts win report | Moderate |
| **Diamondback** truck covers: lifestyle adventure video ("Keep your gear secure & dry on whatever wild adventure you dream up") replaced by a product video and "The most secure, storm-proof folding bed cover ever built". **Conversions +26%.** A tester asked: "Is it outdoor adventures or is it truck covers?" | Conversion Rate Experts win report | Moderate |
| **Highrise**: a short page with a big photo of a smiling customer beat a long-form page by 47% on paid signups. Which customer did not matter much. Note: not a product shot vs illustration test, and one photo test also changed the testimonials. | Signal v. Noise (37signals) | Moderate |
| **Granola** (Omar's reference): hero is "The AI notepad for back-to-back meetings" over a mockup of a real note ("Q3 GTM sync", "My notes" and "Enhanced" tabs), with decorative images floating around it. Linear and Attio also put real product views in their heroes. | Fetched 4 Dec 2026 | Pattern, not evidence |
| Faces with averted gaze pull attention to the ad and improve memory for the message; faces looking at the viewer keep attention on the face. | Sajjacholapunt and Ball 2014, *Frontiers in Psychology* (eyetracking) | Strong (banner ads, so transfer with care) |
| Recurring brand characters ("fluent devices") make campaigns 37% more likely to grow market share and 30% more likely to grow profit (IPA DataMINE), and raise spontaneous brand recall up to 25%. | System1 / Orlando Wood | Weak to Moderate (vendor analysis of IPA data; long-run brand effect, not hero comprehension) |

**What this means for us.** The crew is a memory and liking asset. The product is the comprehension asset. In the first screen a construction owner needs to see the thing he would get: a phone with today's report and the evening PDF. The crew can stand on, beside or around that object, and its eyes can look at it (averted gaze toward the product and headline, never at the visitor). That also fits canon test 8 ("Shown on a phone, a site, a sticker; never only on a white page").

### 2.6 The CTA in the hero

| Finding | Source | Strength |
| --- | --- | --- |
| Two equally prominent CTAs slow the decision and create strain. Asking for too much too early makes a site seem needy. | NN/g, First Impressions | Moderate |
| Removing a prominent header "Get Quote" button raised conversions 39%: it was "a shortcut past the education and confidence they needed". | Conversion Rate Experts | Moderate |
| Putting the signup form back on Basecamp's homepage raised signups 16%. | Signal v. Noise | Moderate |
| Highrise signup page: leading with the low-risk offer ("30-day free trial") beat "Start a Highrise Account" by 30%. | Signal v. Noise | Moderate |
| Earth Class Mail: a benefit headline plus a "here's what you'll get" section that shows life after signup (future pacing) gave 61% more leads. | Conversion Rate Experts | Moderate |

**What this means for us.** Keep one primary CTA ("Book a 30-minute demo", ink button) and one clearly secondary action ("See a sample report", outline). Today the two buttons are close in weight (filled pill vs 2 px outlined pill of the same size); that is acceptable, but do not let them grow equal. Say what happens in the demo in one short line next to it: this lowers the risk, as "30-day free trial" did for Highrise. The sample report is our future pacing: it shows the owner tonight's PDF before he commits.

### 2.7 Search and AI assistants read the hero too

- Google builds title links from the `<title>`, "the main visual title shown on the page", `<h1>` elements and other large text. Multiple equally large headings make the main title unclear. (Google Search Central)
- Google "primarily uses the content on the page" for the snippet and uses the meta description only when it is more accurate. (Google Search Central)
- NN/g: begin the title with the company name, then a brief description.

**What this means for us.** The H1 and the sentence under it are the lines most likely to be quoted by Google and by AI assistants. They should contain, in plain words, what an assistant would need to recommend us: what it is (daily site report app), for whom (construction and contracting companies), where (Egypt, then the Gulf), and the outcome. Today "construction" and "contractors" appear in the `<title>` and description but not in the visible hero text. Adding the category and buyer to a short eyebrow fixes this without touching the H1.

---

## 3. Audit of the live hero against the evidence

Live as of 4 Dec 2026 (`apps/website/src/components/v2/hero.tsx`, copy in `v2/copy.ts`).

| Element | What it is | Verdict |
| --- | --- | --- |
| H1 | "Every site's daily report, on your phone by evening." | **Keep.** Concrete, passes competitor and opposite tests, short, reads at about a 5th grade level. One weakness: the first two words ("Every site's") carry little scent on their own. An eyebrow can carry the front-loaded category. |
| Sub | "Your site engineers fill in one report a day on their phones. Each evening you see which sites sent it, how many people worked and what stopped work." | **Keep, maybe trim.** It names both users and three concrete outputs. It does not mention the PDF, which is the most tangible thing the owner gets. |
| Who it is for / category | Not in visible hero text | **Add.** Wynter's Mayple case: no category means confusion. A one-line eyebrow such as "Klarable Field · Daily site reports for contractors". |
| Visual (desktop) | Crew of four in a scatter of 23 props (sparkles, hard hats, cone, trowel, brick, bolts, dots, paper plane, sun, clipboard, check) | **Change.** No product. High visual complexity. Hard hats, cones and sparkles are on our own cliché list (`brand/discovery/insights.md`). |
| Visual (phone) | Crew above the H1 | **Change.** 64% of web traffic in Egypt is mobile (StatCounter, Nov 2026). The crew pushes the H1 and CTA down, and still no product shows in the first screen. |
| Motion | H1 words rise one by one (60 ms stagger), sub at 600 ms, CTA at 660 ms, line at 720 ms | **Simplify.** Show the text at once and let the art carry the motion. Animated elements read as ad-like (NN/g), and the purpose read starts only when the words are still. |
| CTAs | "Book a 30-minute demo" (ink, filled) + "See a sample report" (outline) | **Keep.** Right pair, right hierarchy. |
| Reassurance line | "We show it to you in 30 minutes, at your office or on a call." (marked CONFIRM) | **Keep if true.** It lowers the demo's perceived cost. Ship only once Omar confirms. |
| Proof | None in the hero | **Add honest proof.** No logos or numbers exist, so do not fake them. Use the origin ("Started inside two contracting companies in Egypt", needs CONFIRM) and the live sample report. |

---

## 4. Before and after gallery

All examples are real and cited. "Lift" is only given where the source reports a measured result.

| # | Company | Before | After | Result | Lesson for us | Strength |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | CSG Systems | "robust, integrated, efficient, and cost-effective" | "customer care and billing solutions" | Not measured; NN/g judged it far clearer | Say what you sell | Weak |
| 2 | AutoTrader.com (good example) | | "Search the largest inventory of cars and trucks on the Internet. More than 1.5 million listings, updated daily." | Not measured | Verb + object + proof | Weak |
| 3 | Cloudflare | "Helping Build a Better Internet" | "Everything we learned from powering 20% of the Internet, yours by default" | Not measured (CXL critique) | Mission lines say nothing | Weak |
| 4 | Qualified | "Welcome to the Pipeline Cloud" | Coined term removed, outcome in plain words | Clarity 3.9/5 before | No coined categories | Moderate |
| 5 | Mayple | No category in hero | Pre-header naming the category, who you hire, how vetted | Clarity 3.5, compelling 2.9 before | Name the category | Moderate |
| 6 | Chili Piper | Jargon, no proof | Benefit first, audience named, job stated | Demo interest 2.5/5 before | Give buyers something to trust | Moderate |
| 7 | StatusCake | Cartoon illustration: "Is your website down?" | Real UI on laptop, phone, tablet | **Trial signups +96%** | Product shot beats cartoon for B2B | Moderate |
| 8 | Diamondback | Lifestyle video, "...whatever wild adventure you dream up" | Product video, "The most secure, storm-proof folding bed cover ever built" | **Conversions +26%** | Lead with what buyers actually buy | Moderate |
| 9 | Moz (SEOmoz) | "Improve your traffic and rankings with an SEOmoz PRO Membership!", one-minute page | Curiosity headline, page 6x longer carrying the CEO's 5-minute pitch, video, FAQ, logos, $1 trial | **Sales +52%** (5,000+ visitors); ~170% over four months | The page must make the founder's full pitch | Moderate |
| 10 | Highrise signup | "Start a Highrise Account" | "30-day free trial" headline, "less than 60 seconds" | **+30%** | Lead with the low-risk next step | Moderate |
| 11 | Highrise homepage | Long-form page | Short page, big photo of a real customer | **Paid signups +47%** vs long form | Real people beat filler | Moderate |
| 12 | Basecamp | Signup form removed in 2014 redesign | Form restored (2015 test) | **Signups +16%** | Test redesigns; don't hide the action | Moderate |
| 13 | Earth Class Mail | Benefits unclear to visitors | Benefit headline, 3-step screenshot, "Here's what you'll get" | **Leads +61%** | Show life after signup | Moderate |
| 14 | Groove | Short, design-led page | Long page in customers' own words from interviews | 2.3% to 4.7% (second-hand report) | Use customers' words | Weak |
| 15 | Rehab centre (Copy Hackers) | "Your addiction ends here." | "If you think you need rehab, you do." (from a customer review) | >400% CTA clicks, >20% form submissions (CXL's summary) | Voice of customer beats polished lines | Weak |
| 16 | Header CTA (CRE client) | Prominent "Get Quote" button above the fold | Removed | **Conversions +39%** | Don't push the ask before the explanation | Moderate |

Cautions. Most A/B wins changed several things at once, and published wins are a biased sample (losses are rarely written up). Use them for direction, not for predicted lifts.

---

## 5. What makes a cold visitor understand instantly

A synthesis of sections 2 and 4. A hero works when a stranger can answer five questions in about 5 seconds, in this order:

1. **What is it?** A category word the buyer already uses ("daily site reports"). Never a coined term. (NN/g guideline 1; Qualified; Mayple)
2. **Who is it for?** The buyer named in his own terms ("contractors", "your site engineers"). (CXL; Chili Piper)
3. **What do I get, concretely?** One object, one time, one outcome ("the report, on your phone, by evening"). (Concreteness research; Diamondback)
4. **Can I see it?** The real product, big enough to read, in the first screen. (NN/g imagery; StatusCake; Granola)
5. **What do I do next, and what does it cost me?** One primary action plus a one-line answer on effort ("30 minutes, at your office or on a call"). (Highrise; NN/g on competing CTAs)

And two conditions under all five:

- **Simple and familiar layout** for the 50 ms verdict (Tuch et al.). Craft shows in restraint, type and finish, not in quantity.
- **Plain words** at about a 6th grade reading level, no promotional adjectives (NN/g 124%; Unbounce).

---

## 6. Recommendations for the Klarable hero

### 6.1 Copy

Keep the H1. Add an eyebrow. Tighten the sub around the owner's evening. Options to test, all English, no invented claims:

**Eyebrow (front-loads the category and buyer):**
- A: "Klarable Field · Daily site reports for contractors"
- B: "Daily site reports for construction and contracting companies"

**H1:**
- Control: "Every site's daily report, on your phone by evening."
- Alt 1 (front-loads the object): "Daily reports from every site, on your phone by evening."
- Alt 2 (owner's pain): "Know what happened on every site today, before anyone calls." (Check against the approved line "Before anyone asks.", which is the owner section's H2; don't use both.)

**Sub (keep under ~30 words, concrete outputs):**
- "Your site engineers fill in one report a day on their phones. By evening you get every site's report as a PDF: who worked, what got done and what stopped work."
  (The PDF clause needs Omar's confirmation that the evening PDF ships at launch; `copy.ts` already describes it.)

**Below the buttons:**
- "We show it to you in 30 minutes, at your office or on a call." (only once confirmed)

**Never in the hero:** "AI-powered", "seamless", "all-in-one", "#1", "trusted by", any number we cannot prove, any logo we do not have.

### 6.2 Visual

- **Make the product the hero object.** One phone showing a real-looking report screen (sample data, invented site), with the evening PDF tucked behind it or arriving on a second phone. Big enough that "People 26", "Delays 1" and a photo read on screen.
- **Put the crew with the product, not around the page.** One or two blocks resting on the phone's edge or on a short running-bond wall the phone stands on. They are lowered into place and settle (brand motion rules). Their eyes look toward the report or the headline, not at the visitor (averted gaze directs attention; canon test 7, "not watching").
- **Cut the prop scatter.** Remove hard hats, cones and sparkles (our own cliché list). If a scene is wanted, use the masonry device: one wall, one Sky block for today. This lowers visual complexity (Tuch et al.) and stays "ours" (canon test 3).
- **Real art, used sensibly.** Use art to stage the product the way Granola does: illustration or real site photography behind and around the phone, never instead of it. The interim Wikimedia site photos (with credits) or the planned Cairo shoot can be a backdrop for the phone.

### 6.3 Layout and mobile

- **Desktop:** text left or centred above, product visual right or below, all inside the first viewport at 1366x768 and 1440x900. Top half of the viewport holds eyebrow, H1, sub, CTAs (NN/g: 65% of above-fold time is in the top half).
- **Phone (most Egyptian traffic):** eyebrow, H1, sub, primary CTA first; then the phone visual with the crew. Keep the visual's top edge peeking into the first screen so it signals "more below" and avoids a false floor.
- **Motion:** render the text static and readable at first paint. Animate only the crew settling and the report arriving. Respect `prefers-reduced-motion`.

### 6.4 Proof without inventing any

- The live **sample report** (already built) is the strongest proof we have: it lets an owner see tonight's PDF now.
- The **origin**: "Started as apps built for two contracting companies in Egypt" (CONFIRM wording with Omar, and keep Alunaut and Argonaut unnamed per CLAUDE.md).
- The **founders** by name and face lower in the page (Highrise and NN/g: real people get looked at).
- Later, when real: one customer quote with name and company, then logos. Not before.

### 6.5 Test plan before and after launch

1. **Competitor and opposite tests** (desk, 30 minutes): done above for the H1; repeat for each new headline variant.
2. **5-second test, owners** (qualitative, 15 people): Egyptian contractor owners and PMs recruited through Mohammed Shoukry. Show the hero on a phone. Three groups if possible: 2 s (attitude: "How professional did it look, 1 to 7?"), 5 s and 10 s (purpose). Questions, in this order: "What does this company sell?", "Who is it for?", "What would you get?", "What would you do next?" Avoid "What would you change?" (Perfetti method, via UXPA). Our own bar, not from research: at least 12 of 15 say "daily site reports" or an equivalent unprompted.
3. **Preference test** (30 to 50 people): control H1 vs the two alternates, scored on clarity and interest (Wynter's method; can be run with their panel or by hand).
4. **Live A/B test**: only once traffic allows about 500 conversions a month (CXL, Wynter). Until then, rely on qualitative tests and watch demo bookings and sample-report opens.

---

## 7. Evidence strength summary

| Claim | Strength | Main sources |
| --- | --- | --- |
| Looks are judged in under 50 ms; simple and familiar wins | Strong | Lindgaard 2006; Tuch 2012 |
| Purpose needs 5 to 10 s; first 10 s decide staying | Strong | UXtweak 5-second study; NN/g / Liu et al. 2010 |
| Above the fold and first two screens get most attention | Strong | NN/g 2018 eyetracking |
| Concise, plain, non-promotional copy is more usable | Strong | NN/g 1997; Reber and Schwarz 1999 |
| Specific, concrete headlines beat vague ones | Strong (principle), Moderate (conversion data) | NN/g taglines; Packard and Berger 2021; Unbounce 2024 |
| Clarity first; coined categories and missing categories confuse B2B buyers | Moderate | Wynter message tests; CXL |
| Users ignore decorative images and study informative ones | Strong | NN/g eyetracking |
| Product shots beat illustrations or lifestyle visuals in B2B heroes | Moderate (two A/B tests, consistent pattern) | StatusCake +96%; Diamondback +26% |
| Brand characters build memory and long-run effect | Weak to Moderate | System1 / IPA |
| B2B buyers self-serve and value demos and trials most | Moderate | Gartner; TrustRadius |

Gaps. No published A/B test isolates "illustrated character beside product" vs "product alone" in a B2B hero. No construction-software hero test was found. Most conversion examples are Western and SaaS; Egyptian and Gulf owners may weigh trust cues (real people, office address, phone or WhatsApp) more heavily. Our own 5-second test is the only way to close these gaps.

---

## Sources

Attention, first impressions, scanning:
- NN/g, Scrolling and Attention (2018): https://www.nngroup.com/articles/scrolling-and-attention/
- NN/g, The Fold Manifesto: https://www.nngroup.com/articles/page-fold-manifesto/
- NN/g, How Long Do Users Stay on Web Pages? (2011): https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/
- NN/g, First Impressions Matter: https://www.nngroup.com/articles/first-impressions-human-automaticity/
- NN/g, F-Shaped Pattern: https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/
- NN/g, First 2 Words: https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/
- NN/g, Concise, Scannable, and Objective: https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/
- NN/g, Banner Blindness Revisited: https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/
- Lindgaard et al. 2006, DOI 10.1080/01449290500330448: https://tandfonline.com/doi/abs/10.1080/01449290500330448
- Tuch et al. 2012, IJHCS (PDF): https://research.google.com/pubs/archive/38315.pdf
- Google Research blog, Users love simple and familiar designs: https://research.google/blog/users-love-simple-and-familiar-designs-why-websites-need-to-make-a-great-first-impression/
- Stanford Web Credibility study (Consumer Reports summary): https://advocacy.consumerreports.org/research/how-do-people-evaluate-a-web-sites-credibility
- Smashing Magazine, Five-Second Testing case study (UXtweak research): https://smashingmagazine.com/2023/12/five-second-testing-case-study
- UXPA 2013, The Five-Second Rules (Doncaster): https://es.slideshare.net/UXPA/the-fivesecond-rules-ensuring-a-healthy-fivesecond-test-25181725

Headlines, copy, value proposition:
- NN/g, Tagline Blues: https://nngroup.com/articles/tagline-blues-whats-the-site-about/
- NN/g, Top 10 Guidelines for Homepage Usability: https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/
- CXL, Value Proposition guide: https://cxl.com/blog/value-proposition-examples-how-to-create/
- Wynter, Copy testing (five B2B homepages): https://wynter.com/post/copy-testing
- Peep Laja, "Clarity trumps persuasion" (LinkedIn): https://www.linkedin.com/posts/peeplaja_clarity-trumps-persuasion-vs-make-people-activity-6763904070886547457-XNdt
- Unbounce 2024 Conversion Benchmark Report: https://unbounce.com/conversion-benchmark-report/
- Hansen and Wänke 2010 (PubMed): https://www.pubmed.gov/20947772/
- Henderson et al. 2019 replication: https://eprints.kingston.ac.uk/43028
- Packard and Berger 2021 (Wharton summary): https://knowledge.wharton.upenn.edu/article/how-language-boosts-customer-satisfaction/
- Reber and Schwarz 1999: https://api.isr.umich.edu/publications/effects-of-perceptual-fluency-on-judgments-of-truth/
- Crazy Egg, AI tool homepages study: https://www.crazyegg.com/blog/ai-tool-homepages/

Images and art:
- NN/g, Photos as Web Content: https://www.nngroup.com/articles/photos-as-web-content/
- NN/g, Imagery in Visual Design: https://www.nngroup.com/articles/imagery-in-visual-design/
- CRE, StatusCake win report: https://conversion-rate-experts.com/statuscake-landing-page-win-report/
- CRE, Diamondback hero video win report: https://conversion-rate-experts.com/diamondback-covers-new-homepage-hero-video-win-report/
- Signal v. Noise, Highrise A/B testing part 3: https://signalvnoise.com/posts/2991-behind-the-scenes-ab-testing-part-3-final
- Sajjacholapunt and Ball 2014, Frontiers in Psychology: https://pmc.ncbi.nlm.nih.gov/articles/PMC3941030
- System1, Seven Habits of Highly Effective Characters: https://system1group.com/blog/the-seven-habits-of-highly-effective-characters
- LBB, System1 characters research: https://lbbonline.com/news/research-by-system1-shows-memorable-characters-in-ads-boost-chances-of-profit-by-30

CTAs and before/after cases:
- Signal v. Noise, Highrise headline tests: https://signalvnoise.com/posts/1525-writing-decisions-headline-tests-on-the-highrise-signup-page
- Signal v. Noise, How we lost (and found) millions by not A/B testing: https://signalvnoise.com/svn3/how-we-lost-and-found-millions-by-not-a-b-testing/
- CRE, Moz case study: https://conversion-rate-experts.com/moz-case-study/
- CRE, Earth Class Mail case study: https://conversion-rate-experts.com/earth-class-mail-case-study/
- CRE, Removing a prominent CTA: https://conversion-rate-experts.com/removing-cta-win-report/
- CRE, Less hero, more party: https://conversion-rate-experts.com/party-hard-travel-hero-redesign-win-report/
- Taplytics on Groove (second-hand): https://taplytics.com/blog/how-groove-used-customer-feedback-to-build-their-landing-page
- CXL, Voice of customer (rehab headline summary): https://cxl.com/voice-of-customer/

B2B buying, search, market:
- Gartner, 67% prefer rep-free (2026): https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience
- Gartner, 80% of B2B sales interactions digital (17% figure): https://gartner.com/en/newsroom/press-releases/2020-09-15-gartner-says-80--of-b2b-sales-interactions-between-su
- TrustRadius 2023 B2B Buying Disconnect: https://www.trustradius.com/vendor-blog/2023-b2b-disconnect
- NN/g, B2B vs B2C: https://www.nngroup.com/articles/b2b-vs-b2c/
- NN/g, B2B Website Usability report: https://www.nngroup.com/reports/b2b-websites-usability/
- Google Search Central, Title links: https://developers.google.com/search/docs/appearance/title-link
- Google Search Central, Snippets: https://developers.google.com/search/docs/appearance/snippet
- StatCounter, Egypt desktop vs mobile (Nov 2026): https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/egypt

Category heroes (fetched 4 Dec 2026): https://www.procore.com/ , https://www.rakenapp.com/ , https://www.fieldwire.com/ , https://www.granola.ai/ , https://linear.app/ , https://attio.com/ , https://klarable.com/
