"use client";

import { useEffect, useRef, useState } from "react";
import { LiveBlock } from "@/components/crew/live-block";
import { Icon } from "@/components/brand/Icon";
import { DAY } from "@/lib/copy";
import { OwnerMini } from "./owner-mini";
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
          <div className="sticky top-28 hidden lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:block lg:self-start">
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-line bg-surface px-6 pt-6 pb-6 sm:pt-10 lg:min-h-[520px] lg:justify-center">
              <LiveBlock expression={step.expression} colour={step.colour} className="h-auto w-[72%] max-w-[460px] lg:w-[92%]" title={`Klarable crew block, ${step.colour}, ${step.expression}`} />
              <div key={active} className="animate-swap flex w-full max-w-sm items-center gap-3 rounded-lg border border-line bg-ground px-4 py-3">
                <span className={step.expression === "done" ? "text-success-text" : "text-text-2"}>
                  <Icon name={STEP_ICON[active] ?? "day"} size={20} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="text-ui-lg">{step.status}</p>
                  <p className="text-caption text-text-2">{REPORT.site} · Sample data</p>
                </div>
                <time className="font-mono text-ui text-text-2">{step.time}</time>
              </div>
              {active === DAY.steps.length - 1 ? (
                <div className="animate-swap w-full max-w-sm">
                  <OwnerMini />
                </div>
              ) : null}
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
                className={`flex flex-col justify-center gap-3 border-t border-line py-10 lg:min-h-[62svh]`}
              >
                <div className="mb-2 flex items-center gap-4 lg:hidden">
                  <LiveBlock expression={s.expression} colour={s.colour} burst={false} follow={false} className="h-auto w-24 shrink-0" title={`Klarable crew block, ${s.colour}`} />
                  <span className="rounded-md border border-line bg-surface px-3 py-1.5 text-ui">{s.status}</span>
                </div>
                <time className="font-mono text-ui text-text-2">{s.time}</time>
                {/* COPY: draft */}
                <h3 className={`font-display text-h1 transition-colors duration-(--duration-base) ease-set ${active === i ? "text-text" : "text-text lg:text-text-2"}`}>{s.title}</h3>
                <p className="max-w-[36ch] text-lead text-text-2">{s.text}</p>
                {i === DAY.steps.length - 1 ? (
                  <div className="mt-3 lg:hidden">
                    <OwnerMini />
                  </div>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const STEP_ICON = ["works", "delivery", "issue", "send", "site"] as const;
