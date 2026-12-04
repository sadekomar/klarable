// Omar's taste calls (STRATEGY 13.1, DIRECTIONS B8) as query params, so each option is the real prototype.
// Defaults are the build defaults; anything unknown falls back to them. The Tune pill (tune-bar.tsx) switches them live.
//   ?t1=a|b            hero: the product leads (a) or the block, big and alive, beside it (b)
//   ?t5=small|middle|large   the size of the Sent moment in Try it
//   ?t6=on|off         the record wall laid bottom up once (on) or already built (off)
//   ?t7=sans|serif|slab      headline type: Plex Sans 600, Plex Serif for every headline, a slab for H1 and close only
//   ?t8=plate|a|b|c    human art layer: archival plates only, founders' hand, ink drawings of the trades, or both
//   ?t10=on|off        the sleeping block at the close

export const OPTIONS = {
  t1: ["a", "b"],
  t5: ["middle", "small", "large"],
  t6: ["on", "off"],
  t7: ["sans", "serif", "slab"],
  t8: ["plate", "a", "b", "c"],
  t10: ["on", "off"],
} as const;

type Options = typeof OPTIONS;
export type TuneKey = keyof Options;
export const TUNE_KEYS = Object.keys(OPTIONS) as TuneKey[];
export type Tune = { [K in keyof Options]: Options[K][number] };

export function readTune(params: Record<string, string | string[] | undefined>): Tune {
  const pick = <K extends keyof Options>(k: K): Tune[K] => {
    const raw = params[k];
    const v = Array.isArray(raw) ? raw[0] : raw;
    const all = OPTIONS[k] as readonly string[];
    return (v && all.includes(v) ? v : all[0]) as Tune[K];
  };
  return { t1: pick("t1"), t5: pick("t5"), t6: pick("t6"), t7: pick("t7"), t8: pick("t8"), t10: pick("t10") };
}

/** The same, from the live URL (useSearchParams), so the toolbar can switch an option without a reload. */
export function readTuneFrom(sp: { get(key: string): string | null }): Tune {
  return readTune(Object.fromEntries(TUNE_KEYS.map((k) => [k, sp.get(k) ?? undefined])));
}

/** data-t1="b" and so on, on the lab root, so CSS can carry most of each option. */
export function tuneAttrs(t: Tune): Record<string, string> {
  return Object.fromEntries(Object.entries(t).map(([k, v]) => [`data-${k}`, v]));
}
