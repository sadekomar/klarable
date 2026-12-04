// Lab A sample day (DIRECTIONS.md B2). Every count, time, site and date on /lab/a comes from here.
// Sample company and invented data. The date is the last completed Egyptian working day (Saturday to
// Thursday) before now in Africa/Cairo: never a Friday, never today.

const DAY_MS = 86_400_000;
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Today's calendar date in Cairo, as a UTC-midnight timestamp (so day arithmetic ignores DST). */
function cairoToday(now: Date): number {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  const [y, m, d] = parts.split("-").map(Number);
  return Date.UTC(y!, m! - 1, d!);
}

const isWorkingDay = (t: number) => new Date(t).getUTCDay() !== 5; // Friday off; Saturday to Thursday

export function lastWorkingDay(now = new Date()): number {
  let t = cairoToday(now) - DAY_MS;
  while (!isWorkingDay(t)) t -= DAY_MS;
  return t;
}

export type SampleDate = { t: number; long: string; short: string; weekday: string; year: number; month: number; day: number };

export function sampleDate(now = new Date()): SampleDate {
  const t = lastWorkingDay(now);
  const d = new Date(t);
  const wd = WEEKDAYS[d.getUTCDay()]!;
  const day = d.getUTCDate(), mon = MONTHS[d.getUTCMonth()]!, year = d.getUTCFullYear();
  return { t, weekday: wd, long: `${wd} ${day} ${mon} ${year}`, short: `${wd.slice(0, 3)} ${day} ${mon}`, year, month: d.getUTCMonth(), day };
}

/** The wall: Tower B from 1 June 2026, one unit per working day up to the sample date, one course per month. */
export type Course = { label: string; month: number; year: number; days: number[] };
export function wallCourses(until: number): Course[] {
  const out: Course[] = [];
  for (let t = Date.UTC(2026, 5, 1); t <= until; t += DAY_MS) {
    if (!isWorkingDay(t)) continue;
    const d = new Date(t);
    const key = `${d.getUTCFullYear()}-${d.getUTCMonth()}`;
    let c = out[out.length - 1];
    if (!c || `${c.year}-${c.month}` !== key) {
      c = { label: MONTHS[d.getUTCMonth()]!, month: d.getUTCMonth(), year: d.getUTCFullYear(), days: [] };
      out.push(c);
    }
    c.days.push(d.getUTCDate());
  }
  return out;
}

export const SITE = "Tower B, New Cairo";
export const COMPANY = "Sample company";
export const ENGINEER = "Eng. Hany";
export const SENT = "17:42";
export const WEATHER = "Clear; strong wind from 11:00.";
export const TRADES = [
  { key: "steel", label: "Steel fixers", count: 8 },
  { key: "carp", label: "Carpenters", count: 6 },
  { key: "masons", label: "Masons", count: 7 },
  { key: "lab", label: "Labourers", count: 5 },
] as const;
export const ON_SITE = TRADES.reduce((n, t) => n + t.count, 0); // 26
export const EQUIPMENT = ["Tower crane", "Concrete pump"] as const;
export const WORK = ["Blockwork, level 7", "Slab formwork, level 8", "Rebar fixing, level 8"] as const;
export const DELAY = { what: "Tower crane stopped by wind", from: 11 * 60, to: 14 * 60 };
export const TEST_FAIL = { at: 13 * 60 + 30, text: "MEP pressure test failed, level 3 riser" };
export const PHOTOS = 11;
export const TOMORROW = { what: "Pour slab, level 8", at: 7 * 60, pump: "Pump booked." };

/** Day times (B2), in minutes after midnight. */
export const DAY_TIMES = [
  { at: 7 * 60 + 10, label: "Report opened" },
  { at: 10 * 60 + 20, label: "People and equipment" },
  { at: 11 * 60, label: "Crane stopped" },
  { at: 13 * 60 + 30, label: "Test failed" },
  { at: 14 * 60, label: "Crane working" },
  { at: 17 * 60 + 42, label: "Sent" },
] as const;

export const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
