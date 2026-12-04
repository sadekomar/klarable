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

/** Every option per call, in the order the Tune panel (tune.tsx) shows them. */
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

/**
 * Design knobs: numbers the Tune panel shows as sliders. Each is a query param (omitted at its default) and a CSS
 * custom property on .lb, read by lab.css with the default as fallback, so a shared link paints right on the server.
 */
export const DIALS = {
  /** Hero PDF scale, from its bottom-left corner (computer hero). */
  pdf: { v: 1, min: 0.8, max: 1.2, step: 0.01, css: "--lb-pdf-scale", unit: "" },
  /** Hero PDF tilt in degrees (computer hero). */
  tilt: { v: 0, min: -6, max: 6, step: 0.5, css: "--lb-pdf-tilt", unit: "deg" },
  /** Hero stage height on a computer, px. */
  stage: { v: 424, min: 340, max: 540, step: 4, css: "--lb-stage-h", unit: "px" },
  /** Ink drying across the rows at Send, ms per row (rows start a tenth of it apart). */
  dry: { v: 300, min: 100, max: 1200, step: 10, css: "--lb-dry", unit: "ms" },
  /** Seal size, as a scale on every seal (hero, Try it, letter). */
  seal: { v: 1, min: 0.7, max: 1.4, step: 0.01, css: "--lb-seal", unit: "" },
  /** Motion time: multiplies the lab's lay, lift and move durations and the seal press. */
  pace: { v: 1, min: 0.5, max: 3, step: 0.05, css: "--lb-pace", unit: "" },
  /** Painting crop, vertical object-position on a computer, %. */
  crop: { v: 92, min: 0, max: 100, step: 1, css: "--lb-crop", unit: "%" },
  /** Painting crop on a phone, %. */
  cropm: { v: 40, min: 0, max: 100, step: 1, css: "--lb-crop-m", unit: "%" },
  /** How strongly the hero art shows over its paper ground (opacity). */
  paint: { v: 1, min: 0.2, max: 1, step: 0.01, css: "--lb-paint", unit: "" },
} as const satisfies Record<string, { v: number; min: number; max: number; step: number; css: `--${string}`; unit: string }>;

export type DialKey = keyof typeof DIALS;
export type Dials = Record<DialKey, number>;
export const DIAL_KEYS = Object.keys(DIALS) as DialKey[];

/** Snap to the dial's step and clamp to its range; anything unreadable is the default. */
export function snapDial(k: DialKey, n: number): number {
  const d = DIALS[k];
  if (!Number.isFinite(n)) return d.v;
  const s = Math.round((Math.min(d.max, Math.max(d.min, n)) - d.min) / d.step) * d.step + d.min;
  return Number(s.toFixed(4));
}

export function readDials(sp: Params): Dials {
  const out = {} as Dials;
  for (const k of DIAL_KEYS) {
    const raw = sp[k];
    const s = Array.isArray(raw) ? raw[0] : raw;
    out[k] = s === undefined || s === "" ? DIALS[k].v : snapDial(k, Number(s));
  }
  return out;
}

/** The CSS custom properties for every dial off its default (defaults come from lab.css fallbacks). */
export function dialStyle(d: Dials): Record<string, string> {
  const style: Record<string, string> = {};
  for (const k of DIAL_KEYS) if (d[k] !== DIALS[k].v) style[DIALS[k].css] = `${d[k]}${DIALS[k].unit}`;
  return style;
}
