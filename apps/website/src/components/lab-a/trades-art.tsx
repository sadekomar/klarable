import type { ReactNode } from "react";

// T8, option B: line studies of the five trades, standing in for a commissioned illustrator's drawings.
// Brand pen: 1.0 outline, 0.7 detail, ink only, no faces, no hard hats, no crane as an emblem. Good work only.
const PIPE = "M6 40H26a6 6 0 0 0 6-6V10";

const ART: Record<string, ReactNode> = {
  // General contracting: a blockwork corner going up course by course, string line on its pins.
  "General contracting": (
    <>
      <path className="o" d="M4 42H60" />
      <path className="o" d="M8 42V24H44V42M8 30H44M8 36H44M44 24V18H26V24" />
      <path className="d" d="M17 24V30M26 24V30M35 24V30M12.5 30V36M21.5 30V36M30.5 30V36M39.5 30V36M17 36V42M26 36V42M35 36V42M35 18V24" />
      <path className="d" d="M8 12V42M54 12V42M8 14H54" />
      <circle className="o" cx="8" cy="11" r="2" />
      <circle className="o" cx="54" cy="11" r="2" />
    </>
  ),
  // MEP: a riser with an elbow, a valve and the pressure gauge on test.
  MEP: (
    <>
      <path d={PIPE} className="pipe-o" />
      <path d={PIPE} className="pipe-i" />
      <path className="o" d="M28.5 18H35.5M28.5 24H35.5M22 37V43M16 37V43" />
      <path className="o" d="M36 21H44" />
      <circle className="o" cx="50" cy="21" r="6" />
      <path className="d" d="M50 21L53.4 17.6M45.6 21H46.6M50 16.6V17.6M54.4 21H53.4" />
      <path className="d" d="M4 44H60" />
    </>
  ),
  // Aluminium and facades: a stick curtain wall, one panel going in on its brackets.
  "Aluminium and facades": (
    <>
      <path className="o" d="M6 44V6M22 44V6M38 44V6M6 6H38M6 18H38M6 31H38M6 44H38" />
      <path className="o" d="M44 20L58 17V31L44 34Z" />
      <path className="d" d="M38 22H44M38 33H44M10 10L18 14M26 22L34 27M10 35L17 40" />
      <path className="d" d="M2 44H62" />
    </>
  ),
  // Finishing: floor tiles set on a grid, a notched trowel beside the next row.
  Finishing: (
    <>
      <path className="o" d="M4 44L14 24H50L60 44Z" />
      <path className="d" d="M9 34H55M12 28H52M23 24L20 44M32 24V44M41 24L44 44" />
      <path className="o" d="M36 16H54L52 20H38Z" />
      <path className="d" d="M39 20V21.5M42 20V21.5M45 20V21.5M48 20V21.5M51 20V21.5M45 16V10H49" />
    </>
  ),
  // Steel structures: a column and beam, the end plate bolted.
  "Steel structures": (
    <>
      <path className="o" d="M10 4V44M14 4V44M22 4V44M26 4V44" />
      <path className="o" d="M26 14H60M26 30H60M26 17H60M26 27H60" />
      <path className="o" d="M26 11V33H30V11Z" />
      <circle className="d" cx="34" cy="20" r="1.4" />
      <circle className="d" cx="34" cy="24" r="1.4" />
      <path className="d" d="M4 44H34" />
    </>
  ),
};

export function TradeArt({ name }: { name: string }) {
  const art = ART[name];
  if (!art) return null;
  return (
    <svg className="la-trade-art" viewBox="0 0 64 48" aria-hidden="true">
      {art}
    </svg>
  );
}
