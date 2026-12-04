# Lab C, course by course

**The direction in three lines.**
A daily report is laid like a course of blockwork: each part you fill is one block, and Send sets them into today's light blue block.
The days become the wall, and the wall is the record, proved beside real dated photographs from 1844 to 1959.
Product leads every screen; one stone block is the only character, awake only while something is still open.

## How to run it

```sh
cd /root/repos/klarable-c
NEXT_DIST_DIR=.next-c pnpm --filter website dev -- --port 3130
# open http://localhost:3130/lab/c
```

- Screenshots of the whole page: `node docs/landing/design/prototypes/c/tools/shot.js` (writes `shots/`).
- Taste-call mocks: `node docs/landing/design/prototypes/c/tools/mocks.js` (writes `mocks/`, prints scroll width and console errors per mock).
- The **Tune** pill at the bottom left (or the `.` key) opens every taste call as a switch. Changes apply live and go into the URL, so Copy link shares exactly what you see. Reset clears them.
- `?confirm` shows the lines that still hold a founder fact in brackets (price, call number, storage, legal name).
- The route is `noindex, nofollow`. Code: `apps/website/src/app/lab/c/` and `apps/website/src/components/lab-c/`.

## Real and placeholder

**Real (works in the prototype):** the hero with its wall and Sky unit; Try it (four parts, each laid as a block, Send, the seal, the PDF that changes as you edit); Drag the day (slider and line, coral 11:00 to 14:00); the record wall, laid once, with a tooltip per day; the four dated plates; pricing with the sites stepper; export; questions; the close; the booking dialog. The sample date is the last finished working day in Cairo, generated, never typed. With reduced motion, every stage shows its end state.

**Placeholder or not built:**

- Every figure in brackets (price, call number, storage provider and region, notice periods, legal name), hidden unless `?confirm`.
- Booking goes to an email draft; no calendar or WhatsApp yet.
- Owner's evening (panel, Remind, key plan of Greater Cairo) is not built. Mohammed has not checked the key plan or the Heliopolis photo yet.
- T8 option A uses Caveat, a hand face, where the founders' scanned handwriting would go.
- T8 option B uses my own ink line studies, where a commissioned Egyptian illustrator's drawings would go.
- All company, site, people and report data are invented sample data, as the page says.

## Taste-call mocks (390 x 844, the real prototype)

Each option is the live page with a query param, for example `/lab/c?t1=b`. Params combine (`?t1=b&t7=serif`). The build default is listed first.

| Call | Option | Param | Mock |
| --- | --- | --- | --- |
| T1 hero: product or character | A. The PDF leads; one small block on the wall | `?t1=a` | `mocks/t1-a-product-leads.png` |
| | B. The block, big and alive (blinks, looks at the PDF), beside the product; the PDF crop gets narrower | `?t1=b` | `mocks/t1-b-character-leads.png` |
| T5 size of the Sent moment | Middle: the four blocks set into one Sky unit, then the seal | `?t5=middle` | `mocks/t5-middle.png` |
| | Small: the Sky unit and "Report sent." only, no seal | `?t5=small` | `mocks/t5-small.png` |
| | Large: a bigger seal with one ring, the paper takes the press, a big mark with 17:42 on the phone | `?t5=large` | `mocks/t5-large.png` |
| T6 the record wall's motion (this direction's own call) | On: laid bottom up once, as it scrolls in (mid-lay frame, then laid) | `?t6=on` | `mocks/t6-on-laying.png`, `mocks/t6-on-laid.png` |
| | Off: the wall is already built | `?t6=off` | `mocks/t6-off.png` |
| T7 headline type | Plex Sans 600 | `?t7=sans` | `mocks/t7-sans.png` |
| | Plex Serif for every headline | `?t7=serif` | `mocks/t7-serif.png` |
| | A slab (Zilla Slab) for the H1 and the close only | `?t7=slab` | `mocks/t7-slab.png`, `mocks/t7-slab-close.png` |
| T8 human art layer | Archival plates only (the dated photographs) | `?t8=plate` | `mocks/t8-plate.png` |
| | A. Founders' hand: signatures at the close and "Built one day at a time." on the wall | `?t8=a` | `mocks/t8-a-hand.png` |
| | B. Ink line drawings of each trade | `?t8=b` | `mocks/t8-b-drawn.png` |
| | C. Both A and B | `?t8=c` | no separate mock (A and B together) |
| T10 sleeping block at the close | On: the block closes its eyes as the close scrolls in | `?t10=on` | `mocks/t10-on.png` |
| | Off: no crew at the close; today's Sky unit is the last block | `?t10=off` | `mocks/t10-off.png` |

All paths are relative to this folder, `docs/landing/design/prototypes/c/`. Every mock was checked at 390 px: no horizontal scroll, no console errors.
