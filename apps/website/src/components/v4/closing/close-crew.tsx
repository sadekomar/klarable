"use client";

// The close's four, asleep on the finished wall, and alive when you come to them (PAGE.md 5.10, CREW-LIFE.md 8.6).
// A small engine of its own until the crew package's engine merges into the page: then this becomes one line,
// <CrewStage id="close" ... start="asleep" />, with the same box, the same data attributes and the same members.
//
// Each member is the real static body (CrewBody, rest stance) with a lid layer on top: lids come down from the top
// of each eye hole, cheeks come up from the bottom (the happy arches), both in the member's own colour and clipped
// to the hole, so the page still shows through. Everything else is a transform on the member's box about its foot.
// No rAF loop: pointer events set CSS variables and CSS transitions do the motion; sleep breathing is a CSS
// animation, paused while the stage is out of view. Reduced motion: no breathing, no hops; faces still change.
//
//   asleep: lids 0.88, slumped (sy 0.97), rolled 2 deg toward the nearest neighbour, breathing about every 4 s
//   wake (pointer within 160 px, or a tap): the eye nearer the pointer opens first, the other 220 ms later, a
//     stretch at 300 ms, a double blink at 600 ms; a tap wakes with a small jump instead
//   awake: eyes follow the pointer, blinks every 2.8 to 6 s; a tap is a squash; rub it (or drag a finger over it)
//     and it is petted: happy arches, leaning into your hand
//   idle: 12 s drowsy (lids 0.58), 30 s asleep again, Planner, Closer, Chaser, Counter, 400 ms apart
//   goodnight: pet the Closer and let go: it looks down at today's unit, pats it once and goes back to sleep, and
//     its neighbour stirs
import { useEffect, useRef, type CSSProperties } from "react";
import { CrewBody, type CrewKind } from "../crew";
import styles from "./close-crew.module.css";

const MEMBERS: CrewKind[] = ["planner", "counter", "chaser", "closer"];
/** CREW-LIFE.md 3: the order they fall asleep in. */
const SLEEP_ORDER: CrewKind[] = ["planner", "closer", "chaser", "counter"];

/** The rest stances' body transform (crew/body.tsx), so the lid layer sits exactly on the eye holes. */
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

const ASLEEP_ROLL: Record<CrewKind, number> = { planner: -1, counter: -2, chaser: 2, closer: 2 };
const WAKE_PX = 160;
const T = { drowsy: 12_000, asleep: 30_000, still: 5_000 };

type Pose = "asleep" | "waking" | "awake" | "petted" | "drowsy";
type Face = { lidL: number; lidR: number; cheek: number };
const FACE: Record<"asleep" | "drowsy" | "open" | "happy" | "shut", Face> = {
  asleep: { lidL: 0.88, lidR: 0.88, cheek: 0 },
  drowsy: { lidL: 0.58, lidR: 0.58, cheek: 0 },
  open: { lidL: 0, lidR: 0, cheek: 0 },
  happy: { lidL: 0.3, lidR: 0.3, cheek: 0.64 },
  shut: { lidL: 1, lidR: 1, cheek: 0 },
};

const f = (n: number) => Math.round(n * 1000) / 1000;

export function CloseCrew({ height, phoneHeight }: { height: number; phoneHeight: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = new Map<CrewKind, HTMLElement>();
    root.querySelectorAll<HTMLElement>(":scope > [data-kind]").forEach((el) => els.set(el.dataset.kind as CrewKind, el));

    type M = {
      kind: CrewKind;
      el: HTMLElement;
      pose: Pose;
      timers: number[];
      blink: number;
      /** after a goodnight, the pointer must leave before proximity wakes it again */
      resting: boolean;
      pet: { dist: number; last: number; release: number };
    };
    const ms: M[] = MEMBERS.map((kind) => ({
      kind,
      el: els.get(kind)!,
      pose: "asleep",
      timers: [],
      blink: 0,
      resting: false,
      pet: { dist: 0, last: 0, release: 0 },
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
    const face = (m: M, fc: Face) => set(m, { lidL: fc.lidL, lidR: fc.lidR, cheek: fc.cheek });
    const pose = (m: M, p: Pose) => {
      m.pose = p;
      m.el.dataset.pose = p;
    };
    /** A one-off body move (squash, stretch, hop): data-move names a CSS animation, cleared when it ends. */
    const move = (m: M, name: string) => {
      if (reduced) return;
      m.el.dataset.move = "";
      void m.el.offsetWidth; // restart the animation
      m.el.dataset.move = name;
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
          const once = (then?: () => void) => {
            m.el.dataset.blink = "";
            window.setTimeout(() => {
              delete m.el.dataset.blink;
              then?.();
            }, 128);
          };
          once(Math.random() < 0.33 ? () => window.setTimeout(() => once(), 220) : undefined);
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
      at(m, 600, () => {
        m.el.dataset.blink = "";
        window.setTimeout(() => delete m.el.dataset.blink, 128);
        window.setTimeout(() => {
          m.el.dataset.blink = "";
          window.setTimeout(() => delete m.el.dataset.blink, 128);
        }, 220);
      });
      at(m, 700, () => awake(m));
    };
    const awake = (m: M) => {
      pose(m, "awake");
      face(m, FACE.open);
      set(m, { sy: 1, roll: 0 });
      gaze(m);
      scheduleBlink(m);
    };
    const sleep = (m: M) => {
      if (m.pose === "asleep") return;
      clear(m);
      window.clearTimeout(m.blink);
      pose(m, "asleep");
      face(m, FACE.asleep);
      // Slumped and rolled as in the asleep sketch (crew/body.tsx).
      set(m, { sy: m.kind === "planner" ? 0.95 : 0.97, roll: ASLEEP_ROLL[m.kind], gx: 0, gy: 0.03 });
    };
    const drowsy = (m: M) => {
      if (m.pose !== "awake") return;
      pose(m, "drowsy");
      window.clearTimeout(m.blink);
      face(m, FACE.drowsy);
      set(m, { gy: 0.04 });
    };

    // Petting: a hand moving over a member (mouse rubbing, or a finger dragged over it).
    const pet = (m: M, dx: number, now: number) => {
      if (m.pose === "asleep" || m.pose === "drowsy") wake(m, "near");
      if (m.pose === "waking") return;
      const p = m.pet;
      p.dist = now - p.last > 500 ? Math.abs(dx) : p.dist + Math.abs(dx);
      p.last = now;
      if (m.pose !== "petted" && p.dist > 70) {
        clear(m);
        window.clearTimeout(m.blink);
        pose(m, "petted");
        face(m, FACE.happy);
        set(m, { sy: 1.02 });
      }
      if (m.pose === "petted") {
        // Lean into the hand.
        const r = m.el.getBoundingClientRect();
        set(m, { roll: f(Math.max(-4, Math.min(4, ((px - (r.left + r.width / 2)) / r.width) * 8))) });
        window.clearTimeout(p.release);
        p.release = window.setTimeout(() => release(m), 450);
      }
    };
    const release = (m: M) => {
      if (m.pose !== "petted") return;
      if (m.kind !== "closer") {
        awake(m);
        return;
      }
      // Goodnight: the Closer looks down at today's unit, pats it once, and goes back to sleep. Its neighbour stirs.
      pose(m, "awake");
      face(m, FACE.open);
      set(m, { sy: 1, roll: 0, gx: 0, gy: 0.1 });
      at(m, 380, () => move(m, "pat"));
      at(m, 900, () => face(m, FACE.drowsy));
      at(m, 1500, () => {
        m.resting = true;
        sleep(m);
        const n = neighbour(m);
        if (n.pose === "asleep") move(n, "stir");
        else gaze(n, m.el.getBoundingClientRect().left + 20, m.el.getBoundingClientRect().top + 10);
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

    let inView = false;
    const io = new IntersectionObserver(([e]) => {
      inView = !!e?.isIntersecting;
      root.dataset.run = inView ? "" : undefined!;
      if (!inView) delete root.dataset.run;
    });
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
        m.el.dataset.blink = "";
        window.setTimeout(() => delete m.el.dataset.blink, 128);
      }
      // A tap wakes the others in turn, the nearest first.
      const i = MEMBERS.indexOf(m.kind);
      ms.filter((o) => o !== m && o.pose === "asleep")
        .sort((a, b) => Math.abs(MEMBERS.indexOf(a.kind) - i) - Math.abs(MEMBERS.indexOf(b.kind) - i))
        .forEach((o, k) => at(o, 500 + k * 400, () => wake(o, "near")));
      onInput();
    };
    const onOther = () => inView && onInput();

    // Pointing at tomorrow's empty slot: the Planner, who thinks about tomorrow, opens one eye and looks at it.
    const onTomorrow = (e: Event) => {
      const m = byKind("planner");
      const r = (e.target as Element).getBoundingClientRect();
      if (m.pose === "asleep") {
        set(m, { lidR: 0.25 });
        set(m, { gx: 0.075, gy: 0.02 });
        m.el.dataset.peek = "";
        window.setTimeout(() => {
          if (m.pose === "asleep") {
            delete m.el.dataset.peek;
            face(m, FACE.asleep);
          }
        }, 1600);
      } else gaze(m, r.left + r.width / 2, r.top + r.height / 2);
    };
    const tomorrow = root.closest("[data-close-wall]")?.querySelector("[data-tomorrow]");

    window.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", onOther, { passive: true });
    window.addEventListener("keydown", onOther);
    tomorrow?.addEventListener("pointerenter", onTomorrow);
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
      tomorrow?.removeEventListener("pointerenter", onTomorrow);
    };
  }, []);

  const style = { "--crew-h": `${height}px`, "--crew-h-phone": `${phoneHeight}px` } as CSSProperties;
  return (
    <div ref={ref} className={styles.stage} data-crew-stage="close" data-band="close" data-start="asleep" aria-hidden="true" style={style}>
      {MEMBERS.map((kind, i) => (
        <span
          key={kind}
          className={styles.member}
          data-kind={kind}
          data-pose="asleep"
          style={{ "--i": i, "--crew-fill": `var(--crew-${kind})` } as CSSProperties}
        >
          <span className={styles.body}>
            <CrewBody kind={kind} height={height} />
            <Lids kind={kind} />
          </span>
        </span>
      ))}
    </div>
  );
}

/** The lid layer: same viewBox and stance as the body, lids and cheeks clipped to each eye hole. */
function Lids({ kind }: { kind: CrewKind }) {
  const { sy, roll } = STANCE[kind];
  const x0 = -W / 2;
  const vb = `${f(x0 - PAD)} ${f(-1 - PAD)} ${f(W + 2 * PAD)} ${f(1 + PAD)}`;
  const id = `close-lid-${kind}`;
  return (
    <svg className={styles.lids} viewBox={vb} aria-hidden="true" focusable="false">
      <g transform={`rotate(${roll}) scale(${f(Math.pow(sy, -0.6))} ${sy})`}>
        {HOLES.map((x, i) => (
          <g key={i} clipPath={`url(#${id}-${i})`}>
            <clipPath id={`${id}-${i}`}>
              {/* a little larger than the hole, so no antialiased seam shows round a shut eye */}
              <rect x={x - 0.025} y={HOLE.y - 0.025} width={HOLE.w + 0.05} height={HOLE.h + 0.05} rx={0.05} />
            </clipPath>
            <rect
              className={styles.lid}
              data-eye={i ? "r" : "l"}
              x={x - 0.03}
              y={HOLE.y - HOLE.h}
              width={HOLE.w + 0.06}
              height={HOLE.h}
              fill="var(--crew-fill)"
            />
            <rect
              className={styles.cheek}
              x={x - 0.03}
              y={HOLE.y + HOLE.h}
              width={HOLE.w + 0.06}
              height={HOLE.h + 0.2}
              rx={(HOLE.w + 0.06) / 2}
              fill="var(--crew-fill)"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
