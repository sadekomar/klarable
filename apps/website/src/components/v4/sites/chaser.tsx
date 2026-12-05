"use client";

// The owner section's Chaser as a character, a pet with a job (CREW-LIFE.md 7, 8.2 to 8.4, 8.9 and 8.11; Omar: "they
// should feel alive"). It wraps the crew's <CrewStage> and gives this one member its part in the evening:
//   waiting   worried: it keeps glancing from Maadi's slot to Remind, and each time it looks at Remind it rises on
//             its toes and tugs toward the button, so its job tells you what to press; every few seconds it shuffles
//             two steps toward the sheet and back, as if to go and look.
//   reminded  a "psst" toward the sheet, then it watches Maadi.
//   sent      a relieved hop, it lays today's unit beside it and pats it in twice; then a relieved idle: slow breaths
//             and, now and then, a contented blink.
// Touch it like a pet (CREW-LIFE.md 7): any press squashes it in the same frame. A tap is a poke, and pokes build in a
// 2 s window, each one bigger and different: a startled hop with a hard landing, a big happy bounce, a full flip,
// then a huff (it turns its whole body away, eyes down), and it turns back and forgives with a blink. Stroke it with
// a mouse, or hold it or rub it with a finger, and its eyes close into contented arches while it purrs; keep going
// and the purr deepens and it blushes; let go and one sparkle rises. While Maadi has not sent, every answer ends with
// its eyes back on Maadi. Over the body the cursor is `grab`; a finger on it never scrolls the page.
// The crew is decoration (CREW-LIFE.md 10.4): aria-hidden, no focus, no tab stop; everything that matters is a real
// button. So there is deliberately no keyboard pet.
// The section never draws the crew itself: these are transforms on the wrapper, the pupils' offset and a face drawn
// over the body. When the crew engine runs on the stage (it hangs a handle on the stage element), the engine owns
// the body and this only sends it where to look, through crewBus.
import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type Ref,
  type RefObject,
} from "react";
import { CrewStage, crewBus } from "../crew";
import styles from "./owner.module.css";
import type { EveningState } from "./key-plan";

export type ChaserAct = "psst" | "hop" | "pat" | "hop1" | "hop2" | "hop3" | "huff";
export type ChaserHandle = { play: (act: ChaserAct) => void };

const ACT_MS: Record<ChaserAct, number> = {
  psst: 720,
  hop: 560,
  pat: 760,
  hop1: 560,
  hop2: 680,
  hop3: 820,
  huff: 1400,
};

/** happy: eyes closed into arches; blink: a short close; huff: eyes turned away */
type Face = "happy" | "blink" | "huff" | null;
type Gaze = "maadi" | "remind" | "slot" | "pointer" | "away";

const POKE_WINDOW = 2000;
const HOLD_MS = 280;
const SPARKLE_GAP = 4000;
/** A pet this long deepens: a slower, bigger purr and a blush. */
const DEEP_MS = 1400;

/** The body's eye holes in its own units (crew/body.tsx): 0.38 x 0.54 H, 0.10 H apart, lid line at 0.18 H. */
const HOLES = [-0.43, 0.05];
const HOLE_Y = -0.72;

export function OwnerChaser({
  state,
  lateRef,
  remindRef,
  handle,
}: {
  state: EveningState;
  lateRef: RefObject<SVGGElement | null>;
  remindRef: RefObject<HTMLButtonElement | null>;
  handle?: Ref<ChaserHandle>;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const [act, setAct] = useState<ChaserAct | null>(null);
  const [face, setFaceState] = useState<Face>(null);
  const [pressed, setPressed] = useState(false);
  const [petting, setPetting] = useState(false);
  const [deep, setDeep] = useState(false);
  const [peek, setPeek] = useState(false);
  const [sparkle, setSparkle] = useState<{ n: number; side: "l" | "r" } | null>(null);
  const [engine, setEngine] = useState(false);
  const actFrame = useRef(0);
  const actTimer = useRef(0);
  const faceTimer = useRef(0);
  const petTimer = useRef(0);
  const holdTimer = useRef(0);
  const sparkleTimer = useRef(0);
  const workTimer = useRef(0);
  const deepTimer = useRef(0);
  const peekTimer = useRef(0);
  const lastSparkle = useRef(-Infinity);
  const gazeHold = useRef(0);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const pokes = useRef<{ n: number; t: number }>({ n: 0, t: 0 });
  const press = useRef<{ id: number; x: number; y: number; type: string; armed: boolean } | null>(null);
  const pettingRef = useRef(false);
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const hasEngine = useCallback(() => {
    const stage = wrap.current?.querySelector("[data-crew-stage]") as (Element & { crew?: unknown }) | null;
    const on = Boolean(stage?.crew);
    if (on) setEngine(true);
    return on;
  }, []);

  // Point the pupils (stub) or the engine's eyes (look event) at something.
  const look = useCallback(
    (to: Gaze) => {
      const el = wrap.current;
      if (!el) return;
      const me = el.getBoundingClientRect();
      const cx = me.left + me.width / 2;
      const cy = me.top + me.height * 0.4;
      let tx = cx;
      let ty = cy;
      const target = to === "maadi" ? lateRef.current : to === "remind" ? remindRef.current : null;
      if (target) {
        const r = target.getBoundingClientRect();
        if (!r.width) return;
        tx = r.left + r.width / 2;
        ty = r.top + r.height / 2;
        if (hasEngine()) crewBus.emit({ type: "look", at: target });
      } else if (to === "slot") {
        // its own empty slot in the band, one unit to its left and a course down
        tx = cx - 80;
        ty = cy + 40;
      } else if (to === "away") {
        // the huff: eyes turned away from the hand, down and to the side
        const px = pointer.current?.x ?? cx + 10;
        tx = cx - Math.sign(px - cx || 1) * 80;
        ty = cy + 14;
      } else if (to === "pointer" && pointer.current) {
        tx = pointer.current.x;
        ty = pointer.current.y;
      }
      const a = Math.atan2(ty - cy, tx - cx);
      el.style.setProperty("--gx", Math.cos(a).toFixed(3));
      el.style.setProperty("--gy", Math.sin(a).toFixed(3));
      el.style.setProperty("--ga", `${Math.round((a * 180) / Math.PI)}deg`);
    },
    [hasEngine, lateRef, remindRef],
  );

  const play = useCallback(
    (name: ChaserAct) => {
      if (hasEngine()) return;
      window.clearTimeout(actTimer.current);
      cancelAnimationFrame(actFrame.current);
      // Off for a frame, then on, so the same act can play again from its start.
      setAct(null);
      actFrame.current = requestAnimationFrame(() => {
        setAct(name);
        actTimer.current = window.setTimeout(() => setAct(null), ACT_MS[name]);
      });
    },
    [hasEngine],
  );
  useImperativeHandle(handle, () => ({ play }), [play]);

  const showFace = useCallback((f: Face, ms: number) => {
    window.clearTimeout(faceTimer.current);
    setFaceState(f);
    if (f && ms > 0) faceTimer.current = window.setTimeout(() => setFaceState(null), ms);
  }, []);

  useEffect(
    () => () => {
      [actTimer, faceTimer, petTimer, holdTimer, sparkleTimer, workTimer, deepTimer, peekTimer].forEach((t) =>
        window.clearTimeout(t.current),
      );
      cancelAnimationFrame(actFrame.current);
    },
    [],
  );

  // After an answer, while Maadi has not sent, its eyes go back to Maadi: even play tells you what it waits for.
  const backToWork = useCallback(
    (after: number) => {
      gazeHold.current = performance.now() + after + 400;
      window.clearTimeout(workTimer.current);
      workTimer.current = window.setTimeout(() => {
        if (!pettingRef.current) look("maadi");
      }, after);
    },
    [look],
  );

  // Idle eyes: while Maadi has not sent, glance from its slot to Remind and back, now and then down at the empty
  // slot in the band. After the report lands it rests its eyes on Maadi's new unit and blinks now and then, content.
  useEffect(() => {
    look("maadi");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let timer = 0;
    if (state === "sent") {
      const blink = () => {
        if (document.visibilityState === "visible" && !pettingRef.current && performance.now() > gazeHold.current)
          showFace("blink", 240);
        timer = window.setTimeout(blink, 3400 + (i++ % 3) * 900);
      };
      timer = window.setTimeout(blink, 2600);
      return () => window.clearTimeout(timer);
    }
    if (state !== "waiting") return;
    const seq: Gaze[] = ["maadi", "remind", "maadi", "slot", "maadi", "remind"];
    const tick = () => {
      if (performance.now() > gazeHold.current && document.visibilityState === "visible") {
        const to = seq[i++ % seq.length]!;
        look(to);
        // At Remind it rises on its toes and tugs toward the button for a moment.
        if (to === "remind" && !pettingRef.current) {
          setPeek(true);
          window.clearTimeout(peekTimer.current);
          peekTimer.current = window.setTimeout(() => setPeek(false), 900);
        }
      }
      timer = window.setTimeout(tick, 1500 + (i % 3) * 450);
    };
    timer = window.setTimeout(tick, 1400);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(peekTimer.current);
      setPeek(false);
    };
  }, [look, showFace, state]);

  // ---- The pet (CREW-LIFE.md 8.3) ----
  const startPet = useCallback(() => {
    if (pettingRef.current) return;
    pettingRef.current = true;
    setPetting(true);
    setPeek(false);
    showFace("happy", 0);
    gazeHold.current = performance.now() + 60_000;
    window.clearTimeout(deepTimer.current);
    deepTimer.current = window.setTimeout(() => setDeep(true), DEEP_MS);
  }, [showFace]);

  const endPet = useCallback(() => {
    if (!pettingRef.current) return;
    pettingRef.current = false;
    setPetting(false);
    setDeep(false);
    window.clearTimeout(deepTimer.current);
    window.clearTimeout(petTimer.current);
    // the eyes stay closed a moment, then open, pleased
    showFace("happy", 420);
    const now = performance.now();
    if (now - lastSparkle.current > SPARKLE_GAP) {
      lastSparkle.current = now;
      const me = wrap.current?.getBoundingClientRect();
      const side = me && pointer.current && pointer.current.x < me.left + me.width / 2 ? "l" : "r";
      setSparkle((s) => ({ n: (s?.n ?? 0) + 1, side }));
      window.clearTimeout(sparkleTimer.current);
      sparkleTimer.current = window.setTimeout(() => setSparkle(null), 950);
    }
    gazeHold.current = now + 1600;
    if (stateRef.current !== "sent") backToWork(900);
  }, [backToWork, showFace]);

  // ---- Pokes, building in a 2 s window (CREW-LIFE.md 8.4) ----
  const poke = useCallback(() => {
    const now = performance.now();
    const p = pokes.current;
    p.n = now - p.t < POKE_WINDOW ? p.n + 1 : 1;
    p.t = now;
    gazeHold.current = now + 1400;
    const waiting = stateRef.current !== "sent";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showFace("happy", 900);
      if (waiting) backToWork(900);
      return;
    }
    if (p.n >= 4) {
      // the huff: no hop, a little sag, eyes turned away; then a blink, forgiven
      play("huff");
      showFace("huff", 1400);
      look("away");
      window.clearTimeout(faceTimer.current);
      faceTimer.current = window.setTimeout(() => showFace("blink", 260), 1300);
      backToWork(1700);
      return;
    }
    play(p.n === 1 ? "hop1" : p.n === 2 ? "hop2" : "hop3");
    if (p.n === 1 && waiting) {
      // the first touch while it waits: a startled little hop, then straight back to Maadi
      look("pointer");
      backToWork(420);
      return;
    }
    showFace("happy", p.n === 1 ? 700 : p.n === 2 ? 1100 : 1400);
    if (waiting) backToWork(p.n === 2 ? 1100 : 1400);
  }, [backToWork, look, play, showFace]);

  // Once a finger's hold has armed, rubbing must not scroll the page (CREW-LIFE.md 7, touch details).
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const onTouchMove = (e: TouchEvent) => {
      if (press.current?.armed) e.preventDefault();
    };
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => el.removeEventListener("touchmove", onTouchMove);
  }, []);

  // A stroke (the pointer goes back and forth over the body): two reversals within 900 ms, each run 6 px or more. A
  // mouse strokes by hovering; a finger (or a pressed mouse) rubs while it is down.
  const strokes = useRef({ x: 0, dir: 0, flips: 0, t: 0, run: 0 });
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    pointer.current = { x: e.clientX, y: e.clientY };
    const pr = press.current && press.current.id === e.pointerId ? press.current : null;
    // holding (armed): rubbing keeps the pet going
    if (pr?.armed) return;
    // a mouse dragged before the hold arms is not a hold (a finger may rub from the first moment)
    if (pr && pr.type === "mouse" && Math.hypot(e.clientX - pr.x, e.clientY - pr.y) > 6)
      window.clearTimeout(holdTimer.current);
    if (e.pointerType !== "mouse" && !pr) return;
    const st = strokes.current;
    const now = performance.now();
    const dx = e.clientX - st.x;
    st.x = e.clientX;
    if (dx === 0) return;
    const dir = Math.sign(dx);
    if (dir === st.dir) {
      st.run += Math.abs(dx);
      return;
    }
    if (st.dir && st.run >= 6) {
      st.flips = now - st.t < 900 ? st.flips + 1 : 1;
      st.t = now;
    }
    st.dir = dir;
    st.run = Math.abs(dx);
    if (st.flips >= 2) {
      startPet();
      look("pointer");
      if (pr) {
        // rubbing while pressed: the pet lasts until the finger lifts
        pr.armed = true;
        window.clearTimeout(holdTimer.current);
        return;
      }
      window.clearTimeout(petTimer.current);
      petTimer.current = window.setTimeout(endPet, 400);
    }
  };

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button > 0) return;
    pointer.current = { x: e.clientX, y: e.clientY };
    press.current = { id: e.pointerId, x: e.clientX, y: e.clientY, type: e.pointerType, armed: false };
    strokes.current = { x: e.clientX, dir: 0, flips: 0, t: 0, run: 0 };
    // keep the finger's moves (a rub) even if it slides off the body
    if (e.pointerType !== "mouse") e.currentTarget.setPointerCapture?.(e.pointerId);
    setPressed(true);
    look("pointer");
    gazeHold.current = performance.now() + 1200;
    window.clearTimeout(holdTimer.current);
    holdTimer.current = window.setTimeout(() => {
      if (!press.current) return;
      press.current.armed = true;
      startPet();
    }, HOLD_MS);
  };

  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const pr = press.current;
    window.clearTimeout(holdTimer.current);
    setPressed(false);
    press.current = null;
    if (!pr || pr.id !== e.pointerId) return;
    if (pr.armed) {
      endPet();
      return;
    }
    if (Math.hypot(e.clientX - pr.x, e.clientY - pr.y) < (pr.type === "touch" ? 8 : 6)) poke();
  };

  const onCancel = () => {
    window.clearTimeout(holdTimer.current);
    setPressed(false);
    if (press.current?.armed) endPet();
    press.current = null;
  };

  return (
    <div
      ref={wrap}
      className={styles.actor}
      data-mood={state}
      data-act={act ?? undefined}
      data-face={face ?? undefined}
      data-pressed={pressed || undefined}
      data-petting={petting ? (deep ? "deep" : "") : undefined}
      data-peek={peek || undefined}
      data-engine={engine || undefined}
      onPointerDown={onDown}
      onPointerUp={onUp}
      onPointerCancel={onCancel}
      onPointerMove={onMove}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        gazeHold.current = performance.now() + 900;
        pointer.current = { x: e.clientX, y: e.clientY };
        look("pointer");
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse" && pettingRef.current && !press.current) {
          window.clearTimeout(petTimer.current);
          endPet();
        }
      }}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className={styles.actorShuffle}>
        <div className={styles.actorBody}>
          <div className={styles.actorPurr}>
            <CrewStage
              id="owner"
              members={["chaser"]}
              height={48}
              phoneHeight={44}
              band="owner"
              anchor="right"
              lookAt={lateRef}
            />
            {/* the face drawn over the body: eyes closed into arches (happy, a blink), in the body's own units */}
            <svg className={styles.face} viewBox="-1.07 -1.12 2.14 1.12" aria-hidden="true" focusable="false">
              <g transform="rotate(-3)">
                {HOLES.map((x) => (
                  <g key={x}>
                    <rect x={x - 0.025} y={HOLE_Y - 0.02} width={0.43} height={0.58} fill="var(--crew-chaser)" />
                    <path
                      d={`M${x + 0.07} ${HOLE_Y + 0.36}Q${x + 0.19} ${HOLE_Y + 0.1} ${x + 0.31} ${HOLE_Y + 0.36}`}
                      fill="none"
                      stroke="var(--color-text)"
                      strokeWidth="0.075"
                      strokeLinecap="round"
                    />
                  </g>
                ))}
                {/* the blush of a long pet */}
                <ellipse className={styles.blush} cx={-0.62} cy={-0.18} rx={0.13} ry={0.065} />
                <ellipse className={styles.blush} cx={0.6} cy={-0.18} rx={0.13} ry={0.065} />
              </g>
            </svg>
          </div>
        </div>
      </div>
      {/* the "psst": three short pencil strokes toward the sheet, once, at Remind */}
      <svg className={styles.psst} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M5 7l9-4M4 12h11M5 17l9 4" />
      </svg>
      {/* one sparkle at the end of a pet, from the top corner nearest the hand (CREW-LIFE.md 8.3) */}
      {sparkle && (
        <svg
          key={sparkle.n}
          className={styles.sparkle}
          data-side={sparkle.side}
          viewBox="0 0 40 40"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M20 2c1.6 9 3.2 13.6 18 18-14.8 4.4-16.4 9-18 18-1.6-9-3.2-13.6-18-18C16.8 15.6 18.4 11 20 2Z" />
        </svg>
      )}
    </div>
  );
}
