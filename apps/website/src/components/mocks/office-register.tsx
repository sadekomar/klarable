import { Icon } from "@/components/brand/Icon";

// Klarable Office: the shop drawing register and a takeoff from the approved revision. Sample data.
const DRAWINGS = [
  { no: "SD-104", title: "Façade, levels 5–8", rev: "C", status: { tone: "success", text: "Approved" } },
  { no: "SD-105", title: "Entrance canopy", rev: "B", status: { tone: "info", text: "With consultant" } },
  { no: "SD-106", title: "Roof skylight", rev: "A", status: { tone: "warning", text: "Revise and resubmit" } },
  { no: "SD-098", title: "Façade, levels 1–4", rev: "D", status: { tone: "neutral", text: "Superseded by E" } },
] as const;

const TAKEOFF = [
  { item: "Aluminium profiles", qty: "2,418 kg" },
  { item: "Double glazing", qty: "412 m²" },
  { item: "Brackets and anchors", qty: "1,960 pcs" },
];

const TONE = {
  success: "bg-success-bg text-success-text",
  info: "bg-info-bg text-info-text",
  warning: "bg-warning-bg text-warning-text",
  neutral: "bg-ground-2 text-text-2",
} as const;

export function OfficeRegister({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-surface shadow-md ${className}`}>
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <p className="text-ui-lg">Shop drawings · Office block, Obour</p>
        <p className="text-caption text-text-2">Sample data</p>
      </div>
      <table className="w-full text-left">
        <caption className="sr-only">Shop drawing register (sample data)</caption>
        <thead>
          <tr className="border-b border-line text-caption text-text-2">
            <th scope="col" className="px-4 py-2 font-medium">No.</th>
            <th scope="col" className="hidden px-2 py-2 font-medium sm:table-cell">Drawing</th>
            <th scope="col" className="px-2 py-2 font-medium">Rev</th>
            <th scope="col" className="px-4 py-2 text-right font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="text-ui-sm">
          {DRAWINGS.map((d) => (
            <tr key={d.no} className="border-b border-line last:border-0">
              <td className="px-4 py-2.5 font-mono">{d.no}</td>
              <td className={`hidden px-2 py-2.5 sm:table-cell ${d.status.tone === "neutral" ? "text-text-2 line-through" : ""}`}>{d.title}</td>
              <td className="px-2 py-2.5 font-mono">{d.rev}</td>
              <td className="px-4 py-2.5 text-right">
                <span className={`inline-block rounded-sm px-1.5 py-0.5 text-caption whitespace-nowrap ${TONE[d.status.tone]}`}>{d.status.text}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="grid gap-3 border-t border-line p-4 sm:grid-cols-[1fr_auto]">
        <div className="rounded-lg bg-ground-2 p-3">
          <p className="text-caption text-text-2">
            Takeoff from <span className="font-mono">SD-104</span> rev C
          </p>
          <ul className="mt-2 flex flex-col gap-1 text-ui-sm">
            {TAKEOFF.map((t) => (
              <li key={t.item} className="flex justify-between gap-6">
                <span>{t.item}</span>
                <span className="tabular-nums">{t.qty}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-between gap-3 rounded-lg border border-line p-3">
          <p className="text-caption text-text-2">Work order</p>
          <p className="flex items-center gap-2 text-ui font-medium">
            <Icon name="delivery" size={16} /> <span className="font-mono">WO-231</span> released
          </p>
        </div>
      </div>
    </div>
  );
}
