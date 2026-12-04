"use client";

// Live taste calls. The page used to read the query once on the server; these wrappers read it with useSearchParams,
// so the tuning toolbar (tune.tsx) can switch a call with history.replaceState and the page follows at once,
// with no reload and no scroll. The server still renders the same first paint for a shared link.
import { useSearchParams } from "next/navigation";
import { useMemo, type ReactNode } from "react";
import { Close } from "./close";
import { DragTheDay } from "./day";
import { Hero } from "./hero";
import { hasDrawn, hasHand, readTaste, TASTE_DEFAULTS, type Taste, type TasteKey } from "./taste";
import { caveat, plexSerif, zillaSlab } from "./taste-fonts";
import { TryIt } from "./try-it";
import { Who } from "./who";

export function useTaste(): Taste {
  const sp = useSearchParams();
  const key = sp?.toString() ?? "";
  return useMemo(() => readTaste(Object.fromEntries(new URLSearchParams(key))), [key]);
}

/** Write one call (or all, with null) to the URL. Defaults are dropped, so the link stays short. */
export function writeTaste(next: Partial<Taste> | null) {
  const p = new URLSearchParams(window.location.search);
  if (next === null) {
    for (const k of Object.keys(TASTE_DEFAULTS)) p.delete(k);
  } else {
    for (const [k, v] of Object.entries(next) as [TasteKey, string][]) {
      if (v === TASTE_DEFAULTS[k]) p.delete(k);
      else p.set(k, v);
    }
  }
  const q = p.toString();
  // null state: Next.js then syncs useSearchParams with the new URL without a server round trip.
  window.history.replaceState(null, "", `${window.location.pathname}${q ? `?${q}` : ""}${window.location.hash}`);
}

export function TasteRoot({ children }: { children: ReactNode }) {
  const t = useTaste();
  const fonts = [t.t7 === "b" ? plexSerif.variable : "", t.t7 === "c" ? zillaSlab.variable : "", hasHand(t) ? caveat.variable : ""]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={`lb ${fonts}`} data-lab="b" data-t7={t.t7} data-t10={t.t10}>
      {children}
    </div>
  );
}

export function LiveHero(props: { dateLong: string; dateShort: string; label: string }) {
  const t = useTaste();
  return <Hero {...props} art={t.art} t1={t.t1} />;
}

export function LiveWho() {
  return <Who drawn={hasDrawn(useTaste())} />;
}

export function LiveTryIt(props: { dateLong: string; dateShort: string; label: string }) {
  return <TryIt {...props} moment={useTaste().t5} />;
}

export function LiveDay({ dateShort }: { dateShort: string }) {
  return <DragTheDay dateShort={dateShort} hand={hasHand(useTaste())} />;
}

export function LiveClose({ dateShort }: { dateShort: string }) {
  return <Close dateShort={dateShort} hand={hasHand(useTaste())} />;
}
