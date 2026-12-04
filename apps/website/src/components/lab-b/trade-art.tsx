import type { ReactNode } from "react";

// T8 option B: line studies of each trade, standing in for a commissioned illustrator's drawings.
// Drawn in code in one ink weight. They show where the drawings go and how big; the illustrator's work replaces them.
const PROPS = {
  viewBox: "0 0 120 64",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function Ground() {
  return <path d="M4 60h112" strokeWidth={1} opacity={0.5} />;
}

const ART: Record<string, ReactNode> = {
  // a tower crane over two courses of blockwork
  "General contracting": (
    <>
      <path d="M30 60V12M36 60V12M30 56l6-6-6-6 6-6-6-6 6-6-6-6 6-6" />
      <path d="M33 4v8M12 12h96M12 16h96M33 4L12 12M33 4l75 8" />
      <path d="M14 16h8v5h-8z" />
      <path d="M86 16v18M83 34h6v4h-6z" />
      <path d="M60 60V52h44v8M60 52v-8h36v8M71 60v-8M82 60v-8M93 60v-8M66 52v-8M77 52v-8M88 52v-8" />
      <Ground />
    </>
  ),
  // a riser with a valve and a pressure gauge
  MEP: (
    <>
      <path d="M40 60V6M48 60V6M36 18h16M36 46h16" />
      <path d="M48 30h40M48 38h40M88 26v16" />
      <circle cx="66" cy="34" r="7" />
      <path d="M66 27v-8M60 19h12" />
      <circle cx="100" cy="34" r="9" />
      <path d="M100 34l5-4M88 34h3" />
      <Ground />
    </>
  ),
  // a curtain wall by floor, one panel being set
  "Aluminium and facades": (
    <>
      <path d="M10 60V6h62v54M10 24h62M10 42h62M30.7 6v54M51.3 6v54" />
      <path d="M84 20h26v18H84z" />
      <path d="M97 6v14M90 20l7-6 7 6" />
      <path d="M76 29h4M76 29l3-2M76 29l3 2" />
      <Ground />
    </>
  ),
  // a trowel over a floor of tiles
  Finishing: (
    <>
      <path d="M8 60l14-16h90l-14 16M30 60l12-16M52 60l11-16M74 60l11-16M96 60l9-12M15 52h92" />
      <path d="M44 36h44v4H44z" />
      <path d="M66 36v-8" />
      <path d="M56 20h20a4 4 0 0 1 0 8H56a4 4 0 0 1 0-8z" />
    </>
  ),
  // an I-beam on a column, bolted
  "Steel structures": (
    <>
      <path d="M36 60V22M54 60V22M32 60h26" />
      <path d="M8 10h104M8 22h104M8 10v12M112 10v12M8 14h104M8 18h104" opacity={0.9} />
      <circle cx="40" cy="28" r="1.6" />
      <circle cx="50" cy="28" r="1.6" />
      <circle cx="40" cy="34" r="1.6" />
      <circle cx="50" cy="34" r="1.6" />
      <Ground />
    </>
  ),
};

export function TradeArt({ name }: { name: string }) {
  const art = ART[name];
  return art ? (
    <svg className="lb-trade-art" {...PROPS}>
      {art}
    </svg>
  ) : null;
}
