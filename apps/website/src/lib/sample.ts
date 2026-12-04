// Sample data for the product mockups (brand/handoff/copy/data-rules.md). Invented private sites only,
// each site follows its own country's week, and every view that shows it says "Sample data".
// The day is Wednesday 2 Dec 2026, the date on the app screenshots.

export const SAMPLE_DAY = { label: "Wednesday 2 Dec 2026", short: "Wed 2 Dec" };

export type SiteStatus =
  | { kind: "sent"; at: string; people: number; photos: number }
  | { kind: "due"; at: string }
  | { kind: "rest" };

export type SampleSite = { name: string; country: "Egypt" | "KSA" | "UAE"; status: SiteStatus };

export const SITES: SampleSite[] = [
  { name: "Tower B, New Cairo", country: "Egypt", status: { kind: "sent", at: "5:42 pm", people: 46, photos: 11 } },
  { name: "Villa 12, Sheikh Zayed", country: "Egypt", status: { kind: "sent", at: "4:58 pm", people: 14, photos: 6 } },
  { name: "Clinic fit-out, Maadi", country: "Egypt", status: { kind: "sent", at: "5:15 pm", people: 9, photos: 8 } },
  { name: "Warehouse 3, Sokhna", country: "Egypt", status: { kind: "due", at: "6:00 pm" } },
  { name: "Riyadh office fit-out", country: "KSA", status: { kind: "sent", at: "5:30 pm", people: 22, photos: 9 } },
  { name: "Office fit-out, Dubai Marina", country: "UAE", status: { kind: "rest" } },
];

/** The daily report shown in the Klarable Field phone: Tower B, New Cairo, same day, same numbers as above. */
export const REPORT = {
  id: "DSR-2026-1129-B4",
  site: "Tower B, New Cairo",
  day: "Day 214 of 540",
  weather: "24°C, clear",
  engineer: "Eng. Hany, site engineer",
  people: [
    { trade: "Masons", count: 18 },
    { trade: "Steel fixers", count: 12 },
    { trade: "Carpenters", count: 9 },
    { trade: "Helpers", count: 7 },
  ],
  works: [
    { item: "Blockwork, level 7", progress: 82 },
    { item: "Slab formwork, level 8", progress: 46 },
  ],
  delivery: "Concrete blocks, 2,400 units",
  delay: "Pump arrived 40 minutes late",
  photos: 11,
  sentAt: "5:42 pm",
  sentTime24: "17:42",
};
