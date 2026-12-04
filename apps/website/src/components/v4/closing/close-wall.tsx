"use client";

// The close's finished wall (PAGE.md 4 and 5.10): seven courses, full bleed, the top course stopping at today's
// unit. The four crew stand asleep on the top course, the Closer over today's unit.
//
// Tomorrow is one empty dashed slot next to today's unit. (The band's own full-width string line is hidden here: on
// the finished wall it read as a page divider, and a short string line with a stake read as a glitch.)
//
// Today's unit is held back until the close comes into view, so the Closer can stomp it into place (close-crew.tsx);
// with reduced motion, without script, or already in view at load, it is simply there.
//
// Where today's unit falls depends on the viewport (the bond starts at the viewport's left edge), so after mount
// the crew row and tomorrow's marks are lined up on the band's real slot.
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { WallBand, useWall, wallGeometry } from "../foundation";
import { CloseCrew } from "./close-crew";
import styles from "./close.module.css";

/** Where today's unit sits, px right of the viewport's centre (the four need the room to its left). */
const SLOT = { desktop: 200, phone: 115 };
const H = { desktop: 56, phone: 42 };

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type Marks = { x: number; y: number; w: number; h: number; joint: number };

export function CloseWall() {
  const ref = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const wall = useWall();
  const [marks, setMarks] = useState<Marks | null>(null);

  // Today's unit waits for the Closer's stomp when the close is still below the fold. Reduced motion: just there.
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.8) return;
    el.dataset.unit = "wait";
  }, []);

  // Line the Closer up on today's unit, and tomorrow's marks next to it.
  useEffect(() => {
    const rowEl = row.current;
    const wrap = ref.current;
    if (!rowEl || !wrap) return;
    let raf = 0;
    const place = () => {
      // Today's unit's face (the slot also holds its bed, one joint wider), in the scale on screen.
      const face = Array.from(wrap.querySelectorAll("[data-slot] path"))
        .map((e) => e.getBoundingClientRect())
        .find((r) => r.width > 0);
      const slot = face ?? wall.slotRect("close");
      const closer = rowEl.querySelector("[data-kind='closer'] svg")?.getBoundingClientRect();
      if (!slot || !slot.width || !closer) return;
      const left = rowEl.getBoundingClientRect().left;
      rowEl.style.setProperty("--closer-c", `${(slot.left + slot.width / 2 - left).toFixed(1)}px`);
      rowEl.style.setProperty("--closer-half", `${(closer.width / 2).toFixed(1)}px`);
      const phone = matchMedia("(max-width: 767.98px)").matches;
      const g = wallGeometry.GEOMETRY[phone ? "phone" : "desktop"];
      const w = wrap.getBoundingClientRect();
      setMarks({ x: slot.right - w.left, y: slot.top - w.top, w: slot.width, h: slot.height, joint: g.j });
    };
    const later = () => {
      cancelAnimationFrame(raf);
      // The band re-measures its slot in a layout effect and re-renders; read it a frame after.
      raf = requestAnimationFrame(() => (raf = requestAnimationFrame(place)));
    };
    later();
    window.addEventListener("resize", later);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", later);
    };
  }, [wall]);

  const style = {
    "--slot-d": `${SLOT.desktop}px`,
    "--slot-p": `${SLOT.phone}px`,
  } as CSSProperties;

  return (
    <div ref={ref} className={styles.wallWrap} style={style} data-close-wall="">
      <div ref={row} className={styles.crewRow}>
        <div className={styles.crewBox}>
          <CloseCrew height={H.desktop} phoneHeight={H.phone} />
        </div>
      </div>
      <WallBand id="close" slot={SLOT} />
      {marks && <Tomorrow {...marks} />}
    </div>
  );
}

/** Tomorrow's empty slot. Coordinates: the wall's box. */
function Tomorrow({ x, y, w, h, joint }: Marks) {
  const slotX = x + joint;
  return (
    <>
      <svg className={styles.tomorrow} aria-hidden="true" focusable="false">
        <rect
          x={slotX + 0.5}
          y={y + 0.5}
          width={w - 1}
          height={h - 1}
          rx={Math.min(3, h * 0.2)}
          fill="none"
          stroke="var(--color-text-3)"
          strokeWidth={1}
          strokeDasharray="3 3"
        />
      </svg>
      {/* pointing at tomorrow opens the Planner's one eye on it; a tap wakes it (close-crew.tsx) */}
      <span className={styles.tomorrowHit} data-tomorrow="" style={{ left: slotX - 6, top: y - h, width: w + 12, height: h * 2 + 6 }} />
    </>
  );
}
