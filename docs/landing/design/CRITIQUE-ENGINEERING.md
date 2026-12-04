# Engineering critique of DIRECTIONS.md

Design engineer's read of `DIRECTIONS.md`, 4 Dec 2026, against the files it cites (`showpieces/hero-1-2.md` 1.2 "The 60 fps recipe", `showpieces/3-4-rest.md`, `systems/*.html`, `concepts/crew-*`, `art/CANDIDATES.md`) and the shipped engine in `apps/website/src/components/crew3/`. Lens: motion quality, feasibility, and performance on the phone most buyers carry: a mid-range Android in Egypt (Helio G85 to G99 or Snapdragon 6-series, Mali GPU, 60 to 90 Hz, 4 to 6 GB RAM, Chrome, metered 4G). The art director's read is in `CRITIQUE-DIRECTIONS.md`; this one does not repeat it.

## 0. The point first

1. **Scores: Direction 1, 7.5. Direction 3, 6. Direction 2, 5.** D1 is the cheapest to run and the easiest to make exact: nearly everything is static, and its one scroll-linked thing can be done on the compositor. D3 has the best motion ideas and the worst runtime cost. D2's cost is in bytes (three paintings, a video), not in frames, and its two showcase motions are the hardest to make smooth.
2. **The engine does not do what all three directions promise.** Every direction says "idle stops in 5 s". `crew3/stage.tsx` never stops: breathing and sway run on every frame while a stage is on screen, and each frame rebuilds the 3D block and writes five SVG path strings per member (about 2.1 KB of path text per build; 0.1 ms per build on a server core, measured, so roughly 0.5 to 0.8 ms on a G99 per member per frame, plus SVG re-parse and raster, plus about 0.5 MB/s of string garbage for four members). This is the single biggest performance fix and it applies to every direction.
3. **The hero does not need the engine at all in T1 A.** A 24 to 40 px block that blinks once can be a static SVG with a CSS blink. Load the engine only with the showpiece 1 island. This takes about 8 KB gzipped of JS and the whole rAF loop out of the first screen.
4. **Three specced motions break the doc's own 60 fps recipe:** the close sheet's `clip-path` reveal (D1), the string line and the day line drawn with `stroke-dashoffset` on long paths (D1, D3), and the owner's evening line morphing into the grey panel (D2). Each has a compositor-only replacement below.
5. **The "first paint is the end state, only today's block is lowered" rule contradicts itself** unless the lowering is pure CSS. If it waits for hydration, on a 4x-throttled phone the block drops 2 to 4 s after paint and reads as a glitch. Run it as a CSS keyframe from first paint, or not at all.

---

## 1. Shared problems (fix once, before any prototype)

### 1.1 The crew engine (`crew3/stage.tsx`)

| # | Problem | Evidence | Fix |
| --- | --- | --- | --- |
| E1 | Never idles | `tick()` re-arms `requestAnimationFrame` every frame; `breathe` and `sway` are sine waves of `now` (lines 318 to 319) | A sleep state: when every spring has `abs(v) < 1e-3` and `abs(x - t) < 1e-3`, no hop is queued, and 5 s have passed since the last event, cancel the loop. Wake on `poke`, `sent`, `hop`, `lookAt`, pointer within 200 px, or intersection. Drop breathing on coarse pointers entirely |
| E2 | Rebuilds geometry when nothing changed | `build()` and `write()` run for every member on every frame | Cache the last pose and face per member; skip `build()` and the `setAttribute("d")` calls when both are unchanged to 3 decimals. Precompute the rest pose and the shipped expressions once |
| E3 | Layout read every frame | `el.getBoundingClientRect()` at the top of `tick()` | Read the rect in a `ResizeObserver` and on `scroll` (passive, once per frame at most); use the cached value in `tick()` |
| E4 | Pointer listener on every device | `window.addEventListener("pointermove")` whenever `follow` is true | Gate on `matchMedia("(hover: hover) and (pointer: fine)")`. On phones there is nothing to follow, so no listener and no gaze maths |
| E5 | One loop per stage | Comment: "One requestAnimationFrame loop per stage" | Fine while off-screen stages pause (the `IntersectionObserver` does this), but `DIRECTIONS.md` 6 says "one engine instance per page". Either make it one shared ticker that stages subscribe to, or change the doc. A shared ticker is better: one rAF, one rect pass |
| E6 | Size cost on routes that do not need it | `stage.tsx` plus `geometry.ts` is 12.7 KB gzipped as source, roughly 7 to 8 KB minified | `next/dynamic` with `ssr: false` inside the showpiece island only. Every other crew appearance (hero T1 A, footer drowsy, close asleep) is a static SVG export of the shipped pose with one CSS keyframe for the blink |

Target after E1 to E6: zero main-thread work from the crew when nothing is happening, which is almost all of the time.

### 1.2 The hero's one motion

- **Make it CSS, not JS.** The Sky block's keyframe runs from first paint: `@keyframes lay { from { transform: translateY(-18%) } }`, 420 ms, `animation-fill-mode: backwards`, under `@media (prefers-reduced-motion: no-preference)`. Server HTML is the end state; the keyframe only adds the 420 ms drop. No hydration dependency, no layout shift, the H1 stays the LCP.
- **Skip it when it would be wrong:** restored from bfcache, or the page loaded already scrolled past the hero (`pageshow` with `persisted`, or `scrollY > 0` at first frame: add a `data-settled` class from an inline script in the head, 200 bytes).
- **Ease:** a weighted settle written with CSS `linear()` (a spring at damping ratio 0.8, one small undershoot of about 1.5% of the course height). It is the only place on the page that earns a spring-like curve, and `linear()` gives it without JS. Proposed tokens in 1.5.

### 1.3 Scroll-linked work

The doc's rule "nothing scrubs; scroll selects named states" is right. Two things in it still scrub, and both use the slow path.

- **String line (D1) and day line (D3) drawn with `stroke-dashoffset`.** That property is not compositor-accelerated: each scroll frame repaints the whole SVG. At 1280 x 420 that is a full-width repaint per frame on a Mali GPU. **Fix:** build the line from straight segments, each its own element, and animate `transform: scaleX()` (courses) or `scaleY()` (risers and the vertical day line) with `animation-timeline: view()` and a `transform-origin` alternating left and right for the boustrophedon. A 1 px line scaled only on its own axis stays 1 px. Swap in the sagging curve only at the end state (a 120 ms opacity crossfade). The D3 day line becomes one `scaleY` on one element plus a `translateY` on the Sky rider: the cheapest scroll effect possible.
- **Coral span on the day ruler** is already specced as `scaleX` (`hero-1-2.md` S2-1). Keep it that way.
- **Support.** `animation-timeline: view()` covers Chrome and Samsung Internet on Android and Safari 26. Keep the `IntersectionObserver` plus one `data-state` fallback the recipe specifies, and make it the code path that is tested first, because it is what an old Android System WebView inside an in-app browser gets.

### 1.4 Images, grain, duotone, video

- **Bake, never filter.** Duotone, grain and the 10% tone shift must be baked into the AVIF at build time (sharp or libvips). No `filter`, no `mix-blend-mode`, no SVG `feTurbulence` noise overlay on any large area: each forces an offscreen pass that Mali GPUs pay for on every scroll frame.
- **The candidates folder is 12 MB of JPEG.** Each plate ships through a build step to AVIF and WebP at 3 widths with explicit `sizes`. Budgets: hero art 60 KB phone and 120 KB desktop (already in D2), chapter plate 90 KB phone, close strip plates 35 KB each phone. A page-level art budget: 350 KB on phone, total.
- **Never animate a large image.** The doc already says art never moves. Keep it true for reveals too (see 1.6).
- **Footer video (D2, optional elsewhere).** Hardware AV1 decode is missing on most Helio G-series and pre-2023 Snapdragon 6-series chips, so an AV1 source software-decodes at 1600 px and drops frames and battery. Serve H.264 (or VP9) first on Android, 960 px wide on phones, under 600 KB for 5 s. `preload="none"`, poster is the last frame, and with `navigator.connection.saveData` or `Save-Data: on` show the poster only. Egyptian mobile data is metered; a 1.2 MB autoplay is a cost to the reader.

### 1.5 Motion tokens: put numbers on the names

The doc uses `ease-lay`, `ease-draw`, `ease-lift`, `ease-move` without values. Proposed, for the `?tune` panel to start from:

| Token | Curve | Duration | Used for |
| --- | --- | --- | --- |
| `ease-lay` | `cubic-bezier(0.32, 0.72, 0, 1)` | 420 ms (exit 280 ms) | A block or part lowered into place |
| `ease-settle` | `linear()` spring, damping 0.8, about 1.5% undershoot | 520 ms | Only today's Sky block and the Sent block |
| `ease-lift` | `cubic-bezier(0.2, 0, 0, 1)` | 160 ms | A part lifting 6 px off the PDF |
| `ease-draw` | `cubic-bezier(0.65, 0, 0.35, 1)` | 560 ms for leaders under 200 px; scale with length, cap 720 ms | Leaders, short lines already on screen |
| `ease-move` | `cubic-bezier(0.4, 0, 0.2, 1)` | 240 ms | Swaps between scroll-selected states |
| press | `scale(0.97)` on `:active` | 100 ms in, 160 ms out | Every button |

Rules: exits are about two thirds of entries; anything the reader triggers repeatedly (tabs, chips, take apart) uses CSS transitions, not keyframes, so a second tap reverses mid-flight instead of jumping.

### 1.6 Reveals

"One image reveal on the page" is right. D1 specs it as `clip-path` rising on a full-width sheet, which repaints the sheet each frame on most Android browsers (the doc's own recipe says so). **Fix:** put the sheet in an `overflow: clip` wrapper and translate an inner element up by 24 px while fading from 0 to 1 over 480 ms, or move a solid white cover with `transform: scaleY()` from 1 to 0 (`transform-origin: top`). Both are compositor-only and look the same at reading distance.

### 1.7 Islands, hash states and INP

- **Hash states** (`#try-manpower` to `#try-send`): use `history.replaceState`, never `pushState`, so the back button leaves the page instead of stepping through tabs. Never let the hash scroll-jump the page.
- **Send:** the press state and the first visual change happen in the same frame as the tap (INP under 200 ms at 4x). The ghost-to-block shrink is a FLIP on a flat silhouette of the sheet (one `<div>` with the paper colour and outline), never a scale of the live PDF DOM: scaling text forces re-raster and blur on Android.
- **Wet ink:** 900 ms opacity from 0.55 is fine for one change. If the reader taps through three tabs in a second, cut the earlier transitions to their end state on the next input.
- **Hydration:** one viewport early, as the recipe says, but also on first `pointerdown` anywhere in the island, so a fast scroller who taps immediately is never ignored.

### 1.8 Fonts

D1's Serif H1 and D3's Condensed H1 each add a second family that becomes the LCP font. Plex Sans variable (46 KB), Mono 400 and 500 (2 x 15 KB) are the base; Serif 500 or Condensed 600 adds 20 KB on the critical path. Preload only the H1 face, subset to Latin, and ship `size-adjust` and `ascent-override` fallback metrics so the swap causes no shift. Picking Plex Sans 600 for H1 (as `CRITIQUE-DIRECTIONS.md` already argues for D1) removes the extra request.

### 1.9 TunePanel

Good idea, done right only if it costs buyers nothing: `?tune` triggers a `dynamic import()` of the panel, nothing is in the main bundle, values live in the URL hash so Omar can send a link from his phone, and every tunable value is a CSS custom property so a slider change needs no React render. Add a "copy as tokens" button that outputs the `motion.ts` and CSS lines.

### 1.10 Measurement the doc should add

The checks list has "4x CPU trace on every transition". Add:

1. A real device run, not only throttling: one Samsung Galaxy A15 or A25 (or a Redmi Note 12) over USB with `chrome://inspect`, recording each showpiece. Throttling a fast laptop CPU does not simulate a Mali GPU or slow image decode.
2. A long-task budget: no task over 50 ms during hydration of any island at 4x.
3. A crew audit in Playwright: after 6 s without input, `requestAnimationFrame` callbacks per second from the crew must be 0 (count by wrapping `requestAnimationFrame` in a test build).
4. Layer count under 30 on the home page (Chrome DevTools Layers). Every `will-change` is a layer and a texture; on a 4 GB phone with a DPR 2.6 screen, a full-width layer is about 10 MB.

---

## 2. Direction 1: The drawing set, 7.5 / 10

| Area | Score | Note |
| --- | --- | --- |
| Motion character | 6.5 | "Draw and settle" is honest and fits the metaphor, but it is close to inert. The page needs one moment with weight: give the Sky block and the Sent block the `ease-settle` spring, and the take-apart its stagger |
| Feasibility | 8 | Mostly static SVG and HTML. The hard part is precision (leaders, level marks on bed joints), which is the right kind of hard |
| Performance | 8.5 | Least runtime of the three. Only the string line scrolls, and only the take-apart and Send run JS |

**Specific notes.**

- **Leaders.** Compute end points from DOM rects in one `ResizeObserver` callback and again after `document.fonts.ready`, writing to one overlay SVG. Hard-coded coordinates break on the first font swap. The Playwright end-point check in 2.10 is right; add a 360 px run, not just 1440, 1280 and 1100.
- **Take it apart.** Spread with `transform: translateY(calc(var(--i) * 16px))`, never `top` or `margin`. Stagger 30 ms per part, total under 300 ms. Reversible mid-flight (transition, not keyframe). Leaders draw after the spread lands, 80 ms later, not at the same time: two motions on top of each other read as one blur on a 60 Hz phone.
- **Sun over Tower B.** Compute the NOAA positions at build time into a static JSON of seven states; zero runtime maths. Do not morph the shadow polygon between states (path morphs are main-thread and repaint): use one shadow shape and change `transform: skewX()` and `scaleX()` per state, or crossfade two pre-drawn shadows over 240 ms. The sun disc moves with `transform` along its arc (precomputed `translate` per state). If the art director's wind fix is taken, the wind arrow is one rotate, also free.
- **Phone sticky drawing at `40svh`.** Works with `svh`; test the Chrome Android URL bar collapse at 360 x 640. If the drawing is under 220 px tall at 360 px wide, drop sticky on phones and use the D3 day line instead.
- **Key plan.** One simplified path under 2 KB, inline, `aria-hidden`, no runtime.
- **Close reveal.** Replace the `clip-path` with 1.6.
- **Hero crew.** T1 A: static SVG, CSS blink. T1 B at 112 px with pointer follow: engine loaded on fine pointers only; phones get the static pose with one blink. The 5 s rule then holds by construction.
- **Grid in the sheet.** If the 16 px grid survives the art critique, draw it with one `repeating-linear-gradient` background on a static layer. Never inside an element that transforms, or it re-rasters on every frame of the take-apart.

## 3. Direction 2: Evening light, 5 / 10

| Area | Score | Note |
| --- | --- | --- |
| Motion character | 5 | "Art never moves" is good restraint. The crew's four beats (nod, count, hop, drowse) are spread so thin that none is felt, and the Counter has no job |
| Feasibility | 5 | The map-to-panel morph and the matched shadows are hard to do well; the footer film depends on a shoot |
| Performance | 5 | Heaviest page in bytes: three paintings, an 80 vh full-bleed close, a video. Four engine stages if all four members stay |

**Specific notes.**

- **Hero art panel.** As a CSS background it cannot be the LCP, which is right, but on a slow connection it still competes with the H1 font and the HTML for bandwidth. Give it `fetchpriority="low"` (use an `<img>` with that attribute, `decoding="async"`, positioned behind the PDF, rather than a CSS background whose priority you cannot set), and load the phone crop only.
- **"Fixed (backgrounds never move)" behind the sticky How it works stage.** Do not use `background-attachment: fixed`: Chrome Android ignores it or repaints the whole viewport on scroll. Make the painting part of the sticky element itself.
- **Owner's evening map.** "The line draws back along its own path into one point, which becomes the grey panel" is a shared-element morph from an SVG path into an HTML container. It cannot be done on the compositor and will stutter on the target phone. Replace with: the line fades to 0 over 200 ms while a small grey square scales up from the end point to the panel's box (FLIP with `transform: scale()`, 420 ms `ease-lay`), then the panel content fades in. Or move the map to `/field`, as both critiques suggest.
- **Close band at 80 vh, full bleed, "rises once".** That is the largest image on the page; animating it is the most expensive possible reveal. Keep it still, reveal the card on top of it instead (1.6).
- **Matched shadows.** Static `box-shadow` or a pre-drawn shadow image is free. Never animate it. Two layered shadows at most, or a single blurred shadow PNG under the PDF (cheaper to composite than a large-radius `box-shadow` on Mali).
- **Footer film.** See 1.4. Without good footage the fallback (coded wall, last block lowered once) is also the faster page; ship that by default.
- **Four crew colours, four stages.** With E5 they share one loop; still, cut the Counter (no job) and you save a stage and a beat.
- **Vertical date and time on the panel edges.** `writing-mode: vertical-rl` with Plex Mono, not a `rotate` transform, so it stays crisp and selectable.

## 4. Direction 3: Course by course, 6 / 10

| Area | Score | Note |
| --- | --- | --- |
| Motion character | 8 | The best motion ideas in the doc: the setting sequence, the report course, the day line with a Sky rider, the wall laid bottom up. Each motion is the content, which is the Emil test |
| Feasibility | 5 | Four engine-driven members in one stage, a face that closes into a flat unit, a four-to-one set: the most custom choreography, the most states to keep in sync with the phone and the PDF |
| Performance | 5 | Hero T1 B plays a four-member set on load, which is the worst case for the first screen |

**Specific notes.**

- **Hero T1 B (four members set into one Sky unit on load, under 900 ms).** On a 4x-throttled phone the engine is not hydrated until 2 to 4 s after paint, so the set plays late, against the 600 ms rule and against "first paint is the end state". If T1 B survives the five-second test, render the end state on the server and play the set only on the first tap or never in the hero; put the set in showpiece 1 where it is the content.
- **Setting sequence (lids down, face fades into a plain unit, 160 + 200 + 300 ms).** Do not try to morph the engine's face paths into a flat unit. Stack two layers in the slot: the engine-drawn member and a static flat unit; close the lids in the engine (160 ms), then crossfade to the flat unit with `opacity` (300 ms) and stop that member's simulation. After the crossfade there is one less thing running, not one more.
- **Four together at Send (R1).** One shared ticker (E5), four members at 56 to 64 px: roughly 3 ms of JS per frame on a G99 before E2's caching. Budget it: during the 1 s Send window, no other motion on the page, and the PDF row reveals are pure CSS.
- **Day line.** The best motion-for-cost on any of the three pages once it is built as `scaleY` plus a translating rider (1.3). Zero JS where `view()` is supported.
- **Wall laid bottom up (T6).** Courses as separate elements with `transform: translateY()` and `opacity`, 420 ms, 70 ms stagger, triggered once at 40% in view. Use the observer path to trigger and CSS to animate; do not tie each course to scroll progress, or a fast flick shows half a wall. About 12 courses x 20 to 30 blocks: draw each course as one SVG path or one repeating background, never one DOM node per block (the 100-node island budget allows about 3 blocks per node otherwise).
- **Edge-to-edge wall in the hero, three courses.** Same rule: one path per course. A texture tile, if any, as a background on the course, baked, no filter.
- **Condensed H1.** Extra LCP font (1.8). If T7 keeps Condensed, preload it and give it fallback metrics, or the 88 px H1 will shift on swap.
- **Five walls on the page** (hero, showpiece 1, record, close, footer) also means five `Wall` instances in the DOM. Cap at three, as the art critique says; it is also cheaper.
- **NumberFlow** in pricing and Remind is fine (small, WAAPI-based); load it inside those islands only.

---

## 5. Concrete fixes, in order

1. **Engine sleep (E1 to E4).** Loop stops 5 s after the last event; no breathing on coarse pointers; skip `build()` when the pose is unchanged; cache the rect; gate the pointer listener on fine pointers. Add the Playwright crew audit (1.10 item 3). Do this before any prototype is scored, or every phone mock lies about cost.
2. **Static crew everywhere outside showpiece 1.** Export the shipped poses (focused, pleased, drowsy, asleep) to inline SVG; blink as one CSS keyframe on the lid group. Engine loads with the showpiece 1 island via `next/dynamic`.
3. **Hero lowering in CSS** with `animation-fill-mode: backwards`, skipped on bfcache restore and on load past the hero (1.2).
4. **Write the motion tokens** (1.5) into `motion.ts` and CSS custom properties, then wire them to `?tune`.
5. **Replace `stroke-dashoffset` lines with segmented `scaleX`/`scaleY`** for the D1 string line and the D3 day line (1.3).
6. **Replace the D1 close `clip-path` reveal** with a translate-and-fade or a scaled cover (1.6).
7. **Replace the D2 map-to-panel morph** with fade plus FLIP scale, or move the map to `/field`.
8. **Sun over Tower B:** precompute seven states at build time; transform the sun and skew the shadow; no path morphing.
9. **Art pipeline:** a build script that bakes duotone, tone and grain into AVIF and WebP at three widths, with the per-plate and page budgets in 1.4. No runtime filters or blend modes anywhere.
10. **Video:** H.264 or VP9 first on Android, 960 px on phones, under 600 KB, poster-only on Save-Data; ship the coded-wall fallback by default until footage is good.
11. **D3 hero T1 B:** server-render the set end state; the four-to-one set lives in showpiece 1 only.
12. **D3 setting sequence:** lids in the engine, then an opacity crossfade to a static unit, then stop that member.
13. **Walls:** one path per course, never one node per block; cap walls at three per page.
14. **Hash states with `replaceState`;** hydrate on first `pointerdown` as well as one viewport early; Send's first frame on the tap.
15. **Fonts:** preload only the H1 face, Latin subset, fallback metrics; prefer Plex Sans 600 for H1 to drop a request.
16. **Real-device check** on one Galaxy A15 or A25 (or Redmi Note 12) per showpiece, plus layer count under 30 and no long task over 50 ms during island hydration at 4x.
17. **Fix the doc's contradiction** in section 6 ("one engine instance per page") against the code ("one loop per stage"): adopt one shared ticker.
