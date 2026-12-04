# Red team: STRATEGY.md, read as a competitor

Written 4 Dec 2026. Reader: `docs/landing/STRATEGY.md` (all 886 lines). Voice: the head of marketing at a rival (think Opteam, PlanRadar, Raken or a local Egyptian vendor) looking for gaps to exploit. Each item says the weakness, why it hurts, how a rival would use it, and a fix.

Research note. The shared web search budget for this turn was already spent by other tracks, so I could not search. I fetched six primary pages directly (listed in section 12). Everything else comes from the repo's own research files, cited by path.

Severity: **Critical** (a rival can win deals with it, or it breaks a claim), **High** (costs bookings or trust), **Medium** (weakens the page), **Low** (polish).

---

## 1. The ten attacks I would run first

| # | Attack line a rival would use | Weakness it exploits | Severity |
| --- | --- | --- | --- |
| A1 | "Try us free today. No call, no founders, no waiting." | The only way in is a 30-minute call. No trial, no sign-up, no form (7.6 bans a form). Fieldwire has a $0 plan; PlanRadar gives 30 days free with no card; Opteam has "Start free trial". | Critical |
| A2 | "Their engineers install a new app. Ours just keep using WhatsApp." | The strategy never answers Opteam's "no app to install" claim (k4 line 50). D05 "my engineers won't use it" is answered with "his name on it", which is not an answer. | Critical |
| A3 | "Klarable is two people. Who answers when they're busy, sick or gone?" | Every promise routes through the founders: setup, support, replies, the demo. D14 "will you vanish?" is answered with "named founders", which is the risk itself. The founding offer that would soften it is off by default (O3). | Critical |
| A4 | "They won't even tell you the price." | The launch version (12.1) ships a section called "How pricing works" with no number. A pricing heading with no price points at the gap. PlanRadar prints $32, $107, $159. | High |
| A5 | "Their reports are English only. Ours speak Arabic." | Launch copy: "Reports are in English today." Opteam: "Arabic included." PlanRadar has full Arabic sites. The site is English only, which concedes Arabic search in Egypt (k4 line 200). | High |
| A6 | "Their demo shows features they haven't built." | The hero still shows rough text turned into clean text, a week ribbon on the PDF header and a seal. None is marked `CONFIRM`, yet O13 and O14 say the ribbon and seal are product changes not yet made. Rough-to-clean implies AI or auto-formatting no one has confirmed. | Critical |
| A7 | "Every daily report app emails a PDF. That's not a product." | The positioning claims white space ("nobody sells the owner's evening PDF") but it is a messaging gap, not a product gap. Raken already ships "automated email notifications" of daily reports. Any rival can copy the words in a week. | High |
| A8 | "No signal in the basement? Ask them. They don't know." | Offline is a top pain in field-app reviews (k6) and the launch FAQ drops the question if the answer is unknown. Silence on offline is read as "no". | High |
| A9 | "Is your data even in Egypt?" | Hosting region is blank. Egypt's PDPL governs cross-border transfer; the strategy never names it as an objection, only as a privacy-notice duty. | High |
| A10 | "It's a cute app with a little block with eyes." | The crew block stays in the hero, awake, following the pointer, though the live hero already failed as "a kids' app, a game" (6.1 evidence). The kill rule only fires after a 15-person test. | High |

---

## 2. Invented, unconfirmed or self-contradicting claims

These break the strategy's own rule ("Nothing here invents...").

1. **Rough-to-clean in the hero (C5, 6.1).** "What Hany typed in ink at reduced weight, what Klarable formatted in full ink." This says the product rewrites the engineer's text. It is not in O9's `CONFIRM` list. If Field only stores what he typed, the hero lies in its first frame. **Fix:** add "auto-formatting" to O9; launch fallback shows typed fields only.
2. **Week ribbon and seal shown as product (5, 6.1, 6.5).** O13 and O14 call both a product change. The hero mock and the section 5 PDF print them anyway. Only the seal is bracketed. **Fix:** bracket the ribbon; mocks show only what the real PDF prints today.
3. **"Signed" everywhere.** H1-level messaging, entity record, section 7 ("dated and signed"), FAQ. Nowhere does the strategy say what a signature is: a typed name, a drawn mark, a cryptographic seal? "Signed" next to "payment claim" reads as a legal claim, which BRIEF rule 19 bans. A rival's lawyer friend asks one question and the line falls. **Fix:** define it in O9 ("the engineer's name and send time, locked"); use "sent and named" until a real e-signature exists.
4. **"Every report kept, dated, signed: the record behind the monthly payment claim" (3, 7).** That is close to a legal-effect claim. Citing *Walter Lilly v Mackay* and SCL in the evidence column does not make Field's record admissible. **Fix:** "Every report is kept by date" only; move claims language to the lawyer-checked guide.
5. **The sample day is a time paradox.** It is "dated today, rendered on the server in Africa/Cairo", but it says "Sent 17:42" and the owner panel lists sends at 16:58 to 17:30. A visitor at 10:00 sees reports sent seven hours in the future. The strategy hunts stray numbers in CI but misses this. **Fix:** date the sample as the last working day ("Yesterday, Wed 3 Dec"), or show the in-progress state before 17:42.
6. **Fixed weather on a live date.** "24°C, clear morning" every day of the year. In August, New Cairo is near 38°C. Dating the sample today makes the fixed weather false half the year. **Fix:** drop the temperature or pick by month.
7. **"4 of 5 sites sent" at all hours.** Same problem as item 5. Before evening it should read "0 of 5".
8. **"Nobody can find the 12th" and "five places".** Section 3's copy is marked Hypothesis until Mohammed's calls, yet "five places" is the H2. A specific count with no source is the kind of invented number the brief bans. **Fix:** "Today, a site's day lives in chats, calls and memory."
9. **"Made for contractors who run several sites" and "not for a one-site firm".** No interview supports the cut-off. Small Egyptian firms with one big site may be the easiest early buyers. Excluding them in an H2-level section before any call is a guess presented as fact.
10. **"Omar ... reads every message about it" (6.9).** A promise that breaks at scale and at holidays. Marked `CONFIRM`, but it sets up attack A3.
11. **"A founder confirms the time the same working day" (6.8).** Stated as fact in the steps list, while 7.4 says the reply line ships "only once kept 9 times in 10". Two rules for the same promise. **Fix:** one rule, one place.
12. **Directory listings (9.8 point 4).** Capterra, G2 and GetApp pages with zero reviews tell every visitor and every assistant "no customers". A rival screenshots the empty profile. **Fix:** list only after three real reviews can be invited.

---

## 3. Evidence that is weaker than the strategy says

The strategy's own scale says a vendor blog is Weak. It breaks that scale in several places.

| Claim in STRATEGY | What the source really supports | Fair rating |
| --- | --- | --- |
| Microsoft Advertising blog (Oct 2025) rated **Strong** (2.1) | It is a vendor blog post | Moderate at best for Bing; Weak by the doc's own scale |
| C11: `data-nosnippet` covers AI grounding, "settled", **Strong** | I fetched the page. The "which control" table lists `data-nosnippet` for excluding a passage from grounding, but the robots meta section names `nosnippet` and `max-snippet`, not `data-nosnippet`, as the controls that keep content out of AI Overviews and AI Mode. The page shows no update date | Moderate; ambiguous. Not "settled" |
| C10: open FAQ needed because Google wants content "immediately visible" | I fetched the snippet doc. It applies only to "read more" deep links. It says nothing about ranking | Strong for that one feature only; the rule is still fine for people (NN/g) |
| Dates "24 Nov 2026", "2 Dec 2026", "1 Dec 2026" on Google pages | The pages I fetched show no dates. The quotes in 9.1 match the AI optimization guide | Quotes verified; dates unverified |
| StatusCake +96% (6.1) | One case, a different product, a trial signup, not a demo booking | Weak |
| Chili Piper 76% vs 18% (7.4) | US mid-market inbound data, observational, vendor | Weak for Egyptian owners |
| HBR 2011 "7x more likely" (6.11) | Old, US inbound leads | Weak here |
| Ein-Gar, Shiv and Tormala 2012 for "new as the offer", **Strong** (D14) | The blemishing effect works for small negatives under low-effort reading. "Will you vanish?" is a large negative for a careful buyer | Moderate, and may not transfer |
| Gartner "67% rep-free" for D07 | Large B2B buyers in the US | Weak for this buyer |
| Romaniuk "Weak until read" (11.2) | The doc admits the source was not read | Do not cite until read |
| World Bank 90.7% cash-funded "small yeses" (7.3) | Says how firms fund investment, not how they buy software | Weak; the link is an inference |
| Méndez and Such, CHI 2026, "Strong" | One study | Moderate |

None of these is fabricated as far as I could check. The issue is confidence: a rival's analyst would say the page's "evidence-led" rules rest on many US vendor datasets and one-off cases. The doc's closing note admits "no Egyptian or Gulf buyer has been heard". That one line outweighs most of the table above.

---

## 4. Objections the strategy never answers

The objection map has 21 doubts. These are missing, and a rival's sales team would raise each one.

1. **"Do I need to install an app? Does my engineer?"** How Field runs is still open (O20). The page cannot say "no app" or "Android and iPhone". This is Opteam's whole pitch.
2. **"What does it cost my engineer?"** Mobile data for photos, phone storage, old Android phones. Not in the map.
3. **"Can my PM check the report before it goes to the owner?"** Approval and edit flow is absent. Owners want the PM to review before the consultant sees it.
4. **"What if the engineer gets it wrong after he signs?"** Corrections, versions: bracketed in section 7, missing from the map.
5. **"What if my engineer quits?"** Who owns the account and the history. Big in Egypt, where site engineers move often.
6. **"Several engineers, shifts, or subcontractors on one site?"** One engineer per site is assumed in every mock.
7. **"Does it work with my BOQ, my progress billing (المستخلص) and Primavera?"** Section 2 says "Your planner keeps Primavera" but nothing links daily quantities to the monthly claim, which is where the money is. Section 7 promises the link in words only.
8. **"Can I get a weekly or monthly summary?"** Owners with five sites will not open five PDFs a night for long. No rollup in the plan.
9. **"Is the data stored in Egypt, and is that legal?"** PDPL cross-border rules (see A9).
10. **"Do you work on government or military sites?"** The sample avoids them, but buyers who do this work will ask about security and data location.
11. **"Why not just use your free template in Excel?"** The free template page (10, P3) gives away the format. Without a clear line on what the app adds over the sheet, the template can satisfy the need and end the visit.
12. **"Why not just use PlanRadar, Fieldwire or Raken?"** No section names what Klarable does that they do not. The positioning is defined only against "suites" in an internal note. A visitor who knows one of them gets no answer.
13. **"Is there AI?"** Every regional rival leads with AI. Avoiding it as a headline is right, but the FAQ should say plainly what is and is not automated. Rough-to-clean makes the visitor assume AI anyway.
14. **"What happens during Ramadan or on Fridays?"** The work week is handled in the sample, not as a product answer.
15. **"How long is the contract, and can I pay monthly in cash or Instapay?"** Payment methods are a blank in O2. In Egypt, how you pay can decide the deal.
16. **"My consultant needs it in their format."** D09 exists, but the launch answer is "Bring your consultant's format to the demo", which means "no".

---

## 5. Sections that waste space or collapse at launch

The launch-day table (12.1) is the page that will really ship. Read section by section, the substance thins out while the art stays.

| Section | At launch | Problem |
| --- | --- | --- |
| 3 Today | 60 words of hypothesis copy plus a collapse animation | No buyer voice yet. A "problem" section with invented pain is what every SaaS page has. Cut to two lines inside section 4, or wait for interviews. |
| 6 Owner | Static panel, no Remind, "See which sites have sent today's report" | Without Remind, it is a screenshot of a list. Its best moment (the Remind hop) is gone. Fold into section 5 as one panel until Remind ships. |
| 7 Record | A full-width SVG wall and one sentence: "Every report is kept, dated and signed." | The page's single full-width break is spent on a line every rival can say. The guide it links to is not live. This is art carrying no claim. |
| 8 Pricing | "How pricing works" with no number, no founding offer, three steps | A price section without a price is worse than no section (NN/g's "evasive" finding cuts both ways). |
| 9 Records | "Stored with [provider] in [region]" is a blocker | If the blanks are not filled, the section cannot ship at all. |
| 10 FAQ | Five items, maybe without offline | The FAQ drops the hardest question instead of answering it. |
| 2 Who | "Several sites" plus "Reports are in English today" | The language line is a concession that rivals will quote. |

What is left at launch is strong on hero, section 5 and design, and thin on proof. With zero customers, a rival only needs to say "ask them for one reference" to win.

---

## 6. Hero and first-screen weaknesses

1. **The H1 is ambiguous about who holds the phone.** "Every site's daily report, on your phone by evening." The engineer fills it on his phone; the owner gets it on his phone. In 3 seconds a visitor may think the owner fills it in. The second line fixes it, but only if read.
2. **Repetition.** H1, definition line and second line all say daily report, phone, evening, PDF. "Evening" appears twice; "daily site report" twice. The strategy criticised the live hero for saying "evening" three times and then repeats the pattern.
3. **The phone budget is optimistic.** At 17 px on a 343 px column, the second line (about 95 characters) needs three lines, not two. The microcopy "30 minutes with Omar Sadek or Mohammed Shoukry, the founders." (62 characters) likely wraps to two lines. Add about 50 px and the PDF top lands near 570 px, showing about 95 px of PDF: maybe the site name, not "26 on site" and "Sent 17:42". The claim that three readable fields sit above the fold has not been measured.
4. **Two names in the hero microcopy are a cost, not a gain.** Unknown names do not build trust in 10 seconds; they signal "tiny company" (attack A3). A rival would love this line.
5. **The dwell-to-play sequence fires after 4 seconds of no scroll.** On a phone, most people scroll within 4 seconds, so most will never see the one hero motion. If it matters, it fails; if it does not, it is build cost.
6. **"Sample company and invented data" under every mock.** Repeated eight or more times down the page, it says "nothing here is real". Needed once per mock legally, but a rival would frame it: "Even their demo is fake."

---

## 7. Positioning and naming weaknesses

1. **The canonical sentence locks in "in Egypt".** It must be used word for word on LinkedIn, Crunchbase, directories, `llms.txt` and schema. The Gulf is the second market. Every surface will need rewriting, and the old sentence will live on in assistant answers. Gulf searchers read "in Egypt" and leave.
2. **The sentence drops two of the three target trades.** The company sells to "construction, contracting and trading companies", and the brief names aluminium facades and equipment rental. The canonical sentence says "construction and contracting companies". Trading and rental firms do not see themselves.
3. **Title and sentence disagree.** Title: "construction companies"; sentence: "construction and contracting companies in Egypt"; meta: "made in Cairo for Egypt". Rule 6 in 9.4 demands "same words, every surface", yet the head already differs.
4. **"Klarna" confusion is noted but not solved on the page.** 9.8 targets "stops offering Klarna" by day 60, but nothing on the page helps: no pronunciation, no "Klarable (not Klarna)" in `alternateName`, no plan for typo domains. A rival can buy the ads on "klarable" misspellings.
5. **"Clarity" is taken by PlanRadar** (k4). The name itself still carries it. Fine, but the page should never let the word appear in alt text, OG text or captions either. Not stated.
6. **The white space is easy to copy.** "Artefact, reader, time, signer, region and craft" is a list of words. Raken, Fieldwire and PlanRadar can add "the owner's evening PDF" to their pages tomorrow. The only things a rival cannot copy quickly are Egypt-specific product facts (Arabic in, English out; Sat to Thu; consultant formats; EGP pricing; local payment). The strategy lists these as "10x" work in section 14, not as the core of the position.

---

## 8. Conversion and channel weaknesses

1. **Email-only contact at launch in a WhatsApp market.** C17 says WhatsApp "ideally before launch" with no owner and no date. The repo's own research says 7 of 19 regional vendors sell on WhatsApp. An Egyptian owner who wants to ask one question will not write an email. A rival with a staffed WhatsApp number wins that owner the same hour.
2. **A pooled calendar is a US habit.** The Chili Piper data is US mid-market. There is no evidence Egyptian contractor owners book slots in a calendar widget. Hypothesis at best.
3. **No path for the engineer.** The engineer is called the "quiet veto", yet every CTA is for the owner. There is no "send this to your boss" for the engineer who finds the page. (There is "send to your partner", which assumes an owner.)
4. **A 30-minute demo for a single-job app is a big ask.** A rival offering a 10-minute call or a self-serve trial looks lighter.
5. **"Bring your site engineer" adds a scheduling burden** to the first call and doubles the no-show risk.
6. **No capture for the not-yet-ready visitor.** No form, no list, no WhatsApp. The free template could capture interest, but the strategy forbids gating, so the only exit is leaving.

---

## 9. SEO and AI weaknesses

1. **English only concedes Arabic search** for "تقرير يومي للموقع" and "برنامج إدارة شركات المقاولات" to Daftra, Tashyeed and PlanRadar (k4 lines 200 to 201). No plan date for an Arabic page.
2. **One home page targets the head term with about 1,000 words.** Rivals with guides, templates and years of links will outrank it. The template and guides are scheduled for days 1 to 90, not launch.
3. **The JSON-LD `sameAs` CI check fails on any non-200.** LinkedIn often returns 999 or 403 to bots. The build will break on a healthy profile.
4. **`availableLanguage: ["en", "ar"]` in the sample JSON** while the page says reports are English only. The note says "only if the founders answer in Arabic", but the default in the block is both.
5. **FAQPage schema is generated** though the FAQ rich result is gone (7 May 2026 per the doc). Harmless, but it is the kind of markup the AI guide says is not needed.
6. **Day-90 AI targets** ("4 of 7 engines") have no baseline and no method for choosing the 30 prompts. They read as precise but are guesses.
7. **Off-site corroboration is thin.** LinkedIn, Crunchbase and empty directories. No plan for earned mentions in Egyptian construction media, engineering syndicate channels, or Arabic YouTube, which is where the buyers are.

---

## 10. Execution and scope risks

1. **Launch is blocked on ten "Blocking" questions**, including company registration, a lawyer-checked privacy policy in two languages and hosting region. A rival ships while Klarable waits.
2. **CI gates that will slow every PR:** Sky audit, crew audit, sample check, JSON-LD check, Lighthouse 100 in four categories, React Doctor 100, 14-screen cap, em dash grep. Each is reasonable alone; together they make a small team slow.
3. **Measurement that will never trigger.** "No A/B tests until about 500 conversions a month" and "cut sections reached by under 30% once 300 sessions" mean no data-driven change for months at "tens of visits a week".
4. **Pre-launch tests need 15 Egyptian owners and PMs** plus five more per still, five for retell, ten for first click. That is the same recruiting the doc admits has not happened. If recruiting slips, either launch slips or the tests are skipped.
5. **Section 14 puts buyer interviews last in time** ("what ten times the resources buys") though it calls them "highest value". With 10x resources, interviews should run before the copy freeze, not after.

---

## 11. Tone and copy nits a rival would mock

- **Gendered copy throughout:** "he", "his phone", "your accountant keeps his system". The repo's own job-ad research found a woman technical-office engineer at an aluminium firm (g12 line 81). Easy to fix, cheap to mock.
- **"Eng. Hany" and "Eng. Karim" only:** fine for realism, but the page has no women anywhere.
- **"Site closed for the night" with a sleeping block** at the close: charming to the brand team, a "toy" signal to a sceptical owner.
- **"The mason's line runs on past the last block: more to build"** in the footer: an internal metaphor no visitor will decode.
- **"Built one day at a time: every report kept and dated."** is 9 words with a colon; it reads as a slogan, which C3 bans.
- **"Before anyone asks, see which sites have sent."** is marked Hypothesis in its own evidence column, then kept as an H2.

---

## 12. What to change first (ranked)

1. Add a no-call path: a short self-serve trial or "send us one real report and get it back as a Klarable PDF" (O23, promoted to launch). Answers A1.
2. Staff WhatsApp before launch, with a named founder and hours. Answers 8.1.
3. Write one FAQ line on how Field runs and whether the engineer installs anything. Answers A2 and 4.1.
4. Put every mock feature through O9: auto-formatting, week ribbon, seal, "signed". Answers A6 and 2.1 to 2.4.
5. Fix the sample-day time paradox and the fixed weather. Answers 2.5 to 2.7.
6. Publish a number or a range in EGP, or cut the pricing heading until there is one. Answers A4.
7. Add a continuity line (export any time, what happens if Klarable stops) and the founding offer. Answers A3.
8. Answer offline, data location and PDPL plainly, even if the answer is "not yet". Answers A8 and A9.
9. Run five buyer calls before copy freeze; rewrite sections 3 and 6 from them, or cut them.
10. Remove "in Egypt" from the canonical sentence or plan its Gulf version now; add trading and rental.

---

## 13. Sources

Fetched today:

- Opteam home page (H1 "Turn your WhatsApp chats into daily reports"; "Start free trial"; "Arabic included"): https://opteam.ai/
- Fieldwire pricing ($0 Basic plan, 5 users, 3 projects; Pro $39): https://www.fieldwire.com/pricing/
- PlanRadar UAE pricing ($32, $107, $159 per user per month; 30-day trial, no card): https://www.planradar.com/ae-en/pricing/
- Raken daily reports ("automated email notifications"): https://www.rakenapp.com/features/daily-reports
- Google, Control how your content is used for generative AI: https://developers.google.com/search/docs/fundamentals/gen-ai-controls
- Google, AI optimization guide (quotes in STRATEGY 9.1 verified): https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google, Snippets ("read more" deep links only): https://developers.google.com/search/docs/appearance/snippet

From the repo:

- `docs/landing/research/competitors/k4-mena.md` (Opteam "no app to install", PlanRadar "clarity", English-only concedes Arabic search)
- `docs/landing/research/buyers/g12-egypt-engineer-voice.md` (English in 58 of 150 ads; woman technical-office engineer; no engineer voice found)
- `docs/landing/research/buyers/u5-personas-jtbd.md` (code-switching engineers; Gulf language mix)
- `docs/landing/BRIEF.md` (rules R10, R14, R15, R19)

Not done: web search (shared budget used up before this track). Not checked: search volumes, Egyptian buyer behaviour, PDPL cross-border text. Those need a follow-up run.
