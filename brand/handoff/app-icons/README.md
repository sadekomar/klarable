# App icons and favicon

The Coursed K alone, on a tile. Never the wordmark, never the crew. v1.3: white replaces cream (the
R13 tiles recoloured pixel for pixel by `build/logo.py`; geometry and hinting unchanged).

| File | What |
| --- | --- |
| `next/app/favicon.ico` | 16/32/48 px, each frame its own pixel cut. White K on an ink tile: 14 : 1 on light tabs; on dark tabs the tile melts away and a white K is left |
| `next/app/apple-icon.png` | 180 px, opaque white tile, ink K at cap 0.62. iOS rounds the corners |
| `next/app/manifest.ts` | Web app manifest (name, white background and theme colour, the two icons "any" and "maskable"), in Next.js's file form |
| `next/public/icon-192.png`, `icon-512.png` | Manifest icons; the 512 is also the maskable one (ink stays inside the 0.80 safe circle) |
| `source/app-icon.svg`, `source/app-icon-1024.png` | App-store master (white tile, ink K, cap 0.62) |
| `source/favicon-{16,32,48}.png` | The ICO frames, for checking |

The `next/` folder keeps the file names Next.js reads (`app/favicon.ico`, `app/apple-icon.png`,
`app/manifest.ts`, `public/icon-*.png`), so a Next app can take the set as it is.

**ICO only. No SVG or PNG favicon beside it.** Tested in real Chrome tabs (R14): Chrome never draws
an SVG favicon crisply at 16 px, and it prefers any SVG or PNG icon over the ICO, so adding one
makes the tab blurry. The ICO is drawn frame for frame and stays sharp at 1x and 2x.

Without Next.js, the same three tags:

```html
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="16x16">
<link rel="apple-touch-icon" href="/apple-icon.png" type="image/png" sizes="180x180">
```

Theme colour: white, `tokens.color.ground` in `../tokens/tokens.ts`.
