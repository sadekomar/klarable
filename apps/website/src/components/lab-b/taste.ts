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

const pick = <T extends string>(v: string | string[] | undefined, opts: readonly T[], fallback: T): T => {
  const s = Array.isArray(v) ? v[0] : v;
  return opts.includes(s as T) ? (s as T) : fallback;
};

export function readTaste(sp: Params): Taste {
  return {
    t1: pick(sp.t1, ["a", "b"], "a"),
    t5: pick(sp.t5, ["small", "middle", "large"], "middle"),
    t7: pick(sp.t7, ["a", "b", "c"], "a"),
    t8: pick(sp.t8, ["plate", "hand", "drawn", "both"], "plate"),
    t10: pick(sp.t10, ["on", "off"], "on"),
    art: pick(sp.art, ["painting", "photo", "none"], "painting"),
  };
}

export const hasHand = (t: Taste) => t.t8 === "hand" || t.t8 === "both";
export const hasDrawn = (t: Taste) => t.t8 === "drawn" || t.t8 === "both";
