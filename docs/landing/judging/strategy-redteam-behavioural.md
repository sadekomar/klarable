# Red team: STRATEGY.md, read by a behavioural scientist

Written 4 Dec 2026. Target: `docs/landing/STRATEGY.md`. Method: every behavioural or evidence claim checked against its cited source where the source could be fetched today, plus a read of the internal research it rests on (`research/taste/t4-current-audit.md`, `research/buyers/u3-records-claims.md`, `research/buyers/u5-personas-jtbd.md`, `research/conversion/c6-faq-objections-pricing.md`, `BRIEF.md`).

Limit, said once: the shared web-search budget for this run ran out after my first searches, so I verified by fetching primary URLs directly. Claims I could not re-open are marked "not re-checked". I did not search for new sources to replace weak ones; that is the first follow-up.

Verdict in one line: the plan is careful and honest about what it does not know, but its evidence labels are inflated, three citations are misread or stretched, one "measured" result was never measured, and it leaves the biggest behavioural risks for this buyer (channel, relationship, price shape, the owner's wish to verify) either unaddressed or decided by assertion.

Severity: **P0** wrong or invented, fix before build. **P1** a real gap that will cost bookings or trust. **P2** worth fixing, not blocking.

---

## 1. Claims that are wrong, invented or overstated

### 1.1 P0. The "kids' app" five-second test was never run on a person

STRATEGY section 6.1 evidence: "Live hero failed a five-second read: 'a kids' app, a game, or a design tool' (measured)." Section 4 C7 uses the same line to cut the crew band.

The source, `research/taste/t4-current-audit.md` line 78, is an agent auditing a screenshot: "Five-second read of the desktop fold, as a stranger: I see four cartoon blocks with eyes... First guess: a kids' app, a game, or a design tool." That is one AI reviewer role-playing a stranger. It is not a measurement, has n = 0 humans, and is not from the target buyer.

Fix: relabel as "Hypothesis (one internal audit read)" everywhere it appears (6.1, C7, BRIEF finding 3). The conclusion may still be right; Omar's own "mascot-focused" verdict is real evidence under the **Omar** label. But "measured" must go, and the hero test in 11.2 is the first real measurement.

### 1.2 P0. The blemishing effect (Ein-Gar, Shiv and Tormala 2012) is applied to the one case where it reverses

Used in: section 1 line 12 ("two-sided messages, Strong"), D14 ("'new' as the offer", Ein-Gar et al., Strong).

Stanford GSB's summary of the paper (https://gsb.stanford.edu/insights/positive-effect-negative-information) lists four boundary conditions. The effect holds only when the negative is minor, comes after the positives, is not very strong, and the reader is under "low processing" ("not focused solely on making the choice"). For careful readers it flips: "In situations that encourage careful thinking, presenting exclusively positive information still does seem to be more compelling."

An owner choosing where his company's daily records live is a high-involvement decision. "This company is new and has no customers" is not a minor blemish; it is the core risk. So blemishing predicts the opposite of what the plan says for this reader.

What does support the move: two-sided refutational messages (O'Keefe; Eisend). Those work when the negative is named and then answered. Fix: drop Ein-Gar from D14 and line 12. Keep "new" only where it is immediately refuted by concrete risk removers (founders set up, export any time, price fixed). Rate the founding offer **Hypothesis** for this buyer, not Strong.

### 1.3 P0. "NN/g 124% usability gain" is cited for concise copy; concise alone was 58%, in 1997, on a tourism site

Section 3 tone line: "Strong for concise copy: NN/g 124% usability gain."

NN/g's own write-up (https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/): concise alone 58% better, scannable 47%, objective 27%, all three combined 124%. The study ran in summer 1997 on a fictional seven-page "Travel Nebraska" site with US readers.

Fix: cite "concise, scannable and objective copy together, 124% (NN/g 1997)". Rate Moderate, not Strong: one lab study, 29 years old, native-English readers, no purchase task. The direction (short, plain, literal) is safe; the number is decoration.

### 1.4 P0. Tversky, Morrison and Bétrancourt 2002 is cited for the opposite of its thrust

Section 5.2 rule 5 and section 6.5: "interactivity is the active ingredient (Tversky et al. 2002, Strong)".

The abstract (IJHCS 57, 247 to 262, fetched today): "the research on the efficacy of animated over static graphics is not encouraging. In cases where animated graphics seem superior to static ones, scrutiny reveals lack of equivalence... the animated graphics convey more information or involve interactivity." Then: "Judicious use of interactivity **may** overcome both these disadvantages."

So it is a selective review that (a) mostly argues animation does not beat an equivalent still and (b) raises interactivity as a possible explanation, not a demonstrated ingredient. It is about learning, not persuasion or conversion.

Fix: rate Moderate (review, learning context). Use it for what it shows best, which the plan already obeys: an equivalent still does most of the work, so the still must carry the claim. It does not justify the Try-it widget as a conversion driver. That needs its own test (see 4.3).

### 1.5 P1. Höffler and Leutner (d = 0.40) is used to license the count wall, which is not a representational animation

Section 7 evidence and BRIEF R5: the wall being laid "shows the content", citing d = 0.40 for representational animation.

The meta-analysis is about instructional animations that depict a process the learner must understand (procedural-motor knowledge had the largest effects). Blocks dropping into a wall is a metaphor for "one report per day"; it teaches no procedure. The honest label is "brand motion, Omar's taste", which is a legitimate reason under this plan's own scale. Citing a learning meta-analysis for a decorative metaphor inflates it. Seductive-details research (Rey 2012, already in the BRIEF) is the closer literature and warns the other way.

Also misapplied in C5: rough-to-clean in section 5 is closer to representational (it shows what the product does to text), so that use is fair.

### 1.6 P1. "Look reputable in 50 ms" merges aesthetics with credibility

Section 6.1 job: "Look reputable in 50 ms." NN/g First Impressions (https://www.nngroup.com/articles/first-impressions-human-automaticity/) says "a decision on aesthetics is made as early as 50 milliseconds". It gives no timing for credibility; credibility is tied to Fogg's prominence-interpretation theory, which needs the visitor to notice and interpret elements. Lindgaard et al. 2006 measured visual appeal.

Fix: "Look well made in 50 ms; earn trust in the first screen." This matters because it changes what you test: the 2 s attitude question in 11.2 measures appeal, not trust. Add a trust question at 10 s ("Would you let this company hold your site records? 1 to 7") and do not treat a high appeal score as a trust result.

### 1.7 P1. "AI faces over-trusted, then a scandal" adds a claim the paper does not make

Section 9 evidence (and BRIEF finding 142): "AI faces over-trusted then a scandal (Nightingale and Farid 2022, Strong)."

The PNAS paper (https://pmc.ncbi.nlm.nih.gov/articles/PMC8872790): synthetic faces rated slightly more trustworthy, 4.82 vs 4.48 on a 7-point scale, n = 223 in that experiment. It describes no scandal or discovery effect. The "scandal" half is our inference. Ironically the paper on its own predicts AI faces would raise trust slightly. The real reason to ban them is honesty and the cost if discovered, which is a values rule, not this study.

Fix: cite the paper only for "people cannot tell" (Experiments 1 and 2); state the ban as a values rule (**Omar**/brand), not as Strong evidence.

### 1.8 P1. Méndez and Such (CHI 2026) is about privacy policies and is more pro-scrollytelling than the plan says

Section 6.4: "scrollytelling raises engagement, not comprehension, so every beat is a still with an HTML caption (Strong)."

The paper (https://arxiv.org/html/2603.04367) tested privacy-policy formats on Prolific, n = 454 across ten cells of 41 to 52. Scrollytelling gave higher engagement, lower cognitive load, and matched other formats on comprehension. Trust and perceived transparency changes were "small and statistically inconclusive."

So: one study, a different genre, about 45 per cell. Moderate at best. And it does not argue against scroll beats; it says they cost nothing in comprehension and lower load. The "still with HTML caption" rule is still right, but for crawlability and the 85% who skip interaction, not because of this paper.

### 1.9 P1. StatusCake +96% is a single case with no sample size, rated Moderate

Sections 6.1 and D02. The Conversion Rate Experts page (https://conversion-rate-experts.com/statuscake-landing-page-win-report/) reports no sample size, no significance, and does not confirm the image swap was the only change. Under the plan's own scale ("Weak: single case, vendor blog") this is Weak. The direction is plausible and backed by NN/g on decorative vs informative images; the number should not appear in reasoning as if it predicts a lift.

### 1.10 P1. Evidence-label inflation across the board

The plan's scale says Strong means "peer-reviewed, large primary research, official rule, measured on our site". Items labelled Strong that do not meet that bar:

| Cited as Strong | What it is | Fair label |
| --- | --- | --- |
| NN/g Tagline Blues, State the Price, FAQs, sticky headers, accordions | Expert guidance from qualitative usability studies, some 10 to 25 years old | Moderate |
| Stanford Web Credibility Guidelines | 2002 guidelines from US surveys (Fogg) | Moderate, dated |
| NN/g 28% of words read | Log-data estimate from 2008 ("at most 28%, 20% more likely") | Moderate |
| Tversky et al. 2002 | Selective review, learning | Moderate |
| Méndez and Such 2026 | One study, privacy policies | Moderate |
| Ein-Gar et al. 2012 | Peer-reviewed, but inapplicable (1.2) | Not applicable |
| Nightingale and Farid 2022 | Peer-reviewed, but cited for a claim it does not make | Strong for detection only |
| O'Keefe and Eisend meta-analyses | Peer-reviewed meta-analyses | Strong, correctly |
| Google and Microsoft docs | Official statements of their own systems | Strong for "what Google says", correctly |

Why it matters: inflated labels make reviewers stop arguing. When Omar sees "Strong", he defers. Several of these are where the plan most needs a local test.

### 1.11 P1. Gartner rep-free (67%) is not re-verified and does not describe this buyer

D07 and BRIEF rule 21 rest on "67% prefer rep-free (Gartner, 2025 fieldwork)". The BRIEF says the press release returned 403 and the figure "rests on the conversion cluster's earlier reading". Earlier internal files carry 61%, 67% and 75%. Gartner's panel is 646 buyers at mostly large, Western firms.

The Egyptian owner-run contractor is the opposite profile: small buying group, high-context, relationship-first business culture, where a founder's face and a phone call are often the trust mechanism. The plan correctly makes the demo with a founder the conversion, then uses a rep-free statistic to justify the self-serve Try-it. Those two pull in opposite directions. Fix: label the 67% "not re-checked, Western enterprise sample, direction only" and do not let it rank sections.

### 1.12 P1. Gartner "content for the whole buying group raised consensus 20%" is cited for an owner-run firm

Section 6.4 evidence. The plan's own positioning (2.3) says the buyer is "one owner". In an owner-run firm the decision group is the owner, maybe a partner, with the engineer holding a quiet veto. The Gartner finding concerns multi-stakeholder enterprise buying groups. Not re-checked today. Fix: the right support for section 4 is the plan's own engineer-veto hypothesis (u5 O7) and field-app reviews ("chosen by the boss" kills adoption), not Gartner consensus.

### 1.13 P1. HBR "7x within an hour" is cited, then the plan promises "same working day"

Section 6.11 and 7.4. If the cited evidence is that contact within one hour is about seven times more likely to qualify than contact after an hour (Oldroyd, McElheran and Elkington, HBR 2011, observational audit of US firms; not re-opened today, the page was paywalled), then "same working day" is the slow arm of that study. Either drop the citation or set the internal target at one working hour and keep the public promise conservative. The plan already calls reply time "the number to watch most"; give it the target the evidence implies.

### 1.14 P2. "Dixon and McKenna, JOLT, 40 to 60% no decision" is vendor data

HBR (https://hbr.org/2022/06/stop-losing-sales-to-customer-indecision) confirms 40 to 60% from "more than 2.5 million recorded sales conversations". The data come from the authors' company (Tethr), US sales calls. Moderate is fair. But the plan uses only the headline. The book's actual mechanism is fear of making a mistake (omission bias), and its remedies are: recommend one option, limit exploration, take risk off the table. That is a strong argument against the founding offer's "a say in what we build" (it adds uncertainty) and for a single recommended starting package. See 3.4.

### 1.15 P2. World Bank "90.7% of investment from cash" does not support a "ladder of yeses"

Section 7.3 uses it to justify small steps to a booking. The statistic says Egyptian firms fund investment internally. It says nothing about micro-commitments online. The ladder is a foot-in-the-door idea (Freedman and Fraser 1966). Burger's 1999 meta-analysis found the effect small and conditional. The ladder is fine as a design, but label it Hypothesis and do not hang it on a financing statistic. The cash statistic is better used for pricing: monthly, no upfront commitment, no annual prepay.

### 1.16 P2. Small invented specifics in body copy

- "Today, a site's day lives in five places." "Five" is a number of our props, stated as a fact about the buyer's world. Make it "in many places" or "in chats, calls and notebooks" until interviews give a count.
- "Photos lose their date." True for EXIF stripped on send; false for the chat timestamp, which an owner can see. An owner who knows WhatsApp shows the time will read this as wrong. Say "Photos get lost in the chat" or "Photos end up far from the report."
- "Nobody can find the 12th." Fine as a scene, but it is a claim about the buyer; it stays Hypothesis until Mohammed's calls.

---

## 2. Internal contradictions

### 2.1 P0. "Today" plus "Sent 17:42" is false for most of the day

The hero dates the sample "today" in Africa/Cairo (5.1, R14) and shows "Sent 17:42". A visitor at 10:00 sees a report sent at 17:42 today: a report from the future. Stanford's "avoid errors of all types" is cited elsewhere in the plan for exactly this. It is also the kind of error that reads as fake activity, which is worse than an undated sample.

Fix options: show yesterday's date before 17:42 Cairo time and today's after; or show the date with no send time in the hero; or drop "today" and show a fixed date. Add the case to `check-sample.mjs`. Note the visitor may also be in the Gulf (one hour ahead), so compute by Cairo time and test the boundary.

### 2.2 P1. "Not for one-site firms" vs booking question options

Section 6.2 says "If you run one site... you may not need it", yet the chooser's "active sites" question includes "1". Either keep "1" and accept the lead (then soften the "not for" line), or remove it. Also: no evidence shows one-site firms are poor fits. Exclusion lines raise credibility (NN/g FAQs) but cost reach. This is a market-sizing decision for Mohammed, not a copy decision. Flag it in section 13.

### 2.3 P1. The plan picks the engineer over the owner on tracking without asking the owner

"No location tracking" is called "the strongest line for the quiet veto". But the buyer is the owner, and u5 notes owners search for "monitor" and "track" and some owners want it to be surveillance (u5 O7: "Engineer (and owners who want it to be)"). The page tells the paying buyer, in the FAQ, that a feature he may want is refused. That may be right as a brand value (platform 9), but the behavioural risk is not named: it can lose owners who came to verify their engineers.

Fix: answer the owner's real need, which is verification, without tracking people. Photos taken in the app with time; signed and versioned; the report names who wrote it. Frame as "proof of the work", which serves both seats. Add an owner-side objection row: "How do I know the report is true?" (see 3.1). Test both framings in interviews before writing the FAQ answer.

### 2.4 P1. Price is a primary question but the launch page has no number

Section 8 and C15 handle pricing well in structure, but 12.1 ships "How pricing works" without a number. NN/g's position (cited by the plan) is that hiding price reads as evasive; the TrustRadius 2026 survey in `c6` (E13) says transparent pricing is buyers' first wish-list item four years running. A unit with no number is better than nothing, but it is still a hidden price. Behaviourally, a price anchor also shapes the demo: without one, each buyer arrives with his own anchor, often a competitor's or "free" (WhatsApp).

Fix: make a founding price in EGP a launch blocker, not a default-off. If the founders cannot commit, give a range or a "from" figure. Also see 3.4 on EGP inflation.

### 2.5 P2. "Ten words or fewer" H2s vs "Built one day at a time: every report kept and dated." (10 words, two clauses) and "Before anyone asks, see which sites have sent." (literal but presupposes the pain)

The section 6 H2 presupposes owners chase sites by phone, which the plan itself labels Hypothesis. A presupposition headline that does not match the reader's world fails silently. Keep it as the plan says, but make interviews (section 14 item 1) a gate on this H2, not just a nice to have.

### 2.6 P2. Section-cut rule will cut the bottom of any page

11.3: "Move or cut any section reached by under 30% that drives no clicks, once there are at least 300 sessions." Reach falls with position on every page (NN/g: 74% of viewing in the first two screens). Sections 8 to 11 will fail this by position alone, and pricing and FAQ are exactly the late sections serious buyers reach. At tens of visits a week, 300 sessions is months. Fix: judge sections by the behaviour of those who booked, and by reach relative to the expected curve, not by a flat 30%.

---

## 3. Missing objections and buyer questions

The objection map (section 8) is strong on the engineer and data. It misses these. Each needs a row, a home and a true answer, or an explicit "answered on the call".

### 3.1 P1. "How do I know the report is true?" (owner)

The owner's deepest doubt about any site report is whether the engineer wrote what happened. Nothing on the page answers it. True answers, if built: photos taken in the app with time; signed with name and time; edits leave a version. This is also the honest replacement for the tracking the page refuses (2.3).

### 3.2 P1. "Is the 30-day pilot free? What do I pay during it?"

Section 8 step 3 says "about 30 days, then decide" but never says what it costs. For a cash-funded, risk-averse buyer this is the first question after "how much". A silent answer reads as a catch. Conditional offers earned "scammers" in regional reviews (g3, cited in the BRIEF).

### 3.3 P1. "What happens when my site engineer leaves?"

Engineer turnover in Egyptian contracting is high (not re-checked; ask in interviews). The owner fears the records leave with the person, exactly as they do with a personal WhatsApp. True answer: reports belong to the company account, not the engineer's phone. This is a stronger reason to switch from WhatsApp than any in section 3, and it is a loss-aversion frame (what you lose today) rather than a gain frame.

### 3.4 P1. "Will the price hold when the pound moves?"

The founding offer promises "a price fixed for 12 months, in Egyptian pounds". Egypt has had repeated large devaluations and high inflation since 2016 (not re-checked today). A buyer who lived through that will either doubt the promise or the founders will regret it. Name the risk to the founders in section 13 (O2, O3), and decide whether the fixed price is in EGP or indexed.

### 3.5 P1. "Does my consultant or client accept this as the official daily report?"

D09 covers format. The bigger question is acceptance: many consultants mandate their own DPR template, and the contractor must submit it. If the consultant will not take Klarable's PDF, the engineer writes two reports, and adoption dies (u5 and k6: field users kill tools that "add steps"). This belongs in the map as its own row with its own true answer, and is worth a product decision (section 14 item 2 is the right lever; promote it).

### 3.6 P2. "Who pays for the data, and does it work on the engineer's own cheap phone?"

Covered partly by D20 (signal). Add phone type and data cost; "on your engineers' own phones" (section 8) raises it.

### 3.7 P2. "Can I try it without booking a call?"

The Try-it widget is a sample, not a trial. For buyers who will not book a call with strangers (the plan's own rep-free argument), there is no self-serve path. Decide openly: either there is a no-call path (a sample account, the free check-up in O23) or the page says why it starts with a call ("we set up your first site with you").

### 3.8 P2. "What happens to my data if Klarable shuts down?"

D14 asks "will you vanish?" and answers with named founders. Named founders reduce the fear of a scam, not of a failed startup. The true risk remover is export plus a stated read-only period after closure. Point D14 to the export line, not to the founder cards.

### 3.9 P2. "Is it in Arabic?" is under-weighted

D17 lands in one line in section 2. For an Egyptian owner reading an English page, "Can my foremen write in Arabic?" may be a deal breaker, and the plan's own section 14 item 4 calls Arabic-in, English-out "the strongest product line in the region". If it is that strong, it is a launch-priority product question, not a 10x extra.

---

## 4. Behavioural risks the plan does not test

### 4.1 P1. Channel fit: email-only at launch for a WhatsApp-first market

C17 keeps WhatsApp off until a staffed number exists. That rule (never publish an unstaffed number) is correct. But the behavioural cost is not stated: Egyptian SMB owners do business on WhatsApp (g4; 7 of 19 regional vendors sell on it). An email-or-calendar-only door asks the buyer to switch to his least-used channel to talk to strangers. Expect it to be the largest single drop in the funnel.

Fix: make a staffed +20 WhatsApp number a launch blocker (O11 to Blocking), as one judge already said. It is a staffing decision, not a build decision.

### 4.2 P1. Founders' expertise is missing from the trust case

Section 9 shows names, roles and photos. Stanford's guidelines put "show expertise" next to "show the people", and with zero customers, relevant experience is the strongest true trust signal left. "Omar builds the product and reads every message" says effort, not expertise. If either founder has years in construction, site work, or built field software used daily on real sites, a true, anonymised line ("built from software used on Egyptian sites since [year]") is worth more than the founding offer. The repo rule bars naming Alunaut or Argonaut before the transfer; an anonymous wording is Omar's call (section 13 should list it as a question, not just "no origin line").

### 4.3 P1. The Try-it widget is the centre of the page, but its value is untested and its affordance is weak

Section 5 makes the field list both definition text (for search) and the control (tap a field). Text that looks like a definition list does not look tappable; NN/g's work on clickability signifiers predicts low discovery. The plan's own Aisch figure (85% never click; not re-checked, NYT news readers, talk not paper) means the merged section is built for a minority.

Fix: add a test to 11.2 with a bar: in the first-click and story-retell tests, how many find the Try-it without a prompt? If under 2 of 5, give the control a visible button affordance and keep the `<dl>` as plain text beside it.

### 4.4 P1. The count wall may read as traction

A full-width wall of blocks, "one block per working day", with a day count in a caption, is the visual grammar of a usage counter. A skimmer (the plan's own 28%-of-words reader) may read it as "hundreds of days of reports sent" and later feel misled, even though the caption says sample. The fence helps machines, not eyes. Add to the story-retell test: "What did the wall tell you?" If 2 of 5 say usage or customers, relabel it in the visual itself ("Tower B, sample project: one block per day").

### 4.5 P1. The hero's "dated today" sample risks reading as fake live activity

Separate from 2.1. A sample report dated today, with a named engineer and a send time, is how real live dashboards look. Combined with "Sample" in 12 px mono, some visitors will think it is a real customer's report and later feel misled; others will think it is a fake ticker. Test it: in the five-second test, ask "Is this a real company's report?" Bar: 12 of 15 say sample or example.

### 4.6 P2. "Bring your site engineer" raises the cost of booking

Adding a second attendee to a first call with strangers raises coordination cost and may lower booking and show rates. It is a good idea for the demo, a bad one for the button. Keep it in the confirmation email and the call, not in the hero microcopy or the close lead sentence. Track show rate by whether the engineer came.

### 4.7 P2. The founding offer's "a say in what we build" signals an unfinished product

To a risk-averse, cash-funded buyer (JOLT's omission bias), "help decide what we build" can mean "it is not done". Test both versions in interviews. The other two parts (founders set up, fixed price) are pure risk removers and can ship alone.

### 4.8 P2. English-only page, Arabic-first readers

Every comprehension test should include owners who read English as a second language, on their own phones, without Chrome Translate, because that is how most will see it. The plan's Chrome Translate check is good but tests the translated page, not the English one.

---

## 5. Weak or wasted sections

### 5.1 Section 7 "Built one day at a time": right idea, wrong evidence, overreaching lead sentence

The lead, "so your monthly payment claim rests on what was written that day", is nearer to BRIEF rule 19's banned "get paid faster" than the plan admits. The internal research (`u3-records-claims.md`) is more careful: under FIDIC clause 14.3, the monthly payment statement comes with the progress report, and "the daily report feeds the monthly report, which feeds the monthly payment." So the honest chain has a middle link. Also, the cited evidence (SCL Protocol, *Walter Lilly v Mackay*) is English delay-claim law, not Egyptian monthly payments (mostakhlas). FIDIC, which u3 says is common on larger Egyptian work, is the closer and more local anchor.

Fix: lead "Every daily report is kept, dated and signed, ready for the monthly report and any claim." Cite FIDIC (Red Book 1999 and 2017, clauses 6.10, 4.21/4.20, 14.3, 20.1/20.2) as u3 does, flagged "check exact wording with a licensed copy". Drop *Walter Lilly* from the evidence column; it adds weight in a review doc but says nothing about this buyer.

Is the section worth a full screen? It is the only money section, so yes; but as the page's one full-width break it spends the most visual weight on the least-tested message. The Egyptian delay studies (Abd El-Razek 2008; Marzouk and El-Rasas 2014) rank owner payment delay first, but that delay is the client's behaviour, not a records problem. A daily report does not fix a client who pays late. Do not let those studies imply it does.

### 5.2 Section 3 "Today": a status-quo section with no loss

It names the mess but does not say what the mess costs the owner. Status-quo bias is the main enemy (the plan cites habit as the top blocker). Loss frames move people off the status quo more than gain frames (prospect theory; widely replicated). The section needs one true, concrete loss line from interviews: the report that could not be found when the consultant asked, the engineer who left with the photos. Until interviews, it is description, not motivation.

### 5.3 Section 2 "Who it's for": two good lines and filler

"Fits with what you have" (accountant, Primavera) answers a question few owner-run firms ask on first visit. The language line and the Gulf door matter more. Cut or move "Fits with what you have" to `/questions`.

### 5.4 Section 6 and 11: hypothesis lines in the largest type

The close H2 ("See it on your own sites in 30 minutes") is fine. The section 6 H2 presupposes a behaviour (see 2.5). Both are fine to ship; neither should be treated as validated.

### 5.5 Section 14 "10x": the order is right; the bar is too low

Buyer interviews first is correct. But 10 to 12 interviews will not settle the open behavioural questions above (tracking stance, founding offer wording, price shape, channel). With the stated resources, run:

1. 25 to 30 structured interviews across owners, PMs, site engineers and consultants, with a fixed script so answers can be counted.
2. A pricing study (Van Westendorp or a simple choice test) with 30+ owners before setting the founding EGP price.
3. A message test of the 3 or 4 contested lines (tracking, "new", "before anyone asks", payment-claim line) as paired comparisons with 30+ owners each.
4. A recruited, moderated usability test of the built page with 8 to 10 Egyptian owners on their own phones, think-aloud, before launch.
5. A diary study: 3 to 5 engineers fill the real product daily for two weeks. Measure minutes per report (D21) and drop-off. It is the only way to the first honest number.

---

## 6. What the plan gets right (keep)

- It names its own limit plainly (section 15 last line) and refuses to invent customers, numbers or quotes.
- Literal H1, definition line, still-first demos and server-rendered text are well supported for both people and machines.
- Two-sided handling of WhatsApp ("keep WhatsApp for talking") is the correct application of refutational messaging.
- Saying who it is not for, ungated sample, open pricing structure, named founders and a stated next step are all consistent with the credible evidence.
- Small-traffic measurement plan (no A/B tests until volume, qualitative loop first) is right.
- The Google and Microsoft machine-layer claims I re-fetched hold: the AI optimization guide quotes are accurate and it also says Google ignores llms.txt; the gen-AI controls page does list `data-nosnippet` to "exclude a specific passage on a page from being used for grounding".

---

## 7. Fix list, in order

1. Relabel the "kids' app" read as an internal audit, not a measurement (1.1).
2. Remove Ein-Gar from D14 and line 12; keep two-sided refutation only (1.2).
3. Fix the "today" plus "Sent 17:42" contradiction in `sample-day.ts` and its CI check (2.1).
4. Correct the 124%, Tversky, Höffler, Nightingale and Méndez citations, and re-rate the labels per the table in 1.10.
5. Add objection rows: report truthfulness, pilot cost, engineer leaving, EGP price hold, consultant acceptance, shutdown export (section 3).
6. Move WhatsApp number and a founding EGP price (or range) to launch blockers (2.4, 4.1).
7. Add tests: Try-it discovery, wall-as-traction, sample-as-real, trust at 10 s (4.3 to 4.5, 1.6).
8. Rewrite section 7's lead and evidence around FIDIC and the honest chain (5.1).
9. Add a founders' expertise question to section 13 (4.2).
10. Replace the flat 30% section-cut rule (2.6).

## Sources checked today

- Stanford GSB, The positive effect of negative information (Ein-Gar, Shiv, Tormala): https://gsb.stanford.edu/insights/positive-effect-negative-information
- NN/g, Concise, scannable and objective: https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/
- Tversky, Morrison, Bétrancourt 2002, Animation: can it facilitate?: https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf
- Méndez and Such, Scrollytelling as an alternative format for privacy policies: https://arxiv.org/html/2603.04367
- Nightingale and Farid 2022, PNAS: https://pmc.ncbi.nlm.nih.gov/articles/PMC8872790
- Conversion Rate Experts, StatusCake: https://conversion-rate-experts.com/statuscake-landing-page-win-report/
- NN/g, First impressions: https://www.nngroup.com/articles/first-impressions-human-automaticity/
- HBR, Stop losing sales to customer indecision: https://hbr.org/2022/06/stop-losing-sales-to-customer-indecision
- HBR, The short life of online sales leads (paywalled; finding not re-read): https://hbr.org/2011/03/the-short-life-of-online-sales-leads
- Google, AI optimization guide: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google, Generative AI controls: https://developers.google.com/search/docs/fundamentals/gen-ai-controls
- Internal: `research/taste/t4-current-audit.md` (line 78), `research/buyers/u3-records-claims.md` (section 3), `research/buyers/u5-personas-jtbd.md` (O7, section 7), `research/conversion/c6-faq-objections-pricing.md` (E13, E14), `BRIEF.md`.

Not re-checked (search budget spent): Höffler and Leutner effect sizes, Aisch 85%, Gartner 67% and 20% consensus, Procore MENA, World Bank 90.7%, Chili Piper, Profound, Ahrefs, Egypt PDPL date, Microsoft Advertising quotes, Egyptian engineer turnover and EGP inflation figures.
