// The crew in Try it, alive before the crew engine lands (CREW-LIFE.md 4 and 8.9, PAGE.md 3). Omar: "interactive
// like a cute pet video game, allow you to pet them". Every member answers within a frame: eyes follow the pointer,
// a press squashes, a tap hops, a stroke (a mouse drawn across, or a finger rubbed side to side) leans into each
// pass with closed eyes and builds to a purr (a held squish, a wobble, big coral hearts), a long press on touch
// purrs too, and the third pet shows each one's own tic. While in view they breathe (CSS) and blink now and then. They also answer the report: the
// Chaser slumps while the Delays toggle is off and perks up when it is back, the Counter's eyes tick with each
// change in Manpower. At Send: the hops, the Closer's stomp, the burst and "Sent it.".
//
// The crew package's engine owns all of this once it is live: when the stage carries [data-live], every handler
// here stands down and Try it only emits crewBus events. Transforms and opacity only; nothing loops on its own.
// Reduced motion: no movement, only the end faces.

export type PetMember = "closer" | "counter" | "chaser" | "planner";
export type Reaction = "slump" | "perk" | "count" | "nod";

type M = {
  el: HTMLElement;
  kind: PetMember;
  eyes: SVGGraphicsElement[];
  gx: number;
  gy: number;
  /** a mood that holds the eyes and the body until something changes it */
  slumped: boolean;
  /** eyes are closed in a smile until then */
  happyUntil: number;
  /** pupils wide (surprised, curious) until then */
  wideUntil: number;
  /** eyes are held on something (a petted neighbour) until then; the pointer does not move them */
  holdUntil: number;
  /** answered the first hover or near pass already */
  noticed: boolean;
  lean: number;
  anim: Animation | null;
  pets: number;
  lastPurr: number;
  stroke: { x: number; dir: number; rev: number; t0: number; last: number } | null;
  press: { x: number; y: number; t: number; id: number; hold: number; moved: boolean } | null;
};

export type PetHandle = {
  react: (kind: PetMember, what: Reaction) => void;
  /** Send's one celebration (CREW-LIFE.md 8.9): the others hop, the Closer stomps, the burst and "Sent it.". */
  celebrate: (text: string) => void;
  /** a quick happy face, e.g. when a member lands on a unit it laid */
  happy: (kind: PetMember, ms?: number) => void;
  /** two small taps (the lay, CREW-LIFE.md 8.11) */
  taps: (kind: PetMember) => void;
  /** catching something on its head: a squash and wide eyes */
  catchIt: (kind: PetMember) => void;
  /** a lean held until the next movement, -1 left, 1 right */
  lean: (kind: PetMember, dir: number) => void;
  stomp: (kind: PetMember) => void;
  /** the jump onto today's unit: up, held, down hard with a squash; `ms` long, landing at 0.7 */
  jumpOn: (kind: PetMember, ms: number) => void;
  /** turns to the phone, eyes wide: everything is in, Send is next */
  ready: (kind: PetMember) => void;
  /** a pet from the keyboard: the purr (or a hop while one is playing) */
  pet: (kind: PetMember) => void;
  destroy: () => void;
};

const EYE_X = 0.09;
const EYE_Y = 0.09;

export function attachPets(
  layer: HTMLElement,
  opts: {
    lookAt: () => Element | null;
    /** marks never draw over this (the phone) */
    avoid?: () => Element | null;
    reduced: () => boolean;
    classes: { bubble: string; burst: string; heart: string };
  },
): PetHandle {
  const live = () => !!layer.querySelector("[data-crew-stage][data-live]");
  const members: M[] = Array.from(layer.querySelectorAll<HTMLElement>("[data-crew-stage] > [data-kind]")).map((el) => ({
      el,
      kind: el.dataset.kind as PetMember,
      eyes: Array.from(el.querySelectorAll<SVGGraphicsElement>("svg circle")),
      gx: 0,
      gy: 0,
      slumped: false,
      happyUntil: 0,
      wideUntil: 0,
      holdUntil: 0,
      noticed: false,
      lean: 0,
      anim: null,
      pets: 0,
      lastPurr: -1e9,
      stroke: null,
      press: null,
    }));
  for (const m of members)
    for (const e of m.eyes) {
      e.style.transformBox = "fill-box";
      e.style.transformOrigin = "50% 50%";
    }
  const byKind = (k: PetMember) => members.find((m) => m.kind === k);
  const shown = (m: M) => m.el.getClientRects().length > 0;
  const timers = new Set<number>();
  const later = (ms: number, fn: () => void) => {
    const t = window.setTimeout(() => {
      timers.delete(t);
      fn();
    }, ms);
    timers.add(t);
  };

  // ---- the face: pupils follow a point; a smile is the pupils raised and pressed flat (closed, happy eyes) ----
  const eyeTransform = (m: M, now = performance.now()) => {
    if (m.happyUntil > now) return `translate(0px, 0.03px) scale(1.55, 0.3)`;
    // slumped: eyes down and away from the phone, half shut
    if (m.slumped) return `translate(-0.07px, 0.1px) scale(1, 0.62)`;
    const wide = m.wideUntil > now ? " scale(1.38)" : "";
    return `translate(${m.gx.toFixed(3)}px, ${m.gy.toFixed(3)}px)${wide}`;
  };
  const paintEyes = (m: M) => {
    const t = eyeTransform(m);
    for (const e of m.eyes) e.style.transform = t;
  };
  const gazeAt = (m: M, x: number, y: number) => {
    const r = m.el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height * 0.45;
    const dx = x - cx;
    const dy = y - cy;
    const d = Math.max(Math.hypot(dx, dy), 60);
    m.gx = (EYE_X * dx) / d;
    m.gy = (EYE_Y * dy) / d;
    paintEyes(m);
  };
  const blink = (m: M) => {
    if (opts.reduced() || m.happyUntil > performance.now()) return;
    const t = eyeTransform(m);
    for (const e of m.eyes)
      e.animate([{ transform: t }, { transform: `${t} scale(1, 0.08)`, offset: 0.45 }, { transform: t }], { duration: 150, easing: "ease-in-out" });
  };
  const happy = (m: M, ms = 900) => {
    m.happyUntil = performance.now() + ms;
    for (const e of m.eyes) e.style.transition = "transform 120ms cubic-bezier(0.22, 1, 0.36, 1)";
    paintEyes(m);
    later(ms + 20, () => {
      paintEyes(m);
      later(200, () => m.eyes.forEach((e) => (e.style.transition = "")));
    });
  };

  // ---- the body: one WAAPI animation on `transform` at a time, about the foot; `translate` is Try it's ----
  const rest = (m: M) => (m.slumped ? "translateX(-6%) scale(1.1, 0.82) rotate(-5deg)" : `rotate(${m.lean}deg)`);
  const move = (m: M, frames: Keyframe[], duration: number, easing = "linear") => {
    if (opts.reduced()) return;
    m.anim?.cancel();
    const base = rest(m);
    m.anim = m.el.animate([{ transform: base }, ...frames, { transform: base }], { duration, easing });
  };
  const settle = (m: M) => {
    m.el.style.transform = rest(m);
  };

  const squash = (m: M) =>
    move(
      m,
      [
        { transform: "scale(1.12, 0.84)", offset: 0.18 },
        { transform: "scale(0.95, 1.07)", offset: 0.5 },
        { transform: "scale(1.02, 0.98)", offset: 0.76 },
      ],
      440,
    );
  const hop = (m: M, h = 0.32) =>
    move(
      m,
      [
        { transform: "scale(1.08, 0.9)", offset: 0.14, easing: "cubic-bezier(0.2, 0.6, 0.35, 1)" },
        { transform: `translateY(-${h * 100}%) scale(0.96, 1.05)`, offset: 0.46, easing: "cubic-bezier(0.55, 0, 0.8, 0.35)" },
        { transform: "scale(1.1, 0.88)", offset: 0.74 },
        { transform: "scale(0.98, 1.02)", offset: 0.88 },
      ],
      560,
    );
  const stomp = (m: M) =>
    move(
      m,
      [
        { transform: "scale(1.06, 0.94)", offset: 0.12 },
        { transform: "translateY(-18%) scale(0.97, 1.04)", offset: 0.4, easing: "cubic-bezier(0.55, 0, 0.8, 0.35)" },
        { transform: "scale(1.12, 0.92)", offset: 0.58 },
        { transform: "scale(1.12, 0.92)", offset: 0.68 },
        { transform: "scale(0.99, 1.01)", offset: 0.86 },
      ],
      620,
    );
  /** A coral heart with an ink edge that pops from the member's head, drifts up and away and fades: the purr,
   *  readable from a metre away. `dir` fans it left (-1), up (0) or right (1); `small` for a single stroke. Kept
   *  clear of the phone. */
  const heart = (m: M, dir = 0, small = false) => {
    if (opts.reduced()) return;
    const p = at(m);
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", opts.classes.heart);
    svg.setAttribute("viewBox", "-1 -1 18 18");
    svg.setAttribute("aria-hidden", "true");
    if (small) svg.dataset.small = "";
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M8 14.6 2.1 8.8A3.6 3.6 0 0 1 8 3.9a3.6 3.6 0 0 1 5.9 4.9Z");
    svg.appendChild(path);
    layer.appendChild(svg);
    const size = svg.getBoundingClientRect().width || 30;
    let x = p.x + dir * p.w * 0.28 - size / 2;
    const y = p.top - size * 0.55;
    // never over the phone: slide right of its edge
    const av = opts.avoid?.()?.getBoundingClientRect();
    const l = layer.getBoundingClientRect();
    if (av && av.width) {
      const right = av.right - l.left + 6;
      const left = av.left - l.left - 6;
      if (x < right + size * 0.3 && x + size > left && p.top + l.top < av.bottom) x = right + size * 0.3 + Math.max(0, dir) * size;
    }
    svg.style.left = `${x}px`;
    svg.style.top = `${y}px`;
    const dx = dir * size * 0.8;
    const rise = small ? size * 0.9 : size * 1.6;
    svg
      .animate(
        [
          { transform: "translate(0, 6px) scale(0.2) rotate(0deg)", opacity: 0 },
          { transform: `translate(${dx * 0.3}px, -${rise * 0.2}px) scale(1.25) rotate(${dir * 8}deg)`, opacity: 1, offset: 0.18 },
          { transform: `translate(${dx * 0.55}px, -${rise * 0.45}px) scale(1) rotate(${dir * 4}deg)`, opacity: 1, offset: 0.4 },
          { transform: `translate(${dx * 0.8}px, -${rise * 0.75}px) scale(1.05) rotate(${-dir * 4}deg)`, opacity: 1, offset: 0.8 },
          { transform: `translate(${dx}px, -${rise}px) scale(0.9) rotate(0deg)`, opacity: 0 },
        ],
        { duration: small ? 1000 : 1900, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      )
      .finished.then(
        () => svg.remove(),
        () => svg.remove(),
      );
  };
  /** The others turn to look at a member being pet, and hold the look for a moment. */
  const glance = (m: M) => {
    const r = m.el.getBoundingClientRect();
    const now = performance.now();
    for (const o of members) {
      if (o === m || !shown(o)) continue;
      gazeAt(o, r.left + r.width / 2, r.top + r.height * 0.4);
      o.holdUntil = now + 1500;
    }
  };
  const purr = (m: M) => {
    const now = performance.now();
    if (now - m.lastPurr < 1600) return false;
    m.lastPurr = now;
    happy(m, 1900);
    heart(m, 0);
    later(220, () => heart(m, -1));
    later(440, () => heart(m, 1));
    glance(m);
    move(
      m,
      [
        // a squish held like a cat leaning into a hand, then a happy wobble back up
        { transform: "scale(1.24, 0.74)", offset: 0.12, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        { transform: "scale(1.2, 0.78)", offset: 0.38 },
        { transform: "rotate(-5deg) scale(0.96, 1.08)", offset: 0.5 },
        { transform: "rotate(4.5deg) scale(1.05, 0.95)", offset: 0.64 },
        { transform: "rotate(-3deg) scale(0.98, 1.03)", offset: 0.78 },
        { transform: "rotate(1.5deg) scale(1.01, 0.99)", offset: 0.9 },
      ],
      1700,
      "ease-in-out",
    );
    petted(m, 1750);
    return true;
  };
  /** The first hover or near pass: eyes go wide and turn to the pointer, a small lean toward it. */
  const notice = (m: M, x: number) => {
    if (m.noticed || m.happyUntil > performance.now()) return;
    m.noticed = true;
    m.wideUntil = performance.now() + 700;
    for (const e of m.eyes) e.style.transition = "transform 120ms cubic-bezier(0.22, 1, 0.36, 1)";
    paintEyes(m);
    later(720, () => {
      paintEyes(m);
      later(200, () => m.eyes.forEach((e) => (e.style.transition = "")));
    });
    const r = m.el.getBoundingClientRect();
    const dir = Math.sign(x - (r.left + r.width / 2)) || 1;
    if (!m.anim || m.anim.playState !== "running")
      move(m, [{ transform: `rotate(${dir * 4}deg) scale(0.97, 1.05)`, offset: 0.35 }, { transform: `rotate(${dir * 2}deg)`, offset: 0.7 }], 640, "ease-out");
  };

  /** Each member's own tic, shown on every third pet. */
  const tic = (m: M) => {
    if (opts.reduced()) return;
    if (m.kind === "counter") {
      // counts its own eyes: left, right, left, a nod at each
      [-1, 1, -1, 0].forEach((s, i) =>
        later(i * 220, () => {
          m.gx = s * EYE_X;
          m.gy = 0.03;
          paintEyes(m);
          if (s) move(m, [{ transform: "scale(1.02, 0.96)", offset: 0.5 }], 200);
        }),
      );
    } else if (m.kind === "chaser") {
      // taps a watch that is not there, three times, eyes on it
      m.gx = -0.07;
      m.gy = 0.07;
      m.holdUntil = performance.now() + 1100;
      paintEyes(m);
      move(
        m,
        [
          { transform: "rotate(-8deg) scale(1, 0.97)", offset: 0.15 },
          { transform: "rotate(-8deg) scale(1.03, 0.93)", offset: 0.3 },
          { transform: "rotate(-8deg) scale(1, 0.97)", offset: 0.42 },
          { transform: "rotate(-8deg) scale(1.03, 0.93)", offset: 0.56 },
          { transform: "rotate(-8deg) scale(1, 0.97)", offset: 0.68 },
          { transform: "rotate(-8deg) scale(1.03, 0.93)", offset: 0.8 },
        ],
        1100,
        "ease-in-out",
      );
      later(1100, () => blink(m));
    } else if (m.kind === "planner") {
      // a slow, contented double blink, settling lower
      blink(m);
      later(380, () => blink(m));
      move(m, [{ transform: "scale(1.06, 0.92)", offset: 0.5 }], 900, "ease-in-out");
    } else {
      // the Closer salutes: a sharp tip back, held, and a nod
      happy(m, 900);
      move(
        m,
        [
          { transform: "rotate(7deg) scale(0.97, 1.05)", offset: 0.2, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
          { transform: "rotate(7deg) scale(0.97, 1.05)", offset: 0.65 },
          { transform: "rotate(-2deg) scale(1.04, 0.95)", offset: 0.82 },
        ],
        900,
      );
    }
  };
  const petted = (m: M, after: number) => {
    m.pets += 1;
    if (m.pets % 3 === 0) later(after, () => tic(m));
  };

  // ---- input ----
  let px = -1;
  let py = -1;
  let lastMove = 0;
  let raf = 0;
  let visible = false;
  const io = new IntersectionObserver(
    ([e]) => {
      visible = !!e?.isIntersecting;
      // the breathing (CSS) runs only while the stage is in view
      if (visible) layer.dataset.awake = "";
      else delete layer.dataset.awake;
    },
    { rootMargin: "120px" },
  );
  io.observe(layer);

  const lookHome = () => {
    const t = opts.lookAt();
    if (!t) return;
    const r = t.getBoundingClientRect();
    for (const m of members) if (shown(m)) gazeAt(m, r.left + r.width / 2, r.top + r.height * 0.4);
  };
  const frame = () => {
    raf = 0;
    if (live() || !visible) return;
    const now = performance.now();
    for (const m of members) {
      if (!shown(m) || m.holdUntil > now) continue;
      gazeAt(m, px, py);
      if (!m.noticed && !opts.reduced()) {
        const r = m.el.getBoundingClientRect();
        if (Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2)) < r.width * 0.75) notice(m, px);
      }
    }
  };
  const onMove = (e: PointerEvent) => {
    px = e.clientX;
    py = e.clientY;
    lastMove = performance.now();
    idleDone = false;
    if (!raf) raf = requestAnimationFrame(frame);
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  // With no pointer for 3 s, eyes go back to the phone. Now and then a member blinks. After 8 s with no input, one
  // member does one small thing (a stretch and a yawn, or a peek at the phone), and another 9 s later the next one.
  let idleDone = false;
  let idleTurn = 0;
  let lastIdle = 0;
  const idle = window.setInterval(() => {
    if (live() || !visible) return;
    const now = performance.now();
    const quiet = now - lastMove;
    if (quiet > 3000) lookHome();
    if (!opts.reduced())
      for (const m of members) if (shown(m) && !m.slumped && m.happyUntil < now && Math.random() < 0.16) blink(m);
    if (idleDone && now - lastIdle > 9000) idleDone = false;
    if (quiet > 8000 && !idleDone && !opts.reduced()) {
      idleDone = true;
      lastIdle = now;
      const pool = members.filter(shown);
      const m = pool[idleTurn++ % Math.max(1, pool.length)];
      if (!m || m.slumped) return;
      if (idleTurn % 2) {
        move(m, [{ transform: "scale(0.94, 1.1)", offset: 0.35 }, { transform: "scale(0.94, 1.1)", offset: 0.6 }, { transform: "scale(1.06, 0.93)", offset: 0.8 }], 1400, "ease-in-out");
        later(500, () => blink(m));
      } else {
        const t = opts.lookAt();
        const r = t?.getBoundingClientRect();
        const me = m.el.getBoundingClientRect();
        const dir = r ? Math.sign(r.left + r.width / 2 - (me.left + me.width / 2)) || -1 : -1;
        move(m, [{ transform: `rotate(${dir * 7}deg) translateY(-6%)`, offset: 0.3 }, { transform: `rotate(${dir * 7}deg) translateY(-6%)`, offset: 0.75 }], 1500, "ease-in-out");
      }
    }
  }, 1000);
  lookHome();

  const memberOf = (e: Event) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>("[data-crew-stage] > [data-kind]");
    return el ? members.find((m) => m.el === el) : undefined;
  };

  const strokeAt = (m: M, x: number) => {
    const now = performance.now();
    const s = m.stroke;
    if (!s || now - s.last > 400) {
      m.stroke = { x, dir: 0, rev: 0, t0: now, last: now };
      return;
    }
    const dx = x - s.x;
    if (Math.abs(dx) < 3) return;
    const dir = Math.sign(dx);
    if (s.dir && dir !== s.dir) {
      s.rev += 1;
      // each pass reads: eyes shut in a smile, and on the second a small heart
      happy(m, 520);
      if (s.rev === 2) heart(m, dir, true);
    }
    s.dir = dir;
    s.x = x;
    s.last = now;
    // lean into the stroke
    m.lean = dir * 7;
    if (!m.anim || m.anim.playState !== "running") {
      m.el.style.transition = "transform 140ms cubic-bezier(0.22, 1, 0.36, 1)";
      settle(m);
    }
    if (s.rev >= 3 && now - s.t0 < 2000) {
      m.stroke = null;
      m.lean = 0;
      settle(m);
      purr(m);
    }
  };
  const endStroke = (m: M) => {
    m.stroke = null;
    if (m.lean) {
      m.lean = 0;
      settle(m);
    }
  };

  const onDown = (e: PointerEvent) => {
    if (live()) return;
    const m = memberOf(e);
    lastMove = performance.now();
    idleDone = false;
    if (!m) return;
    m.noticed = true;
    m.press = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId, hold: 0, moved: false };
    if (opts.reduced()) return;
    squash(m);
    blink(m);
    if (e.pointerType !== "mouse") {
      m.press.hold = window.setTimeout(() => {
        if (m.press && !m.press.moved) {
          m.press = null;
          purr(m);
        }
      }, 480);
    }
  };
  const onUp = (e: PointerEvent) => {
    for (const m of members) {
      const p = m.press;
      if (!p || p.id !== e.pointerId) continue;
      window.clearTimeout(p.hold);
      m.press = null;
      if (live()) continue;
      if (!p.moved && performance.now() - p.t < 420) {
        if (opts.reduced()) happy(m, 900);
        else {
          hop(m);
          happy(m, 800);
          glance(m);
        }
        petted(m, 700);
      }
      endStroke(m);
    }
  };
  const onLayerMove = (e: PointerEvent) => {
    if (live()) return;
    const m = memberOf(e);
    for (const o of members) {
      const p = o.press;
      if (p && p.id === e.pointerId && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 8) {
        p.moved = true;
        window.clearTimeout(p.hold);
      }
    }
    if (!m) return;
    // a stroke: hovering with a fine pointer, or a finger drawn across
    if (e.pointerType === "mouse" ? e.buttons === 0 || !!m.press : !!m.press) strokeAt(m, e.clientX);
  };
  const onLeave = (e: PointerEvent) => {
    const m = memberOf(e);
    if (m) endStroke(m);
  };
  const onEnter = (e: PointerEvent) => {
    if (live() || e.pointerType !== "mouse" || opts.reduced()) return;
    const m = memberOf(e);
    if (!m) return;
    if (!m.noticed) notice(m, e.clientX);
    else if (!m.anim || m.anim.playState !== "running") move(m, [{ transform: "scale(0.97, 1.04)", offset: 0.4 }], 280, "ease-out");
  };
  layer.addEventListener("pointerdown", onDown);
  window.addEventListener("pointerup", onUp, { passive: true });
  window.addEventListener("pointercancel", onUp, { passive: true });
  layer.addEventListener("pointermove", onLayerMove, { passive: true });
  layer.addEventListener("pointerout", onLeave, { passive: true });
  layer.addEventListener("pointerover", onEnter, { passive: true });

  // ---- marks: the burst and the bubble, in the crew layer ----
  const at = (m: M) => {
    const l = layer.getBoundingClientRect();
    const r = m.el.getBoundingClientRect();
    return { x: r.left - l.left + r.width / 2, top: r.top - l.top, h: r.height, w: r.width, right: r.right };
  };
  /** "Sent it.": a speech bubble above the member, kept inside the layer, its tail pointing at the member; the burst
   *  radiates from behind the bubble (never over it) and fades out with it, about 1.7 s. */
  const sentIt = (m: M, text: string) => {
    const reduced = opts.reduced();
    const p = at(m);
    const lw = layer.getBoundingClientRect().width;
    const b = document.createElement("span");
    b.className = opts.classes.bubble;
    b.textContent = text;
    layer.appendChild(b);
    const bw = b.offsetWidth;
    const bh = b.offsetHeight;
    const R = Math.max(bw, 60) * 0.78;
    // centre over the member, nudged so the bubble and its burst stay inside the layer
    const cx = Math.min(Math.max(p.x + p.w * 0.15, R + 2), lw - R - 2);
    const top = p.top - bh - 18;
    const left = cx - bw / 2;
    b.style.left = `${left}px`;
    b.style.top = `${top}px`;
    b.style.setProperty("--tail-x", `${Math.min(Math.max(p.x - left, 14), bw - 14)}px`);
    const DUR = 1700;
    b.animate(
      reduced
        ? [{ opacity: 1 }, { opacity: 1, offset: 0.9 }, { opacity: 0 }]
        : [
            { opacity: 0, transform: "scale(0.4)" },
            { opacity: 1, transform: "scale(1.06)", offset: 0.1 },
            { opacity: 1, transform: "scale(1)", offset: 0.18 },
            { opacity: 1, transform: "scale(1)", offset: 0.86 },
            { opacity: 0, transform: "scale(0.96)" },
          ],
      { duration: DUR, easing: "ease-out" },
    ).finished.then(
      () => b.remove(),
      () => b.remove(),
    );
    later(DUR + 60, () => b.remove());
    if (reduced) return;
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", opts.classes.burst);
    svg.setAttribute("viewBox", `${-R} ${-R} ${2 * R} ${2 * R}`);
    svg.setAttribute("width", String(2 * R));
    svg.setAttribute("height", String(2 * R));
    svg.style.left = `${cx - R}px`;
    svg.style.top = `${top + bh / 2 - R}px`;
    // sun, coral, deep blue and grey; never light blue (that is today's unit). Lines start outside the bubble.
    const inks = ["var(--crew-counter)", "var(--color-accent-2)", "var(--crew-closer)", "var(--color-text-3)"];
    const rx = bw / 2 + 8;
    const ry = bh / 2 + 8;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.26;
      const ex = Math.cos(a);
      const ey = Math.sin(a);
      // where the ray leaves the bubble's ellipse, then out toward R
      const k = 1 / Math.hypot(ex / rx, ey / ry);
      const line = document.createElementNS(ns, "line");
      line.setAttribute("x1", String(ex * k));
      line.setAttribute("y1", String(ey * k));
      line.setAttribute("x2", String(ex * Math.min(R - 2, k + 14)));
      line.setAttribute("y2", String(ey * Math.min(R - 2, k + 14)));
      line.setAttribute("stroke", inks[i % inks.length]!);
      svg.appendChild(line);
    }
    layer.insertBefore(svg, b);
    svg
      .animate(
        [
          { opacity: 0, transform: "scale(0.8)" },
          { opacity: 1, transform: "scale(1)", offset: 0.14 },
          { opacity: 1, transform: "scale(1.04)", offset: 0.6 },
          { opacity: 0, transform: "scale(1.1)" },
        ],
        { duration: DUR - 200, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      )
      .finished.then(
        () => svg.remove(),
        () => svg.remove(),
      );
    later(DUR, () => svg.remove());
  };

  const handle: PetHandle = {
    react(kind, what) {
      if (live()) return;
      const m = byKind(kind);
      if (!m) return;
      if (what === "slump") {
        if (m.slumped) return;
        m.slumped = true;
        m.el.style.transition = "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)";
        settle(m);
        paintEyes(m);
      } else if (what === "perk") {
        const was = m.slumped;
        m.slumped = false;
        settle(m);
        if (was) {
          hop(m, 0.22);
          happy(m, 700);
        }
      } else if (what === "count") {
        if (opts.reduced()) return;
        const t = eyeTransform(m);
        for (const e of m.eyes)
          e.animate([{ transform: t }, { transform: `translate(${m.gx.toFixed(3)}px, 0.075px)`, offset: 0.4 }, { transform: t }], { duration: 260, easing: "ease-out" });
        move(m, [{ transform: "scale(1.02, 0.96)", offset: 0.4 }], 240, "ease-out");
      } else {
        move(m, [{ transform: "scale(1.01, 0.96)", offset: 0.4 }], 260, "ease-out");
      }
    },
    celebrate(text) {
      if (live()) return;
      const closer = byKind("closer");
      const rest = members.filter((m) => m !== closer && shown(m));
      rest.forEach((m, i) =>
        later(i * 90, () => {
          if (!opts.reduced()) hop(m, 0.32);
          happy(m, 1700);
        }),
      );
      if (!closer || !shown(closer)) return;
      const reduced = opts.reduced();
      later(reduced ? 0 : 120, () => {
        if (!reduced) hop(closer, 0.36);
        happy(closer, 1600);
      });
      later(reduced ? 0 : 200, () => sentIt(closer, text));
    },
    happy(kind, ms) {
      if (live()) return;
      const m = byKind(kind);
      if (m) happy(m, ms);
    },
    taps(kind) {
      if (live()) return;
      const m = byKind(kind);
      if (!m) return;
      move(
        m,
        [
          { transform: "scale(1.03, 0.97)", offset: 0.2 },
          { transform: "none", offset: 0.4 },
          { transform: "scale(1.03, 0.97)", offset: 0.65 },
        ],
        360,
      );
    },
    catchIt(kind) {
      if (live()) return;
      const m = byKind(kind);
      if (!m) return;
      m.wideUntil = performance.now() + 500;
      paintEyes(m);
      later(520, () => paintEyes(m));
      move(m, [{ transform: "scale(1.12, 0.84)", offset: 0.3 }, { transform: "scale(0.97, 1.04)", offset: 0.7 }], 300, "ease-out");
    },
    lean(kind, dir) {
      if (live()) return;
      const m = byKind(kind);
      if (!m || opts.reduced()) return;
      move(m, [{ transform: `rotate(${dir * 9}deg) translateX(${dir * 4}%)`, offset: 0.5 }, { transform: `rotate(${dir * 9}deg) translateX(${dir * 4}%)`, offset: 0.8 }], 520, "ease-in-out");
    },
    stomp(kind) {
      if (live()) return;
      const m = byKind(kind);
      if (m) stomp(m);
    },
    jumpOn(kind, ms) {
      if (live()) return;
      const m = byKind(kind);
      if (!m) return;
      m.wideUntil = performance.now() + ms * 0.6;
      paintEyes(m);
      later(ms * 0.62, () => paintEyes(m));
      move(
        m,
        [
          { transform: "scale(1.1, 0.88)", offset: 0.1, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" },
          { transform: "translateY(-62%) scale(0.95, 1.06)", offset: 0.38 },
          { transform: "translateY(-64%) scale(0.97, 1.04)", offset: 0.46, easing: "cubic-bezier(0.6, 0, 0.9, 0.4)" },
          { transform: "scale(1.2, 0.8)", offset: 0.7 },
          { transform: "scale(1.18, 0.82)", offset: 0.8 },
          { transform: "scale(0.98, 1.02)", offset: 0.92 },
        ],
        ms,
      );
    },
    ready(kind) {
      if (live()) return;
      const m = byKind(kind);
      if (!m || !shown(m)) return;
      const t = opts.lookAt();
      if (t) {
        const r = t.getBoundingClientRect();
        gazeAt(m, r.left + r.width / 2, r.bottom - 40);
        m.holdUntil = performance.now() + 1400;
      }
      m.wideUntil = performance.now() + 900;
      paintEyes(m);
      later(920, () => paintEyes(m));
      const me = m.el.getBoundingClientRect();
      const r = t?.getBoundingClientRect();
      const dir = r ? Math.sign(r.left + r.width / 2 - (me.left + me.width / 2)) || -1 : -1;
      move(m, [{ transform: `rotate(${dir * 8}deg) scale(0.97, 1.04)`, offset: 0.25 }, { transform: `rotate(${dir * 8}deg) scale(0.97, 1.04)`, offset: 0.75 }], 1100, "ease-in-out");
    },
    pet(kind) {
      if (live()) return;
      const m = byKind(kind);
      if (!m) return;
      m.noticed = true;
      if (opts.reduced()) return happy(m, 900);
      if (!purr(m)) {
        hop(m);
        happy(m, 800);
      }
    },
    destroy() {
      cancelAnimationFrame(raf);
      window.clearInterval(idle);
      timers.forEach((t) => window.clearTimeout(t));
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      layer.removeEventListener("pointerdown", onDown);
      layer.removeEventListener("pointermove", onLayerMove);
      layer.removeEventListener("pointerout", onLeave);
      layer.removeEventListener("pointerover", onEnter);
      for (const m of members) {
        m.anim?.cancel();
        m.el.style.transform = "";
        m.el.style.transition = "";
      }
    },
  };
  return handle;
}
