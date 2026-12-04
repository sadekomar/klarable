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

/** A drawing sheet: 1 px ink frame, inner hairline, zone numbers, title block bottom right. */
export function Sheet({ children, sheet, drawing, date, className = "", zones = 8 }: { children: ReactNode; sheet: string; drawing: string; date: SampleDate; className?: string; zones?: number }) {
  return (
    <div className={`la-sheet ${className}`}>
      <div className="la-zt" aria-hidden="true">{Array.from({ length: zones }, (_, i) => <i key={i}>{i + 1}</i>)}</div>
      <div className="la-zs" aria-hidden="true">{["A", "B", "C", "D"].map((z) => <i key={z}>{z}</i>)}</div>
      <div className="la-sheet-in">{children}</div>
      <div className="la-tblock" aria-hidden="true">
        <div><span>Project</span>{SITE.split(",")[0]}, sample</div>
        <div><span>Drawing</span>{drawing}</div>
        <div><span>Date</span>{date.short} {date.year}</div>
        <div><span>Sheet</span>{sheet} of 04</div>
      </div>
    </div>
  );
}

export function pdfLabel(date: SampleDate) {
  return `Sample daily report for ${SITE}, ${date.long}: ${ON_SITE} people on site, tower crane stopped by wind from ${hhmm(DELAY.from)} to ${hhmm(DELAY.to)}, sent by ${ENGINEER} at ${SENT}.`;
}

/** The evening PDF, page 1. `rowRef` names rows so the hero can draw leaders to them. */
export function PdfPage1({ date, seal = false, crop = false, className = "" }: { date: SampleDate; seal?: boolean; crop?: boolean; className?: string }) {
  return (
    <div className={`la-pdf ${crop ? "is-crop" : ""} ${className}`} role="img" aria-label={pdfLabel(date)} data-nosnippet="">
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
        {!crop && <div className="la-pr"><dt>Weather</dt><dd>{WEATHER}</dd></div>}
        <div className="la-pr" data-row="manpower"><dt>Manpower</dt><dd>{ON_SITE} on site<span>{TRADES.map((t) => `${t.label} ${t.count}`).join(" · ")}</span></dd></div>
        {!crop && <div className="la-pr"><dt>Equipment</dt><dd>{EQUIPMENT.join(" · ")}</dd></div>}
        {!crop && <div className="la-pr"><dt>Work done</dt><dd>{WORK[0]}<span>{WORK.slice(1).join(" · ")}</span></dd></div>}
        <div className="la-pr" data-row="delay"><dt>Delays</dt><dd>Tower crane stopped by wind, {hhmm(DELAY.from)} to {hhmm(DELAY.to)}<span>{hhmm(TEST_FAIL.at)} {TEST_FAIL.text}</span></dd></div>
        {!crop && <div className="la-pr"><dt>Photos</dt><dd><i className="la-ph" /><i className="la-ph" /><i className="la-ph" /><i className="la-ph" /><em>{PHOTOS}</em></dd></div>}
        {!crop && <div className="la-pr"><dt>Tomorrow</dt><dd>{TOMORROW.what}, {hhmm(TOMORROW.at)}. {TOMORROW.pump}</dd></div>}
      </dl>
      {!crop && <div className="la-pfoot"><span>Sent by {ENGINEER}, {SENT}</span><span>Page 1 of 3</span></div>}
      {seal && <Seal />}
    </div>
  );
}

/** A short wall strip: `rows` full courses under a top course that ends in today's Sky unit, then the open block. */
export function WallStrip({ width, h, rows = 2, topUnits, awake = true, lay = true, className = "" }: { width: number; h: number; rows?: number; topUnits: number; awake?: boolean; lay?: boolean; className?: string }) {
  const j = joint(h), uw = 1.9 * h, step = uw + j;
  const nFull = Math.floor((width - step / 2) / step);
  const H = (rows + 1) * (h + j);
  const courses: { y: number; pieces: { x: number; w: number }[]; top: boolean }[] = [];
  for (let r = 0; r <= rows; r++) {
    const fromBottom = rows - r;
    const top = r === 0;
    courses.push({ y: r * (h + j) + j, pieces: coursePieces(top ? topUnits : nFull, h, fromBottom % 2 === 1), top });
  }
  const sky = courses[0]!.pieces[topUnits - 1]!;
  const rest = courses.map((c) => (c.top ? c.pieces.slice(0, -1) : c.pieces));
  return (
    <div className={`la-wallstrip ${className}`} style={{ width, height: H }} aria-hidden="true">
      <svg width={width} height={H} viewBox={`0 0 ${width} ${H}`}>
        {rest.map((ps, i) => (
          <path key={i} fill={i % 2 ? "#D9D4CB" : "#DDD8CF"} d={ps.map((p) => unitD(p.x, courses[i]!.y, p.w, h)).join("")} />
        ))}
        <path className={lay ? "la-lay" : ""} fill="#7AB3E0" d={unitD(sky.x, courses[0]!.y, sky.w, h)} />
      </svg>
      {awake && <AwakeBlock width={uw} className="la-awake-blink" style={{ position: "absolute", left: sky.x + step, top: courses[0]!.y }} />}
    </div>
  );
}

/** Credits on a perforated stamp plate. */
export function StampPlate({ children }: { children: ReactNode }) {
  return <p className="la-stamp">{children}</p>;
}
