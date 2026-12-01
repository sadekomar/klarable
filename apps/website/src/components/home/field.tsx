import Image from "next/image";
import { ProductLockup } from "@/components/brand/Logo";
import { Icon } from "@/components/brand/Icon";
import { FIELD } from "@/lib/copy";
import { REPORT, SAMPLE_DAY } from "@/lib/sample";

// Klarable Field: the lockup, the daily report on a phone, and the page's one crew moment (the Sent card,
// crew/README.md: "the one big moment"). The marketing icon row is this view's one Sky field.
export function Field() {
  return (
    <section id="field" aria-labelledby="field-title" className="scroll-mt-20 py-(--section-md)">
      <div className="mx-auto grid max-w-container-wide items-center gap-16 px-(--gutter) lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-10 lg:col-span-6">
          <div data-reveal className="flex flex-col gap-6">
            <h2 id="field-title" className="text-text">
              <ProductLockup product="field" ascender={36} />
            </h2>
            {/* COPY: draft */}
            <p className="text-lead text-text-2 max-w-[40ch]">{FIELD.lead}</p>
          </div>
          <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {FIELD.features.map((f) => (
              <li key={f.title} data-reveal className="flex gap-4">
                {/* Two-tone marketing cut, 24 px, marketing feature lists only (icons/README.md). */}
                <Image src={`/brand/icons/${f.icon}-marketing-24.svg`} alt="" width={24} height={24} className="mt-0.5 size-6 shrink-0" />
                <div className="flex flex-col gap-1">
                  {/* COPY: draft */}
                  <h3 className="text-ui-lg">{f.title}</h3>
                  <p className="text-ui text-text-2">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="relative mx-auto mb-20 w-full max-w-[420px] lg:col-span-5 lg:col-start-8">
          <Phone />
          <SentCard />
        </div>
      </div>
    </section>
  );
}

function Phone() {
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

/** The Sent moment: one crew block, 56 px body height (file height = block x 2.75), silent, numbers beside it. */
function SentCard() {
  return (
    <div className="absolute -bottom-24 -left-2 flex items-center gap-2 rounded-lg border border-line bg-surface py-1 pr-6 pl-1 shadow-md sm:-left-12">
      <Image src="/brand/crew/crew-sent.svg" alt="Klarable crew block, report sent" width={196} height={154} className="h-[154px] w-auto shrink-0" />
      <div className="flex flex-col gap-0.5">
        <p className="text-ui-lg">
          Sent, <time className="font-mono">{REPORT.sentAt}</time>
        </p>
        <p className="text-ui text-text-2">To the owner and the office</p>
      </div>
    </div>
  );
}
