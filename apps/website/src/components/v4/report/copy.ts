// Every word in "What goes into a daily site report." comes from COPY.md 5 (with PAGE.md 9's cuts). Lines that wait
// on a fact (the guide link, the template link, the sample PDF download, the CONFIRM rows and clauses) are left out
// until they are true; add them back here, never in the components.
import type { PartKey } from "../foundation";

export const COPY = {
  h2: "What goes into a daily site report.",
  lead: "A daily site report records one site's day: the weather, who worked, with what, what got done, any delays, and tomorrow's plan.",
  second: "Some teams call it a daily progress report (DPR), a site diary or a daily construction report.",
  product:
    "Klarable Field is daily site report software: your engineers fill the report in on site, and you get one PDF per site every evening.",
  /** O9 is not confirmed, so the always-true line ships. */
  format: "Your logo and project details are on every page.",
  instruction: "Try it: change this sample report, then press Send.",
  stage: {
    caption: "Filled in during the day. Change anything.",
    sample: "Sample",
    add: "Add to report",
    send: "Send as Eng. Hany",
    under: "Sample only. Nothing leaves this page.",
    sent: "Report sent. 17:42",
    /** PAGE.md 9, cut 6: the second sentence is gone because no PDF stands beside the phone. */
    live: "Report sent at 17:42.",
    reset: "Start again",
    /** the Closer's bubble at Send (COPY.md 5) */
    sentIt: "Sent it.",
  },
  cta: {
    button: "Book a 30-minute demo",
    under: "We will show you this with one of your own sites.",
    share: "Share this page",
    copied: "Link copied.",
  },
} as const;

/** The tabs on the phone and the units of the day's course (COPY.md 5: Manpower · Equipment · Delays · Photos). */
export const PART_NAME: Record<PartKey, string> = {
  manpower: "Manpower",
  equipment: "Equipment",
  delays: "Delays",
  photos: "Photos",
};

export type FieldKey = "site" | "manpower" | "equipment" | "work" | "delays" | "photos" | "tomorrow" | "sent";

/** The field list (`<dl>`), in COPY.md order. Only rows and clauses that are true today: the two CONFIRM rows
 *  (materials and inspections, safety) and every bracketed clause wait. */
export const FIELDS: { key: FieldKey; term: string; text: string }[] = [
  {
    key: "site",
    term: "Site, date and weather",
    text: "Recorded by the engineer: the weather, and any wind, rain or heat that stopped work, from when to when.",
  },
  { key: "manpower", term: "Manpower", text: "Who was on site, by trade." },
  { key: "equipment", term: "Equipment", text: "Each machine on site and its hours." },
  { key: "work", term: "Work done", text: "Progress on each item, like 120 m² of blockwork on level 7." },
  { key: "delays", term: "Delays", text: "What stopped or slowed work, from when to when, and why." },
  { key: "photos", term: "Photos", text: "Taken on site, inside the report." },
  { key: "tomorrow", term: "Tomorrow's plan", text: "What the site does next." },
  { key: "sent", term: "Sent by", text: "The site engineer's name and the time they sent it." },
];
