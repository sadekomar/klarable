// The day's course as a pure view (INTERACTIVE.md 4.8): one function renders both the server still and the island,
// so server HTML and first paint agree. No React, no DOM.
import { PART_ORDER, type PartKey, type Report } from "../foundation";

/** Where the island is in its Send beat. "idle": the visitor is filling the report in. "sending": the unlaid parts
 *  lay and the joints close. "merging": the four squeeze into one while the crew hop off the course onto the band.
 *  "set": one light blue block; the Closer carries it to today's slot. "done": today's unit is in the wall and the
 *  course is clear. */
export type Phase = "idle" | "sending" | "merging" | "set" | "done";

export type UnitView = { part: PartKey; laid: boolean; delayEdge: boolean };

export type CourseView = {
  units: UnitView[];
  /** the one light blue block after the set */
  set: boolean;
  /** the phone's clock */
  clock: string;
};

/** The phone's clock is the time the latest laid part was filled in; the delay hours are what the engineer typed. */
export const CLOCK: Record<PartKey, number> = { manpower: 620, equipment: 620, delays: 660, photos: 810 };
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** `laid` is what the course shows (a part is laid when its "Add to report" lands), which can trail the store by a
 *  beat while a unit is being lowered. */
export function courseView(report: Report, laid: Record<PartKey, boolean>, phase: Phase): CourseView {
  const units = PART_ORDER.map((part) => ({
    part,
    laid: laid[part],
    delayEdge: part === "delays" && report.parts.delays.value.wind,
  }));
  const clock = report.sent ?? hhmm(Math.max(CLOCK.manpower, ...PART_ORDER.filter((p) => laid[p]).map((p) => CLOCK[p])));
  return { units, set: phase === "set" || phase === "done", clock };
}

export const laidOf = (r: Report): Record<PartKey, boolean> => ({
  manpower: r.parts.manpower.added,
  equipment: r.parts.equipment.added,
  delays: r.parts.delays.added,
  photos: r.parts.photos.added,
});

/** The members in Try it, all four (PAGE.md 3). */
export type Member = "closer" | "counter" | "chaser" | "planner";
export const MEMBERS: readonly Member[] = ["closer", "counter", "chaser", "planner"];

/** Where a member stands. `at` names an x on the stage (try-it.module.css --cx-<at>): a unit's centre, "home" (the
 *  band between the phone and the course) or "right" (the band past the course's right end). `on`: "band" or
 *  "unit" (a laid unit). Nobody ever stands on an empty slot's outline or on another member. */
export type Spot = { on: "band" | "unit"; at: "home" | "right" | PartKey };

/** Who owns which part (CREW-LIFE.md 3): the one member shown by the course below 1024. */
export const OWNER: Record<PartKey, Member> = { manpower: "counter", equipment: "counter", delays: "chaser", photos: "closer" };

export type CrewSpots = Record<Member, Spot> & { phone: Spot };

/** Where each member stands (INTERACTIVE.md 4.1 and 4.6). Every spot is solid: a laid unit or the band.
 *  Filling in: the Counter on Manpower, the Planner on Equipment, the Chaser waiting on the band past the course
 *  until Delays is laid (then it hops on), the Closer waiting on the band by the phone until Photos is laid. Below
 *  1024 the owner of the open tab stands in that tab's place: on its unit once laid, in the empty slot (on the
 *  band) before. `laid` moves at the press, so the owner hops on while its unit is lowered under it.
 *  From the merge on, everyone hops off the course onto the band: each straight down from where it stood (no paths
 *  cross): the Counter by the phone, the Planner and the Chaser in their places, the Closer over today's slot (under
 *  the Photos place) to lay today's unit and stand on it. */
export function crewSpots(laid: Record<PartKey, boolean>, phase: Phase, tab: PartKey): CrewSpots {
  if (phase === "merging" || phase === "set" || phase === "done")
    return {
      counter: { on: "band", at: "home" },
      planner: { on: "band", at: "equipment" },
      chaser: { on: "band", at: "delays" },
      closer: { on: "band", at: "photos" },
      phone: { on: "band", at: "photos" },
    };
  return {
    counter: { on: "unit", at: "manpower" },
    planner: { on: "unit", at: "equipment" },
    chaser: laid.delays ? { on: "unit", at: "delays" } : { on: "band", at: "right" },
    closer: laid.photos ? { on: "unit", at: "photos" } : { on: "band", at: "home" },
    phone: { on: laid[tab] ? "unit" : "band", at: tab },
  };
}

/** The member shown by the course below 1024: the owner of the open tab while filling in; from the merge on, the
 *  Closer, the Chaser and the Planner (CSS). */
export const phoneMember = (tab: PartKey, phase: Phase): Member | "none" =>
  phase === "idle" ? OWNER[tab] : phase === "sending" ? "none" : "closer";
