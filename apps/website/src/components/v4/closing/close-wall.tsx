"use client";

// The close's finished wall (PAGE.md 4 and 5.10): seven courses, full bleed, the top course stopping at today's
// unit, tomorrow's string line one course above, drawn once (scaleX, 600 ms) as the close comes into view and
// running on past the last unit. The four crew stand asleep on the top course, the Closer over today's unit.
//
// Where today's unit falls depends on the viewport (the bond starts at the viewport's left edge), so after mount
// the crew row is lined up on the band's real slot (useWall().slotRect); the server HTML puts it within half a
// unit of it.
import { useEffect, useLayoutEffect, useRef, type CSSProperties } from "react";
import { CrewStage } from "../crew";
import { WallBand, useWall } from "../foundation";
import styles from "./close.module.css";

/** Where today's unit sits, px right of the viewport's centre (bands.ts says 200 / 90; on phones the four need the
 *  room to its left). */
const SLOT = { desktop: 200, phone: 120 };
const H = { desktop: 56, phone: 40 };

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function CloseWall() {
  const ref = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const wall = useWall();

  // Tomorrow's string line: hidden until the close comes into view, then drawn once. Reduced motion: just there.
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9) return; // already in view at load: leave it drawn
    el.dataset.string = "wait";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        el.dataset.string = "draw";
        io.disconnect();
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Line the Closer up on today's unit.
  useEffect(() => {
    const rowEl = row.current;
    if (!rowEl) return;
    let raf = 0;
    const place = () => {
      // Today's unit's face (the slot also holds its bed, one joint wider), in the scale on screen.
      const face = Array.from(ref.current?.querySelectorAll("[data-slot] path") ?? [])
        .map((e) => e.getBoundingClientRect())
        .find((r) => r.width > 0);
      const slot = face ?? wall.slotRect("close");
      const closer = rowEl.querySelector("[data-kind='closer']")?.getBoundingClientRect();
      if (!slot || !slot.width || !closer) return;
      const left = rowEl.getBoundingClientRect().left;
      rowEl.style.setProperty("--closer-c", `${(slot.left + slot.width / 2 - left).toFixed(1)}px`);
      rowEl.style.setProperty("--closer-half", `${(closer.width / 2).toFixed(1)}px`);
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
    <div ref={ref} className={styles.wallWrap} style={style}>
      <div ref={row} className={styles.crewRow}>
        <div className={styles.crewBox}>
          <CrewStage
            id="close"
            members={["planner", "counter", "chaser", "closer"]}
            height={H.desktop}
            phoneHeight={H.phone}
            band="close"
            anchor="right"
            start="asleep"
          />
        </div>
      </div>
      <WallBand id="close" slot={SLOT} />
    </div>
  );
}
