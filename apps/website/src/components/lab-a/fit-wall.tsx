"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { WallSvg } from "./parts";

// A wall that fills its box exactly: measured on mount and on resize, so both ends stay plumb at any width.
// The ?tune panel can change the course height live (event "la-tune").
type Props = { h: number; rows?: number; topUnits?: number; block?: "awake" | "drowsy" | "none"; lay?: boolean; ground?: number; sky?: boolean; toothed?: boolean; className?: string; fallback?: number; tune?: boolean };

export function FitWall({ h, fallback = 540, tune = false, className = "", ...rest }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(fallback);
  const [ch, setCh] = useState(h);
  const [k, setK] = useState(0);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => { if (el.clientWidth > 0) setW(Math.floor(el.clientWidth)); };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (!tune) return;
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ course?: number; replay?: boolean }>).detail;
      if (d.course) setCh(d.course);
      if (d.replay) setK((x) => x + 1);
    };
    window.addEventListener("la-tune", on);
    return () => window.removeEventListener("la-tune", on);
  }, [tune]);

  return (
    <div ref={box} className={`la-fitwall ${className}`}>
      <WallSvg key={k} width={w} h={ch} {...rest} />
    </div>
  );
}
