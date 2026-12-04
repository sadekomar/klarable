"use client";

// The evening PDF as a stack of three pages (pick 5): the PDF's showpiece. Tap a page or a tab and that page comes
// to the front; the page in front is pulled out to the side and tucked in at the back, like turning over paper on a
// desk. On a touch screen (or with a mouse) the front page can be flicked away sideways; vertical scrolling stays
// native. The tabs are the real controls (a tab list, arrow keys and Home and End); the paper is a pointer toy on
// top of them. The pages are drawn from the shared report, so what the visitor changed in Try it is what they read
// here, with each changed row marked in the light blue of today.
//
// The steps beside the stack drive it too, both ways. One step is always shown: the stack is on its page, its rows
// are marked in a neutral ink wash, and on desktop a leader, like a callout on a drawing, runs from the step to the
// row it wrote. Pointing at or tapping a step (or a transmittal line, or a ruler tick on phones) shows it; turning
// the stack (tab, click or flick) shows the first step on the new page, so the steps, the ruler and the paper never
// disagree. Pointing at a row of the front page lights the steps that wrote it. Light blue is kept for what the
// visitor changed in Try it, the one "today" here.
//
// The seal stamps when its step happens: on desktop the first time the 17:42 step comes into view, and each time
// the 17:42 step is shown. The first time the stack comes into view the front page lifts its corner, to say the
// paper can be turned. Under reduced motion neither plays; the still is the same.
//
// Layout is reserved in server HTML (PAGE.md 5.4: 420 x 594 desktop, 324 x 458 phone at 390, plus the fan and the tabs),
// so a page change never moves anything. Reduced motion: pages swap in place and nothing travels.
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { PdfPage, SAMPLE_REPORT, useReport, type Report, type SampleDate } from "../foundation";
import { PAGES, STEPS } from "./copy";
import styles from "./evening.module.css";

const N = PAGES.length;
const DESKTOP_WIDTH = 420;
const rankOf = (page: number, cur: number) => (page - cur + N) % N;

/** Rows of page 1 whose values differ from the sample report (data-row names in PdfPage). */
function changedRows(r: Report): string {
  const s = SAMPLE_REPORT.parts;
  const p = r.parts;
  const out: string[] = [];
  const wind = p.delays.value;
  const sWind = s.delays.value;
  const delaysChanged = wind.wind !== sWind.wind || wind.from !== sWind.from || wind.to !== sWind.to;
  if (delaysChanged) out.push("weather");
  if (p.manpower.value.some((n, i) => n !== s.manpower.value[i])) out.push("manpower");
  if (p.equipment.value.some((on, i) => on !== s.equipment.value[i])) out.push("equipment");
  if (delaysChanged) out.push("delays");
  if (p.photos.value !== s.photos.value) out.push("photos");
  return out.join(" ");
}

type Geometry = { step: number; tilt: number; width: number };

/** The fan's numbers, read from CSS so one place (the stylesheet) holds them for both breakpoints. */
function readGeometry(el: HTMLElement): Geometry {
  const cs = getComputedStyle(el);
  return {
    step: parseFloat(cs.getPropertyValue("--fan-step")) || 14,
    tilt: parseFloat(cs.getPropertyValue("--fan-tilt")) || 1.5,
    width: parseFloat(cs.getPropertyValue("--paper-w")) || DESKTOP_WIDTH,
  };
}

const fan = (g: Geometry, rank: number) => `translate(${g.step * rank}px, ${g.step * rank}px) rotate(${g.tilt * rank}deg)`;

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const EASE_MOVE = "cubic-bezier(0.65, 0, 0.25, 1)";
const EASE_SET = "cubic-bezier(0.22, 1, 0.36, 1)";
const PHONE = "(max-width: 767.98px)";
const isPhone = () => window.matchMedia(PHONE).matches;
/** The leader is drawn only where the stack stands beside the steps. */
const SIDE_BY_SIDE = "(min-width: 1024px)";
/** The first step whose work is on `page`: what turning the stack to that page shows. */
const firstOn = (page: number) => Math.max(0, STEPS.findIndex((st) => st.page === page));
/** How long a page change takes to settle (the tuck), before the leader can find its row. */
const SETTLE_MS = 580;
/** Hover intent before a step turns the stack, so a pointer crossing the list does not flip pages. */
const STEP_INTENT_MS = 140;
/** How far the front page follows a mouse drag before it resists, as a share of its width (it stays on the sheet). */
const DRAG_FREE = 0.6;

/** Past its free run the paper resists more the further it goes, and travels at most RUBBER_MAX px further. */
const RUBBER_MAX = 32;
const rubber = (over: number) => RUBBER_MAX * (1 - 1 / ((over * 0.5) / RUBBER_MAX + 1));

/** The seal presses down once: a small overshoot, a one-frame squash, the ink spreading from a soft edge. */
function stamp(root: HTMLElement | null, delay = 0): Animation | null {
  const seal = root?.querySelector<HTMLElement>('[data-rank="0"] [data-row="seal"]');
  if (!seal || reducedMotion()) return null;
  return seal.animate(
    [
      { transform: "scale(1.22)", opacity: 0, filter: "blur(1.4px)" },
      { transform: "scale(0.94)", opacity: 1, filter: "blur(0.4px)", offset: 0.62 },
      { transform: "scale(1.015)", opacity: 1, filter: "blur(0)", offset: 0.82 },
      { transform: "scale(1)", opacity: 1, filter: "blur(0)" },
    ],
    { duration: 260, delay, easing: "cubic-bezier(0.3, 0, 0.2, 1)", fill: "backwards" },
  );
}

type Tuck = { page: number; dir: -1 | 1; from?: string };

/** Draw the leader from the shown step to the first row it marked on the front page. */
function placeLeader(svg: SVGSVGElement, stack: HTMLElement, li: HTMLElement | undefined, animate: boolean) {
  const grid = svg.parentElement?.parentElement;
  const path = svg.querySelector("path");
  const dot = svg.querySelector("circle");
  const mark = (li?.dataset.mark ?? "").split(" ").find((m) => m && m !== "seal");
  const row = mark ? stack.querySelector<HTMLElement>(`[data-rank="0"] [data-row="${mark}"]`) : null;
  const text = li?.querySelector<HTMLElement>("p > span:last-child");
  const time = li?.querySelector<HTMLElement>("p > span:first-child");
  if (!grid || !path || !dot || !row || !text || !time || !window.matchMedia(SIDE_BY_SIDE).matches) {
    svg.removeAttribute("data-show");
    return;
  }
  const g = grid.getBoundingClientRect();
  const note = li?.querySelector<SVGSVGElement>("svg[data-phase]");
  const t = time.getBoundingClientRect();
  const r = row.getBoundingClientRect();
  let x1 = text.getBoundingClientRect().right - g.left + 14;
  let y1 = t.top + t.height / 2 - g.top;
  if (note) {
    // The 17:42 step: the pencil note's own line carries on to the paper.
    const n = note.getBoundingClientRect();
    x1 = n.right - g.left + 8;
    y1 = n.top + n.height * 0.55 - g.top;
  }
  const xm = stack.getBoundingClientRect().left - g.left - 18;
  const x2 = r.left - g.left - 7;
  const y2 = r.top - g.top + Math.min(r.height / 2, 11);
  const d = Math.abs(y1 - y2) < 1 ? `M${x1} ${y2} H${x2}` : `M${x1} ${y1} H${xm} V${y2} H${x2}`;
  path.setAttribute("d", d);
  dot.setAttribute("cx", String(x2));
  dot.setAttribute("cy", String(y2));
  svg.toggleAttribute("data-pencil", Boolean(note));
  svg.setAttribute("data-show", "");
  if (animate && !reducedMotion()) {
    path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 380, easing: EASE_SET, fill: "backwards" });
    dot.animate([{ opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1 }], { duration: 160, delay: 300, easing: EASE_SET, fill: "backwards" });
  }
}

export function Stack({ date }: { date: SampleDate }) {
  const report = useReport();
  const changed = changedRows(report);
  /** The shown step. The stack's front page and its marked rows follow from it. */
  const [active, setActive] = useState(0);
  const cur = STEPS[active]!.page;
  const mark = STEPS[active]!.mark;
  const tuck = useRef<Tuck | null>(null);
  const leader = useRef<SVGSVGElement>(null);
  /** The leader waits for the stack's first view, then stays. */
  const leaderOn = useRef(false);
  const leaves = useRef<(HTMLDivElement | null)[]>([]);
  const stackRef = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const panelId = `${uid}-panel`;
  const tabId = (i: number) => `${uid}-tab-${i}`;

  /** Show step `i`. If its page is not in front, the front page is pulled out toward `dir` and tucked in at the back. */
  const choose = useCallback(
    (i: number, dir: -1 | 1 = 1, from?: string) => {
      const next = STEPS[i]!.page;
      if (next !== cur) {
        tuck.current = { page: cur, dir, from };
        leaves.current[cur]?.setAttribute("data-tucking", "");
      }
      setActive(i);
    },
    [cur],
  );
  /** Bring page `next` to the front (tab, click, flick): its first step becomes the shown one. */
  const go = (next: number, dir: -1 | 1 = 1, from?: string) => {
    if (next !== cur) choose(firstOn(next), dir, from);
  };

  // The tuck: the page leaving the front swings out past the stack's edge and slides in under the others. On desktop
  // it leaves to the right, away from the steps, and only half its width, so it never covers the words beside it. CSS
  // transitions move the rest; this one page runs a keyframe path, with its transition off (data-tucking) so the
  // transition cannot win the cascade over the animation.
  useLayoutEffect(() => {
    const t = tuck.current;
    tuck.current = null;
    if (!t) return;
    const el = leaves.current[t.page];
    const stack = stackRef.current;
    if (!el || !stack) return;
    el.style.transform = "";
    if (reducedMotion()) {
      el.removeAttribute("data-tucking");
      return;
    }
    const g = readGeometry(stack);
    // The sheet clips at its inner border, so the page goes under the frame, never past it.
    const reach = isPhone() ? 0.66 : 0.42;
    const out = `translate(${t.dir * g.width * reach}px, ${-g.width * 0.03}px) rotate(${t.dir * 4}deg)`;
    const anim = el.animate(
      [
        { transform: t.from ?? fan(g, 0), easing: EASE_MOVE },
        { transform: out, offset: 0.42, easing: EASE_SET },
        { transform: fan(g, rankOf(t.page, cur)) },
      ],
      { duration: t.from ? 460 : 560 },
    );
    const done = () => el.removeAttribute("data-tucking");
    anim.onfinish = done;
    anim.oncancel = done;
    return () => anim.cancel();
  }, [cur]);

  // ---- Flick the front page away (pointer: touch, pen or mouse) ----
  const drag = useRef<{ id: number; x: number; y: number; t: number; dx: number; vx: number; live: boolean; free: number } | null>(null);
  const moved = useRef(false);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>, page: number) => {
    if (rankOf(page, cur) !== 0 || (e.pointerType === "mouse" && e.button !== 0)) return;
    // How far right the page may run free: to the sheet's inner edge, and never more than DRAG_FREE of a page.
    const stack = stackRef.current;
    const width = stack ? readGeometry(stack).width : DESKTOP_WIDTH;
    const room = stack?.parentElement?.parentElement
      ? stack.parentElement.parentElement.getBoundingClientRect().right - e.currentTarget.getBoundingClientRect().right
      : width;
    const free = Math.max(72, Math.min(width * DRAG_FREE, room - 48)); // 48: the tilt and the rubber run
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, dx: 0, vx: 0, live: false, free };
    moved.current = false;
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>, page: number) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.live) {
      // Touch slop: a mostly vertical move is a scroll, and the page stays put.
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        drag.current = null;
        return;
      }
      d.live = true;
      moved.current = true;
      leader.current?.removeAttribute("data-show");
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.setAttribute("data-dragging", "");
    }
    const dt = Math.max(1, e.timeStamp - d.t);
    d.vx = 0.8 * ((dx - d.dx) / dt) + 0.2 * d.vx;
    d.dx = dx;
    d.t = e.timeStamp;
    const el = leaves.current[page];
    // On desktop the steps sit to the left: a pull that way meets resistance, so the paper stays off the words. A pull
    // to the right runs free for most of a page width, then resists like the left, so the paper stays on the sheet.
    let x = dx;
    if (!isPhone()) x = dx < 0 ? dx * 0.3 : dx > d.free ? d.free + rubber(dx - d.free) : dx;
    if (el) el.style.transform = `translate(${x}px, ${Math.abs(x) * -0.04}px) rotate(${x * 0.025}deg)`;
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>, page: number) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId || !d.live) return;
    e.currentTarget.removeAttribute("data-dragging");
    const el = leaves.current[page];
    const stack = stackRef.current;
    if (!el || !stack) return;
    const g = readGeometry(stack);
    const from = el.style.transform;
    if (Math.abs(d.dx) > g.width * 0.22 || Math.abs(d.vx) > 0.45) {
      el.setAttribute("data-tucking", "");
      go((cur + 1) % N, d.dx < 0 && isPhone() ? -1 : 1, from);
      return;
    }
    // Not far enough: the page settles back onto the stack, and the leader comes back to it.
    el.style.transform = "";
    if (!reducedMotion()) el.animate([{ transform: from }, { transform: fan(g, 0) }], { duration: 240, easing: EASE_SET });
    const svg = leader.current;
    const li = stack.closest("section")?.querySelector<HTMLElement>("ol > li[data-active]") ?? undefined;
    if (svg && leaderOn.current) window.setTimeout(() => placeLeader(svg, stack, li, false), 260);
  };

  const onClick = (page: number) => {
    if (moved.current) {
      moved.current = false;
      return;
    }
    const rank = rankOf(page, cur);
    // The page in front turns to the next one; a page behind comes to the front.
    go(rank === 0 ? (cur + 1) % N : page);
  };

  // ---- Tabs ----
  const pick = (i: number) => go(i);
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const k = e.key;
    let i: number | null = null;
    if (k === "ArrowRight" || k === "ArrowDown") i = (cur + 1) % N;
    else if (k === "ArrowLeft" || k === "ArrowUp") i = (cur - 1 + N) % N;
    else if (k === "Home") i = 0;
    else if (k === "End") i = N - 1;
    if (i === null) return;
    e.preventDefault();
    pick(i);
    tabs.current[i]?.focus();
  };

  // ---- The steps turn the stack, and the stack points back at the steps ----
  const show = useRef<(i: number) => void>(() => {});
  useEffect(() => {
    show.current = (i) => {
      if (i !== active) choose(i);
    };
  });
  useEffect(() => {
    const stack = stackRef.current;
    const section = stack?.closest("section");
    const ol = section?.querySelector<HTMLElement>("ol:has(> li[data-page])");
    if (!stack || !section || !ol) return;
    const steps = [...ol.querySelectorAll<HTMLElement>(":scope > li[data-page]")];
    const slip = section.querySelector<HTMLElement>("ol:has(> li[data-step])");
    let timer = 0;
    const indexOf = (t: EventTarget | null) => {
      const li = t instanceof Element ? t.closest<HTMLElement>("li[data-page], li[data-step]") : null;
      if (!li) return -1;
      return li.dataset.step !== undefined ? Number(li.dataset.step) : steps.indexOf(li);
    };
    // A mouse resting on a step (or a transmittal line) shows it, after a short intent, and it stays shown.
    const over = (e: globalThis.PointerEvent) => {
      if (e.pointerType !== "mouse" || isPhone()) return;
      const i = indexOf(e.target);
      window.clearTimeout(timer);
      if (i >= 0) timer = window.setTimeout(() => show.current(i), STEP_INTENT_MS);
    };
    const out = () => window.clearTimeout(timer);
    // A tap or click shows it at once (touch laptops have no hover).
    const tap = (e: MouseEvent) => {
      if (isPhone()) return;
      const i = indexOf(e.target);
      if (i >= 0) {
        window.clearTimeout(timer);
        show.current(i);
      }
    };
    // Phones: a tick on the day ruler shows its step.
    const tick = (e: Event) => {
      const input = e.target;
      if (!(input instanceof HTMLInputElement) || input.name !== "how-day") return;
      show.current(Number(input.value));
    };
    // Pointing at a row of the front page lights the steps that wrote it, on this page or as another page's rows.
    let lit: HTMLElement[] = [];
    const unlight = () => {
      lit.forEach((li) => li.removeAttribute("data-lit"));
      lit = [];
    };
    const rowOver = (e: globalThis.PointerEvent) => {
      if (e.pointerType !== "mouse" || isPhone()) return;
      const t = e.target instanceof Element ? e.target : null;
      const front = t?.closest<HTMLElement>('[data-rank="0"]');
      const row = t?.closest<HTMLElement>("[data-row]")?.dataset.row;
      unlight();
      if (!front || !row || front.hasAttribute("data-dragging")) return;
      const page = leaves.current.indexOf(front as HTMLDivElement);
      lit = steps.filter(
        (li) =>
          (Number(li.dataset.page) === page && (li.dataset.mark ?? "").split(" ").includes(row)) ||
          (li.dataset.also ?? "").split(" ").includes(`${page}:${row}`),
      );
      lit.forEach((li) => li.setAttribute("data-lit", ""));
    };
    const targets = [ol, slip].filter((x): x is HTMLElement => Boolean(x));
    targets.forEach((x) => {
      x.addEventListener("pointerover", over);
      x.addEventListener("pointerleave", out);
      x.addEventListener("click", tap);
    });
    section.addEventListener("change", tick);
    stack.addEventListener("pointerover", rowOver);
    stack.addEventListener("pointerleave", unlight);
    return () => {
      window.clearTimeout(timer);
      unlight();
      targets.forEach((x) => {
        x.removeEventListener("pointerover", over);
        x.removeEventListener("pointerleave", out);
        x.removeEventListener("click", tap);
      });
      section.removeEventListener("change", tick);
      stack.removeEventListener("pointerover", rowOver);
      stack.removeEventListener("pointerleave", unlight);
    };
  }, []);

  // ---- The shown step: its attributes on the steps, the ruler and the slip; the leader; the seal at 17:42 ----
  const first = useRef(true);
  const lastPage = useRef(cur);
  useEffect(() => {
    const stack = stackRef.current;
    const section = stack?.closest("section");
    if (!stack || !section) return;
    const steps = [...section.querySelectorAll<HTMLElement>("ol > li[data-page]")];
    steps.forEach((li, i) => li.toggleAttribute("data-active", i === active));
    section.querySelectorAll<HTMLElement>("li[data-step]").forEach((li) => li.toggleAttribute("data-on", Number(li.dataset.step) === active));
    const radio = section.querySelector<HTMLInputElement>(`input[name="how-day"][value="${active}"]`);
    if (radio && !radio.checked) radio.checked = true; // no change event: this is the stack telling the ruler
    const moved = lastPage.current !== cur;
    lastPage.current = cur;
    const wasFirst = first.current;
    first.current = false;
    const settle = moved && !reducedMotion() ? SETTLE_MS : 0;
    const svg = leader.current;
    if (svg && leaderOn.current) {
      if (settle) svg.removeAttribute("data-show");
      const t = window.setTimeout(() => placeLeader(svg, stack, steps[active], true), settle);
      const stampAnim = { a: null as Animation | null };
      if (!wasFirst && STEPS[active]!.note) stampAnim.a = stamp(stack, settle + 60);
      return () => {
        window.clearTimeout(t);
        stampAnim.a?.cancel();
      };
    }
    if (!wasFirst && STEPS[active]!.note) {
      const a = stamp(stack, settle + 60);
      return () => a?.cancel();
    }
  }, [active, cur]);

  // The leader: drawn the first time the stack is in view, then kept in place as the layout changes.
  useEffect(() => {
    const stack = stackRef.current;
    const svg = leader.current;
    const grid = stack?.parentElement?.parentElement;
    const section = stack?.closest("section");
    if (!stack || !svg || !grid || !section) return;
    const li = () => section.querySelector<HTMLElement>("ol > li[data-active]") ?? undefined;
    const place = (animate: boolean) => placeLeader(svg, stack, li(), animate);
    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver === "undefined" || reducedMotion()) {
      leaderOn.current = true;
      place(false);
    } else {
      io = new IntersectionObserver(
        ([e]) => {
          if (!e?.isIntersecting) return;
          io?.disconnect();
          leaderOn.current = true;
          window.setTimeout(() => place(true), 700);
        },
        { rootMargin: "0px 0px -35% 0px" },
      );
      io.observe(stack);
    }
    const ro = new ResizeObserver(() => leaderOn.current && !stack.querySelector("[data-tucking]") && place(false));
    ro.observe(grid);
    void document.fonts?.ready.then(() => leaderOn.current && place(false));
    return () => {
      io?.disconnect();
      ro.disconnect();
    };
  }, []);

  // ---- Desktop: the seal stamps the first time the 17:42 step comes into view, with the step ----
  useEffect(() => {
    const stack = stackRef.current;
    const sent = stack?.closest("section")?.querySelector<HTMLElement>("li[data-note]");
    if (!stack || !sent || typeof IntersectionObserver === "undefined" || reducedMotion() || isPhone()) return;
    if (sent.getBoundingClientRect().top < window.innerHeight * 0.75) return; // already read: the seal is simply there
    let anim: Animation | null = null;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        io.disconnect();
        anim = stamp(stack, 120);
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    io.observe(sent);
    return () => {
      io.disconnect();
      anim?.cancel();
    };
  }, []);

  // ---- First view: the corner lifts. Once, and only if the stack starts below the fold. ----
  useEffect(() => {
    const stack = stackRef.current;
    if (!stack || typeof IntersectionObserver === "undefined" || reducedMotion()) return;
    if (stack.getBoundingClientRect().top < window.innerHeight * 0.7) return;
    const anims: Animation[] = [];
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        io.disconnect();
        timers.push(
          window.setTimeout(() => {
            const f = stack.querySelector<HTMLElement>('[data-rank="0"]');
            if (!f || f.hasAttribute("data-dragging") || f.style.transform) return;
            const lift = isPhone() ? "translate(-8px, -5px) rotate(-1.2deg)" : "translate(10px, -6px) rotate(1deg)";
            anims.push(
              f.animate([{ transform: "none" }, { transform: lift, offset: 0.4 }, { transform: "none" }], {
                duration: 720,
                easing: EASE_MOVE,
              }),
            );
          }, 500),
        );
      },
      { rootMargin: "0px 0px -22% 0px" },
    );
    io.observe(stack);
    return () => {
      io.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      anims.forEach((a) => a.cancel());
    };
  }, []);

  return (
    <div className={styles.stackWrap}>
      <div
        ref={stackRef}
        className={styles.stack}
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(cur)}
        data-changed={changed || undefined}
        data-mark={mark || undefined}
      >
        {PAGES.map((p, i) => {
          const rank = rankOf(i, cur);
          return (
            <div
              key={p.name}
              ref={(el) => {
                leaves.current[i] = el;
              }}
              className={styles.leaf}
              data-rank={rank}
              aria-hidden={rank !== 0 || undefined}
              onPointerDown={(e) => onPointerDown(e, i)}
              onPointerMove={(e) => onPointerMove(e, i)}
              onPointerUp={(e) => endDrag(e, i)}
              onPointerCancel={(e) => endDrag(e, i)}
              onClick={() => onClick(i)}
            >
              <PdfPage page={(i + 1) as 1 | 2 | 3} report={report} width={DESKTOP_WIDTH} date={date} seal className={styles.paper} />
            </div>
          );
        })}
      </div>
      <svg ref={leader} className={styles.leader} aria-hidden="true" focusable="false">
        <path pathLength={1} />
        <circle r="2.5" />
      </svg>
      <div className={styles.tabs} role="tablist" aria-label="Pages of the sample PDF">
        {PAGES.map((p, i) => (
          <button
            key={p.name}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={tabId(i)}
            aria-selected={i === cur}
            aria-controls={panelId}
            tabIndex={i === cur ? 0 : -1}
            className={styles.tab}
            onClick={() => pick(i)}
            onKeyDown={onTabKey}
          >
            <span className={styles.tabNum} aria-hidden="true">
              {i + 1}
            </span>
            <span className={styles.tabLong}>{p.name}</span>
            <span className={styles.tabShort} aria-hidden="true">
              {p.short}
            </span>
          </button>
        ))}
      </div>
      {changed && (
        <p className={styles.hint} aria-hidden="true">
          Your changes from Try it are marked.
        </p>
      )}
    </div>
  );
}
