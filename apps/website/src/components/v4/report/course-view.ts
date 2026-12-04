// The day's course as a pure view (INTERACTIVE.md 4.8): one function renders both the server still and the island,
// so server HTML and first paint agree. No React, no DOM.
import { PART_ORDER, type PartKey, type Report } from "../foundation";

/** Where the island is in its Send beat. "idle": the visitor is filling the report in. "sending": the unlaid parts
 *  lay and the four close up and set. "set": one light blue block, the crew celebrate. "done": today's unit is in
 *  the wall and the course shows four empty slots again (tomorrow). */
export type Phase = "idle" | "sending" | "set" | "done";

export type UnitView = { part: PartKey; laid: boolean; delayEdge: boolean };

export type CourseView = {
  units: UnitView[];
  /** the one light blue block after the set */
  set: boolean;
  /** the phone's clock */
  clock: string;
};

/** The phone's clock is the time the latest laid part was filled in; the delay hours are what the engineer typed. */
const CLOCK: Record<PartKey, number> = { manpower: 620, equipment: 620, delays: 660, photos: 810 };
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** `laid` is what the course shows (a part is laid when its "Add to report" lands), which can trail the store by a
 *  beat while a unit is being lowered. */
export function courseView(report: Report, laid: Record<PartKey, boolean>, phase: Phase): CourseView {
  const empty = phase === "done";
  const units = PART_ORDER.map((part) => ({
    part,
    laid: !empty && laid[part],
    delayEdge: part === "delays" && report.parts.delays.value.wind,
  }));
  const clock = report.sent ?? hhmm(Math.max(CLOCK.manpower, ...PART_ORDER.filter((p) => laid[p]).map((p) => CLOCK[p])));
  return { units, set: phase === "set", clock };
}

export const laidOf = (r: Report): Record<PartKey, boolean> => ({
  manpower: r.parts.manpower.added,
  equipment: r.parts.equipment.added,
  delays: r.parts.delays.added,
  photos: r.parts.photos.added,
});

/** Where each member stands (INTERACTIVE.md 4.1). "band": on the wall; a part: on top of that laid unit. */
export type Spot = { on: "band" | PartKey; at: "home" | PartKey | "right" };

export type CrewSpots = Record<"closer" | "counter" | "chaser" | "planner" | "closerStacked", Spot>;

export function crewSpots(laid: Record<PartKey, boolean>, phase: Phase): CrewSpots {
  // From the set on, only the light blue block stands at the course's left end (where Manpower was); then nothing.
  const course =
    phase === "done"
      ? { manpower: false, equipment: false, delays: false, photos: false }
      : phase === "set"
        ? { manpower: true, equipment: false, delays: false, photos: false }
        : laid;
  const onOrLeft = (own: PartKey, fallback: PartKey[]): Spot => {
    if (course[own]) return { on: own, at: own };
    for (const p of fallback) if (course[p]) return { on: p, at: p };
    return { on: "band", at: own };
  };
  return {
    // Counter: on Manpower once it is laid, and stays there.
    counter: onOrLeft("manpower", []),
    // Chaser: beside the Delays slot (on Equipment) until Delays is laid, then on Delays.
    chaser: onOrLeft("delays", ["equipment"]),
    // Closer: waits on the band beside today's slot; on Photos once laid; back down at Send to lay today's unit.
    closer: phase === "idle" && course.photos ? { on: "photos", at: "photos" } : { on: "band", at: "home" },
    // Planner: the course's far right end, farthest from today's slot (CREW-LIFE.md 1.4).
    planner: { on: "band", at: "right" },
    // Below 1024 the Closer has no room on the band beside the course: it stands on the nearest laid unit, on the
    // light blue block at the set, and over today's slot once the course is empty again.
    closerStacked: phase === "idle" ? onOrLeft("photos", ["delays", "equipment", "manpower"]) : phase === "done" ? { on: "band", at: "manpower" } : { on: "manpower", at: "manpower" },
  };
}

/** Slots a member stands in front of: their part names are hidden behind the body (the eye holes are see-through). */
export function coveredSlots(spots: CrewSpots): Set<PartKey> {
  const out = new Set<PartKey>();
  for (const s of [spots.closer, spots.counter, spots.chaser, spots.planner]) if (s.on === "band" && s.at !== "home" && s.at !== "right") out.add(s.at);
  return out;
}
