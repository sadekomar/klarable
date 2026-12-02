import { SAMPLE_DAY, SITES } from "@/lib/sample";
import { Status, WEEK } from "./owners";

const PICK = ["Tower B, New Cairo", "Warehouse 3, Sokhna", "Office fit-out, Dubai Marina"];

/** Three rows of the owner's view: the payoff of the day story. Sample data. */
export function OwnerMini() {
  const sent = SITES.filter((s) => s.status.kind === "sent").length;
  const working = SITES.filter((s) => s.status.kind !== "rest").length;
  return (
    <div className="w-full overflow-hidden rounded-lg border border-line bg-surface text-left">
      <div className="flex flex-wrap justify-between gap-2 border-b border-line px-3 py-2 text-caption text-text-2">
        <span>Today, {SAMPLE_DAY.label}</span>
        <span className="tabular-nums">
          {sent} of {working} working sites reported
        </span>
      </div>
      <ul className="divide-y divide-line text-ui-sm">
        {SITES.filter((s) => PICK.includes(s.name)).map((s) => (
          <li key={s.name} className="flex items-center justify-between gap-3 px-3 py-2">
            <span className="min-w-0">
              <span className="block truncate font-medium">{s.name}</span>
              <span className="text-caption text-text-2">{WEEK[s.country]}</span>
            </span>
            <span className="shrink-0">
              <Status status={s.status} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
