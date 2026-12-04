// Lab A's query parameters, in one place: the server page parses them for the first render, the Tune panel
// (tune-panel.tsx, on DialKit) shows them and writes them back to the URL. Defaults are left out of the URL.
// Flags are the taste calls (a pick between named variants); knobs are design numbers, tuned with a slider.

export const FLAG_KEYS = ["t1", "t5", "t7", "t8", "plate", "t10", "confirm"] as const;
export type FlagKey = (typeof FLAG_KEYS)[number];
export type Flags = Record<FlagKey, string>;

export type FlagDef = {
  k: FlagKey;
  /** The control's label in the panel. */
  name: string;
  opts: readonly (readonly [value: string, label: string])[];
  def: string;
};

// A flag whose options are labelled "Off" and "On" is drawn as DialKit's Off/On toggle; the rest are selects.
export const FLAGS: readonly FlagDef[] = [
  { k: "t1", name: "T1 hero", opts: [["a", "PDF leads"], ["b", "Block leads"]], def: "a" },
  { k: "t5", name: "T5 sent moment", opts: [["small", "Small"], ["middle", "Middle"], ["large", "Large"]], def: "middle" },
  { k: "confirm", name: "Remind button", opts: [["off", "Off"], ["remind", "On"]], def: "off" },
  { k: "t10", name: "T10 sleeping block", opts: [["off", "Off"], ["on", "On"]], def: "on" },
  { k: "t7", name: "T7 headline type", opts: [["a", "Plex Sans"], ["b", "Plex Serif"], ["c", "Zilla Slab"]], def: "a" },
  { k: "t8", name: "T8 human art", opts: [["none", "None"], ["a", "Hand"], ["b", "Trades"], ["c", "Both"]], def: "none" },
  { k: "plate", name: "Archival plates", opts: [["off", "Off"], ["on", "On"]], def: "on" },
];

export const KNOB_KEYS = ["course", "leader", "drop", "lay", "sent", "strip", "pull", "tilt"] as const;
export type KnobKey = (typeof KNOB_KEYS)[number];
export type Knobs = Record<KnobKey, number>;

export type KnobDef = { k: KnobKey; name: string; def: number; min: number; max: number; step: number };

// The design numbers worth tuning. Each one is read live by the page (see LabRoot in flags.tsx).
export const KNOBS: readonly KnobDef[] = [
  // Hero: the wall's course height sets the size of every unit and of the awake block that sits on it.
  { k: "course", name: "Course height", def: 20, min: 14, max: 28, step: 1 },
  { k: "leader", name: "Leader weight", def: 1, min: 0.5, max: 2.5, step: 0.25 },
  { k: "drop", name: "Lay drop", def: 16, min: 0, max: 40, step: 2 },
  { k: "lay", name: "Lay duration", def: 420, min: 200, max: 900, step: 20 },
  // Moments: how fast the Sent sequence in K-02 plays (seal, merge, hop, burst, line); 2 is twice as fast.
  { k: "sent", name: "Sent speed", def: 1, min: 0.5, max: 2, step: 0.05 },
  // Product preview: the K-02 strips' stagger and how far the open one slides out; the evening stack's tilt.
  { k: "strip", name: "Strip step", def: 6, min: 0, max: 16, step: 1 },
  { k: "pull", name: "Strip pull", def: 28, min: 0, max: 60, step: 2 },
  { k: "tilt", name: "Evening tilt", def: 1.5, min: 0, max: 6, step: 0.25 },
];

const FLAG = Object.fromEntries(FLAGS.map((f) => [f.k, f])) as Record<FlagKey, FlagDef>;
const KNOB = Object.fromEntries(KNOBS.map((d) => [d.k, d])) as Record<KnobKey, KnobDef>;

export const DEFAULTS = Object.fromEntries(FLAGS.map((f) => [f.k, f.def])) as Flags;
export const KNOB_DEFAULTS = Object.fromEntries(KNOBS.map((d) => [d.k, d.def])) as Knobs;

export type LabState = { flags: Flags; knobs: Knobs };
export const DEFAULT_STATE: LabState = { flags: DEFAULTS, knobs: KNOB_DEFAULTS };

type Raw = string | string[] | null | undefined;
const one = (v: Raw) => (Array.isArray(v) ? v[0] : (v ?? undefined));

/** One flag from its raw query value; anything unknown falls back to the default. */
export function parseFlag(k: FlagKey, raw: Raw): string {
  const v = one(raw);
  return FLAG[k].opts.some(([x]) => x === v) ? v! : FLAG[k].def;
}

/** A knob value kept in range and on its step, so a hand-typed URL can't push the page past what was designed. */
export function clampKnob(k: KnobKey, n: number): number {
  const d = KNOB[k];
  if (!Number.isFinite(n)) return d.def;
  const snapped = Math.round((n - d.min) / d.step) * d.step + d.min;
  return Number(Math.min(d.max, Math.max(d.min, snapped)).toFixed(4));
}

export function parseKnob(k: KnobKey, raw: Raw): number {
  const v = one(raw);
  return v === undefined || v.trim() === "" ? KNOB[k].def : clampKnob(k, Number(v));
}

export function parseState(get: (k: string) => Raw): LabState {
  return {
    flags: Object.fromEntries(FLAG_KEYS.map((k) => [k, parseFlag(k, get(k))])) as Flags,
    knobs: Object.fromEntries(KNOB_KEYS.map((k) => [k, parseKnob(k, get(k))])) as Knobs,
  };
}

/** The query value to write for a flag or knob, or null to drop it from the URL. */
export const flagQuery = (k: FlagKey, v: string) => (v === FLAG[k].def ? null : v);
export const knobQuery = (k: KnobKey, n: number) => (n === KNOB[k].def ? null : String(n));

export const sameState = (a: LabState, b: LabState) =>
  FLAG_KEYS.every((k) => a.flags[k] === b.flags[k]) && KNOB_KEYS.every((k) => a.knobs[k] === b.knobs[k]);
