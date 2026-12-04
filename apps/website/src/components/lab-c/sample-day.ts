// Lab C sample day. Values from DIRECTIONS.md B2 (STRATEGY 5.1 and COPY.md). Sample company, invented data.
// The date is the last completed Egyptian working day (Saturday to Thursday) before now in Africa/Cairo:
// never a Friday, never today. It is generated, never typed.

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export type SampleDate = {
  y: number;
  m: number; // 0-based
  d: number;
  long: string; // Thursday 3 Dec 2026
  short: string; // Thu 3 Dec
  weekday: string;
};

function cairoToday(now: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return { y: get("year"), m: get("month") - 1, d: get("day") };
}

export function describe(y: number, m: number, d: number): SampleDate {
  const wd = new Date(Date.UTC(y, m, d)).getUTCDay();
  const weekday = WEEKDAYS[wd]!;
  const mon = MONTHS[m]!.slice(0, 3);
  return { y, m, d, weekday, long: `${weekday} ${d} ${mon} ${y}`, short: `${weekday.slice(0, 3)} ${d} ${mon}` };
}

export function sampleDate(now = new Date()): SampleDate {
  const t = cairoToday(now);
  const day = new Date(Date.UTC(t.y, t.m, t.d));
  do day.setUTCDate(day.getUTCDate() - 1);
  while (day.getUTCDay() === 5);
  return describe(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate());
}

export const SITE = "Tower B, New Cairo";
export const COMPANY = "Sample company";
export const ENGINEER = "Eng. Hany";
export const SENT = "17:42";
export const WEATHER = "Clear; strong wind from 11:00.";

export const TRADES = [
  { id: "steel", label: "Steel fixers", n: 8 },
  { id: "carp", label: "Carpenters", n: 6 },
  { id: "mason", label: "Masons", n: 7 },
  { id: "lab", label: "Labourers", n: 5 },
] as const;

export const EQUIPMENT = [
  { id: "crane", label: "Tower crane" },
  { id: "pump", label: "Concrete pump" },
] as const;

export const WORK = ["Blockwork, level 7", "Slab formwork, level 8", "Rebar fixing, level 8"];
export const TOMORROW = "Pour slab, level 8, 07:00. Pump booked.";
export const PHOTOS = 11;

export const DELAYS = {
  crane: { what: "Tower crane stopped by wind", from: "11:00", to: "14:00" },
  test: "13:30 MEP pressure test failed, level 3 riser",
};

/** Minutes after midnight. */
export const toMin = (hhmm: string) => {
  const [h = 0, m = 0] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
export const fmt = (min: number) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

/** The day times (B2), as the ruler ticks name them (COPY 6). */
export const DAY_TIMES = [
  { t: "07:10", name: "Report opened" },
  { t: "10:20", name: "People and equipment" },
  { t: "11:00", name: "Crane stopped" },
  { t: "13:30", name: "Test failed" },
  { t: "14:00", name: "Crane working" },
  { t: "17:42", name: "Sent" },
] as const;

export type WallDay = { y: number; m: number; d: number };

/** Tower B's working days, June 2026 up to the sample date, grouped by month (one row per month). */
export function wallMonths(last: SampleDate) {
  const months: { label: string; days: WallDay[] }[] = [];
  const day = new Date(Date.UTC(2026, 5, 1));
  const end = Date.UTC(last.y, last.m, last.d);
  while (day.getTime() <= end) {
    if (day.getUTCDay() !== 5) {
      const m = day.getUTCMonth();
      const label = MONTHS[m]!.slice(0, 3);
      let row = months[months.length - 1];
      if (!row || row.label !== label) {
        row = { label, days: [] };
        months.push(row);
      }
      row.days.push({ y: day.getUTCFullYear(), m, d: day.getUTCDate() });
    }
    day.setUTCDate(day.getUTCDate() + 1);
  }
  return months;
}

export const monthName = (m: number) => MONTHS[m]!;

/** The one invented missed day on the sample record: no report was sent from Tower B on Thursday 15 October. */
export const isMissed = (d: WallDay) => d.y === 2026 && d.m === 9 && d.d === 15;
