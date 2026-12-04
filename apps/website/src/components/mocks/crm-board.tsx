import { Icon } from "@/components/brand/Icon";

// Klarable CRM: the pipeline. Sample data shared with the other mocks: Tower B is on site (Field), Office block,
// Obour is in the technical office (Office); RFQs and quotes are projects not started yet (data-rules.md).
const COLUMNS = [
  {
    name: "RFQ",
    deals: [
      { title: "Towers C-D, Mostakbal City", meta: "Structure and blockwork", value: "EGP 38.5M", tag: { tone: "warning", text: "Due in 2 days" } },
      { title: "Factory hall, 10th of Ramadan", meta: "Steel structure, 4,200 m²", value: "EGP 6.2M", tag: null },
    ],
  },
  {
    name: "Quoted",
    deals: [
      { title: "Villa 4, New Zayed", meta: "Full construction", value: "EGP 18.4M", tag: { tone: "neutral", text: "Follow up today" } },
      { title: "Showroom fit-out, Heliopolis", meta: "Finishes and MEP", value: "EGP 3.1M", tag: null },
    ],
  },
  {
    name: "Won",
    deals: [
      { title: "Tower B, New Cairo", meta: "Structure and blockwork", value: "EGP 12.7M", tag: { tone: "success", text: "On site" } },
      { title: "Office block, Obour", meta: "Façade and glazing", value: "EGP 41.0M", tag: { tone: "success", text: "In the technical office" } },
    ],
  },
] as const;

const TONE = {
  warning: "bg-warning-bg text-warning-text",
  success: "bg-success-bg text-success-text",
  neutral: "bg-ground-2 text-text-2",
} as const;

export function CrmBoard({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-surface shadow-md ${className}`}>
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <p className="text-ui-lg">Pipeline</p>
        <p className="text-caption text-text-2">Sample data</p>
      </div>
      <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-3">
        {COLUMNS.map((c) => (
          <div key={c.name} className="flex min-w-0 flex-col gap-2 rounded-lg bg-ground-2 p-2">
            <div className="flex items-center justify-between px-1 pt-1 text-ui">
              <span className="font-medium">{c.name}</span>
              <span className="text-text-2 tabular-nums">{c.deals.length}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-col">
            {c.deals.map((d) => (
              <div key={d.title} className="flex flex-col gap-1.5 rounded-md border border-line bg-surface p-3">
                <p className="text-ui font-medium">{d.title}</p>
                <p className="text-caption text-text-2">{d.meta}</p>
                <p className="text-ui-sm tabular-nums">{d.value}</p>
                {d.tag ? (
                  <span className={`inline-flex w-fit items-center gap-1 rounded-sm px-1.5 py-0.5 text-caption ${TONE[d.tag.tone]}`}>
                    {d.tag.tone === "warning" ? <Icon name="time" size={16} /> : null}
                    {d.tag.text}
                  </span>
                ) : null}
              </div>
            ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
