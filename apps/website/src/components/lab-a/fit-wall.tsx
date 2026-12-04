"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { WallSvg } from "./parts";

// A wall that fills its box exactly: measured on mount and on resize, so both ends stay plumb at any width.
type Props = { h: number; rows?: number; topUnits?: number; block?: "awake" | "drowsy" | "none"; lay?: boolean; ground?: number; sky?: boolean; toothed?: boolean; className?: string; fallback?: number };

export function FitWall({ h, fallback = 540, className = "", ...rest }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(fallback);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => { if (el.clientWidth > 0) setW(Math.floor(el.clientWidth)); };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={box} className={`la-fitwall ${className}`}>
      <WallSvg width={w} h={h} {...rest} />
    </div>
  );
}
