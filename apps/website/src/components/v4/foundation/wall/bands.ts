// The band table (PAGE.md 4): the one place course counts live. Every section that has a wall ends on a band one
// course taller than the last: 2, 3, 4, 5, 6, then 7 at the close. The record's month wall is not a band; it is
// <MonthWall> in the sites package, built on wall.ts.

export type BandId = "hero" | "who" | "report" | "evening" | "owner" | "close" | "footer";

export type TodayMode =
  /** No today's unit (the footer). */
  | "none"
  /** Laid with the course, last. */
  | "laid"
  /** Built at first paint; today's unit is lowered once on load (the hero). */
  | "lowered"
  /** The slot waits empty until useWall().fill(id) (Send in Try it, Remind in the owner's section). */
  | "waiting";

export type Band = {
  id: BandId;
  courses: number;
  /** true: the top course is laid as the band arrives. false: built at first paint. */
  lay: boolean;
  today: TodayMode;
  /** "full": the top course runs the whole width. "to-today": it stops at today's unit (the close) and tomorrow's
   *  string line runs on past it. */
  top: "full" | "to-today";
  /** Where today's unit goes: px from the viewport's centre line (positive is right), per scale. The unit whose
   *  face covers that x is today's. Sections may override with <WallBand slot>. */
  slot: { desktop: number; phone: number };
};

export const BANDS: Record<BandId, Band> = {
  // The PDF stands on it; today's unit is the one under the PDF's foot.
  hero: { id: "hero", courses: 2, lay: false, today: "lowered", top: "full", slot: { desktop: 380, phone: 60 } },
  who: { id: "who", courses: 3, lay: true, today: "laid", top: "full", slot: { desktop: 470, phone: 120 } },
  // Under the day's course; the Closer lays today's unit at Send.
  report: { id: "report", courses: 4, lay: true, today: "waiting", top: "full", slot: { desktop: 120, phone: 40 } },
  evening: { id: "evening", courses: 5, lay: true, today: "laid", top: "full", slot: { desktop: 330, phone: 110 } },
  // Beside the Chaser, just left of the K-02 sheet; filled at Remind (18:52).
  owner: { id: "owner", courses: 6, lay: true, today: "waiting", top: "full", slot: { desktop: -150, phone: -60 } },
  // Finished, with tomorrow's string line; today's unit under the Closer.
  close: { id: "close", courses: 7, lay: false, today: "laid", top: "to-today", slot: { desktop: 200, phone: 90 } },
  // One course under the wordmark, static.
  footer: { id: "footer", courses: 1, lay: false, today: "none", top: "full", slot: { desktop: 0, phone: 0 } },
};

/** The bands in page order, for the wall audit (PAGE.md 8): they must grow 2, 3, 4, 5, 6, 7. */
export const BAND_ORDER: readonly BandId[] = ["hero", "who", "report", "evening", "owner", "close"];
