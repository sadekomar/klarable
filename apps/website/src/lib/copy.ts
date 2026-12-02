// All words on the site live here, so Omar can review them in one file.
// APPROVED = verbatim from brand/handoff/copy/approved-copy.md. Everything marked COPY: draft is the
// website agent's wording and is listed in the PR for Omar.

// APPROVED
export const DESCRIPTOR = "Operations software for construction, contracting and trading companies.";
export const MARKET_LINE = "Egypt first, then the Gulf.";
export const BUILT_ONE_DAY = "Built one day at a time.";
export const BEFORE_ANYONE_ASKS = "Before anyone asks.";
export const MEET_THE_CREW = "Meet the crew.";

// The hero headline isn't chosen yet (approved-copy.md). It uses an approved line for now; set your pick here.
export const HERO_HEADLINE = "Your sites, sales and drawings, in one place."; // COPY: draft

// COPY: draft (approved-copy.md suggests these as drafts)
export const META_TITLE = "Klarable: operations software for contractors";
export const CTA_LABEL = "Book a demo";

// COPY: draft. Where the CTA goes is open: the domain (klarable.com or clarable.com) isn't settled.
export const CTA_HREF = "mailto:hello@klarable.com?subject=Klarable%20Field%20demo";

export const NAV = [
  { label: "Field", href: "/field" },
  { label: "CRM", href: "/crm" },
  { label: "Office", href: "/office" },
  { label: "The crew", href: "/#crew" }, // COPY: draft
] as const;

// COPY: draft
export const HERO = {
  sub: "Klarable is operations software for construction, contracting and trading companies: daily site reports, a CRM and a technical office that share the same projects and people.",
  secondary: "See the products",
};

// COPY: draft (the jobs come from brand/handoff/crew/README.md)
export const CREW = {
  lead: "Four blocks, one job each. They turn up when there's something worth showing, and stay quiet when there isn't.",
  members: [
    { colour: "closer", name: "Closer", job: "Finishes the day's report." },
    { colour: "counter", name: "Counter", job: "Counts what comes in." },
    { colour: "planner", name: "Planner", job: "Plans the week." },
    { colour: "chaser", name: "Chaser", job: "Chases sign-offs." },
  ],
} as const;

// COPY: draft
export const DAY = {
  heading: "One working day.",
  lead: "A daily report, from the first photo to the owner's phone.",
  steps: [
    { time: "7:10 am", title: "On site.", text: "The site engineer starts the day's report on their phone, signal or not.", expression: "focused" },
    { time: "1:30 pm", title: "As it happens.", text: "People, deliveries, photos and delays go in during the day, not from memory at night.", expression: "thinking" },
    { time: "5:42 pm", title: "Sent.", text: "One tap before they leave site. The owner and the office have it.", expression: "done" },
    { time: "9:00 pm", title: "Site closed.", text: "Today is laid. Tomorrow's report goes on top of it.", expression: "drowsy" },
  ],
} as const;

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
export const PRODUCTS_SECTION = {
  heading: "Three products, one picture of the company.",
  lead: "Start with the one that hurts most. They share the same projects, companies and people, so each one you add makes the others clearer.",
};

// COPY: draft
export const CLOSING = {
  heading: "See a working day on Klarable Field.",
  body: "We'll walk you through it on your own projects, and set it up with your team.",
};
