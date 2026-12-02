"use client";

import { useEffect, useRef, useState } from "react";
import { LiveBlock } from "@/components/crew/live-block";
import { Phone, Screen, SCREENS } from "@/components/field/phone";
import { ReportScreen } from "@/components/field/report-screen";
import { DAY } from "@/lib/copy";
import { CtaPair } from "./cta-pair";

// One working day, told on the real report: the stage is the phone, scrolled to the part of the report each
// step adds, with that moment's crew member on top. The block looks down at the phone while it moves.
export function Day() {
  const [active, setActive] = useState(0);
  const [looking, setLooking] = useState(false);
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

  useEffect(() => {
    setLooking(true);
    const t = setTimeout(() => setLooking(false), 700);
    return () => clearTimeout(t);
  }, [active]);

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

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="sticky top-28 hidden lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:flex lg:flex-col lg:items-center lg:self-start">
            <div className="relative z-10 -mb-6 w-28">
              <LiveBlock
                expression={step.expression}
                colour={step.colour}
                gaze={looking ? { x: 0, y: 1 } : null}
                className="h-auto w-full"
                title={`Klarable crew block, ${step.colour}, ${step.expression}`}
              />
            </div>
            <Phone className="w-[300px]">
              {step.screen === "owner" ? <Screen src={SCREENS.manager.src} alt={SCREENS.manager.alt} sizes="300px" /> : <ReportScreen part={step.screen} sizes="300px" />}
            </Phone>
            <p key={active} className="animate-swap mt-4 text-ui text-text-2">
              <time className="font-mono">{step.time}</time> · {step.status}
            </p>
          </div>

          <ol className="flex flex-col lg:col-span-5 lg:row-start-1">
            {DAY.steps.map((s, i) => (
              <li
                key={s.time}
                ref={(n) => {
                  steps.current[i] = n;
                }}
                data-i={i}
                className="flex flex-col justify-center gap-3 border-t border-line py-10 lg:min-h-[48svh]"
              >
                <div className="mb-2 flex items-center gap-4 lg:hidden">
                  <LiveBlock expression={s.expression} colour={s.colour} burst={false} follow={false} className="h-auto w-24 shrink-0" title={`Klarable crew block, ${s.colour}`} />
                  <span className="rounded-md border border-line bg-surface px-3 py-1.5 text-ui">{s.status}</span>
                </div>
                <time className="font-mono text-ui text-text-2">{s.time}</time>
                {/* COPY: draft */}
                <h3 className={`font-display text-h1 transition-colors duration-(--duration-base) ease-set ${active === i ? "text-text" : "text-text lg:text-text-2"}`}>{s.title}</h3>
                <p className="max-w-[36ch] text-lead text-text-2">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <CtaPair />
      </div>
    </section>
  );
}
