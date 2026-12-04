# Lab A, The drawing set

The page reads like a set of drawings the owner already trusts: numbered sheets K-01 to K-06, each with zone numbers and a ruled title block.
The sample report is the hero, then taken apart into its seven parts, then driven through Tower B's day under the real New Cairo sun.
One awake block stands for what is still open; at Send the parts set into today's light blue block and the "Sent 17:42" seal is pressed.

## Run it

```
cd /root/repos/klarable-a
NEXT_DIST_DIR=.next-a pnpm --filter website dev -- --port 3110
open http://localhost:3110/lab/a
```

Screenshots: `node docs/landing/design/prototypes/a/tools/shot.js` (into `shots/`). Taste-call mocks: `node docs/landing/design/prototypes/a/tools/mocks.js` (into `mocks/`; a second argument such as `t5` shoots one call only). Both need `NODE_PATH=/opt/node-tools/node_modules` if `playwright` is not on the path. Code: `apps/website/src/app/lab/a/page.tsx` and `apps/website/src/components/lab-a/`.

## Flags

| Flag | What it switches |
| --- | --- |
| `?t1=a` or `b` | Hero: the PDF leads (a, default) or the block leads, big and alive beside it (b) |
| `?t5=small`, `middle` or `large` | Size of the Sent moment in K-02 (middle by default) |
| `?t7=a`, `b` or `c` | Headline type: Plex Sans 600 (a, default), Plex Serif on every headline (b), Zilla Slab 600 for the H1 and the close only (c) |
| `?t8=none`, `a`, `b` or `c` | Human art layer: none (default), founders' hand (a), trade line studies (b), both (c) |
| `?plate=off` | Drops the two archival plates (Breitner and Lachaise) |
| `?t10=on` or `off` | The drowsy block at the end of the footer course (on by default) |
| `?confirm=remind` | Owner's evening with a working Remind button |
| `?tune` | The team's panel: leader weight, course height, lay drop and duration |

## Real and placeholder

Real: the copy (from `COPY.md`, word for word), the generated sample date (last finished Egyptian working day), the sun over Tower B (NOAA solar position for New Cairo on that date), the two public-domain artworks with their credits, the motion and its reduced-motion end states.

Invented or placeholder, and labelled on the page as sample data: the company, Tower B and the other four sites, every count and time on the report, the key plan of Greater Cairo, the drawn site photos (line sketches, not photographs).

Placeholder until a decision or an asset exists:

- **Signatures** (`?t8=a` or `c`): set in two script fonts, Homemade Apple and La Belle Aurore. They stand in for scans of Omar's and Mohammed's real signatures and must not ship as they are.
- **Pencil line** "Built one day at a time." on the record wall: Reenie Beanie, standing in for a founder's hand.
- **Trade drawings** (`?t8=b` or `c`): five line studies drawn in code in the brand pen, standing in for a commissioned Egyptian illustrator. The handwritten note "sent from site" beside step 5 (`COPY.md`) is not built.
- **Pricing**: no price is set, so the section says so in one line.
- **Phone number or WhatsApp**: not confirmed, so the hero shows only "See a sample daily report".
- **Remind**: only behind `?confirm=remind`.

## Taste calls, as phone mocks

Each mock is the real prototype at 390 x 844, switched by its flag. Files are in `docs/landing/design/prototypes/a/mocks/`.

### T1, hero: product or character

| Option | File |
| --- | --- |
| a. The PDF leads; one small awake block on the wall (built default) | `mocks/t1-a-hero.png` |
| b. The block leads: 124 px on phones and 176 px on desktop, standing on the wall beside the PDF. It is lowered in, looks over at the PDF, blinks twice and is still by 5 s. The PDF crop narrows to make room, so the delay line wraps to three lines | `mocks/t1-b-hero.png` |

### T5, size of the Sent moment

Each level frozen at its peak (920 ms after Send) and at rest.

| Option | Peak | At rest |
| --- | --- | --- |
| small: the parts set into today's block and the seal is pressed; "Report sent. 17:42" at 22 px | `mocks/t5-small-peak.png` | `mocks/t5-small-rest.png` |
| middle (default): the same, plus one pleased 16 px hop of the open block; the line at 30 px | `mocks/t5-middle-peak.png` | `mocks/t5-middle-rest.png` |
| large: the hop, plus five short ink strokes off today's block; the line at 38 px | `mocks/t5-large-peak.png` | `mocks/t5-large-rest.png` |

### T7, headline type

| Option | Hero | Close |
| --- | --- | --- |
| a. Plex Sans 600 (`FINAL.md`, default) | `mocks/t7-a-hero.png` | `mocks/t7-a-close.png` |
| b. Plex Serif 600 on every headline | `mocks/t7-b-hero.png` | `mocks/t7-b-close.png` |
| c. Zilla Slab 600 on the H1 and the close only | `mocks/t7-c-hero.png` | `mocks/t7-c-close.png` |

### T8, the human art layer

| Option | Who it's for | Record | Close |
| --- | --- | --- | --- |
| none (as built) | `mocks/t8-none-who.png` | `mocks/t8-none-record.png` | `mocks/t8-none-close.png` |
| a. Founders' hand: the pencil line on the wall, both signatures on the note | `mocks/t8-a-who.png` | `mocks/t8-a-record.png` | `mocks/t8-a-close.png` |
| b. Trade line studies beside each trade | `mocks/t8-b-who.png` | `mocks/t8-b-record.png` | `mocks/t8-b-close.png` |
| c. Both | `mocks/t8-c-who.png` | `mocks/t8-c-record.png` | `mocks/t8-c-close.png` |

Archival plates, yes or no: `mocks/plate-on-how.png` (Breitner above How it works) and `mocks/plate-off-how.png` (`?plate=off`, which also drops Lachaise's account book beside Your reports).

### T10, the sleeping block at the close

| Option | File |
| --- | --- |
| on (default): a drowsy block ends the footer course under the wordmark | `mocks/t10-on-foot.png` |
| off: the course ends on a plain unit | `mocks/t10-off-foot.png` |

## Checks on this round

No horizontal overflow at 390 or 1440 and no console errors, on the main page and on every mock. At 360 x 667 the hero's sender line ends at 564 px. `pnpm --filter website check-types` and `lint` pass.
