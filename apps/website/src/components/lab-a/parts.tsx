// Lab A: shared drawing parts (server components). The drawing sheet, the PDF, the wall, the open block, the seal.
import type { CSSProperties, ReactNode } from "react";
import { COMPANY, DELAY, ENGINEER, EQUIPMENT, ON_SITE, PHOTOS, SENT, SITE, TEST_FAIL, TOMORROW, TRADES, WEATHER, WORK, hhmm, type SampleDate } from "./sample-day";

const f = (n: number) => +n.toFixed(2);

/** One wall unit: soft top corners, tighter foot corners (brand device). */
export function unitD(x: number, y: number, w: number, h: number) {
  const rt = Math.min(0.2 * h, 3), rb = Math.min(0.08 * h, 1.5);
  return `M${f(x + rt)} ${f(y)}H${f(x + w - rt)}A${rt} ${rt} 0 0 1 ${f(x + w)} ${f(y + rt)}V${f(y + h - rb)}A${rb} ${rb} 0 0 1 ${f(x + w - rb)} ${f(y + h)}H${f(x + rb)}A${rb} ${rb} 0 0 1 ${f(x)} ${f(y + h - rb)}V${f(y + rt)}A${rt} ${rt} 0 0 1 ${f(x + rt)} ${f(y)}Z`;
}

export const joint = (h: number) => Math.max(0.1 * h, h < 20 ? 2 : 1.5);

/** Running-bond course: unit x positions for a run of `n` units, odd courses offset by half a step. */
export function coursePieces(n: number, h: number, odd: boolean) {
  const uw = 1.9 * h, j = joint(h), step = uw + j, x0 = odd ? step / 2 : 0;
  return Array.from({ length: n }, (_, k) => ({ x: x0 + k * step, w: uw }));
}

/** The open block: stone body, see-through eyes, ink pupils (brand/handoff/crew/svg/crew-focused.svg). */
export function AwakeBlock({ width, className = "", style, closed = false, look = 0 }: { width: number; className?: string; style?: CSSProperties; closed?: boolean; look?: number }) {
  return (
    <svg className={`la-awake ${closed ? "is-closed" : ""} ${className}`} style={{ ...style, ["--look" as string]: look }} width={width} height={width * (1 / 1.9)} viewBox="-0.95 -1 1.9 1" aria-hidden="true">
      <path
        fill="#CDC2B3"
        fillRule="evenodd"
        d="m -0.95,-0.8 c 0,-0.1105 0.0895,-0.2 0.2,-0.2 h 1.5 c 0.1105,0 0.2,0.0895 0.2,0.2 v 0.72 C 0.95,-0.0358 0.9142,0 0.87,0 h -1.74 c -0.0442,0 -0.08,-0.0358 -0.08,-0.08 z m 0.5257,0.242 0.0071,0.2544 c 0.0013,0.0462 0.0398,0.0836 0.086,0.0836 h 0.1824 c 0.0462,0 0.0847,-0.0374 0.086,-0.0836 l 0.0065,-0.2328 c 6e-4,-0.0221 -0.0167,-0.041 -0.0388,-0.0423 l -0.2904,-0.017 c -0.0221,-0.0013 -0.0394,0.0156 -0.0388,0.0377 z m 0.4806,0.0216 0.0065,0.2328 c 0.0013,0.0462 0.0398,0.0836 0.086,0.0836 h 0.1824 c 0.0462,0 0.0847,-0.0374 0.086,-0.0836 L 0.4243,-0.558 c 6e-4,-0.0221 -0.0167,-0.039 -0.0388,-0.0377 l -0.2904,0.017 C 0.073,-0.5774 0.0557,-0.5585 0.0563,-0.5364 Z"
      />
      <g className="la-pupils">
        <circle cx="-0.187" cy="-0.387" r="0.1045" fill="#1D2B45" />
        <circle cx="0.293" cy="-0.387" r="0.1045" fill="#1D2B45" />
      </g>
      <g className="la-lids" fill="#CDC2B3">
        <rect x="-0.44" y="-0.62" width="0.4" height="0.42" />
        <rect x="0.04" y="-0.62" width="0.4" height="0.42" />
      </g>
    </svg>
  );
}

/** The seal: "Sent" over the time, pressed once. */
export function Seal({ pressed = true, className = "" }: { pressed?: boolean; className?: string }) {
  return (
    <span className={`la-seal ${pressed ? "is-pressed" : ""} ${className}`} aria-hidden={!pressed}>
      <span>Sent</span>
      <b>{SENT}</b>
    </span>
  );
}

/** A drawing sheet: 1 px ink frame, inner hairline, zone numbers, title block bottom right inside the hairline. */
export function Sheet({ children, sheet, drawing, date, className = "", zones = 8, extra, id }: { children: ReactNode; sheet: string; drawing: string; date: SampleDate; className?: string; zones?: number; extra?: ReactNode; id?: string }) {
  return (
    <div className={`la-sheet ${className}`} id={id}>
      <div className="la-zt" aria-hidden="true">{Array.from({ length: zones }, (_, i) => <i key={i}>{i + 1}</i>)}</div>
      <div className="la-zs" aria-hidden="true">{["A", "B", "C", "D"].map((z) => <i key={z}>{z}</i>)}</div>
      <div className="la-sheet-in">{children}</div>
      <div className="la-tblock" aria-hidden="true">
        {extra}
        <div><span>Project</span>{SITE.split(",")[0]}</div>
        <div><span>Drawing</span>{drawing}</div>
        <div><span>Date</span>{date.short} {date.year}</div>
        <div><span>Sheet</span>{sheet}</div>
      </div>
    </div>
  );
}

export function pdfLabel(date: SampleDate) {
  return `Sample daily report for ${SITE}, ${date.long}: ${ON_SITE} people on site, tower crane stopped by wind from ${hhmm(DELAY.from)} to ${hhmm(DELAY.to)}, sent by ${ENGINEER} at ${SENT}.`;
}

export type Line = { main: string; sub?: string };

/** The sample report's seven lines, in PDF order: weather, manpower, equipment, work done, delays, photos, tomorrow. */
export const DEFAULT_LINES: Line[] = [
  { main: WEATHER },
  { main: `${ON_SITE} on site`, sub: TRADES.map((t) => `${t.label} ${t.count}`).join(" · ") },
  { main: EQUIPMENT.join(" · ") },
  { main: WORK[0], sub: WORK.slice(1).join(" · ") },
  { main: `${DELAY.what}, ${hhmm(DELAY.from)} to ${hhmm(DELAY.to)}`, sub: `${hhmm(TEST_FAIL.at)} ${TEST_FAIL.text}` },
  { main: String(PHOTOS) },
  { main: `${TOMORROW.what}, ${hhmm(TOMORROW.at)}. ${TOMORROW.pump}` },
];

const ROW_NAMES = ["Weather", "Manpower", "Equipment", "Work done", "Delays", "Photos", "Tomorrow"];
const ROW_KEYS = ["weather", "manpower", "equipment", "work", "delay", "photos", "tomorrow"];

/** The evening PDF, page 1. Rows carry data-row so the hero can draw leaders to them. `lines` lets the
 *  taken-apart sheet assemble the same page from the reader's edits. */
export function PdfPage1({ date, seal = false, crop = false, className = "", lines = DEFAULT_LINES, label }: { date: SampleDate; seal?: boolean; crop?: boolean; className?: string; lines?: Line[]; label?: string }) {
  const shown = crop ? [1, 4] : [0, 1, 2, 3, 4, 5, 6];
  return (
    <div className={`la-pdf ${crop ? "is-crop" : ""} ${className}`} role="img" aria-label={label ?? pdfLabel(date)} data-nosnippet="">
      {!crop && (
        <div className="la-phead">
          <div><span className="la-pco">{COMPANY}</span><b className="la-ptitle">Daily site report</b></div>
          <span className="la-pmeta">{date.short}</span>
        </div>
      )}
      <div className="la-psite" data-row="sender">
        {crop ? <div className="la-cr1"><b>{SITE}</b><span>{date.short}</span></div> : <><b>{SITE}</b><span>{date.long}</span></>}
        <span className="la-psent">Sent by {ENGINEER}, {SENT}</span>
      </div>
      <dl className="la-prows">
        {shown.map((i) => {
          const l = lines[i]!;
          return (
            <div className="la-pr" data-row={ROW_KEYS[i]} key={i}>
              <dt>{ROW_NAMES[i]}</dt>
              {i === 5 ? (
                <dd>{Array.from({ length: Math.min(4, Number(l.main)) }, (_, k) => <i className="la-ph" key={k} />)}<em>{l.main}</em></dd>
              ) : (
                <dd>{l.main}{l.sub && <span>{l.sub}</span>}</dd>
              )}
            </div>
          );
        })}
      </dl>
      {!crop && <div className="la-pfoot"><span>Sent by {ENGINEER}, {SENT}</span><span>Page 1 of 3</span></div>}
      {seal && <Seal />}
    </div>
  );
}

/** Squared running bond (B3): full courses span exactly `width`; odd courses start and end with a half-bat,
 *  so both ends are plumb and there is no sliver. Units stretch a hair (under 3%) so n units fill the width. */
export function bond(width: number, h: number) {
  const j = joint(h), step0 = 1.9 * h + j;
  const n = Math.max(2, Math.floor((width + j) / step0));
  const uw = (width + j) / n - j, step = uw + j, hb = (uw - j) / 2;
  const course = (odd: boolean, count = n) => {
    const out: { x: number; w: number }[] = [];
    if (!odd) for (let k = 0; k < count; k++) out.push({ x: k * step, w: uw });
    else {
      out.push({ x: 0, w: hb });
      for (let k = 0; k < count - 1; k++) out.push({ x: hb + j + k * step, w: uw });
      if (count >= n) out.push({ x: width - hb, w: hb });
    }
    return out;
  };
  return { n, uw, step, j, course };
}

/** A wall: `rows` full courses under a top course of `topUnits` units, the last of them today's Sky unit. Then
 *  either the open block in the next slot (awake), a drowsy block, or nothing. Seated on a ground line. */
export function WallSvg({ width, h, rows = 2, topUnits, block = "awake", lay = true, ground = 0, sky = true, className = "" }: { width: number; h: number; rows?: number; topUnits?: number; block?: "awake" | "drowsy" | "none"; lay?: boolean; ground?: number; sky?: boolean; className?: string }) {
  const b = bond(width, h);
  const top = topUnits === undefined ? b.n : topUnits < 0 ? b.n + topUnits : Math.min(topUnits, b.n);
  const H = (rows + 1) * (h + b.j);
  const courses = Array.from({ length: rows + 1 }, (_, r) => {
    const fromBottom = rows - r;
    const isTop = r === 0;
    return { y: r * (h + b.j), pieces: b.course(fromBottom % 2 === 1, isTop ? top : b.n), isTop };
  });
  const topRow = courses[0]!;
  const skyP = sky ? topRow.pieces[topRow.pieces.length - 1]! : null;
  const rest = courses.map((c) => (c.isTop && skyP ? c.pieces.slice(0, -1) : c.pieces));
  const lastP = topRow.pieces[topRow.pieces.length - 1];
  const next = lastP ? lastP.x + lastP.w + b.j : 0;
  return (
    <div className={`la-wallstrip ${className}`} style={{ width, height: H + (ground ? 1 : 0) }} aria-hidden="true">
      <svg width={width} height={H + 1} viewBox={`0 0 ${width} ${H + 1}`}>
        {rest.map((ps, i) => (
          <path key={i} fill={i % 2 ? "#D9D4CB" : "#DDD8CF"} d={ps.map((p) => unitD(p.x, courses[i]!.y, p.w, h)).join("")} />
        ))}
        {skyP && <path className={lay ? "la-lay" : ""} fill="#7AB3E0" d={unitD(skyP.x, topRow.y, skyP.w, h)} />}
        {ground ? <path d={`M${-ground} ${H + 0.5}H${width + ground}`} stroke="#1D2B45" strokeWidth="1" /> : null}
      </svg>
      {block !== "none" && next + b.uw <= width + 0.5 && (
        <AwakeBlock width={b.uw} closed={block === "drowsy"} className={block === "awake" ? "la-awake-blink" : "la-drowsy"} style={{ position: "absolute", left: next, top: topRow.y }} />
      )}
    </div>
  );
}

/** Credits on a perforated stamp plate. */
export function StampPlate({ children }: { children: ReactNode }) {
  return <p className="la-stamp">{children}</p>;
}
