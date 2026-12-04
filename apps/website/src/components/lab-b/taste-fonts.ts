// Faces used only by the T7 and T8 mocks. Not preloaded, so the default page pays nothing for them.
// Plex Serif and Zilla Slab (a slab display cut) are the two other options in Omar's T7 call;
// Caveat stands in for the founders' own handwriting (T8) until it is captured.
import { Caveat, IBM_Plex_Serif, Zilla_Slab } from "next/font/google";

export const plexSerif = IBM_Plex_Serif({ subsets: ["latin"], weight: ["500"], variable: "--lb-serif", display: "swap", preload: false });
export const zillaSlab = Zilla_Slab({ subsets: ["latin"], weight: ["600"], variable: "--lb-slab", display: "swap", preload: false });
export const caveat = Caveat({ subsets: ["latin"], weight: ["500"], variable: "--lb-hand", display: "swap", preload: false });
