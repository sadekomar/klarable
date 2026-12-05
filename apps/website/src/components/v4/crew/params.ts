// The crew's tunable numbers (CREW-LIFE.md 12). Every value is a starting value from CREW-LIFE.md; the ?tune panel
// (dev builds only) changes them live and keeps them in the URL hash. One mutable object, shared by the engine and
// the panel, so a slider moves the crew on the next frame.
import type { CrewKind } from "./types";

export const TUNE = {
  /** gravity, H/s² (5) */
  gravity: 14,
  /** multiplies every hop height */
  hopScale: 1,
  /** landing squash: sy = max(squashMin, 1 - squashK * v) */
  squashMin: 0.82,
  squashK: 0.031,
  /** idle and sleep, ms after the last input (8.6) */
  still: 5000,
  drowsy: 12000,
  asleep: 30000,
  sleepStagger: 400,
  /** ms of slow, deep breathing after falling asleep, then nothing moves */
  sleepBreath: 30000,
  /** px/s: a flick startles; this wakes sleepers (8.6, 8.8) */
  flick: 2500,
  wakeScroll: 400,
  /** px: attentive and the invitation; waking from asleep (8.1, 8.6) */
  near: 200,
  wakeNear: 160,
  /** the pet gesture (7) */
  petRuns: 2,
  petMinRun: 8,
  petMinSpeed: 80,
  petMaxSpeed: 600,
  holdMs: 300,
  /** the purr (8.3) */
  purrSy: 0.008,
  purrX: 0.004,
  /** later behaviours (section 4), on in play="full" */
  tickleSpeed: 700,
  pickNet: 14,
  homeMs: 4000,
  dizzyImpact: 6.5,
  /** body springs (w, z), per member (3) */
  closerW: 9,
  closerZ: 0.8,
  counterW: 13,
  counterZ: 0.7,
  chaserW: 15,
  chaserZ: 0.65,
  plannerW: 8,
  plannerZ: 0.9,
};

export type Tune = typeof TUNE;
export type TuneKey = keyof Tune;

export const bodySpring = (k: CrewKind): [number, number] => [TUNE[`${k}W`], TUNE[`${k}Z`]];

/** The defaults, for "reset" in the panel. */
export const TUNE_DEFAULTS: Readonly<Tune> = { ...TUNE };
