// Omar's taste calls (STRATEGY 13.1, DIRECTIONS B8) and a few design knobs, as query params, so each option is the
// real prototype and a link carries it. Defaults are the build defaults and are left out of the URL; anything unknown
// falls back to them. The Tune panel (tune-panel.tsx, on DialKit) switches them live.
//   ?t1=a|b            hero: the product leads (a) or the block, big and alive, beside it (b)
//   ?t5=small|middle|large   the size of the Sent moment in Try it
//   ?t6=on|off         the record wall laid bottom up once (on) or already built (off)
//   ?t7=sans|serif|slab      headline type: Plex Sans 600, Plex Serif for every headline, a slab for H1 and close only
//   ?t8=plate|a|b|c    human art layer: archival plates only, founders' hand, ink drawings of the trades, or both
//   ?t10=on|off        the sleeping block at the close
// Knobs (numbers, see KNOBS): ?hero ?block ?joint ?stagger ?lay ?seal ?tilt, and ?send for the Send motion.

export const OPTIONS = {
  t1: ["a", "b"],
  t5: ["middle", "small", "large"],
  t6: ["on", "off"],
  t7: ["sans", "serif", "slab"],
  t8: ["plate", "a", "b", "c"],
  t10: ["on", "off"],
} as const;

type Options = typeof OPTIONS;
export type FlagKey = keyof Options;
export const FLAG_KEYS = Object.keys(OPTIONS) as FlagKey[];
export type Flags = { [K in FlagKey]: Options[K][number] };

/** The design knobs: [default, min, max, step]. Desktop sizes; phones scale them the way the build does. */
export const KNOBS = {
  hero: [168, 112, 240, 4], // px, the awake block beside the PDF with t1=b (96 px on phones at 168)
  block: [56, 40, 80, 1], // px, a unit's length in the hero and close walls (46 px on phones at 56)
  joint: [10, 4, 24, 1], // % of a course's height, the mortar joint of those walls
  stagger: [40, 0, 160, 5], // ms between courses as the record wall is laid
  lay: [360, 120, 1200, 20], // ms each course takes to drop into place
  seal: [100, 60, 160, 5], // % of the seal's built size
  tilt: [-6, -20, 20, 1], // deg, the seal's rotation
} as const satisfies Record<string, readonly [number, number, number, number]>;

export type KnobKey = keyof typeof KNOBS;
export const KNOB_KEYS = Object.keys(KNOBS) as KnobKey[];
export type Knobs = Record<KnobKey, number>;

/** The Send motion in Try it: the four laid units slide into one. An easing curve (the build's) or a spring. */
export type Send =
  | { type: "easing"; duration: number; ease: [number, number, number, number] }
  | { type: "spring"; visualDuration?: number; bounce?: number; stiffness?: number; damping?: number; mass?: number };
export const SEND_DEFAULT: Send = { type: "easing", duration: 0.36, ease: [0.65, 0, 0.25, 1] };

export type Tune = Flags & Knobs & { send: Send };

type Params = Record<string, string | string[] | undefined>;
const one = (raw: string | string[] | undefined) => (Array.isArray(raw) ? raw[0] : raw);
const round = (n: number, places = 3) => Number(n.toFixed(places));

/** ?send: "360,.65,0,.25,1" (ms, then a cubic-bezier), "s.3,.2" (visual duration in s, bounce) or "k100,10,1" (stiffness, damping, mass). */
export function parseSend(v: string | undefined): Send {
  if (!v) return SEND_DEFAULT;
  const nums = (s: string) => s.split(",").map(Number);
  const ok = (a: number[], n: number) => a.length === n && a.every(Number.isFinite);
  if (v.startsWith("s")) {
    const a = nums(v.slice(1));
    if (ok(a, 2) && a[0]! > 0 && a[0]! <= 3) return { type: "spring", visualDuration: a[0], bounce: Math.max(0, Math.min(1, a[1]!)) };
  } else if (v.startsWith("k")) {
    const a = nums(v.slice(1));
    if (ok(a, 3) && a.every((n) => n > 0)) return { type: "spring", stiffness: a[0], damping: a[1], mass: a[2] };
  } else {
    const a = nums(v);
    if (ok(a, 5) && a[0]! > 0 && a[0]! <= 3000) return { type: "easing", duration: a[0]! / 1000, ease: [a[1]!, a[2]!, a[3]!, a[4]!] };
  }
  return SEND_DEFAULT;
}

export function formatSend(s: Send): string {
  if (s.type === "easing") return [Math.round(s.duration * 1000), ...s.ease.map((n) => round(n))].join(",");
  if (s.stiffness !== undefined && s.visualDuration === undefined) return `k${[s.stiffness, s.damping ?? 10, s.mass ?? 1].map((n) => round(n, 2)).join(",")}`;
  return `s${round(s.visualDuration ?? 0.3)},${round(s.bounce ?? 0.2)}`;
}

export function readTune(params: Params): Tune {
  const flag = <K extends FlagKey>(k: K): Flags[K] => {
    const v = one(params[k]);
    const all = OPTIONS[k] as readonly string[];
    return (v && all.includes(v) ? v : all[0]) as Flags[K];
  };
  const knob = (k: KnobKey) => {
    const [def, min, max] = KNOBS[k];
    const raw = one(params[k]);
    const n = raw === undefined || raw === "" ? NaN : Number(raw);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : def;
  };
  return {
    t1: flag("t1"),
    t5: flag("t5"),
    t6: flag("t6"),
    t7: flag("t7"),
    t8: flag("t8"),
    t10: flag("t10"),
    hero: knob("hero"),
    block: knob("block"),
    joint: knob("joint"),
    stagger: knob("stagger"),
    lay: knob("lay"),
    seal: knob("seal"),
    tilt: knob("tilt"),
    send: parseSend(one(params.send)),
  };
}

/** The same, from the live URL (useSearchParams). */
export function readTuneFrom(sp: { get(key: string): string | null }): Tune {
  const keys = [...FLAG_KEYS, ...KNOB_KEYS, "send"];
  return readTune(Object.fromEntries(keys.map((k) => [k, sp.get(k) ?? undefined])));
}

export const DEFAULT_TUNE: Tune = readTune({});

/** Writes a tune into query params with defaults left out; other params (like ?confirm) are kept. */
export function writeTune(t: Tune, base: URLSearchParams): URLSearchParams {
  const next = new URLSearchParams(base);
  for (const k of FLAG_KEYS) {
    if (t[k] === DEFAULT_TUNE[k]) next.delete(k);
    else next.set(k, t[k]);
  }
  for (const k of KNOB_KEYS) {
    if (t[k] === DEFAULT_TUNE[k]) next.delete(k);
    else next.set(k, String(round(t[k], 2)));
  }
  const send = formatSend(t.send);
  if (send === formatSend(SEND_DEFAULT)) next.delete("send");
  else next.set("send", send);
  return next;
}

/** data-t1="b" and so on, on the lab root, so CSS can carry most of each option. */
export function tuneAttrs(t: Tune): Record<string, string> {
  return Object.fromEntries(FLAG_KEYS.map((k) => [`data-${k}`, t[k]]));
}
