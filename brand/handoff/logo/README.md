# Logo

Brand kit v1.3 (2 Dec): the wordmark is bolder (same drawing, more weight), and white replaces cream.
Two marks, **never side by side**:

- **Wordmark: the logo.** "Klarable" in Section, drawn for Klarable (bowls flat where they meet
  the stem and round where they are free, like a steel section; the squared a; the K is the Coursed
  K's skeleton), in its bold weight. It signs documents, decks, letterheads, product headers,
  hoardings and email signatures. **The wordmark alone is the default logo.**
- **Symbol: the Coursed K.** A K laid from three equal courses of blocks with mortar joints. It signs
  alone, and only on the app icon, favicon, social avatar and signage.

Product names come only as the pre-made **product lockups** (wordmark + descriptor, one artwork).

## Files

All SVGs: outlined paths (no `<text>`, no font), `fill="currentColor"`, `viewBox` only (no
`width`/`height`), no ids, no background, `<title>` set. The `color` attribute on the root sets the
colourway when the file is used as an `<img>`; inline (or with `Logo.tsx`), CSS `color` wins.

| File | Use at | Notes |
| --- | --- | --- |
| `klarable-wordmark.svg` | 25 px ascender and up | Display master, bold: stems 130, bars 108 of the 730-unit ascender. viewBox = the ink (the e overshoots the baseline by 10) |
| `klarable-wordmark-24.svg` | 20-24 px ascender | 24 px cut, drawn on a 24 px grid (1 px = 30.42 units): stems 4 px, bars 3 px, x-height 17 px, each letter on a whole pixel. 134 × 24 px at 24 px |
| `klarable-wordmark-16.svg` | 16-19 px ascender | 16 px cut, drawn on a 16 px grid (1 px = 45.625 units): stems 3 px, bars 2 px, x-height 11 px, wider spacing, open r and e. 92 × 16 px at 16 px |
| `product/klarable-field.svg` | 25 px ascender and up | Klarable Field lockup, the named product |
| `product/klarable-crm.svg`, `product/klarable-office.svg` | 25 px and up | For when Omar names the products (`../copy/approved-copy.md`) |
| `klarable-symbol.svg` | 64 px and up | Coursed K, display master. Box 240, K cap 0.72 of the box |
| `klarable-symbol-small.svg` | 33-63 px | Wider joints (0.20 h) so they stay open |
| `klarable-symbol-{32,24,16}.svg` | exactly 32 / 24 / 16 px | Pixel-hinted: courses 7/7/7, 5/5/5, 3/3/3 px. Never scaled |
| `*-white.svg` | same | White `#FFFFFF` colourway, only on a solid ink field |
| `png/klarable-wordmark{,-24,-16}{,-white}@{1x,2x}.png` | email, decks, places without SVG | Master at 32 px ascender (@1x), the pixel cuts at 24 and 16 px; transparent |
| `png/klarable-{field,crm,office}{,-white}@{1x,2x}.png` | same | Lockups at 32 px ascender |
| `png/klarable-symbol{,-white}@{256,512,1024}.png` | same | Symbol, transparent |
| `Logo.tsx` | React | `Wordmark`, `ProductLockup`, `LogoSymbol`: each picks the cut for the size |
| `clear-space.png` | read | Clear space and minimum sizes |
| `do-dont.png` | read | Right and wrong, one panel per rule |

App icons and the favicon are in `../app-icons/`; the social avatar in `../social/`. Never make your own.

## In React

```tsx
<Wordmark ascender={28} />                                                  // ink, from the text colour
<div className="bg-action text-on-action"><Wordmark ascender={24} /></div>   // white on ink
<ProductLockup product="field" ascender={32} />
<LogoSymbol size={32} />
```

`ascender` is the height of the l (top to baseline) in px. The svg has `role="img"` and
`aria-label="Klarable"`; when it is a link, put the link's label on the link.

## Where each mark goes

| Mark | Use | Never |
| --- | --- | --- |
| Wordmark alone (default) | Documents, deck covers, letterheads, product headers, hoardings, email signature | Retyped in a font, beside the symbol, with typed text ("Klarable Field" assembled by hand) |
| Product lockup | The product's own deck, documents, app splash | Home-made; CRM and Office before Omar names them |
| Symbol alone | App icon, favicon, social avatar, signage (site boards, vehicle door, stand fascia corner, card back) | Beside the wordmark, inside a sentence, as decoration or a pattern, in a row of blocks, with eyes, in Sky or sun or coral |

One surface carries one mark.

## Rules

- **Colourways (closed list):** ink `#1D2B45` on white or a Sky field (6.30 : 1); white `#FFFFFF`
  (`-white` files, or `text-on-action`) on a solid ink field. Nothing else: no deep blue (deep is
  links and focus only, `../tokens/colour.md` rule 5), Sky, sun, coral, grey, black, cream,
  gradient or outline versions.
- **Grounds:** white, a Sky field or a solid ink panel. Never on sun, coral or a busy ground.
- **Clear space, wordmark and lockups:** x on every side, where x is the wordmark's x-height
  (510 of the 730-unit ascender, about 0.7 × ascender). The files carry no padding.
  `clear-space.png` shows it.
- **Clear space, symbol:** the whole 240-unit box (0.14 of its width each side of the K). In a
  tile (app icon, avatar) the K sits at cap 0.62 of the tile.
- **Minimum sizes:** wordmark 16 px ascender (16 px cut, 92 × 16 px); master from 25 px; lockups
  25 px; symbol 16 px (`klarable-symbol-16.svg` at exactly 16 px). Print minimums are not set: ask Omar.
- **Cuts:** use the cut drawn for the size (`Logo.tsx` does it). Never a pixel cut above 24 px;
  never scale the hinted symbol cuts.
- **Never** stretch, rotate, respace, redraw, recolour off the list, outline, add a shadow or 3D,
  add eyes or a face, crop, animate, or put the crew with a mark.
- **Name:** "Klarable", one word, capital K. Never "KLARABLE" in running text, never "KlarAble",
  "Klar-able" or "Clarable". Lower case only in the domain `klarable.com`. Products: "Klarable
  Field", two words, capital F (`../copy/glossary.md`).
- **Not Klarna:** no pink, no K in a rounded pink square.

## Sources

- Wordmark: R15 "Section" in the R17 bold weight (`concepts/R17-bold/svg/wordmark-bold-130{,-24,-16}.svg`,
  notes in `concepts/R17-bold/notes.md`). Omar asked for a bolder logo and disliked redraws, so the
  drawing is the R15 one: the same generator, run with heavier stems (130, was 100), bars (108, was
  84), bowls 15 units wider so the counters close evenly, and sidebearings 6 units wider; x-height,
  ascender and the K's angles are unchanged. Three weights were compared at 200 / 48 / 24 / 16 px
  (`concepts/R17-bold/compare.png`); bold won. Production fixes only: one `fill` on the root,
  `currentColor`, numbers cleaned, the pixel cuts' boxes widened to whole pixels. `build/logo.py`
  checks the result rasterises like the R17 file at 16, 24, 48 and 200 px.
- Lockup descriptors: stock IBM Plex Sans SemiBold (OFL), outlined with HarfBuzz shaping, rebalanced
  for the bold wordmark (Medium looked thin beside it). Size 0.985 so its ascenders (729) and
  x-height (512) sit on the wordmark's 730 and 510, with caps just under the K; SemiBold stems
  (~110) stay lighter than the wordmark's 130; tracking −6; gap from the e's ink 300 units to a
  straight letter (F), 265 to a round one (C, O). One shared baseline.
- Symbol: `concepts/R13-mark` (three equal courses, joints 0.16 h). Unchanged: its stem is 0.190 of
  its cap and the bold wordmark's K is 0.186, so the two now sit at the same weight
  (`concepts/R17-bold/symbol-check.png`).

Rebuild: `python3 build/logo.py`, then `node build/shoot.mjs` for the PNG sheets.
