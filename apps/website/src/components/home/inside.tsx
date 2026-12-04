"use client";

import { useEffect, useRef, useState } from "react";
import { LiveBlock } from "@/components/crew/live-block";
import { Phone } from "@/components/field/phone";
import { HEADING_AT, ReportScreen } from "@/components/field/report-screen";
import { INSIDE } from "@/lib/copy";

// Inside a daily report: pick a part and the real report on the phone scrolls to it, its heading is ringed for a
// moment, and the crew member who minds that part turns to look at it. Each part shows the Arabic heading the
// engineer sees. Up and Down arrows move through the list; /#inside-4 opens on part 4 (the crew cards link here).
export function Inside() {
  const [active, setActive] = useState(0);
  const [flash, setFlash] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const part = INSIDE.parts[active]!;

  const pick = (i: number) => {
    setActive(i);
    setFlash((f) => f + 1);
  };

  useEffect(() => {
    const read = () => {
      const m = location.hash.match(/^#inside-(\d)$/);
      if (m) {
        setActive(Math.min(INSIDE.parts.length - 1, Number(m[1]) - 1));
        setFlash((f) => f + 1);
      }
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowDown" ? 1 : -1) + INSIDE.parts.length) % INSIDE.parts.length;
    pick(n);
    buttons.current[n]?.focus();
  };

  return (
    <section id="inside" aria-labelledby="inside-title" className="relative scroll-mt-24 py-(--section-lg)">
      {INSIDE.parts.map((_, i) => (
        <span key={i} id={`inside-${i + 1}`} className="absolute top-0 scroll-mt-24" aria-hidden />
      ))}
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
                onClick={() => pick(i)}
                className={`k-press flex shrink-0 flex-col items-start rounded-2xl border px-4 py-2 transition-colors duration-(--duration-quick) ease-set ${active === i ? "border-action bg-action text-on-action" : "border-line bg-surface"}`}
              >
                <span className="text-ui">{p.title}</span>
                <span dir="rtl" lang="ar" className="text-caption opacity-80">
                  {p.key}
                </span>
              </button>
            ))}
          </div>
          <ol className="hidden flex-col gap-1 lg:col-span-5 lg:flex" aria-label="Parts of the report">
            {INSIDE.parts.map((p, i) => (
              <li key={p.key}>
                <button
                  ref={(n) => {
                    buttons.current[i] = n;
                  }}
                  type="button"
                  aria-pressed={active === i}
                  onClick={() => pick(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && active !== i && pick(i)}
                  className={`k-press flex w-full flex-col gap-1 rounded-xl px-5 py-4 text-left transition-colors duration-(--duration-quick) ease-set ${active === i ? "bg-ground-2" : "hover:bg-ground-2/60"}`}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="w-6 font-mono text-ui text-text-2 tabular-nums">{i + 1}</span>
                    <span className="text-h4 font-display">{p.title}</span>
                    <span dir="rtl" lang="ar" className="ml-auto text-caption text-text-2">
                      {p.key}
                    </span>
                  </span>
                  <span className="pl-9 text-ui text-text-2">{p.text}</span>
                </button>
              </li>
            ))}
          </ol>

          <div className="relative flex flex-col items-center gap-4 lg:col-span-6 lg:col-start-7">
            <Phone className="w-[78%] max-w-[340px]">
              <ReportScreen part={part.key} />
              {/* The part's heading, ringed for a moment each time a part is picked. */}
              <span
                key={flash}
                aria-hidden
                className="inside-flash pointer-events-none absolute inset-x-[3%] rounded-lg ring-2 ring-action"
                style={{ top: `${HEADING_AT - 3}%`, height: "6%" }}
              />
            </Phone>
            <div className="absolute -right-1 top-1/2 w-24 rounded-2xl border border-line bg-surface p-3 shadow-md sm:right-0 sm:w-36">
              <LiveBlock
                colour={part.colour}
                expression={part.expression}
                gaze={{ x: -1, y: -0.4 }}
                burst={part.expression === "done"}
                className="h-auto w-full"
                title={`Klarable crew block, ${part.colour}`}
              />
            </div>
            <p className="max-w-[34ch] text-center text-ui text-text-2 lg:hidden">{part.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
