import type { Metadata, Viewport } from "next";
import { fontVariables } from "./fonts";
import { tokens } from "@/lib/brand/tokens";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { RevealObserver } from "@/components/site/reveal";
import { DESCRIPTOR, META_TITLE } from "@/lib/copy";
import "./globals.css";

export const viewport: Viewport = { themeColor: tokens.color.ground, colorScheme: "light" };

export const metadata: Metadata = {
  metadataBase: new URL("https://klarable.com"),
  title: { default: META_TITLE, template: "%s · Klarable" },
  description: DESCRIPTOR,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="bg-ground text-text font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-(--z-header) focus:rounded-md focus:bg-surface focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
