// All words on the site live here, so Omar can review them in one file.
// APPROVED = verbatim from brand/handoff/copy/approved-copy.md. Everything marked COPY: draft is the
// website agent's wording and is listed in the PR for Omar.

// APPROVED
export const DESCRIPTOR = "Operations software for construction, contracting and trading companies.";
export const MARKET_LINE = "Egypt first, then the Gulf.";
export const BUILT_ONE_DAY = "Built one day at a time.";
export const BEFORE_ANYONE_ASKS = "Before anyone asks.";

// Not approved yet: the hero headline stays a marked placeholder until Omar picks one.
// Set this to the chosen line and the placeholder disappears.
export const HERO_HEADLINE: string | null = null;

// COPY: draft (approved-copy.md suggests these as drafts)
export const META_TITLE = "Klarable: operations software for contractors";
export const CTA_LABEL = "Book a demo";

// COPY: draft. Where the CTA goes is open: the domain (klarable.com or clarable.com) isn't settled.
export const CTA_HREF = "mailto:hello@klarable.com?subject=Klarable%20Field%20demo";

export const NAV = [
  { label: "Klarable Field", href: "/#field" }, // product name: approved
  { label: "For owners", href: "/#owners" }, // COPY: draft
  { label: "How it works", href: "/#how" }, // COPY: draft
] as const;

// COPY: draft
export const HERO = {
  secondary: "See Klarable Field",
};

// COPY: draft
export const RECORD = {
  body: "Every working day, the site engineer sends one report: who was on site, what got done, the photos, and what is holding things up. Each day is laid on the one before, so the record of the job builds itself.",
  points: [
    { title: "One report a day", text: "The same report from every site, at the same time, every working day." },
    { title: "Kept for the whole job", text: "Day 1 and day 214 sit in the same place, with their photos." },
    { title: "Plain to read", text: "Short, in plain words, readable on a phone in the car." },
  ],
};

// COPY: draft
export const OWNERS = {
  lead: "By the time you think to call the site, the report is already on your phone. Every site, every working day, in one place.",
  points: [
    { title: "You know who has reported", text: "Sent, due or resting: each site's status for today, at a glance." },
    { title: "Each country keeps its week", text: "Egypt works Saturday to Thursday, Riyadh Sunday to Thursday, Dubai Monday to Friday. Rest days show as rest." },
    { title: "Nothing to chase", text: "The report comes to you. No calls, no voice notes, no screenshots in a group chat." },
  ],
};

// COPY: draft
export const FIELD = {
  lead: "The daily site report, done on the phone the site engineer already carries.",
  features: [
    { icon: "offline", title: "Works without signal", text: "Fill it in on the slab or in the basement. It sends when the phone is back online." },
    { icon: "photo", title: "Photos with time and place", text: "Every photo keeps when and where it was taken." },
    { icon: "crew", title: "Manpower and materials", text: "Who was on site, by trade, and what was delivered." },
    { icon: "issue", title: "Delays and issues", text: "What stopped work, written down the day it happened." },
    { icon: "send", title: "Sent before they leave", text: "One tap, and the owner and the office have it." },
    { icon: "daily-report", title: "The same report every day", text: "Every site, the same order, so you read it in a minute." },
  ],
} as const;

// COPY: draft
export const HOW = {
  heading: "Three steps, every working day.",
  steps: [
    { title: "On site", text: "The site engineer fills in the day on their phone: people, works done, deliveries, photos and delays." },
    { title: "Sent", text: "Before they leave site, they send it. Klarable files it under the site and the day." },
    { title: "Read", text: "You and the office read it the same evening, on any phone or computer." },
  ],
};

// COPY: draft
export const CLOSING = {
  heading: "See a working day on Klarable Field.",
  body: "We'll walk you through a real daily report and set up your first site with you.",
};
