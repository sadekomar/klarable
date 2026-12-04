// T8 option B stand-ins: ink line studies of each trade's work, where a commissioned Egyptian illustrator's
// drawings would go. One pen family (1.2 outline, 0.8 detail), no fills, no faces, no hard hats, good work only.
// Decorative: the trade names are text beside them.

const O = { fill: "none", stroke: "currentColor", strokeWidth: 1.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const D = { ...O, strokeWidth: 0.8 } as const;

function Blockwork() {
  // three courses of running bond, a trowel resting on the top course
  const rows = [
    [4, 18, 32, 46],
    [11, 25, 39],
    [4, 18, 32, 46],
  ];
  return (
    <g>
      {rows.map((xs, r) =>
        xs.map((x) => <rect key={`${r}-${x}`} {...O} x={x} y={40 - r * 8} width={13} height={7} rx={0.6} />),
      )}
      <path {...D} d="M4 40 v7 M60 40 v7 M2 47 H62" />
      <path {...O} d="M30 21 l14 -9 l6 2 l-13 9 z" />
      <path {...D} d="M44 12 l5 -5 M47 9 l3 -3" />
    </g>
  );
}

function Pipework() {
  // a run of pipe with an elbow, two clamps and a pressure gauge on a tee
  return (
    <g>
      <path {...O} d="M4 34 H34 a8 8 0 0 0 8 -8 V8" />
      <path {...O} d="M4 42 H34 a16 16 0 0 0 16 -16 V8" />
      <path {...D} d="M12 31 v14 M24 31 v14 M39 14 h14 M39 22 h14" />
      <path {...D} d="M18 34 v-8 M15 26 h6" />
      <circle {...O} cx={18} cy={18} r={8} />
      <path {...D} d="M18 18 l4 -4 M12 20 h1 M24 20 h-1 M18 12 v1" />
    </g>
  );
}

function Facade() {
  // a curtain wall bay: mullions, transoms, one panel being set, a bracket at the slab edge
  return (
    <g>
      <path {...O} d="M6 4 V46 M24 4 V46 M42 4 V46" />
      <path {...O} d="M6 18 H42 M6 32 H42" />
      <path {...D} d="M9 7 l12 8 M9 21 l12 8 M27 7 l12 8" />
      <rect {...O} x={46} y={22} width={14} height={13} transform="rotate(-8 53 28)" />
      <path {...D} d="M48 20 l-4 -12 M58 18 l2 -10" />
      <path {...O} d="M2 46 H62" />
      <path {...D} d="M42 40 h6 v6" />
    </g>
  );
}

function Tiling() {
  // a laid floor in perspective with spacers, and a notched trowel
  return (
    <g>
      <path {...O} d="M4 44 L14 20 H50 L60 44 Z" />
      <path {...D} d="M7.3 36 H56.7 M10.7 28 H53.3 M23 20 L19 44 M32 20 V44 M41 20 L45 44" />
      <path {...O} d="M20 12 H44 v4 l-2 2 l-2 -2 l-2 2 l-2 -2 l-2 2 l-2 -2 l-2 2 l-2 -2 l-2 2 l-2 -2 l-2 2 l-2 -2 Z" />
      <path {...O} d="M32 12 V6 h6" />
    </g>
  );
}

function Steel() {
  // an I-beam on a column cap, bolted through the end plate
  return (
    <g>
      <path {...O} d="M10 10 H54 M10 22 H54 M10 10 v3 h20 M30 13 v6 M10 22 v-3 h20" />
      <path {...O} d="M54 10 v12" />
      <path {...O} d="M26 22 V46 M38 22 V46 M22 46 H42" />
      <path {...D} d="M30 22 V46 M34 22 V46" />
      <circle {...D} cx={30} cy={27} r={1.3} />
      <circle {...D} cx={34} cy={27} r={1.3} />
      <circle {...D} cx={30} cy={33} r={1.3} />
      <circle {...D} cx={34} cy={33} r={1.3} />
    </g>
  );
}

const DRAWINGS = {
  "General contracting": Blockwork,
  MEP: Pipework,
  "Aluminium and facades": Facade,
  Finishing: Tiling,
  "Steel structures": Steel,
} as const;

export function TradeDrawing({ trade }: { trade: string }) {
  const Draw = DRAWINGS[trade as keyof typeof DRAWINGS];
  if (!Draw) return null;
  return (
    <svg className="lc-trade-draw" viewBox="0 0 64 50" width={64} height={50} aria-hidden="true">
      <Draw />
    </svg>
  );
}
