// Omar's taste calls (STRATEGY.md 13.1, DIRECTIONS.md B8) as query params, so each option is the real page.
// Defaults are the build defaults: product leads, middle Sent moment, Plex Sans 600, archival plates, block kept.

type Params = Record<string, string | string[] | undefined>;

export type Taste = {
  /** T1 hero: a = the PDF leads, one small block on the wall; b = the block big and alive beside the product. */
  t1: "a" | "b";
  /** T5 the Sent moment in Try it. */
  t5: "small" | "middle" | "large";
  /** T7 headline face for the H1 and the close only: a = Plex Sans 600, b = Plex Serif 500, c = a slab display cut. */
  t7: "a" | "b" | "c";
  /** T8 the human layer: plate = archival paintings only; hand = founders' handwriting; drawn = trade drawings; both. */
  t8: "plate" | "hand" | "drawn" | "both";
  /** T10 the sleeping block at the close. */
  t10: "on" | "off";
  /** Direction B's own call: what stands behind the hero PDF. */
  art: "painting" | "photo" | "none";
};

/** Every option per call, in the order the tuning toolbar (tune.tsx) shows them. */
export const TASTE_OPTIONS = {
  t1: ["a", "b"],
  t5: ["small", "middle", "large"],
  t7: ["a", "b", "c"],
  t8: ["plate", "hand", "drawn", "both"],
  t10: ["on", "off"],
  art: ["painting", "photo", "none"],
} as const satisfies { [K in keyof Taste]: readonly Taste[K][] };

export type TasteKey = keyof Taste;

export const TASTE_DEFAULTS: Taste = {
  t1: "a",
  t5: "middle",
  t7: "a",
  t8: "plate",
  t10: "on",
  art: "painting",
};

const pick = <T extends string>(v: string | string[] | undefined, opts: readonly T[], fallback: T): T => {
  const s = Array.isArray(v) ? v[0] : v;
  return opts.includes(s as T) ? (s as T) : fallback;
};

export function readTaste(sp: Params): Taste {
  return {
    t1: pick(sp.t1, TASTE_OPTIONS.t1, TASTE_DEFAULTS.t1),
    t5: pick(sp.t5, TASTE_OPTIONS.t5, TASTE_DEFAULTS.t5),
    t7: pick(sp.t7, TASTE_OPTIONS.t7, TASTE_DEFAULTS.t7),
    t8: pick(sp.t8, TASTE_OPTIONS.t8, TASTE_DEFAULTS.t8),
    t10: pick(sp.t10, TASTE_OPTIONS.t10, TASTE_DEFAULTS.t10),
    art: pick(sp.art, TASTE_OPTIONS.art, TASTE_DEFAULTS.art),
  };
}

export const hasHand = (t: Taste) => t.t8 === "hand" || t.t8 === "both";
export const hasDrawn = (t: Taste) => t.t8 === "drawn" || t.t8 === "both";
