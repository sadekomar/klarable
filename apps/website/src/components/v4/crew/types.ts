import type { RefObject } from "react";
import type { BandId } from "../foundation/wall/bands";

/** The four (CREW-LIFE.md 3). */
export type CrewKind = "closer" | "counter" | "chaser" | "planner";
export const CREW_KINDS: readonly CrewKind[] = ["closer", "counter", "chaser", "planner"];

export type CrewPose = "rest" | "asleep";

export type CrewEvent =
  | { type: "part-added"; part: "manpower" | "equipment" | "delays" | "photos" }
  /** the one celebration */
  | { type: "sent" }
  | { type: "remind" }
  | { type: "reminded" }
  /** the nearest member looks at it for 1.2 s */
  | { type: "look"; at: Element };

export type CrewStageProps = {
  /** unique per page: "hero", "report", "owner", "close" */
  id: string;
  /** left to right */
  members: CrewKind[];
  /** visual height of each member, desktop (PAGE.md 3) */
  height: number;
  /** visual height on phones (hit areas are padded to 44 px) */
  phoneHeight: number;
  /** the band the stage stands on */
  band: BandId;
  /** where on the band: its left or right end of the content column, or px from the column's left edge */
  anchor: "left" | "right" | { x: number };
  /** what they look at when nothing else holds their eyes */
  lookAt?: RefObject<Element | null>;
  start?: "awake" | "asleep";
  /** ms of breathing and blinks only before the engine may do more (the hero's 6 s) */
  quietMs?: number;
  /** members shown on phones (default: all) */
  phoneMembers?: CrewKind[];
  className?: string;
};
