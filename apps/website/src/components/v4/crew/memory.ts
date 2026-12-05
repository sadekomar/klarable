// Memory for this visit (CREW-LIFE.md 8.10): sessionStorage, key k-crew, every read and write in try/catch. With
// storage blocked everything works and nothing is remembered. Nothing leaves the browser.
import type { CrewKind } from "./types";

type Memory = { v: 1; invited?: boolean; sentBig?: boolean; pets?: Partial<Record<CrewKind, number>> };

const KEY = "k-crew";
let cache: Memory | null = null;

function read(): Memory {
  if (cache) return cache;
  try {
    const raw = sessionStorage.getItem(KEY);
    const m = raw ? (JSON.parse(raw) as Memory) : null;
    cache = m && m.v === 1 ? m : { v: 1 };
  } catch {
    cache = { v: 1 };
  }
  return cache;
}

function write(m: Memory) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(m));
  } catch {
    /* storage blocked: remembered for this page only */
  }
}

export const memory = {
  get: (k: "invited" | "sentBig") => !!read()[k],
  set(k: "invited" | "sentBig") {
    const m = read();
    m[k] = true;
    write(m);
  },
  /** ms of petting, by member: the one petted most is the one that greets you at the close. */
  petted(k: CrewKind, ms: number) {
    const m = read();
    m.pets = { ...m.pets, [k]: Math.round((m.pets?.[k] ?? 0) + ms) };
    write(m);
  },
  /** The member petted most this visit (at least 1.5 s in all), or null. */
  favourite(): CrewKind | null {
    const p = read().pets ?? {};
    let best: CrewKind | null = null;
    let bm = 1500;
    for (const [k, v] of Object.entries(p) as [CrewKind, number][]) if (v > bm) [best, bm] = [k, v];
    return best;
  },
  /** For the playground: forget this visit. */
  clear() {
    cache = { v: 1 };
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      /* nothing to clear */
    }
  },
};
