// Header and footer words, from COPY.md 3 and 14.1. Only lines that are true today ship: Pricing waits for a
// number (B3), the sample page, the template, WhatsApp (B4), the phone number, the legal plate and the privacy and
// terms pages wait until they exist. Add each line back here when it becomes true.

export const HOME = "/v4"; // becomes "/" when v4 ships at the root

/** Pricing ships only with a number (COPY.md 9, B3). */
export const PRICING_SHIPS = false;

export const NAV = [
  {
    label: "How it works",
    href: "#how-it-works",
    answer: "Your site engineer fills in the daily report. You get one PDF per site by evening.",
  },
  ...(PRICING_SHIPS ? [{ label: "Pricing", href: "#pricing", answer: "" }] : []),
  { label: "Questions", href: "#questions", answer: "Checking reports, Arabic, signal, and where your data is kept." },
  { label: "About", href: "/about", answer: "Omar Sadek and Mohammed Shoukry, in Cairo." },
] as const;

export const EMAIL = "contact@klarable.com";

export const FOOTER = {
  company:
    "Klarable makes operations software for construction, contracting and trading companies. Klarable Field, for daily site reports, is the first.",
  line: "Built one day at a time.", // Approved
  columns: [
    {
      title: "Klarable Field",
      links: [
        { label: "How it works", href: "#how-it-works" },
        ...(PRICING_SHIPS ? [{ label: "Pricing", href: "#pricing" }] : []),
        { label: "Questions", href: "#questions" },
      ],
    },
    { title: "Company", links: [{ label: "About", href: "/about" }] },
    { title: "Talk to us", links: [{ label: EMAIL, href: `mailto:${EMAIL}` }] },
  ],
  sampleNote: "Mock-ups on this page use a sample company and invented data.",
  credits: { label: "Credits", href: "/v4/credits" },
} as const;
