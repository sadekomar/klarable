import { Button } from "@/components/site/button";
import { LiveBlock } from "@/components/crew/live-block";
import { CLOSING, CTA_HREF, CTA_LABEL } from "@/lib/copy";

// Closing: the block, pleased to see you, and one ink button.
export function Closing({ heading = CLOSING.heading, href = CTA_HREF }: { heading?: string; href?: string }) {
  return (
    <section aria-labelledby="closing-title" className="px-(--gutter) pb-(--section-md)">
      <div data-reveal className="mx-auto flex max-w-container-wide flex-col items-center gap-7 rounded-2xl border border-line bg-surface px-6 py-16 text-center sm:py-24">
        <LiveBlock expression="pleased" burst={false} className="h-auto w-28 sm:w-36" title="Klarable crew block, pleased" />
        {/* COPY: draft */}
        <h2 id="closing-title" className="max-w-[18ch] font-display text-[clamp(2.25rem,1.5rem+3vw,4.25rem)] leading-[1.04] tracking-[-0.03em] text-balance">
          {heading}
        </h2>
        <p className="max-w-[46ch] text-lead text-text-2">{CLOSING.body}</p>
        {/* COPY: draft (CTA label) */}
        <Button href={href}>{CTA_LABEL}</Button>
      </div>
    </section>
  );
}
