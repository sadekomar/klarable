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
export const CTA_LABEL = "Book a 30-minute demo";

// COPY: draft. Where the CTA goes is open: the content review recommends WhatsApp first (wa.me with the
// company number) for this audience. Until there's a number and a settled domain, it's an email.
export const ctaHref = (topic = "Klarable") => `mailto:contact@klarable.com?subject=${encodeURIComponent(topic)}`;
export const CTA_HREF = ctaHref();

// COPY: draft. Where "Book a walkthrough" leads. Add the company WhatsApp number (digits only, with the country
// code, e.g. "2010...") and the WhatsApp row appears first.
export const CONTACT = {
  email: "contact@klarable.com",
  whatsapp: null as string | null,
  note: "Tell us your company and how many sites you run.",
};

export const NAV = [
  { label: "How it works", href: "/#owners" }, // COPY: draft
  { label: "Try it", href: "/#try" }, // COPY: draft
  { label: "Pricing", href: "/pricing" }, // COPY: draft
  { label: "Questions", href: "/#faq" }, // COPY: draft
  { label: "About", href: "/about" }, // COPY: draft
] as const;

// COPY: draft
export const HERO = {
  sub: "Klarable Field is the daily report your site engineers send from their phones: people on site, works done, delays, safety and photos. You read it before anyone calls.",
  secondary: "See inside a report",
  micro: "A 30-minute demo, at your office or on a call.", // CONFIRM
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
  lead: "Wednesday on Tower B, New Cairo, from the first entry to the owner's phone. This is the report on the phones above. Sample data.",
  steps: [
    {
      time: "7:10 am",
      title: "On site.",
      text: "Eng. Hany starts today's report on his phone. Rain, 24 degrees. Work runs from 7:00 to 17:00.",
      expression: "focused",
      colour: "closer",
      status: "Report started",
      screen: "header",
    },
    {
      time: "10:20 am",
      title: "Manpower.",
      text: "17 on site: 4 technical staff, 2 admin and 11 from subcontractors. One tower crane.",
      expression: "neutral",
      colour: "counter",
      status: "17 on site",
      screen: "العمالة",
    },
    {
      time: "1:30 pm",
      title: "Two delays.",
      text: "Rain and wind stop the facade works for 4 hours. The tower crane stops for wind.",
      expression: "thinking",
      colour: "chaser",
      status: "2 delays",
      screen: "المعوقات والتأخيرات",
    },
    {
      time: "5:42 pm",
      title: "Sent.",
      text: "One tap before he leaves site. The owner and the technical office have it: 17 people, one crane, two delays.",
      expression: "done",
      colour: "closer",
      status: "Report sent",
      screen: "التوقيعات",
    },
    {
      time: "5:50 pm",
      title: "The owner opens his phone.",
      text: "Every site is on the first screen, sent or not yet. Tap one to read its day.",
      expression: "pleased",
      colour: "planner",
      status: "The owner's view",
      screen: "owner",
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
  hint: "Tap a line to see it on the phone. The summary scrolls.",
};

// COPY: draft. The four crew members, each tied to the moment of the day they appeared in above.
export const CREW = {
  lead: "Four blocks, one job each. You just saw each of them at work on Tower B.",
  members: [
    { colour: "counter", name: "Counter", job: "Counts what comes in: people, equipment and deliveries.", minds: "Minds manpower and equipment.", moment: "10:20 am, 17 on site.", part: 0 },
    { colour: "chaser", name: "Chaser", job: "Waits on what's late, and chases it.", minds: "Minds delays.", moment: "1:30 pm, the crane.", part: 3 },
    { colour: "closer", name: "Closer", job: "Sends the day's report.", minds: "Minds works done and signatures.", moment: "5:42 pm, sent.", part: 6 },
    { colour: "planner", name: "Planner", job: "Keeps each site's working week.", minds: "Minds safety and tomorrow's plan.", moment: "5:50 pm, the owner's view.", part: 4 },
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
  ask: "Something we didn't answer? Ask us in the demo.",
  items: [
    { q: "How much does it cost?", a: "EGP 3,499 a month for each site, less from the 5th site, before VAT. Everyone on the site is included and the first month is free. See the pricing page." },
    { q: "Is Klarable new?", a: "Yes. We're setting up a small number of companies first, and the founders set up each one." },
    { q: "Is it in Arabic?", a: "Yes. Your engineers fill in the report in Arabic." },
    { q: "Can our consultant get the PDF?", a: "Yes. You choose who gets each project's PDF every evening." },
    { q: "What if an engineer doesn't send?", a: "The site shows as not sent on your first screen, so you know who to call." },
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
  body: "30 minutes. We walk through one day on a sample site, then look at how your sites report today. If it fits, we set up one team first.", // CONFIRM
  productBody: "We'll walk you through a full day on Tower B, with sample data. If it fits, we set up one of your sites.",
  email: "contact@klarable.com",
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

// COPY: draft. The pricing page (/pricing). The price, EGP 3,499 per site per month and the free first month are
// the founders' decision (Dec 2026); the cheaper rates past 4 sites are in lib/pricing.ts and are CONFIRM.
export const PRICING = {
  label: "Pricing",
  heading: "Priced per site. Everyone on it included.",
  lead: "Klarable Field costs EGP 3,499 per site per month, less per site as you add sites, before 14% VAT. Site engineers, project managers, the technical office and the consultant all use it. Nobody counts seats.",
  headlinePrice: "EGP 3,499",
  headlineUnit: "per site, per month, for your first 4 sites. Less for each site after.",
  freeMonth: "Your first month is free.", // CONFIRM: all sites, or the first site only
  vat: "In Egyptian pounds, before 14% VAT, with an e-invoice.", // CONFIRM: e-invoice wording, with the accountant
  calcHeading: "What you'd pay each month.",
  sitesLabel: "Active sites",
  perSite: "a site on average",
  rule: "Sites 1 to 4 cost EGP 3,499 each. From the 5th site, each extra site costs less.",
  bigSites: "Running more than 20 sites? Talk to us about your sites.",
  autoDiscount: "Each site is billed at the rate of its band, so adding a site never raises what the others cost.",
  invoice: {
    title: "Your monthly invoice",
    preview: "Preview",
    sites: "Sites",
    subtotal: "Subtotal",
    vat: "VAT 14%",
    total: "Total each month",
    firstMonth: "First month",
    firstMonthValue: "EGP 0",
    users: "Users: unlimited, at no charge",
  },
  includedHeading: "Every site gets all of it.",
  included: [
    { title: "Everyone on the site", text: "No seats to count. Add the foreman, the safety officer or the consultant whenever you need them." },
    { title: "The daily report", text: "Manpower, equipment, works done, delays and photos, sent from the phone with the engineer's name and the time." },
    { title: "One report per site, every evening", text: "Every site on your first screen, sent or not yet." }, // CONFIRM
    { title: "Every report stays yours", text: "Export any day, any site, whenever you want." }, // CONFIRM
  ],
  rulesHeading: "How billing works.",
  rules: [
    { title: "A site counts in a month it sends a report.", text: "A site that's paused or finished costs nothing, and its reports stay readable." }, // CONFIRM
    { title: "Monthly, no contract.", text: "Add or close sites any month. Stop whenever you want." }, // CONFIRM
    { title: "No setup fee.", text: "We set up your first site with you." }, // CONFIRM
    { title: "Pay by bank transfer or InstaPay.", text: "With a tax invoice every month." }, // CONFIRM
  ],
  faq: [
    { q: "What counts as a site?", a: "One place where work happens and one daily report is written: a building, a tower, a compound phase. If two places each need their own report, they are two sites." },
    { q: "What happens after the free month?", a: "We send the first invoice for the sites that sent reports that month. If it isn't for you, you stop, and you owe nothing." }, // CONFIRM
    { q: "Do viewers pay?", a: "No. Owners, consultants and anyone else reading reports never cost anything." },
    { q: "Why per site and not per user?", a: "Because a site's crew changes every week. You shouldn't count logins to know your bill." },
    { q: "Is VAT included?", a: "No. Prices are before 14% VAT, which shows on the invoice." },
  ],
  ctaHeading: "Start with one site, free for a month.",
  ctaBody: "30 minutes with Omar or Mohammed. We set up your first site with you, then you decide.",
  /** Review only: switches between the three layouts. Remove before launch. */
  options: [
    { href: "/pricing", label: "A · Slider" },
    { href: "/pricing/staircase", label: "B · Staircase" },
    { href: "/pricing/invoice", label: "C · Invoice" },
  ],
} as const;
