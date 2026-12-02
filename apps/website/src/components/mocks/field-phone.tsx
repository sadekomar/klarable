import { Icon } from "@/components/brand/Icon";
import { REPORT, SAMPLE_DAY } from "@/lib/sample";

/** Klarable Field: the daily report on a phone. Sample data. */
export function FieldPhone() {
  const total = REPORT.people.reduce((n, p) => n + p.count, 0);
  return (
    <div className="rounded-[40px] border border-line bg-ground-2 p-2.5 shadow-lg">
      <div className="overflow-hidden rounded-[32px] border border-line bg-surface">
        <div className="flex items-center justify-between px-6 pt-4 pb-2 text-caption text-text-2">
          <time className="font-mono">{REPORT.sentTime24}</time>
          <span className="h-5 w-20 rounded-full bg-ground-2" aria-hidden />
          <span className="w-9" aria-hidden />
        </div>
        <div className="flex flex-col gap-5 px-5 pt-3 pb-6">
          <div className="flex flex-col gap-1">
            <p className="font-mono text-caption text-text-2">{REPORT.id}</p>
            <p className="text-h4 font-display">{REPORT.site}</p>
            <p className="text-ui text-text-2">
              {SAMPLE_DAY.short} · {REPORT.weather} · <span className="tabular-nums">{REPORT.day}</span>
            </p>
          </div>

          <div className="rounded-lg bg-ground p-4">
            <div className="mb-3 flex items-center justify-between text-ui">
              <span className="flex items-center gap-2 font-medium">
                <Icon name="crew" size={16} /> People on site
              </span>
              <span className="tabular-nums">{total}</span>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-ui-sm text-text-2">
              {REPORT.people.map((p) => (
                <div key={p.trade} className="flex justify-between">
                  <dt>{p.trade}</dt>
                  <dd className="tabular-nums text-text">{p.count}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col gap-3">
            {REPORT.works.map((w) => (
              <div key={w.item} className="flex flex-col gap-1.5">
                <div className="flex justify-between text-ui">
                  <span>{w.item}</span>
                  <span className="tabular-nums text-text-2">{w.progress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-ground-2">
                  <div className="h-full rounded-full bg-action" style={{ width: `${w.progress}%` }} />
                </div>
              </div>
            ))}
          </div>

          <ul className="flex flex-col gap-2 border-t border-line pt-4 text-ui-sm">
            <li className="flex items-center gap-2">
              <Icon name="delivery" size={16} /> {REPORT.delivery}
            </li>
            <li className="flex items-center gap-2 text-warning-text">
              <Icon name="issue" size={16} /> Delay: {REPORT.delay}
            </li>
            <li className="flex items-center gap-2">
              <Icon name="photo" size={16} /> {REPORT.photos} photos
            </li>
          </ul>

          <p className="text-caption text-text-2">{REPORT.engineer} · Sample data</p>
        </div>
      </div>
    </div>
  );
}
