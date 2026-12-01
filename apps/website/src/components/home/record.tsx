import { CountWall } from "@/components/brand/Wall";
import { BUILT_ONE_DAY, RECORD } from "@/lib/copy";
import { REPORT } from "@/lib/sample";

// "Built one day at a time." (approved): the idea of the brand, told with a count wall where every unit is one
// working day of one sample site, and today is the one Sky unit.
export function Record() {
  return (
    <section aria-labelledby="record-title" className="py-(--section-md)">
      <div className="mx-auto grid max-w-container-wide gap-12 px-(--gutter) lg:grid-cols-12 lg:gap-8">
        <div data-reveal className="flex flex-col gap-6 lg:col-span-5">
          <h2 id="record-title" className="font-display text-h1 text-balance">
            {BUILT_ONE_DAY}
          </h2>
          {/* COPY: draft */}
          <p className="text-lead text-text-2">{RECORD.body}</p>
        </div>

        <figure data-reveal className="flex flex-col gap-4 lg:col-span-6 lg:col-start-7">
          <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-h4 font-display">{REPORT.site}</p>
              <p className="text-ui text-text-2 tabular-nums">{REPORT.day}</p>
            </div>
            <CountWall
              days={214}
              perCourse={18}
              h={16}
              title="214 working days laid as 214 units. The last one, in sky blue, is today."
              className="block h-auto w-full"
            />
          </div>
          <figcaption className="text-caption text-text-2">
            Sample data. One unit per working day, Saturday to Thursday; today is the sky blue unit.
          </figcaption>
        </figure>
      </div>

      <ul className="mx-auto mt-16 grid max-w-container-wide gap-8 px-(--gutter) sm:grid-cols-3">
        {RECORD.points.map((p) => (
          <li key={p.title} data-reveal className="flex flex-col gap-2 border-t border-line pt-5">
            {/* COPY: draft */}
            <h3 className="text-h4 font-display">{p.title}</h3>
            <p className="text-body text-text-2">{p.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
