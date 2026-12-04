import type { CSSProperties } from "react";

// The open block (DIRECTIONS B3): one body in stone, see-through eye holes, ink pupils.
// Paths from brand/handoff/crew/svg/crew-focused.svg, in a -0.95..0.95 x -1..0 box.
const BODY =
  "m -0.95,-0.8 c 0,-0.1105 0.0895,-0.2 0.2,-0.2 h 1.5 c 0.1105,0 0.2,0.0895 0.2,0.2 v 0.72 C 0.95,-0.0358 0.9142,0 0.87,0 h -1.74 c -0.0442,0 -0.08,-0.0358 -0.08,-0.08 z m 0.5257,0.242 0.0071,0.2544 c 0.0013,0.0462 0.0398,0.0836 0.086,0.0836 h 0.1824 c 0.0462,0 0.0847,-0.0374 0.086,-0.0836 l 0.0065,-0.2328 c 6e-4,-0.0221 -0.0167,-0.041 -0.0388,-0.0423 l -0.2904,-0.017 c -0.0221,-0.0013 -0.0394,0.0156 -0.0388,0.0377 z m 0.4806,0.0216 0.0065,0.2328 c 0.0013,0.0462 0.0398,0.0836 0.086,0.0836 h 0.1824 c 0.0462,0 0.0847,-0.0374 0.086,-0.0836 L 0.4243,-0.558 c 6e-4,-0.0221 -0.0167,-0.039 -0.0388,-0.0377 l -0.2904,0.017 C 0.073,-0.5774 0.0557,-0.5585 0.0563,-0.5364 Z";
const HOLE_L =
  "M -0.4243,-0.558 l 0.0071,0.2544 c 0.0013,0.0462 0.0398,0.0836 0.086,0.0836 h 0.1824 c 0.0462,0 0.0847,-0.0374 0.086,-0.0836 l 0.0065,-0.2328 c 6e-4,-0.0221 -0.0167,-0.041 -0.0388,-0.0423 l -0.2904,-0.017 c -0.0221,-0.0013 -0.0394,0.0156 -0.0388,0.0377 z";
const HOLE_R =
  "M 0.0563,-0.5364 l 0.0065,0.2328 c 0.0013,0.0462 0.0398,0.0836 0.086,0.0836 h 0.1824 c 0.0462,0 0.0847,-0.0374 0.086,-0.0836 L 0.4243,-0.558 c 6e-4,-0.0221 -0.0167,-0.039 -0.0388,-0.0377 l -0.2904,0.017 C 0.073,-0.5774 0.0557,-0.5585 0.0563,-0.5364 Z";

/** Static awake block. `look` moves the pupils (x, y in -1..1). Blinks once after load, then is still. */
export function AwakeBlock({
  width,
  look = { x: 0, y: 0 },
  blink = true,
  className = "",
  style,
}: {
  width: number;
  look?: { x: number; y: number };
  blink?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const h = width / 1.9;
  const px = look.x * 0.045;
  const py = look.y * 0.04;
  return (
    <svg
      className={`crew ${blink ? "blink" : ""} ${className}`}
      width={width}
      height={h}
      viewBox="-0.95 -1 1.9 1"
      aria-hidden="true"
      style={style}
    >
      <path fill="var(--crew)" fillRule="evenodd" d={BODY} />
      <g className="pupils" style={{ transform: `translate(${px}px, ${py}px)` }}>
        <circle cx={-0.187} cy={-0.387} r={0.1045} fill="var(--ink)" />
        <circle cx={0.293} cy={-0.387} r={0.1045} fill="var(--ink)" />
      </g>
      <path className="lid" d={HOLE_L} fill="var(--crew)" />
      <path className="lid" d={HOLE_R} fill="var(--crew)" />
      <circle cx={-0.64} cy={-0.78} r={0.026} fill="#AEA394" />
      <circle cx={0.7} cy={-0.34} r={0.022} fill="#AEA394" />
    </svg>
  );
}
