"use client";

// The owner section's Chaser as a character (CREW-LIFE.md 8.9 and 8.11, Omar: "they should feel alive"). It wraps
// the crew's <CrewStage> and gives this one member its part in the evening:
//   waiting   it taps its foot and keeps glancing from Maadi's slot to Remind and back; pet it and it wobbles,
//             worried, and looks straight back at Maadi; stroke it and it leans into your hand for a moment.
//   reminded  a "psst" toward the sheet, then it watches Maadi.
//   sent      a relieved hop, it lays today's unit beside it and pats it into place twice; pet it now and it hops.
// The section never draws the crew itself: these are transforms on the wrapper and the pupils' offset. When the
// crew engine is running on the stage (it hangs a handle on the stage element), the engine owns the body and this
// only sends it where to look, through crewBus.
import { useCallback, useEffect, useImperativeHandle, useRef, useState, type Ref, type RefObject } from "react";
import { CrewStage, crewBus } from "../crew";
import styles from "./owner.module.css";
import type { EveningState } from "./key-plan";

export type ChaserAct = "worry" | "lean" | "psst" | "hop" | "pat" | "happy";
export type ChaserHandle = { play: (act: ChaserAct) => void };

const ACT_MS: Record<ChaserAct, number> = {
  worry: 620,
  lean: 900,
  psst: 720,
  hop: 560,
  pat: 760,
  happy: 520,
};

type Gaze = "maadi" | "remind" | "slot" | "pointer";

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
  const actFrame = useRef(0);
  const [engine, setEngine] = useState(false);
  const gazeHold = useRef(0);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const actTimer = useRef(0);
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
  useEffect(
    () => () => {
      window.clearTimeout(actTimer.current);
      cancelAnimationFrame(actFrame.current);
    },
    [],
  );

  // Idle eyes: while Maadi has not sent, glance from its slot to Remind and back, now and then down at the empty
  // slot in the band. After the report lands it rests its eyes on Maadi's new unit.
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    look("maadi");
    if (reduced || state !== "waiting") return;
    let i = 0;
    const seq: Gaze[] = ["maadi", "remind", "maadi", "slot", "maadi", "remind"];
    let timer = 0;
    const tick = () => {
      if (performance.now() > gazeHold.current && document.visibilityState === "visible") look(seq[i++ % seq.length]!);
      timer = window.setTimeout(tick, 1500 + (i % 3) * 450);
    };
    timer = window.setTimeout(tick, 1400);
    return () => window.clearTimeout(timer);
  }, [look, state]);

  // A press is a pet on a phone and a poke on a desktop; either way it answers in the evening's terms.
  const strokes = useRef<{ x: number; dir: number; flips: number; t: number }>({
    x: 0,
    dir: 0,
    flips: 0,
    t: 0,
  });
  const onPet = () => {
    gazeHold.current = performance.now() + 1600;
    const s = stateRef.current;
    if (s === "sent") {
      play("happy");
      look("maadi");
      return;
    }
    play("worry");
    // the wobble, then straight back to Maadi: even a pet tells you what it is waiting for
    window.setTimeout(() => look("maadi"), 260);
  };

  return (
    <div
      ref={wrap}
      className={styles.actor}
      data-mood={state}
      data-act={act ?? undefined}
      data-engine={engine || undefined}
      onPointerDown={(e) => {
        if (e.button > 0) return;
        onPet();
      }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        pointer.current = { x: e.clientX, y: e.clientY };
        // A stroke (the pointer goes back and forth over it) calms it for a moment.
        const st = strokes.current;
        const now = performance.now();
        const dx = e.clientX - st.x;
        if (Math.abs(dx) > 3) {
          const dir = Math.sign(dx);
          if (st.dir && dir !== st.dir) st.flips = now - st.t < 700 ? st.flips + 1 : 1;
          if (st.dir !== dir) st.t = now;
          st.dir = dir;
          st.x = e.clientX;
          if (st.flips >= 2) {
            st.flips = 0;
            gazeHold.current = now + 1400;
            look("pointer");
            play(stateRef.current === "sent" ? "happy" : "lean");
          }
        }
      }}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        gazeHold.current = performance.now() + 900;
        pointer.current = { x: e.clientX, y: e.clientY };
        look("pointer");
      }}
    >
      <div className={styles.actorBody}>
        <CrewStage
          id="owner"
          members={["chaser"]}
          height={48}
          phoneHeight={44}
          band="owner"
          anchor="right"
          lookAt={lateRef}
        />
      </div>
      {/* the "psst": three short pencil strokes toward the sheet, once, at Remind */}
      <svg className={styles.psst} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M5 7l9-4M4 12h11M5 17l9 4" />
      </svg>
    </div>
  );
}
