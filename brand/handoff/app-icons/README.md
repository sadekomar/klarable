# App icons and favicon

The Coursed K alone, on a tile. Never the wordmark, never the crew. Copy `next/` into the app as is:

| File | Goes to | What |
| --- | --- | --- |
| `next/app/favicon.ico` | `apps/website/src/app/favicon.ico` | 16/32/48 px, each frame its own pixel cut. Cream K on an ink tile: 14 : 1 on light tabs; on dark tabs the tile melts away and a cream K is left |
| `next/app/apple-icon.png` | `apps/website/src/app/apple-icon.png` | 180 px, opaque cream tile, ink K at cap 0.62. iOS rounds the corners |
| `next/app/manifest.ts` | `apps/website/src/app/manifest.ts` | Web app manifest: name, colours, the two icons ("any" and "maskable") |
| `next/public/icon-192.png` | `apps/website/public/icon-192.png` | Manifest icon |
| `next/public/icon-512.png` | `apps/website/public/icon-512.png` | Manifest icon; also the maskable one (ink stays inside the 0.80 safe circle) |
| `source/app-icon.svg`, `source/app-icon-1024.png` | not deployed | App-store master (cream tile, ink K, cap 0.62) |
| `source/favicon-{16,32,48}.png` | not deployed | The ICO frames, for checking |

**ICO only. Do not add `app/icon.svg` or `app/icon.png`.** Tested in real Chrome tabs (R14):
Chrome never draws an SVG favicon crisply at 16 px, and it prefers any SVG or PNG icon over the
ICO, so adding one makes the tab blurry. The ICO is drawn frame for frame and stays sharp at 1x and 2x.

Next.js writes exactly these tags from the files (verified against next@16.4.6):

```html
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="16x16">
<link rel="apple-touch-icon" href="/apple-icon.png?<hash>" type="image/png" sizes="180x180">
```

Don't write them by hand in a Next app. On a page without Next, use the same three tags without
the hash. Theme colour: `export const viewport = { themeColor: tokens.color.ground }` in the root layout
(`tokens.ts`; Next 16 takes it from `viewport`, not `metadata`). Set `metadataBase` too once OG images land.
