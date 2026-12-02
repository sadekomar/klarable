// Klarable OG / social card, 1200 x 630. A Next.js 16 metadata file: copy to
// apps/website/src/app/opengraph-image.tsx (and, if you want an X-specific card, re-export it from
// src/app/twitter-image.tsx). Next renders it at build time and writes the og:image tags itself.
// Set `metadataBase: new URL("https://klarable.com")` in the root layout's metadata.
//
// For another route, copy this file into that route's folder and change only `line`.
// Rules: the real wordmark (never typed), white ground (Omar, 2 Dec), one wall with one Sky unit (today), ink text.
// No crew, no photo under text, no customers, numbers, quotes or prices. Words only from
// copy/approved-copy.md: the lines below are the whole list.
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { tokens } from "@/lib/brand/tokens";

/** Every line an OG card may carry (copy/approved-copy.md). Add a line only after Omar approves it there. */
export const OG_LINES = {
  descriptor: "Operations software for construction, contracting and trading companies.",
  builtOneDay: "Built one day at a time.",
  beforeAnyoneAsks: "Before anyone asks.",
  meetTheCrew: "Meet the crew.",
} as const;

const line: keyof typeof OG_LINES = "descriptor";

export const alt = `Klarable. ${OG_LINES.descriptor}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  // process.cwd() is apps/website during `next build`. Literal paths keep the build's file tracing narrow.
  const [semibold, regular, wordmarkSvg, wallSvg] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/IBMPlexSans-SemiBold.ttf")),
    readFile(join(process.cwd(), "assets/fonts/IBMPlexSans-Regular.ttf")),
    readFile(join(process.cwd(), "public/brand/logo/klarable-wordmark.svg")),
    readFile(join(process.cwd(), "public/brand/social/og-wall.svg")),
  ]);
  // The wordmark file is currentColor with an ink default; bake the ink in for the renderer.
  const wordmark = `data:image/svg+xml;base64,${Buffer.from(wordmarkSvg.toString().replaceAll("currentColor", tokens.color.text)).toString("base64")}`;
  // White, no cream (Omar, 2 Dec): neutral concrete greys for the wall.
  const neutral: Record<string, string> = { "#E4DACB": "#E7E7E4", "#CDC2B3": "#D1D1CD", "#AEA394": "#B3B3AE", "#8E8478": "#8C8C87" };
  const wallNeutral = Object.entries(neutral).reduce((svg, [a, b]) => svg.replaceAll(a, b), wallSvg.toString());
  const wall = `data:image/svg+xml;base64,${Buffer.from(wallNeutral).toString("base64")}`;
  const isDescriptor = line === "descriptor";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#FFFFFF", fontFamily: "IBM Plex Sans" }}>
        <div style={{ display: "flex", flexDirection: "column", padding: "76px 88px 0", flexGrow: 1 }}>
          {/* Wordmark: ascender 56 px. viewBox 3766.8 x 740, the ascender is 730 units. */}
          <img src={wordmark} width={289} height={57} alt="" />
          <div
            style={{
              marginTop: isDescriptor ? 64 : 56,
              maxWidth: isDescriptor ? 900 : 980,
              color: tokens.color.text,
              fontSize: isDescriptor ? 52 : 76,
              fontWeight: 600,
              lineHeight: isDescriptor ? 1.12 : 1.04,
              letterSpacing: isDescriptor ? "-0.015em" : "-0.025em",
            }}
          >
            {OG_LINES[line]}
          </div>
          {!isDescriptor && (
            <div style={{ marginTop: 20, maxWidth: 860, color: tokens.color.text2, fontSize: 28, fontWeight: 400, lineHeight: 1.35 }}>
              {OG_LINES.descriptor}
            </div>
          )}
        </div>
        {/* The wall: two courses and today's partial course, the last unit laid in Sky. From device/wall.js. */}
        <img src={wall} width={1200} height={145} alt="" style={{ display: "flex" }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "IBM Plex Sans", data: semibold, weight: 600, style: "normal" },
        { name: "IBM Plex Sans", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
