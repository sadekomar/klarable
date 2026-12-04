# Logo

Package v1.2 (logo files unchanged since v1.1). Two marks, **never side by side**:

- **Wordmark: the logo.** "Klarable" in Section, drawn for Klarable (bowls flat where they meet
  the stem and round where they are free, like a steel section; the K is the Coursed K's
  skeleton). It signs the header, footer, documents, decks, hoardings and OG images. **The wordmark
  alone is the default logo.**
- **Symbol: the Coursed K.** A K laid from three equal courses of blocks with mortar joints. It signs
  alone, and only on the app icon, favicon, social avatar and signage.

Product names come only as the pre-made **product lockups** (wordmark + descriptor, one artwork).

## Files

All SVGs: outlined paths (no `<text>`, no font), `fill="currentColor"`, `viewBox` only (no
`width`/`height`), no ids, no background, `<title>` set. The `color` attribute on the root sets the
colourway when the file is used as an `<img>`; inline (or with `Logo.tsx`), CSS `color` wins.

| File | Use at | Notes |
| --- | --- | --- |
| `klarable-wordmark.svg` | 25 px ascender and up | Display master. viewBox = the ink (ascender 730 units, the e overshoots the baseline by 10) |
| `klarable-wordmark-small.svg` | 16-24 px ascender | Small cut, drawn on a 16 px grid (1 px = 45.625 units): wider spacing, open r and e. Box is 85 × 16 px at 16 px, so stems land on whole pixels |
| `product/klarable-field.svg` | 25 px ascender and up | Klarable Field lockup. **The only product lockup the website may use now** |
| `product/klarable-crm.svg`, `product/klarable-office.svg` | 25 px and up | For decks and documents once Omar names the products on the site (`../copy/approved-copy.md`) |
| `klarable-symbol.svg` | 64 px and up | Coursed K, display master. Box 240, K cap 0.72 of the box |
| `klarable-symbol-small.svg` | 33-63 px | Wider joints (0.20 h) so they stay open |
| `klarable-symbol-{32,24,16}.svg` | exactly 32 / 24 / 16 px | Pixel-hinted: courses 7/7/7, 5/5/5, 3/3/3 px. Never scaled |
| `*-cream.svg` | same | Cream `#F8F2E8` colourway, only on a solid ink field |
| `png/klarable-wordmark{,-small}{,-cream}@{1x,2x}.png` | email, decks, places without SVG | Master at 32 px ascender (@1x), small cut at 16 px; transparent |
| `png/klarable-{field,crm,office}{,-cream}@{1x,2x}.png` | same | Lockups at 32 px ascender |
| `png/klarable-symbol{,-cream}@{256,512,1024}.png` | same | Symbol, transparent |
| `Logo.tsx` | React | `Wordmark`, `ProductLockup`, `LogoSymbol`: each picks the cut for the size |
| `clear-space.png` | read | Clear space and minimum sizes |
| `do-dont.png` | read | Right and wrong, one panel per rule |

App icons and the favicon are in `../app-icons/` (Next.js file set); the social avatar and OG card
in `../social/`. Never make your own.

## In the website

```tsx
import { Wordmark, ProductLockup, LogoSymbol } from "@/components/brand/Logo";

<a href="/" aria-label="Klarable home" className="text-text"><Wordmark ascender={28} /></a>   // header
<div className="bg-action text-on-action"><Wordmark ascender={24} /></div>                     // cream on ink
<ProductLockup product="field" ascender={32} />                                                // Klarable Field page
```

`ascender` is the height of the l (top to baseline) in px. Header: 24-32 px. Footer: 20-24 px.
The svg has `role="img"` and `aria-label="Klarable"`; put the link label on the `<a>`.

## Where each mark goes

| Mark | Use | Never |
| --- | --- | --- |
| Wordmark alone (default) | Header, footer, documents, deck covers, hoardings, OG images, email signature | Retyped in a font, beside the symbol, with typed text ("Klarable Field" assembled by hand) |
| Product lockup | The product's own page or deck, app splash | Home-made; CRM and Office on the website before Omar names them there |
| Symbol alone | App icon, favicon, social avatar, signage (site boards, vehicle door, stand fascia corner, card back) | Beside the wordmark, inside a sentence, as decoration or a pattern, in a row of blocks, with eyes, in Sky or sun or coral |

One surface carries one mark.

## Rules

- **Colourways (closed list):** ink `#1D2B45` on `ground`, `surface` or a Sky field (6.30 : 1);
  cream `#F8F2E8` (`-cream` files, or `text-on-action`) on a solid ink field. Nothing else: no
  deep blue (deep is links and focus only, `../tokens/colour.md` rule 5), Sky, sun, coral, white,
  black, gradient or outline versions.
- **Grounds:** never straight on a photo (put it on a solid panel), never on sun or coral.
- **Clear space, wordmark and lockups:** x on every side, where x is the wordmark's x-height
  (510 of the 730-unit ascender, about 0.7 × ascender). The files carry no padding.
  `clear-space.png` shows it.
- **Clear space, symbol:** the whole 240-unit box (0.14 of its width each side of the K). In a
  tile (app icon, avatar) the K sits at cap 0.62 of the tile.
- **Minimum sizes:** wordmark 16 px ascender (small cut, 85 × 16 px); master from 25 px; lockups
  25 px; symbol 16 px (`klarable-symbol-16.svg` at exactly 16 px). Print minimums are not set: ask Omar.
- **Cuts:** use the cut drawn for the size (`Logo.tsx` does it). Never the small cut above 24 px;
  never scale the hinted symbol cuts.
- **Never** stretch, rotate, respace, redraw, recolour off the list, outline, add a shadow or 3D,
  add eyes or a face, crop, animate on the website, or put the crew with a mark.
- **Name:** "Klarable", one word, capital K. Never "KLARABLE" in running text, never "KlarAble",
  "Klar-able" or "Clarable". Lower case only in the domain `klarable.com`. Products: "Klarable
  Field", two words, capital F (`../copy/glossary.md`).
- **Not Klarna:** no pink, no K in a rounded pink square.

## Sources

- Wordmark: `concepts/R15-wordmark-A/svg/wordmark-F2-section{,-small}.svg`, used exactly as drawn
  (Omar's call; the R16 refinements are not used). Production fixes only: one `fill` on the root,
  `currentColor`, numbers cleaned (no `-0`, no trailing zeros), the small cut's box widened to a
  whole 85 px so it stays on its 16 px grid. `build/logo.py` checks the result rasterises like the
  R15 file at 16, 24, 48 and 200 px.
- Lockup descriptors: stock IBM Plex Sans Medium (OFL), outlined with HarfBuzz shaping. Tuned
  optically: size 0.985 so its ascenders (729) and x-height (512) sit on the wordmark's 730 and
  510, with caps just under the K; Medium stems (~88) stay lighter than the wordmark's 100;
  tracking −10; gap from the e's ink 290 units to a straight letter (F), 255 to a round one (C, O).
  One shared baseline.
- Symbol: `concepts/R13-mark` (three equal courses, joints 0.16 h).

Rebuild: `python3 build/logo.py`, then `node build/shoot.mjs` for the PNG sheets.
