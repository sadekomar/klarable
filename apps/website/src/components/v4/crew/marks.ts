// Marks (CREW-LIFE.md 5.1, 8.3, 8.9): the sun sparkle (the pet reward), the Send burst and the "Sent it." bubble.
// HTML elements from one pool of 8 per page, animated with WAAPI on transform and opacity only. No filters, blur or
// shadows. Each stage has a marks layer behind its members; a mark is moved into it when used.
import styles from "./crew.module.css";

const SVGNS = "http://www.w3.org/2000/svg";
const POOL_MAX = 8;
const pool: HTMLElement[] = [];
const busy = new Set<HTMLElement>();

function take(): HTMLElement | null {
  let el = pool.find((e) => !busy.has(e));
  if (!el) {
    if (pool.length >= POOL_MAX) return null;
    el = document.createElement("span");
    pool.push(el);
  }
  busy.add(el);
  el.className = styles.mark ?? "";
  el.removeAttribute("style");
  el.replaceChildren();
  return el;
}
function release(el: HTMLElement) {
  busy.delete(el);
  el.remove();
}

const svg = (w: number, h: number, vb: string) => {
  const s = document.createElementNS(SVGNS, "svg");
  s.setAttribute("width", String(w));
  s.setAttribute("height", String(h));
  s.setAttribute("viewBox", vb);
  s.setAttribute("aria-hidden", "true");
  return s;
};

/** The live site's four-point star (components/v2/props.tsx, Prop kind="sparkle"), sun-300, size px, over the
 *  members. Pops in (a little past full size, a quarter turn), rises rise px over 1100 ms and fades in the last 300;
 *  with reduced motion it shows still and goes. */
export function sparkle(layer: HTMLElement, x: number, y: number, size: number, rise: number, still: boolean) {
  const el = take();
  if (!el) return;
  const s = svg(size, size, "0 0 40 40");
  const p = document.createElementNS(SVGNS, "path");
  p.setAttribute("d", "M20 2c1.6 9 3.2 13.6 18 18-14.8 4.4-16.4 9-18 18-1.6-9-3.2-13.6-18-18C16.8 15.6 18.4 11 20 2Z");
  p.setAttribute("fill", "var(--crew-sparkle)");
  s.append(p);
  el.append(s);
  el.style.zIndex = "20";
  layer.append(el);
  const at = (dy: number) => `translate(${Math.round(x - size / 2)}px,${Math.round(y - size / 2 - dy)}px)`;
  const a = still
    ? el.animate([{ transform: at(0), opacity: 1 }, { transform: at(0), opacity: 1 }], { duration: 1100 })
    : el.animate(
        [
          { transform: `${at(0)} scale(0.3) rotate(-45deg)`, opacity: 0 },
          { transform: `${at(rise * 0.14)} scale(1.18) rotate(0deg)`, opacity: 1, offset: 0.16 },
          { transform: `${at(rise * 0.24)} scale(1)`, opacity: 1, offset: 0.26 },
          { transform: `${at(rise * 0.72)} scale(1)`, opacity: 1, offset: 0.72 },
          { transform: `${at(rise)} scale(0.85)`, opacity: 0 },
        ],
        { duration: 1100, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
  a.onfinish = a.oncancel = () => release(el);
}

/** The burst behind the Closer: strokes in sun, coral, deep blue and text-3 (never light blue), drawn out over 240,
 *  gone by 700. (cx, cy) is the block's centre; rx, ry its half size. */
export function burst(layer: HTMLElement, cx: number, cy: number, rx: number, ry: number, still: boolean) {
  const el = take();
  if (!el) return;
  const pad = 0.6;
  const W = rx * 2 * (1 + pad) + 20;
  const H = ry * 2 * (1 + pad) + 20;
  const s = svg(W, H, `${-W / 2} ${-H / 2} ${W} ${H}`);
  s.classList.add(styles.burst ?? "");
  const colours = ["var(--crew-counter)", "var(--crew-chaser)", "var(--crew-closer)", "var(--color-text-3)"];
  const n = 9;
  for (let i = 0; i < n; i++) {
    const a = Math.PI * (1.06 + (i * 0.88) / (n - 1));
    const c = Math.cos(a);
    const sn = Math.sin(a);
    const l = document.createElementNS(SVGNS, "line");
    l.setAttribute("x1", (c * rx * 1.28).toFixed(1));
    l.setAttribute("y1", (sn * ry * 1.5).toFixed(1));
    l.setAttribute("x2", (c * (rx * 1.28 + rx * 0.26)).toFixed(1));
    l.setAttribute("y2", (sn * (ry * 1.5 + ry * 0.36)).toFixed(1));
    l.setAttribute("pathLength", "1");
    l.setAttribute("stroke", colours[i % 4]!);
    l.setAttribute("stroke-width", String(Math.max(2, rx * 0.045).toFixed(1)));
    l.setAttribute("stroke-linecap", "round");
    s.append(l);
  }
  el.append(s);
  layer.append(el);
  el.style.transform = `translate(${Math.round(cx - W / 2)}px,${Math.round(cy - H / 2)}px)`;
  if (still) {
    s.setAttribute("data-go", "");
    const a = el.animate([{ opacity: 1 }, { opacity: 1 }], { duration: 1600 });
    a.onfinish = a.oncancel = () => release(el);
    return;
  }
  // next frame, so the dash animation starts from undrawn
  requestAnimationFrame(() => s.setAttribute("data-go", ""));
  const a = el.animate([{ opacity: 1 }, { opacity: 1, offset: 0.64 }, { opacity: 0 }], { duration: 700, easing: "linear" });
  a.onfinish = a.oncancel = () => release(el);
}

/** "Sent it." (COPY.md 5, T5), the crew's one line, over the Closer's head so it never covers another member.
 *  (x, y) is the point its tail touches, in the layer; the bubble is kept between minX and maxX and its tail moves
 *  to stay over the Closer. Pops 0 to 1.06 to 1 over 240, held 1400, fades over 200. */
export function bubble(layer: HTMLElement, x: number, y: number, minX: number, maxX: number, still: boolean) {
  const el = take();
  if (!el) return;
  el.className = styles.bubble ?? "";
  el.textContent = "Sent it.";
  layer.append(el);
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  const left = Math.max(minX, Math.min(maxX - w, x - w / 2));
  const tail = Math.max(14, Math.min(w - 14, x - left));
  el.style.setProperty("--tail", `${Math.round(tail)}px`);
  el.style.transformOrigin = `${Math.round(tail)}px 100%`;
  const at = `translate(${Math.round(left)}px,${Math.round(y - h - 8)}px)`;
  const total = 240 + 1400 + 200;
  const a = still
    ? el.animate([{ transform: at, opacity: 1 }, { transform: at, opacity: 1, offset: 0.89 }, { transform: at, opacity: 0 }], { duration: total })
    : el.animate(
        [
          { transform: `${at} scale(0)`, opacity: 0 },
          { transform: `${at} scale(1.06)`, opacity: 1, offset: (240 * 0.6) / total },
          { transform: `${at} scale(1)`, opacity: 1, offset: 240 / total },
          { transform: `${at} scale(1)`, opacity: 1, offset: (240 + 1400) / total },
          { transform: `${at} scale(1)`, opacity: 0 },
        ],
        { duration: total, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
  a.onfinish = a.oncancel = () => release(el);
}

/** Dust from a hard landing: two small puffs that roll out from either side of the foot and fade (360 ms). (x, y)
 *  is the foot centre in the layer, w the block's width, k 0 to 1 how hard it landed. */
export function puff(layer: HTMLElement, x: number, y: number, w: number, k: number) {
  for (const dir of [-1, 1]) {
    const el = take();
    if (!el) return;
    const r = Math.max(2.5, w * 0.035) * (0.8 + 0.4 * k);
    const s = svg(r * 6, r * 3, `0 0 ${r * 6} ${r * 3}`);
    for (const [cx, cy, rr] of [
      [r * 1.4, r * 1.7, r],
      [r * 3.6, r * 2, r * 0.7],
    ] as const) {
      const c = document.createElementNS(SVGNS, "circle");
      c.setAttribute("cx", String(dir > 0 ? cx : r * 6 - cx));
      c.setAttribute("cy", String(cy));
      c.setAttribute("r", String(rr));
      c.setAttribute("fill", "var(--color-text-3)");
      s.append(c);
    }
    el.append(s);
    layer.append(el);
    const x0 = dir > 0 ? x + w * 0.42 : x - w * 0.42 - r * 6;
    const at = (dx: number, dy: number) => `translate(${Math.round(x0 + dx)}px,${Math.round(y - r * 3 + dy)}px)`;
    const a = el.animate(
      [
        { transform: `${at(0, 0)} scale(0.5)`, opacity: 0.55 },
        { transform: `${at(dir * w * 0.12 * (0.6 + k), -r * 0.6)} scale(1)`, opacity: 0.4, offset: 0.4 },
        { transform: `${at(dir * w * 0.2 * (0.6 + k), -r)} scale(1.1)`, opacity: 0 },
      ],
      { duration: 360, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
    a.onfinish = a.oncancel = () => release(el);
  }
}
