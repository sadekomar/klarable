"use client";

import { forwardRef, useEffect, useId, useImperativeHandle, useMemo, useRef } from "react";
import { build, faceFor, MEMBERS, type CrewKind, type Expression, type Face, type Pose } from "./geometry";

// The crew, alive. One requestAnimationFrame loop per stage, physics at a fixed 1/120 s step, springs tuned like
// concrete (damping ratio 0.65 and up: weight, never jelly). Two speed layers: the eyes lead, the body follows.
// They breathe and do a small idle beat each, blink before a big glance, crouch before a hop, hold the squash on
// landing, queue hops asked for mid-air, glance at each other when you stop moving, and react to the page.
// The Planner, as a lintel, sits on the inner top corners of the two units it rests on and chases them on its
// own spring. Paths are written through refs; React renders the DOM once. With reduced motion there is no loop:
// faces still swap (and swap back), with no movement.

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
  nudge: (kind: CrewKind, dx: number) => void;
};

const BODY: Record<CrewKind, [number, number]> = { chaser: [15, 0.65], counter: [13, 0.7], closer: [9, 0.8], planner: [8, 0.9] };
const G = 14; // H/s²
const DT = 1 / 120;
const YAW_GAIN = 14;

type Spring = { x: number; v: number; t: number };
const sp = (x: number): Spring => ({ x, v: 0, t: x });
function step(s: Spring, w: number, z: number) {
  s.v += (-2 * z * w * s.v - w * w * (s.x - s.t)) * DT;
  s.x += s.v * DT;
}
const smooth = (t: number) => t * t * (3 - 2 * t);
const blinkCurve = (t: number) => (t < 95 ? smooth(t / 95) : t < 128 ? 1 : t < 260 ? 1 - smooth((t - 128) / 132) : 0);

type State = {
  p: Placed; i: number;
  yaw: Spring; pitch: Spring; roll: Spring; tx: Spring; sy: Spring; fu: Spring; fv: Spring;
  lroll: Spring; lty: Spring; // lintel only
  ty: number; vy: number; air: boolean; hold: number; crouch: number; pendingHop: number; queued: number; releaseAt: number;
  face: Face; target: Expression; override: { e: Expression; until: number } | null;
  blinkAt: number; blinkStart: number; repeat: boolean; lastG: number;
  glance: { x: number; y: number; until: number };
  beatAt: number; beatT: number; nudge: number;
  lastBlinkEnd: number; calmUntil: number; look: { x: number; y: number; until: number }; beatStep: number; gAvg: number;
  showAt: number; exprAt: number; pokes: number; lastPoke: number; fvel: { lid: number; cheek: number; scale: number }; crouchSy: number; takeoffSy: number;
  top: number; footX: number; W: number;
};

type Els = { g: SVGGElement | null; side: SVGPathElement | null; face: SVGPathElement | null; wall: SVGPathElement | null; see: (SVGPathElement | null)[]; back: (SVGPathElement | null)[] };

export const CrewStage = forwardRef<CrewHandle, {
  members: Placed[];
  size: number;
  follow?: boolean;
  facet?: boolean;
  className?: string;
  label?: string;
  pad?: number;
  entrance?: boolean;
}>(function CrewStage({ members, size, follow = true, facet = true, className = "", label = "The Klarable crew", pad = 0.45, entrance = false }, ref) {
  const uid = useId().replace(/[^a-z0-9]/gi, "");
  const svg = useRef<SVGSVGElement>(null);
  const els = useRef<Record<string, Els>>({});
  const api = useRef<CrewHandle | null>(null);
  const reg = (k: CrewKind) => (els.current[k] ??= { g: null, side: null, face: null, wall: null, see: [], back: [] });

  const rest = useMemo(() => {
    const out: Record<string, ReturnType<typeof build>> = {};
    for (const p of members) if (!p.lintel) out[p.kind] = build(p.kind, poseOf(p), faceFor(p.kind, p.expression ?? "neutral"));
    for (const p of members) if (p.lintel) out[p.kind] = build(p.kind, lintelPose(p, out[p.lintel.left]!, out[p.lintel.right]!, p.lintel), faceFor(p.kind, p.expression ?? "neutral"));
    return out;
  }, [members]);

  const vb = useMemo(() => {
    let minx = Infinity, maxx = -Infinity, maxy = -Infinity;
    for (const p of members) {
      const b = rest[p.kind]!;
      minx = Math.min(minx, b.bounds[0]); maxx = Math.max(maxx, b.bounds[2]); maxy = Math.max(maxy, b.top);
    }
    minx -= 0.25; maxx += 0.25;
    return { minx, w: maxx - minx, top: maxy + pad, h: maxy + pad + 0.06 };
  }, [members, rest, pad]);

  useImperativeHandle(ref, () => ({
    sent: () => api.current?.sent(),
    poke: (k) => api.current?.poke(k),
    hop: (k, h) => api.current?.hop(k, h),
    setExpression: (k, e, ms) => api.current?.setExpression(k, e, ms),
    lookAt: (pt, ms) => api.current?.lookAt(pt, ms),
    nudge: (k, dx) => api.current?.nudge(k, dx),
  }));

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const now0 = performance.now();
    const S: State[] = members.map((p, i) => ({
      p, i,
      yaw: sp(p.yaw ?? 0), pitch: sp(p.pitch ?? 0), roll: sp(p.roll ?? 0), tx: sp(0), sy: sp(1), fu: sp(0), fv: sp(0),
      lroll: sp(0), lty: sp(0),
      ty: 0, vy: 0, air: false, hold: 0, crouch: 0, pendingHop: 0, queued: 0, releaseAt: 0,
      face: faceFor(p.kind, p.expression ?? "neutral"), target: p.expression ?? "neutral", override: null,
      blinkAt: now0 + 1100 + i * 900 + ((i * 997) % 1700), blinkStart: -1, repeat: false, lastG: 0,
      glance: { x: 0, y: 0, until: 0 }, beatAt: now0 + 5000 + i * 1700, beatT: -1, nudge: 0,
      lastBlinkEnd: 0, calmUntil: 0, look: { x: 0, y: 0, until: 0 }, beatStep: 0, gAvg: 0,
      showAt: 0, exprAt: now0 + 2600 + i * 700 + ((i * 1663) % 2400), pokes: 0, lastPoke: 0, fvel: { lid: 0, cheek: 0, scale: 0 }, crouchSy: 0.94, takeoffSy: 1.06,
      top: rest[p.kind]!.top, footX: rest[p.kind]!.footX, W: MEMBERS[p.kind].W,
    }));
    const byKind = (k: CrewKind) => S.find((s) => s.p.kind === k);
    const lintels = S.filter((s) => s.p.lintel);
    for (const s of lintels) {
      const L = byKind(s.p.lintel!.left)!, R = byKind(s.p.lintel!.right)!;
      const t = lintelTarget(L, R);
      s.lroll = sp(t.roll); s.lty = sp(t.ty);
    }
    let pointer: { x: number; y: number; t: number } | null = null;
    let forced: { x: number; y: number; until: number } | null = null;

    // hidden until it starts to fall, so nobody hangs frozen in mid-air (the paths exist by now: refs run first)
    const hide = (s: State) => { const g = els.current[s.p.kind]?.g; if (g) g.style.opacity = "0"; };
    if (entrance && !reduced) {
      let n = 0;
      for (const s of S) {
        if (s.p.lintel) continue;
        s.ty = 1.4 + 0.15 * n; s.air = true; s.vy = -3.5; s.releaseAt = s.showAt = now0 + 220 + 120 * n; n++;
        hide(s);
      }
      // the lintel arrives last, after its supports, and falls under gravity onto them
      for (const s of lintels) {
        s.lty.x += 1.6; s.lty.v = -3.5; s.releaseAt = s.showAt = now0 + 220 + 120 * Math.max(0, n - 1) + 260;
        hide(s);
      }
    }

    const write = (s: State, b: ReturnType<typeof build>) => {
      const r = els.current[s.p.kind];
      if (!r) return;
      r.side?.setAttribute("d", b.side);
      r.face?.setAttribute("d", b.face);
      r.wall?.setAttribute("d", b.wall);
      b.see.forEach((d, i) => r.see[i]?.setAttribute("d", d));
      b.back.forEach((d, i) => r.back[i]?.setAttribute("d", d));
    };

    const paintRest = (s: State, e: Expression) => {
      const base = s.p.lintel ? lintelPose(s.p, rest[s.p.lintel.left]!, rest[s.p.lintel.right]!, s.p.lintel) : poseOf(s.p);
      write(s, build(s.p.kind, base, faceFor(s.p.kind, e)));
    };

    const doHop = (s: State, h: number, crouchMs = 120, crouchSy = 0.94, takeoffSy = 1.06) => {
      if (reduced) return;
      if (s.p.lintel) { s.lty.v += Math.sqrt(2 * G * h) * 0.9; s.sy.x = 0.95; return; }
      if (s.air || s.crouch > 0) { s.queued = Math.max(s.queued, h); return; }
      s.crouch = crouchMs;
      s.sy.t = crouchSy;
      s.takeoffSy = takeoffSy;
      s.pendingHop = Math.sqrt(2 * G * h);
    };

    const timedFace = (s: State, e: Expression, ms: number) => {
      s.override = { e, until: performance.now() + ms };
      s.blinkStart = -1; s.calmUntil = performance.now() + 700;
      if (reduced) { paintRest(s, e); setTimeout(() => paintRest(s, s.target), ms); }
    };

    api.current = {
      sent: () => S.forEach((s, i) => setTimeout(() => { doHop(s, 0.32); timedFace(s, "happy", 1700); }, i * 90)),
      poke: (k) => {
        const s = byKind(k); if (!s) return;
        S.filter((o) => o !== s).forEach((o, j) => setTimeout(() => {
          const dir = Math.sign(s.footX - o.footX) || 1;
          o.look = { x: dir * 0.85, y: s.top - o.top > 0.2 ? -0.5 : 0.1, until: performance.now() + 1100 };
          timedFace(o, "surprised", 260);
          if (!o.p.lintel) o.roll.v += dir * 25;
        }, 70 + j * 60));
        s.blinkStart = -1; s.calmUntil = performance.now() + 700;
        const now = performance.now();
        s.pokes = now - s.lastPoke < 2000 ? s.pokes + 1 : 1; s.lastPoke = now;
        if (s.p.lintel) { doHop(s, 0.26); s.lroll.v += (s.pokes % 2 ? -1 : 1) * 90; timedFace(s, "happy", 900); return; }
        s.roll.v += (s.p.kind === "chaser" || s.p.kind === "counter" ? -1 : 1) * 60;
        if (s.pokes === 1) { timedFace(s, "surprised", 260); setTimeout(() => timedFace(s, "pleased", 900), 260); doHop(s, 0.24, 130, 0.88, 1.1); }
        else if (s.pokes === 2) { timedFace(s, "happy", 1200); doHop(s, 0.3, 120, 0.86, 1.12); }
        else { timedFace(s, "happy", 1500); doHop(s, 0.42, 150, 0.84, 1.14); s.yaw.v += 900; }
        s.blinkAt = now + 1400;
      },
      hop: (k, h = 0.16) => { const s = byKind(k); if (!s) return; doHop(s, h); if (s.p.lintel) s.lroll.v += 60; else s.roll.v += (s.i % 2 ? -1 : 1) * 45; },
      setExpression: (k, e, ms) => {
        for (const s of S) if (k === "all" || s.p.kind === k) {
          if (ms) timedFace(s, e, ms);
          else { s.target = e; if (reduced) paintRest(s, e); }
        }
      },
      lookAt: (pt, ms = 1200) => { forced = pt ? { ...pt, until: performance.now() + ms } : null; },
      nudge: (k, dx) => { const s = byKind(k); if (s) s.nudge = dx; },
    };

    const onMove = (e: PointerEvent) => { pointer = { x: e.clientX, y: e.clientY, t: performance.now() }; };
    if (follow) window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0, last = performance.now(), acc = 0, visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible && !raf && !reduced) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }, { rootMargin: "200px" });
    io.observe(el);

    function fadeIn(s: State, now: number) {
      if (now < s.showAt) return;
      const g = els.current[s.p.kind]?.g;
      const t = (now - s.showAt) / 60;
      if (g) g.style.opacity = String(Math.max(0, Math.min(1, t)));
      if (t >= 1) s.showAt = 0;
    }

    // Now and then, while nobody is pointing at them, each member changes face on its own (different per member).
    const IDLE: Record<CrewKind, [Expression, number][]> = {
      closer: [["pleased", 900], ["focused", 1200], ["happy", 700]],
      counter: [["surprised", 450], ["pleased", 800], ["pleased", 800]],
      chaser: [["determined", 700], ["focused", 900], ["worried", 600]],
      planner: [["drowsy", 1500], ["pleased", 900], ["surprised", 400]],
    };
    function idleFace(s: State, now: number, idle: boolean) {
      if (now < s.exprAt) return;
      s.exprAt = now + 2600 + Math.abs(Math.sin(now * 0.37 + s.i * 5)) * 2400;
      if (!idle && Math.sin(now * 0.11 + s.i) > 0.3) return;
      if ((s.override && now < s.override.until) || s.target !== "neutral") return;
      const opts = IDLE[s.p.kind];
      const [e, ms] = opts[Math.floor(Math.abs(Math.sin(now + s.i)) * opts.length) % opts.length]!;
      timedFace(s, e, ms);
      if (e === "surprised") s.blinkAt = now + ms;
      if (s.p.kind === "chaser" && !s.p.lintel) { const n0 = s.nudge; s.nudge = n0 + 0.05 * (s.p.x > 0 ? -1 : 1); setTimeout(() => { s.nudge = n0; }, ms); }
      if (s.p.kind === "closer") s.glance = { x: 0.2, y: -0.7, until: now + ms };
    }

    function gazeFor(s: State, now: number, rect: DOMRect, k: number) {
      if (now < s.look.until) return { gx: s.look.x, gy: s.look.y };
      const cx = rect.left + (s.footX - vb.minx) * k;
      const cy = rect.top + (vb.top - s.top * 0.7) * k;
      const pt = forced && now < forced.until ? forced : pointer && now - pointer.t < 2600 ? pointer : null;
      if (pt) {
        const dx = pt.x - cx, dy = pt.y - cy;
        return { gx: dx / (Math.abs(dx) + 0.18 * innerWidth), gy: dy / (Math.abs(dy) + 0.22 * innerHeight) };
      }
      if (now > s.glance.until) {
        const r = Math.abs(Math.sin(now * 0.0013 + s.p.x * 7.1 + s.i));
        const others = S.filter((o) => o !== s);
        if (r < 0.4 && others.length) {
          const o = others[Math.floor(Math.abs(Math.sin(now * 0.0021 + s.i * 3)) * others.length) % others.length]!;
          s.glance = { x: Math.sign(o.footX - s.footX) * 0.75, y: o.top - s.top > 0.2 ? -0.5 : 0.15, until: now + 1300 + r * 1500 };
        } else if (r < 0.62) s.glance = { x: 0, y: 0, until: now + 1100 + r * 1500 };
        else s.glance = { x: Math.sin(now * 0.0017 + s.i * 3) * 0.8, y: Math.cos(now * 0.0011 + s.i) * 0.45 - 0.15, until: now + 1000 + r * 1700 };
      }
      return { gx: s.glance.x, gy: s.glance.y };
    }

    function faceStep(s: State, now: number, dtMs: number) {
      const e = s.override && now < s.override.until ? s.override.e : s.target;
      const tf = faceFor(s.p.kind, e);
      const k = 1 - Math.exp(-dtMs / 1000 / 0.06);
      s.face.tilt += (tf.tilt - s.face.tilt) * k;
      s.face.flip = tf.flip;
      // lid, cheek and scale ride springs (w 18, z 0.55), so a new face overshoots a little and settles
      const dt = Math.min(0.05, dtMs / 1000);
      for (const f of ["lid", "cheek", "scale"] as const) {
        const fv = s.fvel;
        fv[f] += (-2 * 0.55 * 18 * fv[f] - 18 * 18 * (s.face[f] - tf[f])) * dt;
        s.face[f] += fv[f] * dt;
      }
      s.face.lid = Math.max(0, Math.min(0.95, s.face.lid));
      s.face.cheek = Math.max(0, s.face.cheek);
      s.face.fu += (tf.fu - s.face.fu) * k;
      s.face.fv += (tf.fv - s.face.fv) * k;
      // blinks: on their own clock, never during a hop or a happy face; at most one quick repeat
      if (now > s.blinkAt && now > s.calmUntil && s.blinkStart < 0 && tf.cheek < 0.1 && tf.lid < 0.5 && !s.air) s.blinkStart = now;
      let b = 0;
      if (s.blinkStart >= 0) {
        const t = now - s.blinkStart;
        b = blinkCurve(t);
        if (t > 260) {
          s.blinkStart = -1; s.lastBlinkEnd = now;
          const again = !s.repeat && Math.sin(now * 1.37 + s.i) > 0.55;
          s.repeat = again;
          s.blinkAt = now + (again ? 220 : 2800 + Math.abs(Math.sin(now * 0.77 + s.i)) * 3200);
        }
      }
      return { ...s.face, fu: s.fu.x + s.face.fu, fv: s.fv.x + s.face.fv, blink: b };
    }

    function tick(now: number) {
      raf = 0;
      if (!visible || document.hidden) return;
      const dtMs = Math.min(100, now - last);
      last = now;
      acc += dtMs / 1000;
      const rect = el!.getBoundingClientRect();
      const k = rect.width / vb.w;
      for (const s of S) {
        if (s.p.lintel) continue;
        const [w, z] = BODY[s.p.kind];
        const { gx, gy } = gazeFor(s, now, rect, k);
        s.gAvg += (gx - s.gAvg) * 0.08;
        if (Math.abs(gx - s.gAvg) > 0.6 && s.blinkStart < 0 && now > s.calmUntil && now - s.lastBlinkEnd > 1200) s.blinkStart = now;
        s.lastG = gx;
        // breathing and an idle beat every 6 to 9 s, different per member
        const breathe = Math.sin((2 * Math.PI * now) / (3200 + 450 * s.i));
        const sway = 0.7 * Math.sin((2 * Math.PI * now) / (4100 + 600 * s.i));
        const idle = !pointer || now - pointer.t > 2600;
        if (now > s.beatAt && idle) { s.beatT = now; s.beatStep = 0; s.beatAt = now + 4000 + Math.abs(Math.sin(now + s.i)) * 3000; }
        let beatYaw = 0, beatTx = 0;
        if (s.beatT > 0) {
          const t = (now - s.beatT) / 1000;
          if (t > 1.6) s.beatT = -1;
          else if (s.p.kind === "counter") { if (s.beatStep === 0) { doHop(s, 0.09); s.beatStep = 1; } else if (s.beatStep === 1 && t >= 0.42) { doHop(s, 0.11); s.beatStep = 2; } }
          else if (s.p.kind === "chaser") beatTx = 0.08 * Math.sin(t * Math.PI * 2.5) * (1 - t / 1.6);
          else if (s.p.kind === "closer") beatYaw = 16 * Math.sin((t * Math.PI) / 1.6);
        }
        s.yaw.t = Math.max(-26, Math.min(26, (s.p.yaw ?? 0) + Math.max(-30, Math.min(30, YAW_GAIN * gx)) + beatYaw));
        // the Closer never turns fully flat-on, so it keeps reading as a block
        if (s.p.kind === "closer" && (s.p.yaw ?? 0) !== 0) { const sg = Math.sign(s.p.yaw ?? 1); s.yaw.t = sg * Math.max(9, sg * s.yaw.t); }
        s.pitch.t = (s.p.pitch ?? 0) + 10 * gy;
        s.roll.t = (s.p.roll ?? 0) - 3 * gx + sway;
        s.tx.t = beatTx + s.nudge;
        s.fu.t = Math.max(-0.14, Math.min(0.14, 0.14 * gx));
        s.fv.t = Math.max(-0.08, Math.min(0.08, -0.08 * gy));
        if (!s.air && s.crouch <= 0 && s.hold <= 0) s.sy.t = 1 + 0.014 * breathe;
        else if (s.air && s.vy < 0 && now >= s.releaseAt) s.sy.t = 1 + Math.min(0.08, 0.012 * -s.vy);
        if (s.showAt) fadeIn(s, now);
        idleFace(s, now, idle);
        const face = faceStep(s, now, dtMs);
        if (s.crouch > 0) {
          s.crouch -= dtMs;
          if (s.crouch <= 0 && s.pendingHop) { s.vy = s.pendingHop; s.pendingHop = 0; s.air = true; s.sy.t = s.takeoffSy; }
        }
        let a = acc;
        while (a >= DT) {
          step(s.yaw, w, z); step(s.pitch, w, z); step(s.roll, w, z); step(s.tx, w, z);
          step(s.fu, 24, 0.8); step(s.fv, 24, 0.8);
          if (s.hold > 0) s.hold -= DT; else step(s.sy, 26, 0.7);
          if (s.air && now >= s.releaseAt) {
            s.vy -= G * DT; s.ty += s.vy * DT;
            if (s.ty <= 0) {
              const vImpact = -s.vy;
              s.ty = 0; s.vy = 0; s.air = false; s.releaseAt = 0;
              s.sy.t = 1; s.sy.x = Math.max(0.82, 1 - 0.031 * vImpact); s.sy.v = 0; s.hold = vImpact > 2.5 ? 0.06 : 1 / 30;
              if (s.queued) { const q = s.queued; s.queued = 0; setTimeout(() => doHop(s, q), 60); }
            }
          }
          a -= DT;
        }
        const b = build(s.p.kind, { yaw: s.yaw.x, pitch: s.pitch.x, roll: s.roll.x, tx: s.p.x + s.tx.x, ty: (s.p.y ?? 0) + s.ty, sy: s.sy.x }, face);
        write(s, b);
        s.top = b.top; s.footX = b.footX;
      }
      for (const s of lintels) {
        const L = byKind(s.p.lintel!.left)!, R = byKind(s.p.lintel!.right)!;
        const target = lintelTarget(L, R);
        s.lroll.t = target.roll; s.lty.t = target.ty;
        if (L === R) s.lroll.t = L.roll.x; // balanced on one unit: tilt with it, so neither end floats
        const { gx, gy } = gazeFor(s, now, rect, k);
        s.fu.t = 0.12 * gx; s.fv.t = -0.06 * gy;
        let a = acc;
        if (s.showAt) fadeIn(s, now);
        idleFace(s, now, !pointer || now - pointer.t > 2600);
        const sv = Math.min(L.air ? L.vy : 0, R.air ? R.vy : 0);
        if (sv < 0 && s.lty.x > s.lty.t + 1e-4 && sv < s.lty.v) s.lty.v = sv;
        while (a >= DT) {
          step(s.lroll, 10, 0.55); step(s.yaw, 8, 0.9); step(s.pitch, 8, 0.9); step(s.fu, 24, 0.8); step(s.fv, 24, 0.8);
          if (s.hold > 0) s.hold -= DT; else step(s.sy, 26, 0.7);
          if (now >= s.releaseAt) {
            if (s.lty.x > s.lty.t + 1e-4 || s.lty.v > 0) { s.lty.v -= G * DT; s.lty.x += s.lty.v * DT; }
            if (s.lty.x <= s.lty.t) {
              const v = -s.lty.v;
              if (v > 0.6) { s.sy.x = Math.max(0.9, 1 - 0.025 * v); s.sy.v = 0; s.sy.t = 1; s.hold = 1 / 30; }
              s.lty.x = s.lty.t; s.lty.v = 0;
            }
          }
          a -= DT;
        }
        const face = faceStep(s, now, dtMs);
        s.yaw.t = (s.p.yaw ?? -8) + Math.max(-14, Math.min(14, 10 * gx)); s.pitch.t = (s.p.pitch ?? 8) + 6 * gy;
        const pose: Pose = { yaw: s.yaw.x, pitch: s.pitch.x, roll: s.lroll.x + (s.p.roll ?? 0), tx: target.tx, ty: s.lty.x, sy: s.sy.x };
        const b = build(s.p.kind, pose, face);
        write(s, b);
        s.top = b.top; s.footX = b.footX;
      }
      acc = acc % DT;
      if (!el!.dataset.ready) el!.dataset.ready = "";
      raf = requestAnimationFrame(tick);
    }
    if (!reduced) raf = requestAnimationFrame(tick);
    else el.dataset.ready = "";
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      api.current = null;
    };
  }, [members, follow, vb, entrance, rest]);

  return (
    <svg
      ref={svg}
      viewBox={`${vb.minx} 0 ${vb.w} ${vb.h}`}
      className={`${entrance ? "k-crew-enter " : ""}${className}`}
      role="img"
      aria-label={label}
      style={{ overflow: "visible", width: vb.w * size, maxWidth: "100%", height: "auto", contain: "layout" }}
    >
      <defs>
        {members.map((p) => {
          const b = rest[p.kind]!;
          return (
            <g key={p.kind}>
              {b.back.map((d, i) => (
                <clipPath key={i} id={`${uid}b${p.kind}${i}`}>
                  <path ref={(n) => { reg(p.kind).back[i] = n; }} d={d} />
                </clipPath>
              ))}
              <mask id={`${uid}m${p.kind}`} maskUnits="userSpaceOnUse" x="-30" y="-30" width="60" height="60">
                <rect x="-30" y="-30" width="60" height="60" fill="white" />
                {b.see.map((d, i) => (
                  <path key={i} ref={(n) => { reg(p.kind).see[i] = n; }} d={d} fill="black" clipPath={`url(#${uid}b${p.kind}${i})`} />
                ))}
              </mask>
            </g>
          );
        })}
      </defs>
      <g transform={`translate(0 ${vb.top}) scale(1 -1)`}>
        {members.map((p) => {
          const mm = MEMBERS[p.kind];
          const b = rest[p.kind]!;
          return (
            <g key={p.kind} ref={(n) => { reg(p.kind).g = n; }} mask={`url(#${uid}m${p.kind})`} onPointerDown={() => api.current?.poke(p.kind)} style={{ cursor: "pointer" }}>
              <path ref={(n) => { reg(p.kind).side = n; }} d={b.side} fill={facet ? mm.side : mm.fill} />
              <path ref={(n) => { reg(p.kind).face = n; }} d={b.face} fill={mm.fill} />
              <path ref={(n) => { reg(p.kind).wall = n; }} d={b.wall} fill={facet ? mm.wall : mm.fill} />
            </g>
          );
        })}
      </g>
    </svg>
  );
});

const poseOf = (p: Placed): Pose => ({ yaw: p.yaw ?? 0, pitch: p.pitch ?? 0, roll: p.roll ?? 0, tx: p.x, ty: p.y ?? 0, sy: 1 });

/** The lintel's bottom edge rests on the inner top corners of the two units it spans. */
function lintelTarget(L: { top: number; footX: number; W: number }, R: { top: number; footX: number; W: number }) {
  let pl: [number, number] = [L.footX + 0.3 * L.W, L.top];
  let pr: [number, number] = [R.footX - 0.3 * R.W, R.top];
  // Supports too close (or one unit balancing it): rest on their outer corners, so the roll can never flip to 180.
  if (pl[0] >= pr[0]) { pl = [L.footX - 0.3 * L.W, L.top]; pr = [R.footX + 0.3 * R.W, R.top]; }
  const roll = (Math.atan2(pr[1] - pl[1], pr[0] - pl[0]) * 180) / Math.PI;
  return { roll, tx: (pl[0] + pr[0]) / 2, ty: Math.min(pl[1], pr[1]) + Math.abs(pr[1] - pl[1]) / 2 - 0.01 };
}
function lintelPose(p: Placed, L: { top: number; footX: number }, R: { top: number; footX: number }, l: { left: CrewKind; right: CrewKind }): Pose {
  const t = lintelTarget({ ...L, W: MEMBERS[l.left].W }, { ...R, W: MEMBERS[l.right].W });
  return { yaw: p.yaw ?? -8, pitch: p.pitch ?? 8, roll: t.roll + (p.roll ?? 0), tx: t.tx, ty: t.ty, sy: 1 };
}
