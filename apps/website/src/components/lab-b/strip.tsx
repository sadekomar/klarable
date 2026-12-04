import { wall } from "@/components/brand/wall.js";
import { AwakeBlock } from "./crew";

const toneClass = (t: string) => (t === "sky-400" ? "u-sky" : t === "stone-400" ? "u-face2" : "u-face1");

/**
 * A short wall strip in running bond: `rows` full courses under a top course of `today` units.
 * mode "rest": the last top unit is today's Sky unit, lowered once by CSS at first paint; the awake block sits after it.
 * mode "slot": the last top unit is the empty slot; the awake block waits above it until `sent`,
 * then is lowered into it and the Sky unit replaces it (crossfade, never a morph).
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
  line = true,
  crew = true,
}: {
  W: number;
  h?: number;
  rows?: number;
  today: number;
  mode?: "rest" | "slot";
  sent?: boolean;
  look?: { x: number; y: number };
  lay?: boolean;
  line?: boolean;
  crew?: boolean;
}) {
  const g = wall({ W, h, rows, today, line, seed: 5 });
  const sky = g.units.find((u) => u.sky)!;
  const crewW = g.uw;
  const crewLeft = mode === "rest" ? sky.x + g.step : sky.x;
  const crewTop = mode === "rest" ? 0 : sent ? 0 : -h * 0.9;
  const crewLine = mode === "rest" && g.line ? { ...g.line, x1: sky.x + g.step + g.uw + g.j } : g.line;
  return (
    <div className="wallbox" style={{ width: W, height: g.H }}>
      <svg width={W} height={g.H} viewBox={`0 0 ${W} ${g.H}`} aria-hidden="true">
        {g.mortar.map((m, i) => (
          <rect key={i} className="u-mortar" x={m.x} y={m.y} width={m.w} height={m.h} />
        ))}
        {g.units.map((u, i) => {
          if (u.sky && mode === "slot") {
            return (
              <path
                key={i}
                d={u.d}
                className="u-sky"
                style={{ opacity: sent ? 1 : 0, transition: sent ? "opacity 200ms ease 380ms" : "opacity 120ms ease" }}
              />
            );
          }
          return <path key={i} d={u.d} className={`${toneClass(u.tone)} ${u.sky && lay ? "hero-lay" : ""}`} />;
        })}
        {crewLine && crewLine.x1 < crewLine.x2 ? (
          <path d={`M${crewLine.x1} ${crewLine.y}H${crewLine.x2}`} className="u-line" strokeWidth={crewLine.width} opacity={0.7} />
        ) : null}
      </svg>
      {crew ? (
      <AwakeBlock
        width={crewW}
        look={look}
        style={{
          left: crewLeft,
          top: crewTop,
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
