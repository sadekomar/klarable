# T1: Omar's taste, from his Alunaut messages

Source: `alunaut-recipe.md`, section 2 (62 messages Omar sent while building the Alunaut website, 19 to 30 Nov 2026, verbatim) and section 3 (an agent's summary of what made the result good). Section 1 was ignored, as asked.

How to read this:

- Each rule quotes the message behind it, with its number, like **[M23]**. Quotes are copied exactly, typos included.
- Rules marked **(S3)** come from section 3. That section is an agent's summary of the final Alunaut build, not Omar's words. Treat it as strong context, not as his voice.
- Evidence strength per rule: **Direct** (he asked for it in plain words), **Repeated** (he asked two or more times, so it is a recurring correction and the highest priority), **Inferred** (follows from his words but he did not say it outright).
- At the end: what carries over to Klarable, what does not, and gaps (for example, the dynamic favicon is not in these messages at all).

Of the 62 messages, about 35 carry design or process taste. The rest are merge, deploy, release and token logistics (M10 to M21, M24, M38, M44 to M47, M57, M61, M62). Those still show process rules and are covered in the process section.

---

## 0. The five rules he repeated most

These came back across rounds. If a Klarable build gets only five things right, it should be these.

1. **Ambition: "blown away", not "technically done."** M1, M5, M23, M37, M41, M43, M53, M60. Plus the user note that triggered this task: "you're wrapping up too early."
2. **Motion must be graceful, never decorative or staggered.** M3, M5, M9, M27, M37, M40, M56.
3. **Typography must be easy to read.** M23 says it four times in one message.
4. **One system everywhere: same nav position, same card, same tabs, same link style.** M23, M32, M37, M30.
5. **Things should "breathe": everything responds to hover and press, subtly.** M27, M28, M35, M51, M54.

---

## 1. Ambition and quality bar

- [ ] **Aim for an agency-grade, million-dollar result.** Direct, Repeated.
  > "impresses the fuck out of people who see it, super ambitious, something that an agency would pay, or that you would hire $1 million agency to build out for you." [M1]
- [ ] **Benchmark against named best-in-class sites: Granola, Linear and peers.** Direct.
  > "building the best website layout ever with composition that's scroll based, stuff that's as good as granola or wheat or linear or ave or family." [M1]
  ("wheat", "ave" and "family" are voice-transcribed. They likely mean other top sites, with "ave" probably Aave and "family" probably Family (family.co). Klarable's brand research already has a file `02-aave-family.md`, which supports this reading. Inferred.)
- [ ] **devouringdetails.com is the standing bar for showpiece sections.** Direct, Repeated.
  > "https://devouringdetails.com/ is amazing" [M41]
  > "also make sure you have the devouring details website in the back of your head when working on this please" [M43]
  > "also this section in the hompage is still not up to the standards of devouring details" [M53]
  > "yes, fix the devouring details gaps after merge" [M60]
- [ ] **Do not stop at "done the letter of the request". He judges intent.** Direct, Repeated.
  > "Technically you did what I asked, but some of the things I asked for you didn't do, and you missed out on. Also, I expected way more." [M37]
  > "This website needs to be way more. I'm not saying drastically change it. What we already have is pretty nice, but there are... Like, I want to be blown away by way more." [M23]
- [ ] **Improve, do not restart. Keep what works.** Direct.
  > "I'm not saying drastically change it. What we already have is pretty nice" [M23]
- [ ] **Signature visuals should make people gasp, and should be accurate.** Direct.
  > "i want the people to be blown away when they see this" [M5]
  > "And if those diagrams are accurate too, that would be the craziest thing ever. Please let's actually make it happen." [M29]
- [ ] **When something is great, amplify it. Feature the best piece on the homepage.** Direct.
  > "the sun and shade thing is just out of this world we need to emphasize it maybe somewhere in the homepage or something idk but it's just fantastic" [M52]
  > "the factory page is just fucking amazing!!!" [M51]

## 2. Clarity and communication

- [ ] **Start from the audience and the message, with empathy.** Direct.
  > "we're gonna think carefully about what we wanna build, the messages that we wanna deliver, and have empathy for our target audiences that are gonna open up this website." [M1]
- [ ] **Copy and sections should be grounded in UX research and aim at conversion.** Direct.
  > "creating state-of-the-art copy, state-of-the-art sections based on UX research, and aiming for maximum conversions." [M1]
- [ ] **Diagrams are explainers, not decoration.** Direct.
  > "those would emphasize the beauty of our craft and be good explainers of the things we're creating" [M2]
- [ ] **Every interactive extra must teach something.** Direct, Repeated.
  > "make sure those hotspots are genuinely useful actually and that they explain things well!" [M54]
  > "If the tooltip isn't communicating something more, then it shouldn't be there." [M40]
- [ ] **Metrics should be interactive: link to a page or open a tooltip with detail.** Direct.
  > "These should be interactive too. So either it takes you to a separate page or it shows a tooltip with more details about these metrics." [M28]
- [ ] **Explain unfamiliar names (partners, systems) with dedicated pages.** Direct.
  > "when I click on Alan Wheel, Hueck, and technal, Maybe we should create a dedicated thing to explain what those things are." [M40]
  > "the rest of the partners should have their own pages too" [M52]
- [ ] **Key proof points must be prominent, not buried.** Direct.
  > "all 100 plus projects should be much more prominent. Right now, it's not prominent whatsoever." [M40]
- [ ] **A stat with an empty slot next to it reads as broken. Fill it or redesign.** Direct.
  > "the 100 projects delivered for 50+ developers, contractors, and public clients since 2015... it feels like there was supposed to be an image there, and it's not even there. Something is off." [M23]
- [ ] **Cut repetition in labels and attributions. Say it once.** Direct.
  > "I feel like it could just be a single line or something instead of having repetitions throughout. And it could just say Alunaut's chairman and CEO." [M34]

## 3. Facts and accuracy

- [ ] **No wrong assumptions. Verify facts against the client's own material.** Direct, Repeated.
  > "make sure that they do indeed have 5 steps in their process i don't want any surprises about any wrong assumptions that i made with the client" [M7]
  > "I need you to double check if developers, contractors, and public and international should be where they are, because I do believe Hassan Alam is a developer now, but I'm not entirely sure." [M23]
  > "articles sholud be correct and formatting too." [M36]
  > "yes use 3 to 33" [M58] (a fact correction he confirmed)
- [ ] **(S3) No invented claims. Log corrections with sources. State data at the precision it supports.** Agent summary.
  > "No invented claims. Article corrections logged with sources. Partner facts checked against official sites. Locations at the precision the data supports" [S3, step 7]

For Klarable this is stronger still: the brief says there are no customers, logos, numbers or prices yet. Never invent any.

## 4. Layout and composition

- [ ] **Scroll-based composition, Granola/Linear class.** Direct. [M1, quoted above]
- [ ] **Paragraphs go below headings, never beside them. He rejects the Linear split.** Direct, confirmed later.
  > "I don't like the fact that paragraphs sit opposite to the headers. I know Linear does this, but I don't like it. I feel like the subtle subparagraphs should just be below the headers or something." [M27]
  > "And the fact that paragraphs aren't next to headers anymore is nice too." [M37]
- [ ] **Single CTAs are centred and get their own row.** Direct.
  > "Remain CTAs such as see inside the factory, the button should be at the center. And yeah, it shouldn't be on the same row as separate text." [M27]
- [ ] **Fewer competing buttons. Fold "see all" into the list as a final card.** Direct.
  > "That's too many buttons for the user to look at. I guess all articles should be part of the list, and it should be at the end or something, like a card, a 4th card or something" [M27]
- [ ] **Logo walls: centred on one axis, in one column.** Direct, Repeated.
  > "these should be centered on one column." [M27]
  > "in the homepage for clients, I told you to center the clients all on one axis. They're still not centered. ... They should all be centered on one line." [M40]
- [ ] **Logos sized by optical weight, not by box size.** Direct.
  > "in terms of optical alignment and visual weight, the brand logos aren't sized proportionately." [M23]
- [ ] **Optical alignment matters: text blocks line up by eye, not by box.** Direct.
  > "there are definitely optical alignment issues from drawing to handover kept under one roof. And the paragraph on the other side, on the right side, yeah, it seems to be lined up to the top more." [M23]
- [ ] **Titles and content share one left edge. No over-indented titles.** Direct.
  > "the title is more indented than the content, and I don't like seeing this at all." [M23]
- [ ] **Few rules and separators. Too many lines look busy; subtle separators look dated.** Direct.
  > "For the pre-qualification check, the vertical rules are too many." [M23]
  > "I feel like the subtle separator is kind of dated." [M23]
- [ ] **Panels feel balanced left to right; padding fits the container.** Direct.
  > "it feels visually imbalanced. It feels heavier on the left side than it is on the right side." [M40]
  > "our methodology, the quote, is too close to the edge. It doesn't feel good." [M40]
- [ ] **Overlays never cover content the user needs.** Direct.
  > "the way this covers the rest of the projects is not it at all actually" [M55]
  > (Fix: map details moved beside the map.)
- [ ] **Illustrations sit with their text, on top of it.** Direct.
  > "The illustrations need to be on top of the text or something." [M28]
- [ ] **Sections meet cleanly. The final CTA band and the footer should feel like one family.** Direct.
  > "The relationship between this Made in our Sadat factory and the footer isn't the best." [M30]
- [ ] **Fix layout, spacing, hierarchy and motion together, section by section.** Direct.
  > "We need to fix the layout, spacing, hierarchy, and the animation of the selected projects" [M27]
- [ ] **Something about a centred article plus "more from" felt off. Trust that instinct; find a better pattern.** Direct, but vague.
  > "something is rubbing me the wrong way about having the centered article and then more from the journal like this." [M32]
- [ ] **(S3) Inset rounded panels instead of full-bleed bands; one gutter system; panel padding equals gutter.** Agent summary.

## 5. Visual harmony and the system

- [ ] **One component per job, reused everywhere.** Direct.
  > "we're aiming for visual harmony throughout the website. So, For example, if we're used to a specific component for journals, for journal article listings, let's reuse that everywhere instead of having multiple layouts" [M32]
- [ ] **One tab style site-wide: sliding tabs.** Direct.
  > "I don't like how projects has tabs that are underlined, and selected projects section in the homepage has tabs that are pills. I think we should use sliding tabs for all of them." [M23]
- [ ] **The navbar sits in exactly the same place on every page.** Direct, firm.
  > "It can't have different padding in different pages. It must be in the same location in all the pages." [M37]
- [ ] **The navbar is a shared layout component, not copied per page.** Direct.
  > "I just noticed that you're not using the navbar as a layout component. I believe it's being copied over everywhere." [M23]
- [ ] **The floating nav pill needs a visible edge on white, and should sit high.** Direct.
  > "sometimes against a white background, it doesn't show the boundaries of it. We don't know where the nav bar starts and where it stops." [M28]
  > "navbar pill is too far down i believe." [M27]
- [ ] **Nothing paints over the navbar.** Direct.
  > "what's this?" [M48] (frosted badges were painting over the nav; removed)

## 6. Typography

- [ ] **Readability first. This was his loudest type complaint.** Direct, Repeated (four times in M23).
  > "something is off about the typography." / "Yeah, the typography is bothering me a lot." / "Yeah, the typography is kind of hard to read for me." / "Yeah, typography is hard to read for sure." [M23]
  > Later approved: "The typography pass is nice, and it's more readable." [M37]
- [ ] **Short headlines. Cut words that do not earn their place.** Direct.
  > "Some of the headlines might be unnecessarily long. I need you to double check, make sure they're not unnecessarily long." [M23]
- [ ] **Sentence case for titles and headings.** Direct.
  > "also yes sentence case would be better and i guess headers need to be sentence case too" [M36]
- [ ] **No em dashes anywhere in the site.** Direct.
  > "I'm seeing lots of using M dashes throughout the website, which is not nice." [M23]
- [ ] **Logo letters share one baseline, and the mark sits tight to the word.** Direct, Repeated.
  > "It's not the letters are not on the same baseline." [M23]
  > "I love that the text is that all letters are on the same baseline now, but ... the A and L need to be closer to the rest of the word." [M28]
- [ ] **No badges or eyebrows before headings. They signal AI-made.** Direct.
  > "Also, no badges before the headers. Badges signify that something is AI generated." [M40]
- [ ] **(S3) No all-caps, no mono eyebrows, no "(01)" numbers, no italic-serif accents. Omar called those "vibecoded".** Agent summary quoting him; the word "vibecoded" is not in section 2.
- [ ] **(S3) Hierarchy from an ink first line plus a grey second line, and from space more than size.** Agent summary.

## 7. Links, tooltips and in-text interactivity

- [ ] **Make text clickable where it helps (product names, categories), with restraint.** Direct, Repeated.
  > "it might be cool if even paragraph text itself Is clickable or shows tooltips. ... But if all text is clickable and they all have underlines, then that would be pretty shitty." [M35]
  > "Certain headers refer to aluminum and other stuff, and they're not even linking anywhere, like we said we would." [M37]
- [ ] **No underlines on links: not in headings, not in paragraphs, not growing underlines.** Direct, Repeated.
  > "I don't like the underlines that are growing. We need to look for something else to signify that those things are going to be links." [M40]
  > "links and headers shouldn't be underlined. ... Same goes for links and paragraphs. They shouldn't even be underlined too." [M40]
  > "And the underlying effect, yeah, we could do better than this." [M27]
- [ ] **(S3) The link signifier that worked: ink text with a soft tint on hover.** Agent summary.
- [ ] **Tooltips only when they add information.** Direct. [M40, quoted in section 2]
- [ ] **Photo hotspots: subtle, open tooltips with links and drawings, and genuinely explain.** Direct.
  > "images like these ones should all have subtle hotspots that open up tooltips that have links and maybe the isometric beautiful drawings we created." [M54]
- [ ] **Whole cards and containers are clickable, not only a small link inside.** Direct.
  > "for the see what comes off the line container, the whole container should be clickable" [M51]

## 8. Motion and interaction

- [ ] **The guiding principle: things feel like they are breathing. No static, dead elements.** Direct.
  > "The guiding principle overall is to have stuff feel like it's breathing. So we wouldn't want static stuff that's non-interactive like this." [M27]
- [ ] **Hover responses are subtle, not flashy.** Direct.
  > "when you hover on them, they should respond to the hover with a background. I'm not saying do something flashy. I'm just saying do something that's subtle and nice." [M27]
- [ ] **Everything clickable scales down slightly on press, like a real button.** Direct.
  > "when you click on something, it needs to have a subtle scale down effect to feel like an actual button that's clicking." [M27]
  > (S3: 0.97 on press; hover only on fine pointers, 100 to 250ms, one ease curve.)
- [ ] **Inspiration: materiality, spatial consistency, interfaces that match expectations.** Direct.
  > "The thing I'm always inspired by is materiality, visual, spatial consistency, and making interfaces feel like an extension of what you expect." [M27]
- [ ] **Logos respond to hover: a background tile and the real brand colour, from greyscale.** Direct, Repeated.
  > "when I hover on brand logos, I want to see a background for each brand logo, and obviously the brand logo, the color turning to its real color instead of just black and white." [M23]
  > "these logos should interact with you in some way" [M27]
- [ ] **Motion is soothing and graceful, the Emil Kowalski way.** Direct, Repeated.
  > "still not as soothing and as good as it could get. think to yourself how would emil kowalski animate it and do it!" [M5]
  > "the motion needs to be more graceful actually /emil-design-eng" [M9]
  > "make sure you're doing good practices when it comes to animations, layout, maybe using the Emil design engineering skill again" [M37]
- [ ] **No staggered entrance animations. He named this as the agent's habit.** Direct, firm.
  > "don't do unnecessary animations such as staggering components when entering the screen. I think this is the thing you tend to do a lot of the time, unnecessarily." [M37]
- [ ] **Skip entrance animations when the content already animates.** Direct.
  > "The entrance animation of from drawing to handover um, is too much. We can just have the diagrams right there because they're animating either way." [M27]
- [ ] **But where a reveal is part of the design, it must be consistent with the rest.** Direct.
  > "At least the image should expand in terms of width and appear out of thin air, just like all other components for this do." [M23]
- [ ] **Unfolding sections must animate well.** Direct.
  > "the specific instructions where I asked for sections that unfold, their animations are not nice." [M37]
- [ ] **No image zoom on hover. No card lifting up on hover. No title fading on hover.** Direct, Repeated.
  > "the zoom in effect of the images isn't nice" [M27]
  > "when I hover on a project, I don't want to see the image move upwards." [M40]
  > "the hover animation for this is just not it" [M56]
- [ ] **Illustrations should move, not sit still.** Direct.
  > "these are meant to be animated. They're meant to move." [M3]
- [ ] **Animated details are checked: a broken frame in a drawing is a bug.** Direct.
  > "the fabricate animation has a problem too btw  when it's doing the cross section" [M8]
- [ ] **Animated numbers and text morphs: use NumberFlow and Torph, but sparingly.** Direct.
  > "let's start using number flow and torph don't overuse numberflow though." [M27]
- [ ] **No frame drops when scrolling.** Direct.
  > "I've been noticing frame drops when scrolling." [M23]
- [ ] **Scroll showpieces never block scrolling or break the page.** Direct.
  > "the curtain wall that assembles as you scroll can't block the rest of the stuff or fuck it up we want the website to be functional like it is right now you get me." [M41]
- [ ] **Horizontal scrollers scroll only sideways. No vertical overflow.** Direct.
  > "the horizontal scroller scrolls vertically - overflow" [M27]
- [ ] **(S3) Animated drawings play only once the reader stops scrolling (dwell-to-play). Scroll selects states rather than scrubbing a sequence. Timing 100/200/350ms.** Agent summary.

## 9. Sliders and controls (DialKit)

- [ ] **Interactive sliders should feel like Josh Puckett's DialKit knobs.** Direct.
  > "sliders here should be similar to josh pucket's dial kit knobs please" [M42]
  > (S3 extends this to segmented controls: "Josh Puckett's DialKit: the slider and segmented-control feel.")
- [ ] **Interactive demos are welcome where they explain the product (sun and shade, assembling wall).** Direct.
  > "the sun and shading demo are really good ideas" [M41]
- [ ] **No real 3D. Performance wins over spectacle.** Direct.
  > "We don't really need to do a real 3D for the alunaut article. we want good performance" [M41]

## 10. Art, illustration and imagery

- [ ] **Signature illustrations in a crafted line style (Hyperbound reference).** Direct.
  > "can we create som beautiful illustrations of our aluminum process in the style of those ones on https://www.hyperbound.ai/." [M2]
- [ ] **Have "artist" agents redraw each shape until it is beautiful.** Direct.
  > "zero in on each shape and have agents that are artists draw them to be much better looking" [M5]
- [ ] **Lighter, softer drawing colours.** Direct.
  > "if we can get them to be lighter in color that would be nice" [M6]
- [ ] **Extend the drawing language to more things: machines, articles, charts. Accurately.** Direct, Repeated.
  > "it would be so cool if we could create diagrams similar to the ones that we already have on the homepage for these machines." [M29]
  > "more articles need drawing and visuals actually they were all super nice" [M51]
- [ ] **Charts and diagrams in articles only when they make sense, with restraint.** Direct.
  > "But only when it does make sense and with restraint. Obviously, we don't want to overdo it" [M31]
- [ ] **Showpiece ideas he approved: assembling curtain wall, sun and shade demo, factory line as one continuous drawing, map of Egypt with every project.** Direct. [M41]
- [ ] **Maps need a proper national boundary.** Direct.
  > "the egypt map needs to have a proper boundary." [M51]
- [ ] **Poor photos drag a whole section down. Replace them.** Direct, Repeated.
  > "the image choice is poor quality, and it brings down the whole section in terms of visual quality." [M23]
  > "the image itself isn't nice, and fire rated aluminum doors and windows, the essentials, the image isn't nice too." [M27]
- [ ] **Product photos sit on subtle light grey tiles, like clothing brands.** Direct.
  > "these images would look better with subtle, very light grey backgrounds, just to give them some sense of boundaries. I guess that's how clothing brands do this as well for their t-shirts" [M29]
- [ ] **Show the real thing in review: record video of animations and put it in Paper.** Direct.
  > "show me a video recording and make sure to add it to paper too" [M4]

## 11. Footer

- [ ] **Footer should be current, not dated.** Direct.
  > "the footer feels a little dated. I mean, people are doing crazy footers nowadays" [M33]
- [ ] **But muted, not edgy. And slim on mobile.** Direct.
  > "This footer needs to be less edgy. Needs to be much more muted." [M40]
  > "slim footer yes for mobile." [M36]

## 12. Engineering details

- [ ] **Use next/image properly; image loading must feel instant.** Direct, Repeated.
  > "are the images not using next image? Because their loading is pretty shitty." [M22]
  > "Also, make sure you fix the image problem again." [M23]
- [ ] **URL state with nuqs for filters; a proper filter system.** Direct.
  > "let's use nuqs here and let's have a proper filtering system with filters and all." [M50]
- [ ] **React Doctor score of 100.** Direct.
  > "I also need you to use React Doctor to make sure that we have a score of 100. This is just a landing page, so it shouldn't really score less than 100." [M23]
- [ ] **Lighthouse 100 in every category, accessibility included.** Direct.
  > "Yeah, we need 100 score in everything, even accessibility too." [M26]
- [ ] **Good code architecture, audited with the improve-codebase-architecture skill.** Direct.
  > "I need you to use the improve code base architecture skill to audit all of these and make sure we have good code architecture." [M23]
- [ ] **Latest Next.js.** Direct.
  > "we need the latest version of Next.js, actually." [M11]
- [ ] **Apply the interfaces.dev cheat sheet site-wide.** Direct.
  > "also apply these tips from this cheatsheet https://interfaces.dev/cheat-sheet" [M51]
- [ ] **Test in desktop browsers; no iPhone emulation needed for web.** Direct.
  > "also no need to simulate on an iphone these are on the web browser" [M49]
  > (Note: section 3 still records screenshots at 1440 and 390 every round, so mobile width is still checked.)
- [ ] **Releases: lock good versions as git releases, cut manually, no GitHub Action.** Direct.
  > "it would be a good thing to use github releases or git releases this way we can lock the current version down as a release" [M41]
  > "No, I don't want this to be a GitHub action that does it. What I want is to see to do it manually, so I could release whenever I need." [M47]
- [ ] **Dynamic favicon: NOT in these messages.** The orchestrator listed it as a topic, but none of the 62 messages and nothing in section 3 mentions a favicon. Klarable's own `brand/decisions.md` says the favicon is the Coursed K symbol, and that the mascot is "never the app icon or favicon." Treat any dynamic favicon idea as a new proposal to put to Omar, not as a recorded preference.
- [ ] **(S3) Performance as design: server components, small lazy client islands, CSS reveals instead of a motion library, HTML and main CSS under about 14.6 KB gzipped, big SVGs as lazy files, showpieces render a static snapshot first.** Agent summary.
- [ ] **(S3) Playwright checks every round for overflow, clipped text, underlined links, em dashes, console errors and eyebrow badges.** Agent summary. These checks automate his recurring corrections.

## 13. Process

- [ ] **Move in steps, like a strong senior engineer.** Direct.
  > "i need you to move in steps like a real cracked swe would." [M1]
- [ ] **Research first: audiences, messages, case studies of similar industry sites and their results.** Direct.
  > "Maybe if you can find case studies of similar websites for similar fields and what they did ... and how their websites turned around their business" [M1]
- [ ] **Hill-climb each section: build, score against top sites, critique, improve.** Direct.
  > "you create a section, or create a section and score it against those beautiful state-of-the-art websites. Then you critique that section that you just created, and then you move in the direction of trying to optimize that section and improving it until at the end you're left with something that's truly magnificent" [M1]
- [ ] **Delegate to sub-agents; protect the lead's context.** Direct, Repeated.
  > "you shouldn't bloat your own context. You should delegate work to sub-agents." [M1]
  > "You're a staff software engineer at a $1 billion company, and your job is to manage a bunch of sub-agents" [M23]
  > "I don't know if it's because we're bloating our context window, but yeah, I expected way more." [M37]
- [ ] **Audit against his own words: reread the transcript and check every request was met.** Direct.
  > "I'm gonna need you to check out our transcript and audit the things you might have missed, and make sure you don't miss them" [M37]
- [ ] **Use the named skills: emil-design-eng, React Doctor, improve-codebase-architecture, the review skill.** Direct. [M9, M23, M13]
  > "Just use the Claude review skill." [M13]
- [ ] **Fix all review findings, not some.** Direct.
  > "yes, fix them all" [M14]
- [ ] **Do small cleanups without asking.** Direct, standing rule.
  > "umm never ask me again for simple stuff like cleaning up of an unused photo" [M39]
- [ ] **When blocked, ask him to update the environment. No workarounds.** Direct, standing rule.
  > "whenever you're blocked just ask me to update the environment don't do these workarounds please" [M59]
- [ ] **Skip extra steps that add no value.** Direct.
  > "No need. CI doesn't even check this." [M16]
- [ ] **Work in rounds and merge after each round.** Direct (M15, M24, M36, M37, M44, M57). Note: in Klarable, sessions never merge; Omar merges. The rhythm carries over, the merge does not.
- [ ] **He works from his phone. Keep instructions short and phone-friendly.** Direct.
  > "I'm on my phone right now. I'm just using Claude on my phone." [M45]

---

## 14. Rejections at a glance

Things he explicitly did not want. Each can be a lint or Playwright check.

| Rejected | Message |
| --- | --- |
| Paragraph beside heading (Linear split) | M27 |
| Underlined links, growing underlines | M27, M40 |
| Badges or eyebrows before headings | M40 |
| Em dashes | M23 |
| Staggered entrance animations | M37 |
| Entrance animation on already-animated content | M27 |
| Image zoom on hover | M27 |
| Card or image lifting on hover | M40 |
| Hover that fades a title to grey | M56 |
| Mixed tab styles (underline vs pill) | M23 |
| Nav in different positions per page | M37 |
| Nav without a visible edge on white | M28 |
| Too many vertical rules; "subtle separator" | M23 |
| Title indented more than content | M23 |
| Long headlines | M23 |
| Redundant tooltips | M40 |
| Overlays covering content | M55 |
| Scroll showpieces that block scrolling | M41 |
| Real 3D | M41 |
| Poor-quality stock photos | M23, M27 |
| Separate "see all" button beside a header | M27 |
| Edgy or dated footer | M33, M40 |
| Repeated words in attributions | M34 |
| Overused NumberFlow | M27 |
| Workarounds when blocked | M59 |
| Release by GitHub Action | M47 |

## 15. What he praised (keep doing this)

- "the drawings look nice" [M6]
- "Perfect work." [M15]
- "The drawings and charts, they look nice so far" [M37]
- "The typography pass is nice, and it's more readable." [M37]
- "the fact that paragraphs aren't next to headers anymore is nice too." [M37]
- "the curtain wall idea is good", "the sun and shading demo are really good ideas", "the factory line as one continuous drawing is a great idea", "a map of egypt with every project would be amazing too" [M41]
- "more articles need drawing and visuals actually they were all super nice" [M51]
- "the factory page is just fucking amazing!!!" [M51]
- "the sun and shade thing is just out of this world" [M52]

Pattern: he praises accurate, explanatory, animated line art and interactive demos most. He praises readability. He never praised a decorative effect.

---

## 16. Carrying this over to Klarable

Inferred. These are my readings for the Klarable landing page, to be checked against Klarable's own brand files.

**Carries over directly**

- Paragraphs under headings, sentence case, no eyebrow badges, no em dashes, no underlines, short headlines.
- One floating nav in one position, one card, one tab style, shared layout components.
- Press scale on everything clickable; subtle hover backgrounds; no stagger, no zoom, no lift.
- Explanatory art: Klarable's equivalent of the aluminum process drawings is the daily report flow (site engineer fills the report on a phone, owner gets a PDF in the evening plus a dashboard). An animated, accurate line drawing of that flow fits his taste exactly.
- An interactive demo in the spirit of the sun and shade piece: for example a phone report you can fill (manpower, equipment, photos) that turns into the evening PDF. DialKit-style controls if there are sliders.
- Hard gates: Lighthouse 100 in all categories, React Doctor 100, zero lint warnings, Playwright checks for his recurring corrections.
- nuqs for any URL state (for example a selected demo tab or role), so state is shareable.
- Hill-climb per section against Granola, Linear and devouringdetails.com, with a final audit of every one of his requests.

**Does not carry over**

- Logo walls, client categories, "100+ projects", the map of projects and partner pages assume a track record. Klarable has no customers, logos or numbers yet. Do not build empty slots for them (M23 shows he reads an empty slot as broken). Use the product itself and the founders as proof instead.
- Alunaut's palette, type (Archivo) and red label. Klarable's final brand is IBM Plex Sans and Plex Mono with the Coursed K symbol (`brand/decisions.md`). Note the tension: S3 says Omar dislikes "mono eyebrows". Plex Mono should not become eyebrow labels above headings.
- Merging. In Klarable, Omar merges; sessions open PRs only.
- Any code, assets or drawings from the Alunaut repo, until the code transfer is signed (`klarable/CLAUDE.md`). Only the taste carries over.

**Gaps to raise with Omar**

- Dynamic favicon: not in his messages. Ask before building one; the brand says the favicon is the Coursed K.
- He never spoke about copy voice in detail on Alunaut, beyond short headlines, sentence case and no repetition. Klarable's `brand/canon.md` and `brand/taste.md` should govern voice.
- He wants playful and professional for Klarable. On Alunaut, "playful" showed up as interactive demos and hover responses, not as jokes or decoration. That is the safest reading for Klarable too.
