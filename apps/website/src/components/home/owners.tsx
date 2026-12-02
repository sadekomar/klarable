"use client";

import { useState } from "react";
import { Phone, Screen, SCREENS } from "@/components/field/phone";
import { BEFORE_ANYONE_ASKS, OWNERS } from "@/lib/copy";
import { CtaPair } from "./cta-pair";

// "Before anyone asks." (approved): the owner's side, on the real app. Each point picks the phone that shows it;
// the other dims. The period summary scrolls inside its phone. An owner's view, so no crew (mascot-role.md).
const TARGET = ["home", "summary", "home"] as const;

export function Owners() {
  const [active, setActive] = useState(0);
  const on = TARGET[active];
  const phone = (which: "home" | "summary") =>
    `transition-[opacity,transform,box-shadow] duration-(--duration-base) ease-set ${on === which ? "ring-2 ring-action ring-offset-4 ring-offset-ground-2" : "opacity-55"}`;
  return (
    <section id="owners" aria-labelledby="owners-title" className="scroll-mt-20 bg-ground-2 py-(--section-lg)">
      <div className="mx-auto grid max-w-container-wide items-center gap-14 px-(--gutter) lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <h2 id="owners-title" className="font-display text-[clamp(2.5rem,1.6rem+3.6vw,5rem)] leading-[1.02] tracking-[-0.03em] text-balance">
            {BEFORE_ANYONE_ASKS}
          </h2>
          {/* COPY: draft */}
          <p className="max-w-[46ch] text-lead text-text-2">{OWNERS.lead}</p>
          <ul className="mt-2 flex flex-col gap-1">
            {OWNERS.points.map((p, i) => (
              <li key={p.title}>
                <button
                  type="button"
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  className={`k-press flex w-full flex-col gap-1 rounded-xl px-5 py-4 text-left transition-colors duration-(--duration-quick) ease-set ${active === i ? "bg-surface shadow-sm" : "hover:bg-surface/60"}`}
                >
                  <span className="text-h4 font-display">{p.title}</span>
                  <span className="text-ui text-text-2">{p.text}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="text-caption text-text-2">{OWNERS.hint}</p>
        </div>
        <div className="flex items-end justify-center gap-4 sm:gap-6 lg:col-span-7">
          <Phone className={`hidden w-[44%] max-w-[300px] sm:block ${phone("home")}`}>
            <Screen src={SCREENS.manager.src} alt={SCREENS.manager.alt} sizes="300px" />
          </Phone>
          <Phone className={`w-[78%] max-w-[300px] sm:w-[44%] ${phone("summary")}`}>
            <div className="absolute inset-0 overflow-y-auto overscroll-contain" tabIndex={0} aria-label="Period summary, scrollable">
              {/* eslint-disable-next-line @next/next/no-img-element -- a tall scrollable screenshot; lazy, fixed width */}
              <img src={SCREENS.summary.src} alt={SCREENS.summary.alt} loading="lazy" width={780} height={8420} className="block h-auto w-full" />
            </div>
          </Phone>
        </div>
      </div>
      <div className="mx-auto max-w-container-wide px-(--gutter)">
        <CtaPair />
      </div>
    </section>
  );
}
