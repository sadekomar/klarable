# Motion

**One idea: motion works like laying a course.** Things have weight. They are lowered into
place, land level and settle. Nothing bounces, wobbles or springs back, because on a site a block
that bounces was badly laid. The crew is the only thing with life, and only in its shipped animations.

## Principles

1. **Lowered, not thrown.** Things arrive from where a builder would bring them (courses from
   above) and make a long, firm landing (`ease-lay`). Entrances decelerate.
2. **Settle, not bounce.** No brand or UI curve goes past 1. Framer Motion springs are always
   `bounce: 0`.
3. **Level at rest.** Today's unit may travel at a 7° tilt; it is level before it touches and never
   tilted at rest.
4. **In order, one course at a time.** Siblings stagger in build order, bottom to top, left to
   right: courses 140 ms, list items 40 ms (at most 6 staggered).
5. **Sky means today.** Today's unit lands Sky and stays Sky; yesterday's cures to its batch
   stone (`--color-cured`) when today lands. It is the only colour change in the system.
6. **Exits are short.** Leaving lifts away with acceleration (`ease-lift`) in 160 ms.
7. **Steps, not crawls.** Progress moves in settled steps, one per real event (a photo uploaded,
   a day reported). No linear crawl, no fake progress.
8. **Celebration is earned and lives in the crew.** Routine saves get a 240 ms swap and nothing
   more. Sending the day's report gets the crew's Sent moment (`../crew/motion/`), once a day, never on
   money, safety or errors.
9. **Reduced motion means the end state.** Under `prefers-reduced-motion` every move jumps to its
   final frame; the tokens already set durations to 1 ms, travel to 0 and stagger to 0.

## On the website

- **Moves:** state changes (hover, press, focus, menus, accordions); reveal on scroll **once**
  (`animate-enter`: 8 px rise, `duration-lay`, `ease-set`); a product card may play the Laid beat once.
- **Never moves:** the logo (no animated logo, no hover on it), prices, numbers, data and charts
  (no count-up tickers), paragraph text (no letter or word reveals), backgrounds (no parallax, no
  autoplay video). Nothing loops except a loading indicator (`animate-spin-loader`).
- **Crew:** only the shipped files in `../crew/motion/`; otherwise the block fades in with
  `animate-enter`. Never invent crew motion.

## Tokens

All in `../tokens/tokens.json` (`motion.*`), compiled into `tokens.tailwind.css` and `tokens.css`.

| Easing | cubic-bezier | Tailwind | Use |
| --- | --- | --- | --- |
| `set` | 0.22, 1, 0.36, 1 | `ease-set` | Default for anything arriving |
| `lay` | 0.5, 0, 0.1, 1 | `ease-lay` | Weight lowered into place (the Laid beat) |
| `move` | 0.65, 0, 0.25, 1 | `ease-move` | On-screen repositioning, tab indicator |
| `draw` | 0.45, 0, 0.2, 1 | `ease-draw` | Lines, fills, progress steps, levelling |
| `lift` | 0.4, 0, 1, 1 | `ease-lift` | Leaving |
| `press` | 0.3, 0, 0.5, 1 | `ease-press` | Press-down (release uses `set`) |
| `crew` | `linear()` spring | none (`var(--ease-crew)`) | Crew only, never UI |

| Duration | ms | | Stagger | ms | | Distance | px |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `press` | 90 | | `letter` | 60 | | `lay` | 8 |
| `quick` | 160 | | `course` | 140 | | `page` | 12 |
| `base` | 240 | | `item` | 40 | | `swap` | 8 |
| `lay` | 420 | | `row` | 20 | | `lift` | 6 |
| `settle` | 520 | | | | | press scale | 0.97 |
| `move` | 560 | | | | | | |
| `cure` | 360 | | | | | | |
| `build` | 1400 | | | | | | |
| `moment` | 2800 | | | | | | |

Use durations as `duration-(--duration-base)` and delays as `delay-(--stagger-item)`.
Colours in motion: `--color-today` (sky-400), `--color-cured` (stone-400), `--color-fresh-on-ink`
(ink-600, app-launch symbol build only: the K's courses arrive one step lighter and cure to ink; never
deep, since the logo is ink or cream only; never on the website).

## Files

| File | Use |
| --- | --- |
| `motion.css` | Ready-made classes on the token variables: `.k-enter`, `.k-exit`, `.k-swap-in`, `.k-laid`, `.k-cure`, `.k-press`, `.k-stagger`. Copy to `apps/website/src/app/brand/motion.css` |
| `motion-tokens.json` | The same values, resolved, for Figma, Rive or native |
| `reference/` | Reference only, not deployed: `ui-sent` (the report goes out, today lands Sky in the week), `ui-progress` (photos upload in steps, days land as units), `logo-symbol` (app cold start: the K's courses are lowered 140 ms apart; product only, never the website). Each as `gifs/`, `mp4/`, `strips/` (key frames with times: read these first) and `html/` (self-contained, Replay button, honours reduced motion) |

The crew's Sent celebration is in `../crew/motion/`. Source: `concepts/R13-motion` (R10
principles). Rebuild: `python3 build/motion.py`.
