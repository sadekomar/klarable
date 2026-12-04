// Lab B sample day. Values from DIRECTIONS.md B2 and COPY.md; all invented, labelled "Sample company".
// The date is the last completed Egyptian working day (Saturday to Thursday) before now in Africa/Cairo.

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] as const;

/** A calendar date with no time zone (UTC midnight used only as a container). */
export type Day = { y: number; m: number; d: number; wd: number };

function cairoToday(now: Date): Day {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return toDay(new Date(Date.UTC(get("year"), get("month") - 1, get("day"))));
}

function toDay(dt: Date): Day {
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth(), d: dt.getUTCDate(), wd: dt.getUTCDay() };
}

function addDays(day: Day, n: number): Day {
  return toDay(new Date(Date.UTC(day.y, day.m, day.d + n)));
}

/** Last finished working day before today in Cairo: never today, never a Friday. */
export function sampleDate(now = new Date()): Day {
  let day = addDays(cairoToday(now), -1);
  while (day.wd === 5) day = addDays(day, -1);
  return day;
}

export const fmtLong = (d: Day) => `${WEEKDAYS[d.wd]} ${d.d} ${MONTHS[d.m]} ${d.y}`;
export const fmtShort = (d: Day) => `${WEEKDAYS[d.wd]!.slice(0, 3)} ${d.d} ${MONTHS[d.m]}`;
export const fmtMid = (d: Day) => `${WEEKDAYS[d.wd]} ${d.d} ${MONTHS[d.m]}`;

export type Course = { month: string; monthLong: string; days: Day[] };

/** Tower B's wall: one unit per working day from 1 March 2026 up to the sample date, one course per month. */
export function wallCourses(last: Day): Course[] {
  const out: Course[] = [];
  let day: Day = toDay(new Date(Date.UTC(2026, 2, 1)));
  const end = Date.UTC(last.y, last.m, last.d);
  while (Date.UTC(day.y, day.m, day.d) <= end) {
    if (day.wd !== 5) {
      const key = MONTHS[day.m]!;
      let c = out[out.length - 1];
      if (!c || c.month !== key) {
        c = { month: key, monthLong: MONTHS_LONG[day.m]!, days: [] };
        out.push(c);
      }
      c.days.push(day);
    }
    day = addDays(day, 1);
  }
  return out;
}

export const SAMPLE = {
  company: "Sample company",
  site: "Tower B, New Cairo",
  engineer: "Eng. Hany",
  sent: "17:42",
  weather: "Clear; strong wind from 11:00.",
  trades: [
    { key: "steel", label: "Steel fixers", n: 8 },
    { key: "carp", label: "Carpenters", n: 6 },
    { key: "mason", label: "Masons", n: 7 },
    { key: "lab", label: "Labourers", n: 5 },
  ],
  equipment: ["Tower crane", "Concrete pump"],
  work: ["Blockwork, level 7", "Slab formwork, level 8", "Rebar fixing, level 8"],
  delay: { what: "Tower crane stopped by wind", from: 11 * 60, to: 14 * 60 },
  test: "13:30 MEP pressure test failed, level 3 riser",
  photos: 11,
  tomorrow: "Pour slab, level 8, 07:00. Pump booked.",
} as const;

/** The day's times (COPY.md 6 and B2). Minutes after midnight. */
export const DAY_TIMES = [
  { t: 7 * 60 + 10, label: "Report opened" },
  { t: 10 * 60 + 20, label: "People and equipment" },
  { t: 11 * 60, label: "Crane stopped" },
  { t: 13 * 60 + 30, label: "Test failed" },
  { t: 14 * 60, label: "Crane working" },
  { t: 17 * 60 + 42, label: "Sent" },
] as const;

export const hhmm = (min: number) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

export function pdfLabel(d: Day) {
  return `Sample daily report for Tower B, New Cairo, ${fmtLong(d)}: 26 people on site, tower crane stopped by wind from 11:00 to 14:00, sent by Eng. Hany at 17:42.`;
}
