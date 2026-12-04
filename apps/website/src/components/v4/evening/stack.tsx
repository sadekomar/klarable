"use client";

// The evening PDF as a stack of three pages (pick 5): the PDF's showpiece. Tap a page or a tab and that page comes
// to the front; the page in front is pulled out to the side and tucked in at the back, like turning over paper on a
// desk. On a touch screen (or with a mouse) the front page can be flicked away sideways; vertical scrolling stays
// native. The tabs are the real controls (a tab list, arrow keys and Home and End); the paper is a pointer toy on
// top of them. The pages are drawn from the shared report, so what the visitor changed in Try it is what they read
// here, with each changed row marked in the light blue of today.
//
// The steps beside the stack drive it too: pointing at a step (or focusing it, or opening it on a phone) turns the
// stack to the page that step produced and marks its rows (copy.ts STEPS page and mark).
//
// The first time the stack comes into view, the Sent seal stamps down once and the front page lifts its corner, to
// say the paper can be turned. Under reduced motion neither plays; the still is the same.
//
// Layout is reserved in server HTML (PAGE.md 5.4: 420 x 594 desktop, 280 x 396 phone, plus the fan and the tabs),
// so a page change never moves anything. Reduced motion: pages swap in place and nothing travels.
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { PdfPage, SAMPLE_REPORT, useReport, type Report, type SampleDate } from "../foundation";
import { PAGES } from "./copy";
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
/** Hover intent before a step turns the stack, so a pointer crossing the list does not flip pages. */
const STEP_INTENT_MS = 140;

type Tuck = { page: number; dir: -1 | 1; from?: string };

export function Stack({ date }: { date: SampleDate }) {
  const report = useReport();
  const changed = changedRows(report);
  const [cur, setCur] = useState(0);
  const [mark, setMark] = useState<string | null>(null);
  const tuck = useRef<Tuck | null>(null);
  const leaves = useRef<(HTMLDivElement | null)[]>([]);
  const stackRef = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const panelId = `${uid}-panel`;
  const tabId = (i: number) => `${uid}-tab-${i}`;

  /** Bring page `next` to the front; the current front page is pulled out toward `dir` and tucked in at the back. */
  const go = useCallback(
    (next: number, dir: -1 | 1 = 1, from?: string) => {
      if (next === cur) return;
      tuck.current = { page: cur, dir, from };
      setCur(next);
    },
    [cur],
  );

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
    const reach = isPhone() ? 0.66 : 0.5;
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
  const drag = useRef<{ id: number; x: number; y: number; t: number; dx: number; vx: number; live: boolean } | null>(null);
  const moved = useRef(false);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>, page: number) => {
    if (rankOf(page, cur) !== 0 || (e.pointerType === "mouse" && e.button !== 0)) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, dx: 0, vx: 0, live: false };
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
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.setAttribute("data-dragging", "");
    }
    const dt = Math.max(1, e.timeStamp - d.t);
    d.vx = 0.8 * ((dx - d.dx) / dt) + 0.2 * d.vx;
    d.dx = dx;
    d.t = e.timeStamp;
    const el = leaves.current[page];
    // On desktop the steps sit to the left: a pull that way meets resistance, so the paper stays off the words.
    const x = dx < 0 && !isPhone() ? dx * 0.3 : dx;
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
      setMark(null);
      go((cur + 1) % N, d.dx < 0 && isPhone() ? -1 : 1, from);
      return;
    }
    // Not far enough: the page settles back onto the stack.
    el.style.transform = "";
    if (!reducedMotion()) el.animate([{ transform: from }, { transform: fan(g, 0) }], { duration: 240, easing: EASE_SET });
  };

  const onClick = (page: number) => {
    if (moved.current) {
      moved.current = false;
      return;
    }
    const rank = rankOf(page, cur);
    // The page in front turns to the next one; a page behind comes to the front.
    const next = rank === 0 ? (cur + 1) % N : page;
    setMark(null);
    leaves.current[cur]?.setAttribute("data-tucking", "");
    go(next);
  };

  // ---- Tabs ----
  const pick = (i: number) => {
    setMark(null);
    if (i === cur) return;
    leaves.current[cur]?.setAttribute("data-tucking", "");
    go(i);
  };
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

  // ---- The steps turn the stack ----
  const show = useRef<(page: number, mark: string) => void>(() => {});
  useEffect(() => {
    show.current = (page, m) => {
      setMark(m);
      if (page === cur) return;
      leaves.current[cur]?.setAttribute("data-tucking", "");
      go(page);
    };
  });
  useEffect(() => {
    const ol = stackRef.current?.closest("section")?.querySelector<HTMLElement>("ol:has(> li[data-page])");
    if (!ol) return;
    let timer = 0;
    const stepOf = (t: EventTarget | null) => (t instanceof Element ? t.closest<HTMLElement>("li[data-page]") : null);
    const fire = (li: HTMLElement | null) => li && show.current(Number(li.dataset.page), li.dataset.mark ?? "");
    const over = (e: globalThis.PointerEvent) => {
      if (e.pointerType !== "mouse" || isPhone()) return;
      const li = stepOf(e.target);
      window.clearTimeout(timer);
      if (li) timer = window.setTimeout(() => fire(li), STEP_INTENT_MS);
    };
    const leave = () => {
      window.clearTimeout(timer);
      if (!isPhone()) setMark(null);
    };
    const focus = (e: FocusEvent) => {
      if (!isPhone()) fire(stepOf(e.target));
    };
    // <details> toggle does not bubble; it is caught on the way down.
    const toggle = (e: Event) => {
      const d = e.target;
      if (!(d instanceof HTMLDetailsElement) || !isPhone()) return;
      if (d.open) fire(stepOf(d));
      else if (!ol.querySelector("details[open]")) setMark(null);
    };
    ol.addEventListener("pointerover", over);
    ol.addEventListener("pointerleave", leave);
    ol.addEventListener("focusin", focus);
    ol.addEventListener("toggle", toggle, true);
    return () => {
      window.clearTimeout(timer);
      ol.removeEventListener("pointerover", over);
      ol.removeEventListener("pointerleave", leave);
      ol.removeEventListener("focusin", focus);
      ol.removeEventListener("toggle", toggle, true);
    };
  }, []);

  // ---- First view: the seal stamps, then the corner lifts. Once, and only if the stack starts below the fold. ----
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
        const front = stack.querySelector<HTMLElement>('[data-rank="0"]');
        const seal = front?.querySelector<HTMLElement>('[data-row="seal"]');
        if (seal) {
          anims.push(
            seal.animate(
              [
                { transform: "scale(1.18)", opacity: 0, filter: "blur(1.2px)" },
                { transform: "scale(0.97)", opacity: 1, filter: "blur(0.3px)", offset: 0.7 },
                { transform: "scale(1)", opacity: 1, filter: "blur(0)" },
              ],
              { duration: 200, delay: 260, easing: "cubic-bezier(0.3, 0, 0.2, 1)", fill: "backwards" },
            ),
          );
        }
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
          }, 900),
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
      <p className={styles.hint} aria-hidden="true">
        <span>
          Page {cur + 1} of {N}
        </span>
        <span className={styles.hintFine}>Click the page to turn it.</span>
        <span className={styles.hintTouch}>Tap or flick the page.</span>
        {changed && <span className={styles.hintChanged}>Your changes from Try it are marked.</span>}
      </p>
    </div>
  );
}
