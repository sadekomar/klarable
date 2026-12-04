# C5: Page length, scroll storytelling and motion

Track: how long the Klarable page should be, whether a scroll story works,
what motion does to understanding and to demo bookings, how much speed
matters, and how to handle reduced motion.

Written 4 Dec 2026. Every number below has a source link. Evidence strength
uses four levels:

- **Strong**: controlled experiment or meta-analysis, or large field data
  from a primary source, and the result has held up.
- **Moderate**: one good study, or large but correlational data from a
  primary source.
- **Weak**: vendor data, single case studies, small samples.
- **Practice**: expert guidance or standards (NN/g guidelines, WCAG, Google
  docs). Not an experiment, but authoritative.

---

## 1. The answer in ten lines

1. **Long scroll, few words.** A long page is fine when every section answers
   a question the buyer has. A long page is not fine when it is long because
   of copy. Granola's page has 9 body sections and only about 600 words.
   Aim for 8 to 10 sections and 600 to 900 words of real copy.
2. **The first screen does most of the work.** People spend 57% of their
   viewing time above the fold and 74% in the first two screens (NN/g, 2018,
   120 people). They decide to stay or leave in about 10 seconds. The
   headline, the subhead, the phone with the report, and the demo button
   must all be in the first screen on a phone.
3. **About half the page gets seen on average.** Cross-industry scroll rate
   sits near 50% and is falling (Contentsquare). So put the demo button
   near the top, repeat it after each proof section, and end with it.
4. **Scroll is the right input. Steppers, tabs, sliders and hover reveals
   lose people.** The New York Times graphics desk stopped using them
   because "readers weren't getting to all of the content" and "readers just
   want to scroll" (Archie Tse, 2016).
5. **Scrollytelling raises engagement, not understanding.** Studies find
   higher engagement and enjoyment. Comprehension is about the same as a
   plain page. Use the story to hold attention, and use plain text and
   labels to carry the message.
6. **No scrolljacking, no heavy parallax.** NN/g testing: scrolljacking
   "leads to more user pain than benefits". Parallax was rated more fun and
   more professional but did not improve usability, and caused motion
   sickness in some people.
7. **Motion helps when it shows a change.** Animations that show how
   something changes beat static pictures by a small amount (meta-analyses,
   effect size about 0.2 to 0.4). Decorative motion and "seductive details"
   hurt understanding. Klarable's best motion is the one that shows the
   product: a report filled on a phone, then a PDF arriving by evening.
8. **Speed is worth real money, but lead-gen evidence is thinner than people
   say.** In Google and Deloitte's 37-brand study, a 0.1 s faster mobile site
   lifted retail conversions 8.4%. For the 6 lead-gen brands, bounce on
   info pages fell 8.3% and form progress rose 21.6%, but the overall
   mobile conversion rate fell 1.9%. Vodafone's clean A/B test is stronger:
   31% better LCP gave 8% more sales and 15% more leads per visit.
9. **Egypt means Android on mid-range phones.** Android is 88 to 91% of
   mobile in Egypt (StatCounter, 2026). Treat a mid-range Android on 4G as
   the design target. Keep all motion in CSS on `transform` and `opacity`,
   with no animation library.
10. **Reduced motion is a must, and the current site already does most of
    it right.** Keep it, and add a visible pause for anything that loops
    longer than 5 seconds (WCAG 2.2.2, Level A).

---

## 2. Evidence table

| Claim | Source | Strength |
| --- | --- | --- |
| 57% of viewing time above the fold, 74% in first two screens, 81% in first three | [NN/g, Scrolling and Attention, 2018](https://www.nngroup.com/articles/scrolling-and-attention/) (120 people, 130,000+ fixations) | Strong |
| 100 px just above the fold viewed 102% more than 100 px just below | [NN/g, The Fold Manifesto, 2015](https://www.nngroup.com/articles/page-fold-manifesto/) | Moderate |
| Leave decision mostly made in the first 10 s; leave rate flattens after about 30 s | [Liu, White, Dumais, SIGIR 2010](https://www.microsoft.com/en-us/research/publication/understanding-web-browsing-behaviors-through-weibull-analysis-of-dwell-time/) (205,873 pages, 2bn+ dwell times), as read by [NN/g, 2011](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/) | Strong (data), the 10 s line is NN/g's reading |
| Peak viewership just above the fold (about 550 px, 80%+); 50% reach 1,000 px on home pages; most time per reader is spent around 1,200 px | [Chartbeat, scroll behavior](https://chartbeat.com/?p=2428) (25m sessions, mostly media) | Moderate |
| Average scroll rate near 50% on desktop and mobile, falling | [Contentsquare 2024 benchmark](https://contentsquare.com/blog/digital-experience-benchmark-report-2024/) (3,590 sites); [2026 update](https://contentsquare.com/blog/digital-experience-benchmark-statistics-2026/) shows a further 2% drop | Moderate |
| A 20x longer Crazy Egg home page beat the control by 30%; "you cannot have a page that's too long, only one that's too boring" | [Conversion Rate Experts](https://conversion-rate-experts.com/crazy-egg-case-study/) | Weak (one test) |
| A short demo page beat a long one for a B2B security SaaS: demo bookings +65% | Apexure case, via [CXL](https://cxl.com/blog/long-form-or-short-form/) | Weak (one test) |
| SaaS pages convert best at 250 to 725 words; 5th to 7th grade reading level converted 12.9% vs 2.1% for professional level | [Unbounce 2024 benchmark](https://unbounce.com/conversion-benchmark-report/saas-conversion-rate/) | Weak to moderate (large, correlational, vendor) |
| "Readers just want to scroll." Click, tap, hover reveals are skipped | [Archie Tse, NYT, Malofiej 2016 slides](https://github.com/archietse/malofiej-2016) | Practice (large newsroom experience) |
| Animated transitions raised engagement over static images; scroller vs stepper made no clear difference | [McKenna et al., EuroVis 2017](https://users.cs.utah.edu/~miriah/publications/narrative-flow.pdf) (240 people) | Moderate |
| Scrollytelling: comprehension about equal to text (75.5% vs 73.6%), faster than an interactive chart, rated more engaging | [Méndez and Such, CHI 2026](https://arxiv.org/html/2603.04367) (454 people) | Moderate |
| Scrollytelling rated more engaging than a static article in long-form journalism | [Tjärnhage et al., 2023](https://dl.acm.org/doi/10.1145/3605655.3605683) | Weak (small sample) |
| Scrolljacking disorients; worst when reading is required; worse on mobile | [NN/g, Scrolljacking 101, 2023](https://www.nngroup.com/articles/scrolljacking-101/) | Practice, from usability testing |
| Users skip parallax, blank screens on slow loads, praise only when prompted | [NN/g, Parallax Usability, 2019](https://www.nngroup.com/articles/parallax-usability/) | Practice, from usability testing |
| Parallax rated more fun and more professional, no overall UX gain, 2 cases of motion sickness | [Frederick et al., JUS 2015](https://uxpajournal.org/?p=2499); [thesis](https://docs.lib.purdue.edu/cgttheses/27/) | Weak to moderate |
| Animation beats static pictures, d = 0.37; more for realistic and representational animation | [Höffler and Leutner, 2007](https://www.leibniz-ipn.de/en/research/publications/instructional-animation-versus-static-pictures-a-meta-analysis) (26 studies, 76 comparisons) | Strong |
| Later meta-analyses: smaller, g = 0.23 | Berney and Bétrancourt 2016; Castro-Alonso et al. 2019, summarised in [Ploetzner et al.](https://link.springer.com/article/10.1007/s11251-021-09541-w) | Strong |
| Animation often fails because it is too fast or complex to perceive (Apprehension Principle) | [Tversky, Morrison, Bétrancourt, 2002](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf) | Strong (review) |
| Interesting but irrelevant extras ("seductive details") reduce learning, small to medium effect | [Rey, 2012](https://www.fachportal-paedagogik.de/literatur/vollanzeige.html?FId=eric_ej986386) (39 effects) | Strong |
| UI animation should be "unobtrusive, brief, and subtle"; 100 to 500 ms; enter slower than exit | [NN/g, Role of Animation, 2020](https://www.nngroup.com/articles/animation-purpose-ux/); [NN/g, Animation Duration, 2020](https://www.nngroup.com/articles/animation-duration/) | Practice |
| Visual appeal is judged in 50 ms and stays stable | [Lindgaard et al., 2006](https://tandfonline.com/doi/abs/10.1080/01449290500330448) | Strong, replicated |
| 0.1 s faster mobile site: retail conversions +8.4%, travel +10.1%; lead gen: info page bounce -8.3%, form progress +21.6%, mobile conversion rate -1.9% | [Google and Deloitte, Milliseconds Make Millions, 2020](https://www.thinkwithgoogle.com/_qs/documents/9757/Milliseconds_Make_Millions_report_hQYAbZJ.pdf) (37 brands, 30m sessions, regression) | Moderate (correlational) |
| Vodafone A/B test: LCP 31% better, sales +8%, lead-to-visit +15% | [web.dev, Vodafone](https://web.dev/case-studies/vodafone) | Strong (true 50/50 test) |
| 100 ms slower: smartphone conversion -7.1% | [Akamai, 2017](https://www.akamai.com/newsroom/press-release/akamai-releases-spring-2017-state-of-online-retail-performance-report) (10bn visits, retail) | Moderate |
| Bounce probability +113% from 1 s to 7 s load | [Google/SOASTA, 2017](https://business.google.com/ca-en/think/marketing-strategies/mobile-page-speed-new-industry-benchmarks/) | Moderate (model) |
| Core Web Vitals are used in ranking, but relevance comes first | [Google Search Central, Page experience](https://developers.google.com/search/docs/appearance/page-experience) | Practice (primary) |
| Only 48% of mobile sites pass Core Web Vitals; 40% of mobile pages have non-composited animations | [Web Almanac 2025, Performance](https://almanac.httparchive.org/en/2025/performance) | Strong (field data) |
| 35.4% of US adults 40+ have measurable vestibular dysfunction | [Agrawal et al., 2009](https://pubmed.ncbi.nlm.nih.gov/19468085) (NHANES, n = 5,086) | Strong |

---

## 3. Page length

### What the evidence says

There is no best length. The tests split both ways:

- **Long won**: Crazy Egg's page grew 20 times and converted 30% better.
  The agency's reason: the long page answered the many questions visitors
  had ([Conversion Rate Experts](https://conversion-rate-experts.com/crazy-egg-case-study/)).
- **Short won**: a cybersecurity SaaS cut its "book a demo" page down and
  got 65% more demo bookings (Apexure case, cited by
  [CXL](https://cxl.com/blog/long-form-or-short-form/)).
- **Correlational data favours short copy for SaaS**: Unbounce's 2024 report
  says SaaS pages do best at 250 to 725 words, and simple writing converts
  far better than professional-level writing
  ([Unbounce](https://unbounce.com/conversion-benchmark-report/saas-conversion-rate/)).
  This is correlational and mixes many page types, so treat the word range
  as a guide, not a rule.
- **People differ**: Brown University research described "explanation
  fiends", who buy more after more detail, and "explanation foes", who buy
  less (reported by [CXL](https://cxl.com/blog/long-form-or-short-form/)).
  A page that lets each type stop when they have enough serves both.

The rule that ties these together: **length should match the number of
real questions and objections, and each section must answer one.** Bad
length is padding. Good length is a buyer finding the answer to "will my
engineers actually use this?" without having to ask.

### Why Klarable needs more than a short page

- **New category, new company, no proof yet.** There are no customers,
  logos or numbers to lean on (see C3). The page has to show the product
  and the people instead, and that takes room.
- **B2B buyers research alone first.** Gartner found B2B buyers spend only
  about 17% of the buying time meeting suppliers, split across all of them
  ([Gartner](https://gcom.pdo.aws.gartner.com/smarterwithgartner/b2b-sales-reps-maximize-customer-interactions)).
  In 2025, 61% said they prefer a rep-free buying experience
  ([Gartner, 2025](https://gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience)).
  The page is the salesperson before the demo.
- **Search and AI assistants need text to quote.** A page with three lines of
  copy gives Google and AI assistants nothing to index or cite (see the SEO
  and AI tracks).

### Why it still needs few words

- Mobile readers keep comprehension up by reading slower on hard text.
  NN/g says brevity is "still critical" on mobile, and complex B2B content
  should be tested
  ([NN/g, 2016](https://www.nngroup.com/articles/mobile-content/)).
- Readers read about a quarter of the text on a page they visit
  ([NN/g, 2011](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/)).
- The Granola model is long scroll, short copy. Granola's page has a hero,
  three features, a logo wall, a before/during/after story with three
  mockups, testimonials, a five-part feature grid, an integrations block,
  and a closing CTA. About 600 words in total, no FAQ
  ([granola.ai](https://www.granola.ai/), fetched 4 Dec 2026).

### Where Klarable stands now

The live home page renders about 1,400 words of text, but much of that is
the demo dialog and the sample report repeated in the markup. The visible
copy is likely close to 900 to 1,000 words across 8 sections (Hero, Owner,
Try, PDF, Start and Questions, Details, Founders, Finale). That is in the
right range. The job is to cut repetition, not sections.

### Recommendation

- 8 to 10 sections. Each section has one job and a heading that states the
  answer, not a teaser ("Every site's report, on your phone by evening",
  not "Meet your evenings").
- 600 to 900 words of visible copy, plus an FAQ whose answers stay collapsed
  but sit in the HTML (good for search, costs no scroll).
- Plain words at roughly a 6th to 8th grade reading level. Arabic-first
  engineers will read this in English.
- Deeper detail (security, offline, PDF sample, pricing approach) goes on
  linked pages, not on the home page.

---

## 4. Scroll depth and where attention goes

### Benchmarks

- **NN/g eye tracking (2018)**: 57% of viewing time above the fold, 17% in
  the second screen, 26% for everything after. The top 20% of a page gets
  42% of viewing time
  ([NN/g](https://www.nngroup.com/articles/scrolling-and-attention/)).
- **Chartbeat (25m sessions)**: about 80% of readers see the area just above
  the fold, and on home pages half of them get to 1,000 px. Readers who do
  scroll spend the most time around 1,200 px, nearly three times as long as
  at the very top. Best mix of reach and time: 600 to 1,000 px
  ([Chartbeat](https://chartbeat.com/?p=2428)).
- **Chartbeat's older "66% of engaged time below the fold"** is real but
  measured on news sites in 2014, so it does not transfer to a product page
  ([summary](https://martech.org/chartbeat-proves-below-the-fold-ad-placement-may-offer-more-value-than-assumed/)).
- **Contentsquare (3,590 sites, 2024)**: average scroll rate about 50% on
  both desktop and mobile, and falling
  ([Contentsquare](https://contentsquare.com/blog/digital-experience-benchmark-report-2024/)).
  There is no reliable public B2B SaaS home-page benchmark. Vendor blogs
  that quote one do not show their data.

### What this means for the page

- **Screen 1** (phone, about 700 px tall): headline, one-line subhead, the
  phone showing a filled report, the demo button. Nothing else competes.
- **Screen 2** (600 to 1,000 px, the attention sweet spot): the clearest
  proof of value. For Klarable: the evening PDF on the owner's phone, with
  the sample report one tap away.
- **After screen 3**: assume each section reaches fewer people. Put the
  demo button again after the proof sections and at the end.
- **No false floors.** Full-height hero art with empty space under it makes
  people think the page has ended. Let the next section peek into the first
  screen. NN/g says a design should not need an arrow to prompt scrolling
  ([NN/g](https://www.nngroup.com/articles/page-fold-manifesto/)).
- **Headings carry the story for skimmers.** Readers who only read headings
  should still get: what it is, who it is for, what the owner gets, how fast
  it starts, how to book.

### Measure it

Install a privacy-friendly scroll and click tool (for example Microsoft
Clarity, free) once traffic starts. Track three numbers per section: share
who reach it, time on it, demo clicks from it. Cut or move any section
that fewer than 30% of visitors reach and that drives no clicks.

---

## 5. Scroll storytelling

### What the evidence says

- **Scrolling beats clicking as the input.** The NYT graphics desk stopped
  using steppers, tabs and sliders because readers did not reach the
  content. Tse's 2016 rules: "If you make the reader click or do anything
  other than scroll, something spectacular has to happen." "If you make a
  tooltip or rollover, assume no one will ever see it." And: "If animation
  or motion is needed, try to trigger it when user scrolls"
  ([Tse, slides](https://github.com/archietse/malofiej-2016)).
- **Animated transitions raise engagement.** In McKenna et al.'s 240-person
  study, stories with visuals were rated more engaging than text, and
  stories with animated transitions more than static images. Scroller vs
  stepper did not differ clearly. Effects were small
  ([EuroVis 2017](https://users.cs.utah.edu/~miriah/publications/narrative-flow.pdf)).
  In their interviews, eight of ten tablet readers preferred the scroller.
- **Understanding does not go up.** In a 454-person CHI 2026 study,
  scrollytelling scored 75.5% on comprehension vs 73.6% for plain text, not
  a reliable difference. It was rated more engaging and clearer, and it was
  faster than an interactive chart
  ([Méndez and Such](https://arxiv.org/html/2603.04367)). A 2026 study of
  onboarding found the same: no comprehension difference, higher
  engagement ([arXiv 2607.03023](https://arxiv.org/html/2607.03023v1)).
- **Scrolljacking hurts.** Changing scroll speed or direction disoriented
  most testers; task-focused people were most annoyed; text to read inside
  the scrolljack was the worst case; mobile was worse. It was best tolerated
  when short and used to reveal relevant information step by step
  ([NN/g, 2023](https://www.nngroup.com/articles/scrolljacking-101/)).
- **Parallax mostly gets ignored.** Users scroll fast and do not wait for
  effects, slow loads leave blank screens, and praise appears only when
  researchers point the effect out
  ([NN/g, 2019](https://www.nngroup.com/articles/parallax-usability/)). In a
  controlled study, parallax made a site feel more fun and more
  professionally designed, but overall user experience did not improve and
  two people got motion sickness
  ([Frederick et al., 2015](https://uxpajournal.org/?p=2499)).

### How to use this on Klarable

The story is already right: one working day on one site, from morning
roll call to the owner reading the PDF that evening. Tell it like this:

- **Native scroll only.** Never change scroll speed, never pin a section
  for more than about one screen of scrolling, never scroll sideways.
- **Content first, motion second.** Every step of the day must read fine as
  a static picture with a caption. Motion only adds the sense of time
  passing.
- **Trigger once, then stay.** A scene plays when it enters view and stays
  in its end state. Do not replay on scroll back (NN/g parallax advice).
  The site's `RevealObserver` already does this.
- **One moving thing per screen.** The brand rule "one small block per
  screen, only at real moments" matches the research well.
- **No hidden content.** Nothing important behind a tab, a hover or a
  carousel. The "Try it" section is the one place where a tap is allowed,
  because the payoff is spectacular in Tse's sense: the visitor fills a real
  report.
- **A sticky header with the demo button.** Small, opaque, not animated
  except for a quick show on scroll up
  ([NN/g, Sticky headers](https://www.nngroup.com/articles/sticky-headers/)).

---

## 6. Motion: comprehension and conversion

### Learning science

- Animations beat static pictures by a small amount. The first big
  meta-analysis found d = 0.37, more when the animation shows the real
  thing (d = 0.40 for representational, 0.76 for video-like) than when it
  decorates ([Höffler and Leutner, 2007](https://www.leibniz-ipn.de/en/research/publications/instructional-animation-versus-static-pictures-a-meta-analysis)).
  Later meta-analyses found about g = 0.23
  ([summary](https://link.springer.com/article/10.1007/s11251-021-09541-w)).
  The gain is real mainly when the viewer needs to understand how something
  changes.
- Animation often fails because it is too fast or too complex to follow
  ([Tversky et al., 2002](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf)).
- Interesting but irrelevant additions lower learning, especially when time
  is short ([Rey, 2012](https://www.fachportal-paedagogik.de/literatur/vollanzeige.html?FId=eric_ej986386)).
  A website visit is always short.

### UI practice

- NN/g: motion is for feedback, state changes, spatial cues and signifiers,
  "rather than to induce delight or entertain users". Gratuitous animation
  "distracts and annoys", and many animations at once cancel each other
  ([NN/g, 2020](https://www.nngroup.com/articles/animation-purpose-ux/)).
- Durations: about 100 ms for small feedback, 200 to 300 ms for bigger
  changes, 400 ms only for large moves; 500 ms starts to feel slow. Enter a
  bit slower than exit. The more often something animates, the shorter and
  subtler it should be
  ([NN/g, 2020](https://www.nngroup.com/articles/animation-duration/)).
  Klarable's tokens (quick 160 ms, base 240 ms, lay 420 ms) fit this. Keep
  420 ms for the one big "laid" moment only.

### Brand and first impressions

- People judge visual appeal in about 50 ms, and that judgment sticks
  ([Lindgaard et al., 2006](https://tandfonline.com/doi/abs/10.1080/01449290500330448)).
  Later work by the same group found visual appeal drives judgments of
  usability and trust too. This is why craft matters for a company with no
  proof yet. But it is the still frame that gets judged in 50 ms, not the
  animation. **The first frame must look finished before anything moves.**
- Parallax was rated more professional (Frederick et al.). That supports
  using a little motion for brand feel, as long as it never blocks reading.

### Conversion

There is no rigorous public study showing that animation raises B2B demo
bookings. Vendor A/B tests disagree: one animated hero won, another tied,
and the type of animation mattered more than whether there was any
(Wrike, Instapage, summarised in a
[search of vendor tests](https://medium.com/wrike-design/a-b-testings-or-experiments-with-webpages-bf7f7bb9d6c5)).
Strength: weak. Do not plan on motion lifting conversion. Plan on it
making the product clearer and the brand feel crafted, and check that it
does not slow the page.

### Klarable motion rules that follow

| Use motion for | Do not use motion for |
| --- | --- |
| Showing the product change: a field filled, a report sent, the PDF arriving | Text that has to be read |
| The one Sky block being laid at the end of the day | Background loops behind copy |
| Feedback on taps in "Try it" (press 0.97, 100 to 160 ms) | Scroll-speed tricks, pinned sections longer than a screen |
| The crew at real moments, one per screen | Marquees of logos (there are none, and they distract) |
| A short, real celebration at "day closed" | Anything near the demo button, prices, or safety claims |

---

## 7. Speed, Core Web Vitals and conversion

### The headline studies, read properly

**Google and Deloitte, Milliseconds Make Millions (2020)**
([PDF](https://www.thinkwithgoogle.com/_qs/documents/9757/Milliseconds_Make_Millions_report_hQYAbZJ.pdf)).
37 brands, 30m mobile sessions, 4 weeks, Europe and the US. They fitted a
regression between four speed measures and business numbers. Results for a
0.1 s improvement:

- Retail (15 brands): conversions +8.4%, order value +9.2%.
- Travel (6 brands): conversions +10.1%.
- Luxury (10 brands): add to basket +40.1%, "contact us" journey +20.6%.
- **Lead generation (6 brands, 505k sessions, the closest to Klarable)**:
  bounce on info pages -8.3%, home page bounce -3.9%, form step 1 to
  submission +21.6%, page views +6.9%, **but mobile conversion rate -1.9%**.

Read it as: speed keeps people on the page and moving through it. It does
not prove speed alone books demos. The data is correlational and the
lead-gen sample is small. The report also notes that luxury brands slow
their sites with "high-resolution imagery and video content" because of
brand rules. That is the trap a craft-led site like Klarable can fall into.

**Vodafone (web.dev)**
([case](https://web.dev/case-studies/vodafone)). A real 50/50 A/B test on a
landing page with about 34k visits a day per version. Server rendering and
image work made LCP 31% better (5.7 s vs 8.3 s). Sales +8%, lead-to-visit
+15%, cart-to-visit +11%. This is the strongest single piece of causal
evidence, and the lead number fits a demo page.

**Akamai (2017)**
([press release](https://www.akamai.com/newsroom/press-release/akamai-releases-spring-2017-state-of-online-retail-performance-report)).
10bn retail visits. 100 ms slower meant up to 7% lower conversion, with
smartphones hit hardest (7.1%).

**Google/SOASTA (2017)**
([Think with Google](https://business.google.com/ca-en/think/marketing-strategies/mobile-page-speed-new-industry-benchmarks/)).
A model put bounce probability up 113% as load time goes from 1 s to 7 s.

Other web.dev case studies show the same direction: Redbus fixed layout
shift and sped up interactivity, and mobile conversion rose 80 to 100%;
Agrofy cut LCP 70% and load abandonment fell 76%
([web.dev](https://web.dev/case-studies/vitals-business-impact)). These are
published by Google and chosen because they worked, so treat them as
supportive, not proof.

### What Google says about ranking

"Core Web Vitals are used by our ranking systems." But "Google Search
always seeks to show the most relevant content, even if the page experience
is sub-par", and there is no single page experience signal
([Search Central](https://developers.google.com/search/docs/appearance/page-experience)).
In plain words: good vitals are a tie-breaker, not a ranking engine. The
bigger SEO risk from motion is content that only appears after a scroll or
click: "Google Search does not interact with your page"
([Search Central, lazy loading](https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading)).
All text must be in the server HTML.

### Targets (75th percentile of real visits, mobile)

| Metric | Good | Klarable target |
| --- | --- | --- |
| LCP | 2.5 s or less | 2.0 s or less on a mid-range Android on 4G |
| INP | 200 ms or less | 150 ms or less, including "Try it" |
| CLS | 0.1 or less | 0.02 or less (reveals use transform and opacity only) |

Thresholds: [web.dev, Web Vitals](https://web.dev/articles/vitals). Only
48% of mobile sites pass all three today, and 40% of mobile pages run
non-composited animations
([Web Almanac 2025](https://almanac.httparchive.org/en/2025/performance)).
Passing is a real edge.

### The Egypt context

- **Android is 88 to 91% of mobile traffic** in Egypt
  ([StatCounter, 2026](https://gs.statcounter.com/os-market-share/mobile/egypt)).
  Many of those phones are mid-range or low-end. JavaScript takes 3 to 4
  times longer to run on a median phone than a flagship, and over 6 times
  longer on a low-end one
  ([V8, Cost of JavaScript 2019](https://v8.dev/blog/cost-of-javascript-2019)).
- **Median mobile download was about 44.5 Mbps in Q4 2025** (Ookla, via
  [SceneNow](https://www.scenenow.com/News/UAE-Ranks-Second-Globally-for-Fixed-Broadband-Speed)),
  with 5G gains that faded after launch
  ([GSMA](https://www.gsma.com/get-involved/gsma-membership/gsma_resources/5g-helped-egypt-and-tunisia-uplift-mobile-performance-to-new-levels/)).
  Medians hide the site engineer on a construction site with two bars. The
  owner, the main buyer, is more likely on a good phone in an office, but
  the engineer is the one who might forward the link.
- **Current site, measured 4 Dec 2026**: about 214 KB of compressed
  JavaScript in 10 chunks and 60 KB of compressed HTML on the home page. No
  animation library is installed; motion is CSS. That is a good base. The
  PageSpeed API quota was used up, so run Lighthouse and check field data
  in Search Console before launch.

### Performance budget for the scroll page

- JavaScript: at most 250 KB compressed on the home page, total. Every new
  scene must fit inside it.
- No animation library (GSAP, Framer Motion, Lottie) unless one scene truly
  needs it, and then load it only when that scene comes near the viewport.
- CSS scroll-driven animations (`animation-timeline: view()`) are now
  Baseline in all major engines: Chrome 115, Safari 26, Firefox 159
  ([web.dev, Oct 2026](https://web.dev/blog/web-platform-10-2026)). They run
  off the main thread and need no JS. Use them for scroll-linked progress
  (the day's clock, the wall rising), with an IntersectionObserver fallback
  for older browsers.
- Animate only `transform` and `opacity`. In web.dev's test, animating
  `top`/`left` dropped 50% of frames versus 1% with transform
  ([web.dev](https://web.dev/articles/animations-guide)).
- The LCP element is the hero headline or the hero phone. Never lazy-load
  it, never fade it in from opacity 0, and preload its image if it is one.
- Video: none in the first screen. If a short product clip earns its place,
  use a poster image, load the video on demand, no autoplay with sound,
  and a pause button.
- Art (crew, wall, photos): SVG where possible, AVIF or WebP with fixed
  dimensions otherwise, so nothing shifts.

---

## 8. Reduced motion and accessibility

### Why it matters here

- **Vestibular problems are common.** In the US, 35.4% of adults over 40
  had measurable vestibular dysfunction, rising steeply with age
  ([Agrawal et al., 2009](https://pubmed.ncbi.nlm.nih.gov/19468085)).
  Construction business owners are often over 40.
- Apple added a Reduce Motion setting in 2013 after parallax in iOS 7
  caused vertigo and nausea reports
  ([NN/g](https://www.nngroup.com/articles/parallax-usability/)).
- No reliable public figure exists for how many people turn on reduced
  motion, so do not quote one.

### The standards

- **WCAG 2.2.2 Pause, Stop, Hide (Level A, must pass)**: anything that
  moves on its own for more than 5 seconds alongside other content needs a
  way to pause, stop or hide it
  ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)).
  This covers looping crew animations, background video and marquees.
- **WCAG 2.3.3 Animation from Interactions (AAA, aim for it)**: motion
  triggered by scrolling or tapping can be turned off unless essential.
  Parallax is named as non-essential. The sufficient technique is the
  `prefers-reduced-motion` media query
  ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)).
- **WCAG 2.3.1 Three Flashes (Level A)**: nothing flashes more than three
  times a second.

### What the current site does (checked in code)

- Motion tokens drop durations to 1 ms under reduced motion
  (`tokens.tailwind.css`), and `motion.css` does the same for enter, exit,
  swap, laid and cure. Good: elements still arrive in their end state.
- Pops, words, planes and chips are switched off, and decorative planes and
  chips are hidden (`globals.css`). Good.
- Reveal hiding only applies when scripts run (`@media (scripting:
  enabled)`), so the page never depends on JS. Good for search and for slow
  phones.
- Crew stages only start hidden when motion is allowed. Good.

### What to add

1. A visible pause control for any crew loop or scene that runs longer than
   5 seconds without the visitor's input (WCAG 2.2.2).
2. Under reduced motion, show each story scene in its final state with its
   caption. Do not just speed it up to 1 ms on a long sequence; skip to the
   end.
3. Keep scroll-linked effects (scroll-driven animations) inside
   `@media (prefers-reduced-motion: no-preference)`.
4. Keep the "inside-flash" ring to a single show and hide (it is now one
   step under reduced motion, which is fine). Never let it repeat quickly.
5. Test with Reduce Motion on in iOS and "Remove animations" on in Android
   before launch.

---

## 9. Things not to repeat

- **"Attention spans are 8 seconds, less than a goldfish."** It traces to a
  commercial stats site quoted in a 2015 Microsoft Canada marketing report,
  not to research
  ([analysis](https://medium.com/psynamic/8-second-attention-spans-tracking-the-myth-that-just-wont-quit-614dd2cb9792)).
  Use the Liu, White and Dumais dwell-time finding instead.
- **"53% leave if a page takes over 3 seconds."** It comes from Google
  marketing pages with shifting numbers (40% in one version, 53% in
  another). Use the Vodafone A/B test instead.
- **"66% of attention is below the fold."** News-site engaged time from
  2014. Not a product-page fact.
- **"Long pages always win" or "short pages always win."** Single case
  studies each way.

---

## 10. Open questions and next steps

- **Run a real test once traffic allows.** The cleanest test for Klarable:
  the full scroll story vs the same page with motion off (reduced motion
  styles for everyone). Measure demo clicks, not time on page.
- **Check field data.** Add Search Console and a small real-user monitoring
  script (the `web-vitals` library, a few KB) to see LCP and INP from
  Egyptian phones, not just lab numbers.
- **Section-level scroll data** in the first month to find dead sections.
- **Arabic later.** If an Arabic page comes, motion direction must flip for
  right-to-left (the block is laid from the right).

---

## Sources (all fetched or checked 4 Dec 2026)

- NN/g, Scrolling and Attention (2018): https://www.nngroup.com/articles/scrolling-and-attention/
- NN/g, The Fold Manifesto (2015): https://www.nngroup.com/articles/page-fold-manifesto/
- NN/g, How Long Do Users Stay on Web Pages? (2011): https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/
- Liu, White, Dumais, SIGIR 2010: https://www.microsoft.com/en-us/research/publication/understanding-web-browsing-behaviors-through-weibull-analysis-of-dwell-time/
- Chartbeat, scroll behavior: https://chartbeat.com/?p=2428
- Contentsquare 2024 benchmark: https://contentsquare.com/blog/digital-experience-benchmark-report-2024/
- Contentsquare 2026 statistics: https://contentsquare.com/blog/digital-experience-benchmark-statistics-2026/
- Conversion Rate Experts, Crazy Egg: https://conversion-rate-experts.com/crazy-egg-case-study/
- CXL, Long form or short form: https://cxl.com/blog/long-form-or-short-form/
- Unbounce, SaaS conversion benchmark: https://unbounce.com/conversion-benchmark-report/saas-conversion-rate/
- Gartner, B2B buying time: https://gcom.pdo.aws.gartner.com/smarterwithgartner/b2b-sales-reps-maximize-customer-interactions
- Gartner, 61% prefer rep-free (2025): https://gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience
- Granola home page: https://www.granola.ai/
- NN/g, Mobile content comprehension (2016): https://www.nngroup.com/articles/mobile-content/
- Archie Tse, Why We Are Doing Fewer Interactives (2016): https://github.com/archietse/malofiej-2016
- McKenna et al., Visual Narrative Flow (EuroVis 2017): https://users.cs.utah.edu/~miriah/publications/narrative-flow.pdf
- Méndez and Such, Scrollytelling for privacy policies (CHI 2026): https://arxiv.org/html/2603.04367
- Static vs scrollytelling vs chatbot onboarding (2026): https://arxiv.org/html/2607.03023v1
- Tjärnhage et al., Scrollytelling and long-form journalism (2023): https://dl.acm.org/doi/10.1145/3605655.3605683
- NN/g, Scrolljacking 101 (2023): https://www.nngroup.com/articles/scrolljacking-101/
- NN/g, Parallax Usability (2019): https://www.nngroup.com/articles/parallax-usability/
- Frederick et al., parallax (JUS 2015): https://uxpajournal.org/?p=2499 and https://docs.lib.purdue.edu/cgttheses/27/
- NN/g, Sticky Headers (2021): https://www.nngroup.com/articles/sticky-headers/
- Höffler and Leutner (2007): https://www.leibniz-ipn.de/en/research/publications/instructional-animation-versus-static-pictures-a-meta-analysis
- Ploetzner et al. (re-analysis, later meta-analyses): https://link.springer.com/article/10.1007/s11251-021-09541-w
- Tversky, Morrison, Bétrancourt (2002): https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf
- Rey (2012), seductive details: https://www.fachportal-paedagogik.de/literatur/vollanzeige.html?FId=eric_ej986386
- NN/g, The Role of Animation and Motion in UX (2020): https://www.nngroup.com/articles/animation-purpose-ux/
- NN/g, Animation Duration (2020): https://www.nngroup.com/articles/animation-duration/
- Lindgaard et al. (2006): https://tandfonline.com/doi/abs/10.1080/01449290500330448
- Google and Deloitte, Milliseconds Make Millions (2020): https://www.thinkwithgoogle.com/_qs/documents/9757/Milliseconds_Make_Millions_report_hQYAbZJ.pdf
- web.dev, Vodafone: https://web.dev/case-studies/vodafone
- web.dev, Business impact of Core Web Vitals: https://web.dev/case-studies/vitals-business-impact
- Akamai, 2017 retail performance: https://www.akamai.com/newsroom/press-release/akamai-releases-spring-2017-state-of-online-retail-performance-report
- Google/SOASTA mobile benchmarks (2017): https://business.google.com/ca-en/think/marketing-strategies/mobile-page-speed-new-industry-benchmarks/
- Google Search Central, Page experience: https://developers.google.com/search/docs/appearance/page-experience
- Google Search Central, Lazy loading: https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading
- web.dev, Web Vitals: https://web.dev/articles/vitals
- web.dev, Animations guide: https://web.dev/articles/animations-guide
- web.dev, New to the web platform in October 2026: https://web.dev/blog/web-platform-10-2026
- Web Almanac 2025, Performance: https://almanac.httparchive.org/en/2025/performance
- V8, Cost of JavaScript 2019: https://v8.dev/blog/cost-of-javascript-2019
- StatCounter, Egypt mobile OS: https://gs.statcounter.com/os-market-share/mobile/egypt
- GSMA, Egypt 5G and Ookla: https://www.gsma.com/get-involved/gsma-membership/gsma_resources/5g-helped-egypt-and-tunisia-uplift-mobile-performance-to-new-levels/
- SceneNow, Ookla Q4 2025: https://www.scenenow.com/News/UAE-Ranks-Second-Globally-for-Fixed-Broadband-Speed
- Agrawal et al. (2009), vestibular dysfunction: https://pubmed.ncbi.nlm.nih.gov/19468085
- W3C, Pause, Stop, Hide: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- W3C, Animation from Interactions: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- Goldfish myth analysis: https://medium.com/psynamic/8-second-attention-spans-tracking-the-myth-that-just-wont-quit-614dd2cb9792
- Wrike A/B tests (vendor): https://medium.com/wrike-design/a-b-testings-or-experiments-with-webpages-bf7f7bb9d6c5
