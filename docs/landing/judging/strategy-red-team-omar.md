# Red team: STRATEGY.md, read as Omar

Written 4 Dec 2026. Reader: `docs/landing/STRATEGY.md` (all 886 lines), checked against Omar's taste checklist (`synthesis/taste.md`, BRIEF section 6), his recorded words (`brand/taste.md`, `research/taste/t1-omar-messages.md`), the approved copy (`brand/handoff/copy/approved-copy.md`) and his two goals: look world-class, and be understood in seconds (and found by Google, Bing and assistants).

Voice: Omar reading the plan on his phone and asking "is this the page I asked for?" A separate red team read it as a competitor (`judging/strategy-red-team.md`). I do not repeat that file's points except where Omar would raise them for a different reason; where I touch one, I say so.

Research note. The shared web search budget for this run was spent before this track, so I could not search. I fetched three primary pages directly (section 11). Everything else is cited by repo path.

Severity: **Critical** (Omar would reject the plan for it), **High** (he would send it back), **Medium** (he would ask for a fix), **Low** (polish).

---

## 1. The point first

The strategy is careful, honest and well sourced. It is not yet the page Omar asked for. Six things he would say in his first message:

1. **"You're wrapping up too early, again."** The page that actually ships (12.1) is text, coded mocks and one plain SVG wall. The scroll explainer moved to `/field`, Remind is off, the seal is off, the photos are "later", the illustrator is "if budget allows". With 10x resources, the plan spends the 10x on research and pushes craft past launch. (Critical)
2. **"Where is the real art?"** He asked for a Granola-style page "with real art used sensibly". At launch there is no photograph, no drawing, no handmade layer. Granola's whole rebrand is handmade: cut-and-paste "findings" illustrations, a hand-drawn logo, a script built from a co-founder's handwriting, a slab serif with character (Ragged Edge, fetched). Klarable gets stock IBM Plex at seven sizes and grey containers. (Critical)
3. **"You decided my taste questions for me."** The biggest taste call (does the character lead the hero, as he wrote on 2 Dec, or does the product?) is ruled, not asked. "Meet the crew.", an approved line that won both pairs, is cut. The wall stagger and the archival plate are settled. None of these is in the Omar questions list (section 13). (Critical)
4. **"You rewrote my approved lines."** Approved copy says "use these verbatim". The strategy glues extra words onto both approved headings and invents a hero headline where the copy file says Omar picks it. (High)
5. **"I can't read this on my phone."** 886 lines full of labels only agents know: "plan 1's spine", "C14", "D17", "t3", "g23", "R15", "Gulf-director judge", "BRIEF rule 29". The home repo's rule is "no invented labels". The doc that "the build follows" has no picture of the page in it. (High)
6. **"Every section looks the same."** The plan puts sections 4, 5, 6 and 8 on the same grey container, which is the exact complaint in the live-site audit (t4: "same grey card on white, alternating sides, no climax"). There is one break, the wall, and at launch it carries one weak sentence. (High)

---

## 2. Ambition: "do way more" was read as "do less, carefully"

| # | Weakness | Where | Why Omar rejects it | Fix | Severity |
| --- | --- | --- | --- | --- | --- |
| 2.1 | The home page loses its scroll explainer | C6, 6.4 | The taste synthesis ranked "The report builds itself" or "Drag the day" third for home (taste 5, ruling 2.9) and named sun and shade his strongest praise ("out of this world", M52). The strategy moves Drag the day to `/field` and turns section 4 into "five stacked stills with captions" on phones. That is a list, not a showpiece. It cites one judge on "Omar's revealed taste" and then goes against it | Keep one scroll explainer on home, below the fold, short, step captions in HTML. Prototype both in Paper and let Omar pick (this was the synthesis's ruling, and an Ask) | Critical |
| 2.2 | The launch page is the thin page | 12.1 | Read the launch column top to bottom: owner panel without Remind, wall without find-any-day, pricing without a number, no founder offer, no seal, no photos, FAQ maybe five items. The plan says "the page must be judged in this shape" and then does not judge it. Omar's taste file: "Don't settle. Keep going past round 10." | Treat each `CONFIRM` as a build task, not a fallback. List which ones the founders can make true in two weeks (Remind, export, offline, photo times) and plan the page around those being true | Critical |
| 2.3 | 10x is spent on substance only, craft is deferred | 14 | The judges said "spend 10x on substance first", and that is fair. But Omar's two goals are branding and communicating. The illustrator is item 7, "if budget allows" (O17); the photo shoot "the page does not depend on it" (O18); founder signatures "optional" | Make three craft items launch blockers: the Cairo photo day (or a licensed real-site set), founder photos, and a commissioned illustrator or art director for the handmade layer. Run them in parallel with interviews; they don't compete | Critical |
| 2.4 | Four showpieces became two and a half | 5.5, 6 | The taste synthesis promised four showpieces built to devouringdetails.com standard (Try-it with PDF, the explainer, owner's evening, the wall). The strategy has one hands-on demo, one "medium" (Remind, off at launch), one collapse gesture and a still wall | Name four showpieces and give each a quality bar, a Paper prototype, a motion pass and a review date | High |
| 2.5 | "Big moments need real celebration" is shrunk | 6.5, `brand/taste.md` supervote 1 | His top supervote was the close-the-day animation "with a much bigger celebration". The strategy specs a seal at "scale 1.15, at most 6 degrees, 380 ms, no bounce" and a block reaction. That is a polite nod | Design the Sent moment as the page's one big moment: sound-free, under a second, but unmistakable. Prototype three levels and let Omar choose. Never more than once per visit | High |
| 2.6 | No hill-climb plan | 12.2 | Omar's process (M1): build a section, score it against Granola, Linear and devouringdetails.com, critique, improve "until at the end you're left with something that's truly magnificent". The strategy gives one line ("scored against Granola, Linear...") and no rubric, no benchmark section per section, no number of rounds | Add a scoring sheet: for each section, the one benchmark section it must beat (named, with URL and screenshot), five scored criteria, minimum rounds, and video recordings into Paper (M4) | High |

---

## 3. Art and craft: the Granola gap

What Granola actually does (fetched today):

- Home page: 8 sections. Product UI shown on top of photographic, textured art tiles; floating textured tiles in the hero; tabs with screenshots sitting on nature images. Sign-off "Made with ♥ in Shoreditch". (granola.ai)
- Brand (Ragged Edge): cut-and-paste illustrations called "findings", layered to tell "the story of a working day well spent"; an in-house tool to make "infinite executions"; a hand-drawn logo; a slab serif that "combines tradition with contemporary character" with a grotesque as the "digital workhorse"; a bespoke script from co-founder Sam's handwriting "to put the human hand at the heart of the identity"; a deliberate move away from the "overly sanitised AI aesthetic".

Note: Granola's brand story is "a working day well spent". Klarable's product is literally the record of a working day. The strategy never uses that.

| # | Weakness | Where | Fix | Severity |
| --- | --- | --- | --- | --- |
| 3.1 | No handmade or human layer at all | 5.5, 10 art options | Pick one human layer and commit: real founder handwriting for the report signature and the close; or a commissioned Egyptian illustrator drawing the paper still life and trade drawings in the brand's pen (BRIEF option C). Both are in the BRIEF; neither is in the launch page | Critical |
| 3.2 | Product shown on flat grey, never on art | 5.2 rule 3 "one grey container" | Copy Granola's real pattern, not its look: the product sits on a real image. Behind the hero PDF, a real photograph of a Cairo concrete wall or formwork, toned to the palette; behind the Try-it, a drawing sheet with real line work. Grey containers stay for data panels only | High |
| 3.3 | Type has no character | 5.3 | Stock Plex Sans 600 at seven sizes reads as IBM documentation. Omar asked to "wipe the floor with Nike, Apple, Linear, Grok Bot". Options: a display cut for H1 and close only (Klarable Sans is shelved but exists as concepts), or Plex Serif or a slab for the H1 and close, paired with Plex Sans. Ask Omar; show three H1 lockups on a phone | High |
| 3.4 | The wall is a diagram, not art | 6.7, C14 | "One SVG path per tone" is efficient and flat. The page's one full-width break needs texture: real concrete-grey tones, mortar depth in 2D, the mason's line as a real string with a slight sag, a hand-set feel. Give it an art direction pass and an illustrator's eye, still in code | High |
| 3.5 | "The pile becomes a page" uses coded generic objects | 6.3 | Coded chat bubbles and a fake spreadsheet are the most generic SaaS image there is. This is exactly where a photographed still life on white (BRIEF art cast: carbon-copy site diary, phone full of photos, printout) would make the page feel made. Shoot it in a day; it needs no site permission | High |
| 3.6 | Playful is undefined | whole doc | "Professional first, playful second" is the rule, but the strategy never says where play lives. On Alunaut it was hands-on demos and hover responses (t1 note). List every play moment on the page: press states, the Try-it shorthand resolving, Remind, the Sent moment, the block's gaze, NumberFlow on "4 of 5 sites sent", the asleep block at close. Then cut to the best five | Medium |
| 3.7 | Archival plate and painting ruled off without asking | C20, 5.5 | BRIEF option B and the single Breitner painting are both marked **Ask** in the BRIEF. The strategy defaults them off and does not put them to Omar. Put one mock of option B's strip in front of him; he may say no, but it's his call | Medium |

---

## 4. Taste calls decided without Omar

Omar's words outrank research on taste (taste 1). These rulings should be questions.

| # | Ruling in the strategy | What the record says | Why it matters | Severity |
| --- | --- | --- | --- | --- |
| 4.1 | Block at 28 px in the hero, product leads (C7, 6.1) | `brand/taste.md`, 2 Dec, recorded: "The character leads the website... what I had in mind was Aave or Grok Bot... the block is the hero: big, alive." The later "unclear and mascot-focused" verdict is only quoted in t4 and g6; no brand file records it (`grep` today) | The strategy treats a reported verdict as settled over a recorded one. The taste synthesis itself said this was **Ask D1/D2** and question 1 for Omar. It is missing from section 13 | Critical |
| 4.2 | "Meet the crew" band cut (C7) | Approved line, "won both pairs" (`approved-copy.md`) | An approved line disappears from the site with no home. Give it a home (`/about`, a small crew page, or the footer) or ask | High |
| 4.3 | Wall laying is "the only stagger on the page" (5.2 rule 9, 6.7) | Omar: no staggered entrances (M37, firm). Synthesis: the wall exception is **Ask D12 / question 6** | Probably the right call, but it is his call | Medium |
| 4.4 | One Sent celebration, small | Supervote: "much bigger celebration"; synthesis question 7 "May the Sent moment be bigger on the website?" | Not asked | Medium |
| 4.5 | Owner section: one block outside the panel | Synthesis **Ask D4** | Not asked | Low |
| 4.6 | Site-wide clip-path image reveal on every image (5.4) | M27: "No entrance animation on content that already animates"; M37: no unnecessary animations | An entrance on every image is the habit he called out. Use it once, where it means something (a photo "rising like a course" at the close), not everywhere | Medium |

**Fix.** Add a "Taste questions" block at the top of section 13 with these six, each with a two-option visual (a phone screenshot of each), in the order of the synthesis's section 8.

---

## 5. Copy: approved lines, repetition, invented words

| # | Weakness | Where | Fix | Severity |
| --- | --- | --- | --- | --- |
| 5.1 | Approved lines rewritten | 6.6, 6.7, 9.3 | Approved: "Before anyone asks." and "Built one day at a time." (verbatim). Strategy: "Before anyone asks, see which sites have sent." and "Built one day at a time: every report kept and dated." The second is now a colon headline with two ideas. Use the approved line as the H2 and the plain job in the lead sentence (that was the synthesis's ruling 2.15). If SEO wants literal H2s, ask Omar first, don't decide | High |
| 5.2 | Hero headline invented | 6.1 | `approved-copy.md`: "Omar picks it from the candidates... Don't invent a new tagline." Give him three to five candidates on a phone mock, with the five-second test plan, not one line | High |
| 5.3 | The hero says one thing three times | 6.1 | H1 (daily report, phone, evening), definition line (daily site report app), second line (phone, every evening, PDF). "Each thing said once" is on his checklist. Cut to H1 plus one line that carries both the definition and the who-does-what, e.g. "Klarable Field is a daily site report app for contractors in Egypt. Site engineers fill it in; you get one PDF per site each evening." (draft) The competitor red team found the same repetition; Omar's reason is taste, not attack | High |
| 5.4 | Repeated lines down the page | 6.8, 6.11, 7.4 | "One site first. Leave any time with every report." in 8, 11 and the risk line; "bring your site engineer" in 6.8, 6.11 and the chooser; "Omar or Mohammed" in hero, 8, close and chooser; "Keep WhatsApp for talking" in 3 and the FAQ. Pick one home each | Medium |
| 5.5 | The FAQ is five echoes and one unknown | 6.10 | Cost, start, WhatsApp, watching and data all repeat body text. The only new one (signal) may be dropped. Fill the FAQ with the objections the page does not answer (section 7 below): install, Arabic, PM review, engineer leaves, consultant format | High |
| 5.6 | Invented count in an H2 | 6.3 | "Today, a site's day lives in five places." The plan itself marks the section Hypothesis. A number in a headline with no source breaks his first rule. Remove the number until interviews | High |
| 5.7 | Hypothesis copy reads as fact | 6.3 | "Photos lose their date. The owner calls each site to ask. A month later, nobody can find the 12th." Nobody has heard an Egyptian owner say this yet (closing note of the strategy). Keep the section only if Mohammed's calls confirm one line; else cut it | Medium |
| 5.8 | "He" and "his" throughout | 6.2, 6.4, 6.5 | "his phone", "His name is on it", "Your accountant keeps his system", "the time he sent it". Egypt has women site engineers and owners. Use "your site engineer" and plural, it is also shorter | Low |
| 5.9 | Name-dropping in "Not for" | 6.2 | "If your project runs every record in Aconex" reads as insider talk to most owners. "If you run one site and visit it every day, you may not need it." is enough | Low |
| 5.10 | Undefined "signed" | 2.2, 6.4, 6.7 | Shared with the competitor file. For Omar the issue is honesty: define it in O9 ("the engineer's name and the send time") before it goes in any headline | Medium |

---

## 6. Layout and rhythm against his checklist

| # | Checklist line | Where the strategy breaks it | Fix | Severity |
| --- | --- | --- | --- | --- |
| 6.1 | "Break the rhythm on purpose: one full-width moment, not eight grey cards" | Sections 4, 5, 6 and 8 all on "the one grey container"; 2, 9 and 10 are plain text | Vary the stage: art behind product (3.2), one photo band, the wall. Plan the scroll as a sequence of tones on paper first | High |
| 6.2 | Text wall right after the hero | Section 2 "Who it's for": 90 words, no art, two columns, before any product interaction | Shrink to two lines under the hero composition or fold into section 4; full fit detail goes to `/questions` and `llms.txt`. If it must stay as a section for AI recommendations, give it one visual (trade line drawings, option C) | High |
| 6.3 | Hands-on proof too late | First interaction at section 5, after about 270 words of sections 2, 3 and 4 (screen 6 or 7 of 14 on a phone) | Move the Try-it up to section 3, or make section 4 the Try-it. Omar's praise is for things you handle | High |
| 6.4 | "A single CTA is centred on its own row" | Close: "founders' small round photos beside the biggest button"; section 8: risk line above the button | Faces above the button, button alone on its row | Low |
| 6.5 | No empty slots | 6.9 "Stored with [provider] in [region]", "[Legal name]", CR number, LinkedIn `rel="me"` "once profiles exist" | If these are not filled by launch, the section has holes. Make them launch blockers (the plan does for some) or design the section without them | Medium |
| 6.6 | Readability first | 5.3 data and captions at 12 px on phones; the hero PDF fields "at 12 px or larger"; PDF callouts in mono | 12 px Plex Mono on a mid-range Android is his loudest complaint waiting to happen. Set a 13 px floor on phones and test on a real phone, not a spec | Medium |
| 6.7 | Too many objects in the hero | 6.1: PDF, phone, wall strip, Sky block, awake block, week ribbon, two rough-to-clean lines, method note, dwell sequence | "One object, one stage" is his Alunaut recipe. Pick the PDF and the wall strip; the phone and the rough-to-clean lines can live in section 5 | High |
| 6.8 | Method note repeated under every mock | 5.2 rule 10 | Eight or more mono captions saying "invented data" read as noise and as "nothing here is real". One note per screen at most; a single page-level note in the footer for the rest, if legal allows | Medium |
| 6.9 | No layout system specified | 5.3 has type only | No grid, max width, section padding, radius scale, spacing scale, colour per section, image ratios. His "one system" checklist needs these written down before build | Medium |
| 6.10 | Dwell-to-play mostly unseen | 6.1 | After 4 s of no scroll; most phone visitors scroll sooner. If the send sequence matters, play it on the first interaction or on scroll into section 5; if not, cut the build cost | Low |

---

## 7. Objections the page still does not answer

The objection map has 21 doubts. These are missing or answered with "later", and Omar, who has sold to contractors through Alunaut and Argonaut, would ask them first. Several overlap the competitor file; listed here because the FAQ (5.5) needs them.

1. **Do my engineers need to install anything?** How Field runs is still open (O20). The first question any owner asks.
2. **Can my PM check the report before the owner or consultant sees it?** Approval flow is absent.
3. **What if the engineer quits?** Who owns the account and the history.
4. **Several engineers or shifts on one site?** Every mock assumes one engineer per site.
5. **Arabic.** "Reports are in English today" is the launch line. For a site in Egypt that is the biggest objection on the page, and it sits in a small line in section 2. Either make Arabic input a launch feature (14.4 calls it the strongest product line in the region) or answer it directly in the FAQ.
6. **Does it link to my monthly payment claim (المستخلص) or BOQ?** Section 7 promises money in words only.
7. **What do I get each week or month?** Five PDFs a night gets old. No rollup is mentioned.
8. **Why not the free template?** The template page gives the format away; nothing says what the app adds.
9. **What does it cost my engineer?** Data for photos, old phones.

---

## 8. Communicating and being found

| # | Weakness | Where | Fix | Severity |
| --- | --- | --- | --- | --- |
| 8.1 | The ranking pages ship after launch | 10, P3 and P4 | A home page rarely ranks for an informational query like "daily site report format". The template and the "what is" guide are what Google ranks and assistants quote, and they are "days 1 to 21". With 10x, ship both at launch | High |
| 8.2 | English-only cost is never stated | 9, 10 | Omar's rule is English only, and that stands. But the plan should say plainly what it costs goal 2: Egyptian engineers search in Arabic (`research/competitors/g10`, `g21`). Put the cost in front of Omar once so the rule is a choice, not an accident | Medium |
| 8.3 | "Egypt" baked into the canonical sentence | 2.1 | The sentence is diffed in CI across every surface. When the Gulf page comes, every surface changes at once. Decide now whether the sentence says "Egypt" or "Egypt and the Gulf" later, and how the change rolls out | Medium |
| 8.4 | Empty directory profiles | 9.8 point 4 | Shared with the competitor file. A G2 page with zero reviews tells assistants "no customers". Wait until real reviews exist | Medium |
| 8.5 | Off-site plan is thin for the region | 9.8 | LinkedIn, Crunchbase and US directories. Missing: Egyptian engineering media and podcasts, the engineers' syndicate, university construction departments, Arabic YouTube. These are where an assistant would find a Cairo company mentioned | Medium |
| 8.6 | Evidence over-rated in places | 2.1, C11, 6.1 | Microsoft Advertising blog rated Strong; StatusCake one case rated Moderate; Aisch's 85% is NYT news readers, not B2B buyers (plan 4 source). The competitor file lists these. For Omar it matters because the doc uses them to overrule his taste (C6, C7) | Medium |

---

## 9. The document itself

| # | Weakness | Fix | Severity |
| --- | --- | --- | --- |
| 9.1 | Written for agents, not for Omar | "He skims... no invented labels" (home CLAUDE.md). Add a one-screen summary at the top in plain words: what the page is, the ten sections in one line each, the six questions for him, what ships first. Move the conflict table and evidence to an appendix | High |
| 9.2 | No picture of the page | The doc that "the build follows" has no sketch, no Paper frame, no reference screenshots. For a branding goal, words are not enough. Add a phone-length wireframe strip and one benchmark screenshot per section | High |
| 9.3 | Inconsistent budgets | Strategy: HTML under 150 KB. Taste synthesis (S3): HTML and main CSS under about 14.6 KB gzipped. Pick one and say why | Low |
| 9.4 | Brand file updates come after the build | O24 lists `brand/taste.md`, `FINAL.md`, `mascot-role.md` updates "with this strategy". If Omar's answers to section 4 change the ruling, the build swings. Get the answers, write them into the brand files, then build | Medium |
| 9.5 | No time-zone sanity on the sample day | "Dated today" plus "Sent 17:42" shows a future send to a morning visitor. The competitor file has it; Omar would call it a broken frame ("every drawing accurate; a broken frame is a bug") | Medium |

---

## 10. What I would keep (so it isn't lost in the rework)

- The sample-day record as gate zero, with the CI check.
- Still-first demos with the step list as both control and crawlable text.
- The merged section 5 (field list, PDF, Try-it in one place). It is the best idea in the doc.
- The honest launch posture: no invented proof, `CONFIRM` stays off.
- The demo chooser with "How did you hear about us?" and the AI option.
- Open FAQ, stable anchors, the entity record and the machine plumbing in PR A.
- The founding-company offer, if the founders commit.

---

## 11. Sources

Fetched for this file (4 Dec 2026):

- Granola home page: https://www.granola.ai/ (primary; structure, art tiles, 8 sections, product on photographic backgrounds).
- Ragged Edge, Granola brand case: https://raggededge.com/partnerships/granola (primary agency case; "findings" illustrations, hand-drawn logo, slab serif plus grotesque, co-founder handwriting script, "overly sanitised AI aesthetic"). Moderate as evidence of what world-class looks like; reference, not proof of conversion.
- NN/g, How Long Do Users Stay on Web Pages?: https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/ (Strong). "To gain several minutes of user attention, you must clearly communicate your value proposition within 10 seconds."

Internal (all under `/root/repos/klarable/`):

- `docs/landing/STRATEGY.md` (the target), `docs/landing/BRIEF.md` sections 6, 9, 10
- `docs/landing/synthesis/taste.md`; `docs/landing/research/taste/t1-omar-messages.md`, `t4-current-audit.md`, `g6-conflicts-decisions.md`
- `brand/taste.md` (2 Dec "character leads", supervotes, "Don't settle"), `brand/FINAL.md` (type: stock Plex, Klarable Sans shelved), `brand/handoff/copy/approved-copy.md` (verbatim lines, hero headline is Omar's pick)
- `docs/landing/plans/plan-4.md` (Aisch source), `docs/landing/synthesis/buyers.md` (36 job ads, 90.7%)
- `docs/landing/judging/strategy-red-team.md` (competitor red team; overlaps noted)

Limit: no live search this turn, and no Egyptian buyer heard. Taste points rest on Omar's recorded words; where only an agent reported his words, I said so.
