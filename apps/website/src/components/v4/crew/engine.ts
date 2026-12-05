// The living crew engine (CREW-LIFE.md 5 to 11). Loaded on demand by <CrewStage> (stage.tsx): on the first pointer
// near a stage, the first touch on a body, a page event, or in idle time 1.5 s after load.
//
// One world for the page: one requestAnimationFrame for every stage, a fixed 1/120 s physics step, running only
// while something is unsettled; at rest there is no rAF. Each member is the server's own SVG (body.tsx) inside an
// HTML wrapper: the body's x, y, roll and sy are one CSS transform on the wrapper about the foot; inside the SVG only
// the face moves (pupils, eye scale, lids, cheeks), each by `transform`, written only when it changes.
//
// Springs are concrete, not jelly (damping 0.65 and up). The eyes lead the body by 60 ms. Every press is answered
// in the same frame. Autonomous motion stops 5 s after the last input; they doze at 12 s and sleep at 30 s.
import { bodySpring, TUNE } from "./params";
import { BED, EYES, HOLE, LID_SHUT, PUPIL_R, SLEEP_LID, STANCE, TEMPER, TOTAL_H, BODY_W, bodyTransform, eyeTransforms, faceOf, type Expression, type Face } from "./geometry";
import { memory } from "./memory";
import { bubble, burst, puff, sparkle } from "./marks";
import type { CrewEvent, CrewKind } from "./types";
import type { BandId, WallApi } from "../foundation";
import styles from "./crew.module.css";

const DT = 1 / 120;
/** Gravity on the way down, as a multiple of the way up. */
const FALL = 1.5;

// ---------------------------------------------------------------- springs

type Spring = { x: number; v: number; t: number };
const sp = (x: number): Spring => ({ x, v: 0, t: x });
function step(s: Spring, w: number, z: number) {
  s.v += (-2 * z * w * s.v - w * w * (s.x - s.t)) * DT;
  s.x += s.v * DT;
}
const settled = (s: Spring, eps = 0.001) => Math.abs(s.x - s.t) < eps && Math.abs(s.v) < eps * 4;
const snap = (s: Spring) => {
  s.x = s.t;
  s.v = 0;
};
/** A short vibration on phones that have one (Android); a no-op everywhere else. */
function buzz(ms: number) {
  try {
    if (typeof navigator.vibrate === "function") navigator.vibrate(ms);
  } catch {
    /* no vibration here */
  }
}
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

/** Blink: close 95, hold 33, open 132 (5). A slow blink stretches it to `len`. */
function blinkCurve(t: number, len = 260) {
  const k = len / 260;
  const c = 95 * k;
  const h = 128 * k;
  if (t < c) return smooth(t / c);
  if (t < h) return 1;
  if (t < len) return 1 - smooth((t - h) / (len - h));
  return 0;
}

// ---------------------------------------------------------------- types

type Mode = "awake" | "still" | "drowsy" | "asleep" | "waking";
type Gaze = { gx: number; gy: number };
type Look = Gaze & { until: number; el?: Element | null; m?: Member | null };
type HopOpts = { crouchMs?: number; crouchSy?: number; takeoff?: number; dx?: number; landSy?: number; landHold?: number; square?: boolean; spin?: number; over?: boolean; stomp?: boolean };

export type StageOptions = {
  id: string;
  band: BandId;
  wall: WallApi | null;
  lookAt: () => Element | null | undefined;
  start: "awake" | "asleep";
  /** absolute performance time until which only breathing and blinks run (the hero's 6 s) */
  quietUntil: number;
  events: ReadonlySet<CrewEvent["type"]>;
  play: "v1" | "full";
  /** the shared report: does the Delays field hold a delay? */
  hasDelay: () => boolean;
  /** px of free air above the stage: nothing a member does goes higher (never over text) */
  air: number;
};

export type Early = { kind: CrewKind; x: number; y: number; t: number; up: number; touch: boolean };

export type StageHandle = {
  event: (e: CrewEvent) => void;
  replay: (g: Early) => void;
  detach: () => void;
  /** re-read the layout (after the stage moved) */
  measure: () => void;
  /** for the playground and the tuning panel */
  debug: {
    poke: (k?: CrewKind) => void;
    pet: (k?: CrewKind, ms?: number) => void;
    tickle: (k?: CrewKind) => void;
    sleep: () => void;
    wake: () => void;
    startle: () => void;
    invite: () => void;
    reset: () => void;
    /** the member who would answer a button looks over at the work before you press it */
    notice: (k: CrewKind) => void;
    /** hold a face, for the playground and review sheets */
    face: (k: CrewKind, e: Expression, ms?: number) => void;
  };
};

// ---------------------------------------------------------------- the world (one per page)

const world = {
  stages: new Set<Stage>(),
  raf: 0,
  last: 0,
  acc: 0,
  frames: 0,
  pointer: { x: -1e4, y: -1e4, t: -1e9, fine: true, down: false },
  touch: { x: 0, y: 0, until: 0 },
  scroll: { y: 0, t: 0, v: 0, stop: 0, startled: false },
  listening: false,
  reduced: false,
};

function kick() {
  if (world.raf || document.hidden) return;
  world.last = performance.now();
  world.acc = 0;
  world.raf = requestAnimationFrame(frame);
}

function frame(now: number) {
  world.raf = 0;
  const dt = Math.min(100, now - world.last);
  world.last = now;
  world.acc += dt / 1000;
  let steps = Math.floor(world.acc / DT);
  world.acc -= steps * DT;
  steps = Math.min(steps, 14);
  world.frames++;
  let busy = false;
  for (const s of world.stages) if (s.visible) s.read(now);
  for (const s of world.stages) if (s.visible) busy = s.frame(now, steps) || busy;
  if (busy && !document.hidden) world.raf = requestAnimationFrame(frame);
}

/** Any input on the page (8.6): pointer, touch, scroll, keys. */
function onInput(kind: "pointer" | "touch" | "key" | "scroll" | "tab", x?: number, y?: number) {
  const now = performance.now();
  for (const s of world.stages) if (s.visible) s.input(now, kind, x, y);
}

const quiet = (e: Event) => !!(e.target as Element | null)?.closest?.("[data-crew-quiet]");

function listen() {
  if (world.listening) return;
  world.listening = true;
  // the playground's "Reduced motion" switch adds ?reduced, so the end states can be judged without devtools
  world.reduced = matchMedia("(prefers-reduced-motion: reduce)").matches || /[?&]reduced\b/.test(location.search);
  world.scroll.y = scrollY;
  world.scroll.t = performance.now();
  addEventListener(
    "pointermove",
    (e) => {
      // a control panel marked data-crew-quiet (the playground's buttons) is not the crew's business
      if (quiet(e)) return;
      const fine = e.pointerType === "mouse" || e.pointerType === "pen";
      if (fine) world.pointer = { x: e.clientX, y: e.clientY, t: performance.now(), fine, down: world.pointer.down };
      else world.touch = { x: e.clientX, y: e.clientY, until: performance.now() + 1200 };
      onInput(fine ? "pointer" : "touch", e.clientX, e.clientY);
      for (const s of world.stages) if (s.visible) s.pointerMoved(e);
    },
    { passive: true },
  );
  addEventListener(
    "pointerdown",
    (e) => {
      if (quiet(e)) return;
      const fine = e.pointerType === "mouse" || e.pointerType === "pen";
      if (!fine) world.touch = { x: e.clientX, y: e.clientY, until: performance.now() + 1200 };
      onInput(fine ? "pointer" : "touch", e.clientX, e.clientY);
    },
    { passive: true, capture: true },
  );
  addEventListener("keydown", () => onInput("key"), { passive: true });
  addEventListener(
    "scroll",
    () => {
      const now = performance.now();
      const sc = world.scroll;
      const dt = Math.max(8, now - sc.t);
      const v = (Math.abs(scrollY - sc.y) / dt) * 1000;
      sc.v = sc.v * 0.5 + v * 0.5;
      sc.y = scrollY;
      sc.t = now;
      for (const s of world.stages) s.dirty = true;
      onInput("scroll");
      if (sc.v > TUNE.wakeScroll) for (const s of world.stages) if (s.visible) s.wakeAll("scroll");
      if (sc.v > TUNE.flick && !world.reduced) {
        sc.startled = true;
        for (const s of world.stages) if (s.visible) s.startle(true);
      }
      clearTimeout(sc.stop);
      sc.stop = window.setTimeout(() => {
        sc.v = 0;
        if (sc.startled) {
          sc.startled = false;
          for (const s of world.stages) s.startle(false);
        }
      }, 150);
      kick();
    },
    { passive: true },
  );
  addEventListener("resize", () => {
    for (const s of world.stages) s.measure();
    kick();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    for (const s of world.stages) if (s.visible) s.wakeAll("tab");
    onInput("tab");
    kick();
  });
}

/** The `look` event: the nearest member on the page in view turns its eyes to it for 1.2 s, with a blink first. */
function lookAtElement(el: Element) {
  const r = el.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  let best: Member | null = null;
  let bd = Infinity;
  for (const s of world.stages) {
    if (!s.visible) continue;
    for (const m of s.members) {
      if (m.hidden || m.mode === "asleep") continue;
      const p = m.centre();
      const d = Math.hypot(p.x - cx, p.y - cy);
      if (d < bd) {
        bd = d;
        best = m;
      }
    }
  }
  if (best) {
    best.blinkNow();
    best.look = { ...best.gazeTo(cx, cy), until: performance.now() + 1200, el };
    kick();
  }
}

// ---------------------------------------------------------------- one member

class Member {
  readonly kind: CrewKind;
  readonly stage: Stage;
  readonly el: HTMLElement;
  readonly svg: SVGSVGElement | null;
  readonly eyes: { p: Element | null; h: Element | null; l: Element | null; c: Element | null; a: Element | null; k: Element | null }[];
  /** the mortar bed in the SVG; hidden while the block is in the air, when the footprint stays on the wall */
  readonly bed: Element | null;
  /** the empty footprint left on the wall and a flat contact shadow under the airborne block (in the marks layer) */
  readonly foot: HTMLElement;
  readonly shadow: HTMLElement;
  airShown = false;
  footX = 0;
  readonly st = { sy: 1, roll: 0, px: 0, py: 0, lid: 0 };
  get tz(): [number, number] {
    return bodySpring(this.kind);
  }
  readonly pz: [number, number];

  // layout (px), measured
  homeX = 0;
  footY = 0;
  H = 50;
  hidden = false;

  // body: bx is where it stands (H, from home); x a small spring offset on top; y height above the floor (H, up)
  bx = 0;
  x = sp(0);
  roll: Spring;
  sy: Spring;
  y = 0;
  vy = 0;
  vx = 0;
  fallK = FALL;
  dropTouch = false;
  air = false;
  hold = 0;
  crouchEnd = 0;
  pending: { v: number; dx: number; takeoff: number; landSy?: number; landHold?: number; square?: boolean; spin?: number; over?: boolean; stomp?: boolean } | null = null;
  landing: { sy?: number; hold?: number; square?: boolean; stomp?: boolean } = {};
  queued: { h: number; o: HopOpts } | null = null;
  onLand: (() => void)[] = [];

  // face
  lidL: Spring;
  lidR: Spring;
  tilt = sp(0);
  arch = sp(0);
  cheek = sp(0);
  scale = sp(1);
  pk = sp(1);
  px: Spring;
  py: Spring;
  expr: Expression = "neutral";
  over: { e: Expression; until: number } | null = null;
  faceSlowUntil = 0;
  blinkStart = -1;
  blinkLen = 260;
  blinkAt = 0;
  blinkTwice = false;
  lastBlink = -1e9;
  lastGx = 0;

  // gaze
  look: Look | null = null;
  glance: Look = { gx: 0, gy: 0, until: 0 };
  hist = new Float32Array(8);
  hi = 0;
  rmGaze = { gx: 0, t: 0 };

  // life
  mode: Mode = "awake";
  wakeT0 = 0;
  wakeSide = 1;
  nextBeat = 0;
  beat: { t0: number } | null = null;
  nextFace = 0;
  pressed = false;
  pet: { t0: number; side: number; until: number; press: boolean; lastSpark: number; touch: boolean; x: number; y: number; melted?: boolean } | null = null;
  lastSpark = -1e9;
  tickle: { t0: number; until: number; nextGiggle: number } | null = null;
  held: { ox: number; oy: number; samples: { x: number; y: number; t: number }[] } | null = null;
  pokes = 0;
  lastPoke = -1e9;
  touches: number[] = [];
  lastSympathy = -1e9;
  huffUntil = 0;
  huffDir = 1;
  lean: { roll: number; w: number; z: number; until: number } | null = null;
  shuffle: { t0: number; amp: number; dur: number } | null = null;
  purrIn = 0;
  pressT0 = 0;
  pressTouch = false;
  purrBuzz = 0;
  jealous: Member | null = null;
  scriptUntil = 0;
  homeAt = 0;
  walk: { to: number; done: () => void } | null = null;
  dizzyUntil = 0;
  startled = false;
  sigh = 0;
  /** a whole turn in the air (the Counter's peak at the third poke) */
  spin: { dir: number; t0: number; dur: number } | null = null;
  /** clearing a neighbour on the way home: it does not land on what it hops over */
  overHop = false;
  /** the close: one eye opens, sees you, and shuts again unless you stay */
  peek: { t0: number; side: number; glad?: boolean } | null = null;
  /** carrying today's unit on its head (Send): it sinks a little under the weight and stops breathing */
  load = false;
  /** a 2 px shiver (the moment a long pet melts it, on a phone) */
  shiverAt = -1e9;
  lastPeek = -1e9;
  /** each member's signature plays once, staggered, when the stage first comes alive (after the hero's quiet 6 s) */
  firstBeat = true;
  /** fell asleep this visit: breathes slow and deep for its first 30 s of sleep */
  sleepBreathUntil = 0;
  sleptAt = 0;
  writes = { mode: "", n: new Float64Array(19).fill(NaN) };

  constructor(stage: Stage, el: HTMLElement, kind: CrewKind) {
    this.stage = stage;
    this.el = el;
    this.kind = kind;
    this.svg = el.querySelector("svg");
    if (this.svg) this.svg.style.transform = "none";
    this.bed = this.svg?.querySelector("[data-b]") ?? null;
    this.foot = document.createElement("span");
    this.foot.className = styles.foot ?? "";
    this.shadow = document.createElement("span");
    this.shadow.className = styles.shadow ?? "";
    stage.marks.append(this.foot, this.shadow);
    const all = (sel: string) => Array.from(this.svg?.querySelectorAll(sel) ?? []);
    const [P, Hh, L, C, A, K] = ["[data-p]", "[data-h]", "[data-l]", "[data-c]", "[data-a]", "[data-k]"].map(all);
    this.eyes = [0, 1].map((i) => ({ p: P![i] ?? null, h: Hh![i] ?? null, l: L![i] ?? null, c: C![i] ?? null, a: A![i] ?? null, k: K![i] ?? null }));
    Object.assign(this.st, STANCE[kind]);
    this.pz = TEMPER[kind].pupil;
    this.roll = sp(this.st.roll);
    this.sy = sp(this.st.sy);
    this.lidL = sp(this.st.lid);
    this.lidR = sp(this.st.lid);
    this.px = sp(this.st.px);
    this.py = sp(this.st.py);
    const now = performance.now();
    this.blinkAt = now + rnd(1200, 4000);
    const order: Record<CrewKind, number> = { counter: 0, chaser: 1, closer: 2, planner: 3 };
    this.nextBeat = Math.max(now, stage.opts.quietUntil) + 700 + order[kind] * 650;
    this.nextFace = now + rnd(5000, 9000);
    if (stage.opts.start === "asleep") {
      this.firstBeat = false;
      this.fallAsleep(now, true);
    }
  }

  get i() {
    return this.stage.members.indexOf(this);
  }

  measure() {
    const el = this.el;
    this.hidden = el.offsetParent === null && getComputedStyle(el).display === "none";
    this.homeX = el.offsetLeft + el.offsetWidth / 2;
    this.footY = el.offsetTop + el.offsetHeight;
    this.H = Math.max(10, el.offsetHeight / TOTAL_H);
  }

  /** Centre of the block in viewport px (cached stage rect, no layout read). */
  centre() {
    const r = this.stage.rect;
    return { x: r.left + this.homeX + (this.bx + this.x.x) * this.H, y: r.top + this.footY - (this.y + 0.6) * this.H };
  }

  gazeTo(x: number, y: number): Gaze {
    const c = this.centre();
    const dx = x - c.x;
    const dy = y - (c.y - 0.05 * this.H);
    return { gx: dx / (Math.abs(dx) + 0.18 * innerWidth), gy: dy / (Math.abs(dy) + 0.22 * innerHeight) };
  }

  setFace(e: Expression, ms: number) {
    this.over = { e, until: performance.now() + ms };
    this.blinkStart = -1;
    this.stage.wakeAt(performance.now() + ms + 20);
  }

  blinkNow(len = 260) {
    // a glad face never blinks: lid and cheek would meet and the face would go blank. Never twice inside 600 ms either
    // (a watcher blinking at every poke reads as nervous), unless it is the second of a double blink.
    if (this.blinkStart >= 0 || this.cheek.x > 0.1 || this.cheek.t > 0.1) return;
    if (performance.now() - this.lastBlink < 600 && len === 260 && !this.blinkTwice) return;
    this.blinkStart = performance.now();
    this.blinkLen = len;
  }

  busy(now: number) {
    return now < this.scriptUntil;
  }

  // -------------------------------------------------------------- hops

  hop(h: number, o: HopOpts = {}) {
    // a huff stands its ground: no hop (queued or new) until it has passed
    if (world.reduced || this.held || performance.now() < this.huffUntil) return;
    if (this.air || this.crouchEnd) {
      // asked mid-air: queued for the landing; the bigger ask wins
      if (!this.queued || h >= this.queued.h) this.queued = { h, o };
      return;
    }
    const now = performance.now();
    const v = Math.sqrt(2 * TUNE.gravity * h * TUNE.hopScale);
    this.crouchEnd = now + (o.crouchMs ?? 120);
    this.sy.t = this.st.sy * (o.crouchSy ?? 0.94);
    this.pending = { v, dx: o.dx ?? 0, takeoff: o.takeoff ?? 1.06, landSy: o.landSy, landHold: o.landHold, square: o.square, spin: o.spin, over: o.over, stomp: o.stomp };
    this.stage.dirtyMotion = true;
    kick();
  }

  /** One step of a walk: a quick trot (2.2 H a hop, so about 2 s across a stage, with a bob on every landing). A
   *  neighbour in the way is cleared with one big hop over it, and the two glance at each other. */
  trot(d: number) {
    const dir = Math.sign(d);
    const step = clamp(d, -2.2, 2.2);
    const T = this.bx + d;
    let block: Member | null = null;
    let bd = Infinity;
    for (const o of this.stage.members) {
      if (o === this || o.hidden || o.air || o.held || o.y > 0.05) continue;
      const ox = (o.homeX + o.bx * o.H - this.homeX) / this.H;
      const reach = BODY_W * (0.5 + (0.5 * o.H) / this.H);
      const rel = (ox - this.bx) * dir;
      if (rel <= -reach * 0.5 || rel - reach > Math.abs(step)) continue;
      if ((T - this.bx) * dir <= rel - reach) continue; // home comes before it
      if (rel < bd) {
        bd = rel;
        block = o;
      }
    }
    if (!block) {
      this.hop(0.16, { crouchMs: 40, crouchSy: 0.95, takeoff: 1.04, dx: step });
      return;
    }
    const ox = (block.homeX + block.bx * block.H - this.homeX) / this.H;
    const reach = BODY_W * (0.5 + (0.5 * block.H) / this.H) * 1.06;
    const clear = ox + dir * reach;
    let land = (T - clear) * dir > 0 ? clear : Math.abs(T - ox) < reach ? T : clear;
    // never land in the gap between two members (it would sit inside the next one): clear the whole run of them
    for (let pass = 0; pass < 4 && land !== T; pass++) {
      let moved = false;
      for (const o of this.stage.members) {
        if (o === this || o === block || o.hidden || o.air || o.held || o.y > 0.05) continue;
        const px = (o.homeX + o.bx * o.H - this.homeX) / this.H;
        const pr = BODY_W * (0.5 + (0.5 * o.H) / this.H) * 1.06;
        if (Math.abs(land - px) < pr) {
          land = (T - px) * dir > 0 && Math.abs(T - px) >= pr ? px + dir * pr : Math.abs(T - px) < pr ? T : px + dir * pr;
          moved = true;
        }
      }
      if (!moved) break;
    }
    const now = performance.now();
    this.look = { gx: 0, gy: 0, until: now + 700, m: block };
    block.look = { gx: 0, gy: 0, until: now + 1100, m: this };
    block.setFace("surprised", 420);
    window.setTimeout(() => {
      // it ducks as the other sails over
      block.sy.x = Math.min(block.sy.x, block.st.sy * 0.9);
      kick();
    }, 160);
    // landing on it (it was asked to stop right there): a climb, not a clearing hop
    const onto = this.stage.opts.play === "full" && Math.abs(land - ox) < reach * 0.5;
    this.hop(TOTAL_H * (block.H / this.H) + 0.4, { crouchMs: 110, crouchSy: 0.86, takeoff: 1.12, dx: land - this.bx, over: !onto });
  }

  /** Hop by hop to bx = to (H from home). Resolves on arrival. */
  walkTo(to: number) {
    return new Promise<void>((done) => {
      if (world.reduced) {
        done();
        return;
      }
      this.walk = { to, done };
      kick();
    });
  }

  // -------------------------------------------------------------- one frame

  update(now: number, steps: number): boolean {
    if (this.hidden) return false;
    const R = world.reduced;
    const stage = this.stage;
    const st = this.st;
    const quiet = now < stage.opts.quietUntil;
    const awake = this.mode === "awake";
    const idlePointer = now - world.pointer.t > 2600 && now > world.touch.until;
    let busy = false;

    if (this.over && now >= this.over.until) {
      this.over = null;
      // a face just ended: no blink queued behind it fires at once
      if (this.blinkAt < now + 500) this.blinkAt = now + rnd(700, 1800);
    }
    if (this.look && now >= this.look.until) this.look = null;
    if (this.pet && !this.pet.press && now > this.pet.until) this.petEnd(now);
    if (this.tickle && now > this.tickle.until) this.tickleEnd(now);
    if (this.lean && now > this.lean.until) this.lean = null;

    // ---- the face it wants
    let e: Expression = this.over ? this.over.e : this.expr;
    if (this.mode === "asleep") e = "asleep";
    else if (this.mode === "drowsy") e = "drowsy";
    if (this.tickle) e = "tickled";
    else if (this.pet && now - this.pet.t0 > 0) e = now - this.pet.t0 > 2000 ? "melted" : "petted";
    else if (this.held) e = "held";
    else if (this.startled) e = "startled";
    else if (now < this.huffUntil) e = "determined";
    else if (now < this.dizzyUntil && !this.over) e = "landed";
    const f: Face = faceOf(this.kind, e);
    // the one you are playing with gets a bigger face, so it reads at 52 px (the close-up trick)
    if (this.pressed || this.pet || this.tickle || this.held) f.scale = Math.max(f.scale, 1.08);
    if (this.peek) f.pk = 1;
    // watching a neighbour being petted, carried or tickled: eyes open and on it, never a bored half-lid
    if (this.look?.m && (this.mode === "awake" || this.mode === "still") && !this.over) {
      f.lidL = Math.min(f.lidL, 0.04);
      f.lidR = Math.min(f.lidR, 0.04);
      f.pk = Math.max(f.pk, 1);
      f.scale = Math.max(f.scale, 1.04);
    }

    // ---- where the eyes go
    const g = this.gaze(now, quiet, idlePointer);
    const dizzy = now < this.dizzyUntil;
    let pxT = f.px + clamp(g.gx, -1, 1) * 0.075;
    let pyT = f.py + clamp(g.gy, -1, 1) * 0.09;
    if (now < this.huffUntil) {
      pxT = 0.07 * this.huffDir;
      pyT = 0.02;
    }
    if (dizzy) {
      const a = (now - (this.dizzyUntil - 1400)) / 1000;
      pxT = 0.05 * Math.cos(a * 2 * Math.PI * 1.6);
      pyT = 0.04 * Math.sin(a * 2 * Math.PI * 1.6);
    }
    if (R) {
      // pupils jump to left, centre or right, at most four changes a second (10.3)
      const q = g.gx > 0.25 ? 1 : g.gx < -0.25 ? -1 : 0;
      if (q !== this.rmGaze.gx && now - this.rmGaze.t > 250) this.rmGaze = { gx: q, t: now };
      pxT = f.px + this.rmGaze.gx * 0.06;
      pyT = f.py;
    }
    this.px.t = pxT;
    this.py.t = pyT;

    // the eyes lead the body by 60 ms: an 8-entry ring at 120 Hz
    for (let k = 0; k < Math.max(1, steps); k++) {
      this.hi = (this.hi + 1) % 8;
      this.hist[this.hi] = g.gx;
    }
    const gLate = this.hist[(this.hi + 1) % 8] ?? 0;

    // (a blink before any glance that moves the gaze more than 0.6 is fired where the glance is chosen, in gaze(): the
    // visitor's own pointer or finger never makes the others blink, so only the touched member seems to react)
    this.lastGx = g.gx;

    // ---- face springs
    let lidL = f.lidL;
    let lidR = f.lidR;
    if (this.mode === "waking") {
      const t = Math.max(0, now - this.wakeT0);
      const near = (k: number) => (t < 180 ? SLEEP_LID - ((SLEEP_LID - 0.2) * t) / 180 : t < 600 ? 0.2 : 0) * k;
      const far = t < 220 ? SLEEP_LID : t < 400 ? SLEEP_LID - ((SLEEP_LID - 0.2) * (t - 220)) / 180 : t < 600 ? 0.2 : 0;
      const a = near(1);
      lidL = this.wakeSide < 0 ? a : far;
      lidR = this.wakeSide < 0 ? far : a;
      if (t > 600 && t < 620) this.blinkNow();
      if (t >= 700) {
        this.mode = "awake";
        this.blinkTwice = true;
        // the Planner wakes slowest: a beat late, then "huh?"
        if (this.kind === "planner") this.setFace("huh", 420);
      }
      busy = true;
    }
    if (this.peek) {
      // the close: the eye nearer you opens to a slit-and-a-half, looks, then shuts again
      const t = now - this.peek.t0;
      const open = t < 160 ? t / 160 : t < 900 ? 1 : Math.max(0, 1 - (t - 900) / 300);
      const a = SLEEP_LID - 0.3 * open;
      if (this.peek.glad && t > 180 && t < 1000) {
        // the one you petted most earlier: both eyes open glad for a beat, then back to sleep
        lidL = lidR = 0.14;
        this.arch.x = this.arch.t = 1;
        this.cheek.x = this.cheek.t = 0.6;
      } else if (this.peek.side < 0) lidL = a;
      else lidR = a;
      if (t > 1200) {
        this.peek = null;
        // still there when the eye shuts: it wakes properly
        const p = world.pointer;
        const c = this.centre();
        if (p.fine && now - p.t < 6000 && Math.hypot(p.x - c.x, p.y - c.y) < TUNE.wakeNear + (BODY_W / 2) * this.H) this.wake(now, "near", p.x);
      }
      busy = true;
    }
    // the crouch before a hop: eyes squeeze
    if (this.crouchEnd && this.pending && this.pending.v > 1.6) {
      lidL = Math.max(lidL, 0.42);
      lidR = Math.max(lidR, 0.42);
    }
    // the pupils never sit above the lid's edge: looking up lifts the lids (a lid on a raised pupil reads as a glare)
    if (f.arch < 0.5 && !this.peek && this.mode !== "waking") {
      const room = (y: number) => (y - 0.35 * PUPIL_R + HOLE.h / 2) / HOLE.h;
      const lmax = Math.max(0, room(this.py.t));
      if (lidL < 0.55) lidL = Math.min(lidL, lmax);
      if (lidR < 0.55) lidR = Math.min(lidR, lmax);
    }
    this.lidL.t = lidL;
    this.lidR.t = lidR;
    this.tilt.t = f.tilt;
    if (!this.peek?.glad) {
      // open and glad are two faces, never a blend: the swap happens in one frame (a blend leaves slivers and notches)
      if (f.arch > 0.5 !== this.arch.x > 0.5) {
        this.arch.x = this.arch.t = f.arch;
        this.arch.v = 0;
        this.cheek.x = this.cheek.t = f.cheek;
        this.cheek.v = 0;
        this.tilt.x = this.tilt.t;
      }
      this.arch.t = f.arch;
      this.cheek.t = f.cheek;
    }
    this.scale.t = f.scale;
    this.pk.t = f.pk;

    // ---- the body it wants
    const attentive = this.attentive(now);
    let rollT = st.roll;
    let xT = 0;
    let syT = st.sy;
    let rw = this.tz[0];
    let rz = this.tz[1];
    if (attentive && !quiet) rollT += 3 * clamp(gLate * 2.4, -1, 1);
    if (this.mode === "asleep") {
      rollT = this.sleepRoll();
      syT = 0.97;
    } else if (this.mode === "drowsy" && !R) {
      // drowsy: slow breaths and a nod every few seconds (a dip that catches itself)
      const t = (now - this.wakeT0) / 1000;
      const nod = Math.pow(Math.max(0, Math.sin((2 * Math.PI * t) / 3.4 + this.i)), 10);
      syT = st.sy * (0.975 - 0.035 * nod + 0.012 * Math.sin((2 * Math.PI * t) / 4.5));
      busy = true;
    } else if (this.mode === "drowsy") syT = st.sy * 0.975;
    if (this.lean) {
      rollT = st.roll + this.lean.roll;
      rw = this.lean.w;
      rz = this.lean.z;
      busy = true;
    }
    if (now < this.huffUntil) {
      // the huff: upright, puffed out (wider than tall), shuffled 6 px away and turned a little away, eyes aside
      xT += (6 / this.H) * this.huffDir;
      rollT = st.roll + 4 * this.huffDir;
      rw = 14;
      rz = 0.9;
      syT = st.sy * 0.9;
    }
    // breathing (5): about the foot, awake only
    if (this.load) syT = st.sy * 0.93;
    else if (awake && !this.held) syT *= 1 + 0.014 * Math.sin((2 * Math.PI * now) / (3200 + 450 * this.i));
    else if (this.mode === "asleep" && now < this.sleepBreathUntil && !R) {
      // the first 30 s of sleep: slow, deep breaths (4 s), fading out; then nothing moves
      const fade = clamp((this.sleepBreathUntil - now) / 6000, 0, 1);
      syT *= 1 + 0.016 * (1 - Math.cos((2 * Math.PI * (now - this.sleptAt)) / 4000)) * fade;
      busy = true;
    }
    // the idle beat
    if (this.beat) {
      const t = (now - this.beat.t0) / 1000;
      if (t > 1.6 || (this.mode !== "awake" && this.mode !== "still")) this.beat = null;
      else if (this.kind === "closer") rollT += 2 * Math.sin((t * Math.PI) / 1.6);
      busy = true;
    }
    if (this.shuffle) {
      const t = (now - this.shuffle.t0) / 1000;
      if (t > this.shuffle.dur) this.shuffle = null;
      else xT += this.shuffle.amp * Math.sin(t * Math.PI * 2.5) * (1 - t / this.shuffle.dur);
      busy = true;
    }
    if (this.pet) {
      const t = now - this.pet.t0;
      if (t > 120) {
        // leans into the hand; under a finger it leans out from under it instead, so its face shows
        rollT = st.roll + 3 * this.pet.side * (this.pet.touch ? -1.4 : 1);
        rw = 6;
        rz = 0.9;
      }
      // leans into the hand; from 2 s it melts into it: sinks to sy 0.82 (x 1.12) over 600 ms, slow in, and sways
      const k = clamp((t - 2000) / 600, 0, 1);
      const melt = k * k * k * (k * (6 * k - 15) + 10) * 0.6 + k * k * 0.4;
      syT = st.sy * (0.985 - 0.165 * melt);
      // the melt is all in the height: it sinks, it never rolls into the wall
      if (t > 120) rollT -= melt * (rollT - st.roll) * 0.6;
      if (k >= 1 && !this.pet.melted) {
        this.pet.melted = true;
        if (this.pet.touch) {
          // a phone feels the moment it melts: a tiny buzz and a 2 px shiver
          this.shiverAt = now;
          buzz(10);
        }
      }
      if (this.pet.touch && t > 500 && now - this.purrBuzz > 500) {
        // a phone purrs too: a soft pulse every half second
        this.purrBuzz = now;
        buzz(12);
      }
      if (t > 300) {
        // the purr: a small bob that grows the longer you pet
        const fade = clamp((t - 300) / 400, 0, 1) * (1 + 1.6 * clamp((t - 700) / 2300, 0, 1));
        syT += TUNE.purrSy * Math.sin(2 * Math.PI * 11 * (t / 1000)) * fade;
        xT += TUNE.purrX * Math.sin(2 * Math.PI * 7 * (t / 1000)) * fade;
      }
      busy = true;
    }
    if (this.tickle) {
      const t = (now - this.tickle.t0) / 1000;
      rollT = st.roll + 4 * Math.sin(2 * Math.PI * 9 * t);
      syT = 1.03 + 0.012 * Math.sin(2 * Math.PI * 13 * t);
      if (now > this.tickle.nextGiggle && !this.air) {
        this.tickle.nextGiggle = now + 340;
        this.hop(0.05, { crouchMs: 50, crouchSy: 0.97, takeoff: 1.03 });
      }
      busy = true;
    }
    if (now - this.shiverAt < 60) xT += (2 / this.H) * Math.sin(((now - this.shiverAt) / 60) * Math.PI * 4);
    if (this.startled) syT = 0.9;
    if (this.pressed && this.pressTouch && !this.pet && !this.held && !R) {
      // a finger held on it: it settles under it over the hold (sy to 0.94), lids drifting down, eyes up at the finger,
      // so the hold is felt before the pet arms
      const k = smooth(clamp((now - this.pressT0) / TUNE.holdMs, 0, 1));
      syT *= 1 - 0.06 * k;
      this.lidL.t = Math.max(this.lidL.t, 0.22 * k);
      this.lidR.t = Math.max(this.lidR.t, 0.22 * k);
      busy = true;
    } else if (this.pressed) syT *= 0.98;
    if (this.held) {
      const s = this.held.samples;
      const a = s[s.length - 1];
      const b = s[0];
      const vx = a && b && a.t > b.t ? ((a.x - b.x) / (a.t - b.t)) * 1000 : 0;
      rollT = clamp(-vx * 0.025, -24, 24) + 6 * Math.sin(now / 260);
      syT = 1.06;
      rw = 10;
      rz = 0.45;
      busy = true;
    }
    this.x.t = xT;
    this.roll.t = rollT;
    if (!this.air && !this.crouchEnd && this.hold <= 0) this.sy.t = syT;

    // take-off
    if (this.crouchEnd && now >= this.crouchEnd && this.pending) {
      const p = this.pending;
      this.vy = p.v;
      this.fallK = FALL;
      const flight = (p.v / TUNE.gravity) * (1 + 1 / Math.sqrt(FALL));
      this.vx = p.dx / Math.max(0.1, flight);
      this.air = true;
      this.sy.t = this.st.sy * p.takeoff;
      if (p.takeoff >= 1.1) {
        // the stretch reads only if it is there at once and stays a beat
        this.sy.x = this.st.sy * p.takeoff;
        this.sy.v = 0;
        this.hold = 0.05;
      }
      this.landing = { sy: p.landSy, hold: p.landHold, square: p.square, stomp: p.stomp };
      if (p.spin) this.spin = { dir: p.spin, t0: now, dur: flight * 1000 * 0.9 };
      if (p.over) this.overHop = true;
      this.crouchEnd = 0;
      this.pending = null;
      this.el.style.willChange = "transform";
    }
    if (this.crouchEnd) busy = true;

    // walking and homing, hop by hop
    if (!this.air && !this.crouchEnd && !this.held && !this.pet && !this.tickle) {
      if (this.walk) {
        const d = this.walk.to - this.bx;
        if (Math.abs(d) < 0.04) {
          const w = this.walk;
          this.walk = null;
          w.done();
        } else this.trot(d);
        busy = true;
      } else if (this.homeAt && now >= this.homeAt && !this.busy(now)) {
        this.homeAt = 0;
        void this.walkTo(0);
        busy = true;
      }
    }
    if (this.homeAt) busy = true;

    // ---- integrate
    const floor = this.floor();
    if (!this.air && !this.held && this.y < floor) this.y = floor;
    if (!this.air && !this.held && this.y > floor + 0.01) {
      // what it stood on moved away: it falls
      this.air = true;
      this.vy = 0;
      this.vx = 0;
      this.landing = {};
    }
    const [bw, bz] = [this.tz[0], this.tz[1]];
    const fw = this.peek ? 16 : now < this.faceSlowUntil || this.mode === "drowsy" || this.mode === "asleep" ? 7 : 18;
    for (let k = 0; k < steps; k++) {
      step(this.x, bw, bz);
      step(this.roll, rw, rz);
      if (this.hold > 0) this.hold -= DT;
      else if (this.crouchEnd) step(this.sy, 62, 0.8);
      else step(this.sy, 26, 0.7);
      step(this.px, this.pz[0], this.pz[1]);
      step(this.py, this.pz[0], this.pz[1]);
      step(this.lidL, fw, 0.55);
      step(this.lidR, fw, 0.55);
      step(this.tilt, fw, 0.6);
      step(this.arch, fw, 0.8);
      step(this.cheek, fw, 0.55);
      step(this.scale, 18, 0.55);
      step(this.pk, 24, 0.8);
      if (this.held) {
        const p = this.held.samples[this.held.samples.length - 1] ?? world.pointer;
        const r = stage.rect;
        const tx = (p.x - this.held.ox - r.left - this.homeX) / this.H;
        const ty = (r.top + this.footY - (p.y - this.held.oy)) / this.H;
        const k2 = 1 - Math.exp(-DT * 28);
        const [lo, hi] = stage.bounds(this);
        this.bx += (clamp(tx, lo, hi) - this.bx) * k2;
        this.y += (clamp(ty, floor, stage.ceiling(this)) - this.y) * k2;
      } else if (this.air) {
        // it falls faster than it rises: a hang at the top, then weight
        this.vy -= TUNE.gravity * (this.vy < 0 ? this.fallK : 1) * DT;
        this.y += this.vy * DT;
        this.bx += this.vx * DT;
        // the stage's air ends where the copy above it starts: a block bumps its head and falls
        const top = stage.ceiling(this);
        if (this.y > top) {
          this.y = top;
          if (this.vy > 0) this.vy = -this.vy * 0.25;
        }
        // the stage's sides bounce it back in: a throw always lands where you can see it
        const [lo, hi] = stage.bounds(this);
        if (this.bx < lo || this.bx > hi) {
          this.bx = clamp(this.bx, lo, hi);
          this.vx = -this.vx * 0.45;
        }
        const fl = this.floor();
        if (this.y <= fl && this.vy <= 0) this.land(now, fl);
      }
    }
    if (this.air || this.held) busy = true;
    if (this.air && this.vy < 0) this.sy.t = this.st.sy * (1 + Math.min(0.06, 0.012 * -this.vy));
    else if (this.air && this.vy < 1.2 && this.pending === null) this.sy.t = this.st.sy;
    if (this.spin) {
      // one whole turn over the flight, about the block's centre (render() keeps the centre on the arc)
      const k = clamp((now - this.spin.t0) / this.spin.dur, 0, 1);
      this.roll.x = this.roll.t = st.roll + 360 * this.spin.dir * smooth(k);
      this.roll.v = 0;
      busy = true;
    }

    // reduced motion: faces change, nothing travels (10.3)
    if (R) {
      this.x.t = 0;
      this.roll.t = this.mode === "asleep" ? this.sleepRoll() : st.roll;
      this.sy.t = this.mode === "asleep" ? 0.97 : st.sy;
      for (const s of [this.x, this.roll, this.sy, this.px, this.py, this.lidL, this.lidR, this.tilt, this.arch, this.cheek, this.scale, this.pk]) snap(s);
      this.y = 0;
      this.air = false;
      this.bx = 0;
    }

    // ---- blinks: own clock, never during a hop or a happy face; about one in three a double
    if (
      !R &&
      now > this.blinkAt &&
      this.blinkStart < 0 &&
      !this.air &&
      !this.crouchEnd &&
      f.cheek < 0.1 &&
      f.lidL < 0.5 &&
      f.scale < 1.05 &&
      this.mode !== "asleep" &&
      !this.over
    )
      this.blinkNow();
    // surprise widens the eyes: never a blink inside it, and never one mid-hop
    if (this.blinkStart >= 0 && (f.scale >= 1.1 || this.air) && now - this.blinkStart < 60) this.blinkStart = -1;
    let b = 0;
    if (this.blinkStart >= 0) {
      const t = now - this.blinkStart;
      b = blinkCurve(t, this.blinkLen);
      busy = true;
      if (t > this.blinkLen) {
        this.blinkStart = -1;
        this.lastBlink = now;
        const twice = this.blinkTwice || (this.blinkLen === 260 && Math.random() < 0.33 && !R);
        this.blinkTwice = false;
        this.blinkLen = 260;
        this.blinkAt = now + (twice ? 220 : rnd(2800, 6000));
        if (twice) {
          this.blinkAt = now + 220;
          window.setTimeout(() => {
            this.lastBlink = -1e9;
            this.blinkNow();
          }, 220);
        }
        if (this.mode !== "asleep") stage.wakeAt(this.blinkAt);
      }
    } else if (this.mode !== "asleep" && !R) stage.wakeAt(this.blinkAt);

    // ---- springs still moving?
    if (
      !settled(this.x) ||
      !settled(this.roll, 0.01) ||
      !settled(this.sy) ||
      !settled(this.px) ||
      !settled(this.py) ||
      !settled(this.lidL) ||
      !settled(this.lidR) ||
      !settled(this.tilt, 0.05) ||
      !settled(this.arch) ||
      !settled(this.cheek) ||
      !settled(this.scale) ||
      !settled(this.pk) ||
      this.hold > 0
    )
      busy = true;
    if (awake && !this.held && !R) busy = true; // breathing
    if (this.look || this.over || now < this.dizzyUntil || now < this.huffUntil) busy = true;

    this.render(b);
    return busy;
  }

  land(now: number, fl: number) {
    const v = -this.vy;
    this.y = fl;
    this.vy = 0;
    this.vx = 0;
    this.air = false;
    this.el.style.willChange = "";
    const l = this.landing;
    this.sy.t = this.st.sy;
    this.sy.x = this.st.sy * (l.sy ?? Math.max(TUNE.squashMin, 1 - TUNE.squashK * v));
    this.sy.v = 0;
    this.hold = l.hold ?? (v > 2.5 ? 0.06 : 1 / 30);
    if (l.square) {
      this.roll.v = 0;
      this.roll.x = this.roll.t;
    }
    if (this.spin) {
      this.spin = null;
      this.roll.x = this.roll.t = this.st.roll;
      this.roll.v = 0;
    }
    this.overHop = false;
    if (l.stomp) this.stage.thud();
    // a hard landing kicks up a little dust either side of the foot
    if (v > 3.4 && !world.reduced) this.stage.puff(this, v);
    if (now < this.huffUntil) this.blinkStart = -1;
    this.landing = {};
    if (v > TUNE.dizzyImpact) {
      this.dizzyUntil = now + 1400;
      this.homeAt = now + 1400 + TUNE.homeMs;
    }
    if (fl > 0.05) {
      // landed on a neighbour: it feels it and looks up
      const under = this.stage.memberUnder(this);
      if (under) {
        under.sy.x -= 0.05 * Math.min(1, v / 4);
        under.setFace("surprised", 320);
        under.look = { gx: 0, gy: -0.9, until: now + 1200 };
      }
    }
    // landed in the same spot as a neighbour on the course: shuffles aside
    if (fl < 0.05 && this.stage.opts.play === "full") {
      for (const o of this.stage.members) {
        if (o === this || o.hidden || o.y > 0.05) continue;
        const d = this.homeX + this.bx * this.H - (o.homeX + o.bx * o.H);
        const need = BODY_W * this.H * 1.08 - Math.abs(d);
        if (need > 0) {
          const dir = d === 0 ? (Math.random() < 0.5 ? -1 : 1) : Math.sign(d);
          const [lo, hi] = this.stage.bounds(this);
          const to = clamp(this.bx + (dir * need) / this.H, lo, hi);
          window.setTimeout(() => this.hop(0.1, { dx: to - this.bx, crouchMs: 90 }), 160);
          break;
        }
      }
    }
    const w = this.onLand.splice(0);
    w.forEach((fn) => fn());
    if (this.queued) {
      const q = this.queued;
      this.queued = null;
      window.setTimeout(() => this.hop(q.h, q.o), 60);
    }
  }

  /** The floor under it: the course (0) or the top of a member it stands on. */
  floor() {
    let fl = 0;
    if (this.stage.opts.play !== "full" || this.overHop) return 0;
    const me = this.bx * this.H + this.homeX;
    for (const o of this.stage.members) {
      if (o === this || o.hidden || o.held) continue;
      const ox = o.bx * o.H + o.homeX;
      if (Math.abs(me - ox) > BODY_W * this.H * 0.72) continue;
      const top = o.y + TOTAL_H * o.sy.x * (o.H / this.H);
      // it stands on o when it is above o's lower part: a rider is carried up when o hops
      if (this.y >= o.y + 0.35 && top > fl) fl = top;
    }
    return fl;
  }

  attentive(now: number) {
    if (this.mode !== "awake") return false;
    const p = world.pointer;
    if (now - p.t > 2600) return now < world.touch.until;
    const c = this.centre();
    return Math.hypot(p.x - c.x, p.y - c.y) < TUNE.near;
  }

  gaze(now: number, quiet: boolean, idlePointer: boolean): Gaze {
    if (this.look) {
      if (this.look.m) {
        const c = this.look.m.centre();
        return this.gazeTo(c.x, c.y);
      }
      return this.look;
    }
    if (this.held) return { gx: 0, gy: 0.6 };
    // petted: its eyes stay on the hand (a still mouse or a finger), and follow the stroke
    if (this.pet) {
      if (this.pet.touch && Number.isFinite(this.pet.x)) return this.gazeTo(this.pet.x, this.pet.y - 30);
      return this.gazeTo(world.pointer.x, world.pointer.y);
    }
    if (this.mode === "asleep" || this.mode === "drowsy") return { gx: 0, gy: 0.2 };
    const lookAt = this.stage.opts.lookAt();
    const work = () => {
      if (!lookAt) return { gx: 0, gy: 0 };
      const r = this.stage.lookRect(lookAt);
      return this.gazeTo(r.x, r.y);
    };
    if (quiet) return work();
    // the visitor's own hand
    if (now < world.touch.until) return this.gazeTo(world.touch.x, world.touch.y);
    const p = world.pointer;
    if (p.fine && now - p.t < 2600) {
      const g = this.gazeTo(p.x, p.y);
      const c = this.centre();
      const near = Math.hypot(p.x - c.x, p.y - c.y) < TUNE.near;
      return near ? g : { gx: g.gx * 0.5, gy: g.gy * 0.5 };
    }
    // the idle beat, then glances (5): every 1.0 to 3.2 s while the pointer is idle
    if (this.beat) {
      const t = now - this.beat.t0;
      // the Counter counts: three steps, left to right
      if (this.kind === "counter") return { gx: t < 420 ? -0.75 : t < 840 ? 0 : 0.75, gy: 0.1 };
      // the Planner dreams: up and to the right, its eyes drifting in a slow small circle
      if (this.kind === "planner") {
        const a = (2 * Math.PI * t) / 1600;
        return { gx: 0.62 + 0.16 * Math.cos(a), gy: -0.72 + 0.16 * Math.sin(a) };
      }
      if (this.kind === "closer") return t < 500 ? { gx: 0, gy: 0 } : t < 1100 ? work() : { gx: 0, gy: 0 };
    }
    if (this.mode !== "awake") return { gx: this.glance.gx, gy: this.glance.gy };
    if (idlePointer && now > this.glance.until) {
      const before = this.glance.m ? this.gazeTo(this.glance.m.centre().x, this.glance.m.centre().y).gx : this.glance.gx;
      window.setTimeout(() => {
        const g = this.glance.m ? this.gazeTo(this.glance.m.centre().x, this.glance.m.centre().y).gx : this.glance.gx;
        if (Math.abs(g - before) > 0.6 && this.mode === "awake") this.blinkNow();
      });
      const r = Math.random();
      const others = this.stage.members.filter((o) => o !== this && !o.hidden);
      if (r < 0.4 && others.length) {
        const o = others[Math.floor(Math.random() * others.length)]!;
        const c = o.centre();
        this.glance = { ...this.gazeTo(c.x, c.y), until: now + rnd(1000, 3200), m: o };
        // the other glances back 30% of the time, after 300 ms
        if (Math.random() < 0.3 && o.mode === "awake")
          window.setTimeout(() => {
            if (o.mode !== "awake") return;
            const cc = this.centre();
            o.glance = { ...o.gazeTo(cc.x, cc.y), until: performance.now() + 1200, m: this };
            kick();
          }, 300);
      } else if (r < 0.62) this.glance = { ...work(), until: now + rnd(1000, 3200) };
      else this.glance = { gx: rnd(-0.8, 0.8), gy: rnd(-0.6, 0.3), until: now + rnd(1000, 3200) };
    }
    if (this.glance.m) {
      const c = this.glance.m.centre();
      return this.gazeTo(c.x, c.y);
    }
    return this.glance;
  }

  sleepRoll() {
    const n = this.stage.nearest(this);
    if (!n) return 2;
    return n.homeX + n.bx * n.H > this.homeX + this.bx * this.H ? 2 : -2;
  }

  /** Idle life while awake (8.6): one beat every 4 to 7 s once the pointer has been still 2.6 s; sometimes a face. */
  idle(now: number) {
    const first = this.firstBeat;
    // a timer for the first beat only while it is still ahead and can play (a past one would kick every frame)
    if (first && !world.reduced && now < this.nextBeat && (this.mode === "awake" || this.mode === "still")) this.stage.wakeAt(this.nextBeat);
    if ((this.mode !== "awake" && !(first && this.mode === "still")) || this.busy(now) || this.pet || this.held || this.tickle || this.air || world.reduced) return;
    if (!first && (now - world.pointer.t < 2600 || now < world.touch.until)) return;
    if (now < this.stage.opts.quietUntil) return;
    if (now >= this.nextBeat) {
      this.nextBeat = now + rnd(4000, 7000);
      this.firstBeat = false;
      if (formBusy()) return;
      this.beat = { t0: now };
      if (this.kind === "chaser") this.shuffle = { t0: now, amp: 0.08, dur: 1.6 };
      if (this.kind === "planner") this.setFace("drowsy", 1600);
    }
    if (now >= this.nextFace) {
      this.nextFace = now + rnd(6000, 11000);
      const faces: Record<CrewKind, Expression[]> = {
        closer: ["pleased", "focused"],
        counter: ["surprised", "pleased"],
        chaser: ["focused", "pleased"],
        planner: ["drowsy", "pleased"],
      };
      const list = faces[this.kind];
      this.setFace(list[Math.floor(Math.random() * list.length)]!, rnd(700, 1200));
    }
  }

  fallAsleep(now: number, instant = false) {
    this.mode = "asleep";
    this.peek = null;
    if (!instant) {
      this.sleptAt = now;
      this.sleepBreathUntil = now + TUNE.sleepBreath;
    }
    this.beat = null;
    this.shuffle = null;
    this.over = null;
    if (instant) {
      for (const s of [this.lidL, this.lidR]) {
        s.t = s.x = SLEEP_LID;
      }
      this.pk.x = this.pk.t = 0;
      this.sy.x = this.sy.t = 0.97;
    }
  }

  wake(now: number, by: "near" | "poke" | "scroll" | "tab" | "input", x?: number) {
    if (this.mode !== "asleep" && this.mode !== "drowsy") return;
    const c = this.centre();
    this.wakeSide = x === undefined ? 1 : x < c.x ? -1 : 1;
    if (by === "poke") {
      this.mode = "awake";
      this.lidL.t = this.lidR.t = 0;
      this.hop(0.32, { crouchMs: 90, crouchSy: 0.86, takeoff: 1.12 });
      this.setFace("surprised", 400);
      window.setTimeout(() => this.setFace("pleased", 900), 400);
    } else {
      this.mode = "waking";
      this.peek = null;
      this.wakeT0 = now + (this.kind === "planner" ? 260 : 0);
      // the stretch: sy 1.05 for 260, from 300
      window.setTimeout(() => {
        if (world.reduced) return;
        this.hold = 0;
        this.sy.x = this.st.sy * 1.05;
        this.sy.v = 0;
        kick();
      }, 300);
    }
    this.nextBeat = now + rnd(4000, 7000);
    kick();
  }

  // -------------------------------------------------------------- gestures (7)

  press(now: number, x: number, y: number, touch = false) {
    this.pressed = true;
    this.pressT0 = now;
    this.pressTouch = touch;
    // the same frame: squash about the foot, eyes a touch wider, pupils snap toward the press point
    const g = this.gazeTo(x, y);
    this.px.x = this.px.t = clamp(g.gx * 2, -1, 1) * 0.075;
    this.py.x = this.py.t = clamp(g.gy * 2, -1, 1) * 0.09;
    this.sy.x = Math.min(this.sy.x, this.st.sy * 0.98);
    // an "oh!": wider eyes and full pupils at once, before any frame
    this.scale.x = Math.max(this.scale.x, 1.1);
    this.pk.x = Math.max(this.pk.x, 1);
    if (this.mode === "awake" || this.mode === "still") {
      this.lidL.x = Math.min(this.lidL.x, 0.05);
      this.lidR.x = Math.min(this.lidR.x, 0.05);
    }
    this.render(0);
    this.stage.touch(now);
    kick();
  }

  unpress() {
    this.pressed = false;
    kick();
  }

  poke(now: number, side: number, touch: boolean) {
    if (this.mode === "asleep" || this.mode === "drowsy") {
      this.wake(now, "poke");
      return;
    }
    if (this.held) return;
    if (touch) buzz(8);
    // every poke counts toward the huff, also one that lands mid-hop or on a queued hop
    this.pokes = now - this.lastPoke < 2400 ? this.pokes + 1 : 1;
    this.lastPoke = now;
    if (this.busy(now)) {
      // a scripted beat: only the same-frame squash and a face
      this.setFace("surprised", 220);
      return;
    }
    const stage = this.stage;
    this.touchedBy(now);
    const n = this.pokes;
    const others = stage.members.filter((o) => o !== this && !o.hidden && o.mode !== "asleep");
    others.forEach((o, j) =>
      window.setTimeout(() => {
        o.look = { gx: 0, gy: 0, until: performance.now() + 1100, m: this };
        if (n === 1) o.setFace("surprised", 260);
        kick();
      }, 70 + j * 60),
    );
    if (world.reduced) {
      this.setFace(n >= 4 ? "determined" : "pleased", 900);
      return;
    }
    // the first touch is the invitation on a phone: a slightly bigger hop and a pleased face held 1200 (8.2)
    if (touch && !memory.get("invited")) {
      memory.set("invited");
      this.roll.v += -side * 60;
      this.hop(0.48, { crouchMs: 130, crouchSy: 0.82, takeoff: 1.15, landSy: 0.8, landHold: 0.07 });
      this.setFace("surprised", 220);
      window.setTimeout(() => this.setFace("pleased", 1200), 220);
      return;
    }
    if (n >= 4) {
      this.huff(now, side);
      return;
    }
    this.roll.v += -side * 50;
    // crouch to 0.78 for 75 ms (eyes squeeze), stretch to 1.2 at take-off, land at 0.8 held a beat: exaggerated for
    // a 52 px block, still concrete
    const land = { crouchSy: 0.78, takeoff: 1.2, landSy: 0.8, landHold: 0.07 };
    if (n === 1) {
      this.setFace("surprised", 260);
      window.setTimeout(() => {
        if (this.pokes === 1) this.setFace("pleased", 900);
      }, 260);
      this.hop(0.55, { crouchMs: 75, ...land });
    } else if (n === 2) {
      this.setFace("happy", 1200);
      this.hop(0.75, { crouchMs: 75, ...land });
    } else {
      // each has its own peak: the Counter turns a whole somersault (wide-eyed, so the eyes still read upside down),
      // the Closer stomps
      const spin = this.kind === "counter" ? (side > 0 ? -1 : 1) : 0;
      this.setFace(spin ? "surprised" : "happy", spin ? 4000 : 1500);
      if (spin) this.onLand.push(() => this.pokes < 4 && this.setFace("happy", 1100));
      this.hop(1, {
        crouchMs: 90,
        ...land,
        square: true,
        spin,
        stomp: this.kind === "closer",
        landSy: this.kind === "closer" ? 0.78 : 0.8,
      });
      // the others follow it with their eyes and each does a 0.08 H hop on its landing, 80 apart
      this.onLand.push(() => others.forEach((o, j) => window.setTimeout(() => o.hop(0.14), j * 80)));
    }
  }

  /** The huff (the fourth poke): cuts in at once, even mid-air or mid-turn, and is always the same upright mood. A
   *  steep brow, eyes turned away, puffed out wider than tall, turned a little away from you, and a short stamp with
   *  two puffs of dust. Never sad, never longer than 1.2 s. */
  huff(now: number, side: number) {
    const stage = this.stage;
    this.huffDir = side > 0 ? -1 : 1;
    this.huffUntil = now + 1200;
    this.over = null;
    this.queued = null;
    this.onLand = [];
    if (this.spin) {
      this.spin = null;
      this.roll.t = this.roll.x = this.st.roll;
    }
    this.roll.v = 0;
    if (this.crouchEnd) {
      // crouched for a hop it no longer wants: it stays down
      this.crouchEnd = 0;
      this.pending = null;
    }
    const stamp = () => {
      if (now + 1200 < performance.now()) return;
      this.sy.x = this.st.sy * 0.82;
      this.sy.v = 0;
      this.hold = 0.05;
      stage.puff(this, 4);
      kick();
    };
    if (!this.air) {
      stamp();
      window.setTimeout(stamp, 240);
    } else {
      // mid-air: it comes straight down, square, and stamps as it lands
      this.landing = { square: true };
      this.vy = Math.min(this.vy, 0);
      this.vx = 0;
      this.onLand.push(() => window.setTimeout(stamp, 200));
      this.onLand.push(stamp);
    }
    stage.wakeAt(now + 1220);
    // a neighbour looks at you, then at it: it has a self
    const nb = stage.nearest(this, true);
    if (nb) {
      const px = world.pointer.t > now - 3000 ? world.pointer.x : this.centre().x + side * 120;
      const py = world.pointer.t > now - 3000 ? world.pointer.y : this.centre().y - 80;
      window.setTimeout(() => {
        nb.look = { ...nb.gazeTo(px, py), until: performance.now() + 420 };
        kick();
      }, 120);
      window.setTimeout(() => {
        nb.look = { gx: 0, gy: 0, until: performance.now() + 900, m: this };
        nb.setFace("surprised", 300);
        kick();
      }, 560);
    }
    window.clearTimeout(stage.forgive);
    stage.forgive = window.setTimeout(() => {
      // forgives: one blink, pleased 600
      this.pokes = 0;
      this.blinkNow();
      this.setFace("pleased", 600);
      kick();
    }, 2000);
  }

  /** Neighbours notice (8.5): three touches within 6 s, and the nearest neighbour does one sympathetic hop. */
  touchedBy(now: number) {
    this.touches = this.touches.filter((t) => now - t < 6000);
    this.touches.push(now);
    if (this.touches.length >= 3 && now - this.lastSympathy > 6000) {
      this.lastSympathy = now;
      const n = this.stage.nearest(this, true);
      if (n) window.setTimeout(() => n.hop(0.14), 260);
    }
  }

  petStart(now: number, side: number, press: boolean, at?: { x: number; y: number; touch: boolean }) {
    if (this.mode === "asleep" || this.mode === "drowsy") this.wake(now, "near");
    if (this.busy(now) || this.held) return;
    this.peek = null;
    if (at && this.pet) {
      this.pet.x = at.x;
      this.pet.y = at.y;
    }
    if (!this.pet) {
      this.pet = { t0: now, side, until: now + 400, press, lastSpark: 0, touch: !!at?.touch, x: at?.x ?? NaN, y: at?.y ?? NaN };
      this.touchedBy(now);
      for (const o of this.stage.members) if (o !== this && !o.hidden && o.mode === "awake") o.look = { gx: 0, gy: 0, until: now + 1400, m: this };
      // a little jealous: after a while the nearest neighbour sidles 0.1 H closer and looks at your hand
      const t0 = now;
      window.setTimeout(() => {
        const nb = this.stage.nearest(this, true);
        if (!this.pet || this.pet.t0 !== t0 || !nb || nb.busy(performance.now()) || nb.pet || nb.held || nb.air) return;
        const t = performance.now();
        const p = this.pet.touch && Number.isFinite(this.pet.x) ? { x: this.pet.x, y: this.pet.y } : world.pointer.t > t - 3000 ? world.pointer : { x: this.centre().x, y: this.centre().y - 60 };
        const dir = this.homeX + this.bx * this.H > nb.homeX + nb.bx * nb.H ? 1 : -1;
        nb.look = { ...nb.gazeTo(p.x, p.y), until: t + 1800 };
        nb.hop(0.05, { dx: 0.1 * dir, crouchMs: 50, crouchSy: 0.96, takeoff: 1.02 });
        nb.homeAt = t + 4000;
        this.jealous = nb;
        kick();
      }, 1300);    } else {
      this.pet.until = now + 400;
      this.pet.side = side;
      this.pet.press = this.pet.press || press;
    }
    kick();
  }

  petEnd(now: number) {
    const p = this.pet;
    if (!p) return;
    this.pet = null;
    const nb = this.jealous;
    this.jealous = null;
    if (nb && !nb.pet && !nb.held && !nb.busy(now) && nb.mode === "awake") {
      // the one who waited gets a quick pet too: its turn, a short purr, then pleased
      window.setTimeout(() => {
        const t = performance.now();
        if (nb.pet || nb.held) return;
        nb.look = null;
        nb.pet = { t0: t, side: 1, until: t + 700, press: false, lastSpark: 0, touch: false, x: NaN, y: NaN };
        kick();
      }, 350);
    }
    if (now - p.t0 < 180) return;
    // eyes open slowly to pleased, held 1200; a sigh (a boing back up after a melt); then one sun sparkle
    this.faceSlowUntil = now + 400;
    this.setFace("pleased", 1200);
    memory.petted(this.kind, now - p.t0);
    if (!world.reduced) {
      this.sy.x = this.st.sy * (p.melted ? 1.08 : 1.02);
      this.sy.v = p.melted ? 1.2 : 0;
    }
    if (now - this.lastSpark > 4000) {
      this.lastSpark = now;
      const side = p.side;
      // on a phone it rises from the side the finger was on, still over the block and inside the stage's air
      const sd = p.touch && Number.isFinite(p.x) ? (p.x > this.centre().x ? 1 : -1) : side;
      window.setTimeout(() => this.stage.spark(this, sd), world.reduced ? 0 : 380);
    }
    kick();
  }

  tickleOn(now: number) {
    if (this.stage.opts.play !== "full" || this.busy(now) || this.held || world.reduced) return;
    if (this.mode !== "awake") this.wake(now, "near");
    this.pet = null;
    if (!this.tickle) {
      this.tickle = { t0: now, until: now + 500, nextGiggle: now + 120 };
      for (const o of this.stage.members) if (o !== this && !o.hidden) o.look = { gx: 0, gy: 0, until: now + 1600, m: this };
    } else this.tickle.until = now + 500;
    kick();
  }

  tickleEnd(now: number) {
    this.tickle = null;
    this.setFace("happy", 900);
    // the Chaser's revenge: it winds up (leans back from your hand, crouches low, lids slanted), then lunges at it
    if (this.kind === "chaser" && !world.reduced) {
      const c = this.centre();
      const dir = world.pointer.t > now - 3000 && world.pointer.x < c.x ? -1 : 1;
      const [lo, hi] = this.stage.bounds(this);
      // it lunges at your hand, but never into a neighbour: it stops 0.1 H short of the nearest one that way
      let reach = 0.9;
      const me = this.homeX + this.bx * this.H;
      for (const o of this.stage.members) {
        if (o === this || o.hidden || o.y > 0.05) continue;
        const rel = ((o.homeX + o.bx * o.H - me) * dir) / this.H;
        if (rel <= 0) continue;
        reach = Math.min(reach, rel - (BODY_W / 2) * (1 + o.H / this.H) - 0.12);
      }
      const dx = clamp(this.bx + Math.max(0, reach) * dir, lo, hi) - this.bx;
      this.scriptUntil = now + 1900;
      window.setTimeout(() => {
        const t = performance.now();
        this.setFace("determined", 1000);
        this.lean = { roll: -dir * 8, w: 10, z: 0.8, until: t + 320 };
        this.hop(0.5, { dx, crouchMs: 320, crouchSy: 0.8, takeoff: 1.16, landSy: 0.82, landHold: 0.06 });
        window.setTimeout(() => {
          this.lean = { roll: dir * 12, w: 14, z: 0.6, until: performance.now() + 380 };
          kick();
        }, 320);
        this.onLand.push(() => {
          this.setFace("happy", 900);
          this.homeAt = performance.now() + 1500;
        });
        kick();
      }, 260);
    }
  }

  pickUp(now: number, x: number, y: number) {
    if (this.stage.opts.play !== "full" || this.busy(now) || world.reduced) return false;
    const c = this.centre();
    this.pet = null;
    this.held = { ox: x - c.x, oy: y - (this.stage.rect.top + this.footY - this.y * this.H), samples: [{ x, y, t: now }] };
    this.air = false;
    this.crouchEnd = 0;
    this.pending = null;
    this.walk = null;
    this.homeAt = 0;
    this.el.dataset.held = "";
    this.el.style.willChange = "transform";
    this.setFace("surprised", 240);
    for (const o of this.stage.members) if (o !== this && !o.hidden && o.mode === "awake") o.look = { gx: 0, gy: 0, until: now + 60000, m: this };
    kick();
    return true;
  }

  drop(now: number, touch = false) {
    const h = this.held;
    if (!h) return;
    this.held = null;
    delete this.el.dataset.held;
    // the throw is the hand's last 80 ms; a hand that had stopped lets go with nothing
    const s = h.samples.filter((p) => now - p.t < 80);
    const a = s[s.length - 1];
    const b = s[0];
    let vx = 0;
    let vy = 0;
    if (a && b && a.t - b.t > 10 && now - a.t < 60) {
      vx = ((a.x - b.x) / (a.t - b.t)) * 1000;
      vy = ((b.y - a.y) / (a.t - b.t)) * 1000;
    }
    this.vx = clamp(vx / this.H, -12, 12);
    // a finger lifting off is not a throw up: on a phone it only drops
    this.vy = clamp(vy / this.H, -10, touch ? 0 : 7);
    this.air = true;
    this.fallK = 3.2;
    this.landing = { sy: 0.8, hold: 0.05 };
    this.dropTouch = touch;
    this.onLand.push(() => {
      this.setFace("surprised", 380);
      if (this.dropTouch) buzz(20);
    });
    for (const o of this.stage.members) if (o.look?.m === this) o.look = { gx: 0, gy: 0, until: now + 900, m: this };
    this.homeAt = now + TUNE.homeMs;
    this.stage.wakeAt(this.homeAt);
    kick();
  }

  // -------------------------------------------------------------- writes

  render(blink: number) {
    const H = this.H;
    if (this.writes.mode !== this.mode) this.el.dataset.mode = this.writes.mode = this.mode;
    // values are rounded and compared as numbers; strings are built only for what changed
    const n = this.writes.n;
    let xPx = (this.bx + this.x.x) * H;
    let yPx = this.y * H;
    if (this.spin) {
      // a turn about the block's centre, not its foot: keep the centre where the foot-pivot would swing it from
      const hc = (TOTAL_H / 2) * H;
      const a = ((this.roll.x - this.st.roll) * Math.PI) / 180;
      xPx -= hc * Math.sin(a);
      yPx += hc * (1 - Math.cos(a));
    } else if (!this.air && !this.held) {
      // a roll pivots on the low foot corner, never through the bed: the block rises by what the corner would sink
      yPx += (BODY_W / 2 - 0.06) * Math.abs(Math.sin((this.roll.x * Math.PI) / 180)) * H * Math.pow(this.sy.x, -0.6);
    }
    const bx = Math.round(xPx * 100);
    const by = Math.round(yPx * 100);
    const br = Math.round(this.roll.x * 100);
    const bs = Math.round(this.sy.x * 1000);
    if (bx !== n[0] || by !== n[1] || br !== n[2] || bs !== n[3]) {
      n[0] = bx;
      n[1] = by;
      n[2] = br;
      n[3] = bs;
      this.el.style.transform = bodyTransform(bx / 100, by / 100, br / 100, bs / 1000);
      this.ground();
    }
    const q = (v: number) => Math.round(v * 1000);
    const cheek = q(this.cheek.x);
    const scale = q(this.scale.x);
    const px = q(this.px.x);
    const py = q(this.py.x);
    const pk = q(clamp(this.pk.x, 0, 1.1));
    // a blink closes to the lid line and flattens a slanted lid; it never closes past LID_SHUT, so a face never goes
    // blank
    const tilt = Math.round(this.tilt.x * (1 - blink) * 10) / 10;
    const arch = q(clamp(this.arch.x, 0, 1));
    for (let i = 0; i < 2; i++) {
      const eye = this.eyes[i];
      const e = EYES[i];
      if (!eye || !e) continue;
      const l0 = i === 0 ? this.lidL.x : this.lidR.x;
      const lid = q(l0 >= LID_SHUT ? LID_SHUT : l0 + (LID_SHUT - l0) * blink);
      const k = 4 + i * 6;
      if (lid === n[k] && cheek === n[k + 1] && scale === n[k + 2] && px === n[k + 3] && py === n[k + 4] && pk === n[k + 5] && tilt === n[16 + i] && arch === n[18]) continue;
      const tr = eyeTransforms(e, lid / 1000, cheek / 1000, scale / 1000, px / 1000, py / 1000, pk / 1000, tilt, arch / 1000);
      // one shape: every part that moved is rewritten together, so no frame mixes two faces
      if (px !== n[k + 3] || py !== n[k + 4] || pk !== n[k + 5] || cheek !== n[k + 1]) eye.p?.setAttribute("transform", tr.pupil);
      const sc = scale !== n[k + 2];
      if (sc || lid !== n[k]) eye.h?.setAttribute("transform", tr.hole);
      if (sc || lid !== n[k] || tilt !== n[16 + i]) {
        eye.l?.setAttribute("transform", tr.lid);
        eye.k?.setAttribute("transform", tr.lash);
      }
      if (sc || lid !== n[k] || arch !== n[18]) eye.a?.setAttribute("transform", tr.arch);
      if (sc || cheek !== n[k + 1]) eye.c?.setAttribute("transform", tr.cheek);
      n[k] = lid;
      n[k + 1] = cheek;
      n[k + 2] = scale;
      n[k + 3] = px;
      n[k + 4] = py;
      n[k + 5] = pk;
      n[16 + i] = tilt;
    }
    n[18] = arch;
  }

  /** The bed stays on the wall: in the air the SVG's bed is hidden, an empty footprint stays where it stood, and a flat
   *  contact shadow under the block shrinks and fades with height, so you see where it will land. */
  ground() {
    const H = this.H;
    const up = this.y > 0.02 && !this.hidden;
    const w = BODY_W * H;
    if (up !== this.airShown) {
      this.airShown = up;
      this.bed?.setAttribute("opacity", up ? "0" : "1");
      if (up) {
        this.footX = this.homeX + (this.bx + this.x.x) * H;
        this.foot.style.cssText = `width:${Math.round(w)}px;height:${Math.max(2, Math.round(BED * H))}px;transform:translate(${Math.round(this.footX - w / 2)}px,${Math.round(this.footY - BED * H)}px)`;
        this.foot.dataset.on = "";
        this.shadow.dataset.on = "";
        this.shadow.style.width = `${Math.round(w * 0.86)}px`;
        this.shadow.style.height = `${Math.round(Math.max(3, 0.12 * H))}px`;
      } else {
        delete this.foot.dataset.on;
        delete this.shadow.dataset.on;
      }
    }
    if (!up) return;
    // the shadow sits on whatever is under it: the course, or the top of the member it would land on
    const fl = this.floor();
    const h = Math.max(0, this.y - fl);
    const k = clamp(1 - h / 3.2, 0.25, 1);
    const cx = this.homeX + (this.bx + this.x.x) * H;
    const sw = Math.round(w * 0.86);
    const sh = Math.round(Math.max(3, 0.12 * H));
    this.shadow.style.transform = `translate(${Math.round(cx - sw / 2)}px,${Math.round(this.footY - fl * H - sh / 2 - 0.02 * H)}px) scale(${k.toFixed(2)})`;
    this.shadow.style.opacity = (0.16 * k).toFixed(3);
  }
}

/** Idle beats pause while text is selected or a form field has focus (10.1). */
function formBusy() {
  const a = document.activeElement;
  if (a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA" || a.tagName === "SELECT" || (a as HTMLElement).isContentEditable)) return true;
  const s = document.getSelection();
  return !!s && !s.isCollapsed;
}

// ---------------------------------------------------------------- one stage

const SLEEP_ORDER: Record<CrewKind, number> = { planner: 0, closer: 1, chaser: 2, counter: 3 };

class Stage {
  readonly el: HTMLElement;
  readonly opts: StageOptions;
  readonly members: Member[];
  readonly marks: HTMLElement;
  rect = new DOMRect();
  width = 0;
  dirty = true;
  dirtyMotion = false;
  visible = false;
  lastInput = performance.now();
  /** inputs before this time neither count as input nor wake anyone (the playground's "Sleep now" button) */
  graceUntil = 0;
  timer = 0;
  timerAt = Infinity;
  forgive = 0;
  presses = new Map<number, Press>();
  hovers = new Map<Member, Stroke>();
  lookPos: { el: Element; x: number; y: number } | null = null;
  readAt = -1e9;
  io: IntersectionObserver;
  cleanup: (() => void)[] = [];
  seenOnce = false;
  /** the close: the member you petted most has said hello */
  greeted = false;
  /** today's empty slot, outlined while it waits for a Send or a Remind */
  readonly slotGhost: HTMLElement;

  constructor(el: HTMLElement, opts: StageOptions) {
    this.el = el;
    this.opts = opts;
    this.marks = document.createElement("div");
    this.marks.className = styles.marks ?? "";
    this.marks.setAttribute("aria-hidden", "true");
    el.prepend(this.marks);
    this.slotGhost = document.createElement("span");
    this.slotGhost.className = styles.ghost ?? "";
    this.marks.append(this.slotGhost);
    this.members = Array.from(el.querySelectorAll<HTMLElement>("[data-crew-member]")).map(
      (m) => new Member(this, m, m.dataset.kind as CrewKind),
    );
    this.measure();
    for (const m of this.members) this.bind(m);
    this.io = new IntersectionObserver(
      ([e]) => {
        const was = this.visible;
        this.visible = !!e?.isIntersecting;
        if (this.visible && !was) {
          this.dirty = true;
          this.measure();
          // reduced motion: one blink when the stage enters view
          if (world.reduced && !this.seenOnce) for (const m of this.members) if (m.mode !== "asleep") m.blinkNow();
          this.seenOnce = true;
          kick();
        }
      },
      { rootMargin: "200px" },
    );
    this.io.observe(el);
    el.dataset.live = "";
    this.schedule();
    // the band may register after the stage: look for the slot again shortly, and hide the outline once it is laid
    window.setTimeout(() => this.ghost(), 400);
    if (opts.wall) this.cleanup.push(opts.wall.onLaid(opts.band, (w) => w === "today" && this.ghost()));
  }

  /** Outline today's slot while it waits, if this stage lays it (Send or Remind). */
  ghost() {
    const { wall, band, events } = this.opts;
    const r = wall && (events.has("sent") || events.has("reminded")) && !wall.isLaid(band, "today") ? wall.slotRect(band) : null;
    if (!r || !r.width) {
      delete this.slotGhost.dataset.on;
      return;
    }
    const s = this.el.getBoundingClientRect();
    this.slotGhost.style.cssText = `width:${Math.round(r.width) - 2}px;height:${Math.round(r.height) - 2}px;transform:translate(${Math.round(r.left - s.left) + 1}px,${Math.round(r.top - s.top) + 1}px)`;
    this.slotGhost.dataset.on = "";
  }

  puff(m: Member, v: number) {
    if (world.reduced) return;
    const H = m.H;
    puff(this.marks, m.homeX + (m.bx + m.x.x) * H, m.footY - m.y * H, BODY_W * H, clamp((v - 3) / 5, 0, 1));
  }

  measure() {
    for (const m of this.members) m.measure();
    this.width = this.el.clientWidth;
    this.rect = this.el.getBoundingClientRect();
    this.dirty = false;
    for (const m of this.members) m.render(0);
    this.ghost();
  }

  /** Where the stage's lookAt is: cached by read(); any other element is measured now (events, not frames). */
  lookRect(el: Element) {
    if (this.lookPos?.el === el) return this.lookPos;
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  bounds(m: Member): [number, number] {
    const half = (BODY_W / 2) * m.H;
    const w = this.width;
    return [(half - m.homeX) / m.H, (w - half - m.homeX) / m.H];
  }

  /** How high a member may go (H above the course): the stage's free air, and never over the copy above it. */
  ceiling(m: Member) {
    return Math.max(1, this.opts.air / m.H);
  }

  /** The stomp lands with weight: the wall band under the stage and the stage drop 2 px and come back. */
  thud() {
    if (world.reduced) return;
    const band = document.querySelector<HTMLElement>(`[data-band="${this.opts.band}"][data-today]`);
    const k = [{ transform: "translateY(0)" }, { transform: "translateY(2px)", offset: 0.3 }, { transform: "translateY(0)" }];
    for (const el of [band, this.el]) el?.animate(k, { duration: 180, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
  }

  nearest(m: Member, awake = false) {
    let best: Member | null = null;
    let bd = Infinity;
    for (const o of this.members) {
      if (o === m || o.hidden || (awake && o.mode !== "awake")) continue;
      const d = Math.abs(o.homeX + o.bx * o.H - (m.homeX + m.bx * m.H));
      if (d < bd) {
        bd = d;
        best = o;
      }
    }
    return best;
  }

  memberUnder(m: Member) {
    let best: Member | null = null;
    for (const o of this.members) {
      if (o === m || o.hidden) continue;
      if (Math.abs(o.homeX + o.bx * o.H - (m.homeX + m.bx * m.H)) < BODY_W * m.H * 0.72 && o.y < m.y) best = o;
    }
    return best;
  }

  byKind(k: CrewKind) {
    return this.members.find((m) => m.kind === k && !m.hidden) ?? null;
  }

  /** Reads first, for every stage, before any stage writes: no layout is ever forced inside the loop. */
  read(now: number) {
    if (!this.dirty && now - this.readAt < 1000) return;
    this.readAt = now;
    this.rect = this.el.getBoundingClientRect();
    this.width = this.el.clientWidth;
    const el = this.opts.lookAt();
    if (el) {
      const r = el.getBoundingClientRect();
      this.lookPos = { el, x: r.left + r.width / 2, y: r.top + r.height / 2 };
    } else this.lookPos = null;
    this.dirty = false;
  }

  frame(now: number, steps: number) {
    this.evalIdle(now);
    let busy = false;
    for (const m of this.members) {
      m.idle(now);
      busy = m.update(now, steps) || busy;
    }
    if (this.opts.play === "full" && !world.reduced) busy = this.separate() || busy;
    return busy;
  }

  /** Bodies never pass through each other on the course: two that stand closer than 0.1 H apart are pushed apart (the
   *  one further from home gives way), so they bump instead of overlapping. Stacking (one on the other) is fine. */
  separate() {
    let moved = false;
    const ms = this.members.filter((m) => !m.hidden && !m.held && !m.air && m.y < 0.05);
    for (let i = 0; i < ms.length; i++)
      for (let j = i + 1; j < ms.length; j++) {
        const a = ms[i]!;
        const b = ms[j]!;
        const xa = a.homeX + (a.bx + a.x.x) * a.H;
        const xb = b.homeX + (b.bx + b.x.x) * b.H;
        const need = (BODY_W / 2) * (a.H + b.H) + 0.1 * Math.min(a.H, b.H);
        const d = xb - xa;
        const over = need - Math.abs(d);
        if (over <= 0.5) continue;
        const dir = d === 0 ? 1 : Math.sign(d);
        const give = Math.abs(a.bx) > Math.abs(b.bx) ? a : b;
        const k = give === a ? -dir : dir;
        give.bx += (k * Math.min(over, 6)) / give.H;
        if (give.homeAt === 0 && !give.walk && !give.busy(performance.now())) give.homeAt = performance.now() + 1800;
        moved = true;
      }
    return moved;
  }

  /** A timer that kicks the ticker at t (blinks, timed faces, idle thresholds), so nothing needs a rAF to wait. */
  wakeAt(t: number) {
    if (t >= this.timerAt - 4 || !Number.isFinite(t)) return;
    clearTimeout(this.timer);
    this.timerAt = t;
    this.timer = window.setTimeout(
      () => {
        this.timerAt = Infinity;
        if (this.visible) kick();
        this.schedule();
      },
      Math.max(0, t - performance.now()),
    );
  }

  /** The next idle threshold for any member (5 s still, 12 s drowsy, 30 s asleep, staggered 400 ms). */
  schedule() {
    const now = performance.now();
    const idle = now - this.lastInput;
    let next = Infinity;
    for (const m of this.members) {
      if (m.hidden || m.mode === "asleep") continue;
      const off = SLEEP_ORDER[m.kind] * TUNE.sleepStagger;
      for (const th of [TUNE.still, TUNE.drowsy + off, TUNE.asleep + off]) if (th > idle) next = Math.min(next, this.lastInput + th + 5);
    }
    if (next < Infinity) this.wakeAt(next);
  }

  evalIdle(now: number) {
    const idle = now - this.lastInput;
    for (const m of this.members) {
      if (m.hidden || m.mode === "asleep" || m.mode === "waking" || m.held || m.pet || m.tickle || m.busy(now)) continue;
      const off = SLEEP_ORDER[m.kind] * TUNE.sleepStagger;
      if (idle >= TUNE.asleep + off) {
        m.fallAsleep(now);
        m.faceSlowUntil = now + 600;
        // its nearest neighbour, if awake, glances at it once
        const n = this.nearest(m);
        if (n && (n.mode === "awake" || n.mode === "still")) n.look = { gx: 0, gy: 0, until: now + 1000, m };
      } else if (idle >= TUNE.drowsy + off) {
        if (m.mode !== "drowsy") {
          m.mode = "drowsy";
          m.blinkNow(520);
        }
      } else if (idle >= TUNE.still) m.mode = "still";
      else m.mode = "awake";
    }
  }

  input(now: number, kind: string, x?: number, y?: number) {
    if (now < this.graceUntil) return;
    this.lastInput = now;
    for (const m of this.members) {
      if (m.hidden) continue;
      if (m.mode === "still") m.mode = "awake";
      else if (m.mode === "drowsy") m.wake(now, "input", x);
      else if (m.mode === "asleep" && x !== undefined && y !== undefined) {
        if (this.dirty) {
          this.rect = this.el.getBoundingClientRect();
          this.dirty = false;
        }
        const c = m.centre();
        if (Math.hypot(c.x - x, c.y - y) < TUNE.wakeNear + (BODY_W / 2) * m.H) {
          if (this.opts.start === "asleep" && (kind === "pointer" || kind === "touch") && !world.reduced && !this.greeted) {
            // the one you petted most in Try it is the first to notice you: one glad look, then back to sleep
            this.greeted = true;
            const fav = memory.favourite();
            const f = fav ? this.byKind(fav) : null;
            if (f && f.mode === "asleep") {
              f.peek = { t0: now, side: x < f.centre().x ? -1 : 1, glad: true };
              f.lastPeek = now;
              continue;
            }
          }
          if (this.opts.start === "asleep" && kind === "pointer" && !world.reduced) {
            // the close: the nearest opens one eye, sees you, and dozes off again; still there after it, it wakes
            if (!m.peek && now - m.lastPeek > 2600) {
              m.peek = { t0: now, side: x < c.x ? -1 : 1 };
              m.lastPeek = now;
              m.look = { ...m.gazeTo(x, y), until: now + 1100 };
            } else if (!m.peek || now - m.peek.t0 > 1000) m.wake(now, "near", x);
          } else m.wake(now, "near", x);
        }
      }
    }
    this.schedule();
    kick();
  }

  touch(now: number) {
    this.lastInput = now;
    this.schedule();
  }

  wakeAll(by: "scroll" | "tab") {
    const now = performance.now();
    this.lastInput = now;
    for (const m of this.members) if (!m.hidden) m.wake(now, by);
    this.schedule();
  }

  startle(on: boolean) {
    const now = performance.now();
    for (const m of this.members) {
      if (m.hidden || m.mode === "asleep" || m.held || m.busy(now)) continue;
      if (on) {
        // a jump (0.18 H), eyes wide with small pupils, then it holds there low and tense
        if (!m.startled) m.hop(0.18, { crouchMs: 30, crouchSy: 0.94, takeoff: 1.1, landSy: 0.86 });
        m.startled = true;
      }
      else if (m.startled) {
        m.startled = false;
        // a sigh and a double blink
        m.sy.x = m.st.sy * 1.03;
        m.sy.v = 0;
        m.blinkTwice = true;
        m.blinkNow();
      }
    }
    kick();
  }

  // -------------------------------------------------------------- the invitation (8.2)

  pointerMoved(e: PointerEvent) {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    if (memory.get("invited")) return;
    if (this.dirty) {
      this.rect = this.el.getBoundingClientRect();
      this.dirty = false;
    }
    let best: Member | null = null;
    let bd = TUNE.near;
    for (const m of this.members) {
      if (m.hidden || m.mode !== "awake") continue;
      const c = m.centre();
      const d = Math.hypot(c.x - e.clientX, c.y - e.clientY);
      if (d < bd) {
        bd = d;
        best = m;
      }
    }
    if (best) {
      memory.set("invited");
      this.invite(best, e.clientX);
    }
  }

  invite(m: Member, x: number) {
    const now = performance.now();
    if (world.reduced) {
      m.setFace("pleased", 900);
      kick();
      return;
    }
    const side = x > m.centre().x ? 1 : -1;
    m.lean = { roll: 3 * side, w: 6, z: 0.9, until: now + 900 };
    m.hop(0.03, { crouchMs: 60, crouchSy: 0.985, takeoff: 1.01 });
    window.setTimeout(() => m.hop(0.03, { crouchMs: 60, crouchSy: 0.985, takeoff: 1.01 }), 160);
    m.setFace("pleased", 900);
    kick();
  }

  // -------------------------------------------------------------- gestures

  bind(m: Member) {
    const el = m.el;
    let touchBlock: ((e: TouchEvent) => void) | null = null;
    const blockScroll = () => {
      if (touchBlock) return;
      touchBlock = (e: TouchEvent) => e.preventDefault();
      el.addEventListener("touchmove", touchBlock, { passive: false });
    };
    const unblock = () => {
      if (!touchBlock) return;
      el.removeEventListener("touchmove", touchBlock);
      touchBlock = null;
    };
    const side = (x: number) => (x > m.centre().x ? 1 : -1);

    const down = (e: PointerEvent) => {
      if (e.button > 0) return;
      const now = performance.now();
      if (this.dirty) {
        this.rect = this.el.getBoundingClientRect();
        this.dirty = false;
      }
      const touch = e.pointerType === "touch";
      if (!touch) world.pointer = { ...world.pointer, x: e.clientX, y: e.clientY, t: now, down: true };
      m.press(now, e.clientX, e.clientY, touch);
      const p: Press = { id: e.pointerId, m, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t0: now, touch, armed: false, max: 0, stroke: newStroke(), timer: 0, moved: false, ax: e.clientX, ay: e.clientY };
      if (!touch) {
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          /* capture is a nicety */
        }
      }
      p.timer = window.setTimeout(() => {
        if (p.max < (touch ? 8 : 6) && !m.held) {
          p.armed = true;
          p.ax = p.x;
          p.ay = p.y;
          if (touch) {
            blockScroll();
            if (!world.reduced) {
              // armed: a small pop and a tick, so a finger knows it has the block (in the playground, lift to pick up)
              m.sy.x = m.st.sy * 1.06;
              m.sy.v = 0;
              buzz(10);
            }
          }
          m.petStart(performance.now(), side(p.x), true, { x: p.x, y: p.y, touch });
        }
      }, TUNE.holdMs);
      this.presses.set(e.pointerId, p);
    };

    const move = (e: PointerEvent) => {
      const now = performance.now();
      const p = this.presses.get(e.pointerId);
      if (p && p.m === m) {
        const dx = e.clientX - p.x0;
        const dy = e.clientY - p.y0;
        p.max = Math.max(p.max, Math.hypot(dx, dy));
        const rev = track(p.stroke, e.clientX, now);
        p.x = e.clientX;
        p.y = e.clientY;
        if (m.held) {
          m.held.samples.push({ x: e.clientX, y: e.clientY, t: now });
          while (m.held.samples.length > 2 && now - m.held.samples[0]!.t > 90) m.held.samples.shift();
          return;
        }
        if (p.touch) {
          if (!p.armed && p.max >= 8) {
            // moving before the hold arms: released to the browser, the page scrolls
            cancel(p);
            return;
          }
          if (p.armed && this.opts.play === "full" && p.ay - e.clientY >= 10 && Math.abs(e.clientX - p.ax) < 24) {
            // the hold armed, then the finger lifts: picked up (the playground only; home has no touch pick-up)
            if (m.pickUp(now, p.ax, p.ay)) {
              m.unpress();
              m.held!.samples.push({ x: e.clientX, y: e.clientY, t: now });
            }
            return;
          }
          if (p.armed) {
            if (rev && p.stroke.speed > TUNE.tickleSpeed && p.stroke.revs >= 3) m.tickleOn(now);
            else m.petStart(now, side(e.clientX), true, { x: e.clientX, y: e.clientY, touch: true });
          }
          return;
        }
        // fine pointer, pressed: an x reversal before 14 px of net travel is a pet; a lift starts only on 14 px of
        // net travel or an upward move of 8 px
        if (rev && p.stroke.revs >= 1 && Math.hypot(dx, dy) < TUNE.pickNet) p.moved = true;
        if (!p.armed && !p.moved && this.opts.play === "full" && (Math.hypot(dx, dy) >= TUNE.pickNet || dy <= -8)) {
          clearTimeout(p.timer);
          if (m.pickUp(now, p.x0, p.y0)) {
            m.unpress();
            m.held!.samples.push({ x: e.clientX, y: e.clientY, t: now });
          }
          return;
        }
        if (strokePet(p.stroke)) m.petStart(now, side(e.clientX), true);
        return;
      }
      // hover strokes, fine pointer, over the top half of the body
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      let s = this.hovers.get(m);
      if (!s) this.hovers.set(m, (s = newStroke()));
      const top = e.clientY < this.rect.top + m.footY - (m.y + TOTAL_H * 0.4) * m.H;
      const rev = track(s, e.clientX, now);
      if (!rev || !top) return;
      if (this.opts.play === "full" && s.revs >= 3 && s.speed > TUNE.tickleSpeed) m.tickleOn(now);
      else if (strokePet(s)) m.petStart(now, side(e.clientX), false);
    };

    const cancel = (p: Press) => {
      clearTimeout(p.timer);
      this.presses.delete(p.id);
      unblock();
      p.m.unpress();
      if (p.m.pet?.press) p.m.petEnd(performance.now());
    };

    const up = (e: PointerEvent) => {
      const p = this.presses.get(e.pointerId);
      if (!p || p.m !== m) return;
      const now = performance.now();
      clearTimeout(p.timer);
      this.presses.delete(e.pointerId);
      unblock();
      m.unpress();
      if (!p.touch) world.pointer = { ...world.pointer, down: false };
      if (m.held) {
        m.drop(now, p.touch);
        return;
      }
      if (m.pet?.press) {
        m.pet.press = false;
        m.petEnd(now);
        return;
      }
      if (m.tickle) return;
      if (now - p.t0 <= (p.touch ? 260 : 220) && p.max < (p.touch ? 8 : 6)) m.poke(now, side(p.x0), p.touch);
    };

    const lost = (e: PointerEvent) => {
      const p = this.presses.get(e.pointerId);
      if (!p || p.m !== m) return;
      if (m.held) {
        m.drop(performance.now(), p.touch);
        this.presses.delete(e.pointerId);
        return;
      }
      cancel(p);
    };

    const menu = (e: Event) => e.preventDefault();
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", lost);
    el.addEventListener("lostpointercapture", lost);
    el.addEventListener("contextmenu", menu);
    this.cleanup.push(() => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", lost);
      el.removeEventListener("lostpointercapture", lost);
      el.removeEventListener("contextmenu", menu);
      unblock();
    });
  }

  // -------------------------------------------------------------- marks

  /** The pet reward: one sun sparkle from the top corner nearest the hand, or above the finger on a phone. Drawn over
   *  the members, big enough to see (0.42 H, at least 22 px). */
  spark(m: Member, side: number) {
    const H = m.H;
    const size = Math.max(22, 0.42 * H);
    const rise = 0.5 * H;
    let x = m.homeX + (m.bx + m.x.x) * H + side * BODY_W * 0.44 * H;
    let y = m.footY - (m.y + TOTAL_H) * H - 0.08 * H;
    // inside the stage's air box: the whole rise stays under the copy above
    y = Math.max(y, m.footY - this.opts.air - m.H * TOTAL_H + size / 2 + rise);
    x = clamp(x, 14, this.width - 14);
    sparkle(this.marks, x, y, size, rise, world.reduced);
  }

  // -------------------------------------------------------------- page events (8.9)

  event(e: CrewEvent) {
    if (e.type === "look") return;
    if (!this.opts.events.has(e.type)) return;
    const now = performance.now();
    this.input(now, "event");
    for (const m of this.members) if (m.mode === "asleep" || m.mode === "drowsy") m.wake(now, "input");
    const R = world.reduced;
    const pick = (k: CrewKind) => this.byKind(k) ?? this.members.find((m) => !m.hidden) ?? null;
    // eyes first: the one who answers looks at the work, holds it a beat (140 ms), then its body moves
    const look = this.opts.lookAt();
    const think = (m: Member) => {
      if (look) m.look = { ...m.gazeTo(this.lookRect(look).x, this.lookRect(look).y), until: now + 600 };
      return R ? 0 : 140;
    };
    switch (e.type) {
      case "part-added": {
        if (e.part === "manpower" || e.part === "equipment") {
          const c = pick("counter");
          if (!c) return;
          const rows = e.part === "manpower" ? clamp(e.rows ?? 1, 1, 6) : 1;
          const t0 = think(c);
          this.script(c, t0 + 160 * rows + 1100);
          for (let i = 0; i < rows; i++)
            window.setTimeout(() => {
              c.hop(0.16, { crouchMs: 70, crouchSy: 0.9, takeoff: 1.08 });
              c.look = { gx: (i % 2 ? 0.3 : -0.3) + 0.2, gy: 0.2, until: performance.now() + 200 };
            }, t0 + i * 160);
          window.setTimeout(() => c.setFace("pleased", 900), t0 + 160 * rows + 120);
        } else if (e.part === "delays") {
          const c = pick("chaser");
          if (!c) return;
          const t0 = think(c);
          window.setTimeout(() => {
            if (this.opts.hasDelay()) {
              c.expr = "worried";
              c.setFace("worried", 900);
            } else {
              c.expr = "neutral";
              c.hop(0.2, { crouchMs: 90, crouchSy: 0.88, takeoff: 1.1 });
              c.setFace("happy", 900);
            }
            kick();
          }, t0);
        } else {
          const c = pick("closer");
          if (!c) return;
          const t0 = think(c);
          window.setTimeout(() => {
            // a small nod: sy 0.96, 90 down, 130 up
            if (!R) {
              c.sy.t = 0.96 * c.st.sy;
              c.hold = 0;
              c.sy.x = 0.94 * c.st.sy;
            }
            c.setFace("pleased", 900);
            kick();
          }, t0);
        }
        break;
      }
      case "sent":
        this.sent();
        break;
      case "remind": {
        const c = pick("chaser");
        if (!c) return;
        const dir = look ? (this.lookRect(look).x > c.centre().x ? 1 : -1) : 1;
        const t0 = think(c);
        this.script(c, t0 + 600);
        window.setTimeout(() => c.hop(0.2, { dx: 0.14 * dir, crouchMs: 140, crouchSy: 0.86, takeoff: 1.1 }), t0);
        c.homeAt = now + 3000;
        window.setTimeout(() => {
          c.expr = "worried";
          c.setFace("worried", 600);
        }, 360);
        break;
      }
      case "reminded": {
        const c = pick("chaser");
        if (!c) return;
        c.expr = "neutral";
        this.script(c, 900);
        c.hop(0.2, { crouchMs: 90, crouchSy: 0.88, takeoff: 1.1 });
        c.setFace("happy", 900);
        window.setTimeout(() => void this.lay(c), R ? 0 : 900);
        break;
      }
    }
    kick();
  }

  script(m: Member, ms: number) {
    m.scriptUntil = Math.max(m.scriptUntil, performance.now() + ms);
    m.pet = null;
    m.tickle = null;
  }

  /** Send (8.9, 8.11): one causal beat, about a second. The Closer takes today's unit on its head (in front of it, so
   *  it is clearly carried), crouches, hops and tosses it into the empty slot. The others watch it, eyes on it. The
   *  unit lands and sets, and only then the stomp, the burst, "Sent it." and the others' joy, 80 ms apart. Again in
   *  the same visit: the same laying, no burst, no bubble. */
  sent() {
    const now = performance.now();
    const big = !memory.get("sentBig");
    if (big) memory.set("sentBig");
    const R = world.reduced;
    const { wall, band } = this.opts;
    const closer = this.byKind("closer");
    const rest = this.members.filter((m) => m !== closer && !m.hidden);
    const slot = wall && !wall.isLaid(band, "today") ? wall.slotRect(band) : null;
    const look = this.opts.lookAt();
    const at = slot ? { x: slot.left + slot.width / 2, y: slot.top } : look ? this.lookRect(look) : null;
    for (const m of this.members) {
      if (m.hidden) continue;
      this.script(m, m === closer && slot ? 20000 : 1500);
      m.homeAt = 0;
      m.walk = null;
      m.huffUntil = 0;
      if (m.held) m.drop(now);
    }
    // cause first: the others watch the Closer and the unit, focused, until it lands
    rest.forEach((m) => {
      m.look = closer ? { gx: 0, gy: 0, until: now + 1200, m: closer } : at ? { ...m.gazeTo(at.x, at.y), until: now + 1200 } : null;
      m.setFace("focused", 1200);
    });
    const celebrate = () => {
      if (!closer) return;
      // the effect: their joy, in turn, 80 ms apart
      rest.forEach((m, i) =>
        window.setTimeout(() => {
          if (at) m.look = { ...m.gazeTo(at.x, at.y), until: performance.now() + 900 };
          m.setFace("happy", big ? 1200 : 800);
          m.hop(big ? 0.32 : 0.18, { crouchMs: 60, crouchSy: 0.86, takeoff: 1.12, landSy: 0.86 });
        }, 40 + i * 80),
      );
      window.setTimeout(() => {
        for (const m of rest) m.setFace("pleased", 900);
      }, 1300);
      closer.setFace(big ? "happy" : "pleased", 1200);
      if (!big) return;
      const H = closer.H;
      const cx = closer.homeX + closer.bx * H;
      const cy = closer.footY - 0.6 * H;
      if (this.dirty) this.rect = this.el.getBoundingClientRect();
      // the burst keeps inside the viewport: its reach shrinks on the side that has no room
      const vx = this.rect.left + cx;
      const room = Math.min(vx - 6, innerWidth - 6 - vx);
      const rx = Math.min((BODY_W / 2) * H, room / 1.62);
      burst(this.marks, cx, cy, rx, 0.5 * H, R);
      // the bubble over its head, inside the stage and the viewport
      const minX = Math.max(0, 8 - this.rect.left);
      const maxX = Math.min(this.width, innerWidth - 8 - this.rect.left);
      bubble(this.marks, cx, closer.footY - (TOTAL_H + 0.08) * H, minX, maxX, R);
    };
    if (slot && closer) void this.lay(closer, celebrate);
    else {
      closer?.hop(0.2, { crouchMs: 80, crouchSy: 0.88, takeoff: 1.08, landSy: 0.88, square: true });
      window.setTimeout(celebrate, R ? 0 : 320);
    }
  }

  /** Laying today's unit into the wall (8.11), in about a second. It walks to stand beside the slot if it is not
   *  already there. The unit pops onto its head, drawn in front of it; it sinks a little under the weight, crouches,
   *  hops, and near the top of the hop tosses the unit into the slot, where it lands and sets with a cure squash.
   *  onSet runs on the frame the unit touches; the hop lands square with a stomp right after. */
  async lay(m: Member | null, onSet?: () => void) {
    const { wall, band } = this.opts;
    const finish = () => {
      onSet?.();
      // the outline goes the moment the unit touches (the slot's rect is mid-squash now, so it is not measured)
      delete this.slotGhost.dataset.on;
    };
    if (!wall || wall.isLaid(band, "today")) {
      finish();
      return;
    }
    const r0 = wall.slotRect(band);
    if (!m || world.reduced || !r0) {
      await wall.fill(band);
      m?.setFace("pleased", 900);
      finish();
      return;
    }
    if (this.dirty) {
      this.rect = this.el.getBoundingClientRect();
      this.dirty = false;
    }
    const H = m.H;
    const slotX = r0.left + r0.width / 2 - this.rect.left;
    // it stands right beside the slot, on the course: on its own side, unless a neighbour already stands there
    const spot = (sd: number) => slotX + sd * (r0.width / 2 + (BODY_W / 2) * H + 4);
    const taken = (x: number) => this.members.some((o) => o !== m && !o.hidden && Math.abs(o.homeX + o.bx * o.H - x) < (BODY_W / 2) * (H + o.H) + 0.12 * H);
    const half = (BODY_W / 2) * H;
    const off = (x: number) => x < half || x > this.width - half;
    const bad = (x: number) => taken(x) || off(x);
    let side = m.homeX + m.bx * H >= slotX ? 1 : -1;
    if (bad(spot(side)) && !bad(spot(-side))) side = -side;
    let target = spot(side);
    if (off(target)) target = spot((side = -side));
    const [lo, hi] = this.bounds(m);
    const to = clamp((target - m.homeX) / H, lo - 3, hi + 3);
    this.script(m, 20000);
    m.homeAt = 0;
    // it is already beside the slot when it stands within half a block of the spot: it tosses from where it is
    if (Math.abs(to - m.bx) > 0.5 * BODY_W) await m.walkTo(to);
    const unit = Array.from(document.querySelectorAll<SVGGElement>(`[data-band="${band}"][data-today] [data-slot]`)).find((e) => e.getClientRects().length);
    if (!unit) {
      await wall.fill(band);
      finish();
      return;
    }
    const wait = (ms: number) => new Promise((res) => window.setTimeout(res, ms));
    // the unit on its head, in front of it
    const carry = document.createElement("span");
    carry.className = styles.carry ?? "";
    carry.style.width = `${Math.round(r0.width)}px`;
    carry.style.height = `${Math.round(r0.height)}px`;
    m.el.append(carry);
    carry.animate(
      [
        { transform: "translateX(-50%) scale(0.4)", opacity: 0 },
        { transform: "translateX(-50%) scale(1.1)", opacity: 1, offset: 0.6 },
        { transform: "translateX(-50%) scale(1)", opacity: 1 },
      ],
      { duration: 150, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
    );
    m.load = true;
    m.setFace("focused", 600);
    m.look = { ...m.gazeTo(r0.left + r0.width / 2, r0.top), until: performance.now() + 1400 };
    kick();
    await wait(130);
    m.load = false;
    m.hop(0.4, { crouchMs: 80, crouchSy: 0.84, takeoff: 1.1, landSy: 0.84, landHold: 0.06, square: true, stomp: true });
    // the toss, as it rises
    await wait(80 + 110);
    const r = wall.slotRect(band) ?? r0;
    const c = carry.getBoundingClientRect();
    carry.remove();
    const dx = Math.round(c.left + c.width / 2 - (r.left + r.width / 2));
    const dy = Math.round(c.bottom - r.bottom);
    const T = (x: number, y: number, sx = 1, sy = 1) => `translate(${x}px,${y}px) scale(${sx},${sy})`;
    unit.style.visibility = "visible";
    unit.style.transformOrigin = "50% 100%";
    const D = 360;
    const filled = wall.fill(band);
    const anim = unit.animate(
      [
        { transform: T(dx, dy), opacity: 1, easing: "cubic-bezier(0.2, 0.6, 0.4, 1)" },
        { transform: T(Math.round(dx * 0.4), Math.min(dy, 0) - 16), opacity: 1, offset: 0.4, easing: "cubic-bezier(0.5, 0, 0.9, 0.6)" },
        { transform: T(0, 0), opacity: 1, offset: 0.78 },
        { transform: T(0, 0, 1.08, 0.84), opacity: 1, offset: 0.88 },
        { transform: T(0, 0), opacity: 1 },
      ],
      { duration: D },
    );
    m.look = { ...m.gazeTo(r.left + r.width / 2, r.top), until: performance.now() + 1600 };
    await wait(D * 0.78);
    // it touches
    finish();
    await Promise.race([anim.finished.catch(() => undefined), wait(D * 0.3)]);
    await filled;
    unit.style.visibility = "";
    unit.style.transformOrigin = "";
    this.ghost();
    m.scriptUntil = performance.now() + 900;
    m.homeAt = performance.now() + 2600;
    kick();
  }

  detach() {
    clearTimeout(this.timer);
    clearTimeout(this.forgive);
    this.io.disconnect();
    this.cleanup.forEach((fn) => fn());
    this.marks.remove();
    delete this.el.dataset.live;
    world.stages.delete(this);
  }
}

// ---------------------------------------------------------------- strokes (7)

type Stroke = { dir: number; runStart: number; runT: number; last: number; lastT: number; revs: number; runs: { len: number; t: number; v: number }[]; speed: number };
type Press = { id: number; m: Member; x0: number; y0: number; x: number; y: number; t0: number; touch: boolean; armed: boolean; max: number; stroke: Stroke; timer: number; moved: boolean; ay: number; ax: number };

const newStroke = (): Stroke => ({ dir: 0, runStart: NaN, runT: 0, last: NaN, lastT: 0, revs: 0, runs: [], speed: 0 });

/** Track x direction runs. Returns true when a run just ended in a reversal. */
function track(s: Stroke, x: number, t: number) {
  if (Number.isNaN(s.last)) {
    s.last = s.runStart = x;
    s.lastT = s.runT = t;
    return false;
  }
  const dx = x - s.last;
  if (t - s.lastT > 300) {
    // a pause ends the stroke
    s.runs = [];
    s.revs = 0;
    s.dir = 0;
    s.runStart = x;
    s.runT = t;
  }
  s.last = x;
  s.lastT = t;
  if (Math.abs(dx) < 0.5) return false;
  const d = Math.sign(dx);
  if (s.dir === 0) {
    s.dir = d;
    return false;
  }
  if (d === s.dir) return false;
  // a reversal: close the run
  const len = Math.abs(x - dx - s.runStart);
  const dur = Math.max(1, t - s.runT);
  const v = (len / dur) * 1000;
  s.runs = s.runs.filter((r) => t - r.t < 900);
  s.runs.push({ len, t, v });
  s.revs = s.runs.length;
  s.speed = v;
  s.dir = d;
  s.runStart = x - dx;
  s.runT = t;
  return true;
}

/** Two or more x reversals within 900 ms, each run at least 8 px, at 80 to 600 px/s. */
function strokePet(s: Stroke) {
  const ok = s.runs.filter((r) => r.len >= TUNE.petMinRun && r.v >= TUNE.petMinSpeed && r.v <= TUNE.petMaxSpeed);
  return ok.length >= TUNE.petRuns;
}

// ---------------------------------------------------------------- the API

export function attachStage(el: HTMLElement, opts: StageOptions): StageHandle {
  listen();
  const s = new Stage(el, opts);
  world.stages.add(s);
  kick();
  const pick = (k?: CrewKind) => (k ? s.byKind(k) : null) ?? s.members.find((m) => !m.hidden) ?? null;
  if (process.env.NODE_ENV !== "production") (window as unknown as { __crew?: unknown }).__crew = { world, TUNE };
  return {
    event: (e) => {
      if (e.type === "look") lookAtElement(e.at);
      else s.event(e);
    },
    replay: (g) => {
      const now = performance.now();
      if (now - g.t > 600) return;
      const m = s.byKind(g.kind);
      if (!m) return;
      if (g.up && g.up - g.t <= (g.touch ? 260 : 220)) m.poke(now, g.x > m.centre().x ? 1 : -1, g.touch);
    },
    detach: () => s.detach(),
    measure: () => {
      s.measure();
      kick();
    },
    debug: {
      poke: (k) => {
        const m = pick(k);
        if (m) m.poke(performance.now(), Math.random() < 0.5 ? 1 : -1, false);
      },
      pet: (k, ms = 1600) => {
        const m = pick(k);
        if (!m) return;
        m.petStart(performance.now(), 1, true);
        window.setTimeout(() => {
          if (m.pet) m.pet.press = false;
          m.petEnd(performance.now());
        }, ms);
      },
      tickle: (k) => {
        const m = pick(k);
        if (!m) return;
        const t0 = performance.now();
        const id = window.setInterval(() => {
          m.tickleOn(performance.now());
          if (performance.now() - t0 > 1400) window.clearInterval(id);
        }, 100);
      },
      sleep: () => {
        // the click that asked for it must not wake them again: inputs are ignored for 1.2 s
        const now = performance.now();
        s.graceUntil = now + 1200;
        s.lastInput = now - TUNE.asleep - 4 * TUNE.sleepStagger;
        for (const m of s.members) {
          m.pet = null;
          m.tickle = null;
          m.over = null;
          m.scriptUntil = 0;
        }
        kick();
      },
      wake: () => s.wakeAll("tab"),
      startle: () => {
        s.startle(true);
        window.setTimeout(() => s.startle(false), 700);
      },
      invite: () => {
        const m = pick("closer");
        if (m) s.invite(m, m.centre().x + 100);
      },
      notice: (k) => {
        const m = pick(k);
        const now = performance.now();
        if (!m || m.hidden || m.busy(now) || m.held || m.pet || m.air || m.mode === "asleep") return;
        const r = opts.wall && !opts.wall.isLaid(opts.band, "today") && (k === "closer" || k === "chaser") ? opts.wall.slotRect(opts.band) : null;
        const el = opts.lookAt();
        const p = r ? { x: r.left + r.width / 2, y: r.top } : el ? s.lookRect(el) : null;
        if (!p) return;
        m.blinkNow();
        m.look = { ...m.gazeTo(p.x, p.y), until: now + 1100 };
        m.setFace("huh", 600);
        kick();
      },
      face: (k, e, ms = 4000) => {
        const m = pick(k);
        if (!m) return;
        m.setFace(e, ms);
        kick();
      },
      reset: () => {
        // everyone trots home from wherever they are (off a stack, back from a throw), the slot waits again
        memory.clear();
        const now = performance.now();
        s.greeted = false;
        for (const m of s.members) {
          if (m.held) m.drop(now);
          m.expr = "neutral";
          m.pet = null;
          m.tickle = null;
          m.load = false;
          m.scriptUntil = 0;
          m.huffUntil = 0;
          m.pokes = 0;
          m.walk = null;
          m.homeAt = now;
          if (m.mode !== "awake") m.wake(now, "tab");
        }
        s.lastInput = now;
        s.schedule();
        requestAnimationFrame(() => s.ghost());
        kick();
      },
    },
  };
}

export const crewWorld = { kick, reduced: () => world.reduced, frames: () => world.frames, running: () => world.raf !== 0 };
