"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Stamp } from "./chrome";
import { ReportSheet } from "./report-sheet";
import { SENT, describe, type SampleDate, type WallDay } from "./sample-day";
import { FACE, SKY } from "./wall";

// Showpiece 4, the record (DIRECTIONS B6 C5): the wall of days, laid bottom up once at 40% in view. One unit per
// Saturday to Thursday working day of Tower B since June, one course per month, the last unit Sky. Above it,
// three dated progress photographs, then today's PDF as the latest dated record.

const U = 40;
const H = U / 1.9;
const J = 2.4;
const P = U + J;

type Month = { label: string; days: WallDay[] };

const PLATES = [
  { src: "/lab/c/talbot-1844", w: 1280, h: 1066, when: "April 1844", alt: "Nelson's Column in Trafalgar Square under construction, with timber scaffolding around the base.", credit: "William Henry Fox Talbot, Nelson's Column under construction, 1844. The Met." },
  { src: "/lab/c/woolworth-1912", w: 1280, h: 1840, when: "4 April 1912", alt: "The Woolworth Building's steel frame rising above lower Manhattan.", credit: "Unknown photographer, Woolworth bldg. ironwork, 1912. Library of Congress." },
  { src: "/lab/c/rizzuto-1959", w: 1280, h: 1760, when: "1959", alt: "Two construction cranes beside a tall building, seen from the street.", credit: "Angelo Rizzuto, Cranes next to a tall building, 1959. Library of Congress." },
] as const;

export function Record({ date, months }: { date: SampleDate; months: Month[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [laid, setLaid] = useState(false);
  const [hover, setHover] = useState<{ label: string; x: number; y: number } | null>(null);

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
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const most = Math.max(...months.map((m) => m.days.length));
  const VBW = most * P + P / 2;
  const rows = months.length;
  const VBH = rows * (H + J);
  let sky = { x: 0, y: 0 };

  const courses = months.map((m, r) => {
    const y = (rows - 1 - r) * (H + J);
    const off = r % 2 === 1;
    const units: { x: number; w: number; day?: WallDay; key: string }[] = [];
    let x = 0;
    if (off) {
      units.push({ x, w: U / 2 - J / 2, key: "closer" });
      x += U / 2 + J / 2;
    }
    m.days.forEach((d, k) => {
      units.push({ x, w: U, day: d, key: `${k}` });
      x += P;
    });
    return { y, units, label: m.label, r };
  });
  const lastCourse = courses[courses.length - 1]!;
  const lastUnit = lastCourse.units[lastCourse.units.length - 1]!;
  sky = { x: lastUnit.x, y: lastCourse.y };

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const el = e.target as SVGElement;
    const lab = el.getAttribute?.("data-day");
    if (!lab || e.pointerType !== "mouse") return setHover(null);
    const s = e.currentTarget.clientWidth / VBW;
    setHover({ label: lab, x: (Number(el.getAttribute("x")) + U / 2) * s, y: Number(el.getAttribute("y")) * s });
  };

  return (
    <>
      <div className="lc-plates">
        {PLATES.map((p) => (
          <figure key={p.src} className="lc-plate">
            <div className="lc-plate-img">
              <Image src={`${p.src}-1280.webp`} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 760px) 33vw, 300px" />
            </div>
            <figcaption>
              <span className="lc-mono lc-plate-when">{p.when}</span>
              <Stamp className="lc-hide-sm">{p.credit}</Stamp>
            </figcaption>
          </figure>
        ))}
        <figure className="lc-plate lc-plate-pdf">
          <div className="lc-plate-img lc-plate-paper">
            <ReportSheet date={date} crop className="lc-sheet-plate" />
          </div>
          <figcaption>
            <span className="lc-mono lc-plate-when">{date.long}</span>
            <Stamp className="lc-hide-sm">Klarable Field, the sample daily report for Tower B. Sample company.</Stamp>
          </figcaption>
        </figure>
      </div>

      <div ref={wrap} className={`lc-record-wall ${laid ? "is-laid" : ""}`}>
        <div className="lc-record-svg">
          <div className="lc-wallbox">
            <div className="lc-rod" aria-hidden="true">
          {courses.map((c) => (
            <span key={c.label} className="lc-mono" style={{ top: `${(c.y / VBH) * 100}%`, height: `${(H / VBH) * 100}%` }}>
              {c.label}
            </span>
          ))}
        </div>
          <svg
            viewBox={`0 0 ${VBW} ${VBH}`}
            role="img"
            aria-label="Drawing of a wall for Tower B, a sample project: one block for each working day, one row for each month. The newest block, the latest report, is light blue."
            onPointerMove={onMove}
            onPointerLeave={() => setHover(null)}
          >
            {courses.map((c) => (
              <g key={c.label} className="lc-wcourse" style={{ ["--r" as string]: c.r }}>
                {c.units.map((u, k) => {
                  const isSky = c === lastCourse && u === lastUnit;
                  if (isSky) return null;
                  const d = u.day ? describe(u.day.y, u.day.m, u.day.d).short : undefined;
                  return <rect key={u.key} x={u.x} y={c.y} width={u.w} height={H} rx={1.2} fill={FACE[(k * 5 + c.r * 3) % 4 === 0 ? 1 : 0]} data-day={d} />;
                })}
              </g>
            ))}
            <rect className="lc-wsky" x={sky.x} y={sky.y} width={U} height={H} rx={1.2} fill={SKY} data-day={`${date.short}, sent ${SENT}`} />
          </svg>
          </div>
          <div className="lc-sky-leader" style={{ ["--sx" as string]: `${((sky.x + U / 2) / VBW) * 100}%` }}>
            <span className="lc-mono">
              Latest report, {date.short}, sent {SENT}
            </span>
          </div>
          {hover && (
            <span className="lc-wall-tip lc-mono" style={{ left: hover.x, top: hover.y }} aria-hidden="true">
              {hover.label}
            </span>
          )}
        </div>
      </div>
      <p className="lc-wall-label lc-mono">Tower B, sample project. One block per working day, one row per month.</p>
    </>
  );
}
