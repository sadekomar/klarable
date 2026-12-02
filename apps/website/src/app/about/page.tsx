import type { Metadata } from "next";
import { ABOUT, ORIGIN } from "@/lib/copy";
import { LiveBlock } from "@/components/crew/live-block";
import { Start } from "@/components/home/start";
import { Closing } from "@/components/home/closing";

export const metadata: Metadata = { title: "About" };

// Who Klarable is, how it works, and that it's new: the long answer to "can I trust you?".
export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="about-title" className="py-(--section-md)">
        <div className="mx-auto grid max-w-container-wide items-center gap-12 px-(--gutter) lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* COPY: draft */}
            <h1 id="about-title" className="font-display text-[clamp(2.5rem,1.6rem+3.4vw,4.75rem)] leading-[1.02] tracking-[-0.03em] text-balance">
              {ABOUT.heading}
            </h1>
            {ABOUT.body.map((b) => (
              <p key={b} className="max-w-[58ch] text-lead text-text-2">
                {b}
              </p>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {(["closer", "counter", "planner", "chaser"] as const).map((c) => (
              <LiveBlock key={c} colour={c} expression="neutral" burst={false} className="h-auto w-full" title={`Klarable crew block, ${c}`} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="founders-title" className="pb-(--section-md)">
        <div className="mx-auto max-w-container-wide px-(--gutter)">
          <h2 id="founders-title" className="font-display text-h1">
            Who you&apos;ll talk to.
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {ORIGIN.founders.map((f) => (
              <li key={f.name} className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-6 sm:p-8">
                <p className="font-display text-h3">{f.name}</p>
                <p className="text-ui-lg">{f.role}</p>
                <p className="text-body text-text-2">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="new-title" className="pb-(--section-md)">
        <div data-reveal className="mx-auto flex max-w-container-wide flex-col gap-4 px-(--gutter)">
          <h2 id="new-title" className="font-display text-h1">
            {ABOUT.newHeading}
          </h2>
          <p className="max-w-[58ch] text-lead text-text-2">{ABOUT.newBody}</p>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="bg-ground-2 py-(--section-md)">
        <div className="mx-auto max-w-container-wide px-(--gutter)">
          <h2 id="principles-title" className="font-display text-h1">
            {ABOUT.principlesHeading}
          </h2>
          <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT.principles.map((p) => (
              <li key={p.title} data-reveal className="flex flex-col gap-2 border-t-2 border-text pt-5">
                {/* COPY: draft */}
                <h3 className="text-h4 font-display">{p.title}</h3>
                <p className="text-body text-text-2">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Start />
      <div className="pt-(--section-md)">
        <Closing />
      </div>
    </>
  );
}
