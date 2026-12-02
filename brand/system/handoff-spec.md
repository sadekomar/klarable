# Handoff spec: what the brand package must contain

> **Superseded in part (2 Dec).** `FINAL.md` is the single list of what is final; where this file
> disagrees, FINAL.md wins. This is the 30 Nov plan for the package, written before v1.0. The shipped package
> (`handoff/BRAND.md`, now v1.3, a brand kit with no website build guidance, no OG template and no photography; white ground, no cream; bold wordmark) differs on purpose: favicon is ICO only (no `icon.svg`), the default logo is the
> wordmark alone and the symbol never sits beside it (no symbol + wordmark lockup), type is stock IBM Plex Sans +
> Mono only, the palette is Warm Sky refined on white (not the R9 working palette).

What we give the website agent (Next.js 16, Tailwind 4) so it can build
klarable.com without guessing. The package is the single source of truth: if a
value is not in it, the agent asks, it does not invent.

## Sources and how sure we are

Web fetch was blocked in this session (stripe.com, linear.app, vercel.com,
mailchimp.com didn't resolve), so nothing below was read on the full page.
Marks used:

- **[S]** seen in search-result extracts quoting the official page.
- **[M]** from memory of the page or of common practice; not re-checked today.

What the reference kits do, in short:

| Brand | What their kit/guidelines show | Lesson for us |
| --- | --- | --- |
| Stripe (newsroom brand assets) | Wordmark in exactly three colours: slate and blurple on light, white on dark; "do not use any other color" [S]. Badges with link-back advice [S]. Separate legal Marks Usage Terms [S] | Name the allowed colourways as a closed list. Anything else is forbidden by default |
| Linear (linear.app/brand, /docs/brand-guidelines) | One-word name, capital L; generous clear space; monochrome preferred; logomark for tight layouts and logo grids, wordmark has the stronger recognition [S]. Download ZIP [S] | Spell the name rule out. Say when symbol-only is allowed |
| Vercel (Geist /brands) | Black SVG/PNG for light grounds, white for dark, same path [S]. Symbol-only only when there isn't room or in multi-brand icon rows [S]. Contact with mockup for anything not covered [S]. Right-click logo to copy SVG [S] | Symbol-only has a narrow, written use case. Predictable file paths |
| Atlassian (atlassian.design/foundations/logos) | Clear space = 1/3 of the contained mark; wordmark x-height / capital A sets minimum clearance [S]. No cropping or disproportionate scaling; use unmodified official files [S] | Define clear space from a part of the logo, not in px |
| Mailchimp (brand assets + content style guide) | Don't alter files; generous clear space around logo and Freddie; don't combine with other graphics; EPS/PNG downloads [S]. Since the 2018 Collins rebrand, Freddie is a separate, secondary mark, not locked to the wordmark [M]. Content Style Guide is a full public voice manual [M] | Mascot is its own asset with its own rules, never locked up with the logo. Voice gets its own document |
| GitHub (brand.github.com, /logos, Octodex FAQ) | Logo must not be recoloured, resized out of proportion or combined with other elements [S]. Octocat may not be used as an app logo or icon [S]. Every public mascot use needs brand-team approval [S]. Lockups need approval [S] | Mascot banned from logo, icon and favicon in writing; lockups are pre-made, never assembled by the agent |
| Airbnb (trademark guidelines, help/3233) | Bélo may not be used separately or combined with a business name without permission [S]. Brand book (2014, DesignStudio) is internal [M] | Treat the symbol as protected: no combinations the kit doesn't ship |
| Monzo (monzo.com/tone-of-voice) | Public writing principles: plain, active voice, applies to everything inside and out, knows when to break rules [S] | Voice rules as short principles plus before/after examples |
| Wise (wise.design) | Public design system with brand, colour, type, illustration, photography, motion sections [M]. Exact clear-space numbers not confirmed [S: not found] | Photography and illustration direction belong in the kit, not left to taste |
| Shopify Polaris | Design tokens published as data, consumed by code [M] | Tokens as data files, not a PDF table |
| Mercury, Procore | No public kit found [S]. Procore's rebrand (Instrument) centres a custom typeface, Procore Sans [S]; partner lockups are templates that need approval [S] | Ship lockups as templates; the agent doesn't compose them |

Technical sources:

- Next.js app-router metadata file conventions: `favicon.ico` only at the
  root of `app/`; `icon` takes .ico/.png/.svg; `apple-icon` takes .png/.jpg
  (no SVG); `opengraph-image` / `twitter-image` take .png/.jpg/.gif with an
  optional `.alt.txt`; any of them can be a static file or generated with
  `ImageResponse` from `next/og`; `favicon.ico` can't be generated [S].
- Favicon minimal set (Evil Martians, "How to Favicon", updated yearly):
  `favicon.ico` 32 px, `icon.svg`, `apple-touch-icon.png` 180 px, manifest
  icons 192 and 512 px, plus a maskable 512 [M].
- Maskable icons keep content inside a centred circle of 80% of the width [M].
- OG image 1200 × 630; X `summary_large_image` uses the same ratio [M].
- W3C Design Tokens Community Group format (`$value`, `$type`) [M].
- Tailwind 4 is CSS-first: tokens live in `@theme {}` and become utilities;
  `--color-*: initial;` removes the default palette [M].

---

## 1. File list

Everything ships. "Required" means the agent cannot start without it.

### 1.1 Logo (`logo/`) — required

| File | What | Notes |
| --- | --- | --- |
| `klarable-lockup-horizontal-ink.svg` | Symbol + wordmark, side by side, ink | Primary logo. Header, footer, OG |
| `klarable-lockup-horizontal-colour.svg` | Same, symbol in brand colours, wordmark ink | Default on the warm ground |
| `klarable-lockup-horizontal-white.svg` | Reversed | Only on a solid `deep` or `ink` field (light-only site, so rare) |
| `klarable-lockup-stacked-{ink,colour,white}.svg` | Symbol over wordmark | Square-ish spaces only |
| `klarable-symbol-{ink,colour,white}.svg` | Symbol alone | Only where the lockup doesn't fit: favicon, app icon, avatar, logo grids |
| `klarable-wordmark-{ink,white}.svg` | Wordmark alone | Inline in text-heavy places, partner lists |
| `klarable-symbol-currentcolor.svg` | Mono, `fill="currentColor"` | For inline React use, inherits text colour |
| `product/klarable-field-lockup-{ink,colour}.svg` | Product lockup "Klarable Field" | Pre-made. Agent never sets "Field" in type next to the logo |
| `png/` | Each of the above at 512 and 1024 px wide, transparent | For places that can't take SVG (email, decks) |
| `construction.svg` | One sheet: clear space, minimum sizes, grid | Visual reference for humans |
| `logo.md` | Rules (below) | |

SVG requirements: outlined paths (no `<text>`, no font dependency); tight
`viewBox` with no built-in padding (clear space is a rule, not baked in);
no fixed `width`/`height` attributes; no embedded raster, no filters, no
gradients unless the design needs them; unique, prefixed IDs (`kl-…`) so two
inline SVGs on one page don't collide; `<title>Klarable</title>` for
accessibility; run through SVGO with `removeViewBox: false`.

`logo.md` must state, with numbers:

- **Clear space** as a unit of the logo (e.g. the symbol's height × 0.5 on all
  sides), drawn in `construction.svg`.
- **Minimum size**: lockup minimum width in px (screen) and mm (print);
  symbol minimum 16 px.
- **Allowed colourways**: the closed list above. Every other combination is
  forbidden (Stripe's rule).
- **Allowed grounds**: warm ground, white, `deep`, `ink`. Never on photos
  unless on a solid panel. Never on `brand`, `sun` or `coral` fields if the
  contrast fails.
- **Name rule**: "Klarable", one word, capital K, never all caps in running
  text, never "KlarAble" or "klarable" (except the domain). Products:
  "Klarable Field", two words.
- **Symbol-only** use cases (Vercel's rule): no room for the lockup, or a row
  of brand icons. Not as a decoration.

### 1.2 Favicon and app icons (`icons/`) — required

The favicon and app icon use the symbol only. Never the lockup, never the
mascot (GitHub's Octocat rule; our hard rule).

| File | Size | Notes |
| --- | --- | --- |
| `favicon.ico` | 32 × 32 (may also hold 16 × 16) | Legacy browsers, RSS readers. Static file |
| `icon.svg` | vector | Modern browsers. Symbol on a filled tile so it reads on both light and dark browser chrome. Optionally a `@media (prefers-color-scheme: dark)` rule inside the SVG to change the tile (browser UI only; the site itself stays light) |
| `apple-touch-icon.png` | 180 × 180 | **Opaque** background (`ground` or `brand`), symbol ~ 60–70% of width. iOS rounds the corners; don't round them yourself; transparency turns black |
| `icon-192.png` | 192 × 192 | Manifest |
| `icon-512.png` | 512 × 512 | Manifest, splash |
| `icon-maskable-512.png` | 512 × 512 | Manifest `purpose: "maskable"`. Full-bleed background, symbol inside the central 80% circle |
| `favicon-16-preview.png` | 16 × 16 | Proof it reads at 16 px (canon rule). Not deployed |
| `manifest.webmanifest` | | `name`, `short_name`, `icons`, `theme_color`, `background_color` |

Head tags, if written by hand:

```html
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#F8F2E8">
```

In Next.js 16 the agent doesn't write these; it places files and Next
generates the tags:

```
apps/website/app/favicon.ico
apps/website/app/icon.svg
apps/website/app/apple-icon.png          (the 180 px file, renamed)
apps/website/app/manifest.ts             (icons 192, 512, maskable 512 in public/)
apps/website/app/opengraph-image.png  +  opengraph-image.alt.txt
apps/website/app/twitter-image.png    +  twitter-image.alt.txt
```

and sets `metadataBase: new URL("https://klarable.com")` in the root layout so
OG URLs are absolute. `viewport.themeColor` goes in `export const viewport`,
not `metadata`.

### 1.3 Social and OG images (`social/`) — required

| File | Size | Notes |
| --- | --- | --- |
| `og-default.png` | 1200 × 630 | Site-wide fallback. Lockup + one line. Under ~300 KB |
| `og-template.tsx` | | `ImageResponse` template for per-page OG (title, eyebrow, logo), using brand tokens and the brand font loaded as a buffer |
| `og-template.md` | | Safe area (keep text 60 px from edges; X and LinkedIn crop), min text size (≥ 48 px title), max title length (~60 chars), when to use a photo |
| `avatar-400.png` | 400 × 400 | Social profiles (LinkedIn, X, WhatsApp Business). Symbol on solid tile, survives a circle crop |
| `linkedin-banner-1584x396.png`, `x-header-1500x500.png` | | Optional, but cheap to include |
| `og-examples/` | | 2–3 rendered examples so the agent sees the target |

### 1.4 Tokens (`tokens/`) — required

One source, generated outputs. Hex values appear in exactly one hand-edited file.

| File | What |
| --- | --- |
| `tokens.json` | Source, DTCG format: colour, type scale, spacing, radius, shadow, motion, z-index, breakpoints. Primitives (`sky-400`) and semantic roles (`text-default`, `link`, `surface`, `border`, `focus-ring`, `cta-bg`) |
| `tokens.css` | Generated. A Tailwind 4 `@theme { … }` block, starting with `--color-*: initial;` so the default Tailwind palette is gone and only brand colours exist |
| `tokens.ts` | Generated. Same values for JS (OG images, charts) |
| `colour.md` | Each colour: hex, role, where it may be used, **contrast on ground and on white**, and which text sizes it may carry |

Contrast of the R9 working palette (WCAG 2.x, computed here):

| Colour | On ground #F8F2E8 | White text on it | Text use |
| --- | --- | --- | --- |
| ink #1D2B45 | 12.7 : 1 | 14.2 : 1 | All text |
| deep #2D6AA3 | 5.1 : 1 | 5.7 : 1 | Links, buttons, body-size text OK |
| brand #7AB3E0 | 2.0 : 1 | 2.3 : 1 | **No text, no white text on it.** Fills, illustration, the symbol |
| coral #E6775A | 2.6 : 1 | 2.9 : 1 | No text. Accents only |
| sun #F3B23E | 1.7 : 1 | 1.9 : 1 | No text. Ink text on sun is fine |

This table goes into `colour.md` with whatever the final palette is: it is
the single most likely place for the website agent to go wrong (brand sky
used for links or button labels).

### 1.5 Typography (`fonts/`) — required

- The font files as `woff2` (only the weights we use, Latin subset), or the
  exact Google Fonts family name and weights for `next/font/google`.
- `OFL.txt` (licence) next to each family.
- `type.md`: families and roles (display, body, mono if any), weights
  allowed, the type scale (size / line-height / tracking per step, desktop
  and mobile), numerals (tabular for figures), the fallback stack, and the
  `next/font` snippet with `display: "swap"` and the CSS variable name the
  tokens use.
- If the wordmark is custom-drawn, say clearly: the wordmark is artwork, not
  a font. Never retype "Klarable" in the body font to fake the logo.

### 1.6 Illustration and mascot (`crew/`) — required if the site shows the crew

Kept in its own folder, never inside `logo/` (Mailchimp separates Freddie;
GitHub bans the Octocat as a logo).

- `crew/svg/` each pose as SVG, IDs prefixed, named by state not by look
  (`crew-success.svg`, `crew-empty.svg`, `crew-offline.svg`, `crew-wave.svg`).
- `crew/rules.md` built from `system/mascot-role.md`: the three levels, the
  audience dial, and the website-specific rules: never in the header, hero
  lockup, favicon, OG default or pricing; at most one crew moment per page
  and none above the fold on home; one block, small, silent; never redrawn,
  recoloured, rotated, given new expressions, or animated beyond the shipped
  motion.
- `crew/do-dont.png`: one sheet of right and wrong.
- `illustration.md` for any non-mascot spot illustration: stroke widths,
  palette subset, corner radius, how it sits with photography. If there is no
  illustration system, say "none: don't draw icons or spot art; use the icon
  set named here".
- Icon set: name the library and stroke weight (e.g. one open-source set at
  1.5 px), so the agent doesn't mix sets.

### 1.7 Photography (`photography/`) — required

- `photography.md`: real sites in Egypt and the Gulf, real people at work,
  daylight, warm; what to avoid (stock handshakes, hard-hat-on-desk, glossy
  renders, AI-generated people or sites, Western skylines, anyone unsafe
  without PPE); crop and colour treatment; how text sits on photos (always on
  a solid panel, never straight on the image); alt-text rule.
- `photography/approved/` licensed images with a `LICENCES.md` (source,
  licence, credit). If none are approved yet, ship `placeholder/` frames
  clearly marked as placeholders, plus the brief for a shoot.
- No customer's real site, people or documents (klarable CLAUDE.md:
  customers' data never goes into the repo or screenshots).

### 1.8 Motion (`tokens/` + `motion.md`)

- Tokens: durations (e.g. 120 / 200 / 320 ms), easings as cubic-béziers
  (enter, exit, standard), stagger step, distance.
- `motion.md`: what moves (state changes, reveals once on scroll), what never
  moves (logo, prices, data), the crew's allowed animations (from
  `concepts/R5-motion`, `R7-eyes-motion`), and `prefers-reduced-motion`:
  drop transforms, keep opacity fades ≤ 150 ms.

### 1.9 Voice and copy (`voice/`)

- `voice.md` from `platform.md` and `verbal.md`: three to five principles,
  each with a before/after line (Monzo's and Mailchimp's format).
- `glossary.md`: product names, spelling, words we use and words we don't
  (e.g. "daily site report", not "DSR"; "owner", not "stakeholder").
- `approved-copy.md`: the hero line, sub-line, CTA labels, meta title and
  description, footer legal line. The agent uses these verbatim and writes
  nothing that claims customers, numbers or certifications we don't have.
- English only, plain words, short sentences.

### 1.10 Do and don't (`do-dont/`)

One image per rule, with a one-line caption, plus `do-dont.md`. At least:
stretched logo, recoloured logo, logo on busy photo, lockup assembled by
hand, logo too small, wrong clear space, mascot in logo/icon/hero, dark
mode, brand sky as text colour, green or pink anywhere prominent, 3D or
heavy shadows, generated photos.

### 1.11 The package's own docs

- `README.md`: written for an agent. What this is, the order to read files,
  the hard rules in ten lines, who to ask. First line: "If it's not in this
  package, ask; don't invent."
- `manifest.json`: every file, its purpose, and where it goes in the
  website repo (e.g. `icons/apple-touch-icon.png → apps/website/app/apple-icon.png`).
- `CHANGELOG.md`: version and date of the package.
- `brand-sheet.pdf` / `.png`: one-page overview for humans.

---

## 2. Folder structure

```
brand/handoff/                       # versioned; v1.0 when Omar approves
  README.md                          # read me first (agent instructions)
  manifest.json                      # file → purpose → destination path
  CHANGELOG.md
  brand-sheet.png
  logo/
    logo.md
    construction.svg
    klarable-lockup-horizontal-{ink,colour,white}.svg
    klarable-lockup-stacked-{ink,colour,white}.svg
    klarable-symbol-{ink,colour,white,currentcolor}.svg
    klarable-wordmark-{ink,white}.svg
    product/klarable-field-lockup-{ink,colour}.svg
    png/…@512.png, …@1024.png
  icons/
    favicon.ico
    icon.svg
    apple-touch-icon.png             # 180, opaque
    icon-192.png
    icon-512.png
    icon-maskable-512.png
    manifest.webmanifest
    favicon-16-preview.png
  social/
    og-default.png                   # 1200x630
    og-template.tsx
    og-template.md
    og-examples/
    avatar-400.png
  tokens/
    tokens.json                      # source (DTCG)
    tokens.css                       # Tailwind 4 @theme, generated
    tokens.ts                        # generated
    colour.md                        # roles + contrast table
    motion.md
  fonts/
    <family>/*.woff2
    <family>/OFL.txt
    type.md
  crew/
    rules.md
    do-dont.png
    svg/crew-{success,empty,offline,wave}.svg
  illustration.md                    # or "none"
  photography/
    photography.md
    approved/ + LICENCES.md          # or placeholder/
  voice/
    voice.md
    glossary.md
    approved-copy.md
  do-dont/
    do-dont.md
    *.png
```

Flat, predictable names: `klarable-<form>-<colourway>.svg`. No spaces, no
"final-v3". The agent copies from here; it never edits files in place.

---

## 3. Checklist for the website agent

Before building:

- [ ] Read `README.md`, then `logo/logo.md`, `tokens/colour.md`,
      `fonts/type.md`, `crew/rules.md`, `voice/approved-copy.md`.
- [ ] Copy files to the paths in `manifest.json`. Don't redraw, re-export,
      recolour or optimise brand SVGs further.
- [ ] Import `tokens/tokens.css` into the global stylesheet. Use only token
      utilities; no raw hex in components (`grep -rE '#[0-9a-fA-F]{6}' app components`
      returns only the tokens file).
- [ ] Confirm the default Tailwind palette is off (`bg-green-500` must not
      compile).
- [ ] Load fonts with `next/font` (local woff2 or Google), weights from
      `type.md` only.

While building:

- [ ] Header uses the horizontal lockup; links to `/`; `aria-label="Klarable home"`.
- [ ] Logo rendered from the SVG file or the `currentColor` component,
      never as text in a web font.
- [ ] Clear space and minimum size respected at every breakpoint (check the
      320 px layout).
- [ ] Product names exactly as in `glossary.md`.
- [ ] Light only: no `dark:` variants, no `prefers-color-scheme` styles, no
      theme toggle. `color-scheme: light` on `:root`.
- [ ] No text in `brand`, `sun` or `coral`; links and buttons use `deep` or
      `ink` as `colour.md` says.
- [ ] Crew only where `crew/rules.md` allows, at most once per page, never
      above the fold on home.
- [ ] Photos only from `photography/approved/`, each with alt text; no stock
      or generated images.
- [ ] Copy from `approved-copy.md`; anything new is marked for Omar's review,
      and no invented customers, logos, stats or testimonials.
- [ ] Motion uses motion tokens; `prefers-reduced-motion` handled.

Before the PR:

- [ ] `app/favicon.ico`, `icon.svg`, `apple-icon.png`, `manifest.ts`,
      `opengraph-image.png` + `.alt.txt`, `twitter-image.png` in place;
      `metadataBase` set.
- [ ] View source shows the icon, apple-touch-icon, manifest, `og:image`
      (absolute URL, 1200 × 630) and `twitter:card` = `summary_large_image`.
- [ ] Screenshot the tab at 16 px in a light and a dark browser theme; the
      favicon reads in both.
- [ ] Check the OG card in a preview tool (LinkedIn Post Inspector,
      opengraph.xyz) and in WhatsApp.
- [ ] Lighthouse accessibility ≥ 95; all text pairs pass WCAG AA.
- [ ] Before/after screenshots in the PR (klarable CLAUDE.md).

---

## 4. Common handoff mistakes and how we prevent them

| Mistake | What it looks like | Prevention in the package |
| --- | --- | --- |
| Logo retyped in a web font | "Klarable" in the body font next to the symbol; wrong spacing, wrong letters | Outlined SVGs only; `logo.md` and README say "the wordmark is artwork" |
| Agent assembles its own lockup | Symbol and wordmark at the wrong ratio or gap; "Klarable Field" typed next to the logo | Ship every lockup pre-made, product lockups included (GitHub, Procore rule) |
| Padding baked into SVG | Logo looks small and misaligned in the header | Tight `viewBox`; clear space as a written rule |
| SVG with fixed width/height | Won't scale with CSS | Strip `width`/`height`; keep `viewBox` |
| Duplicate SVG IDs | Second inline SVG loses its gradient or clip | Prefixed unique IDs; no gradients unless needed |
| Hex values retyped | Three slightly different blues on one page | One token source; generated CSS; grep check |
| Tailwind defaults leak in | `text-gray-600`, `bg-blue-500` alongside brand colours | `--color-*: initial;` in `@theme` |
| Brand colour used as text | Pale sky links and button labels fail contrast | Contrast table with "no text" rows in `colour.md` |
| Dark mode sneaks in | shadcn/Tailwind templates ship `dark:` classes; site flips at night | Hard rule in README; checklist item; `color-scheme: light` |
| Favicon is the full lockup | An unreadable smear at 16 px | Symbol-only icon set plus a 16 px proof file |
| Transparent apple-touch-icon | Black square on iOS home screen | Opaque 180 px file, stated in the table |
| Maskable icon cropped | Symbol clipped by Android's circle mask | Separate maskable file with the 80% safe zone |
| Favicon invisible on dark browser chrome | Ink symbol on a dark tab bar | Filled tile in `icon.svg` |
| Relative OG image URL | Blank social cards | `metadataBase`; checklist view-source step |
| OG text too small or cut off | Unreadable on mobile feeds | Template with safe area and min sizes |
| Mascot drifts into the identity | Crew in the hero, on the favicon, as the logo | Separate `crew/` folder; rules with surfaces listed; do/don't sheet |
| Mascot redrawn or re-posed | Off-model characters | Only shipped SVG poses; "never redraw" rule |
| Stock or AI photography | Handshakes, hard hats, generated sites | Approved folder only; placeholders clearly marked |
| Invented proof | Fake logos, "500+ companies", testimonials | `approved-copy.md` plus "no invented claims" rule |
| Fonts loaded wrong | Flash of fallback, missing weights, licence missing | `next/font` snippet, listed weights, `OFL.txt` |
| Name inconsistency | "KLARABLE", "Klarable field", "KlarableField" | `glossary.md` and name rule in `logo.md` |
| Stale package | Agent builds from R8 files after R9 changes | Versioned folder, `CHANGELOG.md`, the agent cites the version in its PR |
| Missing value, agent guesses | Invented radius, shadow, icon set | README's first line: "not in the package, ask"; tokens cover radius, shadow, z-index, breakpoints and icon set |
