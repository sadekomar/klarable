// Sheet K-04, the record: the wall of days. One course per month of Tower B from June, one unit per working day
// (Saturday to Thursday), the last unit Sky. A storey rod gives the months at the bed joints. The string line runs
// from today's unit to the line block. Courses settle and the line draws on a scroll timeline, once, and only
// where the browser supports it and motion is welcome; everywhere else the wall is simply built.
import { coursePieces, joint, unitD } from "./parts";
import { SENT, wallCourses, type SampleDate } from "./sample-day";

const H = 24;

export function RecordWall({ date }: { date: SampleDate }) {
  const courses = wallCourses(date.t);
  const j = joint(H), step = 1.9 * H + j;
  const maxDays = Math.max(...courses.map((c) => c.days.length));
  const W = Math.ceil(maxDays * step + step / 2 + 64);
  const n = courses.length;
  const HH = n * (H + j) + j;
  const rows = courses.map((c, i) => {
    const fromBottom = i;
    const y = HH - (i + 1) * (H + j);
    return { ...c, y, fromBottom, pieces: coursePieces(c.days.length, H, fromBottom % 2 === 1) };
  });
  const top = rows[rows.length - 1]!;
  const sky = top.pieces[top.pieces.length - 1]!;
  const lineY = top.y + 1;
  const endX = W - 10;
  const sx = sky.x + sky.w;
  const sag = (endX - sx) * 0.006;

  return (
    <figure className="la-record" aria-label={`Drawing of a wall for Tower B, a sample project: one block for each working day, one row for each month. The newest block, the latest report, is light blue.`}>
      <div className="la-record-in" style={{ ["--wr" as string]: HH / W }}>
        <ol className="la-rod" aria-hidden="true">
          {rows.map((r) => (
            <li key={r.label} style={{ top: `${((r.y + j / 2) / HH) * 100}%`, height: `${((H + j) / HH) * 100}%` }}>
              <span>{r.label}</span>
            </li>
          ))}
        </ol>
        <div className="la-record-scroll"><div className="la-record-wall">
          <svg viewBox={`0 0 ${W} ${HH}`} preserveAspectRatio="xMinYMax meet" aria-hidden="true">
            {rows.map((r) => {
              const ps = r === top ? r.pieces.slice(0, -1) : r.pieces;
              return (
                <g key={r.label} className="la-course" style={{ ["--c" as string]: r.fromBottom }}>
                  <path fill={r.fromBottom % 2 ? "#D8D3CA" : "#DDD8CF"} d={ps.map((p) => unitD(p.x, r.y, p.w, H)).join("")} />
                </g>
              );
            })}
            <g className="la-course la-course-sky" style={{ ["--c" as string]: n }}>
              <path fill="#7AB3E0" d={unitD(sky.x, top.y, sky.w, H)} />
            </g>
            <g className="la-string" style={{ transformOrigin: `${sx}px ${lineY}px` }}>
              <path d={`M${sx} ${lineY}Q${(sx + endX) / 2} ${lineY + sag * 2} ${endX} ${lineY}`} fill="none" stroke="#1D2B45" strokeOpacity="0.7" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </g>
            <path d={unitD(endX - 2, top.y, 12, H)} fill="#B9B3A8" />
          </svg>
          <p className="la-skytag" style={{ left: `${((sky.x + sky.w / 2) / W) * 100}%`, top: `${(top.y / HH) * 100}%` }}>
            <span>Latest report, {date.short}, sent {SENT}</span>
          </p>
        </div></div>
      </div>
      <figcaption className="la-mono">Tower B, sample project. One block per working day, one row per month.</figcaption>
    </figure>
  );
}
