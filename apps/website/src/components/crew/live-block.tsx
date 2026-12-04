"use client";

import { useEffect, useId, useRef } from "react";

// The crew block, alive. Same geometry as brand/handoff/crew/crew.py (the 1.9 : 1 unit, option 14 eyes cut as
// holes, plain round ink pupils), animated in code so states morph into each other instead of swapping files:
// it blinks, follows the cursor, glances around when you stop moving, hops when pressed, and celebrates on "done".
// Under prefers-reduced-motion it holds the end pose and never moves.

export type Expression = "neutral" | "focused" | "thinking" | "pleased" | "done" | "asleep" | "drowsy";
export type CrewColour = "closer" | "counter" | "planner" | "chaser";

type Params = { lid: number; lidL: number | null; lidR: number | null; cheek: number; tilt: number; px: number | null; py: number | null };

const L0 = 0.18;
const EXPR: Record<Expression, Partial<Params>> = {
  neutral: {},
  focused: { lid: L0 + 0.14, px: 0.62, py: 0.35, tilt: 0.18 },
  thinking: { lid: 0, lidL: 0.12, lidR: 0, px: 0.55, py: -1 },
  pleased: { lid: 0, cheek: 0.32 },
  done: { lid: 0, cheek: 0.62 },
  asleep: { lid: 0.84, tilt: -0.25 },
  drowsy: { lid: L0 + 0.22, tilt: -0.15, py: 0.2 },
};

const FILL: Record<CrewColour, string> = {
  closer: "var(--color-stone-400)",
  counter: "var(--color-sun-300)",
  planner: "var(--color-sky-700)",
  chaser: "var(--color-coral-500)",
};

// option 14
const E = { w: 0.38, h: 0.54, gap: 0.1, yb: -0.22, pr: 0.55, rb: 0.22, taper: 0.92 };
const YT = E.yb - E.h;
const W = 1.9;

const f = (n: number) => +n.toFixed(4);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/** Rounded polygon, one radius per corner (port of crew.py rpath, smooth 0). */
function rpoly(pts: [number, number][], rads: number[]) {
  const m = pts.length;
  let d = "";
  for (let i = 0; i < m; i++) {
    const v = pts[i]!, pv = pts[(i - 1 + m) % m]!, nx = pts[(i + 1) % m]!, r = rads[i]!;
    const towards = (a: [number, number], b: [number, number], dist: number): [number, number] => {
      const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
      dist = Math.min(dist, L / 2);
      return [a[0] + (dx / L) * dist, a[1] + (dy / L) * dist];
    };
    const a = towards(v, pv, r), b = towards(v, nx, r), k = 0.5523;
    const c1 = [a[0] + (v[0] - a[0]) * k, a[1] + (v[1] - a[1]) * k];
    const c2 = [b[0] + (v[0] - b[0]) * k, b[1] + (v[1] - b[1]) * k];
    d += `${i ? "L" : "M"}${f(a[0])} ${f(a[1])}C${f(c1[0]!)} ${f(c1[1]!)} ${f(c2[0]!)} ${f(c2[1]!)} ${f(b[0])} ${f(b[1])}`;
  }
  return d + "Z";
}

function unit(x: number, y: number, w: number, h: number, rt: number, rb: number) {
  rt = Math.min(rt * h, w / 2);
  rb = Math.min(rb * h, w / 2);
  return `M${f(x + rt)} ${f(y)}H${f(x + w - rt)}A${f(rt)} ${f(rt)} 0 0 1 ${f(x + w)} ${f(y + rt)}V${f(y + h - rb)}A${f(rb)} ${f(rb)} 0 0 1 ${f(x + w - rb)} ${f(y + h)}H${f(x + rb)}A${f(rb)} ${f(rb)} 0 0 1 ${f(x)} ${f(y + h - rb)}V${f(y + rt)}A${f(rt)} ${f(rt)} 0 0 1 ${f(x + rt)} ${f(y)}Z`;
}

const BODY = unit(-W / 2, -1, W, 1, 0.2, 0.08);

/** One eye: the hole path, the cheek ellipse (restores body under a happy eye) and the pupil. */
function eye(side: -1 | 1, p: Params) {
  const cx = side * (E.gap / 2 + E.w / 2), x0 = cx - E.w / 2, ins = (E.w * (1 - E.taper)) / 2;
  const xl = (y: number) => x0 + (ins * (y - YT)) / (E.yb - YT);
  const xr = (y: number) => x0 + E.w - (ins * (y - YT)) / (E.yb - YT);
  let lid = p.lid;
  if (side < 0 && p.lidL != null) lid = Math.max(lid, p.lidL);
  if (side > 0 && p.lidR != null) lid = Math.max(lid, p.lidR);
  lid = clamp(lid, 0, 0.97);
  const ly = YT + lid * E.h, yi = ly + p.tilt * 0.06, yo = ly - p.tilt * 0.06;
  const [a, b] = side < 0 ? [yo, yi] : [yi, yo];
  const rTop = lid >= 0.1 ? 0.04 : lerp((E.w * 0.5) * 0.9, 0.04, lid / 0.1);
  const hole = rpoly(
    [[xl(a), a], [xr(b), b], [xr(E.yb), E.yb], [xl(E.yb), E.yb]],
    [rTop, rTop, E.w * E.rb, E.w * E.rb],
  );
  const ch = p.cheek;
  const top = E.yb - ch * E.h, ry = E.yb - top + 0.35;
  const cheek = ch > 0.005 ? { cx, cy: top + ry, rx: E.w * 0.95, ry, x0 } : null;
  let pupil: { cx: number; cy: number; r: number } | null = null;
  const vt = YT + lid * E.h, vb = E.yb - ch * E.h;
  if (lid < 0.7 && ch < 0.55) {
    let r = (E.pr * E.w) / 2;
    let rest = (vt + vb) / 2;
    if (ch > 0) {
      r = Math.min(r, ((vb - vt) / 2) * 0.98);
      rest -= r * 0.15;
    }
    const ymin = Math.min(rest, vt + r * 1.3), ymax = Math.max(rest, E.yb - r * 1.3);
    const px = p.px ?? 0, py = p.py ?? 0;
    pupil = { cx: cx + px * (E.w / 2 - r), cy: rest + (py > 0 ? py * (ymax - rest) : py * (rest - ymin)), r };
  }
  return { hole, cheek, pupil, x0 };
}

const BURST = Array.from({ length: 14 }, (_, i) => {
  const a = Math.PI * (1.05 + (i / 13) * 0.9);
  const tone = ["var(--color-sun-300)", "var(--color-coral-500)", "var(--color-sky-700)", "var(--color-sky-400)"][i % 4]!;
  return { a, tone };
});

export function LiveBlock({
  expression = "neutral",
  colour = "closer",
  follow = true,
  bed = true,
  burst = true,
  className = "",
  title,
  pressable = true,
  gaze,
}: {
  expression?: Expression;
  colour?: CrewColour;
  /** Follow the cursor when the expression doesn't fix the gaze. */
  follow?: boolean;
  bed?: boolean;
  /** Play the celebration burst when the expression becomes "done". */
  burst?: boolean;
  className?: string;
  title?: string;
  pressable?: boolean;
  /** Fix the gaze (-1..1 each way), overriding the expression and the cursor. */
  gaze?: { x: number; y: number } | null;
}) {
  const uid = useId().replace(/:/g, "");
  const svg = useRef<SVGSVGElement>(null);
  const body = useRef<SVGGElement>(null);
  const holes = useRef<(SVGPathElement | null)[]>([]);
  const clips = useRef<(SVGPathElement | null)[]>([]);
  const cheeks = useRef<(SVGEllipseElement | null)[]>([]);
  const pupils = useRef<(SVGCircleElement | null)[]>([]);
  const burstRef = useRef<SVGGElement>(null);
  const target = useRef(expression);
  const hop = useRef(0);
  const poke = useRef(0);
  const gazeRef = useRef(gaze);
  useEffect(() => {
    gazeRef.current = gaze;
  }, [gaze]);

  useEffect(() => {
    const prev = target.current;
    target.current = expression;
    if (expression === "done" && prev !== "done" && burst) {
      hop.current = performance.now();
      const g = burstRef.current;
      if (g && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        g.classList.remove("crew-burst");
        void g.getBoundingClientRect();
        g.classList.add("crew-burst");
      }
    }
  }, [expression, burst]);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const base: Params = { lid: L0, lidL: null, lidR: null, cheek: 0, tilt: 0, px: null, py: null };
    const cur = { lid: L0, lidL: 0, lidR: 0, cheek: 0, tilt: 0, px: 0, py: 0 };
    const look = { x: 0, y: 0 };
    let lastMove = 0, nextGlance = 0, glance = { x: 0, y: 0 };
    let nextBlink = performance.now() + 1200 + Math.random() * 2500, blinkStart = -1;
    let raf = 0, visible = true;
    const seed = Math.random() * 10;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height * 0.55;
      look.x = clamp((e.clientX - cx) / (window.innerWidth * 0.35), -1, 1);
      look.y = clamp((e.clientY - cy) / (window.innerHeight * 0.4), -1, 1);
      lastMove = performance.now();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(el);

    function apply(p: Params, bodyTransform: string) {
      ([-1, 1] as const).forEach((s, i) => {
        const e = eye(s, p);
        holes.current[i]?.setAttribute("d", e.hole);
        clips.current[i]?.setAttribute("d", e.hole);
        const c = cheeks.current[i];
        if (c) {
          if (e.cheek) {
            c.setAttribute("cx", `${f(e.cheek.cx)}`);
            c.setAttribute("cy", `${f(e.cheek.cy)}`);
            c.setAttribute("rx", `${f(e.cheek.rx)}`);
            c.setAttribute("ry", `${f(e.cheek.ry)}`);
            c.style.display = "";
          } else c.style.display = "none";
        }
        const pu = pupils.current[i];
        if (pu) {
          if (e.pupil) {
            pu.setAttribute("cx", `${f(e.pupil.cx)}`);
            pu.setAttribute("cy", `${f(e.pupil.cy)}`);
            pu.setAttribute("r", `${f(e.pupil.r)}`);
            pu.style.display = "";
          } else pu.style.display = "none";
        }
      });
      body.current?.setAttribute("transform", bodyTransform);
    }

    function tick(now: number) {
      raf = 0;
      if (!visible) return;
      const t = { ...base, ...EXPR[now - poke.current < 900 ? "pleased" : target.current] };
      // gaze: the expression's own gaze wins; otherwise the cursor, or a glance when the cursor rests
      let gx = 0, gy = 0;
      if (follow && now - lastMove < 2500) {
        gx = look.x;
        gy = look.y;
      } else if (follow) {
        if (now > nextGlance) {
          glance = Math.random() < 0.35 ? { x: 0, y: 0 } : { x: Math.random() * 1.6 - 0.8, y: Math.random() * 1.2 - 0.6 };
          nextGlance = now + 1400 + Math.random() * 2600;
        }
        gx = glance.x;
        gy = glance.y;
      }
      const g = gazeRef.current;
      const tx = g ? g.x : t.px ?? gx, ty = g ? g.y : t.py ?? gy;
      const k = reduced ? 1 : 0.16, kp = reduced ? 1 : 0.22;
      cur.lid = lerp(cur.lid, t.lid, k);
      cur.lidL = lerp(cur.lidL, t.lidL ?? 0, k);
      cur.lidR = lerp(cur.lidR, t.lidR ?? 0, k);
      cur.cheek = lerp(cur.cheek, t.cheek, k);
      cur.tilt = lerp(cur.tilt, t.tilt, k);
      cur.px = lerp(cur.px, tx, kp);
      cur.py = lerp(cur.py, ty, kp);
      // blink: 70 ms down, 130 ms up, every 2.5 to 6 s; not while happy or asleep
      let blink = 0;
      const canBlink = !reduced && t.cheek === 0 && t.lid < 0.6;
      if (canBlink && now > nextBlink && blinkStart < 0) blinkStart = now;
      if (blinkStart >= 0) {
        const e = now - blinkStart;
        blink = e < 70 ? e / 70 : e < 200 ? 1 - (e - 70) / 130 : 0;
        if (e >= 200) {
          blinkStart = -1;
          nextBlink = now + 2500 + Math.random() * 3500;
          if (Math.random() < 0.2) nextBlink = now + 260; // a double blink now and then
        }
      }
      const lid = cur.lid + (0.95 - cur.lid) * blink;
      // body: a slow breath, and a hop on press or on "done" (lowered, lands level; no bounce past rest)
      let ty0 = 0, sx = 1, sy = 1, rot = 0;
      if (!reduced) {
        const br = Math.sin(now / 900 + seed) * 0.008;
        sy = 1 + br;
        sx = 1 - br * 0.5;
        const hd = now - hop.current;
        if (hop.current && hd < 620) {
          const u = hd / 620;
          if (u < 0.12) {
            sy *= 1 - 0.07 * (u / 0.12);
            sx *= 1 + 0.04 * (u / 0.12);
          } else if (u < 0.75) {
            const v = (u - 0.12) / 0.63;
            ty0 = -0.32 * Math.sin(Math.PI * v);
            rot = -6 * Math.sin(Math.PI * v);
            sy *= 1 + 0.04 * Math.sin(Math.PI * v);
          } else {
            const v = (u - 0.75) / 0.25;
            sy *= 1 - 0.05 * Math.sin(Math.PI * v);
            sx *= 1 + 0.03 * Math.sin(Math.PI * v);
          }
        }
      }
      apply(
        { lid, lidL: cur.lidL, lidR: cur.lidR, cheek: cur.cheek, tilt: cur.tilt, px: cur.px, py: cur.py },
        `translate(0 ${f(ty0)}) rotate(${f(rot)} 0 -0.5) scale(${f(sx)} ${f(sy)})`,
      );
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [follow]);

  const p0: Params = { lid: L0, lidL: null, lidR: null, cheek: 0, tilt: 0, px: null, py: null, ...EXPR[expression] };
  const e0 = [eye(-1, p0), eye(1, p0)];

  const onPress = () => {
    if (!pressable) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    hop.current = performance.now();
    poke.current = performance.now();
  };

  return (
    <svg
      ref={svg}
      viewBox={burst ? "-1.75 -1.75 3.5 1.95" : bed ? "-1.02 -1.1 2.04 1.24" : "-1.02 -1.1 2.04 1.14"}
      className={className}
      role="img"
      aria-label={title ?? `Klarable crew block, ${expression}`}
      onPointerDown={onPress}
      style={{ overflow: "visible", cursor: pressable ? "pointer" : undefined, touchAction: "manipulation" }}
    >
      <defs>
        <mask id={`m${uid}`} maskUnits="userSpaceOnUse" x="-2" y="-2" width="4" height="2.5">
          <rect x="-2" y="-2" width="4" height="2.5" fill="white" />
          {e0.map((e, i) => (
            <g key={i}>
              <path ref={(n) => { holes.current[i] = n; }} d={e.hole} fill="black" />
              <clipPath id={`cc${uid}${i}`}>
                <rect x={e.x0 - 0.02} y="-1" width={E.w + 0.04} height="1" />
              </clipPath>
              <ellipse
                ref={(n) => { cheeks.current[i] = n; }}
                clipPath={`url(#cc${uid}${i})`}
                cx={e.cheek?.cx ?? 0}
                cy={e.cheek?.cy ?? 0}
                rx={e.cheek?.rx ?? 0}
                ry={e.cheek?.ry ?? 0}
                fill="white"
                style={{ display: e.cheek ? undefined : "none" }}
              />
            </g>
          ))}
        </mask>
        {e0.map((e, i) => (
          <clipPath key={i} id={`p${uid}${i}`}>
            <path ref={(n) => { clips.current[i] = n; }} d={e.hole} />
          </clipPath>
        ))}
      </defs>
      {bed ? <rect x={-W / 2} y="0" width={W} height="0.1" style={{ fill: "var(--color-stone-500)" }} /> : null}
      <g style={{ transformOrigin: "0 0" }}>
        <g ref={body}>
          <g ref={burstRef} className="crew-burst-idle" aria-hidden>
            {BURST.map((b, i) => {
              const r0 = 1.18, r1 = 1.42;
              return (
                <line
                  key={i}
                  x1={f(Math.cos(b.a) * r0 * 1.15)}
                  y1={f(Math.sin(b.a) * r0 - 0.42)}
                  x2={f(Math.cos(b.a) * r1 * 1.15)}
                  y2={f(Math.sin(b.a) * r1 - 0.42)}
                  stroke={b.tone}
                  strokeWidth="0.075"
                  strokeLinecap="round"
                />
              );
            })}
          </g>
          <path d={BODY} mask={`url(#m${uid})`} style={{ fill: FILL[colour] }} />
          {colour === "closer"
            ? [[-0.64, -0.78, 0.026], [0.7, -0.34, 0.022], [0.34, -0.86, 0.017]].map(([x, y, r], i) => (
                <circle key={i} cx={x} cy={y} r={r} style={{ fill: "var(--color-stone-500)" }} />
              ))
            : null}
          {e0.map((e, i) => (
            <g key={i} clipPath={`url(#p${uid}${i})`}>
              <circle
                ref={(n) => { pupils.current[i] = n; }}
                cx={e.pupil?.cx ?? 0}
                cy={e.pupil?.cy ?? 0}
                r={e.pupil?.r ?? 0}
                style={{ fill: "var(--color-ink-900)", display: e.pupil ? undefined : "none" }}
              />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
