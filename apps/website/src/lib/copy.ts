// All words on the site live here, so Omar can review them in one file.
// APPROVED = verbatim from brand/handoff/copy/approved-copy.md. Everything marked COPY: draft is the
// website agent's wording and is listed in the PR for Omar. CONFIRM marks a claim about the product or the
// company that Omar must confirm is true; remove the line if it isn't.

// APPROVED
export const DESCRIPTOR = "Operations software for construction, contracting and trading companies.";
export const MARKET_LINE = "Egypt first, then the Gulf.";
export const BUILT_ONE_DAY = "Built one day at a time.";
export const BEFORE_ANYONE_ASKS = "Before anyone asks.";
export const MEET_THE_CREW = "Meet the crew.";

// COPY: draft. The hero headline isn't chosen yet (approved-copy.md). Field-led, since Klarable sells Field first.
// Alternative for the whole company: "Your sites, sales and drawings, in one place."
export const HERO_HEADLINE = "Every site's daily report, on your phone by evening.";

// COPY: draft
export const META_TITLE = "Klarable: operations software for contractors";
export const CTA_LABEL = "Book a walkthrough";

// COPY: draft. Where the CTA goes is open: the content review recommends WhatsApp first (wa.me with the
// company number) for this audience. Until there's a number and a settled domain, it's an email.
export const ctaHref = (topic = "Klarable") => `mailto:hello@klarable.com?subject=${encodeURIComponent(topic)}`;
export const CTA_HREF = ctaHref();

export const NAV = [
  { label: "Field", href: "/field" },
  { label: "CRM", href: "/crm" },
  { label: "Office", href: "/office" },
  { label: "About", href: "/about" }, // COPY: draft
] as const;

// COPY: draft
export const HERO = {
  sub: "Klarable Field is the daily report your site engineers send from their phones: people on site, works done, delays, safety and photos. You read it before anyone calls.",
  secondary: "See inside a report",
  micro: "In Arabic, for the people on site. Egypt first, then the Gulf.",
  caption: "The real app, with sample data. Point at a phone.",
  origin: "It grew out of apps built inside two working companies in Egypt.", // CONFIRM
};

// COPY: draft. Facts about Klarable Field, each true of the app today (checked in its code); CONFIRM wording.
export const FACTS = [
  { title: "In Arabic", text: "Written for site engineers, on the phone they already carry." },
  { title: "A PDF every evening", text: "Each report goes out by email as a PDF when it's sent." },
  { title: "Signed off", text: "The site engineer, the project manager and the safety officer sign each report." },
  { title: "Built on real sites", text: "It grew out of apps two working companies in Egypt use every day." },
];

// COPY: draft. "Inside a report": each part of the real report, what it holds, and which crew member minds it.
export const INSIDE = {
  heading: "Inside a daily report.",
  lead: "Every report has the same parts, in the same order, so you read it in a minute. Tap a part to see it on the phone.",
  parts: [
    { key: "العمالة", title: "Manpower by trade", text: "Who was on site: staff, workers and each subcontractor's crew, counted by trade.", colour: "counter", expression: "focused" },
    { key: "المعدات", title: "Equipment", text: "What was on site and working: cranes, lifts, scaffolding, compressors.", colour: "counter", expression: "neutral" },
    { key: "الأعمال المنفّذة اليوم", title: "Works done today", text: "Each activity, where it was, and how far it got.", colour: "closer", expression: "focused" },
    { key: "المعوقات والتأخيرات", title: "Delays and obstacles", text: "What stopped work, and how many days each obstacle has been open.", colour: "chaser", expression: "thinking" },
    { key: "السلامة (HSE)", title: "Safety", text: "The day's toolbox talk, incidents, near misses and permits.", colour: "planner", expression: "neutral" },
    { key: "خطة عمل الغد والملاحظات", title: "Tomorrow's plan", text: "What the site will do tomorrow, written down tonight.", colour: "planner", expression: "pleased" },
    { key: "التوقيعات", title: "Signatures", text: "Signed by the site engineer, then the project manager. Then it's on the record.", colour: "closer", expression: "done" },
  ],
} as const;


// COPY: draft
export const PRODUCTS_SECTION = {
  heading: "Start with one. Add the others later.",
  lead: "Field, CRM and Office share the same projects, clients and people. You set them up once.",
  example: "Sample data: Tower B was won in Klarable CRM, drawn in Klarable Office and is reported in Klarable Field.",
};

// COPY: draft. One day on Tower B, New Cairo (sample data). Each step is one crew member's moment.
export const DAY = {
  heading: "One working day.",
  lead: "A daily report on Tower B, New Cairo, from the first entry to the owner's phone. Sample data.",
  steps: [
    {
      time: "7:10 am",
      title: "On site.",
      text: "Eng. Hany starts today's report on his phone. There's no signal on level 7. The report saves anyway.", // CONFIRM offline
      expression: "focused",
      colour: "closer",
      status: "Report started",
    },
    {
      time: "10:20 am",
      title: "Blocks arrive.",
      text: "2,400 concrete blocks for the level 7 blockwork. He adds the delivery and a photo of the delivery note.",
      expression: "neutral",
      colour: "counter",
      status: "Delivery: 2,400 blocks",
    },
    {
      time: "1:30 pm",
      title: "Manpower and a delay.",
      text: "18 masons, 12 steel fixers, 9 carpenters and 7 helpers. The concrete pump for the level 8 slab came 40 minutes late.",
      expression: "thinking",
      colour: "chaser",
      status: "46 people, 1 delay",
    },
    {
      time: "5:42 pm",
      title: "Sent.",
      text: "One tap before he leaves site. The owner and the technical office have it: 46 people, 11 photos, one delay.",
      expression: "done",
      colour: "closer",
      status: "Report sent",
    },
    {
      time: "5:50 pm",
      title: "The owner opens his phone.",
      text: "Every site is on one screen, each in its own working week. Tap a site to read its day.",
      expression: "pleased",
      colour: "planner",
      status: "The owner's view",
    },
  ],
} as const;

// COPY: draft. The owner's side, shown on the real app.
export const OWNERS = {
  lead: "By the time you think to call the site, the report is already on your phone. And the week is already added up.",
  points: [
    { title: "Who has sent today.", text: "Every site, sent or not yet, on the first screen." },
    { title: "The week, added up.", text: "Manpower, working hours, delays and deliveries across your projects, compared with last week." },
    { title: "Delays that stay open.", text: "Each obstacle shows how many days it's been open, until someone closes it." },
  ],
  hint: "The real period summary. Scroll inside the phone.",
};

// COPY: draft. The four crew members, each tied to the moment of the day they appeared in above.
export const CREW = {
  lead: "Four blocks, one job each. You just saw each of them at work on Tower B.",
  members: [
    { colour: "counter", name: "Counter", job: "Counts what comes in: people, deliveries and photos.", moment: "10:20 am, the delivery." },
    { colour: "chaser", name: "Chaser", job: "Waits on what's late, and chases it.", moment: "1:30 pm, the pump." },
    { colour: "closer", name: "Closer", job: "Sends the day's report.", moment: "5:42 pm, sent." },
    { colour: "planner", name: "Planner", job: "Keeps each country's working week.", moment: "5:50 pm, Dubai's weekend." },
  ],
} as const;

// COPY: draft. Who is behind it.
export const ORIGIN = {
  heading: "It started inside two working companies.",
  body: "Klarable didn't start in a software office. Omar Sadek built apps for two working companies in Egypt, and their engineers use them on real projects. Klarable grows out of those apps.", // CONFIRM
  founders: [
    { name: "Omar Sadek", role: "Product and engineering", text: "He built the apps both companies use, and he builds Klarable." },
    { name: "Mohammed Shoukry", role: "Customers", text: "He meets each new company and sets up the first team with your engineers." }, // CONFIRM
  ],
  more: "Read how Klarable started",
};

// COPY: draft. Only answers that are true by design or Omar's own policy; each CONFIRM before launch.
export const FAQ = {
  heading: "Questions.",
  items: [
    { q: "Is Klarable new?", a: "Yes. We're setting up a small number of companies first, and the founders set up each one." },
    { q: "How much does it cost?", a: "A monthly subscription. We send you the price in writing after the first meeting." }, // CONFIRM
    { q: "Can we start small?", a: "Yes. One site or one team first. You use it on real work, then decide what to add." },
    { q: "Will my engineers use it?", a: "On the first day we sit with your engineers and set it up on their own phones. They fill it in during the day, as the work happens." }, // CONFIRM
    { q: "Who can see our records?", a: "Only the people in your company that you add. Each company's records are kept apart." }, // CONFIRM (multi-tenant by design)
    { q: "Does it track where my people are?", a: "No. We record the work, not the people." }, // CONFIRM
    { q: "Do you show our data to anyone?", a: "No. Our demos, our screenshots and this website use invented sample data." },
  ],
};

// COPY: draft
export const CLOSING = {
  heading: "Talk to the people behind it.",
  body: "We'll show you how Klarable works with your own sites in mind. If it fits, we set up one team first.",
  productBody: "We'll walk you through a full day on Tower B, with sample data. If it fits, we set up one of your sites.",
  email: "hello@klarable.com", // CONFIRM: the domain isn't settled
};

// COPY: draft. How a company starts, shared by the product pages and /about.
export const START = {
  heading: "How it starts.",
  lead: "No big project. One team first.",
  steps: [
    { title: "We meet.", text: "At your office or on a call. You show us how it works today: WhatsApp, paper or Excel." }, // CONFIRM visits
    { title: "We set up one team.", text: "We add your project and your people, and set it up on their own phones." },
    { title: "You decide what's next.", text: "Use it on real work for a few weeks, then decide what to add." },
  ],
};

// COPY: draft. /about.
export const ABOUT = {
  heading: "It started inside two working companies.",
  body: [
    "Klarable started as apps for two working companies in Egypt. Omar Sadek built them, and their engineers use them on real projects.", // CONFIRM
    "Every feature started as a problem on one of their sites or in one of their offices: a report written from memory at night, a quote nobody followed up, a site built from an old drawing.",
    "Klarable grows out of those apps, for other construction, contracting and trading companies.",
  ],
  principlesHeading: "How we work.",
  principles: [
    { title: "Reports go in during the day.", text: "Memory at 9 pm is worse than a photo at 1 pm. Everything we build helps people write things down when they happen." },
    { title: "Each site keeps its own week.", text: "Egypt works Saturday to Thursday, Saudi Arabia Sunday to Thursday, the UAE Monday to Friday. One week for every site is wrong for two of the three." },
    { title: "We record the work, not the people.", text: "We don't follow anyone's location. Engineers should trust the tool they fill in." }, // CONFIRM
    { title: "One job per product.", text: "A report is a report. You buy what you need, not a system you have to learn all at once." },
    { title: "We show sample data, never yours.", text: "Our demos, screenshots and this website use invented sites and people." },
    { title: "We build one day at a time.", text: "Small changes, often, decided with the companies using it." },
  ],
  newHeading: "Klarable is new.",
  newBody: "We're setting up a small number of companies first, and the founders set up each one. What you tell us decides what we build next.",
};
