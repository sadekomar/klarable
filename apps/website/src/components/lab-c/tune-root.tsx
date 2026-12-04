"use client";

import { useSearchParams } from "next/navigation";
import { readTuneFrom, tuneAttrs, type Tune } from "./tune";

// The taste calls are read from the live URL, not once on the server, so the tuning toolbar can switch them with
// history.replaceState and the page follows at once. Every option's markup is on the page; CSS on these data-*
// attributes shows the chosen one.

export function useTune(): Tune {
  return readTuneFrom(useSearchParams());
}

export function TuneRoot({ className, children }: { className: string; children: React.ReactNode }) {
  const tune = useTune();
  return (
    <div data-lab="c" className={className} {...tuneAttrs(tune)}>
      {children}
    </div>
  );
}
