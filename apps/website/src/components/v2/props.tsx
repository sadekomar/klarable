// Flat illustration props in the crew's colours, Family-style: a few bold shapes around the characters.
// Each prop is a small SVG in its own box; place them absolutely. They pop in once (scale 0 to 1, no bounce
// past 1.06) and then stay still, so the crew is the only thing that moves.

const C = {
  blue: "#2D6AA3",
  sky: "#7AB3E0",
  sun: "#F3B23E",
  coral: "#C45439",
  ink: "#1D2B45",
  wall: "#E4E9F0",
  joint: "#CBD3DE",
  white: "#FFFFFF",
};

export type PropKind = "sparkle" | "dot" | "hardhat" | "cone" | "plane" | "check" | "clipboard" | "brick" | "bolt" | "sun" | "trowel";

export function Prop({ kind, size = 40, color, className = "", style }: { kind: PropKind; size?: number; color?: string; className?: string; style?: React.CSSProperties }) {
  const s = { width: size, height: size, ...style };
  const p = { className: `pointer-events-none ${className}`, style: s, "aria-hidden": true as const };
  switch (kind) {
    case "sparkle":
      return (
        <svg viewBox="0 0 40 40" {...p}>
          <path d="M20 2c1.6 9 3.2 13.6 18 18-14.8 4.4-16.4 9-18 18-1.6-9-3.2-13.6-18-18C16.8 15.6 18.4 11 20 2Z" fill={color ?? C.sun} />
        </svg>
      );
    case "dot":
      return (
        <svg viewBox="0 0 40 40" {...p}>
          <circle cx="20" cy="20" r="18" fill={color ?? C.sky} />
        </svg>
      );
    case "sun":
      return (
        <svg viewBox="0 0 40 40" {...p}>
          <circle cx="20" cy="20" r="19" fill={color ?? C.sun} />
          <path d="M9 21c3-7 9-11 16-11" stroke={C.white} strokeWidth="3.4" strokeLinecap="round" fill="none" opacity=".55" />
        </svg>
      );
    case "hardhat":
      return (
        <svg viewBox="0 0 64 48" {...p} style={{ ...s, height: size * 0.75 }}>
          <path d="M8 34c0-14 10.7-25 24-25s24 11 24 25Z" fill={color ?? C.sun} />
          <path d="M28 9.4h8v15h-8z" fill="#E29A14" />
          <rect x="2" y="32" width="60" height="9" rx="4.5" fill={color ?? C.sun} />
          <path d="M14 26c1.5-6 5-10 10-12.5" stroke={C.white} strokeWidth="3" strokeLinecap="round" fill="none" opacity=".6" />
        </svg>
      );
    case "cone":
      return (
        <svg viewBox="0 0 48 56" {...p} style={{ ...s, height: size * 1.17 }}>
          <path d="M18 4h12l12 44H6Z" fill={color ?? C.coral} />
          <path d="M14.5 20h19l2.4 9H12.1Z" fill={C.white} />
          <path d="M10.6 35h26.8l1.9 7H8.7Z" fill={C.white} />
          <rect x="2" y="46" width="44" height="8" rx="3" fill={C.ink} />
        </svg>
      );
    case "plane":
      return (
        <svg viewBox="0 0 48 40" {...p}>
          <path d="M2 18 46 2 34 38 24 26Z" fill={color ?? C.white} stroke={C.ink} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M24 26 46 2 16 22v14l8-10Z" fill={C.sky} stroke={C.ink} strokeWidth="2.4" strokeLinejoin="round" />
        </svg>
      );
    case "check":
      return (
        <svg viewBox="0 0 40 40" {...p}>
          <circle cx="20" cy="20" r="19" fill={color ?? C.blue} />
          <path d="m11 20.5 6 6 12-13" stroke={C.white} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case "clipboard":
      return (
        <svg viewBox="0 0 44 56" {...p} style={{ ...s, height: size * 1.27 }}>
          <rect x="2" y="6" width="40" height="48" rx="7" fill={color ?? C.sky} />
          <rect x="8" y="12" width="28" height="36" rx="3" fill={C.white} />
          <rect x="14" y="2" width="16" height="9" rx="3" fill={C.ink} />
          {[20, 29, 38].map((y) => (
            <g key={y}>
              <path d={`m12 ${y} 2.6 2.6 4.6-5`} stroke={C.blue} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <rect x="22" y={y - 1.5} width="10" height="3" rx="1.5" fill={C.joint} />
            </g>
          ))}
        </svg>
      );
    case "brick":
      return (
        <svg viewBox="0 0 56 30" {...p} style={{ ...s, height: size * 0.54 }}>
          <rect x="1" y="1" width="54" height="28" rx="5" fill={color ?? C.wall} />
          <rect x="1" y="22" width="54" height="7" rx="3" fill={C.joint} />
        </svg>
      );
    case "bolt":
      return (
        <svg viewBox="0 0 40 40" {...p}>
          <path d="M22 2 6 23h12l-2 15 18-22H21Z" fill={color ?? C.sun} />
        </svg>
      );
    case "trowel":
      return (
        <svg viewBox="0 0 56 40" {...p}>
          <path d="M4 28 30 6l20 6-26 22Z" fill={color ?? C.joint} />
          <path d="M30 6 50 12" stroke={C.white} strokeWidth="2" opacity=".7" />
          <rect x="40" y="26" width="16" height="8" rx="4" transform="rotate(-38 48 30)" fill={C.coral} />
          <path d="M36 24 43 30" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
}

/** A prop placed in a scene, popping in when the scene first shows (CSS: .k-pop, staggered by --d). */
export function Placed({ kind, x, y, size, rotate = 0, color, delay = 0 }: { kind: PropKind; x: string; y: string; size: number; rotate?: number; color?: string; delay?: number }) {
  return (
    <span className="k-pop absolute" style={{ left: x, top: y, ["--d" as string]: `${delay}ms`, ["--r" as string]: `${rotate}deg` }}>
      <Prop kind={kind} size={size} color={color} />
    </span>
  );
}

export const PROP_COLORS = C;
