// Lab A's query flags, in one place: the server page parses them for the first render, the tuning toolbar
// lists them and writes them back to the URL. Each flag's default is left out of the URL.
export type FlagDef = {
  k: FlagKey;
  name: string;
  line: string;
  opts: readonly (readonly [value: string, label: string])[];
  def: string;
};

export const FLAG_KEYS = ["t1", "t5", "t7", "t8", "plate", "t10", "confirm", "tune"] as const;
export type FlagKey = (typeof FLAG_KEYS)[number];
export type Flags = Record<FlagKey, string>;

export const FLAGS: readonly FlagDef[] = [
  { k: "t1", name: "T1 Hero", line: "What leads the first screen: the PDF, or the block beside it.", opts: [["a", "PDF leads"], ["b", "Block leads"]], def: "a" },
  { k: "t5", name: "T5 Sent moment", line: "How big the moment is when the sample report is sent in K-02.", opts: [["small", "Small"], ["middle", "Middle"], ["large", "Large"]], def: "middle" },
  { k: "t7", name: "T7 Headline type", line: "The face of the headlines.", opts: [["a", "Plex Sans"], ["b", "Plex Serif"], ["c", "Zilla Slab"]], def: "a" },
  { k: "t8", name: "T8 Human art", line: "Founders' hand, trade line studies, both or neither.", opts: [["none", "None"], ["a", "Hand"], ["b", "Trades"], ["c", "Both"]], def: "none" },
  { k: "plate", name: "Archival plates", line: "The Breitner and Lachaise artworks.", opts: [["on", "On"], ["off", "Off"]], def: "on" },
  { k: "t10", name: "T10 Sleeping block", line: "The drowsy block at the end of the footer wall.", opts: [["on", "On"], ["off", "Off"]], def: "on" },
  { k: "confirm", name: "Remind button", line: "A working Remind button on the owner's evening.", opts: [["off", "Off"], ["remind", "On"]], def: "off" },
  { k: "tune", name: "Team panel", line: "Sliders for leader weight, course height and lay timing.", opts: [["off", "Off"], ["on", "On"]], def: "off" },
];

const DEF = Object.fromEntries(FLAGS.map((f) => [f.k, f])) as Record<FlagKey, FlagDef>;

export const DEFAULTS = Object.fromEntries(FLAGS.map((f) => [f.k, f.def])) as Flags;

type Raw = string | string[] | null | undefined;
const one = (v: Raw) => (Array.isArray(v) ? v[0] : (v ?? undefined));

/** One flag from its raw query value. `?tune` is on by its presence alone. */
export function parseFlag(k: FlagKey, raw: Raw): string {
  const v = one(raw);
  if (k === "tune") return v === undefined ? "off" : "on";
  return DEF[k].opts.some(([x]) => x === v) ? v! : DEF[k].def;
}

export function parseFlags(get: (k: FlagKey) => Raw): Flags {
  return Object.fromEntries(FLAG_KEYS.map((k) => [k, parseFlag(k, get(k))])) as Flags;
}

/** The query value to write for a flag, or null to drop it from the URL. */
export function queryValue(k: FlagKey, v: string): string | null {
  if (v === DEF[k].def) return null;
  return k === "tune" ? "" : v;
}
