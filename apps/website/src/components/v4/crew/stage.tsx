"use client";

// <CrewStage>: a row of members standing on a band (PAGE.md 3 and 10.3, CREW-LIFE.md 11). It reserves its box in
// server HTML and draws each member's static body, so the crew costs nothing for LCP. Until the engine loads, CSS
// answers a press, and a small listener keeps the first gesture on a body; the engine replays it if it is under
// 600 ms old. The engine loads on the first pointer move within 300 px of the stage, the first touch on a body, a
// page event, or in idle time 1.5 s after load, whichever comes first.
//
// The crew is decoration: aria-hidden, no tab stop, pointer only. Sections never animate the crew; they emit
// events on crewBus.
import { useEffect, useRef, type CSSProperties } from "react";
import { BANDS, reportStore, useWall } from "../foundation";
import { CrewBody } from "./body";
import { crewBus } from "./bus";
import type { Early, StageHandle } from "./engine";
import type { CrewEvent, CrewKind, CrewStageProps } from "./types";
import styles from "./crew.module.css";

const DEFAULT_EVENTS: Partial<Record<CrewStageProps["band"], CrewEvent["type"][]>> = {
  report: ["part-added", "sent"],
  owner: ["remind", "reminded"],
};

export function CrewStage({
  id,
  members,
  height,
  phoneHeight,
  band,
  anchor,
  lookAt,
  start = "awake",
  quietMs = 0,
  phoneMembers,
  events,
  play = "v1",
  air,
  className = "",
}: CrewStageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const wall = useWall();
  const onPhone = new Set(phoneMembers ?? members);
  const key = members.join(",");
  const eventKey = (events ?? DEFAULT_EVENTS[band] ?? []).join(",");
  const place = anchor === "today" || BANDS[band].top === "to-today" ? "today" : anchor;
  const lookRef = useRef(lookAt);
  useEffect(() => {
    lookRef.current = lookAt;
  }, [lookAt]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let handle: StageHandle | null = null;
    let dead = false;
    let loading = false;
    let early: Early | null = null;
    const queue: CrewEvent[] = [];

    const load = () => {
      if (loading) return;
      loading = true;
      off();
      import("./engine")
        .then(({ attachStage }) => {
          if (dead) return;
          handle = attachStage(el, {
            id,
            band,
            wall,
            lookAt: () => lookRef.current?.current,
            start,
            quietUntil: quietMs,
            events: new Set(eventKey ? (eventKey.split(",") as CrewEvent["type"][]) : []),
            play,
            hasDelay: () => reportStore.get().parts.delays.value.wind,
            air: air ?? Math.round(height * 2.4),
          });
          (el as HTMLElement & { crew?: StageHandle }).crew = handle;
          if (early) handle.replay(early);
          for (const e of queue.splice(0)) handle.event(e);
        })
        .catch(() => {
          loading = false;
        });
    };

    // the first gesture on a body, kept for the engine
    const down = (e: PointerEvent) => {
      const m = (e.target as Element | null)?.closest<HTMLElement>("[data-crew-member]");
      if (!m) return;
      early = { kind: m.dataset.kind as CrewKind, x: e.clientX, y: e.clientY, t: performance.now(), up: 0, touch: e.pointerType === "touch" };
      load();
    };
    const up = () => {
      if (early && !early.up) early.up = performance.now();
    };
    let lastCheck = 0;
    const near = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastCheck < 100) return;
      lastCheck = now;
      const r = el.getBoundingClientRect();
      const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
      const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      if (Math.hypot(dx, dy) < 300) load();
    };
    el.addEventListener("pointerdown", down, { passive: true });
    el.addEventListener("pointerup", up, { passive: true });
    window.addEventListener("pointermove", near, { passive: true });
    const idle = window.setTimeout(() => {
      const ric = (window as Window & { requestIdleCallback?: (fn: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      if (ric) ric(load, { timeout: 2000 });
      else load();
    }, 1500);
    function off() {
      window.removeEventListener("pointermove", near);
      window.clearTimeout(idle);
    }
    // the tuning panel: ?tune, dev builds only (never in the production bundle)
    if (process.env.NODE_ENV !== "production" && /[?&]tune\b/.test(location.search)) void import("./tune").then((t) => t.mountTune());
    const unsub = crewBus.on((e) => {
      if (handle) handle.event(e);
      else {
        queue.push(e);
        load();
      }
    });

    return () => {
      dead = true;
      off();
      unsub();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointerup", up);
      handle?.detach();
      delete (el as HTMLElement & { crew?: StageHandle }).crew;
    };
    // the stage is built once per mount; its members and options do not change while it lives
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, band, key, eventKey, play, start, quietMs, air]);

  // "today": the CSS puts the last member near the slot's x from bands.ts; the unit itself snaps to the bond, so
  // measure it and close the last few px. The last member's right edge sits on the unit's right edge, so it rests
  // fully on masonry and never hangs over the step at the end of the course.
  useEffect(() => {
    if (place !== "today" || !wall) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const align = () => {
      el.style.translate = "";
      const r = wall.slotRect(band);
      const shown = Array.from(el.querySelectorAll<HTMLElement>("[data-crew-member]")).filter((m) => m.offsetParent);
      const last = shown[shown.length - 1];
      if (!r || !last || !shown[0]) return;
      const b = last.getBoundingClientRect();
      // never off the left edge of a narrow screen: there the first member keeps 8 px and the last may overhang a little
      const dx = Math.round(Math.max(r.right - 2 - b.right, 8 - shown[0].getBoundingClientRect().left));
      if (dx) el.style.translate = `${dx}px 0`;
      (el as HTMLElement & { crew?: StageHandle }).crew?.measure();
    };
    raf = requestAnimationFrame(align);
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(align);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [place, wall, band]);

  const style = {
    "--crew-h": `${height}px`,
    "--crew-h-phone": `${phoneHeight}px`,
    ...(typeof anchor === "object" ? { "--crew-x": `${anchor.x}px` } : {}),
    ...(place === "today" ? { "--crew-slot": `${BANDS[band].slot.desktop}px`, "--crew-slot-phone": `${BANDS[band].slot.phone}px` } : {}),
  } as CSSProperties;

  return (
    <div
      ref={ref}
      className={`${styles.stage} ${className}`}
      data-crew-stage={id}
      data-band={band}
      data-anchor={typeof place === "object" ? "x" : place}
      data-start={start}
      aria-hidden="true"
      style={style}
    >
      {members.map((m) => (
        <span key={m} className={styles.member} data-crew-member="" data-kind={m} data-phone={onPhone.has(m) || undefined}>
          <CrewBody kind={m} height={height} pose={start === "asleep" ? "asleep" : "rest"} />
        </span>
      ))}
    </div>
  );
}
