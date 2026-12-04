// Memory for this visit (CREW-LIFE.md 8.10): sessionStorage, key k-crew, every read and write in try/catch. With
// storage blocked everything works and nothing is remembered. Nothing leaves the browser.
type Memory = { v: 1; invited?: boolean; sentBig?: boolean };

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

export const memory = {
  get: (k: "invited" | "sentBig") => !!read()[k],
  set(k: "invited" | "sentBig") {
    const m = read();
    m[k] = true;
    try {
      sessionStorage.setItem(KEY, JSON.stringify(m));
    } catch {
      /* storage blocked: remembered for this page only */
    }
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
