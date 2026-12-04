"use client";

import { useState } from "react";

// ?tune: the team's panel (B6 item 1). Leader weight, course height, lay drop and lay duration, live on the page.
// Course height and replays reach the hero wall through the "la-tune" event; the rest are CSS variables on .la.
const CTRL = [
  { k: "leader", label: "Leader weight", min: 0.5, max: 2.5, step: 0.25, unit: "px", init: 1 },
  { k: "course", label: "Course height", min: 14, max: 28, step: 1, unit: "px", init: 20 },
  { k: "drop", label: "Lay drop", min: 0, max: 40, step: 2, unit: "px", init: 16 },
  { k: "dur", label: "Lay duration", min: 200, max: 900, step: 20, unit: "ms", init: 420 },
] as const;

export function Tune() {
  const [v, setV] = useState<Record<string, number>>(Object.fromEntries(CTRL.map((c) => [c.k, c.init])));
  const set = (k: string, x: number) => {
    const next = { ...v, [k]: x };
    setV(next);
    const root = document.querySelector<HTMLElement>(".la");
    root?.style.setProperty("--leader-w", `${next.leader}px`);
    root?.style.setProperty("--lay-drop", `${-next.drop!}px`);
    root?.style.setProperty("--lay-dur", `${next.dur}ms`);
    window.dispatchEvent(new CustomEvent("la-tune", { detail: { course: next.course, replay: k !== "leader" } }));
  };
  return (
    <aside className="la-tune" aria-label="Tune">
      <p>Tune</p>
      {CTRL.map((c) => (
        <label key={c.k}>
          <span>{c.label}<b>{v[c.k]}{c.unit}</b></span>
          <input type="range" min={c.min} max={c.max} step={c.step} value={v[c.k]} onChange={(e) => set(c.k, Number(e.target.value))} />
        </label>
      ))}
    </aside>
  );
}
