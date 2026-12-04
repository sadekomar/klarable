"use client";

// The close's four, asleep on the finished wall, and alive when you come to them (PAGE.md 5.10, CREW-LIFE.md 8.6).
// A small engine of its own until the crew package's engine merges into the page: then this becomes one line,
// <CrewStage id="close" ... start="asleep" />, with the same box, the same data attributes and the same members.
//
// Each member is the real static body (CrewBody, rest stance) with a face layer on top: lids come down from the top
// of each eye hole in the member's own colour, clipped to the hole, each with a dark lash line on its edge, so a shut
// eye is always a line and never a blank block. A happy face is both lids shut with an ink arch over each (^ ^).
// Everything else is a transform on the member's box about its foot. No rAF loop: pointer events set CSS variables
// and CSS transitions do the motion; sleep breathing is a CSS animation, paused while the stage is out of view.
// Reduced motion: no breathing, hops, hearts or drifting z; faces still change.
//
//   asleep: each in its own pose (the Planner leaning toward tomorrow, the Counter with one eye cracked, the Chaser
//     rolled against the Closer, the Closer slumped on today's unit), breathing and nodding about every 4 s, a z
//     drifting off the Closer
//   arrival: the first time the close comes into view, the Closer, half awake, hops and stomps today's unit into its
//     slot (the unit drops in and flashes), then nods off again. The wall is finished in front of you.
//   wake (pointer within 160 px, or a tap): the eye nearer the pointer opens first, the other 220 ms later, a
//     stretch at 300 ms, a double blink at 600 ms; a tap wakes with a small jump instead
//   awake: eyes follow the pointer, blinks every 2.8 to 6 s; a tap is a squash; rub it (or drag a finger over it)
//     and it is petted: happy eyes (^ ^), leaning 2 px into your hand, a small heart
//   all four petted: they hop once in a row, left to right, and settle back to sleep
//   idle: 12 s drowsy (lids 0.58), 30 s asleep again, Planner, Closer, Chaser, Counter, 400 ms apart
//   goodnight: pet the Closer and let go: it looks down, bows onto today's unit (the unit flashes) and goes back to
//     sleep, and its neighbour stirs
//   the button: pointing at or focusing "Book a 30-minute demo", the sleepers open one eye and look at it
//   tomorrow's slot: pointing at it, the Planner opens one eye on it; tapping it wakes the Planner, who looks in
import { useEffect, useRef, type CSSProperties } from "react";
import { CrewBody, type CrewKind } from "../crew";
import styles from "./close-crew.module.css";

const MEMBERS: CrewKind[] = ["planner", "counter", "chaser", "closer"];
/** CREW-LIFE.md 3: the order they fall asleep in. */
const SLEEP_ORDER: CrewKind[] = ["planner", "closer", "chaser", "counter"];

/** The rest stances' body transform (crew/body.tsx), so the face layer sits exactly on the eye holes. */
const STANCE: Record<CrewKind, { sy: number; roll: number }> = {
  closer: { sy: 1, roll: 0 },
  counter: { sy: 1.035, roll: 0 },
  chaser: { sy: 1, roll: -3 },
  planner: { sy: 0.96, roll: 0 },
};
/** Geometry in H units (crew/body.tsx): the block is 1.9 x 1, foot centre at (0, 0). */
const W = 1.9;
const PAD = 0.12;
const HOLE = { w: 0.38, h: 0.54, y: -0.72 };
const HOLES = [-1, 1].map((k) => k * (0.1 / 2 + 0.19) - HOLE.w / 2);

type Face = { lidL: number; lidR: number; happy: number };
const FACE: Record<"drowsy" | "open" | "happy" | "shut", Face> = {
  drowsy: { lidL: 0.58, lidR: 0.58, happy: 0 },
  open: { lidL: 0, lidR: 0, happy: 0 },
  happy: { lidL: 1, lidR: 1, happy: 1 },
  shut: { lidL: 1, lidR: 1, happy: 0 },
};
/** Each one asleep in a pose that fits its job. `crack`: one eye open a slit, its pupil showing. */
const ASLEEP: Record<CrewKind, Face & { sy: number; roll: number; crack?: boolean }> = {
  planner: { lidL: 1, lidR: 1, happy: 0, sy: 0.95, roll: 2.5 },
  counter: { lidL: 1, lidR: 0.74, happy: 0, sy: 0.97, roll: -1, crack: true },
  chaser: { lidL: 1, lidR: 1, happy: 0, sy: 0.96, roll: 4.5 },
  closer: { lidL: 1, lidR: 1, happy: 0, sy: 0.92, roll: 0 },
};

const WAKE_PX = 160;
const T = { drowsy: 12_000, asleep: 30_000 };

type Pose = "asleep" | "waking" | "awake" | "petted" | "drowsy";

const f = (n: number) => Math.round(n * 1000) / 1000;

export function CloseCrew({ height, phoneHeight }: { height: number; phoneHeight: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = new Map<CrewKind, HTMLElement>();
    root.querySelectorAll<HTMLElement>(":scope > [data-kind]").forEach((el) => els.set(el.dataset.kind as CrewKind, el));
    const wallEl = root.closest<HTMLElement>("[data-close-wall]");

    type M = {
      kind: CrewKind;
      el: HTMLElement;
      pose: Pose;
      timers: number[];
      blink: number;
      /** after a goodnight, the pointer must leave before proximity wakes it again */
      resting: boolean;
      petted: boolean;
      pet: { dist: number; last: number; release: number; heart: number };
    };
    const ms: M[] = MEMBERS.map((kind) => ({
      kind,
      el: els.get(kind)!,
      pose: "asleep",
      timers: [],
      blink: 0,
      resting: false,
      petted: false,
      pet: { dist: 0, last: 0, release: 0, heart: 0 },
    }));
    const byKind = (k: CrewKind) => ms.find((m) => m.kind === k)!;
    const at = (m: M, ms_: number, fn: () => void) => m.timers.push(window.setTimeout(fn, reduced ? 0 : ms_));
    const clear = (m: M) => {
      m.timers.forEach(clearTimeout);
      m.timers = [];
    };
    const set = (m: M, vars: Record<string, number | string>) => {
      for (const [k, v] of Object.entries(vars)) m.el.style.setProperty(`--${k}`, String(v));
    };
    const face = (m: M, fc: Face) => set(m, { lidL: fc.lidL, lidR: fc.lidR, happy: fc.happy });
    const pose = (m: M, p: Pose) => {
      m.pose = p;
      m.el.dataset.pose = p;
      if (p !== "asleep") delete m.el.dataset.crack;
    };
    /** A one-off body move (squash, stretch, hop): data-move names a CSS animation, cleared when it ends. */
    const move = (m: M, name: string) => {
      if (reduced) return;
      m.el.dataset.move = "";
      void m.el.offsetWidth; // restart the animation
      m.el.dataset.move = name;
    };
    const blinkOnce = (m: M, then?: () => void) => {
      m.el.dataset.blink = "";
      window.setTimeout(() => {
        delete m.el.dataset.blink;
        then?.();
      }, 128);
    };
    /** A small heart off the top of a member, gone in 900 ms. */
    const heart = (m: M) => {
      if (reduced) return;
      const fx = m.el.querySelector<HTMLElement>(`.${styles.fx}`);
      if (!fx) return;
      const h = document.createElement("i");
      h.className = styles.heart!;
      h.style.setProperty("--hx", `${f((Math.random() - 0.5) * 16)}px`);
      fx.appendChild(h);
      window.setTimeout(() => h.remove(), 950);
    };
    /** Today's unit flashes once (the goodnight pat and the arrival stomp). */
    const flashUnit = (name: "pat" | "drop") => {
      if (!wallEl || reduced) return;
      wallEl.dataset.unit = "";
      void wallEl.offsetWidth;
      wallEl.dataset.unit = name;
    };
    const neighbour = (m: M) => {
      const i = MEMBERS.indexOf(m.kind);
      return byKind(MEMBERS[i === MEMBERS.length - 1 ? i - 1 : i + 1]!);
    };

    // Blinks while awake: close 95, hold 33, open 132; about one in three a double.
    const scheduleBlink = (m: M) => {
      window.clearTimeout(m.blink);
      if (reduced) return;
      m.blink = window.setTimeout(
        () => {
          if (m.pose !== "awake") return;
          blinkOnce(m, Math.random() < 0.33 ? () => window.setTimeout(() => blinkOnce(m), 220) : undefined);
          scheduleBlink(m);
        },
        2800 + Math.random() * 3200,
      );
    };

    let px = -1e4;
    let py = -1e4;
    const gaze = (m: M, x = px, y = py) => {
      const r = m.el.getBoundingClientRect();
      const dx = x - (r.left + r.width / 2);
      const dy = y - (r.top + r.height * 0.4);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 120);
      set(m, { gx: f((dx / d) * k * 0.075), gy: f((dy / d) * k * 0.1) });
    };

    const wake = (m: M, how: "near" | "tap") => {
      if (m.pose !== "asleep" && m.pose !== "drowsy") return;
      clear(m);
      delete m.el.dataset.peek;
      pose(m, "waking");
      set(m, { sy: 1, roll: 0 });
      const r = m.el.getBoundingClientRect();
      const nearLeft = px < r.left + r.width / 2;
      if (how === "tap") {
        face(m, FACE.open);
        move(m, "jump");
        gaze(m);
        at(m, 420, () => awake(m));
        return;
      }
      // The eye nearer the pointer opens first.
      set(m, nearLeft ? { lidL: 0.2 } : { lidR: 0.2 });
      at(m, 220, () => set(m, { lidL: 0.2, lidR: 0.2 }));
      at(m, 300, () => move(m, "stretch"));
      at(m, 420, () => {
        face(m, FACE.open);
        gaze(m);
      });
      at(m, 600, () => blinkOnce(m, () => window.setTimeout(() => blinkOnce(m), 90)));
      at(m, 700, () => awake(m));
    };
    const awake = (m: M) => {
      pose(m, "awake");
      face(m, FACE.open);
      set(m, { sy: 1, roll: 0, lean: 0 });
      gaze(m);
      scheduleBlink(m);
    };
    const sleep = (m: M) => {
      if (m.pose === "asleep") return;
      clear(m);
      window.clearTimeout(m.blink);
      pose(m, "asleep");
      const a = ASLEEP[m.kind];
      face(m, a);
      if (a.crack) m.el.dataset.crack = "";
      set(m, { sy: a.sy, roll: a.roll, lean: 0, gx: 0, gy: a.crack ? 0.13 : 0.03 });
    };
    const drowsy = (m: M) => {
      if (m.pose !== "awake") return;
      pose(m, "drowsy");
      window.clearTimeout(m.blink);
      face(m, FACE.drowsy);
      set(m, { gy: 0.04 });
    };

    // All four petted in one visit: they hop once in a row, left to right, then settle back to sleep.
    let partyDone = false;
    const party = () => {
      partyDone = true;
      ms.forEach((m, i) =>
        at(m, 500 + i * 130, () => {
          clear(m);
          pose(m, "awake");
          face(m, FACE.happy);
          set(m, { sy: 1, roll: 0, lean: 0 });
          move(m, "jump");
          heart(m);
          at(m, 1400 + (3 - i) * 130, () => {
            face(m, FACE.drowsy);
            at(m, 600, () => {
              m.resting = true;
              sleep(m);
            });
          });
        }),
      );
    };

    // Petting: a hand moving over a member (mouse rubbing, or a finger dragged over it).
    const pet = (m: M, dx: number, now: number) => {
      if (m.pose === "asleep" || m.pose === "drowsy") wake(m, "near");
      if (m.pose === "waking") return;
      const p = m.pet;
      p.dist = now - p.last > 500 ? Math.abs(dx) : p.dist + Math.abs(dx);
      p.last = now;
      if (m.pose !== "petted" && p.dist > 60) {
        clear(m);
        window.clearTimeout(m.blink);
        pose(m, "petted");
        face(m, FACE.happy);
        set(m, { sy: 1.02 });
        heart(m);
        p.heart = now;
        m.petted = true;
      }
      if (m.pose === "petted") {
        // Lean 2 px into the hand, and tilt with it.
        const r = m.el.getBoundingClientRect();
        const side = Math.max(-1, Math.min(1, (px - (r.left + r.width / 2)) / (r.width / 2)));
        set(m, { lean: f(side * 2), roll: f(side * 4) });
        if (now - p.heart > 700) {
          heart(m);
          p.heart = now;
        }
        window.clearTimeout(p.release);
        p.release = window.setTimeout(() => release(m), 450);
      }
    };
    const release = (m: M) => {
      if (m.pose !== "petted") return;
      if (!partyDone && ms.every((o) => o.petted)) {
        awake(m);
        party();
        return;
      }
      if (m.kind !== "closer") {
        awake(m);
        return;
      }
      // Goodnight: the Closer looks down at today's unit, bows onto it (the unit flashes), and goes back to sleep.
      // Its neighbour stirs and opens one eye.
      pose(m, "awake");
      face(m, FACE.open);
      set(m, { sy: 1, roll: 0, lean: 0, gx: 0, gy: 0.1 });
      at(m, 320, () => {
        move(m, "pat");
        at(m, 120, () => flashUnit("pat"));
      });
      at(m, 900, () => face(m, FACE.drowsy));
      at(m, 1400, () => {
        m.resting = true;
        sleep(m);
        const n = neighbour(m);
        if (n.pose === "asleep") {
          move(n, "stir");
          set(n, { lidR: 0.45 });
          n.el.dataset.peek = "";
          set(n, { gx: 0.07, gy: 0.02 });
          window.setTimeout(() => {
            if (n.pose !== "asleep") return;
            delete n.el.dataset.peek;
            face(n, ASLEEP[n.kind]);
          }, reduced ? 0 : 900);
        } else gaze(n, m.el.getBoundingClientRect().left + 20, m.el.getBoundingClientRect().top + 10);
      });
    };

    // Idle: still, drowsy, asleep (CREW-LIFE.md 8.6), restarted by any input while the stage is in view.
    let idle: number[] = [];
    const onInput = () => {
      idle.forEach(clearTimeout);
      if (!ms.some((m) => m.pose !== "asleep")) return;
      idle = [
        window.setTimeout(() => ms.forEach(drowsy), T.drowsy),
        ...SLEEP_ORDER.map((k, i) => window.setTimeout(() => sleep(byKind(k)), T.asleep + i * 400)),
      ];
    };

    // Arrival: the first time the close is in view, the Closer lays today's unit with one stomp, then nods off.
    let arrived = false;
    const arrive = () => {
      arrived = true;
      if (wallEl?.dataset.unit !== "wait") return;
      const c = byKind("closer");
      if (reduced) {
        delete wallEl.dataset.unit;
        return;
      }
      at(c, 150, () => set(c, { lidL: 0.35, lidR: 0.35 }));
      at(c, 420, () => {
        set(c, { sy: 1 });
        move(c, "jump");
      });
      at(c, 560, () => flashUnit("drop"));
      at(c, 1300, () => set(c, { lidL: 0.6, lidR: 0.6 }));
      at(c, 1900, () => face(c, ASLEEP.closer));
      at(c, 1900, () => set(c, { sy: ASLEEP.closer.sy }));
    };

    let inView = false;
    const io = new IntersectionObserver(
      ([e]) => {
        inView = !!e?.isIntersecting;
        if (inView) root.dataset.run = "";
        else delete root.dataset.run;
        if (inView && !arrived) arrive();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(root);

    const distTo = (r: DOMRect, x: number, y: number) =>
      Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));

    let raf = 0;
    let lastX = 0;
    const onMove = (e: PointerEvent) => {
      if (!inView) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      px = e.clientX;
      py = e.clientY;
      const touch = e.pointerType !== "mouse";
      const now = performance.now();
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        for (const m of ms) {
          const r = m.el.getBoundingClientRect();
          const d = distTo(r, px, py);
          if (m.resting && d > WAKE_PX + 40) m.resting = false;
          const over = d === 0;
          // A mouse rubbing over it, or a finger dragged across it, is a pet.
          if (over && (!touch || e.buttons || e.pressure > 0)) pet(m, dx, now);
          else if (!touch && d < WAKE_PX && !m.resting) wake(m, "near");
          if (m.pose === "awake") gaze(m);
        }
        onInput();
      });
    };
    const onDown = (e: PointerEvent) => {
      const el = (e.target as Element).closest<HTMLElement>(`.${styles.member}`);
      px = e.clientX;
      py = e.clientY;
      lastX = e.clientX;
      const m = el && ms.find((x) => x.el === el);
      if (!m) return;
      m.resting = false;
      if (m.pose === "asleep" || m.pose === "drowsy") wake(m, "tap");
      else if (m.pose === "awake") {
        move(m, "squash");
        blinkOnce(m);
      }
      // A tap wakes the others in turn, the nearest first.
      const i = MEMBERS.indexOf(m.kind);
      ms.filter((o) => o !== m && o.pose === "asleep")
        .sort((a, b) => Math.abs(MEMBERS.indexOf(a.kind) - i) - Math.abs(MEMBERS.indexOf(b.kind) - i))
        .forEach((o, k) => at(o, 500 + k * 400, () => wake(o, "near")));
      onInput();
    };
    const onOther = () => inView && onInput();

    /** A sleeper opens one eye on a point, and closes it again on `end`. */
    const peek = (m: M, x: number, y: number) => {
      if (m.pose !== "asleep") return gaze(m, x, y);
      set(m, { lidR: 0.4, lidL: 1 });
      m.el.dataset.peek = "";
      gaze(m, x, y);
    };
    const unpeek = (m: M) => {
      if (m.pose !== "asleep" || m.el.dataset.peek === undefined) return;
      delete m.el.dataset.peek;
      face(m, ASLEEP[m.kind]);
      set(m, { gx: 0, gy: ASLEEP[m.kind].crack ? 0.13 : 0.03 });
    };

    // Tomorrow's empty slot: the Planner, who thinks about tomorrow, opens one eye on it; a tap wakes it to look in.
    const tomorrow = wallEl?.querySelector<HTMLElement>("[data-tomorrow]");
    const centre = (el: Element) => {
      const r = el.getBoundingClientRect();
      return [r.left + r.width / 2, r.top + r.height / 2] as const;
    };
    const onTomorrowEnter = () => tomorrow && peek(byKind("planner"), ...centre(tomorrow));
    const onTomorrowLeave = () => unpeek(byKind("planner"));
    const onTomorrowDown = () => {
      if (!tomorrow) return;
      const m = byKind("planner");
      const [x, y] = centre(tomorrow);
      px = x;
      py = y;
      m.resting = false;
      delete m.el.dataset.peek;
      wake(m, "tap");
      at(m, 440, () => gaze(m, x, y));
      onInput();
    };

    // The button: the sleepers open one eye and look at it.
    const button = root.closest("section")?.querySelector<HTMLElement>("[data-close-actions] button, [data-close-actions] a");
    const onButtonIn = () => {
      if (!button) return;
      const [x, y] = centre(button);
      ms.forEach((m, i) => window.setTimeout(() => peek(m, x, y), reduced ? 0 : i * 70));
    };
    const onButtonOut = () => ms.forEach(unpeek);

    window.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", onOther, { passive: true });
    window.addEventListener("keydown", onOther);
    tomorrow?.addEventListener("pointerenter", onTomorrowEnter);
    tomorrow?.addEventListener("pointerleave", onTomorrowLeave);
    tomorrow?.addEventListener("pointerdown", onTomorrowDown);
    button?.addEventListener("pointerenter", onButtonIn);
    button?.addEventListener("pointerleave", onButtonOut);
    button?.addEventListener("focus", onButtonIn);
    button?.addEventListener("blur", onButtonOut);
    ms.forEach(sleep);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      idle.forEach(clearTimeout);
      ms.forEach((m) => {
        clear(m);
        window.clearTimeout(m.blink);
        window.clearTimeout(m.pet.release);
      });
      window.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onOther);
      window.removeEventListener("keydown", onOther);
      tomorrow?.removeEventListener("pointerenter", onTomorrowEnter);
      tomorrow?.removeEventListener("pointerleave", onTomorrowLeave);
      tomorrow?.removeEventListener("pointerdown", onTomorrowDown);
      button?.removeEventListener("pointerenter", onButtonIn);
      button?.removeEventListener("pointerleave", onButtonOut);
      button?.removeEventListener("focus", onButtonIn);
      button?.removeEventListener("blur", onButtonOut);
    };
  }, []);

  const style = { "--crew-h": `${height}px`, "--crew-h-phone": `${phoneHeight}px` } as CSSProperties;
  return (
    <div ref={ref} className={styles.stage} data-crew-stage="close" data-band="close" data-start="asleep" aria-hidden="true" style={style}>
      {MEMBERS.map((kind, i) => {
        const a = ASLEEP[kind];
        const vars = {
          "--i": i,
          "--crew-fill": `var(--crew-${kind})`,
          "--lidL": a.lidL,
          "--lidR": a.lidR,
          "--sy": a.sy,
          "--roll": a.roll,
          "--gy": a.crack ? 0.13 : 0.03,
        } as CSSProperties;
        return (
          <span key={kind} className={styles.member} data-kind={kind} data-pose="asleep" data-crack={a.crack ? "" : undefined} style={vars}>
            <span className={styles.body}>
              <CrewBody kind={kind} height={height} />
              <Face kind={kind} />
            </span>
            <span className={styles.fx}>
              {kind === "closer" && (
                <span className={styles.zz}>
                  <i>z</i>
                  <i>z</i>
                </span>
              )}
            </span>
          </span>
        );
      })}
    </div>
  );
}

/** The face layer: same viewBox and stance as the body. Lids (with their lash line) clipped to each eye hole, and
 *  the happy arches over them. */
function Face({ kind }: { kind: CrewKind }) {
  const { sy, roll } = STANCE[kind];
  const x0 = -W / 2;
  const vb = `${f(x0 - PAD)} ${f(-1 - PAD)} ${f(W + 2 * PAD)} ${f(1 + PAD)}`;
  const id = `close-lid-${kind}`;
  const y = HOLE.y;
  return (
    <svg className={styles.lids} viewBox={vb} aria-hidden="true" focusable="false">
      <g transform={`rotate(${roll}) scale(${f(Math.pow(sy, -0.6))} ${sy})`}>
        {HOLES.map((x, i) => (
          <g key={i}>
            <g clipPath={`url(#${id}-${i})`}>
              <clipPath id={`${id}-${i}`}>
                {/* a little larger than the hole, so no antialiased seam shows round a shut eye */}
                <rect x={x - 0.025} y={y - 0.025} width={HOLE.w + 0.05} height={HOLE.h + 0.05} rx={0.05} />
              </clipPath>
              <g className={styles.lid} data-eye={i ? "r" : "l"}>
                {/* reaches 0.06 above the hole, so a shut lid leaves no seam along the hole's top edge */}
                <rect x={x - 0.03} y={y - HOLE.h - 0.06} width={HOLE.w + 0.06} height={HOLE.h + 0.06} fill="var(--crew-fill)" />
                {/* the lash line on the lid's edge: above the clip while the eye is open, a dark line once it shuts */}
                <path
                  className={styles.lash}
                  d={`M${f(x + 0.05)} ${f(y - 0.085)}Q${f(x + HOLE.w / 2)} ${f(y - 0.02)} ${f(x + HOLE.w - 0.05)} ${f(y - 0.085)}`}
                  fill="none"
                  stroke="var(--crew-ink, var(--color-text))"
                  strokeWidth={0.05}
                  strokeLinecap="round"
                />
              </g>
            </g>
            {/* happy: ^ ^ */}
            <path
              className={styles.happy}
              d={`M${f(x + 0.05)} ${f(y + 0.4)}Q${f(x + HOLE.w / 2)} ${f(y + 0.02)} ${f(x + HOLE.w - 0.05)} ${f(y + 0.4)}`}
              fill="none"
              stroke="var(--crew-ink, var(--color-text))"
              strokeWidth={0.065}
              strokeLinecap="round"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
