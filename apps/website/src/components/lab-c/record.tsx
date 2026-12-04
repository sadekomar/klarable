"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ReportSheet } from "./report-sheet";
import { SENT, describe, isMissed, type SampleDate, type WallDay } from "./sample-day";
import { useTuneContext } from "./tune-root";
import { FACE, SKY } from "./wall";

// Showpiece 4, the record (DIRECTIONS B6 C5): the wall of days, laid bottom up once in view. One unit per Saturday
// to Thursday working day of Tower B since June, two courses per month, the last unit Sky. Every finished month
// fills the wall's width (units stretch a few percent, as a mason's perpends do) and odd courses end in half-bats;
// only the current month runs short. Hover or tap a block for that day's sample report. One missed day is a coral
// outlined gap. Above it, three dated photographs on stamp plates, then today's PDF as the latest dated record.

type Month = { label: string; days: WallDay[] };
type Unit = { x: number; w: number; day?: WallDay; key: string };
type Course = { y: number; units: Unit[]; r: number };
type Label = { label: string; y: number; h: number };

const PLATES = [
  { src: "/lab/c/talbot-1844", w: 1280, h: 1066, when: "1844", pos: "50% 50%", alt: "Nelson's Column in Trafalgar Square under construction, with timber scaffolding around the base.", credit: "William Henry Fox Talbot, Nelson's Column under construction, 1844. The Met." },
  { src: "/lab/c/woolworth-1912", w: 1280, h: 1840, when: "1912", pos: "50% 40%", alt: "The Woolworth Building's steel frame rising above lower Manhattan.", credit: "Unknown photographer, Woolworth bldg. ironwork, 1912. Library of Congress." },
  { src: "/lab/c/rizzuto-1959", w: 1280, h: 1760, when: "1959", pos: "50% 45%", alt: "Construction cranes beside a tall building in New York, 1959.", credit: "Angelo Rizzuto, View of construction cranes next to a tall building, 1959. Library of Congress." },
] as const;

// An invented, deterministic series for the sample wall: send time and people on site per day, and one missed day.
const hash = (d: WallDay) => {
  let h = d.y * 372 + d.m * 31 + d.d;
  h = ((h * 2654435761) >>> 0) % 1000;
  return h;
};
const sentAt = (d: WallDay) => {
  const m = 17 * 60 + 18 + (hash(d) % 34);
  return `17:${String(m - 17 * 60).padStart(2, "0")}`;
};
const people = (d: WallDay) => 22 + (Math.floor(hash(d) / 7) % 8);

/** Lays the months bottom up. `split` courses per month; finished months fill width W. */
function build(months: Month[], W: number, J: number, split: number) {
  const chunks: { days: WallDay[]; m: number; full: boolean }[] = [];
  const full = months.slice(0, -1);
  const per = Math.round(full.reduce((a, m) => a + m.days.length, 0) / Math.max(1, full.length) / split);
  months.forEach((mo, m) => {
    const last = m === months.length - 1;
    if (!last) {
      // Split the month evenly, so no course is much shorter than the others.
      const n = mo.days.length;
      let i = 0;
      for (let k = 0; k < split; k++) {
        const size = Math.floor(n / split) + (k < n % split ? 1 : 0);
        chunks.push({ days: mo.days.slice(i, i + size), m, full: true });
        i += size;
      }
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

type Tip = { label: string; x: number; y: number; key: string; edge: "start" | "mid" | "end" };

function Wall({ months, date, W, J, split, className }: { months: Month[]; date: SampleDate; W: number; J: number; split: number; className: string }) {
  const { courses, labels, VBH, H, sky, skyY } = build(months, W, J, split);
  const [tip, setTip] = useState<Tip | null>(null);
  const last = `${date.short} · Sent ${SENT} · 26 on site`;
  const at = (e: React.PointerEvent<SVGSVGElement> | React.MouseEvent<SVGSVGElement>): Tip | null => {
    const el = e.target as SVGElement;
    const lab = el.getAttribute?.("data-day");
    if (!lab) return null;
    const cw = e.currentTarget.clientWidth;
    const s = cw / W;
    const x = (Number(el.getAttribute("x")) + Number(el.getAttribute("width")) / 2) * s;
    // Keep the tip inside the wall: near an edge it hangs from that side of the block.
    const edge = x < 130 ? "start" : x > cw - 130 ? "end" : "mid";
    return { label: lab, key: el.getAttribute("data-key") ?? lab, x, y: Number(el.getAttribute("y")) * s, edge };
  };
  const rx = Math.min(1.5, H * 0.08);
  return (
    <div className={`lc-wall ${className}`}>
      <div className="lc-wall-leader" style={{ ["--sx" as string]: `${((sky.x + sky.w / 2) / W) * 100}%` }}>
        <span className="lc-mono">Latest report, {date.short}</span>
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
            aria-label="Drawing of a wall for Tower B, a sample project: one block for each working day, two rows for each month. One day in October has no report and shows as an empty outlined gap. The newest block, the latest report, is light blue."
            onPointerMove={(e) => e.pointerType === "mouse" && setTip(at(e))}
            onPointerLeave={(e) => e.pointerType === "mouse" && setTip(null)}
            onClick={(e) => {
              const t = at(e);
              // A mouse already shows the tip on hover; a tap toggles it.
              if ((e.nativeEvent as PointerEvent).pointerType === "mouse") return setTip(t);
              setTip((cur) => (t && cur?.key !== t.key ? t : null));
            }}
          >
            {courses.map((c) => (
              <g key={c.r} className="lc-wcourse" style={{ ["--r" as string]: c.r }} fill={FACE}>
                {c.units.map((u) => {
                  if (u === sky) return null;
                  const key = `${c.r}-${u.key}`;
                  const on = tip?.key === key;
                  if (u.day && isMissed(u.day)) {
                    const lab = `${describe(u.day.y, u.day.m, u.day.d).short} · No report sent`;
                    return <rect key={u.key} className={`lc-wmiss ${on ? "is-on" : ""}`} x={u.x + 0.75} y={c.y + 0.75} width={u.w - 1.5} height={H - 1.5} rx={rx} data-day={lab} data-key={key} />;
                  }
                  const lab = u.day ? `${describe(u.day.y, u.day.m, u.day.d).short} · Sent ${sentAt(u.day)} · ${people(u.day)} on site` : undefined;
                  return <rect key={u.key} className={on ? "is-on" : undefined} x={u.x} y={c.y} width={u.w} height={H} rx={rx} data-day={lab} data-key={lab ? key : undefined} />;
                })}
              </g>
            ))}
            <rect className={`lc-wsky ${tip?.key === "sky" ? "is-on" : ""}`} x={sky.x} y={skyY} width={sky.w} height={H} rx={rx} fill={SKY} data-day={last} data-key="sky" style={{ ["--r" as string]: courses.length }} />
          </svg>
          {tip && (
            <span className={`lc-wall-tip lc-mono is-${tip.edge}`} style={{ left: tip.x, top: tip.y }} aria-hidden="true">
              {tip.label}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/** The wall, laid once as it scrolls in. Keyed on ?t6 and the Tune panel's "Lay again" by Record, so either lays it again. */
function LaidWall({ date, months }: { date: SampleDate; months: Month[] }) {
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
    <div ref={wrap} className={`lc-record-wall ${laid ? "is-laid" : ""}`}>
      <Wall months={months} date={date} W={1200} J={4} split={2} className="lc-hide-sm" />
      <Wall months={months.slice(-3)} date={date} W={600} J={5} split={4} className="lc-show-sm" />
    </div>
  );
}

export function Record({ date, months }: { date: SampleDate; months: Month[] }) {
  const { tune, replay } = useTuneContext();

  return (
    <>
      <ol className="lc-plates" aria-label="Dated records, oldest first">
        {PLATES.map((p) => (
          <li key={p.src} className="lc-plate">
            <div className="lc-plate-img">
              <Image src={`${p.src}-1280.webp`} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 760px) 30vw, 290px" style={{ objectPosition: p.pos }} />
            </div>
            <span className="lc-plate-when lc-mono">{p.when}</span>
            <span className="lc-stamp lc-plate-credit">{p.credit}</span>
          </li>
        ))}
        <li className="lc-stamps-sm lc-show-sm" aria-hidden="true">
          {PLATES.map((p) => (
            <span key={p.src} className="lc-stamp">
              {p.credit}
            </span>
          ))}
        </li>
        <li className="lc-plate lc-plate-pdf">
          <div className="lc-plate-img lc-plate-paper">
            <ReportSheet date={date} crop strip className="lc-sheet-plate" />
          </div>
          <span className="lc-plate-when lc-mono">{date.y}</span>
          <span className="lc-stamp">Klarable Field, sample daily report for Tower B, {date.long}. Sample company.</span>
        </li>
      </ol>
      <LaidWall key={`${tune.t6}-${replay}`} date={date} months={months} />
      <p className="lc-wall-label lc-hide-sm">Tower B, sample project and invented data. One block per working day, two rows per month. Hover a block to see that day.</p>
      <p className="lc-wall-label lc-show-sm">Tower B, sample project and invented data, the last three months. One block per working day. Tap a block to see that day.</p>
    </>
  );
}
