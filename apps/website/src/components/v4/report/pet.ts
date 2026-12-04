// The crew in Try it, alive before the crew engine lands (CREW-LIFE.md 4 and 8.9, PAGE.md 3). Omar: "interactive
// like a cute pet video game, allow you to pet them". Every member answers within a frame: eyes follow the pointer,
// a press squashes, a tap hops, a stroke leans and builds to a purr (closed happy eyes, a wobble, one breath), a
// long press on touch purrs too, and the third pet shows each one's own tic. They also answer the report: the
// Chaser slumps while the Delays toggle is off and perks up when it is back, the Counter's eyes tick with each
// change in Manpower. At Send: the hops, the Closer's stomp, the burst and "Sent it.".
//
// The crew package's engine owns all of this once it is live: when the stage carries [data-live], every handler
// here stands down and Try it only emits crewBus events. Transforms and opacity only; nothing loops on its own.
// Reduced motion: no movement, only the end faces.

export type PetMember = "closer" | "counter" | "chaser";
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
  /** two small taps, tipped toward x (the lay, CREW-LIFE.md 8.11) */
  taps: (kind: PetMember) => void;
  destroy: () => void;
};

const EYE_X = 0.09;
const EYE_Y = 0.09;

export function attachPets(
  layer: HTMLElement,
  opts: { lookAt: () => Element | null; reduced: () => boolean; classes: { bubble: string; burst: string } },
): PetHandle {
  const live = () => !!layer.querySelector("[data-crew-stage][data-live]");
  const members: M[] = Array.from(layer.querySelectorAll<HTMLElement>("[data-crew-stage] > [data-kind]"))
    .filter((el) => el.dataset.kind !== "planner")
    .map((el) => ({
      el,
      kind: el.dataset.kind as PetMember,
      eyes: Array.from(el.querySelectorAll<SVGGraphicsElement>("svg circle")),
      gx: 0,
      gy: 0,
      slumped: false,
      happyUntil: 0,
      lean: 0,
      anim: null,
      pets: 0,
      lastPurr: 0,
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
    const gy = m.slumped ? Math.max(m.gy, 0.05) : m.gy;
    return `translate(${m.gx.toFixed(3)}px, ${gy.toFixed(3)}px)`;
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
  const rest = (m: M) => (m.slumped ? "scale(1.05, 0.9) rotate(-2deg)" : `rotate(${m.lean}deg)`);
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
  const purr = (m: M) => {
    const now = performance.now();
    if (now - m.lastPurr < 1600) return;
    m.lastPurr = now;
    happy(m, 1400);
    move(
      m,
      [
        { transform: "rotate(-3deg) scale(1.02, 0.98)", offset: 0.12 },
        { transform: "rotate(3deg) scale(1.02, 0.98)", offset: 0.26 },
        { transform: "rotate(-2.5deg) scale(1.02, 0.98)", offset: 0.4 },
        { transform: "rotate(2deg) scale(1.02, 0.98)", offset: 0.54 },
        { transform: "rotate(-1deg) scale(1.01, 0.99)", offset: 0.66 },
        // one breath, then still
        { transform: "scale(1.035, 0.955)", offset: 0.84 },
      ],
      1300,
      "ease-in-out",
    );
    petted(m, 1400);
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
      // checks a watch that is not there
      m.gx = -0.06;
      m.gy = 0.06;
      paintEyes(m);
      move(m, [{ transform: "rotate(-7deg) scale(1, 0.97)", offset: 0.25 }, { transform: "rotate(-7deg) scale(1, 0.97)", offset: 0.8 }], 1000, "ease-in-out");
      later(1000, () => blink(m));
    } else {
      stomp(m);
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
  const io = new IntersectionObserver(([e]) => (visible = !!e?.isIntersecting), { rootMargin: "120px" });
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
    for (const m of members) if (shown(m)) gazeAt(m, px, py);
  };
  const onMove = (e: PointerEvent) => {
    px = e.clientX;
    py = e.clientY;
    lastMove = performance.now();
    if (!raf) raf = requestAnimationFrame(frame);
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  // with no pointer for 3 s, eyes go back to the phone
  const idle = window.setInterval(() => {
    if (!live() && visible && performance.now() - lastMove > 3000) lookHome();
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
    if (s.dir && dir !== s.dir) s.rev += 1;
    s.dir = dir;
    s.x = x;
    s.last = now;
    // lean into the stroke
    m.lean = dir * 5;
    if (!m.anim || m.anim.playState !== "running") {
      m.el.style.transition = "transform 140ms cubic-bezier(0.22, 1, 0.36, 1)";
      settle(m);
    }
    if (s.rev >= 3 && now - s.t0 < 1600) {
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
    if (!m) return;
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
    if (m && (!m.anim || m.anim.playState !== "running")) move(m, [{ transform: "scale(0.98, 1.03)", offset: 0.4 }], 260, "ease-out");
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
  const burst = (m: M) => {
    const p = at(m);
    const R = p.w * 0.82;
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", opts.classes.burst);
    svg.setAttribute("viewBox", `${-R} ${-R} ${2 * R} ${2 * R}`);
    svg.setAttribute("width", String(2 * R));
    svg.setAttribute("height", String(2 * R));
    svg.style.left = `${p.x - R}px`;
    svg.style.top = `${p.top + p.h * 0.55 - R}px`;
    // sun, coral, deep blue and grey; never light blue (that is today's unit)
    const inks = ["var(--crew-counter)", "var(--color-accent-2)", "var(--crew-closer)", "var(--color-text-3)"];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI + (i / 9) * Math.PI;
      const line = document.createElementNS(ns, "line");
      line.setAttribute("x1", String(Math.cos(a) * R * 0.7));
      line.setAttribute("y1", String(Math.sin(a) * R * 0.7));
      line.setAttribute("x2", String(Math.cos(a) * R * 0.98));
      line.setAttribute("y2", String(Math.sin(a) * R * 0.98));
      line.setAttribute("stroke", inks[i % inks.length]!);
      line.setAttribute("pathLength", "1");
      svg.appendChild(line);
    }
    layer.appendChild(svg);
    const a = svg.animate(
      [
        { opacity: 0, transform: "scale(0.7)" },
        { opacity: 1, transform: "scale(1)", offset: 0.25 },
        { opacity: 1, transform: "scale(1.06)", offset: 0.75 },
        { opacity: 0, transform: "scale(1.1)" },
      ],
      { duration: 1000, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
    a.finished.then(() => svg.remove(), () => svg.remove());
  };
  const bubble = (m: M, text: string) => {
    const p = at(m);
    const b = document.createElement("span");
    b.className = opts.classes.bubble;
    b.textContent = text;
    layer.appendChild(b);
    const lw = layer.getBoundingClientRect().width;
    const bw = b.offsetWidth;
    // beside the Closer, to the right unless that runs off the layer, never over the course's words
    const right = p.x + p.w / 2 + 6 + bw < lw;
    b.dataset.side = right ? "right" : "left";
    b.style.left = `${right ? p.x + p.w * 0.3 : p.x - p.w * 0.3 - bw}px`;
    b.style.top = `${p.top - b.offsetHeight - 16}px`;
    const reduced = opts.reduced();
    const a = b.animate(
      reduced
        ? [{ opacity: 1 }, { opacity: 1 }]
        : [
            { opacity: 0, transform: "scale(0)" },
            { opacity: 1, transform: "scale(1.06)", offset: 0.12 },
            { opacity: 1, transform: "scale(1)", offset: 0.2 },
            { opacity: 1, transform: "scale(1)", offset: 0.9 },
            { opacity: 0, transform: "scale(1)" },
          ],
      { duration: reduced ? 1800 : 1900, easing: "ease-out" },
    );
    a.finished.then(() => b.remove(), () => b.remove());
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
      later(reduced ? 0 : 270, () => {
        stomp(closer);
        happy(closer, 1500);
      });
      later(reduced ? 0 : 520, () => {
        if (!reduced) burst(closer);
        bubble(closer, text);
      });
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
