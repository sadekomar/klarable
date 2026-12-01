// Klarable fonts for Next.js 16 (app router): stock IBM Plex from Google Fonts via next/font/google.
// Copy to apps/website/src/app/fonts.ts. next/font downloads the files at build time and serves them
// from the site itself (no request to Google from the visitor's browser). Licence: SIL OFL 1.1 (fonts/OFL-IBM-Plex.txt).
import { IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";

// Headlines, UI, body, tables: everything. The brand uses 400/500/600 only.
// Sets --font-sans; tokens.tailwind.css points --font-display at it, so `font-display` is Plex Sans too.
export const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial", "sans-serif"],
});

// Times (17:42), IDs and codes (DSR-2026-1130-B4) only. Never amounts or prose.
export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
});

// A rare pull quote or founder letter only. Never UI. Leave it out of fontVariables if no page uses it.
export const plexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
  preload: false,
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const fontVariables = [plexSans, plexMono, plexSerif].map((f) => f.variable).join(" ");

/* src/app/layout.tsx:

import { fontVariables } from "./fonts";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="bg-ground text-text font-sans antialiased">{children}</body>
    </html>
  );
}

next/font sets --font-sans, --font-mono and --font-serif on <html>. They override the family stacks in
tokens.tailwind.css (unlayered beats Tailwind's theme layer), so font-sans, font-display, font-mono and
font-serif use the self-hosted Plex files. Headlines: className="font-display text-h1" (or <h1> with type.css).
*/
