"use client";

// The wall context (PAGE.md 10.3). <WallProvider> wraps the page; each <WallBand> registers itself here, and
// sections and the crew reach a band through useWall(): where today's slot is, lowering today's unit into a waiting
// slot, and hearing when a course or today's unit has been laid. No React state: the registry is a ref, so laying
// a course never re-renders the page.
import { createContext, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import { tokens } from "../tokens";
import type { BandId } from "./bands";

export type LaidWhat = "course" | "today";

/** What a band hands the provider when it mounts. */
export type BandHandle = {
  /** today's slot element in the scale on screen, or null when the band has no today */
  slotEl: () => Element | null;
  /** lower today's unit into the waiting slot; resolves when it has settled */
  fill: () => Promise<void>;
  /** empty a waiting slot again (Start again in Try it) */
  empty: () => void;
  courseLaid: () => boolean;
  todayLaid: () => boolean;
};

export type WallApi = {
  /** Where today's unit goes in a band, in viewport coordinates (for crew placement). null before the band mounts. */
  slotRect: (band: BandId) => DOMRect | null;
  /** Lower today's unit into a waiting slot (Send, Remind). Resolves when it has settled; a no-op once filled. */
  fill: (band: BandId) => Promise<void>;
  /** Empty a waiting slot again ("Start again" in Try it). */
  empty: (band: BandId) => void;
  /** Hear when a band's course ("course") or today's unit ("today") has been laid. Fires at once for what is
   *  already laid. Returns an unsubscribe. */
  onLaid: (band: BandId, fn: (what: LaidWhat) => void) => () => void;
  isLaid: (band: BandId, what?: LaidWhat) => boolean;
  /** For bands: true while the page scrolls faster than 1800 px/s, so a course is simply there. */
  scrollingFast: () => boolean;
  /** For bands: register and report. */
  register: (band: BandId, handle: BandHandle) => () => void;
  laid: (band: BandId, what: LaidWhat) => void;
};

const WallContext = createContext<WallApi | null>(null);

export function WallProvider({ children }: { children: ReactNode }) {
  const bands = useRef(new Map<BandId, BandHandle>());
  const listeners = useRef(new Map<BandId, Set<(what: LaidWhat) => void>>());
  const speed = useRef(0);

  useEffect(() => {
    let lastY = window.scrollY;
    let lastT = performance.now();
    let decay = 0;
    const onScroll = () => {
      const t = performance.now();
      const dt = Math.max(1, t - lastT);
      speed.current = (Math.abs(window.scrollY - lastY) / dt) * 1000;
      lastY = window.scrollY;
      lastT = t;
      window.clearTimeout(decay);
      decay = window.setTimeout(() => (speed.current = 0), 120);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(decay);
    };
  }, []);

  const api = useMemo<WallApi>(() => {
    const isLaid = (band: BandId, what: LaidWhat = "course") => {
      const b = bands.current.get(band);
      if (!b) return false;
      return what === "course" ? b.courseLaid() : b.todayLaid();
    };
    return {
      slotRect: (band) => bands.current.get(band)?.slotEl()?.getBoundingClientRect() ?? null,
      fill: (band) => bands.current.get(band)?.fill() ?? Promise.resolve(),
      empty: (band) => bands.current.get(band)?.empty(),
      onLaid: (band, fn) => {
        let set = listeners.current.get(band);
        if (!set) listeners.current.set(band, (set = new Set()));
        set.add(fn);
        if (isLaid(band, "course")) fn("course");
        if (isLaid(band, "today")) fn("today");
        return () => {
          set.delete(fn);
        };
      },
      isLaid,
      scrollingFast: () => speed.current > tokens.motion.instantScrollSpeed,
      register: (band, handle) => {
        bands.current.set(band, handle);
        return () => {
          if (bands.current.get(band) === handle) bands.current.delete(band);
        };
      },
      laid: (band, what) => listeners.current.get(band)?.forEach((fn) => fn(what)),
    };
  }, []);

  return <WallContext.Provider value={api}>{children}</WallContext.Provider>;
}

export function useWall(): WallApi {
  const api = useContext(WallContext);
  if (!api) throw new Error("useWall() needs a <WallProvider> above it (app/v4/layout.tsx has one).");
  return api;
}

/** For WallBand: the provider when there is one (bands also render, unlaid-free, outside a provider). */
export function useWallOptional(): WallApi | null {
  return useContext(WallContext);
}
