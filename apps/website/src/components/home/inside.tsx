"use client";

import Image from "next/image";
import { useState } from "react";
import { LiveBlock } from "@/components/crew/live-block";
import { Phone, SCREENS } from "@/components/field/phone";
import offsets from "@/lib/field-report-offsets.json";
import { INSIDE } from "@/lib/copy";

const H = offsets.__height; // CSS px height of the captured report page
const SCREEN_H = 844;

// Inside a daily report: tap a part, the real report on the phone scrolls to it, and the crew member who minds
// that part turns up beside it. Buttons, so it works with a keyboard; reduced motion jumps straight there.
export function Inside() {
  const [active, setActive] = useState(0);
  const part = INSIDE.parts[active]!;
  const top = Math.max(0, Math.min((offsets as Record<string, number>)[part.key]! - 96, H - SCREEN_H));
  return (
    <section id="inside" aria-labelledby="inside-title" className="scroll-mt-24 py-(--section-lg)">
      <div className="mx-auto max-w-container-wide px-(--gutter)">
        <div data-reveal className="flex max-w-3xl flex-col gap-5">
          {/* COPY: draft */}
          <h2 id="inside-title" className="font-display text-[clamp(2.5rem,1.6rem+3.6vw,5rem)] leading-[1.02] tracking-[-0.03em]">
            {INSIDE.heading}
          </h2>
          <p className="max-w-[54ch] text-lead text-text-2">{INSIDE.lead}</p>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Phones: the parts as a row of chips above the phone, with the active part's line under it. */}
          <div className="-mx-(--gutter) flex gap-2 overflow-x-auto px-(--gutter) pb-1 lg:hidden" role="group" aria-label="Parts of the report">
            {INSIDE.parts.map((p, i) => (
              <button
                key={p.key}
                type="button"
                aria-pressed={active === i}
                onClick={() => setActive(i)}
                className={`k-press shrink-0 rounded-full border px-4 py-2 text-ui transition-colors duration-(--duration-quick) ease-set ${active === i ? "border-action bg-action text-on-action" : "border-line bg-surface"}`}
              >
                {p.title}
              </button>
            ))}
          </div>
          <ol className="hidden flex-col gap-1 lg:col-span-5 lg:flex" aria-label="Parts of the report">
            {INSIDE.parts.map((p, i) => (
              <li key={p.key}>
                <button
                  type="button"
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  className={`k-press flex w-full flex-col gap-1 rounded-xl px-5 py-4 text-left transition-colors duration-(--duration-quick) ease-set ${active === i ? "bg-ground-2" : "hover:bg-ground-2/60"}`}
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 font-mono text-ui text-text-2 tabular-nums">{i + 1}</span>
                    <span className="text-h4 font-display">{p.title}</span>
                  </span>
                  <span className={`pl-9 text-ui text-text-2 ${active === i ? "block" : "hidden sm:block"}`}>{p.text}</span>
                </button>
              </li>
            ))}
          </ol>

          <div className="relative flex flex-col items-center gap-4 lg:col-span-6 lg:col-start-7">
            <Phone className="w-[78%] max-w-[340px]">
              <div
                className="absolute inset-x-0 top-0 transition-transform duration-(--duration-move) ease-move motion-reduce:transition-none"
                style={{ aspectRatio: `390 / ${H}`, transform: `translateY(-${(top / H) * 100}%)` }}
              >
                <Image src={SCREENS.report.src} alt={SCREENS.report.alt} fill sizes="340px" className="object-cover object-top" />
              </div>
            </Phone>
            <div className="absolute -right-1 top-1/2 w-24 rounded-2xl border border-line bg-surface p-3 shadow-md sm:right-0 sm:w-36">
              <LiveBlock colour={part.colour} expression={part.expression} burst={part.expression === "done"} className="h-auto w-full" title={`Klarable crew block, ${part.colour}`} />
            </div>
            <p className="max-w-[34ch] text-center text-ui text-text-2 lg:hidden">{part.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
