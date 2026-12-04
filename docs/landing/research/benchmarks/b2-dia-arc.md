# B2. Teardown: Dia and Arc (The Browser Company)

Track: how Dia and Arc sites look and talk, how Dia's Morning Brief uses oil
paintings, how art is chosen and treated, and what the team has written about
it. Then what Klarable should take, change or refuse.

Researched 4 Dec 2026. All site facts come from fetching the live pages and
their HTML, CSS, images and video posters on that date. Quotes are verbatim
from primary sources.

**Method note.** The shared web-search budget for this run was used up before
this track started, so no search engine was used. Everything here comes from
fetching known primary URLs directly: diabrowser.com and its sub-pages, its
CSS and sitemap, arc.net, thebrowser.company, The Browser Company's Substack
RSS feed (15 essays, full text), Dia's release notes and changelog, and the
Wikimedia Commons file API to trace two paintings to their museum. No
third-party press, no listicles. Gaps that a search would have filled are
listed at the end.

Evidence scale: **Strong** = seen directly on the source, or stated by the
company in writing. **Moderate** = a clear inference from several direct
observations. **Weak** = my reading, plausible but untested.

---

## 1. The short version

1. **Dia's art has a job, and the job is the name.** "Dia" is the day. The logo
   is a sun on the horizon. The homepage hero is dappled morning light through
   leaves, tinted Sunglow yellow. The Morning Brief opens with a landscape oil
   painting. Every piece of art says "morning, calm, a better day". Nothing is
   decoration for its own sake. (Strong, seen on the site and in the brand
   release note.)
2. **Two art sources, kept apart.**
   - *Product art:* real public-domain paintings from museum open-access
     collections, used as the header of the generated brief. Both paintings I
     traced come from the National Gallery of Art, Washington, whose open
     images are CC0. (Moderate: two out of two traced; the caption date format
     matches NGA's exactly.)
   - *Brand art:* hand-painted by an in-house designer who is also a painter.
     Dia's own words: "Anywhere you see fresh paint, it was done by hand, by
     An." (Strong.)
3. **Every painting carries a full museum caption**, set small in a mono
   face: "Gathering Autumn Flowers, William Merritt Chase, 1894/1895. oil on
   canvas". Credit is part of the design, not small print hidden in a footer.
   (Strong.)
4. **The homepage itself is restrained.** Art appears in three places only:
   the hero texture, inside the product screenshots, and in the videos. The
   rest is product UI on white or near-white. "Art used sensibly" here means
   *art carries feeling; product shots carry the explanation.* (Strong.)
5. **Humanity comes from the makers, not from customers.** Dia's site has no
   logos, no testimonials and no numbers on the homepage. Instead: "Shipped by
   Rosey", "painted by An", a newspaper-style release log with an issue number
   and a "Brooklyn, USA" dateline, and 38 team signatures on Arc's farewell
   page. That is the playbook Klarable needs: we have no customers, but we do
   have makers. (Strong.)
6. **The design philosophy is written down and quotable.** Charlie Deets
   (former design lead on Apple's Safari) wrote about "familiarity", "elevated"
   and the "novelty budget". Josh Miller's "Optimizing for Feelings" is the
   root of the art direction. Both translate directly to Klarable. (Strong.)
7. **Dia's SEO is only average. Copy the look, not the plumbing.** One H1,
   a canonical tag, Open Graph and alt text are all there. But there is no
   JSON-LD, no llms.txt, the sitemap uses a different host from the canonical,
   and every product demo is a picture or a video, so the words inside them
   are invisible to crawlers. Arc's farewell page does better: its product
   mocks are built in live HTML text. (Strong, checked in the HTML.)

---

## 2. Dia homepage teardown (diabrowser.com)

Source: https://www.diabrowser.com/ (HTML, CSS and assets fetched 4 Dec 2026).

### 2.1 Structure, top to bottom

| # | Section | Verbatim copy | What is shown |
| --- | --- | --- | --- |
| 0 | Nav | Logo, "What's New", "Apps", "Security", "Watch the trailer video" | Three links only |
| 1 | Hero | H1: **"More than a browser. A better workday."** CTA: "Download Dia for free". Sub: "Available for macOS and Windows" | Big serif DIA wordmark over a window of the product, on a Sunglow yellow field of tinted leaf shadows (`leaf-shadows-tinted.webp`) |
| 2 | Value, 3 steps | H2: "Dia reads between the tabs". 01 "Start your day two steps ahead". 02 "Synthesis you'll actually use". 03 "Find the answer without hunting it down" | One product screenshot per step. Step 01 is the Friday Brief with the Chase painting |
| 3 | Features | H2: "Built for how you actually work". Six cards: Profiles, Live Work, Better Meetings, Splits, Decks, Organized Tabs | Short looping product videos (Mux) |
| 4 | Privacy | H2: "Privacy first with you in control" | A mock settings panel with real toggle labels ("Block trackers: On", "Share content data: Off") |
| 5 | Close | H2: "Ready for a better day?" Same CTA | |
| 6 | Footer | Product, Resources, Company, Connect. "Designed and Built by The Browser Company of New York" | |

What stands out:

- **Seven words do the category and the benefit.** "More than a browser"
  names the category. "A better workday" names the outcome. A visitor knows
  what it is before scrolling. (Strong, seen.)
- **The close repeats the promise as a question:** "Ready for a better day?"
  The page opens and closes on one idea, the day. (Strong.)
- **Numbered steps, 01 to 03**, with one picture each. It reads like a short
  manual, not a list of features. (Strong.)
- **Privacy is shown, not claimed.** They draw the real settings panel. For
  Klarable this is the model for showing data safety to a cautious owner.
  (Strong for the pattern; Weak that it lifts conversion, untested here.)
- **There is no social proof on the homepage at all.** No logos, no quotes,
  no user counts. A well-funded company chose to sell on the product and the
  feeling alone. (Strong.) That is useful cover for Klarable, which has none
  yet.

### 2.2 Type and colour (from the CSS)

- **Display serif:** 205TF *Exposure*, loaded as a family of fixed "exposure"
  steps from +40 to -80, plus the variable font. It is used for headlines and
  for the brief's "The Friday Brief" title. (Strong, from the @font-face rules.)
- **Sans:** ABC *Oracle*. **Mono:** ABC *Favorit Mono* and *Quadrant Text Mono*
  (the painting captions are set in a mono). There is also *Ammer
  Handwriting*, used for handwritten touches. (Strong.)
- **Colour:** mostly near-white (#f8f8f8, #ffffff) and black text. Accents
  include Sunglow yellow (#FFB005, #ffd400) and a "creamsicle" gradient
  (#FFF1AC to #FF6F3C). (Strong.)
- **Motion:** 21 keyframe sets: marquees, a caret blink, "chroma-sweep",
  "page-enter". Mostly standard ease-out curves. 23
  `prefers-reduced-motion` rules. No CSS scroll-timeline: the scroll effects
  are done in JavaScript. (Strong.)

For Klarable: Dia uses three typefaces with three distinct jobs: a warm
display serif, a neutral sans and a mono for facts. Klarable already has
two of those jobs covered (Plex Sans for headlines and UI, Plex Mono for
times and IDs). The mono for credits and timestamps maps one-to-one onto Plex
Mono. Do not add a serif just because Dia has one. Klarable's FINAL.md fixes
Plex. (Moderate.)

### 2.3 Metadata and SEO hygiene

| Check | Dia | Note |
| --- | --- | --- |
| `<title>` | "Dia \| The browser for better days at work." | Brand + category + benefit |
| Meta description | "Dia is the browser for better days at work. Get answers without having to ask, produce beautiful ready-to-share outputs, and stay focused..." | Plain, descriptive |
| OG title | "Dia \| A browser you won't dread opening" | A different, more playful line on social cards |
| Canonical | https://www.diabrowser.com | Present |
| Headings | 1 H1, 5 H2, 13 H3 | Clean outline, but some sections are rendered twice (desktop and mobile copies), so the same H2 appears twice in the DOM |
| Alt text | Product images have descriptive alts ("Start your day two steps ahead"); the hero texture has `alt=""` | Correct use of empty alt for decoration |
| JSON-LD | **None** | No Organization or SoftwareApplication schema |
| robots.txt | Allows everything | |
| Sitemap | 140 URLs, but on `https://diabrowser.com/` while the canonical is `www.` | A host mismatch (non-www redirects to www with a 308) |
| llms.txt | 404 | |
| Product demos | PNG screenshots and Mux videos | The words in the demo are not crawlable |

Arc's farewell page (arc.net) does one thing better: its sidebar and tab mocks
are real HTML text (over 200 lines of tab names, Profile names and so on),
not screenshots. That keeps them sharp at any size, lets them animate, and
makes them readable by crawlers. (Strong, seen in the HTML.)

---

## 3. The Morning Brief: how the oil paintings work

Sources: homepage screenshot `dia-reads-01.png`; Windows page hero image;
release note 1.37.0 "Morning Brief"
(https://diabrowser.com/release-notes/1-37-0-morning-brief); Morning Brief
launch video poster frames; Wikimedia Commons file metadata for the two
paintings.

### 3.1 What the brief looks like

Two examples seen on Dia's own marketing:

**The Friday Brief, 04 Sep 2026** (homepage, step 01)
- Breadcrumb: "Made with Dia / The Friday Brief - September 4", with a Share button.
- Small Dia sun mark, centred, above the image.
- A wide landscape oil painting fills the content width: William Merritt
  Chase, *Gathering Autumn Flowers*, 1894/1895. Open sky, a field, two figures
  in white.
- Over the painting: "The" in italic, then "Friday Brief" in a large yellow
  serif, centred on the horizon.
- In the left margin, set vertically: "04 SEP 2026" in italic serif. In the
  right margin: "07:11 AM".
- Under the painting, left: an italic greeting, "Happy Friday. Your morning
  is wide open and nothing lands until the afternoon, so ease into it."
- Under the painting, right: a mono caption, "Gathering Autumn Flowers,
  William Merritt Chase, 1894/1895. oil on canvas".
- Then the first card: "Push your work forward" in italic serif, a yellow
  starburst sticker reading "Let's do it →", and a task: "Build the run of
  show for your All-Hands demo".

**The Wednesday Brief, 29 Jul 2026** (Windows page hero)
- Same layout. Painting: Horace Vernet, *Departure for the Hunt in the
  Pontine Marshes*, 1833, oil on canvas. A dark forest with fallen trees.
- Greeting: "Good morning. You have three meetings, two priorities, and clear
  skies until mid-afternoon."

**Launch film frames** (Morning Brief video, Mux)
- A reaction shot of a woman's surprised face, then a postcard of a painting
  pinned to a plain wall above an open book. The postcard appears to be
  Camille Pissarro's *Two Women Chatting by the Sea, St. Thomas* (my
  identification from the frame, not confirmed). Then the brief in a browser
  window floating over a painted background. Then "A better way to start your
  work day." and "diabrowser.com".
- The brief's footer in the film reads "Made for you by Dia using your Google
  Calendar, Slack, Notion, and GitHub", then "With love from" and a row of
  small avatars. (Strong, seen in the frame.)

### 3.2 Where the paintings come from

- Wikimedia Commons holds *Gathering Autumn Flowers* as "NGA 157922", dated
  "1894/1895", licence **CC0**, donated by the National Gallery of Art under
  its Open Access Policy.
  (https://commons.wikimedia.org/wiki/File:William_Merritt_Chase,_Gathering_Autumn_Flowers,_1894-1895,_NGA_157922.jpg)
- Commons holds the Vernet as "NGA 129432", also from the National Gallery of Art.
  (https://commons.wikimedia.org/wiki/File:Horace_Vernet,_Departure_for_the_Hunt_in_the_Pontine_Marshes,_1833,_NGA_129432.jpg)
- Dia's caption writes the date as "1894/1895" with a slash. That is the NGA
  catalogue's format, not the usual "1894–95".
- If the Pissarro identification is right, it is also an NGA work.

**Conclusion (Moderate):** Dia picks its brief headers from a museum
open-access collection, very likely the NGA's CC0 set. That means no licence
fees, no attribution required by law, and a large catalogue of high-resolution
scans. They credit anyway, as a design choice.

I found no Dia statement on *how* paintings are matched to a day (random,
by season, by weather or by mood). Both examples are calm landscapes with
small or no figures, mostly sky and field or forest, and no portraits,
religion, war or nudity. The Friday one is open and light ("nothing lands
until the afternoon"); the Wednesday one is darker and denser ("three
meetings, two priorities"). That hints the mood of the painting is matched to
the shape of the day. **Weak:** two examples only, no written confirmation.

### 3.3 Why it works (analysis)

1. **It reframes a status report as something you would want to open.** A
   report is a chore; a morning paper with a painting on the cover is a
   ritual. Dia's release note sells exactly this feeling: "Mornings are their
   own small defeat... We think it shouldn't have to feel like that, so we
   built the Morning Brief." (Strong for the stated intent.)
2. **Old masters say "taste" without saying "startup".** A 130-year-old oil
   painting reads as cultured, calm and grown-up. It does not date. It is the
   opposite of AI gradients and 3D blobs. (Weak: my reading, but consistent
   with the team's written philosophy, section 5.)
3. **The caption makes it honest.** Title, artist, year and medium, in a
   quiet mono face, turn a pretty picture into a cited source. It signals
   care and rights-awareness. (Moderate.)
4. **The data stays out of the painting.** The painting carries only the
   title, the date and the time. Tasks, meetings and links sit below in
   plain cards on white. Art is the cover, never the content. (Strong.)
5. **It is the hero of the marketing because it is the product's output.**
   Dia does not paint pretty scenes for the website; the website shows what
   the product makes, and what the product makes happens to be beautiful.
   (Strong.) This is the single most transferable idea for Klarable Field,
   whose output is also a daily report.

---

## 4. Brand art: hand-painted by an in-house painter

Source: release note 1.50 "Sunglow", 24 Sep 2026
(https://diabrowser.com/release-notes/1-50-sunglow).

Verbatim: "You choose to spend your day in Dia, so every surface you see
matters to us. That's why we're refreshing our brand, so that Dia feels
warmer, brighter, and made with care. Today's update sees the rollout of our
new brand design, led by BCNY'er An. An happens to be a talented painter, and
when he suggested bringing oil and canvas into Dia, we didn't hesitate to let
him run."

"...the effect is one of quiet optimism: a little art in your work day, a
little sunlight on your LED screen, a little joy in the mundane. Anywhere you
see fresh paint, it was done by hand, by An."

Items in the note are captioned "painted by An": the Sunglow Yellow app icon,
and "a custom, hand-brushed Dia icon" for each Profile colour on the New Tab
page. The changelog for Dia for Windows 1.3.0 (22 Oct 2026) logs "Refreshed
Dia Branding: Updates onboarding, new-tab artwork, connection dialogs, and the
app icon to Dia's new look." (Strong.)

What the brand art looks like (from images and video frames on the site):

- **Painterly, brushed, smeared landscapes** with very small human figures:
  three swimmers in a dusk lake (the Twitter card image), and a lone figure in
  a white hat in a dark green field (the Apps page banner). Heavy horizontal
  brush drag, close to motion blur. Low detail, high mood. (Strong, seen.)
- **The brand film** shows a painter at a wall-sized autumn landscape, sitting
  on a rock with a sketchbook, then painting a yellow half-sun on the horizon:
  the Dia logo, painted into the scene. Another frame shows a hand pencilling
  the DIA wordmark outline on paper. The film ends on "diabrowser.com".
  (Strong, seen in Mux poster frames at 3, 8, 15 and 25 seconds.)
- **The logo itself:** a sun half-risen over a curved horizon. On the Early
  Birds app icon it holds a dawn gradient (deep blue to pale pink). In the
  Sunglow refresh it is solid yellow. (Strong.)

What this tells us:

- **Process is content.** Showing the pencil, the brush and the person makes
  the claim "made with care" believable. (Moderate.)
- **The art is credited to a named person.** "painted by An" is a byline, the
  way an editor credits a photographer. (Strong.)
- **The art serves one metaphor (the day, the sun) in every piece.** A wall
  mural, an app icon and a New Tab texture are all the same idea at
  different sizes. (Strong.)

---

## 5. Designer and founder write-ups (primary)

All from "Keeping Tabs", The Browser Company's newsletter
(https://browsercompany.substack.com/feed, full text read).

### 5.1 "The strategy behind Dia's design", Charlie Deets, 17 Jun 2025
https://browsercompany.substack.com/p/the-strategy-behind-dias-design

Key ideas, verbatim where quoted:

- **"10am on a Tuesday morning".** "The first objective of Dia's design is to
  allow anyone to switch to Dia at 10am on a Tuesday morning." Anyone should
  be able to adopt it in the middle of a working day, with no learning cost.
- **Familiarity.** Dia "starts all core browsing features in a place where
  anyone who has used a browser before would immediately understand."
- **Elevated.** They add "extra convenience and craft on top of familiar
  features" but "only when it provides value above and beyond what a user is
  expecting." Example: "We extend the color of the page up into the active
  tab UI."
- **One obvious way.** "There should be a single obvious way to accomplish
  any task."
- **The novelty budget.** "Every product has a novelty budget. This is how
  much effort people will put into learning something new in order to get
  value out of it. In Dia we spend our novelty budget on our Chat features."
- **Brand feeling lives in a few moments.** "While Dia's overall design is
  quite restrained, in these moments we also aim to deliver our brand feeling
  through this UI." The mention pile "is mostly superfluous but aims to
  reinforce the value of adding context."
- The essay opens with a credited artwork: "In Advance of the Broken Arm,
  Marcel Duchamp. Photo: Fenja Cambeis, 2022."

**For Klarable:** the 55-year-old owner and the young site engineer both need
"10am on a Tuesday". The site should be familiar in structure (a normal
landing page: what it is, what you get, how it works, book a demo) and spend
its whole novelty budget on one or two moments: the crew block and the day's
report arriving. That matches taste.md's "professional first, playful second"
almost word for word. (Strong fit.)

### 5.2 "Optimizing for Feelings", Josh Miller, 7 Jun 2022
https://browsercompany.substack.com/p/optimizing-for-feelings

- Against pure metrics: "When our software optimizes for numbers alone... it
  appears doomed to lack a certain spirit, and a certain humanity."
- The neighbourhood-restaurant image: "handmade textile seat cushions, a
  caramel wood grain... these little, hand-crafted touches give our
  environment its humanity and spirit."
- Three moves: "First, look inward." "Second, look away from your screen...
  What can we learn from what came before us?" "Third, cede control to the
  individual."
- Names James Turrell, Coco Chanel, David Adjaye, Steve Jobs and Georgia
  O'Keeffe as people who borrowed from outside their field. "Borrow. Remix.
  Let it shape your work!"

This is the root of the painting direction. Old art is literally "looking
away from your screen" at "what came before us". (Moderate, my link; the
essay does not mention paintings in the product.)

### 5.3 Company values, "Notes on Roadtrips", June 2022
https://thebrowser.company/values

Five values, the fifth being **"Make them feel something"**. The page opens
on a credited artwork: David Hockney's "Pacific Coast Highway and Santa
Monica". (Strong.)

### 5.4 "Notes from the Belly of the Whale", 24 Nov 2026
https://browsercompany.substack.com/p/notes-from-the-belly-of-the-whale

- "When we started the Browser Company, we believed colors, levity, and
  personalization could be our small acts of resistance against an industry
  otherwise fixated on efficiency and optimization."
- "Good software knows how to make room for joy."
- Opens with Michelangelo's *Jonah* in the Sistine Chapel, credited, and uses
  William Anders' *Earthrise* (Apollo 8, 1968), credited.

### 5.5 Other posts with the same habit

Every long essay opens with a credited artwork or photograph, captioned
"Title, Artist. Place or Photo credit, year":

- "Letter to Arc members 2025": "Untitled (to a man, George McGovern) 2, Dan
  Flavin. Dia Beacon, 2024."
- "Your Tuesday in 2030": "Roden Crater, James Turrell. Photographed by
  Agostino De Rosa, 2009."
- "There and back again": "Variations on a Lighthouse Theme IV, Ida
  O'Keeffe" (spelled "O'Keeffee" in the post).
- "The Age of the App is Over": "Watercolors, by Susan Chiang".

**Pattern (Strong):** art in this company is always credited, always chosen
for meaning, and nearly always about light, land or a quiet human presence.
It is a house habit, years older than the Morning Brief.

### 5.6 "Designer Roundtable: building swipeable Profiles", Charlie Deets, 5 Aug 2026
https://browsercompany.substack.com/p/designer-roundtable-building-swipeable

The designers published a recorded conversation showing "design explorations
and the wide thinking we did along the way" and "craft details... we are
really proud of". Showing the work is part of the brand. (Strong.)

### 5.7 "Meet Parallax by Dia", 2 Dec 2026
https://browsercompany.substack.com/p/meet-parallax-by-dia

An experiment with the designer Erica Gorochow. It shows the company bringing
in outside artists for named collaborations, credited by name. (Strong.)

---

## 6. The release notes: a newspaper with bylines

Source: https://diabrowser.com/release-notes/ (sampled 1.20.0, 1.37.0,
1.38.0, 1.50) and https://diabrowser.com/changelog.

- **Styled as a newspaper.** Masthead "Dia Weekly", "Issue No.", "App
  Version" shown as rolling odometer digits, and a dateline: "June 25, 2026
  9:30 AM ET, Brooklyn, USA". Release 1.38.0 says it: "Dia's release notes
  now land dressed up like a newspaper. All the news that's fit to ship!
  Shipped by Kasper." (Strong.)
- **Every item has a byline.** "Shipped by Rosey", "Shipped by Alexandra",
  "prioritized by Tara", "cleared by Dustin", "navigated by Kyle", "painted by
  An", "Curated by The BCNY Team". The verb changes with the job. (Strong.)
- **Staff columns.** "Off The Clock" (a team member's perfume tray), a team
  playlist ("BCNY Faves"). (Strong.)
- **Honest about roughness.** "Things may not be perfect, they may break, and
  crash, and give you wonky outputs, so we're excited to explore the friction
  with you." (Strong.)
- **The changelog** lists every change by date, back to August 2025, each
  with a first-name "Shipped by". (Strong.)

**For Klarable:** with no customers, makers' bylines are the best honest
proof that real people stand behind the product. Two founders and named
contributors ("Built by Omar", "Field-tested with site engineers in Cairo"
only once that is true) give the page a human voice without inventing a
single quote. A dated "Field notes" or changelog page, with a "Cairo, Egypt"
dateline, also gives Google fresh, crawlable, first-party content. (Strong
for the pattern; the SEO lift is Moderate.)

---

## 7. Arc today: a farewell page

Source: https://arc.net/ (fetched 4 Dec 2026).

- Arc is shutting down on **22 December 2026**. Every old Arc URL I tried
  (/max, /search, /blog) now returns the farewell page with a canonical of
  `https://arc.net/`. (Strong.)
- **Hero:** "A farewell to Arc". "Arc is shutting down in 18 days". A live
  countdown. Then a calm, honest letter: "That's not an easy sentence to
  write."
- **A clear timeline:** October 22, November 23, December 22, each with
  exactly what changes. (Strong.)
- **Migration shown, not told:** "Bring your Arc setup to Dia", with six
  tabs (Spaces, Themes, Folders, Sidebar, Pinned Tabs, Air Traffic Control).
  Each shows an Arc concept and its Dia equivalent in a working **HTML
  mock** of the sidebar, with real tab names ("Road Trip", "Adventure Journal
  #36", "Best Jazz Albums of All Times"). (Strong.)
- **Signed by the team:** a signature from Josh, then "For everyone at" The
  Browser Company and **38 hand signatures** of named staff
  (`/farewell/assets/signatures/*.webp`). (Strong, counted in the HTML.)
- **Type:** Marlin Soft for text, Space Mono from Google Fonts. The OG card
  is black with the Arc logo and "A farewell to Arc" in a soft serif. (Strong.)

Takeaways for Klarable:

1. **Hand signatures beat logos when you have no logos.** A founders'
   signature block at the close of the page ("Omar Sadek, product and
   engineering. Mohammed Shoukry, customers.") carries the same "real people,
   real promise" weight. (Moderate.)
2. **Build product mocks in HTML.** The site already does this for the
   phone (`components/field/phone.tsx`, `report-screen.tsx`). Keep it. It is
   sharp, animatable and crawlable. (Strong.)
3. **A dated timeline is a trust device.** "What happens in your first week"
   (day 1 setup, day 2 first report, day 7 first weekly summary) would use the
   same pattern honestly. Only promise what is true. (Moderate.)

What I could not verify: the old pre-2025 arc.net homepage (gradients, the
"Arc is the Chrome replacement I've been waiting for" style quotes). Every
Arc URL now serves the farewell page, and I did not use an archive service.
Treat any memory of the old Arc site as unverified.

---

## 8. What Klarable should take, change, or refuse

Klarable's constraints (from brand/FINAL.md, taste.md, canon.md and
mascot-role.md): a white website ground with no cream; Plex Sans and Plex
Mono; ink, Sky, deep, sun and coral; the crew leads the site but never sits
on data; professional first; no invented customers, numbers or quotes;
culturally safe; English only.

### 8.1 Take

| # | Dia/Arc move | Klarable version | Evidence |
| --- | --- | --- | --- |
| T1 | Art serves the name's single metaphor (día = day, sun on the horizon) | Every piece of art serves "Built one day at a time": a day's work, laid course by course, the last block of today in Sky. Dawn and dusk on a site, the top course, the day's last block. Nothing off-metaphor | Strong (Dia) |
| T2 | The product's output is the hero picture | Make the **evening report** the star of the page: the PDF and the owner's view, shown big, real and readable, with invented site data. Dia sells the brief; Klarable sells the report | Strong |
| T3 | A full mono caption under every artwork or photo | Plex Mono caption: "Title, Artist, Year. Medium. Collection." or "Site photo, Place, Year. Photographer, licence." It fits the existing Wikimedia credit duty (CC BY / BY-SA) and turns it into a craft signal | Strong |
| T4 | Art is a framed rectangle on white, with margins and a caption | This is the right shape for Klarable's white-ground rule. The painting or photo sits like a plate in a book, never full-bleed behind text | Strong (fits FINAL) |
| T5 | The date and time set as editorial furniture (vertical "04 SEP 2026", "07:11 AM") | Klarable's own report header: "Thu 3 Dec, 18:42" in Plex Mono, with the site name. It also teaches the work week (Egypt Sat to Thu) without saying so | Moderate |
| T6 | Provenance footer: "Made for you by Dia using your Google Calendar, Slack, Notion..." | "Compiled from 6 entries by Eng. [invented name], site [invented]. Signed 18:31." Shows the report is assembled from real field input, not typed by a manager | Moderate |
| T7 | Bylines: "Shipped by Rosey", "painted by An" | "Drawn by" / "Built by" credits on the brand art and a founders' signature block at the close. No invented people | Strong |
| T8 | Familiar structure, one novelty budget | Normal landing page order. Spend novelty only on the crew block's moments and the "report lands" moment | Strong (Deets) |
| T9 | Show privacy as a real settings panel | Show the tenant and permission panel: "Owner sees all sites. Site engineer sees own site. Client sees nothing unless you share." Real labels, invented names | Moderate |
| T10 | Process film (a pencil drawing the wordmark; a painter at the wall) | A short film or GIF of the masonry wall being laid, or the Section wordmark being drawn on a grid. Process shows craft | Moderate |
| T11 | HTML mocks, not screenshots (Arc farewell) | Keep and extend the coded phone and report components. Never ship the key product proof as a flat PNG | Strong |
| T12 | One closing line that repeats the promise as a question ("Ready for a better day?") | A close that echoes the hero, e.g. a short question about tonight's report. Copy is for the copy track to decide | Moderate |

### 8.2 Change

- **Public-domain paintings: use with care, and probably not as the main
  art.** Dia's NGA landscapes work because a calm meadow suits "a better
  workday". For Klarable, a Western public-domain painting of building work
  in Egypt or the Gulf will often be **Orientalist** (a 19th-century European
  view of "the East"), which fails canon test 10 (culturally safe) and
  FINAL's rule against ruins and religious sites. Generic European
  construction scenes say nothing about Cairo. (Weak to Moderate: my
  reasoning, not tested with buyers.)
  - If used at all, keep them to one quiet editorial role (for example, a
    "Field notes" cover or the 404 page), and pick from CC0 sources only:
    National Gallery of Art Open Access, The Met Open Access, Art Institute of
    Chicago, Rijksmuseum, Cleveland Museum of Art. Check each work's licence
    on the museum page. Subjects: light on walls, scaffolding, brick and
    stone, work tools, dawn over open land. Avoid: religious scenes,
    battles, nudes, royalty, colonial or Orientalist scenes, ruins.
- **Commission instead: the "An" model.** The stronger move is Dia's second
  source: art made by hand by a named person. Commission an Egyptian painter
  or illustrator to paint a small series in the brand palette (Sky, deep,
  sun, coral on white): a site at first light, the top course with one Sky
  block, a site engineer's phone on a bag of cement at dusk, a mixer at rest.
  Credit them by name ("painted by ..."). Film the process. That gives
  Klarable art nobody else can have, avoids AI-art suspicion (canon 9,
  "nothing that looks generated"), and fits the Cairo shoot brief already in
  FINAL. (Moderate: strong precedent at Dia, untested for this audience.)
- **Do not copy the serif.** Dia's warmth comes partly from Exposure. Klarable
  is fixed on Plex. Get the warmth from the art, the crew and the copy, not
  from a new typeface. (Strong: FINAL rule.)
- **Do not copy the yellow-on-painting title treatment.** Yellow text over a
  busy painting has weak contrast in places. On Klarable, titles go on white
  above or beside the art, in ink. (Moderate: Dia's yellow on the Chase
  painting is readable in the sky area but would fail on most site photos.)

### 8.3 Refuse

- **No painting on the owner's data.** Dia keeps tasks out of the painting;
  Klarable's mascot-role rule is stricter still: no faces and no decoration on
  KPIs, money or anything the owner forwards. A painting may sit on the cover
  of a sample report on the *marketing* page; it must not sit on the real
  report's numbers. (Strong: mascot-role.md.)
- **No invented proof, even in the "brief".** Dia's sample brief uses invented
  names (Clare, Sarah) and says "SAMPLE REPORT" and "DEMO" on the page.
  Klarable must label any sample report the same way ("Sample report.
  Invented site and data.") and keep to invented private sites. (Strong:
  FINAL and canon; Dia shows the labelling pattern.)
- **No dark hero, no black.** Arc's farewell OG card is black; Klarable never
  uses dark mode or black. (Strong: FINAL.)

---

## 9. SEO and AI-assistant notes from this teardown

What to copy from Dia:
- A `<title>` built as brand + category + benefit: "Dia | The browser for
  better days at work." For Klarable, something like "Klarable Field | Daily
  site reports for contractors" (copy track to decide).
- One H1 that states the category and the outcome in plain words.
- Descriptive alt text on product images; empty alt on pure decoration.
- A canonical tag; a separate, more playful OG title for social cards.
- A long, dated, first-party changelog and release-note archive: 140
  sitemap URLs, mostly release notes. That is fresh, crawlable content that
  shows the product is alive.

What to do better than Dia:
- Add JSON-LD: `Organization` (name, url, logo, founders, contactPoint with
  contact@klarable.com) and `SoftwareApplication` for Klarable Field
  (applicationCategory BusinessApplication, operatingSystem Web, iOS, Android
  as true). Dia has none.
- Keep the sitemap host the same as the canonical host (Dia's do not match).
- Put the product proof in HTML text, not images (Arc does this, Dia does
  not), so crawlers and AI assistants can read what the report contains.
- Give every artwork and photo a real caption in the HTML (`<figure>` and
  `<figcaption>`), which helps image search and makes the licence visible.
- Avoid rendering the same section twice for desktop and mobile. Dia's DOM
  has duplicate H2s; use one responsive block instead.
- Consider an `llms.txt` with a plain summary of what Klarable is and does.
  It is cheap. Its effect on AI assistants is unproven (Weak), so treat it as
  a low-cost extra, not a strategy.

---

## 10. A concrete art brief for the Klarable page (proposal)

Grounded in sections 3, 4 and 8. For Omar to strike or keep.

1. **One metaphor:** the day's work, laid course by course. Every image
   answers "what got built today?".
2. **Three art sources, three jobs:**
   - *Product truth:* coded HTML mocks of the phone form and the evening PDF.
     They carry the explanation. They sit on white.
   - *Feeling:* a commissioned, hand-made series (painting or gouache) by a
     named Egyptian artist, in the brand palette, framed on white with a Plex
     Mono caption and a "painted by" credit. Two to four pieces on the whole
     page, never behind text.
   - *Reality:* real site photography (the interim Wikimedia set, then the
     Cairo shoot), always credited. Used where the claim is "this is a real
     place".
3. **The crew** stays the lead character in code (taste.md, 2 Dec). The art
   sets the scene the crew lives in; it never replaces the crew, and the crew
   never appears inside a painting.
4. **Caption format, always:** `Title, Artist, Year. Medium.` or
   `Place, Year. Photographer. Licence.` in Plex Mono, small, ink at reduced
   opacity, right-aligned under the frame, as Dia does.
5. **Process proof:** a short loop of the wordmark being drawn on its grid or
   the wall being laid, and a "how we made this" note with bylines.
6. **Sample report label:** every sample says "Sample report. Invented site
   and data." in the same mono.

---

## 11. Gaps and what I could not confirm

- **How Dia picks each day's painting** (random, seasonal, matched to the
  day's load). Two examples hint at mood matching. No written source found.
- **The designer An's full name** and any portfolio or interview. The
  release note gives only "BCNY'er An" and a portrait photo.
- **Who designed the 2025 Dia identity** (the serif DIA wordmark and the sun
  mark) before the Sunglow refresh. Not stated on any page I fetched.
- **The Pissarro identification** in the launch film is mine, from one frame.
- **The old Arc homepage**: every URL now serves the farewell page, and no
  archive service was used.
- **Third-party design press** (Brand New, It's Nice That, Fast Company
  interviews): not reached, because the search budget was exhausted. A
  follow-up run with search could add these.
- **Any conversion data**: The Browser Company publishes no landing-page
  test results. Nothing here proves that paintings lift demo bookings. The
  case for art rests on brand and recall, not measured conversion.

---

## Sources

Primary, fetched 4 Dec 2026:

- Dia homepage: https://www.diabrowser.com/ (HTML, CSS at
  /_next/static/css/cc654e3f0f534947.css, images dia-reads-01/02/03, leaf
  shadows, OG and Twitter cards, Mux video posters)
- Dia for Work: https://www.diabrowser.com/forwork
- Dia Security: https://www.diabrowser.com/security
- Dia Apps: https://www.diabrowser.com/apps
- Dia for Windows: https://www.diabrowser.com/windows
- Dia changelog: https://www.diabrowser.com/changelog
- Dia sitemap: https://www.diabrowser.com/sitemap.xml ; robots:
  https://www.diabrowser.com/robots.txt
- Release note 1.37.0 Morning Brief:
  https://diabrowser.com/release-notes/1-37-0-morning-brief
- Release note 1.50 Sunglow: https://diabrowser.com/release-notes/1-50-sunglow
- Release note 1.38.0: https://diabrowser.com/release-notes/1-38-0-closing-the-week
- Release note 1.20.0:
  https://diabrowser.com/release-notes/1-20-0-little-moments-big-feeling
- Arc farewell: https://arc.net/ (and og image https://arc.net/farewell/og.png)
- The Browser Company: https://thebrowser.company/ ; values:
  https://thebrowser.company/values
- Keeping Tabs RSS (full text of 15 posts): https://browsercompany.substack.com/feed
  - https://browsercompany.substack.com/p/the-strategy-behind-dias-design
  - https://browsercompany.substack.com/p/optimizing-for-feelings
  - https://browsercompany.substack.com/p/notes-from-the-belly-of-the-whale
  - https://browsercompany.substack.com/p/letter-to-arc-members-2025
  - https://browsercompany.substack.com/p/designer-roundtable-building-swipeable
  - https://browsercompany.substack.com/p/meet-parallax-by-dia
  - https://browsercompany.substack.com/p/your-tuesday-in-2030
- Painting provenance (Wikimedia Commons, NGA Open Access donation, CC0):
  - https://commons.wikimedia.org/wiki/File:William_Merritt_Chase,_Gathering_Autumn_Flowers,_1894-1895,_NGA_157922.jpg
  - https://commons.wikimedia.org/wiki/File:Horace_Vernet,_Departure_for_the_Hunt_in_the_Pontine_Marshes,_1833,_NGA_129432.jpg

Klarable internal: brand/FINAL.md, brand/taste.md, brand/canon.md,
brand/system/mascot-role.md.
