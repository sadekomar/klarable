"use client";

// Try it: the day's course (INTERACTIVE.md 4). The visitor fills in the sample report on the phone; each part they
// add is laid as a block in the course beside it while the phone's clock moves through the day; Send sets the four
// into one light blue block, the crew celebrate, and the Closer lays today's unit into band 3 under the stage.
// Reads and writes the shared report store, so the stack in How it works shows what the visitor built.
//
// Motion is WAAPI on transform and opacity only, one beat at a time; a tap during a beat jumps it to its end.
// Reduced motion: every beat is its end state. Nothing plays without a tap, and nothing loops.
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { PART_ORDER, START, WallBand, reportStore, tokens, useReport, useWall, type PartKey, type PartValues } from "../foundation";
import { CrewStage, crewBus, type CrewKind } from "../crew";
import { COPY } from "./copy";
import { courseView, coveredSlots, crewSpots, laidOf, type Phase } from "./course-view";
import { DayCourse } from "./day-course";
import { Phone } from "./phone";
import styles from "./try-it.module.css";

const EASE_LAY = tokens.motion.easeLay;
const EASE_SET = tokens.motion.easeSet;
const EASE_MOVE = tokens.motion.easeMove;
const EASE_LIFT = "cubic-bezier(0.4, 0, 1, 1)";
const PHOTO_SLOTS = 11;
const ALL_LAID: Record<PartKey, boolean> = { manpower: true, equipment: true, delays: true, photos: true };

/** Who owns which part (CREW-LIFE.md 3): the member shown by the course on phones. */
const OWNER: Record<PartKey, CrewKind> = { manpower: "counter", equipment: "counter", delays: "chaser", photos: "closer" };
const MEMBERS: CrewKind[] = ["closer", "counter", "chaser", "planner"];

/** Today's slot sits under the course's left end: px from the viewport's centre line, as measured at the reference
 *  widths (1440 and 390); the island re-measures. */
const SLOT0 = { desktop: -82, phone: -158 };

const reducedMotion = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

export function TryIt({ dateShort }: { dateShort: string }) {
  const report = useReport();
  const wall = useWall();

  const [tab, setTab] = useState<PartKey>("delays");
  /** what the course shows as laid (a unit is laid the moment its Add lands) */
  const [laid, setLaid] = useState(() => laidOf(START));
  /** what has touched down (the clock, the crew and the tab marks follow this) */
  const [settled, setSettled] = useState(() => laidOf(START));
  const [phase, setPhase] = useState<Phase>("idle");
  const [dirty, setDirty] = useState<ReadonlySet<PartKey>>(() => new Set());
  const [drying, setDrying] = useState<PartKey | null>(null);
  const [picked, setPicked] = useState<boolean[]>(() => Array(PHOTO_SLOTS).fill(true));
  const [live, setLive] = useState("");
  const [slot, setSlot] = useState(SLOT0);

  const stageRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const courseRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLSpanElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  const units = useRef(new Map<PartKey, HTMLButtonElement>());
  const unitRefs = useRef(new Map<PartKey, (el: HTMLButtonElement | null) => void>());
  const unitRef = useCallback((part: PartKey) => {
    let fn = unitRefs.current.get(part);
    if (!fn) {
      fn = (el) => {
        if (el) units.current.set(part, el);
        else units.current.delete(part);
      };
      unitRefs.current.set(part, fn);
    }
    return fn;
  }, []);

  // ---- Beats: every animation and wait goes through here, so a tap can jump the current beat to its end and
  // "Start again" can stop everything. `epoch` changes on Send and on reset; a beat from an older epoch stops.
  const anims = useRef(new Set<Animation>());
  const waiters = useRef(new Set<() => void>());
  const epoch = useRef(0);
  const timers = useRef(new Set<number>());

  const play = useCallback((el: Element | null | undefined, frames: Keyframe[], opts: KeyframeAnimationOptions) => {
    if (!el) return Promise.resolve();
    const a = el.animate(frames, opts);
    anims.current.add(a);
    return a.finished.then(
      () => {
        if (!opts.fill || opts.fill === "none") anims.current.delete(a);
      },
      () => anims.current.delete(a),
    );
  }, []);
  const wait = useCallback(
    (ms: number) =>
      new Promise<void>((resolve) => {
        const done = () => {
          window.clearTimeout(t);
          waiters.current.delete(done);
          resolve();
        };
        const t = window.setTimeout(done, ms);
        waiters.current.add(done);
      }),
    [],
  );
  const later = useCallback((ms: number, fn: () => void) => {
    const t = window.setTimeout(() => {
      timers.current.delete(t);
      fn();
    }, ms);
    timers.current.add(t);
  }, []);
  /** Jump the running beat to its end state. */
  const skip = useCallback(() => {
    anims.current.forEach((a) => a.playState === "running" && a.finish());
    [...waiters.current].forEach((w) => w());
  }, []);
  /** Drop every held animation (after a beat's end state has been committed to the DOM). */
  const release = useCallback(() => {
    anims.current.forEach((a) => a.cancel());
    anims.current.clear();
  }, []);

  useEffect(() => {
    const t = timers.current;
    const w = waiters.current;
    return () => {
      t.forEach((id) => window.clearTimeout(id));
      w.forEach((d) => d());
    };
  }, []);

  // The store outlives the island (client navigation): start from what it holds.
  useEffect(() => {
    const r = reportStore.get();
    if (r === START) return;
    if (r.sent) {
      reportStore.reset();
      return;
    }
    const l = laidOf(r);
    setLaid(l);
    setSettled(l);
  }, []);

  // Today's slot goes under the course's left end, wherever the layout puts it.
  useLayoutEffect(() => {
    const el = courseRef.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      const x = Math.round(r.left + 8 - vw / 2);
      setSlot((s) => (s.desktop === x && s.phone === x ? s : { desktop: x, phone: x }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, []);

  const lookAtPhone = useCallback(() => {
    if (phoneRef.current) crewBus.emit({ type: "look", at: phoneRef.current });
  }, []);

  const openTab = useCallback(
    (p: PartKey) => {
      setTab(p);
      lookAtPhone();
    },
    [lookAtPhone],
  );

  // ---- Editing ----
  const onEdit = useCallback(<K extends PartKey>(part: K, value: PartValues[K]) => {
    reportStore.setPart(part, value);
    if (reportStore.get().parts[part].added) setDirty((d) => new Set(d).add(part));
  }, []);

  const onPick = useCallback(
    (i: number) => {
      const next = picked.map((v, j) => (j === i ? !v : v));
      setPicked(next);
      onEdit("photos", next.filter(Boolean).length);
    },
    [onEdit, picked],
  );

  // ---- Add to report: the part's unit is lowered into its slot; on touch the clock moves, the line dries, the
  // crew hear about it, and the next part still to fill opens. ----
  const lowerFace = useCallback(
    (part: PartKey, ms: number, delay = 0) => {
      const face = units.current.get(part)?.querySelector("[data-face]");
      return play(
        face,
        [
          { transform: "translateY(-24px)", opacity: 0 },
          { opacity: 1, offset: Math.min(1, 160 / ms) },
          { transform: "translateY(0)", opacity: 1 },
        ],
        { duration: ms, delay, easing: EASE_LAY, fill: "backwards" },
      );
    },
    [play],
  );

  const add = useCallback(() => {
    const part = tab;
    const r = reportStore.get();
    if (r.sent) return;
    const wasAdded = r.parts[part].added;
    if (wasAdded && !dirty.has(part)) return;
    reportStore.addPart(part);
    setDirty((d) => {
      const n = new Set(d);
      n.delete(part);
      return n;
    });
    const ep = epoch.current;
    const reduced = reducedMotion();
    const touch = () => {
      if (ep !== epoch.current) return;
      setSettled((s) => ({ ...s, [part]: true }));
      setDrying(part);
      crewBus.emit({ type: "part-added", part });
      later(900, () => setDrying((d) => (d === part ? null : d)));
      if (!wasAdded) {
        const next = PART_ORDER.find((k) => k !== part && !reportStore.get().parts[k].added);
        if (next) later(reduced ? 0 : 600, () => ep === epoch.current && setTab((t) => (t === part ? next : t)));
      }
    };
    if (wasAdded) {
      // Relaid after an edit: lifted 6 px and lowered.
      if (!reduced) {
        const face = units.current.get(part)?.querySelector("[data-face]");
        play(face, [{ transform: "translateY(0)" }, { transform: "translateY(-6px)", offset: 0.35 }, { transform: "translateY(0)" }], {
          duration: 420,
          easing: EASE_LAY,
        });
      }
      later(reduced ? 0 : 420, touch);
      return;
    }
    flushSync(() => setLaid((l) => ({ ...l, [part]: true })));
    if (reduced) touch();
    else {
      lowerFace(part, 420);
      later(420, touch);
    }
  }, [dirty, later, lowerFace, play, tab]);

  // ---- Send: unlaid parts lay, a pause, the joints close, four become one, the crew celebrate, today's unit goes
  // into the wall and the course shows tomorrow's four empty slots. ----
  const send = useCallback(async () => {
    if (phase !== "idle" || reportStore.get().sent) return;
    const toLay = PART_ORDER.filter((p) => !laid[p]);
    const ep = ++epoch.current;
    reportStore.send();
    setDirty(new Set());
    setLive(COPY.stage.live);

    if (reducedMotion()) {
      flushSync(() => {
        setLaid(ALL_LAID);
        setSettled(ALL_LAID);
        setPhase("done");
      });
      crewBus.emit({ type: "sent" });
      await wall.fill("report");
      return;
    }

    flushSync(() => {
      setPhase("sending");
      setLaid(ALL_LAID);
    });
    toLay.forEach((p, k) => lowerFace(p, 120, k * 120));
    await wait(toLay.length * 120);
    if (ep !== epoch.current) return;
    setSettled(ALL_LAID);
    await wait(240);
    if (ep !== epoch.current) return;

    // The joints close: the four slide together toward the course's left end.
    const els = PART_ORDER.map((p) => units.current.get(p)!);
    const rects = els.map((el) => el.getBoundingClientRect());
    const uw = rects[0]!.width;
    const j = rects[1]!.left - rects[0]!.right;
    const close = (i: number) => `translateX(${-i * j}px)`;
    await Promise.all(els.map((el, i) => play(el, [{ transform: "none" }, { transform: close(i) }], { duration: 360, easing: EASE_MOVE, fill: "forwards" })));
    if (ep !== epoch.current) return;

    // Four become one: the closed run scales to one unit at the left end; the light blue face comes in.
    els.forEach((el, i) =>
      play(el, [{ transform: close(i) }, { transform: `translateX(${-i * j - i * uw * 0.75}px) scaleX(0.25)` }], {
        duration: 420,
        easing: EASE_LAY,
        fill: "forwards",
      }),
    );
    els.forEach((el) => play(el.querySelector("[data-face]"), [{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" }));
    play(setRef.current, [{ opacity: 0 }, { opacity: 1 }], { duration: 160, fill: "forwards" });
    await wait(420);
    if (ep !== epoch.current) return;
    flushSync(() => setPhase("set"));
    release();
    crewBus.emit({ type: "sent" });

    // The crew's celebration (CREW-LIFE.md 8.9), then the Closer lays today's unit into the wall.
    await wait(1700);
    if (ep !== epoch.current) return;
    play(setRef.current, [{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: EASE_LAY, fill: "forwards" });
    await wall.fill("report");
    if (ep !== epoch.current) return;
    flushSync(() => setPhase("done"));
    release();
    els.forEach((el) => play(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: EASE_SET }));
  }, [laid, lowerFace, phase, play, release, wait, wall]);

  // ---- Start again: everything back to the first paint together, no stagger. ----
  const reset = useCallback(async () => {
    const ep = ++epoch.current;
    [...waiters.current].forEach((w) => w());
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current.clear();
    const reduced = reducedMotion();
    if (!reduced) await play(courseRef.current, [{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: EASE_LIFT, fill: "forwards" });
    if (ep !== epoch.current) return;
    release();
    reportStore.reset();
    wall.empty("report");
    flushSync(() => {
      setLaid(laidOf(START));
      setSettled(laidOf(START));
      setPhase("idle");
      setTab("delays");
      setDirty(new Set());
      setDrying(null);
      setPicked(Array(PHOTO_SLOTS).fill(true));
      setLive("");
    });
    if (!reduced) play(courseRef.current, [{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: EASE_SET });
  }, [play, release, wall]);

  // After Send, focus moves to the phone's sent screen so a keyboard user lands on "Start again".
  useEffect(() => {
    if (report.sent) sentRef.current?.focus({ preventScroll: true });
  }, [report.sent]);

  // ---- The crew stand where the course puts them; when a spot changes, the member hops there (an arc on
  // `translate`, which composes with the engine's own `transform`). ----
  const spots = crewSpots(settled, phase);
  const spotKey = JSON.stringify(spots);
  const lastSpot = useRef(new Map<string, string>());
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduced = reducedMotion();
    for (const k of MEMBERS) {
      const el = stage.querySelector<HTMLElement>(`[data-crew-stage] > [data-kind="${k}"]`);
      if (!el) continue;
      const now = getComputedStyle(el).translate;
      const before = lastSpot.current.get(k);
      lastSpot.current.set(k, now);
      if (!before || before === now || reduced || !el.getClientRects().length) continue;
      const [x0 = 0, y0 = 0] = before.split(" ").map(parseFloat);
      const [x1 = 0, y1 = 0] = now.split(" ").map(parseFloat);
      const h = el.getBoundingClientRect().height;
      const apex = Math.min(y0, y1) - h * 0.32;
      el.animate(
        [
          { translate: `${x0}px ${y0}px`, easing: "cubic-bezier(0.2, 0.6, 0.35, 1)" },
          { translate: `${(x0 + x1) / 2}px ${apex}px`, offset: 0.45, easing: "cubic-bezier(0.55, 0, 0.8, 0.35)" },
          { translate: `${x1}px ${y1}px` },
        ],
        { duration: 460 },
      );
    }
  }, [spotKey]);

  const view = courseView(report, laid, phase);
  const clockView = courseView(report, settled, phase);
  const canAdd = !report.parts[tab].added || dirty.has(tab);
  const busy = phase === "sending" || phase === "set";
  const phoneMember: CrewKind = phase === "idle" ? OWNER[tab] : "closer";

  const crewVars = Object.fromEntries(
    [...MEMBERS, "closerStacked" as const].flatMap((k) => [
      [`--${k}-x`, `var(--cx-${spots[k].at})`],
      [`--${k}-y`, spots[k].on === "band" ? "0px" : "var(--uh)"],
    ]),
  ) as CSSProperties;

  return (
    <div className={styles.wrap}>
      <div
        ref={stageRef}
        className={styles.stage}
        data-phase={phase}
        data-sent={report.sent ? "" : undefined}
        onPointerDown={busy ? skip : undefined}
      >
        <div className={styles.caption}>
          <p className={styles.captionText}>{COPY.stage.caption}</p>
          <p className={styles.live} aria-live="polite">
            {live}
          </p>
        </div>

        <div className={styles.phone} ref={phoneRef}>
          <Phone
            report={report}
            tab={tab}
            onTab={openTab}
            clock={clockView.clock}
            dateShort={dateShort}
            canAdd={canAdd}
            laid={settled}
            drying={drying}
            picked={picked}
            onPick={onPick}
            onEdit={onEdit}
            onAdd={add}
            onSend={send}
            onReset={reset}
            sentRef={sentRef}
          />
        </div>

        <div className={styles.course}>
          <DayCourse
            view={view}
            sentAt={report.sent ?? "17:42"}
            courseRef={courseRef}
            setRef={setRef}
            unitRef={unitRef}
            covered={coveredSlots(spots)}
            onUnit={(p) => !report.sent && openTab(p)}
          />
        </div>

        <div className={styles.crew} style={crewVars} data-phone-member={phoneMember}>
          <CrewStage
            id="report"
            members={MEMBERS}
            phoneMembers={MEMBERS}
            height={56}
            phoneHeight={44}
            band="report"
            anchor="left"
            lookAt={phoneRef}
          />
        </div>
      </div>
      <WallBand id="report" slot={slot} />
    </div>
  );
}
