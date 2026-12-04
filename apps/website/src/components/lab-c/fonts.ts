// Faces for the taste-call mocks only (?t7 and ?t8). Not preloaded: a face downloads only when its option is on.
import { Caveat, IBM_Plex_Serif, Zilla_Slab } from "next/font/google";

// T7 option: Plex Serif for every headline.
export const plexSerif = IBM_Plex_Serif({ subsets: ["latin"], weight: ["500", "600"], variable: "--lc-serif", display: "swap", preload: false });

// T7 option: a slab display cut for the H1 and the close only.
export const slab = Zilla_Slab({ subsets: ["latin"], weight: ["600", "700"], variable: "--lc-slab", display: "swap", preload: false });

// T8 option A stand-in: a hand face where the founders' real handwriting would go. Placeholder until scanned.
export const hand = Caveat({ subsets: ["latin"], weight: ["500", "600"], variable: "--lc-hand", display: "swap", preload: false });

export const labFontVariables = [plexSerif, slab, hand].map((f) => f.variable).join(" ");
