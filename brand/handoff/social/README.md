# Social: OG card and avatar

## OG card (1200 × 630)

`opengraph-image.tsx` is a Next.js 16 metadata file. Next renders it to PNG at build time and
writes the `og:image` tags. `og-default.png` is what it renders (from `build/next-check.mjs`).

| File | Goes to |
| --- | --- |
| `opengraph-image.tsx` | `apps/website/src/app/opengraph-image.tsx` (site default) |
| `og-wall.svg` | `apps/website/public/brand/social/og-wall.svg` |
| `fonts/IBMPlexSans-{Regular,SemiBold}.ttf`, `fonts/OFL-IBM-Plex.txt` | `apps/website/assets/fonts/` (`next/og` reads TTF, not woff2) |
| `fonts/IBMPlexSans-Medium.ttf` | same; also outlines the product-lockup descriptors (`build/logo.py`) |

It also reads `public/brand/logo/klarable-wordmark.svg`, which is copied with the logo files.
Set `metadataBase: new URL("https://klarable.com")` in the root layout's `metadata`.

The card: the real wordmark (ascender 56 px), one line in Plex Sans 600, the wall along the foot
with today's unit in Sky. The default line is the factual descriptor. For a page with its own
card, copy the file into that route's folder and set `line` to another key of `OG_LINES`. The
lines are only the approved ones (`../copy/approved-copy.md`); add one there first, with Omar.
No crew, no photo, no customers, numbers, quotes or prices.

## Avatar (LinkedIn, X)

`avatar-400.png` (upload this) and `avatar-800.png`: the Coursed K alone, ink on the cream tile
(the app-icon master, cap 0.62). The furthest ink is 0.39 of the side from the centre, so the K
stays whole when LinkedIn or X crops it to a circle. Not deployed; never the wordmark or the crew
as the avatar.

Rebuild: `python3 build/logo.py` (avatars), `node build/device.mjs` (`og-wall.svg`),
`node build/next-check.mjs` (`og-default.png`), `python3 build/type.py` (fonts).
