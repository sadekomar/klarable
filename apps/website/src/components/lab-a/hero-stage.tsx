"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

// Sheet K-01: the PDF with three leaders that name a field. End points come from the PDF rows' rects,
// measured after fonts load and on resize, so a leader always lands on its row.
// Each leader is also a way in: it opens that part in the taken-apart sheet (K-02).
const LEADERS = [
  { row: "sender", text: "Sender and send time", href: "#try-send" },
  { row: "manpower", text: "Manpower, by trade", href: "#try-manpower" },
  { row: "delay", text: "Delay, with times", href: "#try-delays" },
];

export function HeroStage({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ y: number; x: number }[] | null>(null);
  const [hot, setHot] = useState<string | null>(null);

  // A leader in use tints the row it names, so the three fields read in a glance.
  useEffect(() => {
    if (!hot) return;
    const el = stage.current?.querySelector(`[data-row="${hot}"]`);
    el?.setAttribute("data-hot", "");
    return () => el?.removeAttribute("data-hot");
  }, [hot]);

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => {
      const s = el.getBoundingClientRect();
      const pdf = el.querySelector(".la-pdf")?.getBoundingClientRect();
      if (!pdf) return;
      setPos(
        LEADERS.map(({ row }) => {
          const r = el.querySelector(`[data-row="${row}"]`)?.getBoundingClientRect();
          // Land on the row's first text line (its baseline area), not the middle of a two-line row. The sender
          // line is a single line of its own, so the leader meets its middle.
          const y = !r ? 0 : row === "sender" ? r.top - s.top + r.height / 2 : r.top - s.top + 13;
          return { y, x: pdf.right - s.left };
        }),
      );
    };
    measure();
    void document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="la-hero-stage" ref={stage}>
      {children}
      <ol className="la-leaders" aria-label="Parts of the sample report" data-ready={pos ? "" : undefined}>
        {LEADERS.map((l, i) => (
          <li key={l.row} style={pos ? { top: pos[i]!.y, left: pos[i]!.x } : undefined} onMouseEnter={() => setHot(l.row)} onMouseLeave={() => setHot(null)} onFocus={() => setHot(l.row)} onBlur={() => setHot(null)}>
            <i className="la-leader-line" aria-hidden="true" />
            <a href={l.href}>
              <b aria-hidden="true">{i + 1}</b>
              <span>{l.text}</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
