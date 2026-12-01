# Type: IBM Plex Sans

**IBM Plex Sans** for everything: headlines, UI, body, tables. **IBM Plex Mono** for times and IDs.
(IBM Plex Serif stays for a rare pull quote.) All stock, unmodified, SIL Open Font License 1.1,
loaded from Google Fonts by `next/font/google`.

Plex is engineered and plain, close to the trade's drawings and forms, and reads well at 13 px in
tables. The wordmark is drawn artwork, not a font, so the type doesn't need to echo it.

## Files

| File | What |
| --- | --- |
| `fonts.ts` | Next.js 16 `next/font/google` setup: `plexSans` (`--font-sans`), `plexMono` (`--font-mono`), `plexSerif` (`--font-serif`), `fontVariables`. **The website uses only this** |
| `type.css` | Optional element defaults (h1-h4, lead, body, ui, caption, label, KPI, time) on the token variables |
| `fonts.css` | The same fonts as plain `@font-face`, for pages without Next.js (guidelines, reference pages, emails) |
| `fonts/ibm-plex-sans-var-latin.woff2` | Plex Sans, variable, Latin (Google Fonts file). Used by `fonts.css` only |
| `fonts/ibm-plex-mono-{400,500}.woff2`, `fonts/ibm-plex-serif-{400,400-italic,500}.woff2` | Plex Mono and Serif, unmodified. Used by `fonts.css` only |
| `fonts/OFL-IBM-Plex.txt` | The licence |

Static TTFs for the OG card and design tools are in `../social/fonts/` (`next/og` can't read woff2).

## Setup in the website

1. Copy `fonts.ts` to `apps/website/src/app/fonts.ts`. No font files to copy: `next/font/google`
   downloads them at build time and serves them from the site (no request to Google from visitors).
2. In `src/app/layout.tsx`: `<html lang="en" className={fontVariables}>` (snippet in `fonts.ts`).
3. `globals.css`: `@import "tailwindcss";` then `@import "./brand/tokens.tailwind.css";`, then
   optionally `type.css`.
4. Headlines: `font-display text-h1` (or `<h1>` with `type.css`). `font-display` is the same
   family as `font-sans` (the token points `--font-display` at `--font-sans`); it marks headings
   so the scale and weight are applied together. Body and UI: `font-sans`, the default.
   Times and IDs: `font-mono`.

## Rules

- **One sans: IBM Plex Sans.** No second sans, no Inter, no system stack on purpose.
- **Weights: 400 body, 500 UI, 600 headings.** No 700 (`font-bold` does not compile). The
  wordmark stays the heaviest thing on the page.
- **Figures:** lining everywhere. Tabular in tables, KPI rows and anything that updates
  (`tabular-nums`, `type.css` sets it on `html`); proportional in headlines and running text.
  Right-align numeric columns.
- **Mono** only for times (17:42) and IDs (DSR-2026-1130-B4). Never amounts, never prose.
- **Serif** only for a pull quote or a founder letter. Never UI, buttons, tables or navigation.
- No italics in UI. Sentence case; uppercase only in the 11 px `label` style.
- `text-wrap: balance` on headings, `pretty` on paragraphs. Body measure ≤ 66 characters, lead ≤ 40.
- **The logo is never set in a font.** Not in Plex, not in anything: use the logo files and
  `Logo.tsx`. Product names next to the wordmark come only as the pre-made lockups.
- English only.

## Scale

Fluid between 360 and 1440 px viewport. Tailwind utilities `text-display` … `text-label` set size,
line height, tracking and weight; add `font-display` for display, h1, h2 and h3.

| Token | Size (360 → 1440) | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `display` | 44 → 88 px | 1.02 | −0.025em | 600 | Hero headline, one per page |
| `h1` | 36 → 56 | 1.06 | −0.02em | 600 | Page title |
| `h2` | 28 → 40 | 1.10 | −0.015em | 600 | Section headline |
| `h3` | 22 → 28 | 1.20 | −0.01em | 600 | Sub-section |
| `h4` | 18 → 20 | 1.30 | −0.005em | 600 | Card title |
| `lead` | 18 → 21 | 1.50 | 0 | 400 | Intro paragraph (in `text-2`) |
| `body` | 16 → 17 | 1.55 | 0 | 400 | Running text |
| `ui-lg` | 15 | 1.33 | 0 | 500 | Buttons, nav, inputs |
| `ui` | 14 | 1.43 | 0 | 400 | Small UI text |
| `ui-sm` | 13 | 1.385 | +0.005em | 400 | Tables (floor for data) |
| `caption` | 12 | 1.333 | +0.01em | 400 | Captions, table headers |
| `label` | 11 | 1.45 | +0.07em | 600 | UPPERCASE overlines only |

Values live in `../tokens/tokens.json` (`type.*`). Klarable Sans, the custom cut tried in
v1.0, is retired (`../CHANGELOG.md`, v1.1); its files stay in `concepts/R13-type` only.
