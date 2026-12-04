"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { DEFAULTS, FLAG_KEYS, queryValue, type FlagKey, type Flags } from "./flag-defs";
import { Toolbar } from "./toolbar";
import { Tune } from "./tune";

// The lab's flags as live state. The server parses the URL for the first paint; after that the toolbar changes them
// here and writes them back with history.replaceState, so a switch is instant: no request, no reload, no scroll jump.
type Ctx = { flags: Flags; set: (k: FlagKey, v: string) => void; reset: () => void };
const FlagsCtx = createContext<Ctx | null>(null);

export function useFlags() {
  const c = useContext(FlagsCtx);
  if (!c) throw new Error("useFlags needs <LabRoot>");
  return c;
}
export const useFlag = (k: FlagKey) => useFlags().flags[k];

function writeUrl(flags: Flags) {
  try {
    const u = new URL(window.location.href);
    for (const k of FLAG_KEYS) {
      const v = queryValue(k, flags[k]);
      if (v === null) u.searchParams.delete(k);
      else u.searchParams.set(k, v);
    }
    // `?tune=` reads as `?tune`; keep the bare form people type.
    const href = u.toString().replace(/([?&]tune)=(?=&|#|$)/, "$1");
    window.history.replaceState(null, "", href);
  } catch {
    /* the page still switches; only the link is not updated */
  }
}

/** The lab's root element: carries the flags as data attributes for the CSS, and mounts the toolbar. */
export function LabRoot({ initial, className, children }: { initial: Flags; className: string; children: ReactNode }) {
  const [flags, setFlags] = useState(initial);
  // The URL is written outside the state updater: Next's router listens to replaceState and must not update mid-render.
  const commit = useCallback((next: Flags) => {
    setFlags(next);
    writeUrl(next);
  }, []);
  const set = useCallback((k: FlagKey, v: string) => commit({ ...flags, [k]: v }), [commit, flags]);
  const reset = useCallback(() => commit(DEFAULTS), [commit]);
  const value = useMemo(() => ({ flags, set, reset }), [flags, set, reset]);
  return (
    <FlagsCtx.Provider value={value}>
      <div className={className} data-lab="a" data-t1={flags.t1} data-t7={flags.t7} data-t8={flags.t8} data-plates={flags.plate}>
        {flags.tune === "on" && <Tune />}
        {children}
        <Toolbar />
      </div>
    </FlagsCtx.Provider>
  );
}

/** Renders its children only while flag `flag` is one of `is`. */
export function Only({ flag, is, children }: { flag: FlagKey; is: string[]; children: ReactNode }) {
  return is.includes(useFlag(flag)) ? children : null;
}
