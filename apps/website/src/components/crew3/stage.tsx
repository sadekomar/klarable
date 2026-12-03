"use client";

import { forwardRef, useEffect, useId, useImperativeHandle, useMemo, useRef } from "react";
import { build, EXPRESSIONS, MEMBERS, NEUTRAL_FACE, type CrewKind, type Expression, type Face, type Pose } from "./geometry";

// The crew, alive. One requestAnimationFrame loop per stage, a fixed 1/120 s step, springs tuned like concrete
// (damping ratio 0.65 and up, at most 7% overshoot: weight, never jelly). Two speed layers: the eyes lead,
// the body follows. They blink before a big glance, crouch before a hop, hold the squash for two frames on
// landing, glance at each other when you stop moving, and react to the page (report sent). Paths are written
// through refs; React renders the DOM once. Reduced motion shows the rest frame and swaps faces instantly.

export type Placed = {
  kind: CrewKind;
  x: number; // foot position in H
  y?: number;
  yaw?: number; pitch?: number; roll?: number; // rest pose, degrees
  expression?: Expression;
  /** Rests across two others as a lintel (the Planner in the doorway). */
  lintel?: { left: CrewKind; right: CrewKind };
};

export type CrewHandle = {
  sent: () => void;
  poke: (kind: CrewKind) => void;
  hop: (kind: CrewKind, h?: number) => void;
  setExpression: (kind: CrewKind | "all", e: Expression, ms?: number) => void;
  lookAt: (pt: { x: number; y: number } | null, ms?: number) => void;
};

// body springs per member: ω (rad/s), ζ
const BODY: Record<CrewKind, [number, number]> = { chaser: [15, 0.65], counter: [13, 0.7], closer: [9, 0.8], planner: [8, 0.9] };
const G = 14; // H/s²
const DT = 1 / 120;

type Spring = { x: number; v: number; t: number };
const sp = (x: number): Spring => ({ x, v: 0, t: x });
function step(s: Spring, w: number, z: number) {
  s.v += (-2 * z * w * s.v - w * w * (s.x - s.t)) * DT;
  s.x += s.v * DT;
}

type State = {
  p: Placed;
  yaw: Spring; pitch: Spring; roll: Spring; tx: Spring; sy: Spring; fu: Spring; fv: Spring;
  ty: number; vy: number; air: boolean; hold: number; crouch: number; pendingHop: number;
  face: Face; target: Expression; override: { e: Expression; until: number } | null;
  blinkAt: number; blinkStart: number; lastG: number;
  glance: { x: number; y: number; until: number };
  shift: number; shiftAt: number;
  top: number; footX: number;
};

const easeBlink = (t: number) => (t < 95 ? smooth(t / 95) : t < 128 ? 1 : t < 260 ? 1 - smooth((t - 128) / 132) : 0);
function smooth(t: number) { return t * t * (3 - 2 * t); }

export const CrewStage = forwardRef<CrewHandle, {
  members: Placed[];
  size: number; // px per H
  follow?: boolean;
  facet?: boolean;
  className?: string;
  label?: string;
  pad?: number; // headroom in H for hops and the lintel
  /** Drop each member in from above when the stage first shows, one after another. */
  entrance?: boolean;
}>(function CrewStage({ members, size, follow = true, facet = true, className = "", label = "The Klarable crew", pad = 0.35, entrance = false }, ref) {
  const uid = useId().replace(/[^a-z0-9]/gi, "");
  const svg = useRef<SVGSVGElement>(null);
  const els = useRef<Record<string, { side: SVGPathElement | null; face: SVGPathElement | null; wall: SVGPathElement | null; see: SVGPathElement | null; back: SVGPathElement | null }>>({});
  const api = useRef<CrewHandle | null>(null);

  // rest frame (also the server render and the reduced-motion frame)
  const rest = useMemo(() => {
    const out: Record<string, ReturnType<typeof build>> = {};
    const tops: Record<string, { top: number; x: number }> = {};
    for (const p of members) {
      if (p.lintel) continue;
      const b = build(p.kind, { yaw: p.yaw ?? 0, pitch: p.pitch ?? 0, roll: p.roll ?? 0, tx: p.x, ty: p.y ?? 0, sy: 1 }, face(p.expression ?? "neutral"));
      out[p.kind] = b;
      tops[p.kind] = { top: b.top, x: b.footX };
    }
    for (const p of members) {
      if (!p.lintel) continue;
      const pose = lintelPose(p, tops[p.lintel.left]!, tops[p.lintel.right]!);
      out[p.kind] = build(p.kind, pose, face(p.expression ?? "neutral"));
    }
    return out;
  }, [members]);

  // viewBox from the rest frame, with headroom
  const vb = useMemo(() => {
    let minx = Infinity, maxx = -Infinity, maxy = -Infinity;
    for (const p of members) {
      const mm = MEMBERS[p.kind];
      const b = rest[p.kind]!;
      minx = Math.min(minx, b.footX - mm.W * 0.75);
      maxx = Math.max(maxx, b.footX + mm.W * 0.75);
      maxy = Math.max(maxy, b.top);
    }
    minx -= 0.1; maxx += 0.1;
    return { minx, w: maxx - minx, top: maxy + pad, h: maxy + pad + 0.08 };
  }, [members, rest, pad]);

  useImperativeHandle(ref, () => ({
    sent: () => api.current?.sent(),
    poke: (k) => api.current?.poke(k),
    hop: (k, h) => api.current?.hop(k, h),
    setExpression: (k, e, ms) => api.current?.setExpression(k, e, ms),
    lookAt: (pt, ms) => api.current?.lookAt(pt, ms),
  }));

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const now0 = performance.now();
    const S: State[] = members.map((p, i) => ({
      p,
      yaw: sp(p.yaw ?? 0), pitch: sp(p.pitch ?? 0), roll: sp(p.roll ?? 0), tx: sp(0), sy: sp(1), fu: sp(0), fv: sp(0),
      ty: 0, vy: 0, air: false, hold: 0, crouch: 0, pendingHop: 0,
      face: { ...face(p.expression ?? "neutral") }, target: p.expression ?? "neutral", override: null,
      blinkAt: now0 + 900 + i * 700 + (i * 997) % 1800, blinkStart: -1, lastG: 0,
      glance: { x: 0, y: 0, until: 0 }, shift: 0, shiftAt: now0 + 4000 + i * 2300,
      top: 0, footX: p.x,
    }));
    const byKind = (k: CrewKind) => S.find((s) => s.p.kind === k);
    if (entrance && !reduced) {
      let n = 0;
      for (const s of S) {
        if (s.p.lintel) continue;
        s.ty = 0.55 + n * 0.22; // later members start higher, so they land one after another
        s.air = true; s.vy = 0; n++;
      }
    }
    let pointer: { x: number; y: number; t: number } | null = null;
    let forced: { x: number; y: number; until: number } | null = null;

    const render = (s: State, pose: Pose) => {
      const b = build(s.p.kind, pose, s.face);
      const r = els.current[s.p.kind];
      if (r) {
        r.side?.setAttribute("d", b.side);
        r.face?.setAttribute("d", b.face);
        r.wall?.setAttribute("d", b.wall);
        r.see?.setAttribute("d", b.see);
        r.back?.setAttribute("d", b.back);
      }
      s.top = b.top; s.footX = b.footX;
    };

    const doHop = (s: State, h: number) => {
      if (reduced || s.air) return;
      s.crouch = 80; // ms of anticipation
      s.sy.t = 0.94;
      s.pendingHop = Math.sqrt(2 * G * h);
    };

    api.current = {
      sent: () => S.forEach((s, i) => setTimeout(() => {
        doHop(s, 0.24);
        s.override = { e: "happy", until: performance.now() + 1700 };
      }, i * 90)),
      poke: (k) => { const s = byKind(k); if (!s) return; doHop(s, 0.1); s.override = { e: "pleased", until: performance.now() + 900 }; },
      hop: (k, h = 0.16) => { const s = byKind(k); if (s) doHop(s, h); },
      setExpression: (k, e, ms) => {
        for (const s of S) if (k === "all" || s.p.kind === k) {
          if (ms) s.override = { e, until: performance.now() + ms };
          else s.target = e;
        }
      },
      lookAt: (pt, ms = 1200) => { forced = pt ? { ...pt, until: performance.now() + ms } : null; },
    };

    const onMove = (e: PointerEvent) => { pointer = { x: e.clientX, y: e.clientY, t: performance.now() }; };
    if (follow) window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0, last = performance.now(), acc = 0, visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible && !raf && !reduced) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }, { rootMargin: "200px" });
    io.observe(el);

    function gazeFor(s: State, now: number, rect: DOMRect, vbScale: number) {
      // where each member looks: a forced point, the pointer, an idle glance, or a neighbour
      const cx = rect.left + (s.footX - vb.minx) * vbScale;
      const cy = rect.top + (vb.top - (s.top * 0.6)) * vbScale;
      const pt = forced && now < forced.until ? forced : pointer && now - pointer.t < 2600 ? pointer : null;
      if (pt) {
        const dx = pt.x - cx, dy = pt.y - cy;
        return { gx: dx / (Math.abs(dx) + 0.35 * innerWidth), gy: dy / (Math.abs(dy) + 0.35 * innerHeight) };
      }
      if (now > s.glance.until) {
        const r = Math.abs(Math.sin(now * 0.0013 + s.p.x * 7.1));
        const others = S.filter((o) => o !== s);
        if (r < 0.35 && others.length) {
          const o = others[Math.floor(Math.abs(Math.sin(now * 0.0021 + s.p.x)) * others.length) % others.length]!;
          s.glance = { x: Math.sign(o.footX - s.footX) * 0.7, y: (o.top - s.top) > 0.2 ? -0.45 : 0.1, until: now + 1400 + r * 1500 };
        } else if (r < 0.6) s.glance = { x: 0, y: 0, until: now + 1200 + r * 1600 };
        else s.glance = { x: Math.sin(now * 0.0017 + s.p.x * 3) * 0.75, y: Math.cos(now * 0.0011 + s.p.x) * 0.4 - 0.15, until: now + 1100 + r * 1800 };
      }
      return { gx: s.glance.x, gy: s.glance.y };
    }

    function tick(now: number) {
      raf = 0;
      if (!visible || document.hidden) return;
      acc += Math.min(0.1, (now - last) / 1000);
      last = now;
      const rect = el!.getBoundingClientRect();
      const vbScale = rect.width / vb.w;
      for (const s of S) {
        if (s.p.lintel) continue;
        const [w, z] = BODY[s.p.kind];
        const { gx, gy } = gazeFor(s, now, rect, vbScale);
        // blink before a big gaze shift
        if (Math.abs(gx - s.lastG) > 0.4 && s.blinkStart < 0 && Math.sin(now) > -0.2) s.blinkStart = now;
        s.lastG = gx;
        // weight shift every 7 to 11 s
        if (now > s.shiftAt) { s.shift = s.shift ? 0 : (Math.sin(now) > 0 ? 1 : -1) * 1.6; s.shiftAt = now + 7000 + Math.abs(Math.sin(now * 3.3)) * 4000; }
        s.yaw.t = (s.p.yaw ?? 0) + 24 * gx;
        s.pitch.t = (s.p.pitch ?? 0) + 12 * gy;
        s.roll.t = (s.p.roll ?? 0) - 3 * gx + s.shift;
        s.fu.t = Math.max(-0.1, Math.min(0.1, 0.1 * gx));
        s.fv.t = Math.max(-0.06, Math.min(0.06, -0.06 * gy));
        // face: target expression (or a timed override), eased; blink layered on top
        const e = s.override && now < s.override.until ? s.override.e : s.target;
        const tf = face(e);
        const k = 1 - Math.exp(-((now - last) / 1000 || 1 / 60) / 0.06);
        s.face.lid += (tf.lid - s.face.lid) * Math.max(k, 0.2);
        s.face.tilt += (tf.tilt - s.face.tilt) * Math.max(k, 0.2);
        s.face.cheek += (tf.cheek - s.face.cheek) * Math.max(k, 0.2);
        s.face.scale += (tf.scale - s.face.scale) * Math.max(k, 0.2);
        if (now > s.blinkAt && s.blinkStart < 0 && tf.cheek < 0.1 && tf.lid < 0.5 && !s.air) s.blinkStart = now;
        let blink = 0;
        if (s.blinkStart >= 0) {
          const t = now - s.blinkStart;
          blink = easeBlink(t);
          if (t > 260) { s.blinkStart = -1; s.blinkAt = now + (Math.sin(now * 1.7) > 0.6 ? 300 : 2600 + Math.abs(Math.sin(now)) * 3400); }
        }
        s.face.fu = s.fu.x; s.face.fv = s.fv.x;
        const shown: Face = { ...s.face, lid: s.face.lid + (0.88 - s.face.lid) * blink };
        // anticipation, then the hop
        if (s.crouch > 0) {
          s.crouch -= 1000 / 60;
          if (s.crouch <= 0 && s.pendingHop) { s.vy = s.pendingHop; s.pendingHop = 0; s.air = true; s.sy.t = 1.03; }
        }
        // physics at a fixed step
        let a = acc;
        while (a >= DT) {
          step(s.yaw, w, z); step(s.pitch, w, z); step(s.roll, w, z); step(s.tx, w, z);
          step(s.fu, 24, 0.8); step(s.fv, 24, 0.8);
          if (s.hold > 0) s.hold -= DT; else step(s.sy, 26, 0.7);
          if (s.air) {
            s.vy -= G * DT; s.ty += s.vy * DT;
            if (s.ty <= 0) {
              const vImpact = -s.vy;
              s.ty = 0; s.vy = 0; s.air = false;
              s.sy.t = 1; s.sy.x = Math.max(0.92, 1 - 0.01765 * vImpact * 1.75); s.sy.v = 0; s.hold = 1 / 30;
            }
          }
          a -= DT;
        }
        render(s, { yaw: s.yaw.x, pitch: s.pitch.x, roll: s.roll.x, tx: s.p.x + s.tx.x, ty: (s.p.y ?? 0) + s.ty, sy: s.sy.x });
        // re-render the face changes (render() used s.face; apply the blink)
        const r = els.current[s.p.kind];
        if (r) {
          const b = build(s.p.kind, { yaw: s.yaw.x, pitch: s.pitch.x, roll: s.roll.x, tx: s.p.x + s.tx.x, ty: (s.p.y ?? 0) + s.ty, sy: s.sy.x }, shown);
          r.wall?.setAttribute("d", b.wall); r.see?.setAttribute("d", b.see); r.back?.setAttribute("d", b.back);
        }
      }
      // lintels follow the two units they rest on
      for (const s of S) {
        if (!s.p.lintel) continue;
        const L = byKind(s.p.lintel.left)!, Rr = byKind(s.p.lintel.right)!;
        const pose = lintelPose(s.p, { top: L.top, x: L.footX }, { top: Rr.top, x: Rr.footX });
        const { gx, gy } = gazeFor(s, now, rect, vbScale);
        s.fu.t = 0.1 * gx; s.fv.t = -0.05 * gy;
        let a = acc;
        while (a >= DT) { step(s.fu, 24, 0.8); step(s.fv, 24, 0.8); a -= DT; }
        const e = s.override && now < s.override.until ? s.override.e : s.target;
        const tf = face(e);
        s.face.lid += (tf.lid - s.face.lid) * 0.2; s.face.cheek += (tf.cheek - s.face.cheek) * 0.2; s.face.tilt += (tf.tilt - s.face.tilt) * 0.2; s.face.scale += (tf.scale - s.face.scale) * 0.2;
        if (now > s.blinkAt && s.blinkStart < 0 && tf.cheek < 0.1) s.blinkStart = now;
        let blink = 0;
        if (s.blinkStart >= 0) { const t = now - s.blinkStart; blink = easeBlink(t); if (t > 260) { s.blinkStart = -1; s.blinkAt = now + 3000 + Math.abs(Math.sin(now * 0.7)) * 3000; } }
        s.face.fu = s.fu.x; s.face.fv = s.fv.x;
        render(s, pose);
        const r = els.current[s.p.kind];
        if (r && blink) {
          const b = build(s.p.kind, pose, { ...s.face, lid: s.face.lid + (0.88 - s.face.lid) * blink });
          r.wall?.setAttribute("d", b.wall); r.see?.setAttribute("d", b.see); r.back?.setAttribute("d", b.back);
        }
      }
      acc = acc % DT;
      if (!el!.dataset.ready) el!.dataset.ready = "";
      raf = requestAnimationFrame(tick);
    }
    if (!reduced) raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      api.current = null;
    };
  }, [members, follow, vb, entrance]);

  return (
    <svg
      ref={svg}
      viewBox={`${vb.minx} 0 ${vb.w} ${vb.h}`}
      className={`${entrance ? "k-crew-enter " : ""}${className}`}
      role="img"
      aria-label={label}
      style={{ overflow: "visible", width: vb.w * size, maxWidth: "100%", height: "auto", contain: "layout paint" }}
    >
      <defs>
        {members.map((p) => (
          <g key={p.kind}>
            <clipPath id={`${uid}b${p.kind}`}>
              <path ref={(n) => { (els.current[p.kind] ??= { side: null, face: null, wall: null, see: null, back: null }).back = n; }} d={rest[p.kind]!.back} />
            </clipPath>
            <mask id={`${uid}m${p.kind}`} maskUnits="userSpaceOnUse" x="-20" y="-20" width="40" height="40">
              <rect x="-20" y="-20" width="40" height="40" fill="white" />
              <path ref={(n) => { (els.current[p.kind] ??= { side: null, face: null, wall: null, see: null, back: null }).see = n; }} d={rest[p.kind]!.see} fill="black" clipPath={`url(#${uid}b${p.kind})`} />
            </mask>
          </g>
        ))}
      </defs>
      <g transform={`translate(0 ${vb.top}) scale(1 -1)`}>
        {members.map((p) => {
          const mm = MEMBERS[p.kind];
          const b = rest[p.kind]!;
          const reg = (k: "side" | "face" | "wall") => (n: SVGPathElement | null) => { (els.current[p.kind] ??= { side: null, face: null, wall: null, see: null, back: null })[k] = n; };
          return (
            <g key={p.kind} mask={`url(#${uid}m${p.kind})`} onPointerDown={() => api.current?.poke(p.kind)} style={{ cursor: "pointer" }}>
              <path ref={reg("side")} d={b.side} fill={facet ? mm.side : mm.fill} />
              <path ref={reg("face")} d={b.face} fill={mm.fill} />
              <path ref={reg("wall")} d={b.wall} fill={facet ? mm.wall : mm.fill} />
            </g>
          );
        })}
      </g>
    </svg>
  );
});

function face(e: Expression): Face {
  return { ...NEUTRAL_FACE, ...EXPRESSIONS[e] };
}

function lintelPose(p: Placed, L: { top: number; x: number }, R: { top: number; x: number }): Pose {
  const span = R.x - L.x;
  const ang = (Math.atan2(R.top - L.top, span) * 180) / Math.PI;
  return { yaw: p.yaw ?? -8, pitch: p.pitch ?? 8, roll: ang + (p.roll ?? 0), tx: (L.x + R.x) / 2, ty: Math.min(L.top, R.top) + (Math.abs(R.top - L.top) / 2) - 0.02, sy: 1 };
}
