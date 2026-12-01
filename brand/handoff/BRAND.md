# Klarable brand: start here

**If it's not in this package, ask; don't invent.**

Version **1.1, 1 Dec 2026**. Cite it in your PR. What changed: `CHANGELOG.md`. Where every file
goes: `manifest.json`. One-page picture: `guidelines.png` (or open `guidelines.html` from this folder).

Klarable sells operations software to construction, contracting and trading companies, Egypt
first, then the Gulf. First product: **Klarable Field** (daily site reports). The website's reader
is a 55-year-old contractor-owner. **Professional first, playful second.** The idea: every working
day is a block laid on yesterday's, and today is the one Sky block.

You are building `apps/website` in the klarable monorepo: **Next.js 16.4 (app router, `src/`
layout, `@/*` → `src/*`), React 19, Tailwind 4**, port 3000. Follow the monorepo's `CLAUDE.md`
for branches, checks and PRs.

## Reading order

1. This file, all of it.
2. `tokens/colour.md`: the colour rules (the single source).
3. `logo/README.md`, then look at `logo/do-dont.png` and `logo/clear-space.png`.
4. `type/README.md`.
5. `copy/approved-copy.md`, `copy/voice.md`, `copy/glossary.md`, `copy/data-rules.md`.
6. `device/README.md` (open `device/reference.html` in a browser).
7. `crew/README.md` and `brand/system/mascot-role.md` (outside this folder).
8. `photography/README.md` and `photography/CREDITS.md`.
9. `icons/README.md`, `motion/README.md`, `app-icons/README.md`, `social/README.md`.

## Hard rules

1. **Light only.** No dark mode, no `dark:` classes, no `prefers-color-scheme` styles, no theme
   toggle. `color-scheme: light`. Pages sit on the cream `ground` (#F8F2E8), never white.
2. **No black.** Ink (#1D2B45) is the darkest colour, for all words and numbers.
3. **Sky (#7AB3E0) is never a text colour**, never a status, never under white text. Ink text on
   Sky is fine. One Sky field per view; on a wall, only today's unit is Sky.
4. **Buttons are ink with cream labels** (`bg-action text-on-action`). **Deep blue (#2D6AA3) is
   for links (underlined) and the focus ring only**: never a button, fill, icon or logo colour.
5. Sun (#F3B23E) once per view, as one small object. Never text, never a status. No green brand
   colour, no pink, no lavender, no 3D, no heavy shadows.
6. **The wordmark alone is the default logo** (`Wordmark` from `Logo.tsx`) in the header,
   footer and OG card. The Coursed K symbol appears alone, only on the app icon, favicon, avatar
   and signage. **Never side by side.** The logo is artwork: never typed in a font. Product names
   only as the pre-made lockups; on the site, only "Klarable Field".
7. **Type is stock IBM Plex Sans** (headlines 600, UI 500, body 400) and **Plex Mono for times
   and IDs only**, through `next/font/google`. No other fonts, no 700.
8. **The crew only in moments** allowed by `brand/system/mascot-role.md` and `crew/README.md`:
   at most one small, silent block per page. Never in the logo, header, favicon, app icon,
   avatar, OG card, pricing, above the fold on home, or on the **owner's dashboard** (no faces on
   KPIs, money, tables or charts, or anything an owner forwards to a client).
9. **Copy only from `copy/approved-copy.md`**, verbatim. Anything else is a draft, marked
   `{/* COPY: draft */}` and listed in the PR. "Close the day" is banned. The hero headline is
   not chosen yet: leave a marked placeholder; the factual descriptor is the sub-line.
10. **No invented proof:** no customer names or logos, "trusted by" rows, numbers, ratings,
    testimonials, quotes, badges or prices. If a layout needs one, leave a labelled empty
    placeholder for Omar.
11. **Photos:** only the licensed set in `photography/interim/`, each with alt text and its
    credit line from `photography/CREDITS.md`. CC BY and BY-SA photos need the credit where the
    photo appears (a caption or a credits line on the page); BY-SA photos never in ads. No stock,
    no AI images, no text straight on a photo.
12. **Sample data follows each site's country work week** (`copy/data-rules.md`): Egypt Sat-Thu
    (Fri off), KSA Sun-Thu (Fri-Sat off), UAE Mon-Fri (Sat-Sun off); rest days shown as rest,
    never "missed". Only invented private sites; no state, army or military projects.
13. English only.

## Set up apps/website

1. Copy every file with a `destination` in `manifest.json` to that path (files with
   `destination: null` are reference only). Don't redraw, re-export, recolour or optimise brand files.
2. `src/app/globals.css`:

   ```css
   @import "tailwindcss";
   @import "./brand/tokens.tailwind.css";
   @import "./brand/type.css";    /* optional element defaults */
   @import "./brand/motion.css";  /* optional ready-made motion classes */
   ```

3. `src/app/layout.tsx`:

   ```tsx
   import type { Metadata, Viewport } from "next";
   import { fontVariables } from "./fonts";
   import { tokens } from "@/lib/brand/tokens";
   import "./globals.css";

   export const viewport: Viewport = { themeColor: tokens.color.ground, colorScheme: "light" };
   export const metadata: Metadata = {
     metadataBase: new URL("https://klarable.com"),
     title: "Klarable", // meta title is a draft: copy/approved-copy.md
     description: "Operations software for construction, contracting and trading companies.",
   };

   export default function RootLayout({ children }: { children: React.ReactNode }) {
     return (
       <html lang="en" className={fontVariables}>
         <body className="bg-ground text-text font-sans antialiased">{children}</body>
       </html>
     );
   }
   ```

4. Header: `<a href="/" aria-label="Klarable home" className="text-text"><Wordmark ascender={28} /></a>`.

`build/next-check.mjs` does exactly this in a throwaway Next 16.4.6 app and passes: `tsc`,
`next build`, Plex loading through `next/font/google`, the wordmark in the header, the OG card.
`build/next-check.png` is that page.

Utilities: `bg-ground`, `bg-surface`, `text-text`, `text-text-2`, `bg-action text-on-action`,
`hover:bg-action-hover`, `text-link`, `outline-focus-ring`, `border-line`, `bg-brand` (a Sky
field), `bg-accent` (the one sun object), `font-display text-h1`, `text-body`, `font-mono`,
`rounded-lg`, `shadow-md`, `ease-set`, `animate-enter`. Default Tailwind colours, `font-bold`,
`rounded-3xl`, `shadow-2xl` and `animate-bounce` do not compile. To change a value: edit
`tokens/tokens.json`, run `python3 tokens/build.py` (fails on a broken brand rule), copy the
generated files again.

## What to build first

1. **The shell:** layout, fonts, tokens, header (wordmark, nav, one ink CTA with a draft label),
   footer (wordmark, "Built one day at a time.", the legal line as a placeholder: it needs the
   registered company name). Metadata files: favicon, apple icon, manifest, OG card.
2. **Home:** hero (headline placeholder, descriptor as the sub-line, a real photo on its own panel
   or a wall from `Wall.tsx`; no crew above the fold), an owner section headed "Before anyone
   asks.", a Klarable Field section (`ProductLockup product="field"` or the name in text, with
   icons from `Icon.tsx`), and a closing CTA band.
3. Then, only if Omar asks: a "Meet the crew." page (the one place the full crew may lead on the site).

## What's in the package

| Folder | What | Read |
| --- | --- | --- |
| `logo/` | Wordmark (master, small cut), product lockups, Coursed K symbol cuts; ink and cream SVGs; PNGs; `Logo.tsx` (`Wordmark`, `ProductLockup`, `LogoSymbol`); `clear-space.png`, `do-dont.png` | `logo/README.md` |
| `social/` | OG card template `opengraph-image.tsx` (+ `og-default.png`, `og-wall.svg`, Plex TTFs), LinkedIn/X avatar | `social/README.md` |
| `app-icons/` | Next.js file set: `favicon.ico` (ICO only), `apple-icon.png`, `manifest.ts`, `icon-192/512.png` | `app-icons/README.md` |
| `tokens/` | `tokens.json` (the only hand-edited values) → `tokens.tailwind.css`, `tokens.css`, `tokens.ts`, `colour.md`, `contrast.json` | `tokens/colour.md` |
| `type/` | `fonts.ts` (`next/font/google`: Plex Sans, Mono, Serif), `type.css`, `fonts.css` + stock files for static pages | `type/README.md` |
| `device/` | The wall: spec, `wall.js` engine, `Wall.tsx`, React-free `reference.html`, static SVGs | `device/README.md` |
| `icons/` | 16 UI icons × 16/20/24 px, `Icon.tsx` | `icons/README.md` |
| `motion/` | Principles, `motion.css`, `motion-tokens.json`, reference clips | `motion/README.md` |
| `crew/` | The crew: poses, members, stickers, motion, sheet | `crew/README.md` |
| `photography/` | 28 graded interim photos (4 crops each), credits, licence rules | `photography/README.md` |
| `copy/` | `approved-copy.md`, `voice.md`, `glossary.md`, `data-rules.md` | all four |
| `build/` | Scripts that made and check this package; `validate.sh` runs every check | only to rebuild |

## Checklist for the website agent

Before building:

- [ ] Read the files in the reading order above.
- [ ] Copy files to the paths in `manifest.json`; nothing renamed or re-exported.
- [ ] `globals.css` imports `tokens.tailwind.css`. No raw hex in components
      (`grep -rE '#[0-9a-fA-F]{6}' src` finds only the brand token files).
- [ ] Fonts only via `src/app/fonts.ts` (`next/font/google`); weights 400/500/600.

While building:

- [ ] Header and footer: `Wordmark` inside a link to `/` with `aria-label="Klarable home"`.
      Never the symbol beside it or in its place; never "Klarable" typed as a logo.
- [ ] Clear space around the wordmark ≥ its x-height (0.7 × ascender); header ascender 24-32 px.
- [ ] Product names exactly as in `copy/glossary.md`; only Klarable Field is named.
- [ ] Light only: no `dark:`, no `prefers-color-scheme`, no theme toggle.
- [ ] Cream `ground` behind every page; `surface` for cards. No white, no black.
- [ ] Sky, sun and coral never as text colours; text on Sky is ink.
- [ ] Buttons `bg-action text-on-action`; deep blue only for underlined links and the focus ring.
- [ ] One Sky field and one sun object per view. Every wall from `Wall.tsx`, with one Sky unit (today) at most.
- [ ] Icons only from `Icon.tsx`, at 16/20/24 px.
- [ ] Crew only where `crew/README.md` and `brand/system/mascot-role.md` allow; never above the
      fold on home, on pricing or on any owner-dashboard view.
- [ ] Photos only from `photography/interim/`, with alt text and the credit line.
- [ ] Copy verbatim from `copy/approved-copy.md`; drafts marked and listed. No invented customers,
      logos, numbers, quotes or prices.
- [ ] Sample data uses each site's country work week (`copy/data-rules.md`).
- [ ] Motion from the tokens; reduced motion shows the end state at once; the logo, prices and data never move.
- [ ] Lighthouse accessibility ≥ 95; every text pair passes WCAG AA (`tokens/colour.md`).

Before the PR:

- [ ] `src/app/favicon.ico`, `src/app/apple-icon.png`, `src/app/manifest.ts`,
      `public/icon-192.png`, `public/icon-512.png` in place, and no `icon.svg`/`icon.png` in `app/`.
- [ ] `src/app/opengraph-image.tsx` renders (`/opengraph-image` returns a PNG); `metadataBase` set.
- [ ] `pnpm lint && pnpm check-types && pnpm build` pass.
- [ ] Before/after screenshots in the PR, citing brand package v1.1; drafts listed for Omar.

## Where each rule lives

| Rule | Source |
| --- | --- |
| Colour roles, Sky (one unit = today), proportions, coral, contrast | `tokens/colour.md` (generated from `tokens.json`) |
| Logo use, colourways, clear space, minimum sizes | `logo/README.md` |
| OG card and avatar | `social/README.md` |
| Favicon and app icons | `app-icons/README.md` |
| Type families, weights, scale | `type/README.md` (values in `tokens.json`) |
| The wall's geometry | `device/README.md` (enforced in `device/wall.js`) |
| Motion | `motion/README.md` |
| Icons | `icons/README.md` |
| Crew: where it may appear | `crew/README.md`, from `brand/system/mascot-role.md` |
| Photos, licences, credits | `photography/README.md`, `photography/CREDITS.md` |
| Words, names, sample data, work weeks | `copy/` |

## Known gaps

- **Hero headline, CTA label, meta title, footer legal line:** not approved (`copy/approved-copy.md`).
- **Photography** is an interim licensed set; Klarable's own shoot replaces it. Print sizes need originals.
- **Print minimums** for the logo are not set: ask.
- `crew/sheet.png`, `crew/grounds-test.png` and `crew/examples/` are reference images whose
  labels were set in the retired Klarable Sans (v1.0); the stickers themselves are now in Plex Sans.
- `crew/examples/07-owner-dashboard-all-in.png` breaks the owner-dashboard rule and is left out of `manifest.json`.

## Who to ask

Omar Sadek (product and engineering) owns the brand. Anything not covered here, or a rule that
blocks a layout: ask him, with a mockup, before building.
