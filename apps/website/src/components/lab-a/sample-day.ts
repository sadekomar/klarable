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

/** Owner view at 18:30 (B2). Sites in the order the panel lists them; Maadi has not sent yet. */
export const OWNER_SITES = [
  { key: "tower", name: "Tower B, New Cairo", sent: 17 * 60 + 42, people: 26 },
  { key: "villa", name: "Villa 12, Sheikh Zayed", sent: 16 * 60 + 58, people: 14 },
  { key: "warehouse", name: "Warehouse 3, Sokhna", sent: 17 * 60 + 15, people: 19 },
  { key: "office", name: "Office block, Obour", sent: 17 * 60 + 30, people: 22 },
  { key: "clinic", name: "Clinic fit-out, Maadi", sent: null, people: 9 },
] as const;
export const OWNER_AT = 18 * 60 + 30;
export const CLINIC_SENT = 18 * 60 + 52;

// ---- The sun over New Cairo (NOAA solar position equations), for sheet K-03. ----
// 30.03 N, 31.47 E, Africa/Cairo at UTC+2 in December (no daylight saving then). Computed for the sample date
// at build, every 5 minutes, so the sunrise and sunset move with the date. Never typed in.
const LAT = 30.03, LON = 31.47, TZ = 2;
const rad = (d: number) => (d * Math.PI) / 180, deg = (r: number) => (r * 180) / Math.PI;

function solarTerms(jd: number) {
  const t = (jd - 2451545) / 36525;
  const L0 = (280.46646 + t * (36000.76983 + t * 0.0003032)) % 360;
  const M = 357.52911 + t * (35999.05029 - 0.0001537 * t);
  const e = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
  const C = Math.sin(rad(M)) * (1.914602 - t * (0.004817 + 0.000014 * t)) + Math.sin(rad(2 * M)) * (0.019993 - 0.000101 * t) + Math.sin(rad(3 * M)) * 0.000289;
  const omega = 125.04 - 1934.136 * t;
  const lambda = L0 + C - 0.00569 - 0.00478 * Math.sin(rad(omega));
  const eps0 = 23 + (26 + (21.448 - t * (46.815 + t * (0.00059 - t * 0.001813))) / 60) / 60;
  const eps = eps0 + 0.00256 * Math.cos(rad(omega));
  const decl = deg(Math.asin(Math.sin(rad(eps)) * Math.sin(rad(lambda))));
  const y = Math.tan(rad(eps / 2)) ** 2;
  const eot = 4 * deg(y * Math.sin(2 * rad(L0)) - 2 * e * Math.sin(rad(M)) + 4 * e * y * Math.sin(rad(M)) * Math.cos(2 * rad(L0)) - 0.5 * y * y * Math.sin(4 * rad(L0)) - 1.25 * e * e * Math.sin(2 * rad(M)));
  return { decl, eot };
}

export type SunPoint = { at: number; el: number; az: number };
export type SunDay = { rise: number; set: number; points: SunPoint[] };

export function sunDay(dateT: number, from = 6 * 60, to = 18 * 60): SunDay {
  const jd0 = dateT / DAY_MS + 2440587.5; // Julian day at 00:00 UTC of the date
  const at = (min: number) => {
    const { decl, eot } = solarTerms(jd0 + (min - TZ * 60) / 1440);
    let ha = ((min + eot + 4 * LON - 60 * TZ) / 4) - 180;
    if (ha < -180) ha += 360;
    const zen = deg(Math.acos(Math.sin(rad(LAT)) * Math.sin(rad(decl)) + Math.cos(rad(LAT)) * Math.cos(rad(decl)) * Math.cos(rad(ha))));
    const a = deg(Math.acos(Math.max(-1, Math.min(1, (Math.sin(rad(LAT)) * Math.cos(rad(zen)) - Math.sin(rad(decl))) / (Math.cos(rad(LAT)) * Math.sin(rad(zen)))))));
    const az = ha > 0 ? (a + 180) % 360 : (540 - a) % 360;
    return { at: min, el: +(90 - zen).toFixed(2), az: +az.toFixed(2), decl, eot };
  };
  const noon = at(12 * 60);
  const ha0 = deg(Math.acos(Math.cos(rad(90.833)) / (Math.cos(rad(LAT)) * Math.cos(rad(noon.decl))) - Math.tan(rad(LAT)) * Math.tan(rad(noon.decl))));
  const solarNoon = 720 - 4 * LON - noon.eot + TZ * 60;
  const points: SunPoint[] = [];
  for (let m = from; m <= to; m += 5) { const p = at(m); points.push({ at: m, el: p.el, az: p.az }); }
  return { rise: Math.round(solarNoon - ha0 * 4), set: Math.round(solarNoon + ha0 * 4), points };
}
