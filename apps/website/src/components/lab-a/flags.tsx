"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { DEFAULT_STATE, FLAG_KEYS, KNOB_KEYS, flagQuery, knobQuery, sameState, type FlagKey, type KnobKey, type LabState } from "./flag-defs";
import { TunePanel } from "./tune-panel";

// The lab's flags and knobs as live state. The server parses the URL for the first paint; after that the Tune panel
// changes them here and they are written back with history.replaceState, so a switch is instant: no request, no
// reload, no scroll jump. Defaults are left out of the URL, so a link carries only what was changed.
type Ctx = { state: LabState; commit: (next: LabState) => void; reset: () => void };
const LabCtx = createContext<Ctx | null>(null);

export function useLab() {
  const c = useContext(LabCtx);
  if (!c) throw new Error("useLab needs <LabRoot>");
  return c;
}
export const useFlag = (k: FlagKey) => useLab().state.flags[k];
export const useKnob = (k: KnobKey) => useLab().state.knobs[k];

/** This page's link for a state: the current URL with every flag and knob that is not its default. */
export function labHref({ flags, knobs }: LabState): string {
  const u = new URL(window.location.href);
  u.searchParams.delete("tune"); // the old ?tune sliders live in the Tune panel now
  for (const k of FLAG_KEYS) {
    const v = flagQuery(k, flags[k]);
    if (v === null) u.searchParams.delete(k);
    else u.searchParams.set(k, v);
  }
  for (const k of KNOB_KEYS) {
    const v = knobQuery(k, knobs[k]);
    if (v === null) u.searchParams.delete(k);
    else u.searchParams.set(k, v);
  }
  return u.href;
}

function writeUrl(state: LabState) {
  try {
    const href = labHref(state);
    if (href !== window.location.href) window.history.replaceState(window.history.state, "", href);
  } catch {
    /* the page still switches; only the link is not updated */
  }
}

/** The knobs that the CSS reads, as custom properties on the lab's root. */
function knobVars(k: LabState["knobs"]): CSSProperties {
  return {
    "--leader-w": `${k.leader}px`,
    "--lay-drop": `${-k.drop}px`,
    "--lay-dur": `${k.lay}ms`,
    "--sent": k.sent,
    "--ta-step": `${k.strip}px`,
    "--ta-pull": `${k.pull}px`,
    "--e-tilt": `${k.tilt}deg`,
  } as CSSProperties;
}

/** The lab's root element: carries the flags as data attributes and the knobs as CSS variables, and mounts the panel. */
export function LabRoot({ initial, className, children }: { initial: LabState; className: string; children: ReactNode }) {
  const [state, setState] = useState(initial);
  const commit = useCallback((next: LabState) => setState((cur) => (sameState(cur, next) ? cur : next)), []);
  const reset = useCallback(() => commit(DEFAULT_STATE), [commit]);
  const value = useMemo(() => ({ state, commit, reset }), [state, commit, reset]);

  // The URL follows the state after render (Next's router listens to replaceState and must not update mid-render),
  // once a slider has rested for 120 ms: browsers throttle replaceState during a drag.
  // On load this only tidies the link (an unknown value or a stray ?tune drops out); writeUrl skips an unchanged URL.
  useEffect(() => {
    const t = window.setTimeout(() => writeUrl(state), 120);
    return () => window.clearTimeout(t);
  }, [state]);

  const { flags, knobs } = state;
  return (
    <LabCtx.Provider value={value}>
      <div className={className} data-lab="a" data-t1={flags.t1} data-t7={flags.t7} data-t8={flags.t8} data-plates={flags.plate} style={knobVars(knobs)}>
        {children}
        <TunePanel />
      </div>
    </LabCtx.Provider>
  );
}

/** Renders its children only while flag `flag` is one of `is`. */
export function Only({ flag, is, children }: { flag: FlagKey; is: string[]; children: ReactNode }) {
  return is.includes(useFlag(flag)) ? children : null;
}
