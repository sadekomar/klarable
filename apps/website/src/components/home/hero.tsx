import { Button } from "@/components/site/button";
import { AwakeWall } from "@/components/crew/awake-wall";
import { CTA_HREF, CTA_LABEL, DESCRIPTOR, HERO, HERO_HEADLINE, MARKET_LINE } from "@/lib/copy";

// Hero: one big line, the descriptor, and the wall with one block awake (character-led, like Aave and Grok Bot).
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden">
      <div className="mx-auto flex max-w-container flex-col items-center gap-7 px-(--gutter) pt-16 text-center sm:pt-24 lg:pt-28">
        {/* HERO_HEADLINE: an approved line used until Omar picks the hero headline */}
        <h1 id="hero-title" className="max-w-[14ch] font-display text-[clamp(3rem,1.6rem+6.2vw,7.5rem)] leading-[0.98] tracking-[-0.035em] text-balance">
          {HERO_HEADLINE}
        </h1>
        <p className="max-w-[44ch] text-lead text-text-2">
          {DESCRIPTOR} {MARKET_LINE}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {/* COPY: draft (both labels) */}
          <Button href={CTA_HREF}>{CTA_LABEL}</Button>
          <Button href="/#crew" variant="secondary">
            {HERO.secondary}
          </Button>
        </div>
      </div>
      <AwakeWall className="mt-14 sm:mt-20" />
    </section>
  );
}
