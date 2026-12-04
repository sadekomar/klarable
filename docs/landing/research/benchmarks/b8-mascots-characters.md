# B8. Character-led brands on the web: what the crew should do on klarable.com

Track: how character and mascot brands use their characters on their websites
(Duolingo, Grok Bot, Aave, Phantom, Family, Mailchimp, Headspace, Notion,
Discord, GitHub, plus Pixar's shorts as a storytelling model). When a
character makes a page clearer, when it steals focus, and when it costs a B2B
brand its credibility. Then what that means for the crew on klarable.com.

Date: 4 Dec 2026. Researcher: Claude session for Omar. Status: research, not
decisions. Builds on `brand/research/03-character-systems.md` and
`brand/research/09-grok-aave-bots.md` (read first; not repeated here).

---

## 0. The answer in twelve lines

1. **Every character brand we checked keeps the product, not the character,
   as the thing that explains.** Duolingo, Discord, Grok Bot, Family and
   GitHub all put a real headline in HTML text, and most put real product UI
   within the first screen. The characters frame, decorate or *act out* the
   product. None of them asks the character to explain what the company sells.
2. **The best model for Klarable is Grok Bot, not Family.** On grok.com the
   bots live inside the product window, each with a name, a job and a status
   line ("I found 7 receipts missing..."). xAI's own design essay says the
   avatar carries the state ("idle, thinking, working, waiting, blocked, or
   done") so the UI does not need a separate indicator. The character *is* the
   explanation. Klarable has the same shape: every site has a daily state
   (not started, in progress, sent, late, closed).
3. **Aave, the brand Omar named, no longer leads its homepage with the ghost.**
   Today aave.com leads with "The World's Savings App", phones and numbers.
   The ghost is the logo mark and a tiny avatar inside the app. Phantom uses
   its ghost as an inline glyph inside headlines ("Trading tools for [ghost]
   everyone"). Omar's own lean ("inline glyph beats the big hero") matches what
   these brands actually ship.
4. **Mailchimp and Notion, the two classic "illustrated SaaS" brands, have
   moved their homepages to product UI.** Freddie now appears only in the
   logo; Notion's homepage has no human characters at all. As they moved
   upmarket, the characters moved out of the hero.
5. **GitHub's mascot rules are the most direct guidance we found, and they
   are strict:** "Don't use mascots to explain, interrupt, or sell", "Don't use
   mascots for serious topics: money, security, sales, enterprise offerings,
   apologies". Yet GitHub still shows Mona in its homepage hero, small,
   peeking over a line, as a brand moment that does not carry the message.
6. **Research says characters help when they are part of the explanation and
   hurt when they are beside it.** A meta-analysis of 33 samples found that
   faces added *to the explanatory graphic* raise comprehension (d about 0.3).
   Studies of spokescharacters find better brand attitudes but worse recall
   of product facts when the character drifts from the message.
7. **Faces are attention magnets, so aim them.** People look at faces about
   16 times more than chance. In an eye-tracking study, a face looking *at the
   viewer* kept attention on itself; a face looking *toward the text* raised
   attention to the text and memory of the message. The crew should look at
   the headline, the product or the CTA, not at the visitor, most of the time.
8. **The most prominent thing on a page shapes its credibility most** (Fogg's
   prominence-interpretation theory, as summarised by NN/g). If four big
   toy-like blocks are the most prominent thing, a 55-year-old owner judges
   Klarable by them. Character-led is fine; character-*only* is the risk.
9. **Humanising a brand backfires when something goes wrong** (Journal of
   Marketing, 2013), and anthropomorphic helpers can make people feel less in
   control (Journal of Consumer Research, 2016). That backs the existing
   no-character zone and argues for a crew that reacts to facts, never
   instructs.
10. **Pixar's logic for a short: a beginning, a middle and an end, even in ten
    seconds; personality through motion, not dialogue; staging that makes one
    idea "completely and unmistakably clear".** The scroll page can be one
    working day told by the crew, with one big celebration (Sent at 17:42).
11. **Audit of the live klarable.com (4 Dec):** the crew is in about 9 of 10
    sections, flanks the hero with props the brand bans (cone, hard hat,
    sparkles), stands on the owner dashboard mock (FINAL.md says never), and
    replaces the founders' faces. The headline and the code (HTML text,
    reduced motion, SVG not an LCP candidate) are sound.
12. **Recommendation:** keep the crew as the lead, but move it *into* the
    product in the hero (the crew acts out "4 of 5 sites sent"), add the
    inline glyph to the H1, cut appearances to four or five earned moments,
    show the founders' real faces, and test with a five-second test on
    owner-like people before shipping.

---

## 1. Method and limits

- **The web search budget for this run was used up before this track
  started.** I could not run new searches. Instead I read primary sources by
  fetching known URLs directly, looked up peer-reviewed papers by DOI in
  Semantic Scholar and Crossref (record lookups, not search), and captured live
  homepages myself.
- **Live captures (primary, high strength).** On 4 Dec 2026 I loaded 13
  homepages in headless Chrome at 1440x900 and 390x844, scrolled each in about
  ten steps, screenshotted every step and read the headings from the DOM:
  duolingo.com, discord.com, grok.com/product/bot, aave.com, phantom.com,
  family.co, github.com, headspace.com, mailchimp.com, notion.com (text only),
  gusto.com, ollama.com and klarable.com. Screenshots are in the session
  scratchpad (`shots/*-d-*.png`, `sheet-*.png`), not committed.
- **Primary documents read in full or in part:** GitHub mascot guidelines,
  Mailchimp style guide and brand assets page, Aave brand page, xAI's
  "Designing Grok Bot" essay, Duolingo design blog posts (shape language,
  reshaping Duo, building character), Notion's campaign post, BUCK's Notion
  faces case, Figma's Headspace Ebb post, Discord's 2021 brand post,
  Microsoft's Mico retirement FAQ, NN/g articles on tone, animation, photos and
  first impressions, Stanford Web Credibility guidelines, Google Search
  Central image guidance, web.dev LCP.
- **Papers.** Where I could read the abstract, I say so. Where I could only
  confirm the title and venue (abstract withheld by the publisher), I mark the
  finding "abstract not read" and rate it lower. I have not invented any
  numbers.
- **Not done:** no Wayback Machine (so "Mailchimp/Notion used to lead with
  illustration" rests on memory and is marked so); no Arabic-language sources;
  no user testing.

**Evidence scale used below.** High: meta-analysis, official guideline or a
live page I captured. Medium: a single controlled study, or a company's own
account of its design. Low: trade press, my memory, or my inference.

---

## 2. What research says about characters, attention and trust

| # | Finding | Source | Strength | What it means for the crew |
|---|---|---|---|---|
| R1 | Adding anthropomorphic faces and pleasant colours to *explanatory graphics* improved retention (d = 0.39), comprehension (d = 0.32) and transfer (d = 0.33); intrinsic motivation up (d = 0.26); perceived difficulty down. 33 samples, N = 2,924. Effects on motivation larger for children than adults. | Brom, Stárková & D'Mello 2018, *Educational Research Review*, doi:10.1016/j.edurev.2018.09.004 (abstract read) | High | A face helps when it sits *on the thing being explained* (the site, the report, the state). It is not evidence for faces beside the explanation. |
| R2 | On-screen pedagogical agents have a small but significant effect on learning; bigger for school children than for adults; agents that use on-screen text beat agents that narrate. 43 studies, 3,088 people. | Schroeder, Adesope & Gilbert 2013, *J. Educational Computing Research*, doi:10.2190/EC.49.1.a (abstract read) | High | Adults gain little from a "guide" character. A silent crew plus plain text is the right split. |
| R3 | Interesting but irrelevant additions ("seductive details") hurt learning. | Harp & Mayer 1998, *J. Educational Psychology*; Rey 2012 meta-analysis, *Educational Research Review* (titles and venues confirmed, abstracts not read) | Medium | Props and characters that do not carry the message cost attention. Sparkles, cones and lightning bolts around the H1 are seductive details. |
| R4 | Spokescharacters produce more favourable brand attitudes, "even when brand attribute recall is affected adversely by deviations from the primary message". Character relevance was a tested factor. | Garretson & Burton 2005, *Journal of Marketing* 69(4), doi:10.1509/jmkg.2005.69.4.118 (abstract read) | Medium | The crew can make people like Klarable more while making them remember *less* about what it does, unless it acts out the message itself. |
| R5 | Faces and text draw the eye 16.6 and 11.1 times more than size-matched regions, and people find it hard not to look at faces even when told to. | Cerf, Frady & Koch 2009, *Journal of Vision*, doi:10.1167/9.12.10 (abstract read) | High | Every crew face on screen competes with the headline. Fewer faces, placed with intent. |
| R6 | In banner ads, a face with *averted* gaze toward the content raised attention to the text and product and improved memory of brand and message; a face with *mutual* gaze kept attention on the face and weakened the memory gain. | Sajjacholapunt & Ball 2014, *Frontiers in Psychology*, doi:10.3389/fpsyg.2014.00166 (abstract read) | Medium | At rest, the crew should look at the headline, the product card or the CTA. Cursor-following (mutual gaze) is a delight trick, not a resting state. |
| R7 | Brand humanisation helps attitudes in good times, but anthropomorphised brands are judged *more harshly* than non-humanised ones after negative publicity, for people who see personality as fixed; only compensation (not apology or denial) repairs it for them. | Puzakova, Kwak & Rocereto 2013, *Journal of Marketing* 77(3), doi:10.1509/jm.11.0510 (abstract read) | Medium | Backs the no-character zone: no crew on errors, money, safety, data loss, or anything a disputed report might show. |
| R8 | Across six experiments, people enjoyed a game less when helped by a humanlike helper than by a mindless one, because the humanlike helper reduced their sense of autonomy. | Kim, Chen & Zhang 2016, *Journal of Consumer Research* 43(2), doi:10.1093/jcr/ucw016 (abstract read) | Medium | A crew member that tells the visitor or the engineer what to do ("Let me help you!") is the wrong role. React to facts; never coach. This matches mascot-role.md ("never speaks"). |
| R9 | Viewing cute images (baby animals) made people perform focused tasks more carefully and narrowed attention. | Nittono et al. 2012, *PLOS ONE*, doi:10.1371/journal.pone.0046362 (read); Sherman, Haidt & Coan 2009, *Emotion* (title confirmed) | Medium | Cute does not automatically make people careless or unserious. The risk to credibility comes from *where* and *how big*, not from charm itself. |
| R10 | More baby-schema features (big head, big eyes, round face) raise cuteness ratings and the urge to care for the face. | Glocker et al. 2009, *Ethology*, doi:10.1111/j.1439-0310.2008.01603.x (abstract read) | High | Cuteness is a dial. Each step toward baby proportions also reads younger and less authoritative (see 03-character-systems §1.3). |
| R11 | People judge brands like people, on warmth (intentions) and competence (ability), and these drive different emotions and purchase behaviour. | Kervyn, Fiske & Malone 2012, *J. Consumer Psychology*, doi:10.1016/j.jcps.2011.09.006 (abstract read); Fiske, Cuddy & Glick 2007, *Trends in Cognitive Sciences* (title confirmed) | High | The crew is a warmth asset. Competence has to come from elsewhere on the page: the product, the PDF, the founders, plain numbers. |
| R12 | Non-profits are seen as warm and for-profits as competent; competence matters for willingness to buy. | Aaker, Vohs & Mogilner 2010, *J. Consumer Research* 37(2) (title and venue confirmed; abstract not read; summary from memory) | Low to medium | A very warm, cute page risks being read as "nice but small". Pair warmth with visible competence cues. |
| R13 | In a tone study across four industries, a funny, casual auto-insurance page was friendlier but *less* trustworthy (by 0.3 on a 5-point scale); "Humor is extremely risky". Casual, conversational, moderately enthusiastic tones did best overall. Trust explained about 52% of willingness to recommend; friendliness added about 8%. | NN/g, "The Impact of Tone of Voice on Users' Brand Perception" (read) | Medium (US sample, copy not art) | Friendliness is worth far less than trust. The crew should add warmth without making the page *jokey*. |
| R14 | People judge a site's visual appeal within about 50 ms and rarely change their mind; the more prominent an element, the more it drives overall credibility, for better or worse. | NN/g, "First Impressions Matter" (read), citing Lindgaard et al. 2006 and Fogg's prominence-interpretation theory | High | Whatever is biggest in the hero *is* the first impression. |
| R15 | "Design your site so it looks professional (or is appropriate for your purpose)" and "Show that honest and trustworthy people stand behind your site". | Stanford Web Credibility guidelines (read) | High | Craft is credibility; and founders need real faces, not mascots. |
| R16 | Decorative "feel-good" images are ignored in eye-tracking; information-carrying images are studied. | NN/g, "Photos as Web Content" (read) | High | A crew that carries information (site states) gets looked at for the right reason. |
| R17 | Animation helps as feedback and to show a state change; "gratuitous animations distract and annoy", and too many simultaneous animations overwhelm. | NN/g, "The Role of Animation and Motion in UX" (read) | High | One moving thing at a time, and each motion should mean a state change. |

**Read-across.** The research does not say "no characters in B2B". It says:
a character earns its place by being part of the explanation, it is a warmth
asset that must be balanced by competence, it pulls the eye so it must point
the eye somewhere useful, and it should step aside when things go wrong.

---

## 3. Case teardowns: what each brand's website actually does

Each case: what the live page shows (my capture, 4 Dec 2026, unless noted),
the character's job, and the lesson.

### 3.1 Grok Bot (grok.com/product/bot): the character carries the state

- **Hero.** H1 "AI teammates that get work done." (HTML text, left), sub on
  the right, "Download" and "Get a demo". Directly under it, a large app window
  with the bot roster: Launch Bot (teal circle), Data Bot (purple tilted
  square), Media Bot (pink flower), then Design, Copy and Expense Bots, each
  with a one-line status ("I found 7 receipts missing fro..."). A chat shows
  Launch Bot catching a real-sounding mistake (battery life "moved to 40 hours
  this week, but the product page... still say 32").
- **Below.** A cast line-up of about ten bots in a row ("Work with Bots like
  teammates.") is the one place the characters appear as pure brand. Then six
  feature cards, each a product mock with states ("Working", "Thinking",
  "Saved to memory", "Needs a yes"), a business section with before/after
  numbers ("Before: 3 days to send a quote. After: Under 3 minutes."), a jobs
  gallery of named bots, and security.
- **The essay** ("Designing Grok Bot", read): the roster "only works if it can
  be scanned quickly"; a Bot should be recognisable "almost peripherally"; one
  construction, "simple shapes and expressive eyes", with "controlled
  variations and accessories". On state: "A Bot may be idle, thinking,
  working, waiting, blocked, or done... We could have represented each state
  with a separate indicator, but that would have added another layer of UI".
  "At rest, the Bot is calm and slightly curious." The team rejected
  watercolour and clay because they "carried too much detail at sidebar
  scale".
- **Note vs. file 09.** File 09 recorded an inline bot glyph in the H1 ("Meet
  [bot] Grok Bot") on 30 Nov. On 4 Dec the H1 is plain text with no glyph.
  Pages change; the glyph was a launch-week treatment.
- **Lesson.** The characters are everywhere and nothing about them is
  decorative: each one is a product object with a job and a status. This is
  the closest match to Klarable, where every site has a daily state.
  **Evidence: High** (live page plus the designers' own essay).

### 3.2 Aave (aave.com): the ghost steps back, numbers lead

- **Hero.** "Aave App" label with the ghost app icon, H1 "The World's Savings
  App", sub "Get paid every second with global rates and Balance Protection.",
  "Download Now". Three phones with balances ("$9,847.31", "Earning 7.25%").
  The ghost appears as a small avatar in the corner of the phone UI.
- **Below.** Network numbers ("$1.6B Net deposits", "2.5M+ Users", "2017
  Founded"), the pro app, markets, a builder section with 3D cubes carrying
  the ghost mark, "Trusted by Default" with "6+ Years", "$3.46T", "SOC 2 Type
  2", an FAQ.
- **Brand page** (read): the ghost is "the Ghost Logomark", "at the heart of
  Aave's visual identity". Don'ts include "Presenting the ghost with negative
  emotions", "Cropping the mark. Especially in a creepy way", and gradients or
  shadows on the mark. No mention of a mascot named Ronnie on the current page
  (file 09 cited the brand kit on GitHub for the name).
- **Lesson.** The brand Omar pointed at runs its character as a *logo and
  product detail* on its main site. Its playful 3D ghost work (Lirona's
  "Ghostly" system, file 09) lives in campaigns, careers and events. On a page
  that must earn trust with money, the ghost is small.
  **Evidence: High** (live page, brand page).

### 3.3 Phantom (phantom.com): the character as a typographic glyph

- **Hero.** A dark card with ribbon art, "Your home for trading crypto,
  predictions, perps, and more", "Download Phantom".
- **Section headings use the ghost as a word-sized glyph:** "Trading tools
  for [ghost] everyone", "Spend, Send, & [ghost] Save", "Controlled by you,
  secured [ghost] by us", "Download [ghost] Phantom." Cards below are product
  UI and 3D objects; the ghost shows up once more in a help chat ("Need help?
  Sure!").
- **Agency case** (Bakken & Bæck, read): for Phantom Cash, a brief for
  "something more expressive than the core brand", answered with "graphic
  stickers and 3D illustration paired with playful motion". The expressive
  layer is scoped, not the default.
- **Lesson.** The inline glyph makes the character part of the sentence. It
  is impossible to miss, costs no layout space, and never competes with the
  message because it *is* inside the message. This matches Omar's lean
  ("inline glyph beats the big hero", taste.md 30 Nov).
  **Evidence: High** (live page).

### 3.4 Family (family.co): the composition klarable.com copied

- **Hero.** Centred H1 "Your favorite crypto wallet.", one line of sub,
  "Download on iOS" and "Watch the Video". Left: one large blue character in a
  flower shape with legs. Right: a cluster of smaller characters and objects
  (coins, a padlock, a magnifier, a cat sticker, a check). No product UI in the
  first screen.
- **Below.** Product cards from the second screen on ("Explore Ethereum in a
  whole new way."), phones, feature lists. The characters return once, in the
  security section ("Relentless protection. Restful ease."), with the blue
  character calm and eyes closed beside a padlock.
- **Mobile.** The characters shrink to a row of four 48 px icons above the H1.
- **Context.** Family was a consumer iOS wallet for crypto enthusiasts, and
  Aave Labs shut it down in February 2026 (file 03 §4.1). It was a
  design-community darling, not a B2B sale.
- **Lesson.** Flanking works when the headline alone says what the product is
  and the audience is already sold on the category. Family shrinks the cast on
  mobile and uses a character once later, at an emotional beat. Klarable
  borrowed the flank but not the restraint.
  **Evidence: High** (live page).

### 3.5 Duolingo (duolingo.com): the cast is the product

- **Hero.** A cluster of Duo and the World Characters falling out of a phone,
  H1 "The most fun way to learn languages, chess, and more!", "Get started".
  Then "free. fun. effective.", "backed by science", "stay motivated" (which
  says plainly "reminders from our friendly mascot, Duo the owl"),
  "personalized learning", "learn anytime, anywhere", Super Duolingo, the
  English Test, and a footer where Duo sits in a phone among coins and gems.
- **Why it works for them** (Duolingo blog, read): characters appear in "the
  majority of our exercises" and "speak" the sentences; "Duo is the most
  important visual aspect of our brand"; the humans "had to resemble Duo".
  The art style uses "the fewest details needed to get the point across",
  because "Our failure becomes our learners' failure."
- **Lesson.** Duolingo can lead with characters because the characters are
  literally what you meet in the product, and the buyer is the user, often
  young. Klarable's buyer is a 45 to 65 year old owner who will not meet the
  crew every day. The transferable part is the discipline (fewest shapes, one
  construction, characters that do the product's job), not the volume.
  **Evidence: High** (live page, design blog).

### 3.6 Discord (discord.com): characters frame the product

- **Hero.** H1 "GROUP CHAT THAT'S ALL FUN & GAMES", a paragraph that says what
  Discord is, and a large monitor and phone showing the real app, with Wumpus,
  a robot and two human characters standing *around the devices*.
- **Below.** Each section is a product card in a rounded frame; characters
  peek over the frame's edge or float in the space beside it. The final
  screen, "YOU CAN'T SCROLL ANYMORE. BETTER GO CHAT.", is the one place the
  full cast lines up, as a sign-off.
- **Brand post** (2021, read): Wumpus and Nelly "still around"; characters "in
  2D or 3D, that feel unusual"; goal: stay playful while feeling welcoming.
- **Lesson.** The pattern is *product in the middle, characters at its
  edges*, and *full cast only at the end*. Wumpus never covers the UI.
  **Evidence: High** (live page).

### 3.7 GitHub (github.com): rules that say no, and a mascot that still peeks

- **Hero.** H1 "Software still starts with you", email field, "Sign up for
  GitHub". Under the CTA, Mona (the Octocat) peeks over a coloured line, about
  60 px tall, with a few pixel confetti squares. Further down, Mona appears
  twice more as a small pixel-art cameo in a grid. Everything else is product
  UI, numbers ("224M+ developers"), customer stories and logos.
- **Mascot guidelines** (brand.github.com, read): "When using mascots in brand
  applications, less is more." "Don't use mascots as logos." "Don't use
  mascots to explain, interrupt, or sell." "Mascots shouldn't interrupt a
  users user flow." "Don't use mascots in sales, customer support or
  training." "Don't use mascots for serious topics: Money, security, sales,
  enterprise offerings, apologies, politics or crises." Do: "use mascots with
  our community", "internally", "to inspire and entertain". All public use
  must be approved by the Brand & Marketing Design team.
- **Lesson.** GitHub separates two jobs. The page sells with words and
  product; the mascot adds warmth at a size that cannot be mistaken for the
  message. GitHub's own rule set is stricter than what Omar wants for
  Klarable, which is worth knowing: a world-class B2B brand with a beloved
  mascot chose not to let it sell.
  **Evidence: High** (live page, official guideline).

### 3.8 Mailchimp (mailchimp.com): the character retreats as the brand moves upmarket

- **Live page.** Now branded "Intuit Mailchimp". H1 "Turn ideas into emails &
  SMS that connect", product dashboards, a personalisation questionnaire,
  pricing cards, "4.5-star rating based on 33,000+ reviews", "11 million
  businesses", customer logos. Freddie appears only inside the logo lockup.
- **Style guide** (read): "While our icon contains a visual representation of
  a chimp, Freddie, we never personify him. That means we don't write in his
  voice, and we never create content from his perspective." Brand assets:
  "We always pair our company name with the Freddie icon." "Freddie's always
  winking because he has a great attitude."
- **Memory, not verified this run:** around 2018 to 2021 Mailchimp's site was
  famous for Collins' odd, expressive illustrations and Freddie moments (the
  "high five" after a send). I could not check this without an archive.
- **Lesson.** The never-personify rule is the part that lasted. Big, playful
  character moments survived in the product (the send moment), not on the
  sales page. **Evidence: High** for today, **Low** for the history.

### 3.9 Headspace (headspace.com): faces as a soft system, in a warm category

- **Hero (on 4 Dec, a Cyber Monday sale):** H1 "50% off a year of
  Headspace", a big orange circle with closed happy eyes holding a "50% OFF"
  tag. Below: an intent selector ("What kind of headspace are you looking
  for?") with small face icons, a proof heading surrounded by floating
  coloured faces ("Members are enjoying happier and healthier lives"), a
  marquee "find some headspace" with pairs of eyes between the words, a
  library with "Meet Ebb", an FAQ.
- **Ebb** (Figma blog, read): a "friendly blob" designed to be "not quite human
  but human-adjacent"; "You want to feel like it's listening, but not too
  happy", because members bring heavy feelings; tested with users so they knew
  it was AI.
- **Lesson.** Headspace uses faces as a *texture* (eyes in a marquee, faces
  around a proof line) rather than as one hero creature, and it tunes
  expression down for serious moments. Note, though: in its B2B section
  ("Trusted by thousands of employers...") the faces give way to a blue band
  of client logos. Even Headspace switches register for the buyer.
  **Evidence: High** (live page), **Medium** (Ebb post).

### 3.10 Notion (notion.com): illustration out of the hero, faces into the product

- **Live page** (text and image names, read): H1 "A shared brain for your team
  and agents.", product windows, agent logos, "The smartest teams already work
  this way" with customer logos. No human characters or mascots.
- **Notion's campaign post** (read): "From its earliest days, Notion's brand
  has been illustration-driven, with smart, whimsy storytelling"; Roman
  Muradov: "People started telling me they got into Notion primarily because
  they loved the illustrations." BUCK's Notion Faces case (read): every
  component hand-drawn by Muradov and BUCK illustrators, used for *user
  avatars* in the product, Marketplace, Mail and Calendar.
- **Lesson.** Notion's characters now live where users meet them (avatars,
  empty states, campaigns). Its sales page is product and proof. The
  illustration made people love the brand; the homepage still had to say
  what the product does. **Evidence: High** (live page, own posts).

### 3.11 Two controls with no character on the page

- **Gusto** (gusto.com): "Hire, pay, and grow like a pro." over a product
  window, "500,000+ businesses run on Gusto." with real photos, product cards,
  some flat spot illustrations in the CTA band. File 03 noted a possible 2026
  "Penny" mascot in Gusto's credits; there is no mascot on the homepage.
- **Ollama** (ollama.com): the llama is only the top-left logo. The whole page
  is one sentence, one button, three numbers and twelve logos. A beloved
  mascot does nothing on the sales page.

### 3.12 Pixar's shorts: the logic, not the look

- **Luxo Jr. (1986)** (Wikipedia, citing David Price, *The Pixar Touch*, pp.
  90 to 91): the lamps are "faceless and wordless"; Lasseter showed joy or
  shame through small cues like how fast the child hops and how it carries its
  head; he kept a plain black background and no camera move "so he could focus
  on emotion". The film runs two minutes. Raoul Servais told him: "No matter
  how short it is, it should have a beginning, a middle, and an end... You can
  tell a story in ten seconds." The hopping lamp became Pixar's logo
  animation.
- **The animation principles** (Johnston and Thomas, *The Illusion of Life*,
  1981, via Wikipedia's summary, read): **Staging** is "the presentation of any
  idea so that it is completely and unmistakably clear"; **Appeal** is the
  cartoon equivalent of an actor's charisma; **Anticipation** prepares the
  audience for an action. Lasseter's 1987 SIGGRAPH paper applied these to
  computer animation (could not fetch; ACM blocked).
- **Pixar's "22 rules" (Emma Coats, 2011)**, from memory, could not fetch: the
  best known is the story spine, "Once upon a time there was ___. Every day,
  ___. One day ___. Because of that, ___. Because of that, ___. Until finally
  ___." **Evidence: Low** for the exact wording.
- **Lesson.** A character with no words can carry a story if the staging is
  simple and the motion is specific. The background is quiet so the one action
  reads. That is the opposite of a hero full of sparkles and props.

---

## 4. Six ways to place a character on a web page

From the cases above. Ranked by how much they help a stranger understand the
product.

| Placement | Example | Helps clarity? | Steals focus? | Fit for Klarable |
|---|---|---|---|---|
| **A. Inside the product, carrying state** | Grok Bot roster with status lines; Aave ghost avatar in the app | **Yes, directly.** The character *is* the information (R1, R16) | Low, because looking at it means reading the product | **Best.** Each site's block shows that site's daily state |
| **B. Inline glyph in a headline** | Phantom section heads; Grok launch H1 | Neutral to slightly positive: brand recall without layout cost | Very low; read as part of the sentence | **Strong.** Omar already prefers it. One glyph in the H1, at cap height, eyes looking at the next word |
| **C. Framing the product** | Discord characters around the devices; GitHub Mona peeking over a line | Neutral; the product carries meaning | Low to medium, depending on size and gaze | **Good** for one or two sections |
| **D. Story protagonist across the scroll** | Duolingo's cast in each section; Pixar shorts | Yes, if each beat is a product beat | Medium; needs strict staging | **Good**, if the story is the working day and the crew only reacts to facts |
| **E. Flanking the headline** | Family; klarable.com today | No; the character is beside the message (R4) | **High**: two big faces either side of the H1 (R5, R14) | **Risky for B2B.** Works for Family because the H1 alone is clear and the buyer is a fan |
| **F. Cast line-up or sign-off** | Discord's last screen; Grok's ten-bot row | No, pure brand | Low, because it comes after the message | **Good** once, at the end ("Meet the crew.") |

Two cross-cutting rules come out of every case:

1. **Words and product carry the message; the character carries the
   feeling.** No site we checked asked a character to explain the product.
2. **The cast appears in full once.** Everywhere else it is one character, at
   a beat that means something.

---

## 5. When characters hurt B2B credibility

Combining the research (section 2), GitHub's rules, and the cases:

1. **When the character is the biggest thing in the first screen and the
   product is absent.** Prominence drives credibility (R14). For a buyer who
   has never heard of Klarable, a hero of toys says "app for kids" or "crypto
   startup" before the headline is read. (Family gets away with it because
   its users were crypto fans; Duolingo because its buyer is the learner.)
2. **When it stands on money, data or serious screens.** GitHub bans mascots
   near "money, security, sales, enterprise offerings, apologies". Puzakova
   (R7) shows humanised brands are punished harder when things go wrong.
   Klarable's FINAL.md already says never on the owner dashboard, money,
   contracts, safety, errors.
3. **When it replaces people.** Stanford's guideline 4: "Show that honest and
   trustworthy people stand behind your site". A mascot in place of a
   founder's photo removes the strongest trust cue a new company has (see also
   `c3-trust-zero-customers.md` §1 point 4).
4. **When it coaches or speaks.** Anthropomorphic helpers reduce felt autonomy
   (R8); Clippy failed on social behaviour, not looks (Nass: "He is utterly
   clueless and oblivious to the appropriate ways to treat people", Gizmodo,
   read). Mailchimp never personifies Freddie. A speech bubble on a B2B page
   is the riskiest single move.
5. **When it is jokey.** Humour lowered trust in NN/g's insurance sample
   (R13). Klarable's humour belongs to copy about the problem (the concrete
   truck at noon), never to the crew clowning.
6. **When there are many at once.** Each face is an attention magnet (R5);
   NN/g calls many simultaneous animations overwhelming (R17); canon test 7
   calls "a wall of faces" surveillance.
7. **When it does no job.** Microsoft moved Mico out of Copilot Voice to Learn
   Live, "where the character works as a tutor with real-time animation and
   voice" (Microsoft FAQ, read). A character with no job gets cut; one with a
   job survives.
8. **When it is surrounded by category clichés.** Hard hats, cones, sparkles
   and lightning bolts make a crafted character look like clip art, and they
   are on Klarable's own banned list (`brand/discovery/insights.md`, "Clichés
   we will avoid").

And when characters **help** B2B credibility:

- When they show craft. A character drawn with a strict construction, moving
  with specific, physical timing, is proof of care. Stanford's guideline 6 and
  Fogg's "design look" finding (46.1% of comments, cited in c3) make craft the
  main trust cue for a stranger.
- When they make an abstract product concrete. A site's day is invisible to
  the owner; a block that is "laid" when the report arrives turns that into
  something he can see in two seconds.
- When they are memorable in a category with no characters
  (`insights.md`: "Nobody in construction software uses characters").

---

## 6. Pixar logic for a scroll page

Applying section 3.12 to the Klarable page:

1. **One story, one protagonist, one day.** The story spine, filled in for
   the owner:
   - *Every day*, the owner chases his sites by phone after dark.
   - *One day*, each site engineer fills the report on his phone as the day
     goes.
   - *Because of that*, the report arrives before he leaves site, at 17:42.
   - *Because of that*, the owner sees every site on one screen by evening,
     and a PDF lands in his email.
   - *Until finally*, he stops calling. Before anyone asks.
   The crew is the site's day made visible: blocks laid one by one, the Sky
   block (today) last.
2. **Beginning, middle, end in the hero itself.** Servais's ten-second story:
   a short loop in the hero (about 6 to 8 s, then rest) where reports arrive
   and blocks settle, one site stays late, the crew turns to look at it. Ends
   settled and still. No endless loop.
3. **Staging: one idea per screen, quiet background.** Lasseter used black and
   no camera move. Klarable's version: white ground, the product card, one
   crew action. No props orbiting the headline.
4. **Personality through motion, not faces or words.** The crew is mouthless
   and silent already. Use timing: lowered into place, small settle, one
   anticipation squash before the big Sent bounce. The rule "only the crew
   bounces" (FINAL.md) is right.
5. **Save the big emotion for the big beat.** taste.md: "big moment needs more
   celebration". One big celebration on the page: Sent at 17:42. Everything
   else is small.
6. **End on rest.** The finale can be the site closed for the night: crew
   asleep (slit eyes), the wall built, the CTA under it. A quiet ending is
   more grown-up than a cheering line-up.

---

## 7. Audit of the live klarable.com against this research

Captured 4 Dec 2026, desktop and mobile. Code read in
`apps/website/src/components/v2/*` and `crew3/stage.tsx`.

**What is right**

- The H1 says exactly what the product does: "Every site's daily report, on
  your phone by evening." It is HTML text, so it is the LCP element and is
  indexable. (web.dev: inline `<svg>` is not an LCP candidate, so the SVG
  crew does not slow LCP.)
- The crew respects `prefers-reduced-motion` (`stage.tsx` line 108) and has
  `role="img"` with an `aria-label`.
- The crew is mouthless and silent; no speech bubbles.
- Product mocks (owner board, phone steps, PDF) carry the message from the
  second screen on.

**What to fix** (most important first)

1. **The hero has no product.** At 1440x900 the first screen is the H1 plus
   two large crew groups (left block about 230 px; right group about 220 px
   wide) and 20 or so orbiting props. On mobile, a 250 px crew row sits above
   the H1. No phone, no report, no site board is visible until the second
   screen. By prominence-interpretation (R14), the crew is the first
   impression. Grok Bot, Discord, Aave, GitHub and Gusto all show product or
   numbers in the first screen; only Family does not.
2. **Banned clichés in the hero.** `hero.tsx` places `hardhat`, `cone`,
   `sparkle` (several), `bolt`, `trowel` and `brick` props around the crew.
   `insights.md` lists "Hard hats, cranes, cones... sparkles" as clichés to
   avoid, and canon test 3 ("Ours") is weakened by them. They are also
   seductive details (R3).
3. **The crew stands on the owner dashboard.** In the "Before anyone asks."
   section, a red block (`owner.tsx`, "Chaser, who looks after late sites")
   sits on top of the owner's phone and board mock. FINAL.md: "Never on the
   owner dashboard". taste.md's 2 Dec override lets the crew lead the
   *website*; it does not lift the dashboard rule. Needs Omar's call.
4. **The founders are blocks, not people.** "Built one day at a time." shows
   Omar and Mohammed as a blue and a yellow block (`rest.tsx` line 175). This
   removes the strongest trust cue a zero-customer company has (R15, c3).
   Use real photos; a crew block may stand beside them, small.
5. **The crew is in about 9 of 10 sections** (hero, owner, try, PDF, how it
   starts with three blocks, FAQ, details, founders, finale). mascot-role.md
   says "one small block per screen, only at real moments"; GitHub says "less
   is more". Several appearances do no job (FAQ, how it starts, details). A
   crew block also sits next to the FAQ whose first answer is the price, which
   GitHub's rule (no mascots near money) would forbid.
6. **The crew watches the cursor at rest.** Mutual gaze holds attention on the
   face and weakens message memory (R6). At rest, the eyes should point at the
   H1, the product card or the CTA. Cursor-follow can stay as a hover reward
   when the pointer is near the crew.
7. **The crew's roles are invisible.** The code gives each member a job
   (Closer sends the report, Chaser looks after late sites, Counter counts
   people, Planner writes tomorrow's plan), but only in `aria-label`s. A
   sighted visitor cannot learn them, so the crew reads as decoration (R16)
   instead of as the report's parts. Either make each role visible by tying a
   member to a report part on screen, or drop the names. Also, "Chaser" works
   against the platform ("rules out... chase-the-worker features") and
   insight 5 (fear of surveillance); worth renaming if roles go public.
8. **Many things move at once on load.** Four crew members drop in one after
   another, then about 20 props pop in with staggered delays (420 to 1100 ms).
   NN/g: too many simultaneous animations overwhelm (R17). FINAL.md's motion
   rule is "lowered into place and settle level".

---

## 8. Recommendations for the Klarable page

These assume Omar's 2 Dec direction stands: the character leads the website.
The aim is to keep the crew as the lead *and* have a stranger understand the
product in five seconds.

### 8.1 The hero: the crew acts out the product

Recommended composition (desktop):

- **Left:** H1 in HTML text with **one inline crew glyph at cap height**
  (Phantom pattern; Omar's lean). Example: "Every site's daily report, on your
  phone by evening." with a single block set as a glyph before "daily report",
  eyes looking right toward the words. Sub line, "Book a 30-minute demo", "See
  a sample report", the 30-minute line.
- **Right (or below on mobile):** one product card, the owner's evening view,
  large: "Today, Wed 2 Dec. 4 of 5 sites sent." Each site row has a crew block
  as its status avatar (Grok Bot pattern): sent = settled, pleased; in
  progress = focused; late = waiting (flat slit eyes, leaning); site closed
  (weekend) = asleep. Timestamps in Plex Mono (16:58, 17:20, 17:42).
- **The ten-second story** (Servais): on load, reports arrive one at a time,
  each block is lowered into its row and settles; the last (17:42, Sky block,
  today) gets the one small celebration; then all the crew glance at the late
  site; then stillness. Under 8 s, once, then idle blinks only. Reduced motion
  shows the end state.
- **Why this works:** the crew is still the most alive and memorable thing in
  the hero, so it leads. But everything it does is the product's job, so
  watching the crew *is* reading the product (R1, R16; xAI's "the avatar now
  shows what the Bot is doing"). It obeys the dashboard rule in spirit: the
  crew are status avatars for sites, not faces on numbers. **Omar should
  confirm** that crew-as-site-avatars on an owner view is acceptable under
  FINAL.md.
- **Drop all orbiting props.** If the hero needs texture, use the masonry wall
  (the brand's own device) under the card, with the Sky block = today.

Fallback if Omar wants to keep the Family flank: halve the crew size, remove
props, put a real product card under the H1 within the first screen, and set
the crew's resting gaze on the H1.

**Mobile:** H1 first, the glyph inside it, then the product card with small
avatars (about 28 to 36 px blocks). No 250 px crew row above the H1. Family
and GitHub both shrink their characters on mobile.

### 8.2 A crew budget for the whole page

| Section | Crew? | Job |
|---|---|---|
| Hero | Yes: glyph in H1 + site avatars in the card | Shows site states; the ten-second story |
| The day (People, Delays, Sent) | One block, only at 17:42 Sent | **The one big celebration on the page** (taste supervote) |
| Owner board ("Before anyone asks.") | Only as site-status avatars inside the board, if Omar agrees; otherwise none | State, not decoration |
| Try it (4 steps) | One small block reacts when the visitor presses Send | Feedback (NN/g: animation as feedback) |
| PDF | **No** | It is a document a client may see |
| How it starts | No | Words and three steps do the job |
| Questions (price, data) | **No** | Money and data: no-character zone |
| Made for real sites | No | Real photos and product |
| Founders | **Real photos**; one small block beside them at most | People are the trust cue |
| Finale | Yes: the full crew, once, as the sign-off ("Meet the crew." or the site asleep for the night) | Brand moment after the message (Discord, Grok pattern) |

That is four or five crew moments instead of nine, each tied to a state.

### 8.3 Motion and gaze rules for the web crew

1. Resting gaze points at the H1, the product card or the CTA (R6). Cursor
   tracking only when the pointer is within about 200 px of the crew, and it
   returns to the content when the pointer leaves.
2. One crew action on screen at a time (R17). Section entrances trigger once,
   on scroll into view, and never loop.
3. Motion means a state change: lowered and settled (sent), lean and slit eyes
   (waiting), slow blink (idle), slit eyes (asleep). No idle fidgeting near
   text the visitor is reading (03-character-systems §3.2).
4. One big celebration on the page, at Sent. Everything else is a nod.
5. Keep `prefers-reduced-motion` showing the end state of each beat.

### 8.4 Clarity, SEO and AI-assistant readiness

The crew adds nothing that a search engine or an assistant can read, so the
page must not depend on it:

- Every claim lives in HTML text near the visual it describes (Google image
  guidance: "make sure images are placed near relevant text"). Never put a
  claim only inside an SVG or canvas.
- Decorative crew instances: `aria-hidden`. Crew instances that carry state
  (site avatars): a text label beside them ("Sent 17:42", "Not sent yet"),
  which is better than an `aria-label` alone.
- Organization schema and the OG image use the wordmark and the product, not
  the crew (FINAL.md: the mascot is never the logo; Google advises against
  generic logo-like images as preferred images).
- Inline SVG crew is not an LCP candidate (web.dev), so keep the H1 as the
  LCP element and load the crew engine after first paint.

### 8.5 Tests to run before shipping (cheap, no customers needed)

1. **Five-second test**, two variants (current flank vs. crew-in-product
   hero), 10 to 15 owner-like people from Mohammed's network (contracting
   owners, PMs, site engineers in Egypt). Ask: "What does this company sell?"
   and "Who is it for?". Target: at least 8 in 10 say "daily site reports" or
   close to it. Ask also: "How serious does this company look, 1 to 7?"
2. **Preference with reason**, same people: which hero would you show your
   partner? Record the words they use ("toy", "game", "serious", "clear").
3. **First-click test** on the full page: where do you click to see what you
   would get? Expect "See a sample report" or the product card, not the crew.
4. Run the same tests on mobile screenshots, since most owners will meet the
   site on a phone link from WhatsApp.

These follow NN/g's screen-timeout method (50 ms to 5 s exposure) cited in
"First Impressions Matter".

---

## 9. Conflicts to put in front of Omar

1. **Website override vs. FINAL.md.** taste.md (2 Dec) says "the character
   leads the website", overriding mascot-role.md for the hero. It does not say
   the dashboard rule is lifted, yet the live owner section puts a block on
   the dashboard mock. Decide: are crew blocks allowed as *site-status
   avatars* inside an owner view? (My recommendation: yes, as state only,
   never on numbers.)
2. **GitHub's "don't use mascots to sell" vs. a character-led sales page.**
   The best-run mascot programme we found would not let its mascot lead a
   sales page. Klarable can still lead with the crew if the crew *is* the
   product's state (Grok Bot), which neither GitHub nor Family does.
3. **"Professional first, playful second" (30 Nov) vs. "character leads the
   website" (2 Dec).** Both can hold with the hero in 8.1: the identity and the
   product lead the meaning; the crew leads the feeling.
4. **Founders as blocks.** Recommend real photos (c3 agrees).
5. **Crew names.** "Chaser" reads against the brand's anti-surveillance
   stance. Rename if names go public, or keep names internal.

---

## Sources

Live pages captured 4 Dec 2026 (headless Chrome, desktop and mobile):
https://www.duolingo.com/ ; https://discord.com/ ;
https://grok.com/product/bot ; https://aave.com/ ; https://phantom.com/ ;
https://family.co/ ; https://github.com/ ; https://www.headspace.com/ ;
https://mailchimp.com/ ; https://www.notion.com/ (text) ;
https://gusto.com/ ; https://ollama.com/ ; https://klarable.com/

Official guidelines and company writing:
- GitHub mascots: https://brand.github.com/graphic-elements/mascots
- Mailchimp style guide: https://styleguide.mailchimp.com/writing-about-mailchimp/
- Mailchimp brand assets: https://mailchimp.com/about/brand-assets/
- Aave brand: https://aave.com/brand
- xAI, "Designing Grok Bot": https://grok.com/news/designing-grok-bot
- Duolingo, shape language: https://blog.duolingo.com/shape-language-duolingos-art-style/
- Duolingo, reshaping Duo: https://blog.duolingo.com/reshaping-duo/
- Duolingo, building character: https://blog.duolingo.com/building-character/
- Notion campaign: https://www.notion.com/blog/the-thinking-behind-our-latest-brand-campaign
- BUCK, Notion Faces: https://buck.co/work/notion-faces
- Figma, Headspace Ebb: https://www.figma.com/blog/headspace-ebb-ai-companion/
- Discord 2021 brand: https://discord.com/blog/how-were-making-discord-more-welcoming-for-everyone
- Bakken & Bæck, Phantom: https://bakkenbaeck.com/case/phantom
- Microsoft, retired Copilot features (Mico): https://support.microsoft.com/en-us/microsoft-365-copilot/frequently-asked-questions-about-retired-copilot-features

Research and usability:
- Brom, Stárková, D'Mello 2018: https://doi.org/10.1016/j.edurev.2018.09.004
- Schroeder, Adesope, Gilbert 2013: https://doi.org/10.2190/EC.49.1.a
- Harp & Mayer 1998: https://doi.org/10.1037/0022-0663.90.3.414
- Rey 2012: https://doi.org/10.1016/j.edurev.2012.05.003
- Garretson & Burton 2005: https://doi.org/10.1509/jmkg.2005.69.4.118
- Garretson & Niedrich 2004: https://doi.org/10.1080/00913367.2004.10639159 (title only)
- Cerf, Frady, Koch 2009: https://doi.org/10.1167/9.12.10
- Sajjacholapunt & Ball 2014: https://doi.org/10.3389/fpsyg.2014.00166
- Puzakova, Kwak, Rocereto 2013: https://doi.org/10.1509/jm.11.0510
- Kim, Chen, Zhang 2016: https://doi.org/10.1093/jcr/ucw016
- Nittono et al. 2012: https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0046362
- Sherman, Haidt, Coan 2009: https://doi.org/10.1037/a0014904 (title only)
- Glocker et al. 2009: https://doi.org/10.1111/j.1439-0310.2008.01603.x
- Kervyn, Fiske, Malone 2012: https://pmc.ncbi.nlm.nih.gov/articles/PMC3882007
- Fiske, Cuddy, Glick 2007: https://doi.org/10.1016/j.tics.2006.11.005 (title only)
- Aaker, Vohs, Mogilner 2010: https://doi.org/10.1086/651566 (title only)
- Lindgaard et al. 2006: https://doi.org/10.1080/01449290500330448 (via NN/g)
- NN/g, tone of voice and users: https://www.nngroup.com/articles/tone-voice-users/
- NN/g, tone dimensions: https://www.nngroup.com/articles/tone-of-voice-dimensions/
- NN/g, photos as web content: https://www.nngroup.com/articles/photos-as-web-content/
- NN/g, animation purpose: https://www.nngroup.com/articles/animation-purpose-ux/
- NN/g, first impressions: https://www.nngroup.com/articles/first-impressions-human-automaticity/
- Stanford Web Credibility guidelines: https://credibility.stanford.edu/guidelines/index.html
- Gizmodo, Nass on Clippy: https://gizmodo.com/how-i-made-clippy-lovable-5632237
- Google image SEO: https://developers.google.com/search/docs/appearance/google-images
- web.dev LCP: https://web.dev/articles/lcp
- Luxo Jr.: https://en.wikipedia.org/wiki/Luxo_Jr.
- Animation principles: https://en.wikipedia.org/wiki/Twelve_basic_principles_of_animation

Repo files: `brand/research/03-character-systems.md`,
`brand/research/09-grok-aave-bots.md`, `brand/system/mascot-role.md`,
`brand/FINAL.md`, `brand/taste.md`, `brand/canon.md`,
`brand/discovery/insights.md`, `brand/platform.md`,
`docs/landing/research/conversion/c3-trust-zero-customers.md`,
`apps/website/src/components/v2/*`, `apps/website/src/components/crew3/stage.tsx`.
