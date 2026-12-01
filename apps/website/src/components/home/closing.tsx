import { Button } from "@/components/site/button";
import { Wall } from "@/components/brand/Wall";
import { CLOSING, CTA_HREF, CTA_LABEL } from "@/lib/copy";

// Closing CTA band: one ink button, and a low wall with today's one Sky unit under the words.
export function Closing() {
  return (
    <section aria-labelledby="closing-title" className="pb-(--section-md)">
      <div className="mx-auto max-w-container-wide px-(--gutter)">
        <div data-reveal className="overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="flex flex-col items-start gap-6 px-6 pt-12 pb-10 sm:px-12 sm:pt-16">
            {/* COPY: draft */}
            <h2 id="closing-title" className="max-w-2xl font-display text-h1 text-balance">
              {CLOSING.heading}
            </h2>
            <p className="text-lead text-text-2">{CLOSING.body}</p>
            {/* COPY: draft (CTA label) */}
            <Button href={CTA_HREF}>{CTA_LABEL}</Button>
          </div>
          <Wall W={1296} h={26} rows={2} today={6} line className="block h-auto w-full" />
        </div>
      </div>
    </section>
  );
}
