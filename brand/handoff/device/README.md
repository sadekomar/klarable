# The device: the course

Every working day is a block laid on yesterday's, and **today is the one Sky block**. The wall
is Klarable's brand world: hero bands, section art, dividers, progress, data grids, hoardings.
It is drawn by code from these rules, never by hand and never as a picture.

Picture of every rule: open `reference.html` in a browser (no framework; it draws everything
live with `wall.js` and runs the checks), or see `device.png` (a screenshot of it).

## The unit and the bond

| Rule | Value |
| --- | --- |
| Unit | 1.9 : 1 (length : course height `h`). In a cut wall the length is trimmed so the run ends clean: ≤ 4% when the run is at least 16 h wide (about 8 units). For a narrower box, lower `h` |
| Bond | **Running bond** on brand surfaces: each course offset half a unit. **Stack bond** for data, so columns line up |
| Mortar | Laid in mortar: one continuous `stone-500` bed under every course and `stone-500` perpends between units. Joint **0.10 h**, never under 1.5 px, and 2 px when `h` < 20 |
| Faces | Two batch tones, `stone-300` and `stone-400`, chosen by a fixed hash (looks random, renders the same every time) |
| Corners, `h` ≥ 32 | 0.06 h top, 0.03 h foot (near-square: blockwork, not keycaps) |
| Corners, `h` < 32 | 0.20 h top, 0.08 h foot (the crew's corners; 1-6 px at these sizes) |
| Shortest cut | **A half-bat.** A cut wall ends every course on a full unit or a half-bat. Anything shorter is a sliver and fails (`wall.js` throws) |
| Material | Flat. No lip, gradient, shadow, texture, bevel or 3D |
| Order | Laid bottom up from the left. Today's course is always the top one |
| Mason's line | `stone-600`, from the end of today's last unit to the end of the run, with a tick at the end: the day is not finished |

## Sky: one block, one today

**In every wall, today is one unit: the last unit laid in the top course, in Sky (`sky-400`).**
Earlier units in that course are earlier days, in the batch tones. A data grid is one wall per
site, so its today row has one Sky unit per site that reported. Never a whole Sky course.
(The colour rule itself lives in `../tokens/colour.md`, rule 3.) `wall.js` throws if a wall with
a today has anything but exactly one Sky unit. A plain pattern (`today: null`) has no Sky at all.

The divider and a hero wall each carry their one Sky unit, and **one Sky field per view** still
holds: don't stack a Sky panel, a hero wall and a divider in one screen.

## Jobs

| Job | Bond | Notes |
| --- | --- | --- |
| 1 · Wall | Running | Covers, hero band, section backs, hoardings. `<Wall W h rows today />` |
| 2 · Data | Stack | One column per site, one row per working day (the site's country week, `../copy/data-rules.md`). Today's row: one Sky unit per site that reported. A missed day is a hole edged in dashed `coral-500`, always with the word "Missed" |
| 3 · Count | Count wall | Where units are days, every unit is one whole day: no cuts, toothed ends, count asserted. `<CountWall days={214} />` |
| 4 · Divider | Three units | Three units in a mortar bed, the last one Sky. Never a plain hairline. `<Divider />` |
| 5 · Photo | Running | A photo may be laid in units (one image clipped by the unit shapes, 1 px `stone-400` inner edge). Photos only from `../photography/` |
| 6 · Outdoors | Running | Hoardings and billboards: a 0.1 m ink frame, a Sky headline field and cream under the wall, so today is one Sky unit there too. Ink type on Sky is allowed |

**Type never crosses a joint.** Headlines sit on the ground above the wall; labels sit beside the
run, on the datum. Motion: today's unit arrives with the Laid beat and yesterday's cures to stone
(`../motion/README.md`).

## Files

| File | Use |
| --- | --- |
| `wall.js` + `wall.d.ts` | The engine (ES module, no dependencies): `wall()`, `countWall()`, `divider()`, `toSvg()`, `cornersFor()`, `jointFor()`. Copy to `apps/website/src/components/brand/` |
| `Wall.tsx` | React components: `Wall`, `CountWall`, `Divider`. Colours are token CSS variables (`var(--color-stone-300)` ...), no hex |
| `reference.html` | React-free reference: every rule drawn live, plus the checks (sliver, one Sky, count, ratio, joint) |
| `device.png` | Screenshot of `reference.html` |
| `svg/*.svg` | Static examples with token hex (divider, running-bond pattern, today wall, hero band, count wall), for decks and design tools |

Source: `concepts/R14-world` (`build/lib.mjs` `wall()`, `device.png` rules), ported line for line.
Rebuild: `node build/device.mjs`.
