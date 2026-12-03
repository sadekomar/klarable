import type { ReactNode } from "react";
import { DATA } from "./data";

// Simplified, redrawn product screens in English (not screenshots). One sample dataset for the whole page:
// Tower B, New Cairo on Wednesday 2 December 2026 (an Egyptian working day). Sample data, labelled.

export function PhoneFrame({ children, className = "", label, interactive = false, tall = true, time = "17:42" }: { children: ReactNode; className?: string; label?: string; interactive?: boolean; tall?: boolean; time?: string }) {
  return (
    <div className={`rounded-[46px] bg-[#1D2B45] p-[9px] shadow-[0_30px_60px_-30px_rgba(29,43,69,0.45)] ${className}`} role={interactive ? "group" : "img"} aria-label={label}>
      <div className={`relative flex flex-col overflow-hidden rounded-[38px] bg-surface ${tall ? "aspect-[390/800]" : "aspect-[390/720]"}`}>
        <div className="flex h-11 shrink-0 items-center justify-between px-7 pt-1 text-[13px] font-medium text-[#1D2B45]">
          <span className="font-mono">{time}</span>
          <span className="h-[22px] w-[86px] rounded-full bg-[#1D2B45]" />
          <span className="flex items-end gap-[2px]" aria-hidden>
            {[5, 8, 11, 14].map((h) => (
              <span key={h} className="w-[3px] rounded-sm bg-[#1D2B45]" style={{ height: h }} />
            ))}
          </span>
        </div>
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      </div>
    </div>
  );
}

function AppBar({ title, sub, step }: { title: string; sub?: string; step?: string }) {
  return (
    <div className="border-b border-[#EDF0F4] px-5 pt-2 pb-4">
      <div className="flex items-center justify-between gap-2 text-[13px] text-[#556176]">
        <span className="min-w-0 truncate">{DATA.site}</span>
        {step ? <span className="shrink-0 font-mono whitespace-nowrap">{step}</span> : null}
      </div>
      <p className="mt-2 text-[22px] leading-7 font-semibold tracking-[-0.01em] text-[#1D2B45]">{title}</p>
      {sub ? <p className="mt-1 text-[14px] text-[#556176]">{sub}</p> : null}
    </div>
  );
}

const Stepper = ({ n }: { n: number }) => (
  <span className="flex items-center gap-3">
    <span className="grid size-8 place-items-center rounded-full border border-[#D8DDE5] text-[18px] leading-none text-[#1D2B45]">−</span>
    <span className="w-6 text-center text-[17px] font-semibold tabular-nums text-[#1D2B45]">{n}</span>
    <span className="grid size-8 place-items-center rounded-full bg-[#1D2B45] text-[18px] leading-none text-on-action">+</span>
  </span>
);

export function PeopleScreen() {
  return (
    <>
      <AppBar title="People on site" sub="Count each trade. Subcontractors are kept apart." step="2 / 9" />
      <ul className="flex flex-col px-5">
        {DATA.people.map((p) => (
          <li key={p.trade} className="flex items-center justify-between border-b border-[#EDF0F4] py-4">
            <span>
              <span className="block text-[16px] font-medium text-[#1D2B45]">{p.trade}</span>
              <span className="text-[13px] text-[#556176]">{p.who}</span>
            </span>
            <Stepper n={p.count} />
          </li>
        ))}
      </ul>
      <div className="mt-auto flex items-center justify-between px-5 pt-4 pb-6">
        <span className="rounded-full bg-[#EEF3FA] px-3 py-1.5 text-[14px] font-medium whitespace-nowrap text-[#1D2B45]">{DATA.total} on site</span>
        <span className="rounded-full bg-[#1D2B45] px-4 py-2.5 text-[14px] font-medium whitespace-nowrap text-on-action">Next</span>
      </div>
    </>
  );
}

export function DelaysScreen() {
  return (
    <>
      <AppBar title="Delays and obstacles" sub="What stopped work today, and for how long." step="5 / 9" />
      <div className="flex flex-col gap-3 px-5 pt-4">
        {DATA.delays.map((d) => (
          <div key={d.what} className="rounded-2xl border border-[#EDF0F4] p-4">
            <div className="flex items-start justify-between gap-3">
              <p className="text-[16px] leading-6 font-medium text-[#1D2B45]">{d.what}</p>
              <span className={`shrink-0 rounded-full px-2.5 py-1 text-[13px] font-medium ${d.open ? "bg-[#FFF4D6] text-[#8A5A00]" : "bg-[#EEF1F5] text-[#556176]"}`}>{d.open ? "Open" : "Closed"}</span>
            </div>
            <p className="mt-1 text-[14px] text-[#556176]">{d.detail}</p>
          </div>
        ))}
        <div className="rounded-2xl border border-dashed border-[#CBD3DE] p-4 text-center text-[15px] font-medium text-[#2D6AA3]">+ Add a delay</div>
      </div>
    </>
  );
}

export function SignScreen({ sent = false }: { sent?: boolean }) {
  return (
    <>
      <AppBar title="Sign and send" sub="Check the day, then sign." step="9 / 9" />
      <ul className="flex flex-col px-5 pt-1">
        {DATA.summary.map(([k, v]) => (
          <li key={k} className="flex justify-between border-b border-[#EDF0F4] py-3 text-[15px]">
            <span className="text-[#556176]">{k}</span>
            <span className="font-medium text-[#1D2B45] tabular-nums">{v}</span>
          </li>
        ))}
      </ul>
      <div className="mx-5 mt-4 rounded-2xl border border-[#EDF0F4] p-3">
        <svg viewBox="0 0 300 70" className="h-14 w-full" aria-hidden>
          <path d="M14 48c18-30 26-34 30-20s-6 24 4 18 16-30 26-26-2 26 10 22 14-18 26-16 6 14 18 10 30-14 48-12 36 6 64 2" fill="none" stroke="#1D2B45" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
        <p className="border-t border-[#EDF0F4] pt-2 text-[13px] text-[#556176]">{DATA.engineer}, site engineer</p>
      </div>
      <div className="mt-auto px-5 pt-4 pb-6">
        <span className={`flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[16px] font-medium ${sent ? "bg-[#ECF8F0] text-[#15803D]" : "bg-[#1D2B45] text-on-action"}`}>
          {sent ? <>✓ Sent {DATA.sentAt}</> : "Send report"}
        </span>
      </div>
    </>
  );
}

export type SiteRow = { site: string; status: "sent" | "late" | "reminded"; at?: string; people?: number; open?: number };

export function StatusPill({ row }: { row: SiteRow }) {
  if (row.status === "sent")
    return <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECF8F0] px-2.5 py-1 text-[13px] font-medium whitespace-nowrap text-[#15803D]">✓ <span className="font-mono">{row.at}</span><span className="sr-only">sent</span></span>;
  if (row.status === "reminded")
    return <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3FA] px-2.5 py-1 text-[13px] font-medium whitespace-nowrap text-[#2D6AA3]">Reminded</span>;
  return <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1EC] px-2.5 py-1 text-[13px] font-medium whitespace-nowrap text-[#C4320A]"><span className="size-1.5 rounded-full bg-[#C4320A]" /> Not sent</span>;
}

export function OwnerScreen({ rows, onRemind }: { rows: SiteRow[]; onRemind?: () => void }) {
  const sent = rows.filter((r) => r.status === "sent").length;
  return (
    <>
      <div className="border-b border-[#EDF0F4] px-5 pt-2 pb-4">
        <p className="text-[13px] text-[#556176]">Today, {DATA.day}</p>
        <p className="mt-2 text-[22px] leading-7 font-semibold text-[#1D2B45] tabular-nums">{sent} of {rows.length} sites sent</p>
      </div>
      <ul className="flex flex-col px-5">
        {rows.map((r) => (
          <li key={r.site} className="flex items-center justify-between gap-3 border-b border-[#EDF0F4] py-3.5">
            <span className="min-w-0">
              <span className="line-clamp-2 block text-[14px] leading-5 font-medium text-[#1D2B45]">{r.site}</span>
              <span className="block text-[13px] leading-5 whitespace-nowrap text-[#556176]">{r.people ? `${r.people} people` : "No report yet"}{r.open ? ` · ${r.open} delay` : ""}</span>
            </span>
            {r.status === "late" && onRemind ? (
              <button type="button" onClick={onRemind} className="k-press min-h-11 shrink-0 rounded-full bg-[#1D2B45] px-5 text-[14px] font-medium text-on-action">Remind</button>
            ) : (
              <span className="shrink-0"><StatusPill row={r} /></span>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-auto px-5 pb-5 text-[12px] text-[#5F6B7E]">Sample data</p>
    </>
  );
}

export function Laptop({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <div className="rounded-t-[18px] border-[10px] border-b-0 border-[#1D2B45] bg-surface">
        <div className="aspect-[16/10] overflow-hidden">{children}</div>
      </div>
      <div className="mx-[-6%] h-4 rounded-b-[14px] bg-[#CBD3DE]" />
    </div>
  );
}

export function Dashboard({ rows, tab, onTab, compact = false }: { rows: SiteRow[]; tab: "today" | "week"; onTab?: (t: "today" | "week") => void; compact?: boolean }) {
  return (
    <div className="flex h-full text-[#1D2B45]">
      <div className={`hidden w-[22%] shrink-0 flex-col gap-2 border-r border-[#EDF0F4] bg-[#F7F9FC] p-4 text-[12px] ${compact ? "" : "sm:flex"}`}>
        <span className="mb-2 font-semibold">Klarable Field</span>
        {["Today", "Sites", "Reports", "Delays", "Week"].map((x, i) => (
          <span key={x} className={`rounded-lg px-2 py-1.5 ${i === 0 ? "bg-surface font-medium shadow-sm" : "text-[#556176]"}`}>{x}</span>
        ))}
      </div>
      <div className={`flex min-w-0 flex-1 flex-col p-[4%] ${compact ? "pl-[6%]" : ""}`}>
        <div className="flex items-start justify-between gap-3">
          <span className="flex flex-col text-[clamp(12px,1.3vw,16px)] font-semibold whitespace-nowrap">
            {tab === "today" ? `Today, ${DATA.dayShort}` : "This week"}
            {tab === "week" ? <span className="text-[11px] font-normal text-[#556176]">Sat 28 Nov to Wed 2 Dec</span> : null}
          </span>
          <span className="flex shrink-0 rounded-full bg-[#EEF1F5] p-0.5 text-[clamp(10px,1vw,12px)]">
            {(["today", "week"] as const).map((t) => (
              <button key={t} type="button" aria-pressed={tab === t} onClick={() => onTab?.(t)} className={`min-h-11 rounded-full px-4 font-medium ${tab === t ? "bg-[#1D2B45] text-on-action" : "text-[#556176]"}`}>
                {t === "today" ? "Today" : "Week"}
              </button>
            ))}
          </span>
        </div>
        {tab === "today" ? (
          <table className="mt-[3%] w-full text-left text-[clamp(9px,0.95vw,12px)]">
            <thead className="text-[#5F6B7E]">
              <tr><th className="w-[42%] py-1.5 font-medium">Site</th><th className="font-medium">Report</th><th className="text-right font-medium">People</th><th className={`text-right font-medium ${compact ? "hidden" : ""}`}>Open delays</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.site} className="border-t border-[#EDF0F4]">
                  <td className="max-w-0 truncate py-[1.4%] pr-2 font-medium whitespace-nowrap">{compact ? r.site.split(",")[0] : r.site}</td>
                  <td className="whitespace-nowrap"><StatusPill row={r} /></td>
                  <td className="text-right tabular-nums">{r.people ?? "–"}</td>
                  <td className={`text-right tabular-nums ${compact ? "hidden" : ""}`}>{r.open ?? 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <Week />
        )}
      </div>
    </div>
  );
}

function Week() {
  const max = Math.max(...DATA.week.map((d) => d.people ?? 0));
  return (
    <div className="mt-[4%] flex flex-1 flex-col">
      <div className="flex h-[150px] items-end gap-[3%]">
        {DATA.week.map((d) => (
          <div key={d.day} className="flex flex-1 flex-col items-center gap-1.5">
            {d.people ? (
              <>
                <span className="text-[clamp(9px,0.9vw,11px)] tabular-nums text-[#556176]">{d.people}</span>
                <div className="w-full rounded-t-md bg-[#2D6AA3]" style={{ height: Math.round((d.people / max) * 110) }} />
              </>
            ) : (
              <div className="grid h-[110px] w-1/2 place-items-center rounded-md bg-[#F2F4F7] text-[11px] text-[#5F6B7E]">Off</div>
            )}
            <span className="text-[clamp(9px,0.9vw,11px)] whitespace-nowrap text-[#556176]">{d.day === "Wed" ? "Today" : d.day}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[clamp(9px,0.95vw,12px)] text-[#556176]">{DATA.weekLine}</p>
    </div>
  );
}

const PDF_ROWS: [string, string][] = [
  ["People on site", "26"],
  ["Equipment", "Crane, pump"],
  ["Work done", "Formwork 70%"],
  ["Deliveries", "Rebar, 12 t"],
  ["Delays", "Wind, crane, 3 h"],
  ["Safety", "No incidents"],
  ["Tomorrow", "Pour L8 slab"],
];
const PDF_ROWS_LARGE: [string, string][] = [
  ["People on site", "26: steel fixers 8, carpenters 6, masons 7, labourers 5"],
  ["Equipment", "Tower crane, concrete pump"],
  ["Work done", "Level 8 slab formwork, 70%. Blockwork level 7, 40%."],
  ["Deliveries", "Rebar, 12 tonnes (13:20). Blocks, 2,400."],
  ["Delays", "Wind stopped the tower crane, 11:00 to 14:00. Open."],
  ["Safety", "Safety talk done. No incidents."],
  ["Tomorrow's plan", "Pour the level 8 slab if the wind allows."],
];

export function PdfPage({ className = "", large = false }: { className?: string; large?: boolean }) {
  const rows = large ? PDF_ROWS_LARGE : PDF_ROWS;
  return (
    <div
      className={`rounded-md bg-surface text-left text-[#1D2B45] shadow-[0_24px_50px_-28px_rgba(29,43,69,0.5)] ring-1 ring-[#E4E9F0] ${large ? "p-6" : "aspect-[210/297] p-[7%]"} ${className}`}
      role="img"
      aria-label="A one-page PDF of the daily report (sample data)"
    >
      <div className="flex items-start justify-between gap-4 border-b border-[#1D2B45] pb-3">
        <span>
          <span className={`block font-semibold ${large ? "text-[20px]" : "text-[clamp(11px,1vw,13px)]"}`}>Daily site report</span>
          <span className={`block text-[#556176] ${large ? "text-[15px]" : "text-[clamp(11px,0.85vw,12px)]"}`}>{DATA.site} · {DATA.day}</span>
        </span>
        <span className={`font-mono whitespace-nowrap text-[#556176] ${large ? "text-[13px]" : "text-[10px]"}`}>{DATA.number}</span>
      </div>
      {rows.map(([k, v]) => (
        <div key={k} className={`flex justify-between gap-4 border-b border-[#EDF0F4] ${large ? "py-2.5 text-[15px] leading-6" : "py-[2.4%] text-[clamp(11px,0.8vw,12px)]"}`}>
          <span className="shrink-0 text-[#556176]">{k}</span>
          <span className="text-right font-medium">{v}</span>
        </div>
      ))}
      {large ? (
        <div className="flex items-center justify-between gap-4 border-b border-[#EDF0F4] py-2.5 text-[15px]">
          <span className="text-[#556176]">Photos</span>
          <span className="flex gap-2">
            {[["#CFE6F8", "#7AB3E0", "09:12"], ["#FCE9C4", "#F3B23E", "11:40"], ["#F6D5CB", "#C45439", "15:05"]].map(([sky, block, t]) => (
              <span key={t} className="flex flex-col items-center gap-0.5">
                <svg viewBox="0 0 56 40" className="h-10 w-14 rounded-lg" aria-hidden>
                  <rect width="56" height="40" fill={sky} />
                  <rect y="28" width="56" height="12" fill="#E4E9F0" />
                  <rect x="10" y="13" width="22" height="15" fill={block} />
                  <path d="M38 28V6h2v22M40 7h12" stroke="#1D2B45" strokeWidth="1.6" fill="none" />
                </svg>
                <span className="font-mono text-[10px] text-[#556176]">{t}</span>
              </span>
            ))}
          </span>
        </div>
      ) : null}
      <div className={`mt-4 grid grid-cols-2 gap-4 text-[#556176] ${large ? "text-[13px]" : "text-[11px]"}`}>
        <span className="border-t border-[#1D2B45] pt-1">{DATA.engineer}, site engineer</span>
        <span className="border-t border-[#1D2B45] pt-1">{DATA.manager}, project manager</span>
      </div>
    </div>
  );
}

export function MailWindow({ arrived }: { arrived: boolean }) {
  const rows = [
    { from: "Klarable Field", subject: `${DATA.site}: daily report, ${DATA.dayShort}`, at: "17:43", fresh: true },
    { from: "Klarable Field", subject: "Warehouse 3, Sokhna: daily report, Wed 2 Dec", at: "17:16" },
    { from: "Klarable Field", subject: "Villa 12, Sheikh Zayed: daily report, Wed 2 Dec", at: "16:59" },
    { from: "Klarable Field", subject: `${DATA.site}: daily report, Tue 1 Dec`, at: "Yesterday" },
  ];
  const shown = (arrived ? rows : rows.slice(1)).slice(0, 3);
  return (
    <div className="overflow-hidden rounded-2xl bg-surface shadow-[0_24px_50px_-30px_rgba(29,43,69,0.45)] ring-1 ring-[#E4E9F0]" role="img" aria-label="An email inbox with the daily report PDFs (sample data)">
      <div className="flex items-center gap-1.5 border-b border-[#EDF0F4] px-4 py-3">
        {["#E4E9F0", "#E4E9F0", "#E4E9F0"].map((c, i) => <span key={i} className="size-2.5 rounded-full" style={{ background: c }} />)}
        <span className="ml-3 text-[13px] font-medium text-[#1D2B45]">Inbox</span>
        <span className="ml-auto rounded-full bg-[#1D2B45] px-2 text-[12px] text-on-action tabular-nums">{arrived ? 4 : 3}</span>
      </div>
      <ul>
        {shown.map((r) => (
          <li key={r.subject} className={`flex items-center gap-3 border-b border-[#EDF0F4] px-4 py-3 text-[13px] last:border-0 ${r.fresh ? "k-slide-in k-fresh" : ""}`}>
            <span className="grid size-7 shrink-0 place-items-center rounded-md bg-[#EEF3FA] text-[10px] font-semibold text-[#2D6AA3]">PDF</span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium text-[#1D2B45]">{r.from}</span>
              <span className="block truncate text-[#556176]">{r.subject}</span>
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[12px] text-[#5F6B7E]">{r.fresh ? <span className="size-2 rounded-full bg-[#2D6AA3]" /> : null}{r.at}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
