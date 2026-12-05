"use client";

// The record's month wall (PAGE.md 4 and 5.6): Tower B since June, one unit per working day (Saturday to Thursday),
// one course per month, laid bottom up in running bond. Every unit is the same size, so each month ends where its
// days end and the wall's right edge is ragged: a month of 27 working days is visibly longer than one of 25. Odd
// courses start with a bat; the current month's last unit, today's report, is light blue. The months already seen are standing at first paint; the
// last three build up as you scroll, course by course from the bottom, today's unit last, then the leader and the
// pencilled "Built one day at a time." write in. Point at a day's block (or tap it on a phone) and it lifts out of the
// wall with an ink outline, and a callout drawn like the leader reads its date and the time its report was sent. No
// missed day (STRATEGY.md 6.6). Point at today's block and the 2026 card above, its report, is outlined (and the
// other way round). On phones the last three months are drawn at a larger unit, two courses to a month, bracketed
// on the rail, so a working day is still a readable block.
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { cornersFor, jointFor, unitPath } from "@/components/brand/wall";
import { hhmm, sampleDay, type Month, type SampleDate } from "../foundation";
import { RECORD } from "./copy";
import { HAND_STROKES, HAND_TOTAL, HAND_VIEWBOX } from "./hand-strokes";
import styles from "./record.module.css";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
/** The months laid in front of the reader (PAGE.md 4: October, November and December). */
const FRESH = 3;
/** How long the pencil takes to write the line. */
const WRITE_MS = 1500;

type Unit = {
  x: number;
  w: number;
  label?: string;
  sent?: string;
  today?: boolean;
};
type Course = { y: number; units: Unit[]; end: number; fresh: number | null };
type Rail = { label: string; y: number; h: number; now: boolean };
type Built = {
  W: number;
  H: number;
  h: number;
  j: number;
  courses: Course[];
  rail: Rail[];
  today: { x: number; w: number; y: number };
  topEnd: number;
  fresh: number;
};

function dayLabel(m: Month, d: number) {
  return `${WEEKDAYS[new Date(Date.UTC(m.year, m.month, d)).getUTCDay()]} ${d} ${m.label}`;
}

/** The sample's send time for a past day: an evening time between 17:05 and 18:20, fixed per day. Invented. */
function sentTime(m: Month, d: number) {
  const k = (d * 37 + m.month * 53 + d * d * 7) % 76;
  return hhmm(17 * 60 + 5 + k);
}

/** Lay the months bottom up: `split` courses per month, one unit size throughout, sized so the longest course (with
 *  its starting bat) just fits width W. */
function build(ms: Month[], W: number, split: number): Built {
  const per = Math.max(1, ...ms.map((m) => Math.ceil(m.days.length / split)));
  // an odd course of n units: a half bat, then n units, n joints between them all
  const fit = (j: number) => (W - per * j) / (per + 0.5);
  let uw = fit(2);
  const j = jointFor(uw / 1.9);
  uw = fit(j);
  const h = uw / 1.9;

  const freshFrom = ms.length - FRESH;
  const chunks: { month: number; days: number[] }[] = [];
  ms.forEach((m, i) => {
    const last = i === ms.length - 1;
    if (!last) {
      let at = 0;
      for (let k = 0; k < split; k++) {
        const size = Math.floor(m.days.length / split) + (k < m.days.length % split ? 1 : 0);
        chunks.push({
          month: i,
          days: m.days.slice(at, at + size),
        });
        at += size;
      }
    } else {
      for (let at = 0; at < m.days.length; at += per)
        chunks.push({
          month: i,
          days: m.days.slice(at, at + per),
        });
    }
  });

  const R = chunks.length;
  const H = R * (h + j) - j;
  let freshK = 0;
  const courses: Course[] = chunks.map((c, r) => {
    const y = (R - 1 - r) * (h + j);
    const odd = r % 2 === 1;
    const m = ms[c.month]!;
    const units: Unit[] = [];
    const u = uw;
    let x = 0;
    if (odd) {
      units.push({ x: 0, w: (u - j) / 2 });
      x = (u - j) / 2 + j;
    }
    c.days.forEach((d, k) =>
      units.push({
        x: x + k * (u + j),
        w: u,
        label: dayLabel(m, d),
        sent: sentTime(m, d),
      }),
    );
    const lastU = units[units.length - 1]!;
    return {
      y,
      units,
      end: lastU.x + lastU.w,
      fresh: c.month >= freshFrom ? freshK++ : null,
    };
  });

  const top = courses[R - 1]!;
  const t = top.units[top.units.length - 1]!;
  t.today = true;
  t.sent = sampleDay.sentAt;

  const rail: Rail[] = ms.map((m, i) => {
    const rs = chunks.map((c, r) => (c.month === i ? r : -1)).filter((r) => r >= 0);
    const yTop = courses[rs[rs.length - 1]!]!.y;
    const yBottom = courses[rs[0]!]!.y + h;
    return {
      label: m.label,
      y: yTop,
      h: yBottom - yTop,
      now: i === ms.length - 1,
    };
  });

  return {
    W,
    H,
    h,
    j,
    courses,
    rail,
    today: { x: t.x, w: t.w, y: top.y },
    topEnd: top.end,
    fresh: freshK,
  };
}

type Tip = {
  label: string;
  sent: string;
  x: number;
  y: number;
  key: string;
  d: string;
};

function Hand() {
  return (
    <svg className={styles.hand} viewBox={HAND_VIEWBOX} aria-hidden="true" focusable="false">
      {HAND_STROKES.map((s, i) => (
        <path
          key={i}
          d={s.d}
          pathLength={1}
          style={
            {
              "--at": `${Math.round((s.at / HAND_TOTAL) * WRITE_MS)}ms`,
              "--dur": `${Math.max(40, Math.round((s.len / HAND_TOTAL) * WRITE_MS))}ms`,
            } as CSSProperties
          }
        />
      ))}
    </svg>
  );
}

function WallDrawing({
  built,
  scale,
  leader,
  laid,
}: {
  built: Built;
  scale: "desktop" | "phone";
  leader: string;
  laid: number;
}) {
  const { W, H, h, j, courses, rail, today } = built;
  const [rtF, rbF] = cornersFor(h);
  const [tip, setTip] = useState<Tip | null>(null);
  const tapTimer = useRef(0);
  useEffect(() => () => window.clearTimeout(tapTimer.current), []);
  // Today's block and the 2026 card are one report: pointing at the block outlines the card (record.module.css).
  const todayHot = tip?.key === "today";
  useEffect(() => {
    if (!todayHot) return;
    const rec = document.getElementById("record");
    rec?.setAttribute("data-today-hot", "");
    return () => rec?.removeAttribute("data-today-hot");
  }, [todayHot]);

  const at = (e: PointerEvent<SVGSVGElement>, near = 0): Tip | null => {
    let el = e.target as Element;
    // A finger is wide: a tap on the mortar reads the nearest block.
    const around: [number, number][] = near ? [[0, -near], [0, near], [-near, 0], [near, 0]] : [];
    for (const [dx, dy] of around) {
      if (el.hasAttribute("data-day")) break;
      const hit = document.elementFromPoint(e.clientX + dx, e.clientY + dy);
      if (hit && e.currentTarget.contains(hit)) el = hit;
    }
    const label = el.getAttribute("data-day");
    if (!label) return null;
    const x = Number(el.getAttribute("data-cx"));
    const y = Number(el.getAttribute("data-y"));
    return {
      label,
      sent: el.getAttribute("data-sent") ?? "",
      x: (x / W) * 100,
      y: (y / H) * 100,
      key: el.getAttribute("data-key") ?? label,
      d: el.getAttribute("d") ?? "",
    };
  };

  const style = {
    "--sky-x": `${((today.x + today.w / 2) / W) * 100}%`,
    "--sky-y": `${(today.y / H) * 100}%`,
    "--top-end": `${(built.topEnd / W) * 100}%`,
    "--top-h": `${((today.y + h) / H) * 100}%`,
  } as CSSProperties;
  const todayLaid = laid > built.fresh;

  return (
    <div
      className={`${styles.drawing} ${styles[scale]}`}
      style={style}
      data-today-laid={todayLaid || undefined}
      data-callout={(tip && tip.key !== "today") || undefined}
    >
      <div className={styles.wallBody}>
        <div className={styles.rail} aria-hidden="true">
          {rail.map((r) => (
            <span
              key={r.label}
              data-now={r.now || undefined}
              style={{
                top: `${(r.y / H) * 100}%`,
                height: `${(r.h / H) * 100}%`,
              }}
            >
              {r.label}
            </span>
          ))}
        </div>
        <div className={styles.svgBox}>
          <svg
            viewBox={`0 0 ${W.toFixed(2)} ${H.toFixed(2)}`}
            role="img"
            aria-label={RECORD.wallAria}
            onPointerMove={(e) => {
              if (e.pointerType !== "mouse") return;
              const next = at(e);
              // Only a change of block re-renders the drawing.
              setTip((cur) => (cur?.key === next?.key ? cur : next));
            }}
            onPointerLeave={(e) => e.pointerType === "mouse" && setTip(null)}
            // On touch a tap reads the day for a few seconds; a tap off the blocks lets it go.
            onClick={(e) => {
              if ((e.nativeEvent as globalThis.PointerEvent).pointerType === "mouse") return;
              const next = at(e as unknown as PointerEvent<SVGSVGElement>, 4);
              window.clearTimeout(tapTimer.current);
              setTip(next);
              if (next) tapTimer.current = window.setTimeout(() => setTip(null), 3200);
            }}
          >
            {courses.map((c, r) => (
              <g
                key={r}
                className={c.fresh !== null ? styles.fresh : undefined}
                data-laid={(c.fresh !== null && c.fresh < laid) || undefined}
              >
                <rect
                  x={0}
                  y={c.y}
                  width={r === courses.length - 1 ? today.x - j : c.end}
                  height={h + (r === 0 ? 0 : j)}
                  className={styles.bed}
                />
                {c.units.map((u, i) => {
                  if (u.today) return null;
                  const key = `${r}-${i}`;
                  return (
                    <path
                      key={i}
                      d={unitPath(u.x, c.y, u.w, h, rtF, rbF)}
                      data-day={u.label}
                      data-sent={u.sent}
                      data-key={u.label ? key : undefined}
                      data-cx={u.label ? (u.x + u.w / 2).toFixed(1) : undefined}
                      data-y={u.label ? c.y.toFixed(1) : undefined}
                    />
                  );
                })}
              </g>
            ))}
            <g className={styles.today} data-laid={todayLaid || undefined}>
              <rect x={today.x - j} y={today.y} width={today.w + j} height={h + j} className={styles.bed} />
              <path
                d={unitPath(today.x, today.y, today.w, h, rtF, rbF)}
                data-day={leader}
                data-key="today"
                data-cx={(today.x + today.w / 2).toFixed(1)}
                data-y={today.y.toFixed(1)}
              />
            </g>
            {/* The hovered day, lifted out of the wall: its bed shows where it sat. */}
            {tip && tip.key !== "today" && (
              <g className={styles.lift} aria-hidden="true">
                <path d={tip.d} className={styles.liftShadow} />
                <path d={tip.d} className={styles.liftFace} />
              </g>
            )}
          </svg>
          {tip && tip.key !== "today" && (
            <span
              key={tip.key}
              className={styles.callout}
              data-flip={tip.x > (scale === "phone" ? 42 : 58) || undefined}
              style={{ "--cx": `${tip.x}%`, "--cy": `${tip.y}%` } as CSSProperties}
              aria-hidden="true"
            >
              <span>
                <b>{tip.label}</b>
                <br />
                {RECORD.tipSent(tip.sent)}
              </span>
            </span>
          )}
          <div className={styles.leader} aria-hidden="true">
            <span>{leader}</span>
          </div>
          <Hand />
        </div>
      </div>
    </div>
  );
}

type Lay = "standing" | "pending" | "building";

/** How many fresh courses are laid for a scroll position: none until the wall's top is at 92% of the viewport,
 *  then one by one from the bottom, all of them and today's unit by the time the wall's centre reaches 58%, so the
 *  wall is finished while it is still in the middle of the screen, never under the header. */
function laidFor(el: Element, n: number) {
  const { top, height } = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const start = vh * 0.92;
  const end = Math.min(start - 160, vh * 0.58 - height / 2);
  const p = (start - top) / (start - end);
  return Math.max(0, Math.min(n + 1, Math.floor(p * (n + 1) + 0.0001)));
}

export function MonthWall({ months, date }: { months: Month[]; date: SampleDate }) {
  const ref = useRef<HTMLDivElement>(null);
  const desktop = build(months, 1144, 1);
  const phone = build(months.slice(-FRESH), 322, 2);
  const all = Math.max(desktop.fresh, phone.fresh) + 1;
  // Server HTML and first paint: the fresh months wait (only when scripts run and motion is welcome; see the CSS).
  const [lay, setLay] = useState<Lay>("pending");
  // How many fresh courses are down (today's unit is course `fresh`); scrolling back never unlays one.
  const [laid, setLaid] = useState({ desktop: 0, phone: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Already past it (a reload lower on the page) or reduced motion: the wall is simply built.
    if (reduced || el.getBoundingClientRect().bottom < 0) {
      setLay("standing");
      setLaid({ desktop: all, phone: all });
      return;
    }
    setLay("building");
    let raf = 0;
    const update = () => {
      raf = 0;
      const d = laidFor(el, desktop.fresh);
      const p = laidFor(el, phone.fresh);
      setLaid((cur) =>
        d > cur.desktop || p > cur.phone ? { desktop: Math.max(d, cur.desktop), phone: Math.max(p, cur.phone) } : cur,
      );
      if (d > desktop.fresh && p > phone.fresh) off();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    function off() {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
    return () => {
      off();
      cancelAnimationFrame(raf);
    };
  }, [all, desktop.fresh, phone.fresh]);

  const done = laid.desktop > desktop.fresh && laid.phone > phone.fresh;

  return (
    <div ref={ref} className={styles.wall} data-lay={lay === "building" && done ? "laid" : lay}>
      <WallDrawing built={desktop} scale="desktop" leader={RECORD.leader(date.short)} laid={laid.desktop} />
      <WallDrawing built={phone} scale="phone" leader={RECORD.leaderShort(date.short)} laid={laid.phone} />
      <p className={styles.wallLabel}>{RECORD.wallLabel}</p>
    </div>
  );
}
