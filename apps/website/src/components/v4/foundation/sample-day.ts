// The v4 sample day (PAGE.md 10.3, STRATEGY.md 5.1). Pure: no React, no DOM. Every count, time, site and date on
// /v4 comes from here; scripts/check-sample.mjs reads this module. Sample company and invented data.
// Ported from lab A's sample-day.ts with every sun field deleted. The date is the last completed Egyptian working
// day (Saturday to Thursday) before now in Africa/Cairo: never a Friday, never today.

const DAY_MS = 86_400_000;
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;
const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

/** Today's calendar date in Cairo, as a UTC-midnight timestamp (so day arithmetic ignores daylight saving). */
function cairoToday(now: Date): number {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  const [y, m, d] = parts.split("-").map(Number);
  return Date.UTC(y!, m! - 1, d!);
}

/** Saturday to Thursday; Friday is off. */
export const isWorkingDay = (t: number) => new Date(t).getUTCDay() !== 5;

export function lastWorkingDay(now = new Date()): number {
  let t = cairoToday(now) - DAY_MS;
  while (!isWorkingDay(t)) t -= DAY_MS;
  return t;
}

export type SampleDate = {
  /** UTC midnight of the sample day */
  t: number;
  /** "Thursday 3 Dec 2026" */
  long: string;
  /** "Thu 3 Dec" */
  short: string;
  weekday: string;
  year: number;
  /** 0 to 11 */
  month: number;
  day: number;
};

export function sampleDate(now = new Date()): SampleDate {
  const t = lastWorkingDay(now);
  const d = new Date(t);
  const weekday = WEEKDAYS[d.getUTCDay()]!;
  const day = d.getUTCDate();
  const mon = MONTH_NAMES[d.getUTCMonth()]!;
  const year = d.getUTCFullYear();
  return { t, weekday, long: `${weekday} ${day} ${mon} ${year}`, short: `${weekday.slice(0, 3)} ${day} ${mon}`, year, month: d.getUTCMonth(), day };
}

/** "17:42" from minutes after midnight. */
export const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

// ---- The day on Tower B ----

export const company = "Sample company";
export const site = "Tower B, New Cairo";
export const siteShort = "Tower B";
export const engineer = "Eng. Hany";
/** The one recorded time: when the report was sent. */
export const sentAt = "17:42";
export const sentAtMin = 17 * 60 + 42;

export const trades = [
  { key: "steel", label: "Steel fixers", count: 8 },
  { key: "carp", label: "Carpenters", count: 6 },
  { key: "masons", label: "Masons", count: 7 },
  { key: "lab", label: "Labourers", count: 5 },
] as const;
export type TradeKey = (typeof trades)[number]["key"];
/** 26 */
export const onSite = trades.reduce((n, t) => n + t.count, 0);

export const equipment = ["Tower crane", "Concrete pump"] as const;

export const work = ["Blockwork, level 7", "Slab formwork, level 8", "Rebar fixing, level 8"] as const;

export const weather = { clear: "Clear.", windy: "Clear; strong wind from 11:00." } as const;

export const delays = {
  wind: { what: "Tower crane stopped by wind", from: 11 * 60, to: 14 * 60 },
  test: { at: 13 * 60 + 30, what: "MEP pressure test failed, level 3 riser" },
} as const;

/** The day ruler on the delays card and the PDF: 07:00 to 18:00. */
export const dayRuler = { from: 7 * 60, to: 18 * 60 } as const;

export const photos = {
  count: 11,
  /** What each drawn photo shows, in order (photos are line drawings, never shot). */
  names: [
    "Blockwork, level 7",
    "Rebar, level 8",
    "Riser test, level 3",
    "Formwork, level 8",
    "Tower crane",
    "Concrete pump",
    "Tower crane stopped by wind",
    "Riser gauge, level 3",
    "Rebar bundles, level 8",
    "Props, level 8",
    "Door opening, level 7",
  ],
} as const;

export const tomorrow = { what: "Pour slab, level 8", at: 7 * 60, pump: "Pump booked." } as const;

/** Times through the day (COPY.md 6 ruler ticks), minutes after midnight. */
export const dayTimes = [
  { at: 7 * 60 + 10, label: "Report opened" },
  { at: 10 * 60 + 20, label: "People and equipment" },
  { at: 11 * 60, label: "Crane stopped" },
  { at: 13 * 60 + 30, label: "Test failed" },
  { at: 14 * 60, label: "Crane working" },
  { at: sentAtMin, label: "Sent" },
] as const;

// ---- The owner's evening (section 5, key plan K-02) ----

/** The five sites in the order the panel lists them, at 18:30. Maadi has not sent yet; Remind brings it in at 18:52. */
export const ownerSites = [
  { key: "tower", name: "Tower B, New Cairo", area: "New Cairo", sent: 17 * 60 + 42, people: 26 },
  { key: "villa", name: "Villa 12, Sheikh Zayed", area: "Sheikh Zayed", sent: 16 * 60 + 58, people: 14 },
  { key: "warehouse", name: "Warehouse 3, Sokhna", area: "Sokhna", sent: 17 * 60 + 15, people: 19 },
  { key: "office", name: "Office block, Obour", area: "Obour", sent: 17 * 60 + 30, people: 22 },
  { key: "clinic", name: "Clinic fit-out, Maadi", area: "Maadi", sent: null, people: 9 },
] as const;
export type OwnerSiteKey = (typeof ownerSites)[number]["key"];
export const ownerAt = 18 * 60 + 30;
export const clinicSentAt = 18 * 60 + 52;

// ---- The record's month wall (section 4 and 6) ----

export type Month = { label: string; month: number; year: number; days: number[] };

/** Tower B from 1 June 2026: one unit per working day up to `until` (the sample date), one course per month. */
export function months(until: number): Month[] {
  const out: Month[] = [];
  for (let t = Date.UTC(2026, 5, 1); t <= until; t += DAY_MS) {
    if (!isWorkingDay(t)) continue;
    const d = new Date(t);
    let c = out[out.length - 1];
    if (!c || c.month !== d.getUTCMonth() || c.year !== d.getUTCFullYear()) {
      c = { label: MONTH_NAMES[d.getUTCMonth()]!, month: d.getUTCMonth(), year: d.getUTCFullYear(), days: [] };
      out.push(c);
    }
    c.days.push(d.getUTCDate());
  }
  return out;
}

/** Everything above in one object, for code that wants the day whole. */
export const sampleDay = {
  sampleDate,
  company,
  site,
  siteShort,
  engineer,
  sentAt,
  sentAtMin,
  trades,
  onSite,
  equipment,
  work,
  weather,
  delays,
  dayRuler,
  photos,
  tomorrow,
  dayTimes,
  ownerSites,
  ownerAt,
  clinicSentAt,
  months,
  hhmm,
} as const;

/** The PDF's accessible name (COPY.md 1.4). */
export function pdfLabel(date: SampleDate) {
  return `Sample daily report for ${site}, ${date.long}: ${onSite} people on site, tower crane stopped by wind from ${hhmm(delays.wind.from)} to ${hhmm(delays.wind.to)}, sent by ${engineer} at ${sentAt}.`;
}
