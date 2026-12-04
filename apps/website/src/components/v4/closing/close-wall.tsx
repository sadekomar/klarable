"use client";

// The close's finished wall (PAGE.md 4 and 5.10): seven courses, full bleed, the top course stopping at today's
// unit. The four crew stand asleep on the top course, the Closer over today's unit.
//
// Tomorrow is drawn the way a mason sets it out: an empty outlined slot next to today's unit, and a string line at
// the top of the course, pinned into today's unit and tied to a stake a few units on, so the line runs only over
// tomorrow's units and never behind the crew. It is drawn once (left to right, 600 ms) as the close comes into
// view; with reduced motion or already in view at load, it is simply there. (The band's own full-width string line
// is hidden here: on the finished wall it read as a page divider.)
//
// Where today's unit falls depends on the viewport (the bond starts at the viewport's left edge), so after mount
// the crew row and tomorrow's marks are lined up on the band's real slot.
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { WallBand, useWall, wallGeometry } from "../foundation";
import { CloseCrew } from "./close-crew";
import styles from "./close.module.css";

/** Where today's unit sits, px right of the viewport's centre (the four need the room to its left). */
const SLOT = { desktop: 200, phone: 115 };
const H = { desktop: 56, phone: 38 };
/** The stake stands this many units past tomorrow's. */
const RUN = 3;

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type Marks = { x: number; y: number; w: number; h: number; step: number; joint: number; maxX: number };

export function CloseWall() {
  const ref = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const wall = useWall();
  const [marks, setMarks] = useState<Marks | null>(null);

  // Tomorrow's string line: hidden until the close comes into view, then drawn once. Reduced motion: just there.
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.75) return; // already in view at load: leave it drawn
    el.dataset.string = "wait";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        el.dataset.string = "draw";
        io.disconnect();
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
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
      setMarks({
        x: slot.right - w.left,
        y: slot.top - w.top,
        w: slot.width,
        h: slot.height,
        step: g.step,
        joint: g.j,
        // the stake stays a gutter inside the viewport
        maxX: document.documentElement.clientWidth - (phone ? 14 : 40) - w.left,
      });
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

/** Tomorrow's empty slot, the string line over it and the stake it is tied to. Coordinates: the wall's box. */
function Tomorrow({ x, y, w, h, step, joint, maxX }: Marks) {
  const slotX = x + joint;
  const x1 = Math.max(slotX + w + 4, Math.min(slotX + w + RUN * step, maxX)); // the stake
  const ly = y + 0.5; // the top of the course
  const pin = Math.max(5, Math.round(h * 0.28));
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
        <path className={styles.line} d={`M${x} ${ly}H${x1}`} stroke="var(--color-text-2)" strokeWidth={1} fill="none" />
        {/* the line pin, driven into today's joint */}
        <rect x={x - 1} y={ly - pin * 0.6} width={2} height={pin * 1.4} rx={1} fill="var(--color-text-2)" />
        {/* the stake, standing on the course below */}
        <rect x={x1} y={ly - pin * 1.2} width={1.5} height={h + joint + pin * 1.2} rx={0.75} fill="var(--color-text-2)" />
      </svg>
      {/* pointing at tomorrow wakes the Planner's one eye (close-crew.tsx) */}
      <span className={styles.tomorrowHit} data-tomorrow="" style={{ left: slotX, top: y - h, width: w, height: h * 2 }} />
    </>
  );
}
