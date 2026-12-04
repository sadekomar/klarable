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

/** The members in Try it. The Planner (light blue) is left out here: Sky means today's unit, and this is the one
 *  section where today's unit is made in front of the visitor (taste.md 0.3). */
export type Member = "closer" | "counter" | "chaser";
export const MEMBERS: readonly Member[] = ["closer", "counter", "chaser"];

/** Where a member stands. `at` names an x on the stage (try-it.module.css --cx-<at>): a unit's centre, the right
 *  end of a unit ("equipmentR": on Equipment, at its edge, looking into the next slot), "home" (the band between
 *  the phone and the course), "right" (the band past the course) or "slot" (over today's unit in the band).
 *  `on`: "band", "unit" (on a laid unit or the light blue block) or "stack" (on the Counter's back). */
export type Spot = { on: "band" | "unit" | "stack"; at: "home" | "right" | "slot" | PartKey | "equipmentR" | "delaysR" };

/** Who owns which part (CREW-LIFE.md 3): the one member shown by the course below 1024. */
export const OWNER: Record<PartKey, Member> = { manpower: "counter", equipment: "counter", delays: "chaser", photos: "closer" };

/** Stand on your own unit when it is laid; otherwise at the right end of the nearest laid unit left of your slot,
 *  looking into the slot you are waiting for; otherwise on the band at home. Never inside an empty slot. */
function waitBy(own: PartKey, laid: Record<PartKey, boolean>): Spot {
  if (laid[own]) return { on: "unit", at: own };
  const left = PART_ORDER.slice(0, PART_ORDER.indexOf(own)).reverse();
  const by = left.find((p) => laid[p]);
  if (by === "equipment") return { on: "unit", at: "equipmentR" };
  if (by === "delays") return { on: "unit", at: "delaysR" };
  if (by) return { on: "unit", at: by };
  return { on: "band", at: "home" };
}

export type CrewSpots = Record<Member, Spot> & { phone: Spot };

/** Where each member stands (INTERACTIVE.md 4.1), and where the one member shown below 1024 stands. Filling in: the
 *  Counter on Manpower, the Chaser by the Delays slot (then on Delays), the Closer on the band beside today's slot
 *  (then on Photos). From Send on, the Counter and the Chaser wait on the band past the course's right end (the
 *  Chaser on the Counter's back, the only room there is). */
export function crewSpots(laid: Record<PartKey, boolean>, phase: Phase, tab: PartKey): CrewSpots {
  const offCourse = { counter: { on: "band", at: "right" }, chaser: { on: "stack", at: "right" } } as const;
  // Send: everyone steps off the course so the four can set; nobody is left standing on a unit that moves.
  if (phase === "sending") return { ...offCourse, closer: { on: "band", at: "home" }, phone: { on: "band", at: "slot" } };
  // The set: the Closer gets on the light blue block it is about to ride into the wall.
  if (phase === "set") return { ...offCourse, closer: { on: "unit", at: "manpower" }, phone: { on: "unit", at: "manpower" } };
  // Done: the Closer back on the band beside today's unit; nobody stands in tomorrow's empty slots.
  if (phase === "done") return { ...offCourse, closer: { on: "band", at: "home" }, phone: { on: "band", at: "slot" } };
  return {
    counter: waitBy("manpower", laid),
    chaser: waitBy("delays", laid),
    closer: laid.photos ? { on: "unit", at: "photos" } : { on: "band", at: "home" },
    // Below 1024 there is no band beside the course: the owner of the open tab waits on a laid unit.
    phone: waitBy(tab, laid),
  };
}

/** The member shown by the course below 1024: the owner of the open tab, the Closer from Send on. */
export const phoneMember = (tab: PartKey, phase: Phase): Member | "none" =>
  phase === "idle" ? OWNER[tab] : phase === "sending" ? "none" : "closer";
