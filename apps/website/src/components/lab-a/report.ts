"use client";

// One sample report shared by the page's islands. Sheet K-02 writes it as the reader edits; K-03 (the day),
// K-04 (the evening PDF) and K-05 (the owner's panel) read it, so the edit made at the top is what the owner
// reads at 18:30. Lives in memory only: nothing leaves the page, and a reload starts from the sample.
import { useSyncExternalStore } from "react";
import { DELAY, EQUIPMENT, PHOTOS, TEST_FAIL, TOMORROW, TRADES, WORK, hhmm } from "./sample-day";

export type Report = {
  wind: boolean; windFrom: number;
  trades: number[];
  equip: boolean[];
  work: boolean[];
  delayFrom: number; delayTo: number;
  photos: boolean[];
  pourAt: number; pump: boolean;
  edited: boolean;
};

export const START: Report = {
  wind: true, windFrom: DELAY.from,
  trades: TRADES.map((t) => t.count),
  equip: EQUIPMENT.map(() => true),
  work: WORK.map(() => true),
  delayFrom: DELAY.from, delayTo: DELAY.to,
  photos: Array.from({ length: PHOTOS }, () => true),
  pourAt: TOMORROW.at, pump: true,
  edited: false,
};

export type Line = { main: string; sub?: string };

export const onSite = (r: Report) => r.trades.reduce((a, b) => a + b, 0);
export const photoCount = (r: Report) => r.photos.filter(Boolean).length;
export const equipOn = (r: Report) => EQUIPMENT.filter((_, i) => r.equip[i]);
export const workOn = (r: Report) => WORK.filter((_, i) => r.work[i]);
export const delayLine = (r: Report) => `${DELAY.what}, ${hhmm(r.delayFrom)} to ${hhmm(r.delayTo)}`;
export const tomorrowLine = (r: Report) => `${TOMORROW.what}, ${hhmm(r.pourAt)}.${r.pump ? ` ${TOMORROW.pump}` : ""}`;

/** The report's seven lines, in PDF order. */
export function lines(r: Report): Line[] {
  const eq = equipOn(r), wk = workOn(r);
  const test = `${hhmm(TEST_FAIL.at)} ${TEST_FAIL.text}`;
  return [
    { main: r.wind ? `Clear; strong wind from ${hhmm(r.windFrom)}.` : "Clear." },
    { main: `${onSite(r)} on site`, sub: TRADES.map((t, i) => `${t.label} ${r.trades[i]}`).join(" · ") },
    { main: eq.length ? eq.join(" · ") : "No machines on site" },
    { main: wk.length ? wk[0]! : "Nothing recorded yet", sub: wk.length > 1 ? wk.slice(1).join(" · ") : undefined },
    // No wind, no crane stop: the delay line follows the weather.
    r.wind ? { main: delayLine(r), sub: test } : { main: test },
    { main: String(photoCount(r)) },
    { main: tomorrowLine(r) },
  ];
}

let state: Report = START;
const subs = new Set<() => void>();

export function setReport(next: Report | ((r: Report) => Report)) {
  state = typeof next === "function" ? next(state) : next;
  subs.forEach((f) => f());
}

const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };

export function useReport(): Report {
  return useSyncExternalStore(subscribe, () => state, () => START);
}
