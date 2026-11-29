import { Pill, Window } from "./chrome";

const DRAWINGS = [
  { no: "SD-104", title: "Curtain wall, levels 5–8", rev: "C", status: { tone: "green", text: "Approved" } },
  { no: "SD-105", title: "Entrance canopy", rev: "B", status: { tone: "blue", text: "With consultant" } },
  { no: "SD-106", title: "Skylight, atrium", rev: "A", status: { tone: "amber", text: "Revise and resubmit" } },
] as const;

const TAKEOFF = [
  { item: "6063-T6 profiles", qty: "2,418 kg" },
  { item: "Glass 6+12+6 low-e", qty: "412 m²" },
  { item: "Brackets and anchors", qty: "1,960 pcs" },
];

/** Klarable Office: the drawing register and what goes to the factory. */
export function OfficeRegister({ className = "" }: { className?: string }) {
  return (
    <Window title="Office · Tower B · Shop drawings" className={className}>
      <div className="flex flex-col gap-4 p-4">
        <table className="w-full text-left text-[12px]">
          <thead className="font-mono text-[10px] tracking-[0.04em] text-muted uppercase">
            <tr>
              <th className="pb-2 font-normal">No.</th>
              <th className="pb-2 font-normal">Drawing</th>
              <th className="pb-2 font-normal">Rev</th>
              <th className="pb-2 text-right font-normal">Status</th>
            </tr>
          </thead>
          <tbody>
            {DRAWINGS.map((d) => (
              <tr key={d.no} className="border-t border-line">
                <td className="py-2 font-mono tabular-nums">{d.no}</td>
                <td className="py-2 pr-2">{d.title}</td>
                <td className="py-2 font-mono">{d.rev}</td>
                <td className="py-2 text-right">
                  <Pill tone={d.status.tone}>{d.status.text}</Pill>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <div className="rounded-lg bg-paper p-3">
            <p className="font-mono text-[10px] tracking-[0.04em] text-muted uppercase">
              Takeoff from SD-104 rev C
            </p>
            <ul className="mt-2 flex flex-col gap-1">
              {TAKEOFF.map((t) => (
                <li key={t.item} className="flex justify-between gap-4 text-[12px]">
                  <span>{t.item}</span>
                  <span className="font-mono tabular-nums">{t.qty}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-between gap-2 rounded-lg border border-line p-3">
            <p className="font-mono text-[10px] tracking-[0.04em] text-muted uppercase">
              Work order
            </p>
            <p className="text-[12px] font-medium">WO-231 to factory</p>
            <Pill tone="green">Released</Pill>
          </div>
        </div>
      </div>
    </Window>
  );
}
