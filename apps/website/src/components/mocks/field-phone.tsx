import { Pill } from "./chrome";

const CREW = [
  { trade: "Installers", count: 14 },
  { trade: "Helpers", count: 9 },
  { trade: "Welders", count: 3 },
  { trade: "Foremen", count: 2 },
];
const PROGRESS = [
  { item: "Curtain wall, level 7", done: 82 },
  { item: "Cladding, east face", done: 46 },
];

/** Klarable Field: a site engineer's daily report, as it looks on the phone. */
export function FieldPhone({ className = "" }: { className?: string }) {
  const total = CREW.reduce((sum, c) => sum + c.count, 0);
  return (
    <div
      className={`w-[248px] rounded-[38px] border border-ink/80 bg-ink p-[7px] shadow-[0_30px_60px_-20px_rgb(11_14_20/0.45)] ${className}`}
    >
      <div className="overflow-hidden rounded-[31px] bg-surface">
        <div className="flex items-center justify-between px-5 pt-3 pb-2 font-mono text-[10px] text-muted">
          <span>17:42</span>
          <span className="h-4 w-16 rounded-full bg-ink" aria-hidden />
          <span>5G</span>
        </div>
        <div className="flex flex-col gap-3 px-4 pb-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.04em] text-muted uppercase">
              Daily report · DR-0412
            </p>
            <p className="mt-0.5 text-[15px] leading-5 font-semibold tracking-[-0.01em]">
              Tower B, New Capital
            </p>
            <p className="text-[12px] text-muted">Sat 29 Nov · 24°C, clear</p>
          </div>

          <div className="rounded-xl bg-paper p-3">
            <div className="flex items-baseline justify-between">
              <span className="text-[12px] font-medium">Manpower</span>
              <span className="font-mono text-[12px] tabular-nums">
                {total} on site
              </span>
            </div>
            <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
              {CREW.map((c) => (
                <li
                  key={c.trade}
                  className="flex justify-between text-[12px] text-body"
                >
                  <span>{c.trade}</span>
                  <span className="font-mono tabular-nums">{c.count}</span>
                </li>
              ))}
            </ul>
          </div>

          <ul className="flex flex-col gap-2.5">
            {PROGRESS.map((p) => (
              <li key={p.item}>
                <div className="flex justify-between text-[12px]">
                  <span>{p.item}</span>
                  <span className="font-mono tabular-nums text-muted">
                    {p.done}%
                  </span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-mist">
                  <div
                    className="h-full rounded-full bg-blue"
                    style={{ width: `${p.done}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-3 gap-1.5" aria-hidden>
            <div className="aspect-square rounded-lg bg-[linear-gradient(160deg,#9fb3c8,#5d7184)]" />
            <div className="aspect-square rounded-lg bg-[linear-gradient(200deg,#c9c2b4,#867c6c)]" />
            <div className="aspect-square rounded-lg bg-[linear-gradient(170deg,#b7c4cf,#6f7f8c)]" />
          </div>

          <div className="flex items-center justify-between border-t border-line pt-2.5">
            <span className="text-[11px] text-muted">Site engineer</span>
            <Pill tone="green">Submitted</Pill>
          </div>
        </div>
      </div>
    </div>
  );
}
