# 09. "Focus on Aave and the Grok bot": what the founder likely means

Research date: 30 November 2026. Written for a designer who cannot see the
images. Every claim is marked **[verified]** (an official post, a primary
source quoted in search excerpts, or a page I fetched) or **[inferred]** (my
reading, or third-party recreations). Most design sites (x.ai, aave.com,
lirona.me, memorabl.es, novra.design, dev.to, 60fps.design) were blocked by
this session's network, so much of this rests on search excerpts and on two
open-source code recreations on GitHub that I could read in full.

## The short answer

"The Grok bot" almost certainly means **Grok Bot's mascot icon**, launched by
xAI on 11 August 2026. It is a flat, single-colour shape (circle, cloud,
flower, ghost, star and so on) with two white pill-shaped eyes, animated in
code so that its shape, state and expression morph smoothly into each other.
It was animated by **Benji Taylor**, X/xAI's head of design and formerly Aave's
chief product officer and Family's founder. That is the link the founder has
probably noticed: the same designer behind the Aave and Family characters he
already admires made the Grok bot. It is not the Grok companions (Ani, Rudi,
Valentine), and not the Grok logo.

"Aave" in the same sentence most likely means the **ghost as a character
system**: the 2024 flat ghost with emotion variants, and the 2025-26 "Ghostly"
system with 3D ghosts. Together the two say: **one simple creature, a face made
mostly of eyes, and a whole personality carried by motion and state.**

---

## 1. Grok Bot's mascot

### 1.1 What it is and where it came from **[verified]**

- **Product.** Grok Bot is xAI's product of persistent AI agents ("always-on
  AI agents that run on cloud computers"), launched 11 August 2026 in early
  access on desktop and iOS. Each user has a roster of named Bots, each with
  its own memory, computer and scheduled "Routines". Users customise each
  bot's **colour, shape and personality**, and the mascot appears in the app
  dock and on screens. X trending summary:
  https://x.com/i/trending/2087312709960270330 ; xAI essay "Designing Grok Bot
  for a world of persistent agents": https://x.ai/news/designing-grok-bot
  (blocked here; summarised by https://xiaohu.ai/en/article/designing-grok-bot-persistent-agents/
  and https://www.zenml.io/llmops-database/designing-persistent-multi-agent-workflows-for-grok-bot).
- **Benji Taylor's post** (head of design, X/xAI): "Had a lot of fun animating
  our new Grok Bot icon. It's entirely made in code, with every state, shape
  and expression able to morph smoothly into the other. And of course, I made
  it with Grok Build." https://x.com/benjitaylor/status/2087227155076046995
- **Credits.** Taylor credited the original icon design to Kenneth Kuh, Justin
  Jay Wang, Luke Barker and John Bai (per search excerpts of the thread). John
  Bai later put the bot into the Mac notch (a design case study,
  https://www.novra.design/case-studies/grokbot, blocked; excerpt only).
- **Taylor's background.** X hired him as design lead in March 2026. Before:
  founder of Los Feliz Engineering (Family wallet), chief product officer at
  Aave, design lead at Base.
  https://piunikaweb.com/2026/03/26/x-benji-taylor-design-lead-grok-algorithm-change/
- **Why the bot has a face.** The xAI essay lists the states a Bot can be in:
  "A Bot may be idle, thinking, working, waiting, blocked, or done." The team
  chose to **show state through the avatar itself** rather than add a separate
  indicator per state, which would "add another layer of UI" for users to
  read. Its motion is meant to reassure people the Bot is still alive and
  working while they are away. (Quoted in search excerpts and in
  https://github.com/DominikScholz/open-bot-avatar/pull/17 .)

### 1.2 What it looks like **[mostly inferred from recreations; consistent across sources]**

Sources: the fan recreation https://github.com/ThePeeps191/grok-bot-characters
(fetched), the reproduction https://github.com/sheng-yh/Reproduce-grok-bot-icon
(fetched, "a faithful reproduction of the Grok Bot icon from x.ai/bot"), and
https://github.com/DominikScholz/open-bot-avatar (its PRs say parts were
"ported from the script behind the demo on x.ai").

- **Body: a flat silhouette, nothing else.** One solid colour. No outline, no
  shading, no gradient, no mouth, no limbs. It reads like an app icon that
  happens to be alive.
- **Shapes: a menu of friendly silhouettes.** The "New Bot" dialog reportedly
  offers 13: circle, cloud, tilted square, sparkle, clover, pebble, flower,
  drop, pill, triangle, pentagon, burst, hexagon. Recreations add egg,
  squircle, star, heart, **ghost**, blob, shield, leaf. Every silhouette is
  soft-cornered, chunky and simple enough to read at 16 px.
- **Colours: 11 flat colours** in the picker: black, brown, red, tangerine,
  orange, green, teal, blue, purple, pink, gray. The default seen in coverage
  is a dark (near-black) body. The bot takes on the user's chosen colour, so
  the system's identity lives in the eyes and motion, not in a brand hue.
- **Eyes: the whole face.** Two **white, rounded vertical pills** (tall
  capsules), set close together, sitting **up and to the right of centre**,
  tilted about 20 degrees, as if the bot is glancing up and sideways. On light
  bodies the eyes turn dark. When the bot turns, the eyes foreshorten and slide
  around the body's edge, which makes a flat shape feel like a 3D object.
- **Expressions** (eye shapes that morph point by point, never swap): normal
  pill, happy (an upward arc, like a smiling closed eye), squint, surprised
  (round), sleepy, sad, focused, and waiting slits (two flat parallel lines).
- **States** (official six, appearance from recreations):
  - **Idle**: breathes and sways, blinks, looks around; follows the cursor; now
    and then winks, bounces or "spits" (a small particle pop).
  - **Thinking**: the body is replaced by three dots that hop in turn.
  - **Working**: eyes narrow and dart; the body bobs quickly and leans into its
    work; in the open recreation, ribbons in shades of the body colour sweep
    round it every few seconds.
  - **Waiting**: leans to one side, eyes become flat slits, sighs.
  - **Blocked**: becomes an exclamation mark that jumps and shakes.
  - **Done**: spins (a 3D roll toward the viewer, eyes sliding off the edge
    while the back faces you), celebrates, rests, spins the other way.
- **Motion quality.** Shapes are rings of 72 to 96 points, each driven by a
  damped spring, so morphs have a **jelly-like wobble**. Squash, bounce, gaze
  and blink are all springs. One animation loop runs every bot; off-screen bots
  pause; reduced motion is respected. The feel is soft, weighty, slightly
  goofy, never twitchy.
- **Where it appears.** App dock and icon, the bot roster, chat headers, the
  Mac notch, and as a favicon/static SVG.

### 1.3 What it is not

- **Grok companions** (July 2025): Ani (3D goth anime girl), Rudi/Bad Rudi (3D
  red panda), Valentine. Realistic-ish 3D characters, controversial for sexual
  and vulgar content. Wrong reference for a B2B brand and almost certainly not
  what the founder means. https://www.nbcnews.com/tech/internet/grok-companions-include-flirty-anime-waifu-anti-religion-panda-rcna218797 ;
  https://www.engadget.com/ai/groks-ai-chatbot-now-includes-companions-for-you-to-romance-133017601.html
- **"Groklet"**, a teal alien the community made up in 2025 (Grok's own X
  account called it its mascot, https://x.com/grok/status/1917836672924017089).
  Fan culture, not xAI design.
- **The Grok logo**: an abstract slash/black-hole mark with no face.

### 1.4 Caution **[unverified]**

An X post claims a startup (Knoware) sued SpaceX and xAI, saying Grok Bot's
face copies its logo: "a dark, round character with two tall pill-shaped eyes
that blink and follow your cursor", designed July 2025.
https://x.com/GivnerAriel/status/2126337312917221406 . I found no court record
or press to confirm it. The point stands either way: **a dark blob with two
tall white pill eyes is now a crowded, recognisable signature.** Klarable must
not use it.

---

## 2. Aave's ghosts, 2024 to 2026

Earlier file 02-aave-family.md covers the history. What is new or relevant
here:

### 2.1 The flat ghost as a character **[verified]**

- Aave's ghost mascot is named **Ronnie** ("a friendly ghost mascot",
  https://aave.com/brand ; https://github.com/aave-dao/aave-brand-kit).
- The 2024 logomark is a cleaner ghost with subtler eyes
  (https://medium.com/@mariesiegrist/aaves-2024-rebrand-from-defi-dark-mode-to-a-playful-minimalism-7d6ad5173ac8).
- The brand kit says the ghost "can show a range of emotions through facial
  expressions"; variants "should not replace the primary symbol, but can
  enhance personality in specific situations, such as animated content".
  Sub-brand ghosts change only the eyes: **Community = star eyes, Events =
  heart eyes, DAO = rhombus eyes.**
- Illustrations of Ronnie are **semi-transparent and blend with solid
  background colours**, in colours from the extended palette.

### 2.2 "Ghostly" and the 3D ghosts (2025-26) **[partly verified]**

- **Lirona** (studio of Liron Eldar-Ash) lists a 2026 project with Aave Labs:
  **"Ghostly", "a flexible visual framework inspired by the Aave ghost
  itself"**. Instead of a static symbol, the ghost became **"a system of
  behaviors"** balancing structure and fluidity, across type, colour, layout,
  data visualisation, iconography, illustration and messaging, meant to scale
  to product, campaigns, social, events and physical installations. Built on
  **layering**: each component "bursting with personality on its own",
  opening more options when combined. Deliverables include a **3D asset
  library** and a motion system; 3D artists credited as Jesseter Wang and
  Victoria Kociman; the toolkit also has 3D iconography and **two character
  illustration styles**. https://www.lirona.me/aaveghost (blocked; search
  excerpts and a LinkedIn post by Eldar-Ash).
- A UI showcase describes the aave.com **careers section** with **animated
  value cards featuring 3D ghost mascots on lavender gradients**
  (https://uiuxshowcase.com/x-posts/aave-cards/, blocked).
- The Aave iOS app (early access August 2026, "Ghost Passes" to skip the
  waitlist, https://x.com/0xKolten/status/2092644435477639488) uses **3D
  onboarding animations: rotating coins, spinning clock hands, padlocks**
  (https://60fps.design/apps/aave, excerpt). No source confirms ghosts in
  onboarding.

### 2.3 Material, light, colour, eyes: what I could not verify

No accessible source describes the 3D ghosts' material. **Inferred**, from the
brand's documented semi-transparent illustrations, lavender gradients and
"Ghostly" name, and from the earlier file's notes: a soft, rounded, glossy or
softly translucent purple-to-lavender body with gentle studio light, a
rounded head flowing into a wavy skirt, and the logomark's two small dark eyes.
The designer should **open lirona.me/aaveghost and aave.com/careers in a
browser before drawing anything** and note: finish (matte vinyl, glossy
plastic, frosted glass), rim light, eye shape, and whether the ghosts have
arms or poses.

---

## 3. What the two have in common

Both come from the same lineage (Benji Taylor: Family, then Aave, then Grok
Bot), which is probably why the founder put them in one sentence. Shared
traits:

1. **One base creature, many variants.** Aave: one ghost, sub-brands change
   only the eyes. Grok: one face, the user picks the body shape and colour. The
   character is a *system*, not a drawing.
2. **The face is just eyes.** No mouth, no nose, no limbs. Eye shape (pill,
   arc, slit, star, heart, rhombus) does all the emotional work. This keeps
   the character small, legible and calm, and fits a serious product.
3. **Flat or simple form, rich motion.** The silhouette is icon-simple; the
   personality lives in springs, blinks, glances, squash and morphs.
4. **The character has a job.** Grok's bot *is* the status indicator: idle,
   thinking, working, waiting, blocked, done. Aave's ghost marks community,
   events, DAO. Playfulness is functional, not decoration.
5. **Restraint around it.** Both sit in otherwise quiet, minimal interfaces.
   The character is the one moment of warmth.
6. **Made to live in product**: app icon, dock, notch, favicon, cards. Built
   in code (Grok) or as a 3D library (Aave) so it can be reused everywhere.

## 4. Transferable principles for Klarable (not the signatures)

Do not copy: a ghost; a dark blob with two white tilted pill eyes; purple and
lavender; heart/star eyes as sub-brand markers. Do take:

1. **Give the character a real job in the product.** Klarable Field's daily
   site report has natural states: draft, uploading, waiting for approval,
   blocked (missing photos, late report), done/approved, sync offline. A
   character that *shows* these states on a foreman's phone and on the
   owner's dashboard earns its place in a B2B tool, exactly as Grok's bot did.
2. **Design a face system first, a body second.** Pick one distinctive eye
   language that is Klarable's own (derive it from the name's "clarity" or
   from site tools: a level's bubble, a plumb line, a hard-hat brim, a survey
   target). Define 6 to 8 expressions as eye-shape changes only.
3. **One silhouette family, not one drawing.** Like Grok's 13 shapes or Aave's
   eye-swapped sub-brands, let Field, Sales and Office be variants of one
   creature (a different silhouette or accessory, same face).
4. **Icon-simple at 16 px.** Test the character as a favicon and a status dot
   before any 3D or illustration work.
5. **Motion is the personality.** Specify springs (soft overshoot, settle),
   idle behaviours (blink, glance, breathe), and one signature celebration for
   "report approved". Respect reduced motion. Calm, not hyper: users are
   engineers on a site, not gamers.
6. **Keep the rest of the brand quiet.** Let the character be the one warm
   element against a restrained type and colour system.
7. **Plan for both flat and 3D.** Flat/code version for product UI; a 3D
   rendering (like Aave's library) for marketing, onboarding and events.
8. **Check for collisions.** Search for "pill eyes" mascots and AI-agent
   avatars before locking the face; this space filled up fast in 2026.

## Sources

- https://x.com/benjitaylor/status/2087227155076046995
- https://x.com/i/trending/2087312709960270330
- https://x.com/huxlab/status/2087424520755814823
- https://x.ai/news/designing-grok-bot
- https://xiaohu.ai/en/article/designing-grok-bot-persistent-agents/
- https://www.zenml.io/llmops-database/designing-persistent-multi-agent-workflows-for-grok-bot
- https://github.com/ThePeeps191/grok-bot-characters
- https://github.com/sheng-yh/Reproduce-grok-bot-icon
- https://github.com/DominikScholz/open-bot-avatar/pull/17
- https://github.com/DominikScholz/open-bot-avatar/pull/14
- https://memorabl.es/work/grok-bot-mascots
- https://www.novra.design/case-studies/grokbot
- https://designcompass.org/en/2026/08/12/grok-bot-ai-teammate/
- https://piunikaweb.com/2026/03/26/x-benji-taylor-design-lead-grok-algorithm-change/
- https://x.com/GivnerAriel/status/2126337312917221406
- https://www.nbcnews.com/tech/internet/grok-companions-include-flirty-anime-waifu-anti-religion-panda-rcna218797
- https://www.engadget.com/ai/groks-ai-chatbot-now-includes-companions-for-you-to-romance-133017601.html
- https://x.com/grok/status/1917836672924017089
- https://aave.com/brand
- https://github.com/aave-dao/aave-brand-kit
- https://medium.com/@mariesiegrist/aaves-2024-rebrand-from-defi-dark-mode-to-a-playful-minimalism-7d6ad5173ac8
- https://www.lirona.me/aaveghost
- https://uiuxshowcase.com/x-posts/aave-cards/
- https://60fps.design/apps/aave
- https://x.com/0xKolten/status/2092644435477639488

## Addendum (30 Nov, seen directly after x.ai was allowed)

Screenshots: `refs/grok-bot-page.png`, `refs/grok-bot-avatars.png`,
`refs/grok-bot-headline.png`. Verified by eye:

- Each bot is one flat shape (circle, soft rounded squircle that is slightly
  irregular) in one saturated colour (teal-green, indigo, violet, blue,
  orange, green) with a very soft top-lit gradient (lighter at the top).
- The face is two small white rounded pills, slightly tilted, placed toward
  the direction the bot looks (up-right, down, or horizontal "dashes"). The
  eyes move around the body; that is the whole expression system.
- The bots are a team: each has a name and a job ("Launch Bot", "Inbox
  Manager", "Expense Manager", "Chief of Staff") and a status line in the
  list ("report filed. 9 receipts, nothing outstanding.").
- In the hero headline the bot is set inline as a glyph: "Meet [bot] Grok Bot",
  black, at cap height, eyes looking down-right.
- Page product line: "AI teammates you can give real work to."

What to take (principles): one simple body, eyes as the only face, gaze by
moving the eyes, a cast of colours/shapes each with a job, the character used
as a typographic glyph. What not to take: a smooth blob with two white tilted
pills (that is Grok Bot's signature and is now crowded).
