"use client";

// <WallBand id>: one band of the wall of days (PAGE.md 4). Full bleed, aria-hidden, drawn for both scales in server
// HTML (CSS shows the one that fits), so it costs no layout shift. When a laying band's top edge crosses 85% of the
// viewport height, its top course is laid left to right (each unit lowered 12 px and faded in over 240 ms, 24 ms
// apart, the course done within 900 ms, today's unit last). Faster than 1800 px/s, with reduced motion or without
// JavaScript, the course is simply there. Scrolling back never unlays anything.
//
// Place it as a direct child of a centred column (a <Section>'s content box): it breaks out to the viewport's left
// edge with `margin-left: calc(50% - 50vw)`, which is what keeps the bond lined up from band to band.
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { tokens } from "../tokens";
import { BANDS, type BandId } from "./bands";
import { useWallOptional } from "./provider";
import {
  DRAW_WIDTH,
  GEOMETRY,
  REFERENCE_VIEWPORT,
  bandHeight,
  columnAt,
  coursePieces,
  courseY,
  unitD,
  type Scale,
} from "./wall";
import styles from "./wall.module.css";

type LayState = "pending" | "laying" | "laid";
type TodayState = "none" | "lowered" | "waiting" | "filling" | "filled";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export type WallBandProps = {
  id: BandId;
  /** Override where today's unit goes: px from the viewport's centre line, per scale (default: bands.ts). */
  slot?: { desktop: number; phone: number };
  className?: string;
};

function defaultColumn(id: BandId, scale: Scale, slot: { desktop: number; phone: number }) {
  const g = GEOMETRY[scale];
  return columnAt(REFERENCE_VIEWPORT[scale] / 2 + slot[scale], BANDS[id].courses - 1, g);
}

export function WallBand({ id, slot: slotProp, className = "" }: WallBandProps) {
  const band = BANDS[id];
  const slot = slotProp ?? band.slot;
  const wall = useWallOptional();
  const ref = useRef<HTMLDivElement>(null);

  const [lay, setLay] = useState<LayState>(band.lay ? "pending" : "laid");
  const [today, setToday] = useState<TodayState>(
    band.today === "none" ? "none" : band.today === "waiting" ? "waiting" : band.today === "lowered" ? "lowered" : "filled",
  );
  const [cols, setCols] = useState(() => ({
    desktop: defaultColumn(id, "desktop", slot),
    phone: defaultColumn(id, "phone", slot),
  }));
  const [vars, setVars] = useState<{ imax: number; stagger: number }>({ imax: 24, stagger: tokens.motion.staggerUnit });

  const layRef = useRef(lay);
  const todayRef = useRef(today);
  useEffect(() => {
    layRef.current = lay;
    todayRef.current = today;
  }, [lay, today]);

  // Measure where today's slot falls for this viewport (the server HTML assumed 1440 and 390).
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const measure = () => {
      const left = el.getBoundingClientRect().left;
      const vw = document.documentElement.clientWidth;
      const row = band.courses - 1;
      setCols((c) => {
        const next = {
          desktop: columnAt(vw / 2 + slot.desktop - left, row, GEOMETRY.desktop),
          phone: columnAt(vw / 2 + slot.phone - left, row, GEOMETRY.phone),
        };
        return next.desktop === c.desktop && next.phone === c.phone ? c : next;
      });
    };
    measure();
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [band.courses, slot.desktop, slot.phone]);

  const laidCourse = useCallback(() => {
    layRef.current = "laid";
    setLay("laid");
    wall?.laid(id, "course");
    if (band.today === "laid") wall?.laid(id, "today");
  }, [band.today, id, wall]);

  // Lay the top course as the band arrives.
  useEffect(() => {
    if (!band.lay) return;
    const el = ref.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      laidCourse();
      return;
    }
    let timer = 0;
    const start = () => {
      if (layRef.current !== "pending") return;
      if (wall?.scrollingFast()) {
        laidCourse();
        return;
      }
      const scale: Scale = matchMedia(`(max-width: ${767.98}px)`).matches ? "phone" : "desktop";
      const g = GEOMETRY[scale];
      const imax = Math.ceil(document.documentElement.clientWidth / g.step);
      const m = tokens.motion;
      const stagger = Math.min(m.staggerUnit, (m.courseMax - m.unit) / (imax + 1));
      setVars({ imax, stagger });
      layRef.current = "laying";
      setLay("laying");
      timer = window.setTimeout(laidCourse, (imax + 1) * stagger + m.unit + 40);
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // Arrived (top above 85% of the viewport), or already scrolled past on load.
          if (e.isIntersecting || e.boundingClientRect.top < window.innerHeight * 0.85) {
            start();
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    // Landed on it by a jump (an anchor, the End key, a deep link) and stopped with the band low in the viewport, below
    // the 85% line: once it has been in view for a moment, lay it anyway, so nothing stands on a course that is not
    // there.
    let dwell = 0;
    const seen = new IntersectionObserver((entries) => {
      window.clearTimeout(dwell);
      if (entries.some((e) => e.isIntersecting)) dwell = window.setTimeout(start, 350);
    });
    seen.observe(el);
    return () => {
      io.disconnect();
      seen.disconnect();
      window.clearTimeout(timer);
      window.clearTimeout(dwell);
    };
  }, [band.lay, laidCourse, wall]);

  // Register with the provider.
  useEffect(() => {
    if (!wall) return;
    return wall.register(id, {
      slotEl: () => {
        const els = ref.current?.querySelectorAll("[data-slot]") ?? [];
        for (const e of els) if (e.getClientRects().length) return e;
        return null;
      },
      fill: () =>
        new Promise<void>((resolve) => {
          if (todayRef.current !== "waiting") return resolve();
          const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
          todayRef.current = "filling";
          setToday("filling");
          window.setTimeout(
            () => {
              todayRef.current = "filled";
              setToday("filled");
              wall.laid(id, "today");
              resolve();
            },
            reduced ? 0 : tokens.motion.lay + 60,
          );
        }),
      empty: () => {
        if (band.today !== "waiting") return;
        todayRef.current = "waiting";
        setToday("waiting");
      },
      courseLaid: () => layRef.current === "laid",
      todayLaid: () => todayRef.current === "filled" || todayRef.current === "lowered",
    });
  }, [band.today, id, wall]);

  const style = {
    "--band-h-desktop": `${bandHeight(band.courses, GEOMETRY.desktop)}px`,
    "--band-h-phone": `${bandHeight(band.courses, GEOMETRY.phone)}px`,
    "--imax": vars.imax,
    "--stagger": `${vars.stagger}ms`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      className={`${styles.band} ${className}`}
      data-band={id}
      data-lay={lay}
      data-today={today}
      aria-hidden="true"
      style={style}
    >
      <BandSvg id={id} scale="desktop" todayCol={cols.desktop} />
      <BandSvg id={id} scale="phone" todayCol={cols.phone} />
    </div>
  );
}

function BandSvg({ id, scale, todayCol }: { id: BandId; scale: Scale; todayCol: number }) {
  const band = BANDS[id];
  const g = GEOMETRY[scale];
  const W = DRAW_WIDTH[scale];
  const H = bandHeight(band.courses, g);
  const topRow = band.courses - 1;
  const topY = courseY(topRow, band.courses, g);
  const hasToday = band.today !== "none";

  // The courses under the top one: one bed, one path.
  let lower = "";
  for (let row = 0; row < topRow; row++) {
    const y = courseY(row, band.courses, g);
    for (const p of coursePieces(row, W, g)) lower += unitD(p.x, y, p.w, g);
  }

  let top = coursePieces(topRow, W, g);
  if (band.top === "to-today" && hasToday) top = top.filter((p) => p.col <= todayCol);
  const rt = Math.min(0.2 * g.h, 3);

  return (
    <svg className={styles[scale]} width={W} height={H} viewBox={`0 0 ${W} ${H}`} focusable="false">
      {topRow > 0 && (
        <>
          <rect x={0} y={topY + g.h} width={W} height={H - topY - g.h} fill="var(--color-wall-bed)" />
          <path d={lower} fill="var(--color-wall)" />
        </>
      )}
      <g className={styles.top}>
        {top.map((p) => {
          const isToday = hasToday && p.col === todayCol;
          return (
            <g
              key={p.col}
              className={isToday ? styles.today : styles.unit}
              style={{ "--i": p.col } as CSSProperties}
              {...(isToday ? { "data-slot": "" } : {})}
            >
              <rect
                x={p.x}
                y={topY + rt}
                width={p.w + g.j}
                height={g.h - rt}
                fill={isToday ? "var(--color-brand-bed)" : "var(--color-wall-bed)"}
              />
              <path d={unitD(p.x, topY, p.w, g)} fill={isToday ? "var(--color-brand)" : "var(--color-wall)"} />
            </g>
          );
        })}
      </g>
      {band.top === "to-today" && (
        <path className={styles.string} d={`M0 ${topY - g.course + 0.5}H${W}`} stroke="var(--color-text-3)" strokeWidth={1} fill="none" />
      )}
    </svg>
  );
}
