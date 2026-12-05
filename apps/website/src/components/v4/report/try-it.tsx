"use client";

// Try it: the day's course (INTERACTIVE.md 4). The visitor fills in the sample report on the phone; each part they
// add is laid as a block in the course beside it while the phone's clock moves through the day; Send sets the four
// into one light blue block that stays on the course as the day's report. A band-sized copy lifts off it into the
// Closer's hands; the Closer sets it into today's slot in band 3 with a stomp and a puff of mortar dust, and the
// crew celebrate round it.
// Reads and writes the shared report store, so the stack in How it works shows what the visitor built.
//
// Motion is WAAPI on transform and opacity only, one beat at a time; a tap during a beat jumps it to its end.
// Reduced motion: every beat is its end state. Nothing plays without a tap, and nothing loops.
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { PART_ORDER, START, WallBand, reportStore, tokens, useReport, useWall, type PartKey, type PartValues } from "../foundation";
import { CrewStage, crewBus } from "../crew";
import { COPY } from "./copy";
import { MEMBERS, OWNER, courseView, crewSpots, laidOf, phoneMember, type Phase, type Spot } from "./course-view";
import { DayCourse } from "./day-course";
import { attachPets, type PetHandle } from "./pet";
import { Phone } from "./phone";
import styles from "./try-it.module.css";

const EASE_LAY = tokens.motion.easeLay;
const EASE_SET = tokens.motion.easeSet;
const EASE_MOVE = tokens.motion.easeMove;
const EASE_LIFT = "cubic-bezier(0.4, 0, 1, 1)";
const PHOTO_SLOTS = 11;
const ALL_LAID: Record<PartKey, boolean> = { manpower: true, equipment: true, delays: true, photos: true };

/** Today's slot sits under the course's Equipment place, which the set clears for the Closer to stand beside: px
 *  from the viewport's centre line, as measured at the reference widths (1440 and 390); the island re-measures. */
const SLOT0 = { desktop: 142, phone: -63 };

type Box = { x: number; y: number; w: number; h: number };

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
  /** today's slot in band 3, in the wrap's coordinates, once the band's course is laid */
  const [slotBox, setSlotBox] = useState<Box | null>(null);
  /** today's unit is in the wall: its time is stamped on it */
  const [stamped, setStamped] = useState(false);
  /** today's unit is on its way from the block to the slot */
  const [carrying, setCarrying] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const courseRef = useRef<HTMLDivElement>(null);
  const crewRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLSpanElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  const stampRef = useRef<HTMLSpanElement>(null);
  const brickRef = useRef<HTMLSpanElement>(null);
  const pets = useRef<PetHandle | null>(null);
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

  // The crew answer petting until the crew engine is live (pet.ts).
  useEffect(() => {
    const layer = crewRef.current;
    if (!layer) return;
    const h = attachPets(layer, {
      lookAt: () => phoneRef.current,
      reduced: reducedMotion,
      classes: { bubble: styles.bubble ?? "", burst: styles.burst ?? "", heart: styles.heart ?? "" },
    });
    pets.current = h;
    return () => {
      h.destroy();
      pets.current = null;
    };
  }, []);

  // Today's slot goes under the course's left end, wherever the layout puts it; the dashed outline (and after Send,
  // the stamp) is drawn over it once the band's course is laid.
  useLayoutEffect(() => {
    const el = courseRef.current;
    const wrap = wrapRef.current;
    if (!el || !wrap) return;
    let raf = 0;
    let laidCourse = false;
    const box = () => {
      raf = 0;
      const r = wall.slotRect("report");
      if (!r || !laidCourse || !r.width) return setSlotBox(null);
      const w = wrap.getBoundingClientRect();
      const b = { x: Math.round(r.left - w.left), y: Math.round(r.top - w.top), w: Math.round(r.width), h: Math.round(r.height) };
      setSlotBox((o) => (o && o.x === b.x && o.y === b.y && o.w === b.w && o.h === b.h ? o : b));
    };
    const measure = () => {
      const r = el.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      // under the Equipment place: one unit and one joint in from the course's left end, centred
      const uw = (r.width - 3 * (vw < 768 ? 4 : vw < 1024 ? 6 : 8)) / 4;
      const x = Math.round(r.left + uw * 1.5 + (r.width - 4 * uw) / 3 - vw / 2);
      setSlot((s) => (s.desktop === x && s.phone === x ? s : { desktop: x, phone: x }));
      cancelAnimationFrame(raf);
      // the band moves its slot in its own layout effect; measure after it
      raf = requestAnimationFrame(() => requestAnimationFrame(box));
    };
    measure();
    const off = wall.onLaid("report", (what) => {
      if (what !== "course") return;
      laidCourse = true;
      measure();
    });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(document.documentElement);
    return () => {
      off();
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [wall]);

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

  // ---- Editing: the crew answer the report as it changes (accuracy as delight). ----
  const onEdit = useCallback(<K extends PartKey>(part: K, value: PartValues[K]) => {
    reportStore.setPart(part, value);
    if (part === "delays") pets.current?.react("chaser", (value as PartValues["delays"]).wind ? "perk" : "slump");
    if (part === "manpower") pets.current?.react("counter", "count");
    if (part === "equipment") pets.current?.react("counter", "nod");
    if (reportStore.get().parts[part].added) setDirty((d) => new Set(d).add(part));
  }, []);

  const onPick = useCallback(
    (i: number) => {
      // -1 is the "+7" tile: the seven not drawn go on or off together
      const restOn = picked.slice(4).every(Boolean);
      const next = i < 0 ? picked.map((v, j) => (j < 4 ? v : !restOn)) : picked.map((v, j) => (j === i ? !v : v));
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
      // the owner hops onto its unit (the spot change), pleased
      later(reduced ? 0 : 380, () => pets.current?.happy(OWNER[part], 900));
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

  /** Today's unit is in the wall: its time goes on it, with one outline pulse. */
  const stamp = useCallback(
    (reduced: boolean) => {
      flushSync(() => setStamped(true));
      if (reduced) return;
      const ring = stampRef.current?.querySelector("[data-ring]");
      play(ring, [{ opacity: 0.9, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.5, 1.9)" }], { duration: 700, easing: EASE_SET });
    },
    [play],
  );

  /** A puff of mortar dust from the slot's two edges as today's unit goes in. */
  const dust = useCallback((slotR: DOMRect, w: DOMRect) => {
    const wrap = wrapRef.current;
    if (!wrap || reducedMotion()) return;
    for (let i = 0; i < 6; i++) {
      const side = i < 3 ? -1 : 1;
      const k = i % 3;
      const d = document.createElement("span");
      d.className = styles.dust ?? "";
      const x = (side < 0 ? slotR.left : slotR.right) - w.left - 3.5;
      const y = slotR.top - w.top - 2 - k * 3;
      d.style.left = `${x}px`;
      d.style.top = `${y}px`;
      wrap.appendChild(d);
      const dx = side * (10 + k * 9);
      const dy = -(6 + k * 7);
      d.animate(
        [
          { transform: "translate(0, 0) scale(0.6)", opacity: 0.9 },
          { transform: `translate(${dx}px, ${dy}px) scale(${1.3 - k * 0.2})`, opacity: 0 },
        ],
        { duration: 520 + k * 80, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      ).finished.then(
        () => d.remove(),
        () => d.remove(),
      );
    }
  }, []);

  /** The lay (CREW-LIFE.md 8.11), the hero beat: a band-sized copy lifts off the light blue block on a visible arc
   *  into the Closer's hands; the Closer leans and sets it into today's slot, stomps, a puff of mortar dust, the
   *  slot rings once and takes the time; then the celebration. The block stays on the course. */
  const lay = useCallback(
    async (ep: number) => {
      const block = setRef.current;
      const brick = brickRef.current;
      const wrap = wrapRef.current;
      const closer = crewRef.current?.querySelector<HTMLElement>('[data-crew-stage] > [data-kind="closer"]');
      const slotR = wall.slotRect("report");
      if (!block || !brick || !wrap || !closer || !slotR?.width || !closer.getClientRects().length) {
        await wall.fill("report");
        if (ep !== epoch.current) return;
        flushSync(() => setPhase("done"));
        stamp(false);
        pets.current?.celebrate(COPY.stage.sentIt);
        return;
      }
      const w = wrap.getBoundingClientRect();
      const b = block.getBoundingClientRect();
      const c = closer.getBoundingClientRect();
      const bw = slotR.width;
      const bh = slotR.height;
      const box = (x: number, y: number, sx = 1, sy = 1) => `translate(${x - w.left}px, ${y - w.top}px) scale(${sx}, ${sy})`;
      // from: the block itself (a copy the block's size, so it seems to lift off it)
      const from = box(b.left, b.top, b.width / bw, b.height / bh);
      // lifts off the block's right shoulder, clear of the Counter standing on it
      const lift = box(b.right - bw * 0.35, b.top - bh * 0.6);
      // on the Closer's head, a little off-centre toward the slot
      const head = { x: c.left + c.width / 2 - bw / 2, y: c.top + c.height * 0.1 - bh };
      const apex = Math.min(b.top, head.y) - 56;
      flushSync(() => setCarrying(true));
      brick.style.width = `${bw}px`;
      brick.style.height = `${bh}px`;
      await play(
        brick,
        [
          { transform: from, opacity: 0, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
          { transform: lift, opacity: 1, offset: 0.3, easing: "cubic-bezier(0.3, 0, 0.6, 1)" },
          { transform: box((b.left + head.x) / 2 + bw / 4, apex), offset: 0.62, easing: "cubic-bezier(0.4, 0, 0.9, 0.6)" },
          { transform: box(head.x, head.y) },
        ],
        { duration: 760, fill: "forwards" },
      );
      if (ep !== epoch.current) return;
      pets.current?.catchIt("closer");
      await wait(240);
      if (ep !== epoch.current) return;

      // The set: tipped off the Closer's head, along a short arc, into the slot.
      pets.current?.lean("closer", -1);
      await play(
        brick,
        [
          { transform: box(head.x, head.y), easing: "cubic-bezier(0.3, 0, 0.7, 0.4)" },
          { transform: box((head.x + slotR.left) / 2, Math.min(head.y, slotR.top) - 22), offset: 0.4, easing: tokens.motion.easeLay },
          { transform: box(slotR.left, slotR.top) },
        ],
        { duration: 420, fill: "forwards" },
      );
      if (ep !== epoch.current) return;
      pets.current?.stomp("closer");
      dust(slotR, w);
      // the band lowers its own unit under the brick; the brick covers it until it is in
      await wall.fill("report");
      if (ep !== epoch.current) return;
      flushSync(() => {
        setCarrying(false);
        setPhase("done");
      });
      release();
      stamp(false);
      await wait(160);
      if (ep !== epoch.current) return;
      pets.current?.celebrate(COPY.stage.sentIt);
    },
    [dust, play, release, stamp, wait, wall],
  );

  // ---- Send: the Chaser climbs on the Counter's back, unlaid parts lay, a pause, the joints close, four become one
  // light blue block that stays on the course; then the lay and the celebration. ----
  const send = useCallback(async () => {
    if (phase !== "idle" || reportStore.get().sent) return;
    const toLay = PART_ORDER.filter((p) => !laid[p]);
    const ep = ++epoch.current;
    reportStore.send();
    setDirty(new Set());
    setLive(COPY.stage.live);
    pets.current?.react("chaser", "perk");

    if (reducedMotion()) {
      flushSync(() => {
        setLaid(ALL_LAID);
        setSettled(ALL_LAID);
        setPhase("done");
      });
      crewBus.emit({ type: "sent" });
      await wall.fill("report");
      if (ep !== epoch.current) return;
      stamp(true);
      pets.current?.celebrate(COPY.stage.sentIt);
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
    // the pause, long enough for the Chaser to be off the moving units
    await wait(Math.max(240, 480 - toLay.length * 120));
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

    // The Chaser hops down onto the cleared band and the Closer to beside today's slot (the spot changes, 460 ms).
    await wait(560);
    if (ep !== epoch.current) return;
    await lay(ep);
  }, [laid, lay, lowerFace, phase, play, release, stamp, wait, wall]);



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
    pets.current?.react("chaser", "perk");
    flushSync(() => {
      setLaid(laidOf(START));
      setSettled(laidOf(START));
      setPhase("idle");
      setTab("delays");
      setDirty(new Set());
      setDrying(null);
      setPicked(Array(PHOTO_SLOTS).fill(true));
      setLive("");
      setStamped(false);
      setCarrying(false);
    });
    if (!reduced) play(courseRef.current, [{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: EASE_SET });
  }, [play, release, wall]);

  // After Send, focus moves to the phone's sent screen so a keyboard user lands on "Start again".
  useEffect(() => {
    if (report.sent) sentRef.current?.focus({ preventScroll: true });
  }, [report.sent]);

  // ---- The crew stand where the course puts them; when a spot changes, the member hops there (an arc on
  // `translate`, which composes with the engine's own `transform`). ----
  const spots = crewSpots(settled, phase, tab);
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
      const apex = Math.min(y0, y1) - h * 0.45;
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

  const y = (s: Spot) => (s.on === "band" ? "0px" : s.on === "unit" ? "var(--uh)" : "calc(var(--uh) + var(--stack-y))");
  const crewVars = Object.fromEntries(
    [...MEMBERS, "phone" as const].flatMap((k) => [
      [`--${k}-x`, `var(--cx-${spots[k].at})`],
      [`--${k}-y`, y(spots[k])],
    ]),
  ) as CSSProperties;

  const slotStyle = slotBox
    ? ({ left: slotBox.x, top: slotBox.y, width: slotBox.w, height: slotBox.h } as CSSProperties)
    : undefined;

  return (
    <div className={styles.wrap} ref={wrapRef} data-phase={phase}>
      <div
        ref={stageRef}
        className={styles.stage}
        data-phase={phase}
        data-sent={report.sent ? "" : undefined}
        onPointerDown={busy ? skip : undefined}
      >
        <p className={styles.instruction}>{COPY.instruction}</p>
        <p className={styles.caption}>{COPY.stage.caption}</p>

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
            onUnit={(p) => !report.sent && openTab(p)}
          />
        </div>

        <div className={styles.crew} ref={crewRef} style={crewVars} data-phone-member={phoneMember(tab, phase)}>
          <CrewStage
            id="report"
            members={[...MEMBERS]}
            phoneMembers={[...MEMBERS]}
            height={72}
            phoneHeight={44}
            band="report"
            anchor="left"
            lookAt={phoneRef}
          />
        </div>
      </div>
      <WallBand id="report" slot={slot} />
      <span className={styles.brick} ref={brickRef} data-on={carrying || undefined} aria-hidden="true" />
      {slotBox && (
        <span className={styles.todaySlot} style={slotStyle} data-stamped={stamped || undefined} ref={stampRef} aria-hidden="true">
          <i data-ring="" />
          <b>{report.sent ?? "17:42"}</b>
        </span>
      )}
      <p className={styles.live} aria-live="polite">
        {live}
      </p>
    </div>
  );
}
