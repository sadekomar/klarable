# Lab B, Sunlit site

1. The product stands in front of one real painting of a building site, under a centred headline: Roland Holst's sunlit pit (1891) in the hero, Breitner's *Lunchtime* (1897) above the close, and nothing else.
2. Three hands-on stages carry the page: Try it (change the sample report, then Send), Drag the day (a slider from 07:00 to 18:00 that fills the engineer's phone and ends in your inbox) and the record wall.
3. It stays close to the live site: rounded grey containers, the bento, one awake block that stands for whatever is still open, and today's light blue block as the only latest report.

## Run it

```
cd /root/repos/klarable-b
NEXT_DIST_DIR=.next-b pnpm --filter website dev -- --port 3120
open http://localhost:3120/lab/b
```

Screenshots: `node docs/landing/design/prototypes/b/tools/shot.js` (page at 1440, 390 and 360 into `shots/`) and `node docs/landing/design/prototypes/b/tools/mocks.js [prefix]` (the taste-call mocks at 390 x 844 into `mocks/`). Both need the dev server on 3120. Art is baked by `tools/bake-art.py` (paintings) and `tools/bake-mocks.py` (the stand-in photo).

Code: `apps/website/src/app/lab/b/page.tsx` (noindex) and `apps/website/src/components/lab-b/`. The taste calls live in `taste.ts`, `taste.css`, `taste-fonts.ts` and `trade-art.tsx`; the default page is unchanged by them.

## Real and placeholder

| Real | Placeholder |
| --- | --- |
| Copy, word for word from `COPY.md` | The company, Tower B, Eng. Hany and every number: invented sample data, labelled "Sample company" |
| The date: the last finished working day in Cairo, generated, never a Friday | The call number and the 30-day line: the risk strip shows "Start with one site. Nobody pays per person." |
| The two paintings, public domain (Rijksmuseum), with credits | The report photos: four code-drawn line icons |
| Try it, Drag the day, the record wall, the contact sheet: all work by touch and keyboard, with reduced motion | `?art=photo`: Heliopolis, 1934 (Library of Congress) stands in for a Cairo wall photo that still has to be shot or licensed |
| | `?t8=hand`: Caveat stands in for the founders' own handwriting |
| | `?t8=drawn`: code-drawn trade studies stand in for a commissioned illustrator |
| | `?t7=b` and `?t7=c` load Plex Serif and Zilla Slab only for the mock; `FINAL.md` still says Plex Sans only |

## Taste calls, as phone mocks

Every mock is the real page at 390 x 844, switched by a query param, so you can open the same link on your phone. Or use the Tune panel at the bottom left, built on Josh Puckett's DialKit (`.` toggles it): it has a control for every call below plus the design dials, switches them live and keeps the URL in step (defaults left out), so Copy link shares the current mix and a refresh keeps it. Reset goes back to the build defaults; A, B and C open the three labs. Params combine: `/lab/b?t1=b&t5=large&t7=c&t8=both&t10=off&art=photo`. The build default is listed first.

### Design dials

Sliders in the same panel, also query params (left out at their default), defined in `taste.ts` (`DIALS`) and read by `lab.css` as `--lb-*` properties:

| Param | Dial | Default | Range |
| --- | --- | --- | --- |
| `pdf` | Hero report size (computer) | 1 | 0.8 to 1.2 |
| `tilt` | Hero report tilt, degrees (computer) | 0 | -6 to 6 |
| `stage` | Hero stage height, px (computer) | 424 | 340 to 540 |
| `dry` | Ink drying at Send, ms per row (rows start a tenth of it apart) | 300 | 100 to 1200 |
| `seal` | Seal size, every seal | 1 | 0.7 to 1.4 |
| `pace` | Motion time: lay, lift, move and the seal press | 1 | 0.5 to 3 |
| `paint` | Art strength, the paintings' opacity on their paper ground | 1 | 0.2 to 1 |
| `crop` | Hero painting crop, vertical % (computer) | 92 | 0 to 100 |
| `cropm` | Hero painting crop, vertical % (phone) | 40 | 0 to 100 |

### T1. Hero: does the product lead, or the character?

- `?t1=a` (default): the PDF leads; one small block on the wall. `mocks/b-t1-a-product-390.png`
- `?t1=b`: the block big and alive on the wall, beside the product. It settles in and looks round once, then is still. The PDF's sender line drops below the first screen on a phone. `mocks/b-t1-b-character-390.png`, desktop `mocks/b-t1-b-1440.png`

### T5. How big is the Sent moment?

Each shot is the screen right after "Send as Eng. Hany" in Try it.

- `?t5=small`: the phone says "Report sent. 17:42" and the seal is pressed small on the PDF. The page does not move and there is no evening line. `mocks/b-t5-small-390.png`
- `?t5=middle` (default): the page brings the PDF into view, the seal is pressed, today's block is set and "Tonight, this PDF reaches you. One per site." shows. `mocks/b-t5-middle-390.png`
- `?t5=large`: as middle, plus "Report sent. 17:42" large above the PDF, a light blue ring round it and a heavier, larger seal. All done inside a second. `mocks/b-t5-large-390.png`, desktop `mocks/b-t5-large-1440.png`

### T7. Headline type (H1 and the close only)

- `?t7=a` (default): Plex Sans 600. `mocks/b-t7-a-plex-sans-390.png`
- `?t7=b`: Plex Serif 500. `mocks/b-t7-b-plex-serif-390.png`
- `?t7=c`: Zilla Slab 600, a slab display cut. `mocks/b-t7-c-slab-390.png`

### T8. The human art layer

The two paintings stay in every option; T8 decides what is added to them.

- `?t8=plate` (default): the archival plates alone. Close `mocks/b-t8-plate-close-390.png`, bento `mocks/b-t8-plate-bento-390.png`
- `?t8=hand`: the founders sign the close by hand, and "sent from site" is written beside the 17:42 step (`COPY.md` 6). `mocks/b-t8-hand-close-390.png`, `mocks/b-t8-hand-day-390.png`
- `?t8=drawn`: a line study of each trade in the bento, where a commissioned Egyptian illustrator's drawings would go. `mocks/b-t8-drawn-bento-390.png`
- `?t8=both`: hand and drawn together (no separate shot; it is the two above on one page).

### T10. The sleeping block at the close

- `?t10=on` (default): the block beside "Built one day at a time." blinks once, then closes its eyes for the night. `mocks/b-t10-on-390.png`
- `?t10=off`: no crew at the close. `mocks/b-t10-off-390.png`

### B's own call: what stands behind the hero PDF

- `?art=painting` (default): Roland Holst's sunlit pit. `mocks/b-art-painting-390.png`
- `?art=photo`: a photograph of Cairo (stand-in, see above). `mocks/b-art-photo-390.png`, desktop `mocks/b-art-photo-1440.png`
- `?art=none`: white, the PDF alone. `mocks/b-art-none-390.png`

## Checks

All 18 phone mocks: no horizontal scroll at 390, no console errors. `pnpm --filter website check-types` and `lint` pass. Reduced motion shows end states for every variant (the T1 block settles and looks round only with motion on).
