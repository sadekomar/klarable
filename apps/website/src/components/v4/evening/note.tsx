"use client";

// The one handwritten note (COPY.md 6): "sent from site", in pencil beside step 5, aria-hidden (the step says it).
// On phones it sits in the 17:42 step's box and writes the first time that tick is chosen.
// It writes itself once, at one even pen speed, the first time the reader stops near it (dwell-to-play), and then
// stays. Its still is the finished note: without JavaScript, with reduced motion, or before it plays on a fast
// scroll past, the note is simply there.
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PHONE_QUERY } from "../foundation";
import { NOTE_STROKES, NOTE_TOTAL, NOTE_VIEWBOX } from "./note-strokes";
import styles from "./evening.module.css";

/** Pen speed: the whole note, words then arrow, in this many ms. */
const WRITE_MS = 1500;
/** How long the note must stay in view before it writes (a reader who stops, not one scrolling past). */
const DWELL_MS = 260;

type Phase = "still" | "ready" | "writing";

export function Note() {
  const ref = useRef<SVGSVGElement>(null);
  // "still" in server HTML: the finished note. On the client, if it is below the viewport and motion is allowed,
  // it hides ("ready") until it is read, then writes.
  const [phase, setPhase] = useState<Phase>("still");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Phones: the note lives in the 17:42 step, which shows only when its tick is chosen. It writes the first time.
    if (window.matchMedia(PHONE_QUERY).matches) {
      const li = el.closest("li");
      const section = el.closest("section");
      if (!li || !section) return;
      const onTick = () => {
        if (getComputedStyle(li).visibility !== "visible") return;
        setPhase("writing");
        section.removeEventListener("change", onTick);
      };
      setPhase("ready");
      section.addEventListener("change", onTick);
      return () => section.removeEventListener("change", onTick);
    }
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already seen: keep the still
    let timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        window.clearTimeout(timer);
        if (e?.isIntersecting && e.intersectionRatio >= 0.9) {
          timer = window.setTimeout(() => {
            setPhase("writing");
            io.disconnect();
          }, DWELL_MS);
        }
      },
      { threshold: [0, 0.9, 1], rootMargin: "0px 0px -12% 0px" },
    );
    // Hide the strokes only once we know the note is below the fold, in the same frame, so nothing flashes.
    setPhase("ready");
    io.observe(el);
    return () => {
      window.clearTimeout(timer);
      io.disconnect();
    };
  }, []);

  return (
    <svg ref={ref} className={styles.note} data-phase={phase} viewBox={NOTE_VIEWBOX} aria-hidden="true" focusable="false">
      {NOTE_STROKES.map((s, i) => (
        <path
          key={i}
          d={s.d}
          pathLength={1}
          style={
            {
              "--at": `${Math.round((s.at / NOTE_TOTAL) * WRITE_MS)}ms`,
              "--dur": `${Math.max(40, Math.round((s.len / NOTE_TOTAL) * WRITE_MS))}ms`,
            } as CSSProperties
          }
        />
      ))}
    </svg>
  );
}
