# A3. Motion and interaction craft: a rulebook for the Klarable page

Track: Emil Kowalski's articles, the interfaces.dev and Rauno guidelines,
Apple HIG motion and the two Apple spring talks, Josh Puckett's DialKit,
CSS scroll-driven and scroll-triggered animations, View Transitions, spring
physics. Output: one rulebook the landing page is built and reviewed against.

Written 4 Dec 2026. Reads with `brand/handoff/motion/README.md` (the brand's
motion system, which this rulebook extends and never overrides),
`benchmarks/b1-granola.md` (how Granola scrolls),
`conversion/c5-length-story-motion.md` (what motion does to understanding),
`art/a2-art-on-sites.md`, `brand/taste.md`, `brand/system/mascot-role.md`.

Evidence scale:
- **Strong**: standards body (W3C), browser vendor docs, peer-reviewed or
  large measured data, or a thing I measured in this repo.
- **Moderate**: respected practitioner with shipped work (Emil Kowalski,
  Rauno Freiberg, Apple design talks, NN/g qualitative testing).
- **Weak**: my judgement.

---

## 0. Method and limits

- **Web search was not available.** The shared search budget for this run
  was spent before this track started. Every source below is a page I
  fetched directly by its known address, or the npm registry record (for
  DialKit). Nothing is from a listicle. Nothing is quoted from memory.
- **Not reachable:** the interfaces.dev "Interface cheat sheet" (issue 18)
  sits behind its magazine site; the landing page only lists it. I used
  Rauno Freiberg's open "Web Interface Guidelines" (interfaces.rauno.me) and
  Vercel's design guidelines, which grew from the same list, instead. The
  Apple HIG Motion page renders in JavaScript; I read its JSON source.
  Two Rauno and Emil items came through summaries, not full text.
- **I also read the code.** `apps/website/src` (globals.css, motion.css,
  tokens, v2 components) and the brand motion system, so section 6 audits
  the live page against the rules.

---

## 1. The rulebook in twelve lines

1. **Motion explains a change or confirms an action. Nothing else moves.**
   (Apple HIG, Emil, Vercel, NN/g: all say the same.)
2. **Scroll is the only clock for the story.** Story motion is tied to
   scroll with CSS scroll timelines, never hijacked. No Lenis, no snap, no
   pinned 300vh scrubs with text in them.
3. **Settle, don't bounce.** Brand and UI curves never pass 1. Only the
   crew may overshoot. This already is the brand rule; the sources back it
   (Apple: start at 100% damping; bounce only when a gesture had momentum).
4. **Fast for UI, slower only for the story.** Press 90 ms, UI 160 to
   240 ms, reveals 420 ms, never more than 560 ms for anything a visitor
   waits on. Story beats can be longer because the visitor's hand drives
   them.
5. **Reveal once, then stay put.** Content that reveals on scroll never
   replays or reverses (NN/g parallax study). Use scroll-triggered or
   once-only reveals for content; scroll-linked (reversible) motion only for
   art.
6. **Never hide the headline or the CTA behind an animation.** The hero
   text, the subline and the "Book a demo" button are on screen in the first
   paint. Art may animate around them.
7. **Transform, opacity, clip-path. Nothing else is animated on scroll.**
   No height, width, top, left, box-shadow or CSS-variable-per-frame.
8. **Never animate from scale(0).** Start at 0.95 or higher. Press at 0.97.
9. **Origin-aware and spatially honest.** Things grow from what opened
   them and leave the way they came.
10. **Reduced motion is designed, not deleted.** Under `reduce`, travel and
    scale go to zero, fades and color stay, the crew holds its end pose,
    and every scroll effect shows its final frame.
11. **One celebration on the page, earned.** The report-sent moment gets
    the crew's real celebration. Nothing else on the page celebrates.
12. **Tune live, review the next day, test on a cheap Android.** DialKit in
    development only; values go back into tokens, never stay as magic
    numbers.

---

## 2. What the sources say

### 2.1 Emil Kowalski (Moderate, very consistent across six articles)

Sources: "You Don't Need Animations", "Great Animations", "7 Practical
Animation Tips", "The Magic of Clip Path", "Agents with Taste",
"Developing Taste" (all at emilkowal.ski/ui/...).

- **Ask the purpose first.** Valid purposes: explain how a feature works,
  confirm a press, ease in something that would otherwise pop, and delight.
  "Sometimes the best animation is no animation."
- **Frequency decides.** Delight is for rare moments. Things seen many times
  a day get no animation. Keyboard actions: "You should never animate
  them."
- **Durations.** "Keep UI animations under 300ms." A 180 ms dropdown feels
  more responsive than a 400 ms one. In "Agents with Taste": micro
  interactions 100 to 150 ms, tooltips and dropdowns 150 to 250 ms, modals
  and drawers 200 to 300 ms; exits about 20% faster than entrances; bigger
  elements and longer travel get longer durations. He exempts marketing
  sites from the speed rule ("Outside marketing sites...").
- **Easing.** ease-out for anything entering or leaving; ease-in-out for
  things moving on screen; ease for hover; linear only for constant motion.
  Built-in CSS easings "are usually not strong enough": use custom curves.
- **Scale.** Press `scale(0.97)` on `:active`. Never animate from
  `scale(0)`; start at 0.9 or higher (0.93 to 0.95 in his examples).
- **Origin.** Set `transform-origin` to the trigger.
- **Blur as a bridge.** If a crossfade still feels off, add about 2 px of
  `filter: blur()`; keep it under 20 px.
- **Performance.** Animate transform and opacity. Hit 60 fps or nothing
  else matters. CSS and WAAPI keep running when the main thread is busy;
  requestAnimationFrame-based libraries do not.
- **Interruptible.** CSS transitions retarget mid-flight; keyframe
  animations do not. Use transitions for anything a user can toggle.
- **Clip-path.** `inset()` reveals are hardware accelerated, cause no
  layout shift and need no wrapper. His image reveal:
  `clip-path: inset(0 0 100% 0)` to `inset(0)` over 1 s with
  `cubic-bezier(0.77, 0, 0.175, 1)`. For scroll reveals that should not
  reverse, he sets the scroll offset so the effect ends before the user
  scrolls past.
- **Process.** Tune until it feels right, then look again the next day.

### 2.2 Rauno Freiberg (Moderate)

Sources: "Web Interface Guidelines" (interfaces.rauno.me), "Invisible
Details of Interaction Design" (rauno.me/craft/interaction-design).

- Interaction durations **under 200 ms**.
- **Values proportional to the trigger:** dialogs scale in from about 0.8,
  not 0; buttons press to about 0.96, not 0.8.
- Frequent, low-novelty actions get no extra animation.
- **Looping animations pause when off-screen.**
- Smooth scrolling for in-page anchors, with an offset for the header.
- Hover states only under `@media (hover: hover)`.
- `<video>` needs `muted` and `playsinline` to autoplay on iOS; pause or
  unmount off-screen videos on iOS.
- Large `blur()` on filter or backdrop-filter is slow; scaling filled
  rectangles bands, use radial gradients.
- `will-change` only during a slow animation, as a last resort.
- Use refs, not React state, for per-frame values.
- Principles from the essay: reuse real-world metaphors; motion keeps
  momentum; everything is interruptible; motion establishes where things
  come from (spatial consistency); frequency kills novelty.

### 2.3 Vercel design guidelines (Moderate; derived from Rauno's list)

Source: vercel.com/design/guidelines.

- Prefer CSS, then WAAPI, then JS libraries.
- Animate transform and opacity; "Never `transition: all`."
- Animate only to clarify cause and effect or for deliberate delight.
- Input can cancel animation.
- No autoplay except muted, non-essential loops; anything over 5 s next to
  content needs pause, stop or hide.
- SVG: transform `<g>` wrappers with `transform-box: fill-box`.
- Loading states: show after 150 to 300 ms, stay at least 300 to 500 ms.
- Hit targets at least 24 px, 44 px on mobile.
- Test iOS Low Power Mode and macOS Safari; profile with CPU throttling.
- Looping art: `<video autoplay muted loop playsinline>` over GIF, with a
  still alternative, gated by reduced motion.

### 2.4 Apple (Moderate to Strong for perception claims)

Sources: HIG "Motion" (JSON source of
developer.apple.com/design/human-interface-guidelines/motion); WWDC18
"Designing Fluid Interfaces"; WWDC23 "Animate with springs".

- HIG: "Add motion purposefully, supporting the experience without
  overshadowing it. Don't add motion for the sake of adding motion."
- HIG: "Make motion optional." Never the only carrier of information.
- HIG: "Aim for brevity and precision in feedback animations."
- HIG: "generally avoid adding motion to UI interactions that occur
  frequently."
- HIG: "Let people cancel motion... don't make people wait for an animation
  to complete before they can do anything."
- HIG (visionOS, but about human vestibular limits): avoid sustained
  oscillation, especially near 0.2 Hz; give people a stationary frame of
  reference; avoid motion in the periphery. Applies to us as: no slow
  bobbing loops in the art, and big moving art sits inside a still frame.
- WWDC18: "people are really, really sensitive to latency." "Everything
  needs to respond instantly." Feedback on touch-down, confirm on touch-up.
- WWDC18: springs described by **damping** and **response**, not duration.
  "we recommend starting with 100% damping, or no overshoot." Overshoot
  only "if the gesture that's driving the motion itself has momentum"
  (tap to open Now Playing: 100%; swipe to dismiss: 80%).
- WWDC18: exits mirror entrances (spatial consistency); rubber-banding
  tells people they hit an edge without a hard wall.
- WWDC23: springs set by **duration and bounce**. "A bounce of 0 feels like
  a smooth, gradual change... around 15%... the long tail feels a little
  more brisk... 30%, you do start to feel some noticeable bounciness."
  "be cautious about using values higher than around 0.4." "When you're not
  sure, use a spring with bounce 0." Springs keep velocity when retargeted,
  which is why interrupted motion feels continuous.

### 2.5 Spring physics on the web (Strong for the API facts)

Sources: Josh Comeau, "A Friendly Introduction to Spring Physics";
motion.dev/docs/spring; Chrome "CSS linear() easing function".

- Mass, stiffness (tension), damping (friction). Comeau: high-friction
  springs give "buttery-smooth" motion with no bounce. He would not use
  springs for colour or opacity.
- Motion (the library) exposes `visualDuration` plus `bounce` (default
  0.25), the same model as Apple's WWDC23 API. `bounce: 0` is critically
  damped.
- CSS has no native spring, but `linear()` (Chrome 113, Firefox 112,
  Safari 17.2) can sample one. More stops, smoother curve. Generate it with
  Jake Archibald and Adam Argyle's linear() generator or Motion's
  `spring()` helper; never hand-write it. The brand already ships one:
  `--ease-crew: linear(0, 0.42 12%, 0.86 28%, 1.03 42%, 1.01 58%, 1)`.
- **What this means for us:** CSS cubic-beziers for everything (no
  library), springs only where something is retargeted mid-flight (the
  crew's gaze, a dragged element) and in the crew's own code, which already
  runs its own fixed-step spring (`components/crew3/stage.tsx`).

### 2.6 DialKit, Josh Puckett (Strong for what it is; I read the npm record)

Source: npm registry, `dialkit` 2.2.1 (first published 24 Jan 2026, last
updated 14 Nov 2026), repo github.com/joshpuckett/dialkit.

- "Live controls for tuning interfaces. Adjust values, compare versions,
  and edit animation timing in your running app." React, Solid, Svelte,
  Vue and plain JS. React adapter needs `motion`; the vanilla adapter has
  no runtime dependencies.
- Controls include sliders, toggles, colour, XY pad, and **spring**
  (`visualDuration`, `bounce`) and **easing** (`duration`, cubic-bezier)
  editors with "Easing, Time, and Physics modes"; a timeline; persist and
  compare versions.
- **How we use it:** dev-only, in a branch, to tune the hero art, the
  report-sent celebration and the scroll ranges on real devices with Omar
  watching. Use the vanilla adapter so the page keeps its no-library rule.
  Write the winning values back into `brand/handoff/tokens` and rebuild.
  It never ships to production.

### 2.7 Scroll-driven animations in CSS (Strong)

Sources: MDN "CSS scroll-driven animations"; Chrome "Animate elements on
scroll with scroll-driven animations"; WebKit "A guide to scroll-driven
animations with just CSS"; Chrome "Scroll-triggered animations".

- `animation-timeline: scroll()` ties progress to a scroller; `view()`
  ties it to an element crossing its scrollport. Ranges: `cover`, `entry`,
  `exit`, `contain`, `entry-crossing`, `exit-crossing`, with offsets like
  `entry 25% cover 50%`. Ranges use the untransformed box, so a transform
  on the subject does not move its own range.
- Chrome: these run "off the main thread" when they animate composited
  properties. Use `transform: scaleX()` for a progress bar, not `width`.
- Gotchas: `animation-duration` must be `auto`; `animation-timeline` must
  come **after** the `animation` shorthand or it is reset.
- Support (from the vendor pages, 2026): Chrome and Edge 115, Safari 26
  (WebKit's own article), Firefox listed by Chrome's page at 159. Treat it
  as progressive enhancement anyway: wrap in
  `@supports (animation-timeline: view())`. Granola does exactly this
  (`b1-granola.md`).
- **Scroll-triggered animations** (`timeline-trigger`, `animation-trigger`)
  arrive in **Chrome 145** (2026): a normal timed animation that starts when
  an element crosses a scroll offset, can play once, and needs no
  IntersectionObserver. This is the correct primitive for "reveal once".
  Until it is broad, keep the IntersectionObserver fallback we already have
  (`components/site/reveal.tsx`).

### 2.8 View Transitions (Strong)

Sources: Chrome "View transitions"; MDN "Using the View Transition API";
React docs `<ViewTransition>`.

- Same-document: `document.startViewTransition()`, Chrome 111, Firefox
  144, Safari 18. Cross-document: `@view-transition { navigation: auto; }`
  on both pages, same origin, Chrome 126, Firefox 162, Safari 18.2.
- Default is a crossfade; named elements (`view-transition-name`, unique per
  page) morph position and size. Style with `::view-transition-group()`.
- React's `<ViewTransition>` only fires inside a Transition, Suspense or
  `useDeferredValue`, and React says it "doesn't automatically disable
  animations" for reduced motion. The docs' examples pin a React canary, so
  treat it as not yet stable for us.
- Performance: Motion's tier list puts View Transitions in tier C
  (paint-triggering), because the snapshots are large images.
- **What this means for us:** one use only, and only when the site has a
  second page worth it: a cross-document transition from the home page to
  `/field` where the phone mock is the shared element. Plain CSS
  `@view-transition`, no React API, crossfade only under reduced motion.
  Not for the landing page itself.

### 2.9 Accessibility (Strong)

Sources: WCAG 2.2 Understanding 2.3.3 and 2.2.2; web.dev
"prefers-reduced-motion"; Josh Comeau "Accessible animations in React".

- **WCAG 2.3.3 (AAA):** motion triggered by interaction can be disabled
  unless essential. Parallax is named as non-essential. "Motion animation
  does not include changes of color, blurring, or opacity." So fades are
  allowed under reduced motion; travel and scale are not.
- **WCAG 2.2.2 (A):** anything moving that starts automatically, lasts over
  5 s and sits beside other content needs pause, stop or hide. A looping
  hero art video or a constantly breathing crew falls under it.
- web.dev: `reduce` means remove "all non-essential movement." Vestibular
  reactions include "dizziness, nausea, and migraine headaches." Use the
  `no-preference` opt-in pattern, or load the motion stylesheet only under
  `no-preference`; serve animated images only under `no-preference`.
- Comeau: "up to 35% of adults 40+ in the US have experienced some form of
  vestibular dysfunction" (cited, I did not check his source). Our buyer is
  45 to 65. He argues for no-motion-first and against the blanket
  `0.01ms !important` override because it cannot tell safe fades from
  movement.

### 2.10 Usability evidence on scroll motion (Moderate, NN/g qualitative)

Sources: NN/g "Scrolljacking 101"; "What Parallax Lacks"; "Executing UX
Animations: Duration and Motion Characteristics"; "Response Times: The 3
Important Limits". (More numbers in `conversion/c5`.)

- Scrolljacking: "The majority of our study participants were at least
  mildly disoriented." Worst with text inside it, worse on mobile, worst for
  task-focused users. Bottom line: "scrolljacking leads to more user pain
  than benefits."
- Parallax: users scroll fast and miss content waiting on effects; asked,
  they praise it, observed, they ignore or fight it. "Save parallax effects
  for background or peripheral images." **Once an effect has played, keep
  it in its final state**; do not replay on scroll back.
- Duration: most UI animation 100 to 500 ms; simple feedback about 100 ms;
  large changes 200 to 300 ms; 500 ms "start to feel like a real drag";
  entrances slightly longer than exits; "far more common for animations to
  be too long than too short."
- Response: 0.1 s feels instant, 1 s keeps flow.

### 2.11 Performance (Strong)

Sources: Motion "Web animation performance tier list"; web.dev "Optimize
CLS"; web.dev "LCP"; Granola "Don't animate height".

- **Tier S:** transform, opacity, filter, clip-path via CSS/WAAPI, including
  scroll and view timelines. **Tier A:** rAF libraries (GSAP),
  IntersectionObserver triggers, WebGL. **Tier C:** colours,
  border-radius, gradients, CSS variables, SVG `d`, View Transitions.
  **Tier D:** width, height, margin, top, grid templates, anything reading
  `scrollTop`. **Tier F:** read/write thrash and per-frame updates to an
  inherited CSS variable ("inheritance bomb": 1300 elements, 8 ms a frame).
  Fix: `@property` with `inherits: false`.
- Blur cost "can escalate sharply" with radius and layer size.
- CLS: animating top/left causes shifts even on its own layer; composited
  transforms never count. Shifts within 500 ms of a tap are excused; shifts
  during scroll or hover are not.
- LCP: Chromium excludes "Elements with an opacity of 0" from LCP. A hero
  headline that fades in from opacity 0 only becomes the LCP element when
  it shows, so every ms of entrance delay is added to LCP. Good LCP is
  2.5 s at p75.
- Granola: three bars animating `height` cost 25% GPU-process CPU on an
  M2; moving them to `translate` dropped it to 6%.

---

## 3. How this fits the brand's motion system

The brand already has a strong motion system (`brand/handoff/motion/
README.md`): "motion works like laying a course", things are lowered into
place and settle level, nothing overshoots except the crew, reveal once,
exits short, steps not crawls, reduced motion means the end state. The
sources above agree with almost all of it. Three places need a ruling for a
Granola-style scroll page:

| Brand rule | Tension with a Granola scroll page | Ruling |
| --- | --- | --- |
| "Backgrounds never move (no parallax)" | Granola's art panels drift and settle as you scroll | Allowed for **art layers only**, small travel (max 24 px or 4% of the element), tied to scroll, **ending at rest** before the section's text is readable (`animation-range: entry 0% cover 40%`). Never on text, never at different speeds on layered text. That is "lowered into place", not parallax. |
| "Reveal on scroll once, never again" | Scroll-linked motion reverses when you scroll up | Content (text, cards, CTA) reveals once (IO now, `timeline-trigger` later). Only art is scroll-linked, and its range ends early, so on scroll back it is already at rest. |
| "Nothing loops except a loader" | Granola ships a footer video and a logo marquee | Keep the rule. If one art loop is ever added, it must be under 5 s or have a pause button (WCAG 2.2.2), pause off-screen, and show a still under reduced motion. No logo marquee: we have no logos. |

Everything else in this rulebook uses the existing tokens. No new easing
curves are needed.

---

## 4. The rulebook

### 4.1 Durations and curves, by job

All values are existing tokens (`tokens.tailwind.css`).

| Job | Duration | Curve | Notes |
| --- | --- | --- | --- |
| Press down | `--duration-press` 90 ms | `ease-press` | scale 0.97; release with `ease-set` 160 ms |
| Hover colour | `--duration-quick` 160 ms | `ease-set` | colour only; only under `(hover: hover)` (Tailwind v4's `hover:` already does this) |
| Hover lift on a card or phone | 240 ms | `ease-set` | max 4 px up; never `--duration-lay` for hover, it feels late |
| Menu, popover, tooltip in | 160 to 240 ms | `ease-set` | from scale 0.96, origin at trigger |
| Same, out | 160 ms | `ease-lift` | about 20% shorter than in |
| Dialog (sample report) in | 240 ms | `ease-set` | from scale 0.96 and 8 px; backdrop fades 160 ms |
| Accordion (FAQ) | 240 to 260 ms | `ease-set` | `::details-content` + `interpolate-size`; user-triggered so CLS is excused |
| Tab or segmented indicator | 240 ms | `ease-move` | transform or clip-path sweep, never left/width |
| Content reveal on scroll | `--duration-lay` 420 ms | `ease-set` | 8 px, opacity, once; stagger 40 ms, max 6 items |
| Art "lowered into place" (scroll-linked) | scroll | `linear` on the timeline, with eased keyframes | ends by `cover 40%` |
| The Laid beat (product card) | 420 ms | `ease-lay` + `ease-draw` | once |
| Report-sent celebration | `--duration-moment` 2800 ms | crew spring | once per page view, see 4.8 |

Hard ceilings: nothing a visitor waits on is longer than 560 ms
(`--duration-move`). Total hero entrance, from first paint to everything at
rest: **under 600 ms**, and text is visible at first paint.

### 4.2 Hero

- Headline, subline and the demo button are **in the first paint, at full
  opacity**. No word-by-word reveal (brand rule: "no letter or word
  reveals"; LCP rule above).
- Art may enter: the phone mock and crew may be lowered 8 to 12 px with
  `ease-set` in 420 ms, starting at 0 ms delay, never more than 120 ms
  stagger between pieces.
- The crew's gaze follows hover on the phones (already built): that is a
  spring retargeted mid-flight, the right use of a spring.
- Nothing in the hero loops. The crew may blink, but idle life stops after
  a few seconds or has a still state (WCAG 2.2.2).

### 4.3 Scroll story sections (the Granola part)

- **Native scroll only.** No smooth-scroll library, no scroll-snap on the
  page, no pinned sections longer than 1.5 viewport heights, and **no text
  inside a pinned or scrubbed area** (NN/g).
- **Recipe for art that is lowered into place:**

```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .k-art-lower {
      animation: k-art-lower linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 40%;
    }
  }
}
@keyframes k-art-lower {
  from { opacity: 0; transform: translateY(-16px) rotate(-2deg); animation-timing-function: var(--ease-lay); }
  to   { opacity: 1; transform: none; }
}
```

  The keyframe carries the brand curve, the timeline stays linear, so the
  user's hand sets the speed and the object still lands softly and level.
  Write `animation-timeline` after the shorthand.
- **Recipe for content that reveals once:** keep `RevealObserver`
  (IntersectionObserver) now. When Chrome 145+ share is high, move to:

```css
@supports (timeline-trigger: --t view()) {
  .k-reveal {
    timeline-trigger: --t view() entry 100% exit 0%;
    animation: k-lay-in var(--duration-lay) var(--ease-set) both;
    animation-trigger: --t play-forwards;
  }
}
```

  (Syntax per Chrome's article; verify against the shipped spec before
  use.)
- **Progress through a story block** (for example the day's timeline from
  7 am to the evening PDF): a thin line drawn with `scaleX`/`scaleY` on
  `scroll()` or `view()`, `ease-draw` in keyframes. Never `width`.
- **One idea per screen.** Each scroll beat changes one thing (a photo
  lands in the report, the manpower count fills, the PDF closes). Tversky's
  apprehension principle (in `c5`): if two things move at once, the visitor
  understands neither.
- **Mobile:** same effects, half the travel. If a scroll effect needs more
  than 1 viewport of runway, drop it on screens under 768 px (NN/g:
  scroll effects hurt more on mobile).

### 4.4 Product demos inside the page

- The phone filling a report and the PDF arriving are the most useful
  motion on the page: they show cause and effect (Höffler and Leutner's
  animation advantage is biggest for this kind of representational
  motion, see `c5`). Give them the time.
- Each step: one field fills in 240 ms with `ease-set`; between steps,
  wait at least 400 ms so the eye catches up.
- Play when 40% visible, once. Offer a "Play again" text button, not a
  loop.
- A demo that runs longer than 5 s on its own needs a pause control
  (WCAG 2.2.2). Simplest: it only advances on scroll, or it stops after one
  pass.
- Under reduced motion: show the finished state (filled report, PDF in the
  inbox), with a fade between states if there are steps.

### 4.5 Buttons, links, cards

- Every button and card that can be pressed: `.k-press` (0.97). Already
  everywhere; keep it.
- Hover only changes colour or lifts at most 4 px. No hover on the logo.
- Animate a child, not the element that holds the hover, if hover flickers
  (Emil).
- Never `transition: all`. List properties.
- Focus rings appear instantly, never animated.
- The demo button never moves on its own (no pulse, no shine, no wiggle).
  Reputable, not pushy.

### 4.6 Art (illustration, photography, stamps)

- Art moves less than UI, not more. Photos never Ken Burns.
- Image reveals: `clip-path: inset()` in the direction a builder would
  work (bottom to top, like a course rising), 560 to 800 ms, `ease-lay`,
  once. No layout shift because the box is already there.
- Stamps (the PDF stamp, "Sent"): arrive from scale 1.15, not 1.6, and
  rotate at most 6 degrees, 380 ms, `ease-set`. Land, no bounce.
- Never animate SVG `d`, `r`, `cx` on scroll (tier C paint). Animate
  transforms on `<g>` with `transform-box: fill-box`.

### 4.7 The crew

- Only shipped crew motion (brand rule). Crew may use its spring
  (`--ease-crew` or the stage physics). Nothing else may.
- At most one crew member moving on screen at a time.
- Idle life (blink, look around): pause when off-screen (already done via
  IntersectionObserver) and stop after the first few seconds or on
  reduced motion.
- Never on data, money, numbers, errors.

### 4.8 The one celebration: the report is sent

Omar: "big moment needs more celebration cause it's a big moment."

- This is the page's one celebration. It plays when the visitor sends the
  sample report in the try-it section, or when the scroll story reaches
  "PDF sent". Once per page view.
- Shape: the button press confirms in 90 ms; the plane or PDF travels
  (1000 to 1200 ms, `ease-draw`); the inbox row lands (`ease-set`
  420 ms) and stays Sky (the "today" colour); the crew does its Sent moment
  with spring overshoot (it earned the bounce: the gesture had momentum,
  per Apple). Chips or confetti, if used, use the brand palette, fall at
  most 1200 ms, and are `display: none` under reduced motion.
- Never block: the visitor can scroll or click during it (Apple: let
  people cancel motion).
- Under reduced motion: the inbox row appears with a 240 ms fade, the crew
  shows its Sent pose still, and a short text line says "Sent to the owner
  at 6:04 pm".

### 4.9 Reduced motion: the spec

Under `prefers-reduced-motion: reduce`:

| Keep | Remove |
| --- | --- |
| Opacity fades up to 240 ms | All translate, scale, rotate travel |
| Colour changes (Sky to cured stone) | Scroll-linked art (show final frame) |
| Press feedback by colour, not scale | Word, letter, item staggers |
| Focus rings | Confetti, plane, stamp travel |
| Crew still poses | Crew idle loops and springs |

- Default to the **no-preference opt-in** for new code
  (`@media (prefers-reduced-motion: no-preference) { ... }`), as web.dev and
  Comeau advise. The existing tokens' 1 ms approach is fine for CSS
  durations but JS loops must read `matchMedia` and listen for changes
  (the crew code reads it once; add a `change` listener).
- Test with DevTools "Emulate CSS prefers-reduced-motion: reduce" before
  every PR that touches motion.

### 4.10 Performance budget

- Only tier S properties on scroll: transform, opacity, clip-path (and
  small filter, max 4 px blur, never on large layers).
- No per-frame CSS variable writes on `:root`. If a variable must animate,
  register it with `@property { inherits: false }` on the element.
- No JS animation library on the landing page (brand rule, and Vercel's
  "CSS, then WAAPI, then JS").
- `will-change` only while a long animation runs, removed after.
- Images in scroll art have width and height set; nothing animates layout
  during scroll (CLS counts scroll shifts).
- Test on: a mid-range Android (Chrome, 4x CPU throttle in DevTools),
  iPhone in Low Power Mode, macOS Safari. If a scroll effect drops frames
  there, remove it, don't "optimise" it.
- Field target: LCP under 2.5 s, CLS under 0.1, INP under 200 ms, all at
  p75 mobile.

### 4.11 Page transitions

- None on the landing page.
- Later, when `/field`, `/about` exist: cross-document
  `@view-transition { navigation: auto; }` with a 240 ms crossfade, and one
  shared element (the phone mock, `view-transition-name: field-phone`).
  Under reduced motion, keep only the crossfade.

---

## 5. How we tune and review

1. **Build to the tokens.** No raw ms or cubic-bezier in components. A new
   value goes into `brand/handoff/tokens/tokens.json` and is rebuilt.
2. **Tune live with DialKit** (vanilla adapter, dev branch only) on the
   hero art, scroll ranges and the celebration. Show Omar on his phone.
3. **Review the next day** (Emil). Fresh eyes catch overlong moves.
4. **Slow-motion check.** DevTools Animations panel at 10% to see
   overshoots, jumps and origin mistakes.
5. **Three-device check** (4.10) and reduced-motion check (4.9).
6. **Remove test.** For each moving thing, ask: if this were still, what
   would the visitor fail to understand? If nothing, make it still.

PR checklist for any change that moves something:

- [ ] Purpose stated in one line (explains a change / confirms an action /
      the one celebration).
- [ ] Uses tokens; no `transition: all`; tier S properties on scroll.
- [ ] Headline and CTA visible at first paint.
- [ ] No scale from 0; no overshoot outside the crew.
- [ ] Reveals once; scroll-linked art ends by `cover 40%`.
- [ ] Reduced motion shows the end state; JS loops listen for changes.
- [ ] Loops pause off-screen and stop or can be paused within 5 s.
- [ ] Checked on throttled Android and iOS Low Power Mode.

---

## 6. Audit of the live page against these rules

From `apps/website/src` as it stands (v2 home). Line numbers are from
today's files.

| # | Where | Finding | Rule | Fix |
| --- | --- | --- | --- | --- |
| 1 | `components/v2/hero.tsx:85-97`, `app/globals.css:90-92` | Hero headline enters word by word (`.k-word`, 900 ms, 60 ms stagger), subline at 600 ms delay, CTA at 660 ms, line at 720 ms. Everything above the fold is at rest only after about 1.4 s. | 4.2, brand "no word reveals", LCP (opacity 0 is not an LCP candidate) | Drop `.k-word` and `.k-fade-up` on hero text and CTA. Animate the art only. |
| 2 | `app/globals.css:82-87` | `.k-pop` scales props from `scale(0)` to 1.06 then 1: starts from zero and overshoots, outside the crew. | Emil "never scale(0)"; brand "nothing overshoots" | `from { scale: 0.94; opacity: 0 }`, `ease-set`, no 1.06 keyframe; or move props into crew motion if they are the crew's. |
| 3 | `app/globals.css:107` | `.k-stamp` starts at `scale(1.6) rotate(-12deg)`. Big jump for a 380 ms move. | Rauno "values proportional" | Start at 1.15 and -12 to -8 is fine; keep 380 ms. |
| 4 | `app/globals.css:90,97,100` | Raw durations and curves (900 ms, 700 ms, 1100 ms, 1200 ms, `cubic-bezier(0.16,1,0.3,1)`, `(0.2,0.7,0.3,1)`) bypass tokens. | 5.1 | Map to `--duration-*` and `--ease-*` or add tokens. |
| 5 | `components/v2/rest.tsx:154` | FAQ "+" uses `duration-200` with default easing, while `home/faq.tsx` uses tokens. | 5.1 | `duration-(--duration-base) ease-set`. |
| 6 | `components/home/hero.tsx:48` | Phone hover lift uses `--duration-lay` (420 ms) and 12 px. Hover feels late and large. (Older home component; check if still mounted.) | 4.1, 4.5 | 240 ms, max 4 to 6 px. |
| 7 | `app/globals.css:109` and `brand/tokens` | Two reduced-motion styles: tokens set 1 ms, v2 classes set `animation: none !important`. Works, but inconsistent; `.k-word` with `backwards` fill and `none` is fine, others need checking one by one. | 4.9 | Adopt `no-preference` opt-in for new v2 classes; keep tokens. |
| 8 | `components/crew/live-block.tsx:156-167`, `crew3/stage.tsx:108` | Reduced motion read once with `matchMedia(...).matches`; no `change` listener, so toggling the setting needs a reload. | web.dev JS guidance | Add `mq.addEventListener("change", ...)`. |
| 9 | `components/v2/scene.tsx:19-22` | Scene enters 250 ms after 40% visible, via `setTimeout`. Fine, but it is a delay the user waits on at every scene. | 4.1 | Drop the 250 ms or cut to 100 ms. |
| 10 | `app/globals.css:116-125` | FAQ animates `block-size` (tier D). User-triggered, under 500 ms, so no CLS penalty. Acceptable. | 2.11 | Keep. |
| 11 | All scroll motion | No scroll-linked art yet; every reveal is IntersectionObserver plus keyframes. Good baseline; the Granola-style art layer in 4.3 is the missing craft layer. | 4.3 | Add `.k-art-lower` under `@supports` for the art panels. |
| 12 | `components/v2/mocks.tsx:320`, `globals.css:131` | `.k-fresh` animates `background` for 1.6 s (tier C paint) on one row. Small; fine. | 2.11 | Keep. |

What is already right: no scroll hijack, no smooth-scroll library, no JS
animation library, press scale 0.97 everywhere, reveal once with
IntersectionObserver, hidden-before-reveal only when `scripting: enabled`,
crew loops pause off-screen, reduced motion handled for every v2 class.

---

## 7. Sources

Practitioners:
- Emil Kowalski, "You Don't Need Animations": https://emilkowal.ski/ui/you-dont-need-animations
- Emil Kowalski, "Great Animations": https://emilkowal.ski/ui/great-animations
- Emil Kowalski, "7 Practical Animation Tips": https://emilkowal.ski/ui/7-practical-animation-tips
- Emil Kowalski, "The Magic of Clip Path": https://emilkowal.ski/ui/the-magic-of-clip-path
- Emil Kowalski, "Agents with Taste": https://emilkowal.ski/ui/agents-with-taste
- Emil Kowalski, "Developing Taste": https://emilkowal.ski/ui/developing-taste
- Rauno Freiberg, Web Interface Guidelines: https://interfaces.rauno.me/
- Rauno Freiberg, "Invisible Details of Interaction Design": https://rauno.me/craft/interaction-design
- Vercel, Web Interface Guidelines: https://vercel.com/design/guidelines
- Jakub Krehel, Interfaces (magazine; cheat sheet not readable): https://interfaces.dev/
- Josh Puckett, DialKit (npm record and README): https://registry.npmjs.org/dialkit and https://github.com/joshpuckett/dialkit
- Josh Comeau, "A Friendly Introduction to Spring Physics": https://www.joshwcomeau.com/animation/a-friendly-introduction-to-spring-physics/
- Josh Comeau, "Accessible Animations in React": https://www.joshwcomeau.com/react/prefers-reduced-motion/
- Matt Perry, "Web animation performance tier list": https://motion.dev/blog/web-animation-performance-tier-list
- Motion, spring docs: https://motion.dev/docs/spring
- Jim Fisher (Granola), "Don't animate height!": https://www.granola.ai/blog/dont-animate-height

Apple:
- HIG Motion: https://developer.apple.com/design/human-interface-guidelines/motion (read via https://developer.apple.com/tutorials/data/design/human-interface-guidelines/motion.json)
- WWDC18 "Designing Fluid Interfaces": https://developer.apple.com/videos/play/wwdc2018/803/
- WWDC23 "Animate with springs": https://developer.apple.com/videos/play/wwdc2023/10158/

Standards and browser vendors:
- W3C, Understanding SC 2.3.3 Animation from Interactions: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- W3C, Understanding SC 2.2.2 Pause, Stop, Hide: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- MDN, CSS scroll-driven animations: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
- MDN, Using the View Transition API: https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using
- Chrome, scroll-driven animations: https://developer.chrome.com/docs/css-ui/scroll-driven-animations
- Chrome, scroll-triggered animations: https://developer.chrome.com/blog/scroll-triggered-animations
- Chrome, view transitions: https://developer.chrome.com/docs/web-platform/view-transitions
- Chrome, CSS linear() easing: https://developer.chrome.com/docs/css-ui/css-linear-easing-function
- WebKit, scroll-driven animations with just CSS: https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/
- React, `<ViewTransition>`: https://react.dev/reference/react/ViewTransition
- web.dev, prefers-reduced-motion: https://web.dev/articles/prefers-reduced-motion
- web.dev, Optimize CLS: https://web.dev/articles/optimize-cls
- web.dev, LCP: https://web.dev/articles/lcp

Usability research:
- NN/g, Animation duration: https://www.nngroup.com/articles/animation-duration/
- NN/g, Scrolljacking 101: https://www.nngroup.com/articles/scrolljacking-101/
- NN/g, What Parallax Lacks: https://www.nngroup.com/articles/parallax-usability/
- NN/g, Response Times, the 3 important limits: https://www.nngroup.com/articles/response-times-3-important-limits/
