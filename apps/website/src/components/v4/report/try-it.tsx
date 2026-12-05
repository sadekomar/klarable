"use client";

// Try it: the day's course (INTERACTIVE.md 4). The visitor fills in the sample report on the phone; each part they
// add is laid as a block in the course beside it, its owner hops on as it lands, and the day ruler above the course
// takes a tick at the part's time while the phone's clock moves through the day. Send squeezes the four into one
// light blue block while the crew jump off the course; the Closer lifts that block onto its head, jumps, drops it
// into today's slot in band 3 and lands on it with a stomp and a puff of mortar dust. One object travels the whole
// way: the course is clear afterwards and the day's report is the unit in the wall.
// Reads and writes the shared report store, so the stack in How it works shows what the visitor built.
//
// Motion is WAAPI on transform and opacity only, one beat at a time; a tap during a beat jumps it to its end.
// Reduced motion: every beat is its end state. Nothing plays without a tap, and nothing loops.
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { PART_ORDER, START, WallBand, reportStore, tokens, useReport, useWall, type PartKey, type PartValues } from "../foundation";
import { CrewStage, crewBus } from "../crew";
import { COPY } from "./copy";
import { CLOCK, MEMBERS, OWNER, courseView, crewSpots, laidOf, phoneMember, type Member, type Phase, type Spot } from "./course-view";
import { DayCourse } from "./day-course";
import { attachPets, type PetHandle } from "./pet";
import { PHOTOS_SHOWN, Phone } from "./phone";
import styles from "./try-it.module.css";

const EASE_LAY = tokens.motion.easeLay;
const EASE_SET = tokens.motion.easeSet;
const EASE_MOVE = tokens.motion.easeMove;
const EASE_LIFT = "cubic-bezier(0.4, 0, 1, 1)";
const PHOTO_SLOTS = 11;
const ALL_LAID: Record<PartKey, boolean> = { manpower: true, equipment: true, delays: true, photos: true };

/** Today's slot sits under the course's Photos place, where the Closer stands from the merge on: px from the
 *  viewport's centre line, as measured at the reference widths (1440 and 390); the island re-measures. */
const SLOT0 = { desktop: 448, phone: 126 };
const PET_NAME: Record<Member, string> = { closer: "the Closer", counter: "the Counter", chaser: "the Chaser", planner: "the Planner" };

type Box = { x: number; y: number; w: number; h: number };

/** Today's unit's face in band 3 (the drawn unit, without the joint after it), wherever the band shows it. */
function slotFace(): DOMRect | null {
  for (const g of document.querySelectorAll('[data-band="report"] [data-slot]')) {
    if (!g.getClientRects().length) continue;
    const face = g.querySelector("path");
    return (face ?? g).getBoundingClientRect();
  }
  return null;
}

/** A member's computed `translate` ("calc(-50% + 612.4px) -79.5px", the y left out when 0) as its px offsets. */
function parseSpot(t: string): [number, number] | null {
  const m = t.match(/calc\(-50% ([+-]) ([\d.]+)px\)(?:\s+(-?[\d.]+)px)?/);
  if (!m) return null;
  return [(m[1] === "-" ? -1 : 1) * parseFloat(m[2]!), m[3] ? parseFloat(m[3]) : 0];
}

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
  /** the light blue block has left the course (it is the unit on its way, then the unit in the wall) */
  const [carried, setCarried] = useState(false);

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
      avoid: () => phoneRef.current,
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
      const r = slotFace();
      if (!r || !laidCourse || !r.width) return setSlotBox(null);
      const w = wrap.getBoundingClientRect();
      const b = { x: Math.round(r.left - w.left), y: Math.round(r.top - w.top), w: Math.round(r.width), h: Math.round(r.height) };
      setSlotBox((o) => (o && o.x === b.x && o.y === b.y && o.w === b.w && o.h === b.h ? o : b));
    };
    const measure = () => {
      const r = el.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      // under the Photos place: the course's right-hand unit, centred, where the Closer stands from the merge on
      const uw = (r.width - 3 * (vw < 768 ? 4 : vw < 1024 ? 6 : 8)) / 4;
      const x = Math.round(r.left + uw * 3.5 + (r.width - 4 * uw) - vw / 2);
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
      // -1 is the "+6" tile: the six not drawn one by one go on or off together
      const restOn = picked.slice(PHOTOS_SHOWN).every(Boolean);
      const next = i < 0 ? picked.map((v, j) => (j < PHOTOS_SHOWN ? v : !restOn)) : picked.map((v, j) => (j === i ? !v : v));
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
        // everything is in: the Closer turns to the phone's Send, ready
        else later(reduced ? 0 : 700, () => ep === epoch.current && pets.current?.ready("closer"));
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

  /** The lay (CREW-LIFE.md 8.11), the hero beat, one object all the way: the light blue block itself lifts off the
   *  course on an arc onto the Closer's head (shrinking to a band unit as it goes); the Closer jumps, the unit drops
   *  past it (behind it) into today's slot, and the Closer lands on it: a stomp, a puff of mortar dust, the slot
   *  rings once and takes the time. Then the celebration, with the Closer standing on the day's unit. */
  const lay = useCallback(
    async (ep: number) => {
      const block = setRef.current;
      const brick = brickRef.current;
      const wrap = wrapRef.current;
      const closer = crewRef.current?.querySelector<HTMLElement>('[data-crew-stage] > [data-kind="closer"]');
      const slotR = slotFace();
      if (!block || !brick || !wrap || !closer || !slotR?.width || !closer.getClientRects().length) {
        flushSync(() => setCarried(true));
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
      const from = box(b.left, b.top, b.width / bw, b.height / bh);
      // on the Closer's head, centred: the Closer stands right over today's slot
      // the body's top is 0.8 of the member's box up from its foot
      const head = { x: c.left + c.width / 2 - bw / 2, y: c.bottom - c.height * 0.8 - bh + 1 };
      const apex = Math.min(b.top, head.y) - 48;
      brick.style.width = `${bw}px`;
      brick.style.height = `${bh}px`;
      flushSync(() => {
        setCarrying(true);
        setCarried(true);
      });
      await play(
        brick,
        [
          { transform: from, easing: "cubic-bezier(0.3, 0, 0.6, 1)" },
          { transform: box((b.left + head.x) / 2, apex, 1.15, 1.15), offset: 0.55, easing: "cubic-bezier(0.4, 0, 0.9, 0.6)" },
          { transform: box(head.x, head.y) },
        ],
        { duration: 640, fill: "forwards" },
      );
      if (ep !== epoch.current) return;
      pets.current?.catchIt("closer");
      await wait(260);
      if (ep !== epoch.current) return;

      // The jump: the Closer goes up, the unit drops behind it into the slot, the Closer lands on it.
      const JUMP = 640;
      pets.current?.jumpOn("closer", JUMP);
      await play(
        brick,
        [
          { transform: box(head.x, head.y), easing: "cubic-bezier(0.5, 0, 0.9, 0.5)" },
          { transform: box(slotR.left, slotR.top) },
        ],
        { duration: 260, delay: 110, fill: "forwards" },
      );
      if (ep !== epoch.current) return;
      // the Closer lands at 0.7 of its jump
      await wait(JUMP * 0.7 - 370);
      if (ep !== epoch.current) return;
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
      await wait(120);
      if (ep !== epoch.current) return;
      pets.current?.celebrate(COPY.stage.sentIt);
    },
    [dust, play, release, stamp, wait, wall],
  );

  // ---- Send: unlaid parts lay (their owners hop on), the crew jump off the course as the joints close and the four
  // squeeze into one light blue block; then the lay and the celebration. ----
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
        setCarried(true);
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
    toLay.forEach((p, k) => lowerFace(p, 160, k * 140));
    await wait(toLay.length ? toLay.length * 140 + 20 : 0);
    if (ep !== epoch.current) return;
    setSettled(ALL_LAID);
    // the owners who hopped on have landed, a beat to see the four laid
    await wait(toLay.length ? 520 : 280);
    if (ep !== epoch.current) return;

    // Everyone jumps off the course (one long, joyful jump that lands as the block sets) while the joints close
    // and the four squeeze into one at the course's left end.
    flushSync(() => setPhase("merging"));
    const els = PART_ORDER.map((p) => units.current.get(p)!);
    const rects = els.map((el) => el.getBoundingClientRect());
    const uw = rects[0]!.width;
    const j = rects[1]!.left - rects[0]!.right;
    const close = (i: number) => `translateX(${-i * j}px)`;
    await Promise.all(els.map((el, i) => play(el, [{ transform: "none" }, { transform: close(i) }], { duration: 300, easing: EASE_MOVE, fill: "forwards" })));
    if (ep !== epoch.current) return;
    els.forEach((el, i) =>
      play(el, [{ transform: close(i) }, { transform: `translateX(${-i * j - i * uw * 0.75}px) scaleX(0.25)` }], {
        duration: 400,
        easing: EASE_LAY,
        fill: "forwards",
      }),
    );
    els.forEach((el) => play(el.querySelector("[data-face]"), [{ opacity: 1 }, { opacity: 0 }], { duration: 160, delay: 240, fill: "forwards" }));
    play(setRef.current, [{ opacity: 0 }, { opacity: 1 }], { duration: 160, delay: 240, fill: "forwards" });
    await wait(400);
    if (ep !== epoch.current) return;
    flushSync(() => setPhase("set"));
    release();
    crewBus.emit({ type: "sent" });
    // the crew land (the jump is 760 ms from the merge's start)
    await wait(200);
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
      setCarried(false);
    });
    if (!reduced) play(courseRef.current, [{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: EASE_SET });
  }, [play, release, wall]);

  // After Send, focus moves to the phone's sent screen so a keyboard user lands on "Start again".
  useEffect(() => {
    if (report.sent) sentRef.current?.focus({ preventScroll: true });
  }, [report.sent]);

  // ---- The crew stand where the course puts them; when a spot changes, the member hops there (an arc on
  // `translate`, which composes with the engine's own `transform`). ----
  // `laid` moves at the press, so an owner hops on while its unit is lowered under it
  const spots = crewSpots(laid, phase, tab);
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
      // a member that was not shown (below 1024) fades in where it stands; it does not hop from somewhere unseen
      if (!el.getClientRects().length) {
        lastSpot.current.delete(k);
        continue;
      }
      lastSpot.current.set(k, now);
      if (!before || before === now || reduced) continue;
      const a = parseSpot(before);
      const b = parseSpot(now);
      if (!a || !b) continue;
      const [x0, y0] = a;
      const [x1, y1] = b;
      const h = el.getBoundingClientRect().height;
      // off the course at the merge: one long jump that lands as the four set into one
      const big = phase === "merging";
      // a long hop goes higher, so it clears whoever stands in between
      const apex = Math.min(y0, y1) - h * (big ? 0.9 : 0.45 + Math.min(1, Math.abs(x1 - x0) / 500));
      const t = (x: number, y: number) => `calc(-50% + ${x}px) ${y}px`;
      el.animate(
        [
          { translate: t(x0, y0), easing: "cubic-bezier(0.2, 0.6, 0.35, 1)" },
          { translate: t((x0 + x1) / 2, apex), offset: 0.45, easing: "cubic-bezier(0.55, 0, 0.8, 0.35)" },
          { translate: t(x1, y1) },
        ],
        { duration: big ? 760 : 460 },
      );
    }
  }, [spotKey, phase]);

  const view = courseView(report, laid, phase);
  const clockView = courseView(report, settled, phase);
  const canAdd = !report.parts[tab].added || dirty.has(tab);
  const busy = phase === "sending" || phase === "merging" || phase === "set";

  const y = (s: Spot) => (s.on === "band" ? "0px" : "var(--uh)");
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
    <div className={styles.wrap} ref={wrapRef} data-phase={phase} data-tab={tab}>
      <div className={styles.head}>
        <p className={styles.instruction}>{COPY.instruction}</p>
        <p className={styles.caption}>{COPY.stage.caption}</p>
      </div>
      {/* behind the stage, so today's unit drops behind the Closer as it jumps */}
      <span className={styles.brick} ref={brickRef} data-on={carrying || undefined} aria-hidden="true" />
      <div
        ref={stageRef}
        className={styles.stage}
        data-phase={phase}
        data-sent={report.sent ? "" : undefined}
        onPointerDown={busy ? skip : undefined}
      >
        <DayRuler laid={settled} clock={clockView.clock} sent={phase === "done" ? report.sent : null} />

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
            carried={carried}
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
          {/* The crew are drawn aria-hidden; these let a keyboard pet them. Each sits over its member, invisible
              until focused. */}
          {MEMBERS.map((k) => (
            <button
              key={k}
              type="button"
              className={styles.petKey}
              data-pet={k}
              aria-label={`Pet ${PET_NAME[k]}`}
              onClick={(e) => e.detail === 0 && pets.current?.pet(k)}
            />
          ))}
        </div>
      </div>
      <WallBand id="report" slot={slot} />
      {slotBox && (
        <span className={styles.todaySlot} style={slotStyle} data-stamped={stamped || undefined} ref={stampRef} aria-hidden="true">
          <i data-ring="" />
          <b>{report.sent ?? "17:42"}</b>
        </span>
      )}
      <p className={styles.live} aria-live="polite" role="status">
        {live}
      </p>
    </div>
  );
}

const RULER_FROM = 7 * 60;
const RULER_SPAN = 11 * 60;
const at = (m: number) => `${(((m - RULER_FROM) / RULER_SPAN) * 100).toFixed(2)}%`;
const toMin = (t: string) => {
  const [h = 0, m = 0] = t.split(":").map(Number);
  return h * 60 + m;
};
/** The times the parts were filled in, one tick per time (Manpower and Equipment share 10:20). */
const TICKS = [...new Set(PART_ORDER.map((p) => CLOCK[p]))].map((m) => ({ m, parts: PART_ORDER.filter((p) => CLOCK[p] === m) }));

/** The day ruler over the course (desktop): 07:00 to 18:00, a tick dropping at each part's time as it is laid, the
 *  phone's clock riding along it, and at the end the send time in light blue. Decoration; the phone says it all. */
function DayRuler({ laid, clock, sent }: { laid: Record<PartKey, boolean>; clock: string; sent: string | null }) {
  const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  return (
    <div className={styles.ruler} aria-hidden="true">
      <span className={styles.rulerEnd}>07:00</span>
      <div className={styles.rulerLine}>
        {TICKS.map((t, i) => (
          <span key={t.m} className={styles.tick} data-on={t.parts.every((p) => laid[p]) || undefined} data-low={i % 2 || undefined} style={{ left: at(t.m) }}>
            <b>{hhmm(t.m)}</b>
          </span>
        ))}
        <span className={`${styles.tick} ${styles.tickSent}`} data-on={sent ? "" : undefined} data-low="" style={{ left: at(toMin(sent ?? "17:42")) }}>
          <b>{sent ?? "17:42"}</b>
        </span>
        <span className={styles.now} style={{ "--at": at(toMin(clock)) } as CSSProperties}>
          <i />
        </span>
      </div>
      <span className={styles.rulerEnd}>18:00</span>
    </div>
  );
}
