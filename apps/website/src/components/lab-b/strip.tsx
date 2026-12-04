import { wall } from "@/components/brand/wall.js";
import { AwakeBlock } from "./crew";

/**
 * A short wall strip in running bond: `rows` full courses under a top course of `today` units.
 * Every sent day is the one stone face; only today is Sky (round 2: tone means something or nothing).
 * mode "rest": the last top unit is today's Sky unit, lowered once by CSS at first paint; the awake block sits after it.
 * mode "slot": the last top unit is an empty slot; the awake block waits above it until `sent`,
 * then is lowered into it and the Sky unit replaces it (crossfade, never a morph).
 * `fluid`: the SVG scales to its container's width, and the awake block is placed in percent.
 * No mason's line: on its own it read as a stray hairline.
 */
export function Strip({
  W,
  h = 20,
  rows = 2,
  today,
  mode = "rest",
  sent = false,
  look,
  lay = true,
  crew = true,
  fluid = false,
  className = "",
}: {
  W: number;
  h?: number;
  rows?: number;
  today: number;
  mode?: "rest" | "slot";
  sent?: boolean;
  look?: { x: number; y: number };
  lay?: boolean;
  crew?: boolean;
  fluid?: boolean;
  className?: string;
}) {
  const g = wall({ W, h, rows, today, line: false, seed: 5, mono: true });
  const sky = g.units.find((u) => u.sky)!;
  const crewW = g.uw;
  const crewLeft = mode === "rest" ? sky.x + g.step : sky.x;
  const crewTop = mode === "rest" ? 0 : sent ? 0 : -h * 1.02;
  const px = (v: number, of: number) => (fluid ? `${(v / of) * 100}%` : v);
  return (
    <div className={`wallbox ${className}`} style={fluid ? { width: "100%", aspectRatio: `${W} / ${g.H}` } : { width: W, height: g.H }}>
      <svg width={fluid ? "100%" : W} height={fluid ? "100%" : g.H} viewBox={`0 0 ${W} ${g.H}`} aria-hidden="true">
        {g.mortar.map((m, i) => (
          <rect key={i} className="u-mortar" x={m.x} y={m.y} width={m.w} height={m.h} />
        ))}
        {g.units.map((u, i) => {
          if (u.sky && mode === "slot") {
            return (
              <g key={i}>
                <path d={u.d} className="u-slot" style={{ opacity: sent ? 0 : 1, transition: "opacity 160ms ease 300ms" }} />
                <path
                  d={u.d}
                  className="u-sky today"
                  style={{ opacity: sent ? 1 : 0, transition: sent ? "opacity 200ms ease 380ms" : "opacity 120ms ease" }}
                />
              </g>
            );
          }
          return <path key={i} d={u.d} className={u.sky ? `u-sky today ${lay ? "hero-lay" : ""}` : "u-face1"} />;
        })}
      </svg>
      {crew ? (
        <AwakeBlock
          width={crewW}
          look={look}
          style={{
            left: px(crewLeft, W),
            top: px(crewTop, g.H),
            width: px(crewW, W),
            height: "auto",
            opacity: mode === "slot" && sent ? 0 : 1,
            transition:
              mode === "slot"
                ? sent
                  ? "top 420ms cubic-bezier(0.32,0.72,0,1), opacity 200ms ease 380ms"
                  : "top 300ms cubic-bezier(0.22,1,0.36,1), opacity 160ms ease"
                : undefined,
          }}
        />
      ) : null}
    </div>
  );
}
