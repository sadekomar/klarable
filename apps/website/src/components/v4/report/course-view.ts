// The day's course as a pure view (INTERACTIVE.md 4.8): one function renders both the server still and the island,
// so server HTML and first paint agree. No React, no DOM.
import { PART_ORDER, type PartKey, type Report } from "../foundation";

/** Where the island is in its Send beat. "idle": the visitor is filling the report in. "sending": the unlaid parts
 *  lay and the four close up and set. "set": one light blue block, the crew celebrate. "done": today's unit is in
 *  the wall; the light blue block stays on the course as the day's report, with the crew round it. */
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

/** The members in Try it, all four (PAGE.md 3). The Planner rests at the course's right end, the farthest member
 *  from today's unit, so the one light blue block and the light blue member are never side by side. */
export type Member = "closer" | "counter" | "chaser" | "planner";
export const MEMBERS: readonly Member[] = ["closer", "counter", "chaser", "planner"];

/** Where a member stands. `at` names an x on the stage (try-it.module.css --cx-<at>): a unit's centre, "home" (the
 *  band between the phone and the course) or "right" (the band past the course's right end).
 *  `on`: "band", "unit" (on a laid unit, on top of an empty slot's outline, or on the light blue block) or "stack"
 *  (on the back of a member who is on a unit). */
export type Spot = { on: "band" | "unit" | "stack"; at: "home" | "right" | PartKey };

/** Who owns which part (CREW-LIFE.md 3): the one member shown by the course below 1024. */
export const OWNER: Record<PartKey, Member> = { manpower: "counter", equipment: "counter", delays: "chaser", photos: "closer" };

export type CrewSpots = Record<Member, Spot> & { phone: Spot };

/** Where each member stands (INTERACTIVE.md 4.1 and 4.6).
 *  Filling in: the Counter on Manpower, the Chaser over the Delays slot (then on Delays), the Closer on the band
 *  between the phone and the course (then on Photos), the Planner resting past the course's right end. Below 1024
 *  the owner of the open tab stands over that tab's slot, so the tab and its member read together.
 *  Send: the Chaser climbs on the Counter's back while the four close up under it; at the set the Chaser hops
 *  down onto the cleared band, the Closer stands beside today's slot (under the Equipment place) to lay today's
 *  unit, and the Counter stays on the light blue block. Done: everyone where the set left them. */
export function crewSpots(laid: Record<PartKey, boolean>, phase: Phase, tab: PartKey): CrewSpots {
  const planner = { on: "band", at: "right" } as const;
  if (phase === "sending")
    return {
      counter: { on: "unit", at: "manpower" },
      chaser: { on: "stack", at: "manpower" },
      closer: { on: "band", at: "home" },
      planner,
      phone: { on: "band", at: "delays" },
    };
  if (phase === "set" || phase === "done")
    return {
      counter: { on: "unit", at: "manpower" },
      chaser: { on: "band", at: "photos" },
      closer: { on: "band", at: "delays" },
      planner,
      phone: { on: "band", at: "delays" },
    };
  return {
    counter: { on: "unit", at: "manpower" },
    chaser: { on: "unit", at: "delays" },
    closer: laid.photos ? { on: "unit", at: "photos" } : { on: "band", at: "home" },
    planner,
    phone: { on: "unit", at: tab },
  };
}

/** The member shown by the course below 1024: the owner of the open tab, the Closer from Send on. */
export const phoneMember = (tab: PartKey, phase: Phase): Member | "none" =>
  phase === "idle" ? OWNER[tab] : phase === "sending" ? "none" : "closer";
