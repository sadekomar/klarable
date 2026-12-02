import Link from "next/link";
import { Button } from "@/components/site/button";
import { AwakeWall } from "@/components/crew/awake-wall";
import { CTA_HREF, CTA_LABEL, HERO, HERO_HEADLINE, MARKET_LINE } from "@/lib/copy";
import { PRODUCTS } from "@/lib/products";

// Hero: what Klarable does in one line, the three products one click away, and the wall with one block awake.
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden">
      <div className="mx-auto flex max-w-container flex-col items-center gap-7 px-(--gutter) pt-14 text-center sm:pt-20">
        {/* COPY: draft (hero headline and sub-line) */}
        <h1 id="hero-title" className="max-w-[20ch] font-display text-[clamp(2.5rem,1.4rem+4.2vw,5.25rem)] leading-[1.02] tracking-[-0.035em] text-balance">
          {HERO_HEADLINE}
        </h1>
        <p className="max-w-[44ch] text-lead text-balance text-text-2">
          {HERO.sub} {MARKET_LINE}
        </p>
        {/* COPY: draft (CTA label) */}
        <Button href={CTA_HREF}>{CTA_LABEL}</Button>
        <ul className="mt-2 flex flex-wrap justify-center gap-2" aria-label="Products">
          {PRODUCTS.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/${p.slug}`}
                className="k-press inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-ui transition-colors duration-(--duration-quick) ease-set hover:bg-ground-2"
              >
                <span className="font-medium">{p.name}</span>
                <span className="text-text-2">{p.short}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="max-w-[48ch] text-body text-text-2">{HERO.origin}</p>
      </div>
      <AwakeWall className="mt-4 sm:mt-6" />
    </section>
  );
}
