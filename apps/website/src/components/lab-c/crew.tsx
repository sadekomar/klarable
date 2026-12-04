// The open block (DIRECTIONS B3): one body, stone, see-through eye holes, ink pupils. Static SVG; the CSS in
// lab-c.css gives it one blink, the lids and the gaze. Never on the PDF, owner data, prices or founders.

const BODY =
  "m -0.95,-0.8 c 0,-0.1105 0.0895,-0.2 0.2,-0.2 h 1.5 c 0.1105,0 0.2,0.0895 0.2,0.2 v 0.72 C 0.95,-0.0358 0.9142,0 0.87,0 h -1.74 c -0.0442,0 -0.08,-0.0358 -0.08,-0.08 z m 0.5257,0.242 0.0071,0.2544 c 0.0013,0.0462 0.0398,0.0836 0.086,0.0836 h 0.1824 c 0.0462,0 0.0847,-0.0374 0.086,-0.0836 l 0.0065,-0.2328 c 6e-4,-0.0221 -0.0167,-0.041 -0.0388,-0.0423 l -0.2904,-0.017 c -0.0221,-0.0013 -0.0394,0.0156 -0.0388,0.0377 z m 0.4806,0.0216 0.0065,0.2328 c 0.0013,0.0462 0.0398,0.0836 0.086,0.0836 h 0.1824 c 0.0462,0 0.0847,-0.0374 0.086,-0.0836 L 0.4243,-0.558 c 6e-4,-0.0221 -0.0167,-0.039 -0.0388,-0.0377 l -0.2904,0.017 C 0.073,-0.5774 0.0557,-0.5585 0.0563,-0.5364 Z";

export const STONE = "#CDC2B3";

export function AwakeBlock({
  width,
  look = 0,
  className = "",
}: {
  width: number;
  /** Gaze: -1 left, 0 ahead, 1 right. */
  look?: number;
  className?: string;
}) {
  const dx = Math.max(-1, Math.min(1, look)) * 0.05;
  return (
    <svg
      className={`lc-awake ${className}`}
      width={width}
      height={width / 1.9}
      viewBox="-0.95 -1 1.9 1"
      aria-hidden="true"
      style={{ ["--look" as string]: `${dx}px` }}
    >
      <path fill={STONE} fillRule="evenodd" d={BODY} />
      <g className="lc-pupils" style={{ transform: `translateX(${dx}px)` }}>
        <circle cx="-0.187" cy="-0.387" r="0.1045" fill="#1D2B45" />
        <circle cx="0.293" cy="-0.387" r="0.1045" fill="#1D2B45" />
      </g>
      <g className="lc-lids" fill={STONE}>
        <rect x="-0.44" y="-0.62" width="0.4" height="0.43" />
        <rect x="0.04" y="-0.62" width="0.4" height="0.43" />
      </g>
      <circle cx="-0.64" cy="-0.78" r="0.026" fill="#AEA394" />
      <circle cx="0.7" cy="-0.34" r="0.022" fill="#AEA394" />
    </svg>
  );
}
