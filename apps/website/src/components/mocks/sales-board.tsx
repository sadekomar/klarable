import { Pill, Window } from "./chrome";

type Deal = {
  project: string;
  scope: string;
  value: string;
  note?: { tone: "amber" | "green" | "grey" | "red"; text: string };
};

const COLUMNS: { stage: string; count: number; deals: Deal[] }[] = [
  {
    stage: "Inquiry",
    count: 6,
    deals: [
      {
        project: "Hospital, Sheikh Zayed",
        scope: "Chillers, 2 × 400 TR",
        value: "EGP 18.4M",
        note: { tone: "grey", text: "New today" },
      },
    ],
  },
  {
    stage: "RFQ",
    count: 4,
    deals: [
      {
        project: "Warehouse, Ain Sokhna",
        scope: "Fire network, 14,000 m²",
        value: "EGP 6.2M",
        note: { tone: "red", text: "Due in 2 days" },
      },
    ],
  },
  {
    stage: "Quoted",
    count: 5,
    deals: [
      {
        project: "Office tower, New Capital",
        scope: "Curtain wall, 3,200 m²",
        value: "EGP 41.0M",
        note: { tone: "amber", text: "Follow up" },
      },
    ],
  },
  {
    stage: "Won",
    count: 2,
    deals: [
      {
        project: "Compound, 6th of October",
        scope: "Windows, 1,150 units",
        value: "EGP 12.7M",
        note: { tone: "green", text: "Signed" },
      },
    ],
  },
];

/** Klarable Sales: the pipeline from first inquiry to signed quote. */
export function SalesBoard({
  className = "",
  stages = COLUMNS.length,
}: {
  className?: string;
  /** Show only the last N stages, for tight spaces. */
  stages?: number;
}) {
  const columns = COLUMNS.slice(-stages);
  return (
    <Window title="Sales · Pipeline" className={className}>
      <div
        className="grid gap-2.5 p-3"
        style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}
      >
        {columns.map((col) => (
          <div key={col.stage} className="flex min-w-0 flex-col gap-2">
            <div className="flex items-baseline justify-between px-0.5">
              <span className="text-[12px] font-medium">{col.stage}</span>
              <span className="font-mono text-[11px] text-muted tabular-nums">
                {col.count}
              </span>
            </div>
            {col.deals.map((d) => (
              <div
                key={d.project}
                className="flex flex-col gap-1.5 rounded-lg border border-line bg-surface p-2.5"
              >
                <span className="text-[12px] leading-4 font-medium">
                  {d.project}
                </span>
                <span className="text-[11px] leading-4 text-muted">
                  {d.scope}
                </span>
                <span className="font-mono text-[11px] tabular-nums">
                  {d.value}
                </span>
                {d.note && <Pill tone={d.note.tone}>{d.note.text}</Pill>}
              </div>
            ))}
            <div className="h-10 rounded-lg border border-dashed border-line" />
          </div>
        ))}
      </div>
    </Window>
  );
}
