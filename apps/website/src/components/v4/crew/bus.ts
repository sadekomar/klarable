// crewBus: sections never animate the crew; they emit page events and the engine answers (CREW-LIFE.md 8.9).
// Stub: a plain synchronous emitter. The crew package keeps this signature when the engine lands.
import type { CrewEvent } from "./types";

type Listener = (e: CrewEvent) => void;
const listeners = new Set<Listener>();

export const crewBus = {
  emit(e: CrewEvent) {
    listeners.forEach((fn) => fn(e));
  },
  /** For the engine. Returns an unsubscribe. */
  on(fn: Listener) {
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  },
};
