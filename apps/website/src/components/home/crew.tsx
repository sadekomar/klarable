"use client";

import { useState } from "react";
import Link from "next/link";
import { LiveBlock } from "@/components/crew/live-block";
import { CREW, MEET_THE_CREW } from "@/lib/copy";

// "Meet the crew." (approved): the four members, alive. They watch the cursor; hover one and it's pleased,
// and the other three turn to look at it.
export function Crew() {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <section id="crew" aria-labelledby="crew-title" className="scroll-mt-20 py-(--section-lg)">
      <div className="mx-auto max-w-container-wide px-(--gutter)">
        <div data-reveal className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <h2 id="crew-title" className="font-display text-[clamp(2.5rem,1.6rem+3.6vw,5rem)] leading-[1.02] tracking-[-0.03em]">
            {MEET_THE_CREW}
          </h2>
          {/* COPY: draft */}
          <p className="text-lead text-text-2">{CREW.lead}</p>
        </div>
        <ul className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {CREW.members.map((m, i) => (
            <li
              key={m.name}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
              className="group flex flex-col items-center gap-6 rounded-2xl border border-line bg-surface px-4 pt-12 pb-8 text-center transition-colors duration-(--duration-base) ease-set hover:bg-ground-2 sm:px-6"
            >
              <LiveBlock
                colour={m.colour}
                expression={hover === i ? "pleased" : "neutral"}
                gaze={hover !== null && hover !== i ? { x: hover > i ? 1 : -1, y: 0.2 } : null}
                burst={false}
                className="h-auto w-[62%] max-w-[180px]"
                title={`${m.name}, the Klarable crew block that ${m.job.toLowerCase().replace(/\.$/, "")}`}
              />
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-h3">{m.name}</h3>
                {/* COPY: draft */}
                <p className="text-ui text-text-2">{m.job}</p>
                <p className="mt-1 font-mono text-caption text-text-2">{m.moment}</p>
                <Link href={`/#inside-${m.part + 1}`} className="mt-3 text-ui text-link underline underline-offset-4">
                  {m.minds.replace(/\.$/, "")}: see it in a report
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
