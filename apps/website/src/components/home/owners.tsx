import { Icon } from "@/components/brand/Icon";
import { BEFORE_ANYONE_ASKS, OWNERS } from "@/lib/copy";
import { SAMPLE_DAY, SITES, type SiteStatus } from "@/lib/sample";

// "Before anyone asks." (approved): the owner's view. An owner-dashboard surface, so no crew, no faces,
// no Sky on data (mascot-role.md). Each site follows its own country's week (data-rules.md).
export function Owners() {
  const sent = SITES.filter((s) => s.status.kind === "sent").length;
  const working = SITES.filter((s) => s.status.kind !== "rest").length;
  return (
    <section id="owners" aria-labelledby="owners-title" className="scroll-mt-20 bg-ground-2 py-(--section-md)">
      <div className="mx-auto max-w-container-wide px-(--gutter)">
        <div data-reveal className="flex max-w-3xl flex-col gap-6">
          <h2 id="owners-title" className="font-display text-[clamp(2.5rem,1.6rem+3.6vw,5rem)] leading-[1.02] tracking-[-0.03em] text-balance">
            {BEFORE_ANYONE_ASKS}
          </h2>
          {/* COPY: draft */}
          <p className="text-lead text-text-2">{OWNERS.lead}</p>
        </div>

        <figure data-reveal className="mt-12 overflow-hidden rounded-xl border border-line bg-surface shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="text-text-2">
                <Icon name="day" size={20} />
              </span>
              <p className="text-ui-lg">Today, {SAMPLE_DAY.label}</p>
            </div>
            <p className="text-ui text-text-2 tabular-nums">
              {sent} of {working} working sites reported
            </p>
          </div>
          <ul className="divide-y divide-line sm:hidden">
            {SITES.map((s) => (
              <li key={s.name} className="flex flex-col gap-1.5 px-5 py-4">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-ui font-medium">{s.name}</p>
                  <p className="text-caption text-text-2">{WEEK[s.country]}</p>
                </div>
                <div className="flex items-center justify-between gap-3 text-ui-sm">
                  <Status status={s.status} />
                  {s.status.kind === "sent" ? (
                    <span className="text-text-2 tabular-nums">
                      {s.status.people} people · {s.status.photos} photos
                    </span>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[640px] text-left">
              <caption className="sr-only">Today&apos;s daily reports by site (sample data)</caption>
              <thead>
                <tr className="border-b border-line text-caption text-text-2">
                  <th scope="col" className="px-5 py-3 font-medium sm:px-6">
                    Site
                  </th>
                  <th scope="col" className="px-3 py-3 font-medium">
                    Week
                  </th>
                  <th scope="col" className="px-3 py-3 font-medium">
                    Daily report
                  </th>
                  <th scope="col" className="num px-3 py-3 font-medium">
                    People on site
                  </th>
                  <th scope="col" className="num px-5 py-3 font-medium sm:px-6">
                    Photos
                  </th>
                </tr>
              </thead>
              <tbody className="text-ui-sm">
                {SITES.map((s) => (
                  <tr key={s.name} className="border-b border-line last:border-0">
                    <th scope="row" className="px-5 py-3.5 text-ui font-medium sm:px-6">
                      {s.name}
                    </th>
                    <td className="px-3 py-3.5 text-text-2">{WEEK[s.country]}</td>
                    <td className="px-3 py-3.5">
                      <Status status={s.status} />
                    </td>
                    <td className="num px-3 py-3.5">{s.status.kind === "sent" ? s.status.people : "–"}</td>
                    <td className="num px-5 py-3.5 sm:px-6">{s.status.kind === "sent" ? s.status.photos : "–"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption className="border-t border-line px-5 py-3 text-caption text-text-2 sm:px-6">
            Sample data. Invented sites; each follows its own country&apos;s working week.
          </figcaption>
        </figure>

        <ul className="mt-16 grid gap-8 sm:grid-cols-3">
          {OWNERS.points.map((p) => (
            <li key={p.title} data-reveal className="flex flex-col gap-2 border-t border-line pt-5">
              {/* COPY: draft */}
              <h3 className="text-h4 font-display">{p.title}</h3>
              <p className="text-body text-text-2">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export const WEEK = { Egypt: "Sat–Thu", KSA: "Sun–Thu", UAE: "Mon–Fri" } as const;

/** Status always pairs an icon with a word; colours only for states (tokens/colour.md). */
export function Status({ status }: { status: SiteStatus }) {
  if (status.kind === "sent")
    return (
      <span className="inline-flex items-center gap-1.5 rounded-sm bg-success-bg px-2 py-0.5 text-success-text">
        <Icon name="send" size={16} />
        Received <time className="font-mono">{status.at}</time>
      </span>
    );
  if (status.kind === "due")
    return (
      <span className="inline-flex items-center gap-1.5 text-text-2">
        <Icon name="time" size={16} />
        Due <time className="font-mono">{status.at}</time>
      </span>
    );
  return <span className="text-text-2">Weekend, resting</span>;
}
