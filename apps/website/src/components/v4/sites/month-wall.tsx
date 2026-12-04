"use client";

// The record's month wall (PAGE.md 4 and 5.6): Tower B since June, one unit per working day (Saturday to Thursday),
// one course per month, laid bottom up in running bond. Every finished month fills the wall's width (its units are
// cut a few percent to fit, as a mason's perpends are) and odd courses end in bats; only the current month runs
// short, and its last unit, today's report, is light blue. The months already seen are standing at first paint; the
// last three are laid bottom up once at 40% in view (420 ms each, 70 ms apart), today's unit last. A fine pointer
// reads each day's date. No missed day (STRATEGY.md 6.6). On phones the last three months are drawn at a larger
// unit, two courses to a month, so a working day is still a readable block.
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { cornersFor, jointFor, unitPath } from "@/components/brand/wall";
import { tokens, type Month, type SampleDate } from "../foundation";
import { RECORD } from "./copy";
import styles from "./record.module.css";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
/** The months laid in front of the reader (PAGE.md 4: October, November and December). */
const FRESH = 3;
const COURSE_GAP = 70;

type Unit = { x: number; w: number; label?: string; today?: boolean };
type Course = { y: number; units: Unit[]; end: number; fresh: number | null };
type Rail = { label: string; y: number; h: number };
type Built = { W: number; H: number; h: number; j: number; courses: Course[]; rail: Rail[]; today: { x: number; w: number; y: number }; topEnd: number };

function dayLabel(m: Month, d: number) {
  return `${WEEKDAYS[new Date(Date.UTC(m.year, m.month, d)).getUTCDay()]} ${d} ${m.label}`;
}

/** Lay the months bottom up: `split` courses per month, finished months cut to width W. */
function build(ms: Month[], W: number, split: number): Built {
  const finished = ms.slice(0, -1);
  const avg = finished.length ? finished.reduce((a, m) => a + m.days.length, 0) / finished.length : 26;
  const per = Math.max(1, Math.round(avg / split));
  let j = 2;
  let uw = (W - (per - 1) * j) / per;
  j = jointFor(uw / 1.9);
  uw = (W - (per - 1) * j) / per;
  const h = uw / 1.9;

  const freshFrom = ms.length - FRESH;
  const chunks: { month: number; days: number[]; full: boolean }[] = [];
  ms.forEach((m, i) => {
    const last = i === ms.length - 1;
    if (!last) {
      let at = 0;
      for (let k = 0; k < split; k++) {
        const size = Math.floor(m.days.length / split) + (k < m.days.length % split ? 1 : 0);
        chunks.push({ month: i, days: m.days.slice(at, at + size), full: true });
        at += size;
      }
    } else {
      for (let at = 0; at < m.days.length; at += per) chunks.push({ month: i, days: m.days.slice(at, at + per), full: false });
    }
  });

  const R = chunks.length;
  const H = R * (h + j) - j;
  let freshK = 0;
  const courses: Course[] = chunks.map((c, r) => {
    const y = (R - 1 - r) * (h + j);
    const odd = r % 2 === 1;
    const n = c.days.length;
    const m = ms[c.month]!;
    const units: Unit[] = [];
    const u = c.full ? (odd ? (W - n * j) / (n + 1) : (W - (n - 1) * j) / n) : uw;
    let x = 0;
    if (odd) {
      units.push({ x: 0, w: (u - j) / 2 });
      x = (u - j) / 2 + j;
    }
    c.days.forEach((d, k) => units.push({ x: x + k * (u + j), w: u, label: dayLabel(m, d) }));
    if (odd && c.full) units.push({ x: W - (u - j) / 2, w: (u - j) / 2 });
    const lastU = units[units.length - 1]!;
    return { y, units, end: lastU.x + lastU.w, fresh: c.month >= freshFrom ? freshK++ : null };
  });

  const top = courses[R - 1]!;
  const t = top.units[top.units.length - 1]!;
  t.today = true;

  const rail: Rail[] = ms.map((m, i) => {
    const rs = chunks.map((c, r) => (c.month === i ? r : -1)).filter((r) => r >= 0);
    const yTop = courses[rs[rs.length - 1]!]!.y;
    const yBottom = courses[rs[0]!]!.y + h;
    return { label: m.label, y: yTop, h: yBottom - yTop };
  });

  return { W, H, h, j, courses, rail, today: { x: t.x, w: t.w, y: top.y }, topEnd: top.end };
}

type Tip = { label: string; x: number; y: number; key: string };

function WallDrawing({ built, scale, leader }: { built: Built; scale: "desktop" | "phone"; leader: string }) {
  const { W, H, h, j, courses, rail, today } = built;
  const [rtF, rbF] = cornersFor(h);
  const [tip, setTip] = useState<Tip | null>(null);
  const freshCount = courses.filter((c) => c.fresh !== null).length;

  const at = (e: PointerEvent<SVGSVGElement>): Tip | null => {
    const el = e.target as Element;
    const label = el.getAttribute("data-day");
    if (!label) return null;
    const x = Number(el.getAttribute("data-cx"));
    const y = Number(el.getAttribute("data-y"));
    return { label, x: (x / W) * 100, y: (y / H) * 100, key: el.getAttribute("data-key") ?? label };
  };

  const style = {
    "--sky-x": `${((today.x + today.w / 2) / W) * 100}%`,
    "--sky-y": `${(today.y / H) * 100}%`,
    "--top-end": `${(built.topEnd / W) * 100}%`,
    "--course-h": `${((h + j) / H) * 100}%`,
    "--today-delay": `${(freshCount - 1) * COURSE_GAP + tokens.motion.lay}ms`,
  } as CSSProperties;

  return (
    <div className={`${styles.drawing} ${styles[scale]}`} style={style}>
      <div className={styles.wallBody}>
        <div className={styles.rail} aria-hidden="true">
          {rail.map((r) => (
            <span key={r.label} style={{ top: `${(r.y / H) * 100}%`, height: `${(r.h / H) * 100}%` }}>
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
          >
            {courses.map((c, r) => (
              <g
                key={r}
                className={c.fresh !== null ? styles.fresh : undefined}
                style={c.fresh !== null ? ({ "--k": c.fresh } as CSSProperties) : undefined}
              >
                <rect x={0} y={c.y} width={c.end} height={h + (r === 0 ? 0 : j)} className={styles.bed} />
                {c.units.map((u, i) => {
                  if (u.today) return null;
                  const key = `${r}-${i}`;
                  return (
                    <path
                      key={i}
                      d={unitPath(u.x, c.y, u.w, h, rtF, rbF)}
                      className={tip?.key === key ? styles.on : undefined}
                      data-day={u.label}
                      data-key={u.label ? key : undefined}
                      data-cx={u.label ? (u.x + u.w / 2).toFixed(1) : undefined}
                      data-y={u.label ? c.y.toFixed(1) : undefined}
                    />
                  );
                })}
              </g>
            ))}
            <g className={styles.today}>
              <path
                d={unitPath(today.x, today.y, today.w, h, rtF, rbF)}
                data-day={leader}
                data-key="today"
                data-cx={(today.x + today.w / 2).toFixed(1)}
                data-y={today.y.toFixed(1)}
              />
            </g>
          </svg>
          {tip && tip.key !== "today" && (
            <span className={styles.tip} style={{ left: `${tip.x}%`, top: `${tip.y}%` }} aria-hidden="true">
              {tip.label}
            </span>
          )}
          <div className={styles.leader} aria-hidden="true">
            <span>{leader}</span>
          </div>
          <p className={styles.hand} aria-hidden="true">
            {RECORD.hand}
          </p>
        </div>
      </div>
    </div>
  );
}

type Lay = "standing" | "pending" | "laying" | "laid";

export function MonthWall({ months, date }: { months: Month[]; date: SampleDate }) {
  const ref = useRef<HTMLDivElement>(null);
  // Server HTML and first paint: the fresh months wait (only when scripts run and motion is welcome; see the CSS).
  const [lay, setLay] = useState<Lay>("pending");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Already past it (a reload lower on the page), reduced motion or no observer: the wall is simply built.
    if (reduced || typeof IntersectionObserver === "undefined" || el.getBoundingClientRect().bottom < 0) {
      setLay("standing");
      return;
    }
    let timer = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        setLay("laying");
        timer = window.setTimeout(() => setLay("laid"), FRESH * 2 * COURSE_GAP + 2 * tokens.motion.lay + 200);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  const desktop = build(months, 1144, 1);
  const phone = build(months.slice(-FRESH), 322, 2);
  const leader = RECORD.leader(date.short);

  return (
    <div ref={ref} className={styles.wall} data-lay={lay}>
      <WallDrawing built={desktop} scale="desktop" leader={leader} />
      <WallDrawing built={phone} scale="phone" leader={leader} />
      <p className={styles.wallLabel}>{RECORD.wallLabel}</p>
    </div>
  );
}
