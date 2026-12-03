// Words for the v2 home page. All COPY: draft unless marked APPROVED (brand/handoff/copy/approved-copy.md).
// CONFIRM marks a claim about the product or the company that Omar must confirm is true.
export const V2 = {
  hero: {
    h1: "Every site's daily report, on your phone by evening.",
    sub: "Klarable Field is an app your site engineers fill in on site. Each evening you see who sent, who was on site and what stopped work.",
    try: "See a sample report",
    line: "A thirty-minute demo, at your office or on a call.", // CONFIRM
  },
  day: {
    h2: "One day on Tower B.",
    lead: "Your engineer fills in the report as the day goes. Nine parts, in the same order every day.",
    chips: ["People", "Equipment", "Work done", "Deliveries", "Delays", "Safety", "Tomorrow's plan", "Photos", "Signatures"],
    scenes: [
      { time: "10:20", title: "26 people, by trade.", text: "Steel fixers, carpenters, masons and labourers, counted on site. Subcontractors are counted on their own." },
      { time: "13:30", title: "Wind stops the crane.", text: "The delay goes in with its hours. It stays open until someone closes it." },
      { time: "17:42", title: "Signed and sent.", text: "The engineer signs and sends before he leaves site. The office has it in seconds." },
    ],
  },
  owner: {
    h2: "Before anyone asks.", // APPROVED
    lead: "Every site on one screen: who has sent today's report, how many people were on site and which delays are still open.",
    points: ["Who sent today, and when.", "A late site gets a reminder.", "Your week, added up from the daily reports."],
    tryIt: "Try it: press Remind for the late site.",
    again: "Play again",
  },
  pdf: {
    h2: "A PDF every evening.",
    lead: "Each evening the report also comes as a PDF by email, to the people you choose. Same parts, same order, every day.",
    points: ["The same layout every day.", "Sent to the people you choose.", "Kept, so you can find any day again."],
    sample: "See a sample report",
  },
  try: {
    h2: "Fill in one report yourself.",
    lead: "This is what your engineer does on site. Four steps.",
    steps: ["Who was on site?", "Any delay?", "Add a photo.", "Sign and send."],
    done: "Sent. This is what you would see tonight.",
    again: "Start again",
  },
  details: {
    h2: "Made for real sites.",
    lead: "",
    items: [
      { title: "In Arabic for your engineers.", text: "They fill it in in Arabic, on the phone they already carry." },
      { title: "Photos keep their time.", text: "Every photo shows when it was taken and on which site." }, // CONFIRM
      { title: "Works without signal.", text: "The report saves on the phone and sends when there's signal." }, // CONFIRM
      { title: "Find any day.", text: "Pick a date and read that day's report." }, // CONFIRM
    ],
  },
  start: {
    h2: "How it starts.",
    steps: [
      { title: "We meet.", text: "At your office or on a call. You show us how reports work today." }, // CONFIRM
      { title: "We set up one site.", text: "We add your project and your people, and put it on their phones." },
      { title: "You decide what's next.", text: "Use it on real work for a few weeks, then decide." },
    ],
  },
  founders: {
    h2: "Built one day at a time.", // APPROVED
    body: "Klarable Field grew out of apps Omar built for two working contracting companies in Egypt, used on their sites every day. We still go to site to watch how reports get made.", // CONFIRM
    people: [
      { name: "Omar Sadek", role: "Product and engineering", line: "Builds the app.", kind: "closer" },
      { name: "Mohammed Shoukry", role: "Customers", line: "Meets you and sets up your first site.", kind: "counter" }, // CONFIRM
    ],
    place: "Cairo, Egypt",
  },
  finale: {
    h2: "See it on your own sites.",
    lead: "Thirty minutes, at your office or on a call. Tell us about one site and we set up its first report.", // CONFIRM
  },
};
