// One in-memory sample report shared by Try it (writes), the stack in How it works, the record's 2026 card and the
// owner panel (read). PAGE.md 10.3. Lives in memory only: nothing leaves the page, and a reload starts from the
// sample. The server snapshot is START, so server HTML and first paint agree. This module is pure (server
// components such as PdfPage use lines()); the hook is in use-report.ts.
import { delays, equipment, hhmm, photos, sentAt, tomorrow, trades, weather, work } from "./sample-day";

export type PartKey = "manpower" | "equipment" | "delays" | "photos";
export const PART_ORDER: readonly PartKey[] = ["manpower", "equipment", "delays", "photos"];

export type PartValues = {
  /** Head count per trade, in `trades` order. */
  manpower: number[];
  /** On site or not, in `equipment` order. */
  equipment: boolean[];
  /** The wind stop; the 13:30 failed test is always in the report. Minutes after midnight. */
  delays: { wind: boolean; from: number; to: number };
  /** How many of the 11 drawn photos are attached. */
  photos: number;
};

export type Part<K extends PartKey> = { value: PartValues[K]; added: boolean };
export type Report = {
  /** Ordered: manpower, equipment, delays, photos. */
  parts: { [K in PartKey]: Part<K> };
  sent: null | typeof sentAt;
};

const VALUES: PartValues = {
  manpower: trades.map((t) => t.count),
  equipment: equipment.map(() => true),
  delays: { wind: true, from: delays.wind.from, to: delays.wind.to },
  photos: photos.count,
};

/** Try it's first paint (INTERACTIVE.md 4.1, S0): Manpower and Equipment added, Delays and Photos not, not sent. */
export const START: Report = {
  parts: {
    manpower: { value: VALUES.manpower, added: true },
    equipment: { value: VALUES.equipment, added: true },
    delays: { value: VALUES.delays, added: false },
    photos: { value: VALUES.photos, added: false },
  },
  sent: null,
};

/** The finished sample report, as sent at 17:42 (the hero's PDF, the record card). */
export const SAMPLE_REPORT: Report = {
  parts: {
    manpower: { value: VALUES.manpower, added: true },
    equipment: { value: VALUES.equipment, added: true },
    delays: { value: VALUES.delays, added: true },
    photos: { value: VALUES.photos, added: true },
  },
  sent: sentAt,
};

// ---- Derived lines (what the PDF and the cards print) ----

export const onSiteOf = (r: Report) => r.parts.manpower.value.reduce((a, b) => a + b, 0);
export const equipmentOn = (r: Report) => equipment.filter((_, i) => r.parts.equipment.value[i]);
export const photoCountOf = (r: Report) => r.parts.photos.value;
export const weatherLine = (r: Report) => (r.parts.delays.value.wind ? `Clear; strong wind from ${hhmm(r.parts.delays.value.from)}.` : weather.clear);
export const windLine = (r: Report) => `${delays.wind.what}, ${hhmm(r.parts.delays.value.from)} to ${hhmm(r.parts.delays.value.to)}`;
export const testLine = () => `${hhmm(delays.test.at)} ${delays.test.what}`;
export const tomorrowLine = () => `${tomorrow.what}, ${hhmm(tomorrow.at)}. ${tomorrow.pump}`;

export type Line = { main: string; sub?: string };

/** The report's seven rows in PDF order: weather, manpower, equipment, work done, delays, photos, tomorrow. */
export function lines(r: Report): Line[] {
  const eq = equipmentOn(r);
  const wind = r.parts.delays.value.wind;
  return [
    { main: weatherLine(r) },
    { main: `${onSiteOf(r)} on site`, sub: trades.map((t, i) => `${t.label} ${r.parts.manpower.value[i]}`).join(" · ") },
    { main: eq.length ? eq.join(" · ") : "No machines on site" },
    { main: work[0], sub: work.slice(1).join(" · ") },
    wind ? { main: windLine(r), sub: testLine() } : { main: testLine() },
    { main: String(photoCountOf(r)) },
    { main: tomorrowLine() },
  ];
}

// ---- The store ----

let state: Report = START;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());
const set = (next: Report) => {
  state = next;
  emit();
};

export const reportStore = {
  get: (): Report => state,
  /** Change a part's value (an edit on the phone). Does not add it. */
  setPart<K extends PartKey>(part: K, value: PartValues[K]) {
    set({ ...state, parts: { ...state.parts, [part]: { ...state.parts[part], value } } });
  },
  /** "Add to report" on a part. */
  addPart(part: PartKey) {
    set({ ...state, parts: { ...state.parts, [part]: { ...state.parts[part], added: true } } });
  },
  /** "Send as Eng. Hany": unadded parts are added, and the report is sent at 17:42. */
  send() {
    const parts = { ...state.parts };
    for (const k of PART_ORDER) (parts[k] as Part<PartKey>) = { ...parts[k], added: true };
    set({ parts, sent: sentAt });
  },
  /** "Start again". */
  reset() {
    set(START);
  },
  subscribe(fn: () => void) {
    subs.add(fn);
    return () => {
      subs.delete(fn);
    };
  },
};
