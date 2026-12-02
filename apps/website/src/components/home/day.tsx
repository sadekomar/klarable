"use client";

import { useEffect, useRef, useState } from "react";
import { LiveBlock } from "@/components/crew/live-block";
import { Icon } from "@/components/brand/Icon";
import { DAY } from "@/lib/copy";
import { REPORT } from "@/lib/sample";

// One working day, told by the block. The stage stays put while the steps scroll past; the block's state
// follows the step in view (Grok Bot's idea: show the state on the character, not in another indicator).
export function Day() {
  const [active, setActive] = useState(0);
  const steps = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    steps.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const step = DAY.steps[active]!;
  return (
    <section id="day" aria-labelledby="day-title" className="scroll-mt-20 bg-ground-2 py-(--section-lg)">
      <div className="mx-auto max-w-container-wide px-(--gutter)">
        <div data-reveal className="flex max-w-2xl flex-col gap-5">
          {/* COPY: draft */}
          <h2 id="day-title" className="font-display text-[clamp(2.5rem,1.6rem+3.6vw,5rem)] leading-[1.02] tracking-[-0.03em]">
            {DAY.heading}
          </h2>
          <p className="text-lead text-text-2">{DAY.lead}</p>
        </div>

        <div className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <div className="sticky top-20 z-(--z-raised) -mx-(--gutter) bg-ground-2 px-(--gutter) pb-4 lg:top-28 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:mx-0 lg:self-start lg:bg-transparent lg:px-0">
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-line bg-surface px-6 pt-6 pb-6 sm:pt-10 lg:min-h-[520px] lg:justify-center">
              <LiveBlock expression={step.expression} className="h-auto w-[72%] max-w-[460px] lg:w-[92%]" title={`Klarable crew block, ${step.expression}`} />
              <div key={active} className="animate-swap flex w-full max-w-sm items-center gap-3 rounded-lg border border-line bg-ground px-4 py-3">
                <span className={step.expression === "done" ? "text-success-text" : "text-text-2"}>
                  <Icon name={STEP_ICON[active] ?? "day"} size={20} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="text-ui-lg">{STATUS[active]}</p>
                  <p className="text-caption text-text-2">{REPORT.site} · Sample data</p>
                </div>
                <time className="font-mono text-ui text-text-2">{step.time}</time>
              </div>
            </div>
          </div>

          <ol className="flex flex-col lg:col-span-5 lg:row-start-1">
            {DAY.steps.map((s, i) => (
              <li
                key={s.time}
                ref={(n) => {
                  steps.current[i] = n;
                }}
                data-i={i}
                className={`flex min-h-[44svh] flex-col justify-center gap-3 border-t border-line py-10 lg:min-h-[62svh]`}
              >
                <time className="font-mono text-ui text-text-2">{s.time}</time>
                {/* COPY: draft */}
                <h3 className={`font-display text-h1 transition-colors duration-(--duration-base) ease-set ${active === i ? "text-text" : "text-text-2"}`}>{s.title}</h3>
                <p className="max-w-[36ch] text-lead text-text-2">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const STEP_ICON = ["works", "photo", "send", "day"] as const;
// COPY: draft
const STATUS = ["Report started", `${REPORT.photos} photos, 46 people so far`, "Report sent", "Site closed for the day"];
