"use client";

import { useState } from "react";
import { Button } from "@/components/site/button";
import { ContactButton } from "@/components/site/contact-button";
import { AwakeWall } from "@/components/crew/awake-wall";
import { Phone, Screen, SCREENS } from "@/components/field/phone";
import { HERO, HERO_HEADLINE } from "@/lib/copy";

// Hero, Aave-style: one product (Klarable Field), one big line, two actions, and the real app on three phones
// rising from behind the wall. The block on the wall watches whichever phone you point at.
const PHONES = [
  { screen: SCREENS.newReport, tilt: "-rotate-6 translate-y-10", gaze: { x: -1, y: -0.6 } },
  { screen: SCREENS.home, tilt: "z-10", gaze: { x: -0.6, y: -1 } },
  { screen: SCREENS.report, tilt: "rotate-6 translate-y-10", gaze: { x: -0.2, y: -0.8 } },
] as const;

export function Hero() {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden">
      <div className="mx-auto flex max-w-container flex-col items-center gap-6 px-(--gutter) pt-12 text-center sm:pt-16">
        {/* COPY: draft (hero headline and sub-line) */}
        <h1 id="hero-title" className="max-w-[22ch] font-display text-[clamp(2.4rem,1.4rem+3.8vw,4.75rem)] leading-[1.02] tracking-[-0.035em] text-balance">
          {HERO_HEADLINE}
        </h1>
        <p className="max-w-[48ch] text-lead text-balance text-text-2">{HERO.sub}</p>
        <div className="flex flex-wrap justify-center gap-3">
          {/* COPY: draft (both labels) */}
          <ContactButton topic="Klarable Field" />
          <Button href="/#inside" variant="secondary">
            {HERO.secondary}
          </Button>
        </div>
        <p className="text-ui text-text-2">{HERO.micro}</p>
      </div>

      <div className="relative mt-12 sm:mt-16">
        <ul
          className="relative z-0 mx-auto -mb-[14%] flex max-w-[860px] items-end justify-center gap-3 px-(--gutter) sm:-mb-[9%] sm:gap-6"
          aria-label="Klarable Field on three phones (sample data)"
        >
          {PHONES.map((p, i) => (
            <li
              key={p.screen.src}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
              className={`w-[32%] max-w-[260px] transition-transform duration-(--duration-lay) ease-set ${p.tilt} ${hover === i ? "-translate-y-3" : ""} ${i !== 1 ? "hidden sm:block" : "w-[62%] sm:w-[32%]"}`}
            >
              <Phone>
                <Screen src={p.screen.src} alt={p.screen.alt} priority={i === 1} sizes="(min-width: 640px) 260px, 62vw" />
              </Phone>
            </li>
          ))}
        </ul>
        <AwakeWall className="relative z-10" at={0.72} lookAt={hover === null ? null : PHONES[hover]!.gaze} />
      </div>
      <p className="mx-auto mt-3 max-w-container px-(--gutter) text-center text-caption text-text-2">{HERO.caption}</p>
    </section>
  );
}
