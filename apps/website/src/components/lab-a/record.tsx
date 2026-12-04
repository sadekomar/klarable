// Sheet K-04, the record: the wall of days. One course per month of Tower B from June, one unit per working day
// (Saturday to Thursday), the last unit Sky. Each course is as long as its month
// has working days (running bond, odd courses open with a half-bat closer), so the wall's right edge is ragged. The
// month in progress is the top course; the mason's line runs from today's unit to the pin at the far corner.
// The wall itself is static HTML; only the line draws, once, on a scroll timeline where motion is welcome.
import { joint, unitD } from "./parts";
import { SENT, wallCourses, type SampleDate } from "./sample-day";

const H = 24;

export function RecordWall({ date }: { date: SampleDate }) {
  const courses = wallCourses(date.t);
  const j = joint(H), step0 = 1.9 * H + j;
  const full = courses.slice(0, -1);
  const maxDays = Math.max(...full.map((c) => c.days.length), 1);
  const L = maxDays * step0 + (1.9 * H - j) / 2;
  const PIN = 44;
  const W = Math.ceil(L + PIN);
  const n = courses.length;
  const T = 18; // room above the top course for the pin head
  const HH = T + n * (H + j) + 2;
  const GL = T + n * (H + j) - j + 0.5;

  const rows = courses.map((c, i) => {
    const y = T + (n - 1 - i) * (H + j);
    const odd = i % 2 === 1;
    const isTop = i === n - 1;
    const k = c.days.length;
    const pieces: { x: number; w: number }[] = [];
    if (isTop) {
      const hb = (1.9 * H - j) / 2;
      const x0 = odd ? hb + j : 0;
      if (odd) pieces.push({ x: 0, w: hb });
      for (let d = 0; d < k; d++) pieces.push({ x: x0 + d * step0, w: 1.9 * H });
    } else {
      // One unit per working day at true length, so a short month is a short course. Odd courses open with a
      // half-bat closer for the bond; the far end stays where the month ended.
      const hb = (1.9 * H - j) / 2, x0 = odd ? hb + j : 0;
      if (odd) pieces.push({ x: 0, w: hb });
      for (let d = 0; d < k; d++) pieces.push({ x: x0 + d * step0, w: 1.9 * H });
    }
    return { ...c, y, odd, isTop, pieces };
  });
  const top = rows[n - 1]!;
  const sky = top.pieces[top.pieces.length - 1]!;
  const lineY = top.y + 1.5;
  const sx = sky.x + sky.w + 1;
  const pinX = L + 14;

  return (
    <figure className="la-record" aria-label="Drawing of a wall for Tower B, a sample project: one block for each working day, one row for each month. The newest block, the latest report, is light blue.">
      <div className="la-record-in" style={{ ["--wr" as string]: HH / W }}>
        <ol className="la-rod" aria-hidden="true">
          {rows.map((r) => (
            <li key={r.label} style={{ top: `${((r.y - j / 2) / HH) * 100}%`, height: `${((H + j) / HH) * 100}%` }}>
              <span>{r.label}</span>
            </li>
          ))}
        </ol>
        <div className="la-record-scroll"><div className="la-record-wall">
          <svg viewBox={`0 0 ${W} ${HH}`} aria-hidden="true">
            {rows.map((r) => {
              const ps = r.isTop ? r.pieces.slice(0, -1) : r.pieces;
              return <path key={r.label} fill={r.odd ? "#D8D3CA" : "#DDD8CF"} d={ps.map((p) => unitD(p.x, r.y, p.w, H)).join("")} />;
            })}
            <path fill="#7AB3E0" d={unitD(sky.x, top.y, sky.w, H)} />
            <path d={`M-6 ${GL}H${L + 6}`} stroke="#1D2B45" strokeWidth="1" />
            <g className="la-string" style={{ transformOrigin: `${sx}px ${lineY}px` }}>
              <path d={`M${sx} ${lineY}H${pinX}`} stroke="#1D2B45" strokeOpacity="0.75" strokeWidth="1" />
            </g>
            <g stroke="#1D2B45" fill="none" strokeWidth="1.2">
              <path d={`M${pinX} ${lineY - 10}V${GL}`} />
              <circle cx={pinX} cy={lineY - 13} r="3" fill="#fff" />
            </g>
          </svg>
          <p className="la-skytag" style={{ left: `${((sky.x + sky.w / 2) / W) * 100}%`, top: `${(top.y / HH) * 100}%` }}>
            <span>Latest report, {date.short}, sent {SENT}</span>
          </p>
        </div></div>
      </div>
      <figcaption>Tower B, sample project. One block per working day, one row per month.</figcaption>
    </figure>
  );
}
