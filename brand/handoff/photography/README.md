# Photography

**Status: an interim set of 28 real, licensed photographs** (Wikimedia Commons: CC0, CC BY,
CC BY-SA), graded in the Klarable grade. They stand in until Klarable's own shoot
(`shoot-brief.md`). Never stock, never AI-generated, never a customer's site.

## Files

| File | What |
| --- | --- |
| `interim/<name>.jpg` | Full frame, graded |
| `interim/<name>-3x2.jpg` | Hero crop (desktop) |
| `interim/<name>-4x5.jpg` | Mobile crop |
| `interim/<name>-4x3.jpg` | Card crop |
| `interim/contact-sheet.png` | Every photo: original, grade, and the 3:2 crop laid as a course plate |
| `credits.csv` | Source page, author, licence and URL, attribution line, location, focal point (`fx`, `fy`), clean-up crop (`box`) |
| `CREDITS.md` | The credit line to publish for each photo |
| `grade.py` | The Klarable grade + crops: `python3 -I grade.py <originals> <out>` (originals: `original_url` in `credits.csv`) |
| `shoot-brief.md` | The brief for Klarable's own shoot (shot list numbers match `credits.csv`) |

Copy the files you use to `apps/website/public/photos/` and serve them with `next/image`
(AVIF/WebP, `sizes` set, hero ≤ 250 KB). The files are 1920 px wide (1280 for r13-16): enough for
the web, not for print or billboards.

## Licences: read before publishing a photo

- **Every graded or cropped file is an adaptation.** Publish it with its credit line from
  `CREDITS.md` ("... graded and cropped by Klarable").
- **CC BY-SA (22 of 28):** the credit, a link to the licence, and the adapted file is offered
  under the same licence. Fine on the website (a credits line under the image or a Photo credits
  page linked from the footer) and in decks. **Not for ads** where no credit line can run.
- **CC BY (02, 05, 08, 12, 26):** credit only.
- **CC0 (r13-01, Luxor):** no credit needed; the only one for credit-free use (ads, billboards).
- No model releases: people are never the hero of an ad. Every people shot shows backs, hands or
  turned-away faces; keep it that way in crops. r13-15's Commons page carries a
  personality-rights warning: don't use it in advertising.

## Best ten (from the photo round)

1. **r13-01** concrete frame, brick infill, Luxor: hero or billboard (CC0).
2. **r13-19** wheelbarrow, morning, Tunisia: hero (4:5 works), LinkedIn.
3. **r13-14** mason laying a block, hi-vis: LinkedIn, deck people slide.
4. **r13-11** rib slab detail: report page, deck texture.
5. **r13-03** brick infill elevation, Sfax: hoarding, wide course strips.
6. **r13-25** haze over Cairo from Giza: Sky plate.
7. **r13-13** rebar tying, from above: report, deck.
8. **r13-02** Cairo red-brick blocks: context slide, LinkedIn.
9. **r13-21** crew briefing, Doha: deck, report (use the 3:2 crop).
10. **r13-07** portal frame on scaffold, Nabeul: deck, report.

Egypt itself is thin (3 site photos, 3 skies); the rest is North Africa, the Levant and the Gulf.
Never caption a photo with a place it isn't.

## Direction

Real work on real sites in **Egypt and the Gulf**, in **natural light**, with **people working**.
Warm, honest, a little dusty: a good site engineer on a good day, not an advert.

**Do:** people mid-task, not posing; wide shots that show scale, plus hands and materials;
natural, slightly warm colour that sits on the cream ground; calm space in the frame for a text panel.

**Don't:** stock clichés (handshakes, hard hat on a desk, pointing at blueprints, thumbs-up); AI or
composited people, sites or skylines; glossy renders as "customers' work"; Western skylines;
anyone unsafe or without PPE on an active site; heavy filters, black-and-white, teal-and-orange,
dark or moody edits; state, army or religious buildings; visible brands; **any customer's real
site, people, documents or logos** (Alunaut and Argonaut included); identifiable faces without a
signed release.

## The grade

`grade.py`: black point ink, white point cream, saturation 0.85, mids warmed, blue sky pulled
toward Warm Sky, a gentle S. Every new photo (the shoot included) goes through it; no other
filter on top.

## Treatment on the site

- Framed photos take the course corners (`border-radius: var(--radius-xl)` on cards; the device's
  unit corners when a photo is laid in units, `../device/README.md` job 5). Full-bleed bands: no radius.
- **Text never sits straight on a photo.** Put it on a solid panel (`surface`, `ground` or `ink`)
  beside or overlapping the image. No gradient scrims.
- The logo never sits on a photo (solid panel only).
- Aspect ratios: hero 3:2 (desktop) and 4:5 (mobile); cards 4:3.
- **Alt text:** what happens, where, who (role, not name): "A mason lays a concrete block on a
  site in North Africa." Credit lines are visible text, not alt text.
- Until a place has a chosen photo: a `ground-2` frame with a hatched fill and the label
  `PHOTO PLACEHOLDER: <what the shot should show>`, the right aspect ratio. Never ship it.
