// Lab A only: the faces Omar's taste calls compare. None is preloaded; each is used only when its flag is on.
// T7 headline type: Plex Serif, or a slab display cut (Zilla Slab) for the H1 and the close only.
// T8 handwriting: a pencil hand for the wall line, two hands standing in for the founders' scanned signatures.
import { Homemade_Apple, IBM_Plex_Serif, La_Belle_Aurore, Reenie_Beanie, Zilla_Slab } from "next/font/google";

export const plexSerif = IBM_Plex_Serif({ subsets: ["latin"], weight: ["600"], variable: "--la-serif", display: "swap", preload: false, fallback: ["Georgia", "serif"] });
export const zillaSlab = Zilla_Slab({ subsets: ["latin"], weight: ["600"], variable: "--la-slab", display: "swap", preload: false, fallback: ["Georgia", "serif"] });
export const pencil = Reenie_Beanie({ subsets: ["latin"], weight: ["400"], variable: "--la-pencil", display: "swap", preload: false, fallback: ["cursive"] });
export const signA = Homemade_Apple({ subsets: ["latin"], weight: ["400"], variable: "--la-sign-a", display: "swap", preload: false, fallback: ["cursive"] });
export const signB = La_Belle_Aurore({ subsets: ["latin"], weight: ["400"], variable: "--la-sign-b", display: "swap", preload: false, fallback: ["cursive"] });

export const labFontVars = [plexSerif, zillaSlab, pencil, signA, signB].map((f) => f.variable).join(" ");
