// The closing sections' words (COPY.md 9 to 12), and which of them ship. Pure data, no React.
//
// COPY.md marks a product or founder fact with a code (T1, B4, O9...). A line that rests on a fact ships only when
// that fact is true end to end; a line with a value still to fill in (the price, a provider, a period) ships only
// when the value is set here. Nothing in this file is shown unless `ships()` says so, so flipping a fact below is
// the whole change when a founder confirms one. No placeholder text lives here: a missing value is `null`.

/** The facts COPY.md gates lines on. true: a founder confirmed it, or Omar already reviewed the line on lab A and
 *  it stays for the v4 review (T1, T3, T5, T6, O6, notAFit; listed in the closing package's summary for confirmation). */
export const FACTS = {
  /** Every report is saved to the company's account (ledger 1). */
  T1: true,
  /** Each company's reports are kept apart; only people you add can open them (ledger 2, lead). */
  T3: true,
  /** We never sell them (ledger 2). */
  T5: true,
  /** Download every report as a PDF, no fee, no request (ledger 4, lead). */
  T6: true,
  /** No location tracking (FAQ 6). */
  O6: true,
  /** Spreadsheet export for any dates and sites. */
  spreadsheet: false,
  /** Staffed WhatsApp or a founder's phone. */
  B4: false,
  /** A founder replies the same working day. */
  B8: false,
  /** Both founders will say "not a fit" on a call (the close's last clause; on lab A). */
  notAFit: true,
  /** "Send us one old report": we send it back in Klarable Field's format. */
  O23: false,
  /** Pricing facts: what a site is, billing months, people, tax, term, paying, price hold. */
  P1: false,
  billedMonths: false,
  freeSharers: false,
  vatInvoice: false,
  monthlyTerm: false,
  payMethods: false,
  priceHold: false,
} as const;

export type Fact = keyof typeof FACTS;

/** Values COPY.md leaves for a founder to fill in. null: not set, so every line that needs it waits. */
export const VALUES = {
  /** EGP per site per month (B3). */
  pricePerSite: null as number | null,
  /** Where reports are kept (B2): provider and region, in the lawyer's words. */
  storage: null as string | null,
  /** How long a leaving company can still read and download (T7). */
  readAfterLeaving: null as string | null,
  /** The founders' photos and scanned signatures, under public/v4/closing/ (never a drawing). */
  founderPhotos: { omar: null as string | null, mohammed: null as string | null },
  signatures: { omar: null as string | null, mohammed: null as string | null },
};

export const ships = (needs: readonly Fact[] = []) => needs.every((k) => FACTS[k]);

/** Development only: `V4_PREVIEW=closing` shows every gated block (pricing included) so the layout can be judged.
 *  A missing value is drawn as an empty slot, never as words. Never on in a production build. */
export const PREVIEW =
  process.env.NODE_ENV !== "production" &&
  // A local review switch, never set in CI or a deploy, so it stays out of turbo.json's cache key.
  // eslint-disable-next-line turbo/no-undeclared-env-vars
  process.env.V4_PREVIEW === "closing";

type Gated = { text: string; needs?: readonly Fact[] };

// ---------------------------------------------------------------------------------------------------------------
// 9. Pricing (ships only with a number, B3)

export const PRICING = {
  h2: "What it costs, and how it starts.",
  lead: { before: "Klarable Field costs EGP", after: "per site per month. Everyone on that site is included." },
  under: "per site, per month",
  example: { before: "For 5 sites: EGP", after: "a month, before VAT." },
  founders: "We price by site, the way contractors run their work. Bring the whole site team.",
  /** Two sample sites' months. Early in a month (under 10 working days so far) the walls show last month, whole,
   *  so the billed wall reads as a month of reports, not three units; `{month}` is filled in by pricing.tsx. */
  walls: [
    { site: "Tower B, a sample site", line: "Reports sent this month. Billed.", lastMonth: "Reports sent in {month}. Billed.", laid: true },
    { site: "Villa 4, a sample site, paused", line: "No reports this month. Free.", lastMonth: "No reports in {month}. Free.", laid: false },
  ],
  facts: [
    {
      term: "What a site is",
      text: "One project location, like one building or one compound. Tell us how you split your work, and we will price it before the demo.",
      needs: ["P1"],
    },
    {
      term: "When a site is billed",
      text: "In any month when at least one report is sent from it. A paused or finished site costs nothing. Days with no report show as “No report sent” on the monthly record.",
      needs: ["billedMonths"],
    },
    {
      term: "People",
      text: "No per-person fees. Engineers, foremen, PMs and owners all use it. Consultants and clients you share reports with never pay.",
      needs: ["freeSharers"],
    },
    { term: "Tax", text: "In Egyptian pounds, before 14% VAT, with an e-invoice.", needs: ["vatInvoice"] },
    { term: "Term", text: "Monthly. No contract, no annual payment, no setup fee.", needs: ["monthlyTerm"] },
    { term: "Paying", text: "Bank transfer or InstaPay.", needs: ["payMethods"] },
    { term: "Price hold", text: "Fixed for 12 months for our first companies.", needs: ["priceHold"] },
  ] as const satisfies readonly (Gated & { term: string })[],
  startsH3: "How it starts.",
  steps: [
    { text: "We talk for 30 minutes, on a call or on WhatsApp. A founder replies the same working day.", needs: ["B4", "B8"] },
    { text: "A founder sets up your first site with your engineers, on their own phones." },
    { text: "You use it for 30 days, then decide." },
  ] as const satisfies readonly Gated[],
  doors: {
    whatsapp: { text: "WhatsApp a founder", needs: ["B4"] },
    oldReport: "Not ready for a call? Send us one old report with names removed.",
    oldReportUnder: { text: "We send it back in Klarable Field's format within 3 working days, so you see your own report in it.", needs: ["O23"] },
  },
} as const;

// ---------------------------------------------------------------------------------------------------------------
// 10. Your reports and the people behind them

export const YOUR_DATA = {
  h2: "Your daily site reports stay with your company.",
  // COPY.md's lead opens "Your reports belong to your company.", which repeats the H2; the page starts from its second sentence.
  lead: { text: "Only your people see them, and you can take them all.", needs: ["T3", "T6"] },
  ledger: [
    {
      term: "Not on anyone’s phone",
      text: "Every report is saved to your company’s account. A lost phone or a new engineer loses nothing.",
      needs: ["T1"],
    },
    {
      term: "Only your people",
      text: "Each company’s reports are kept apart. Only people you add can open them. We never sell them.",
      needs: ["T3", "T5"],
    },
    {
      term: "Take them all, any time",
      // The spreadsheet half waits for the export (COPY.md 10, FAQ 9).
      text: FACTS.spreadsheet
        ? "Download every report as a PDF, and the numbers as a spreadsheet. No fee, no request."
        : "Download every report as a PDF. No fee, no request.",
      needs: ["T6"],
    },
  ] as const satisfies readonly (Gated & { term: string })[],
  /** "Where they are kept": only with the provider and region in the lawyer's words. */
  storageTerm: "Where they are kept",
  /** "If you leave, or we close": only with a period a founder will keep. */
  leaveTerm: "If you leave, or we close",
  founders: {
    h3: "Who makes Klarable.",
    lead: "Klarable is a software company in Cairo, founded by Omar Sadek and Mohammed Shoukry.",
    line: "Klarable is new, so we set up every company ourselves. You will know both of us by name.",
    people: [
      { key: "omar", first: "Omar", last: "Sadek", role: "Builds Klarable Field.", href: "/about#omar-sadek" },
      { key: "mohammed", first: "Mohammed", last: "Shoukry", role: "Sets up your sites with you.", href: "/about#mohammed-shoukry" },
    ],
  },
  art: "Jules-Edmond-Charles Lachaise, Interior Decorator’s Account Book of Hours Spent, 1846. The Met.",
} as const;

// ---------------------------------------------------------------------------------------------------------------
// 11. Questions

export type Question = {
  id: string;
  q: string;
  /** the answer that ships; null while the fact behind it is not confirmed (then nothing ships) */
  a: string | null;
  /** the not-yet line this question becomes when a founder says "not yet" */
  notYet?: string;
  /** "yes": `a` ships as an open answer. "not-yet": `notYet` ships in the block. "open": neither ships yet. */
  status: "yes" | "not-yet" | "open";
};

export const QUESTIONS_COPY = {
  h2: "Questions.",
  lead: "What contractors ask us about daily site reports before a demo, answered plainly.",
  notYetH3: "What Klarable Field does not do yet.",
  /** ships either way (COPY.md 11) */
  notYetAlways: "Connecting to other software: no. Reports download as PDF, and you don’t need anything else.",
  /** The same line as a question, used while it is the only "not yet" line (a one-line list read as a stub). */
  notYetAlone: {
    id: "q-connect",
    q: "Does it connect to other software?",
    a: "No. Klarable Field reports download as PDF, and you don’t need anything else.",
  },
  rather: { before: "Rather write first? Email", after: "." },
};

// In COPY.md's order (how many personas asked). A founder keeps the true version; until then the status is "open".
export const QUESTIONS: Question[] = [
  {
    id: "q-check",
    q: "Can a PM or the technical office check a report before it is shared?",
    a: "Yes. In Klarable Field, a person you choose can check each report before it goes out. The PDF shows who checked it and when, and anyone you share it with can open the engineer’s original.",
    notYet: "Checking a report before it is shared: not yet. Reports go to the people you choose when the engineer sends them.",
    status: "open",
  },
  {
    id: "q-arabic",
    q: "Can my engineers write in Arabic?",
    a: "Yes. Engineers write the Klarable Field report in Arabic, English or both, even in one field. The PDF prints Arabic right to left, next to English quantities.",
    notYet: "Arabic: not yet. Reports are in English today.",
    status: "open",
  },
  {
    id: "q-signal",
    q: "Does it work without signal?",
    a: "Yes. The engineer can fill in the whole Klarable Field report in a basement, plant room or shaft. It is saved on the phone and sends when signal comes back.",
    notYet: "Working without signal: not yet. Sending needs signal today.",
    status: "open",
  },
  {
    id: "q-format",
    q: "Will my engineers still write the consultant’s or main contractor’s report too?",
    a: "No. During setup we put the Klarable Field report in your consultant’s or main contractor’s format, so it is the one daily report the site sends.",
    notYet: "Your consultant’s format: not yet. Reports print in Klarable Field’s format, with your logo and project details.",
    status: "open",
  },
  {
    id: "q-install",
    q: "Do my engineers need to install anything?",
    a: "No. Klarable Field opens from a link on the engineer’s phone, Android or iPhone. They can add it to the home screen.",
    status: "open",
  },
  {
    id: "q-watch",
    q: "Is this to watch site engineers?",
    a: "No. Klarable Field records the day’s work under the engineer’s name. It does not track anyone’s location.",
    status: FACTS.O6 ? "yes" : "open",
  },
  {
    id: "q-true",
    q: "How do I know the report is true?",
    a: "Each Klarable Field report shows who sent it and when.",
    status: "yes",
  },
  {
    id: "q-why",
    q: "Why not WhatsApp, Excel or a suite like Procore?",
    // "Our template is free." ships only when the template page is live.
    a: "Klarable Field does one job: a daily report from each site, written on site, sent to you every evening and kept by date. It is not a project management suite. Keep WhatsApp for talking.",
    status: "yes",
  },
  {
    id: "q-excel",
    q: "Can I get the numbers in Excel?",
    a: "Yes. Klarable Field exports manpower, equipment and delays as a spreadsheet, for any dates and sites, for your monthly report or labour invoices.",
    notYet: "Spreadsheet export: not yet. Every report downloads as a PDF.",
    status: FACTS.spreadsheet ? "yes" : "open",
  },
  {
    id: "q-data",
    q: "Where is our data stored?",
    a: null,
    status: "open",
  },
  {
    id: "q-consultant",
    q: "I’m the consultant. What do I get?",
    a: "Every Klarable Field report the contractor shares with you, as it is sent, at no cost.",
    status: "open",
  },
  {
    id: "q-dispute",
    q: "Will this help when a delay is disputed?",
    a: "Klarable Field gives you a dated daily record of manpower, equipment, delays and photos, written on the day. Disputes are argued over records like these. We don’t write notices or give legal advice.",
    status: "yes",
  },
];

// ---------------------------------------------------------------------------------------------------------------
// 12. Close

export const CLOSE = {
  h2: "See it on your own sites.",
  note: FACTS.notAFit
    ? "We will walk you through one sample day, look at how your sites report today, and tell you plainly if Klarable fits."
    : "We will walk you through one sample day, look at how your sites report today.",
  signers: [
    { key: "omar", name: "Omar Sadek" },
    { key: "mohammed", name: "Mohammed Shoukry" },
  ],
  links: {
    sample: { label: "See a sample daily report", href: "#how-it-works" },
    oldReport: { label: "Send us one old report instead", subject: "Klarable Field: one old report" },
    share: { label: "Send this page to your PM or your business partner" },
  },
  toast: { copied: "Link copied." },
} as const;
