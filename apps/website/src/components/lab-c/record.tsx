"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ReportSheet } from "./report-sheet";
import { SENT, describe, type SampleDate, type WallDay } from "./sample-day";
import { FACE, SKY } from "./wall";

// Showpiece 4, the record (DIRECTIONS B6 C5): the wall of days, laid bottom up once at 40% in view. One unit per
// Saturday to Thursday working day of Tower B since June, one course per month, the last unit Sky. Every finished
// month fills the wall's width exactly (units stretch a few percent, as a mason's perpends do); only the current
// month runs short. Above it, three dated photographs (the last one Cairo), then today's PDF as the latest dated record.

type Month = { label: string; days: WallDay[] };
type Unit = { x: number; w: number; day?: WallDay; key: string };
type Course = { y: number; units: Unit[]; r: number };
type Label = { label: string; y: number; h: number };

const PLATES = [
  { src: "/lab/c/talbot-1844", w: 1280, h: 1066, when: "April 1844", pos: "50% 50%", alt: "Nelson's Column in Trafalgar Square under construction, with timber scaffolding around the base.", credit: "William Henry Fox Talbot, Nelson's Column under construction, 1844. The Met." },
  { src: "/lab/c/woolworth-1912", w: 1280, h: 1840, when: "4 April 1912", pos: "50% 40%", alt: "The Woolworth Building's steel frame rising above lower Manhattan.", credit: "Unknown photographer, Woolworth bldg. ironwork, 1912. Library of Congress." },
  { src: "/lab/c/heliopolis-1934", w: 1280, h: 804, when: "1934", pos: "50% 50%", alt: "Sharia Masr in Heliopolis, Cairo, in the 1930s: a wide new avenue lined with arcaded buildings.", credit: "American Colony Photo Dept., Heliopolis, Sharia Masr, 1934. Library of Congress." },
] as const;

/** Lays the months bottom up. `split` courses per month; finished months fill width W. */
function build(months: Month[], W: number, J: number, split: number) {
  const chunks: { days: WallDay[]; m: number; full: boolean }[] = [];
  const full = months.slice(0, -1);
  const per = Math.round(full.reduce((a, m) => a + m.days.length, 0) / Math.max(1, full.length) / split);
  months.forEach((mo, m) => {
    const last = m === months.length - 1;
    if (!last) {
      const size = Math.ceil(mo.days.length / split);
      for (let i = 0; i < mo.days.length; i += size) chunks.push({ days: mo.days.slice(i, i + size), m, full: true });
    } else {
      for (let i = 0; i < mo.days.length; i += per) chunks.push({ days: mo.days.slice(i, i + per), m, full: mo.days.length - i >= per });
    }
  });
  const ref = (W - (per - 1) * J) / per;
  const H = ref / 1.9;
  const rows = chunks.length;
  const VBH = rows * H + (rows - 1) * J;
  const courses: Course[] = chunks.map((c, r) => {
    const y = VBH - H - r * (H + J);
    const odd = r % 2 === 1;
    const n = c.days.length;
    const units: Unit[] = [];
    if (c.full) {
      const u = odd ? (W - n * J) / (n + 1) : (W - (n - 1) * J) / n;
      let x = 0;
      if (odd) {
        units.push({ x: 0, w: (u - J) / 2, key: "a" });
        x = (u - J) / 2 + J;
      }
      c.days.forEach((d, k) => units.push({ x: x + k * (u + J), w: u, day: d, key: `${k}` }));
      if (odd) units.push({ x: W - (u - J) / 2, w: (u - J) / 2, key: "z" });
    } else {
      let x = 0;
      if (odd) {
        units.push({ x: 0, w: (ref - J) / 2, key: "a" });
        x = (ref - J) / 2 + J;
      }
      c.days.forEach((d, k) => units.push({ x: x + k * (ref + J), w: ref, day: d, key: `${k}` }));
    }
    return { y, units, r };
  });
  const labels: Label[] = months.map((mo, m) => {
    const rs = chunks.map((c, r) => (c.m === m ? r : -1)).filter((r) => r >= 0);
    const top = courses[rs[rs.length - 1]!]!.y;
    const bottom = courses[rs[0]!]!.y + H;
    return { label: mo.label, y: top, h: bottom - top };
  });
  const lastCourse = courses[courses.length - 1]!;
  const sky = lastCourse.units[lastCourse.units.length - 1]!;
  return { courses, labels, VBH, H, sky, skyY: lastCourse.y };
}

function Wall({ months, date, W, J, split, className }: { months: Month[]; date: SampleDate; W: number; J: number; split: number; className: string }) {
  const { courses, labels, VBH, H, sky, skyY } = build(months, W, J, split);
  const [hover, setHover] = useState<{ label: string; x: number; y: number } | null>(null);
  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const el = e.target as SVGElement;
    const lab = el.getAttribute?.("data-day");
    if (!lab || e.pointerType !== "mouse") return setHover(null);
    const s = e.currentTarget.clientWidth / W;
    setHover({ label: lab, x: (Number(el.getAttribute("x")) + Number(el.getAttribute("width")) / 2) * s, y: Number(el.getAttribute("y")) * s });
  };
  return (
    <div className={`lc-wall ${className}`}>
      <div className="lc-wall-leader" style={{ ["--sx" as string]: `${((sky.x + sky.w / 2) / W) * 100}%` }}>
        <span className="lc-mono">
          Latest report, {date.short}, sent {SENT}
        </span>
      </div>
      <div className="lc-wall-body">
        <div className="lc-wall-months" aria-hidden="true">
          {labels.map((l) => (
            <span key={l.label} className="lc-mono" style={{ top: `${(l.y / VBH) * 100}%`, height: `${(l.h / VBH) * 100}%` }}>
              {l.label}
            </span>
          ))}
        </div>
        <div className="lc-wall-svg">
          <svg
            viewBox={`0 0 ${W} ${VBH}`}
            role="img"
            aria-label="Drawing of a wall for Tower B, a sample project: one block for each working day, one row for each month. The newest block, the latest report, is light blue."
            onPointerMove={onMove}
            onPointerLeave={() => setHover(null)}
          >
            {courses.map((c) => (
              <g key={c.r} className="lc-wcourse" style={{ ["--r" as string]: c.r }} fill={FACE}>
                {c.units.map((u) =>
                  u === sky ? null : <rect key={u.key} x={u.x} y={c.y} width={u.w} height={H} rx={Math.min(1.5, H * 0.08)} data-day={u.day ? describe(u.day.y, u.day.m, u.day.d).short : undefined} />,
                )}
              </g>
            ))}
            <rect className="lc-wsky" x={sky.x} y={skyY} width={sky.w} height={H} rx={Math.min(1.5, H * 0.08)} fill={SKY} data-day={`${date.short}, sent ${SENT}`} style={{ ["--r" as string]: courses.length }} />
          </svg>
          {hover && (
            <span className="lc-wall-tip lc-mono" style={{ left: hover.x, top: hover.y }} aria-hidden="true">
              {hover.label}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function Record({ date, months }: { date: SampleDate; months: Month[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [laid, setLaid] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLaid(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div className="lc-plates-scroll">
        <ol className="lc-plates" aria-label="Dated records, oldest first">
          {PLATES.map((p) => (
            <li key={p.src} className="lc-plate">
              <div className="lc-plate-img">
                <Image src={`${p.src}-1280.webp`} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 760px) 75vw, 300px" style={{ objectPosition: p.pos }} />
              </div>
              <span className="lc-mono lc-plate-when">{p.when}</span>
              <span className="lc-credit">{p.credit}</span>
            </li>
          ))}
          <li className="lc-plate lc-plate-pdf">
            <div className="lc-plate-img lc-plate-paper">
              <ReportSheet date={date} crop className="lc-sheet-plate" />
            </div>
            <span className="lc-mono lc-plate-when">{date.long}</span>
            <span className="lc-credit">Klarable Field, the sample daily report for Tower B. Sample company.</span>
          </li>
        </ol>
      </div>

      <div ref={wrap} className={`lc-record-wall ${laid ? "is-laid" : ""}`}>
        <Wall months={months} date={date} W={1200} J={3} split={1} className="lc-hide-sm" />
        <Wall months={months.slice(-3)} date={date} W={600} J={4} split={3} className="lc-show-sm" />
      </div>
      <p className="lc-wall-label lc-mono lc-hide-sm">Tower B, sample project. One block per working day, one row per month.</p>
      <p className="lc-wall-label lc-mono lc-show-sm">Tower B, sample project, the last three months. One block per working day, three rows per month.</p>
    </>
  );
}
