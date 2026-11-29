import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Klarable",
  description:
    "Operations software for construction, contracting and trading companies.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
