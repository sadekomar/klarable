import { FAQ } from "@/lib/copy";
import { ContactButton } from "@/components/site/contact-button";

// The questions an owner asks before he talks to anyone, answered plainly. Native <details>, no script.
export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="bg-ground-2 py-(--section-md)">
      <div className="mx-auto grid max-w-container-wide gap-10 px-(--gutter) lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col items-start gap-5 lg:col-span-4">
          <h2 id="faq-title" className="font-display text-[clamp(2.25rem,1.5rem+3vw,4.25rem)] leading-[1.04] tracking-[-0.03em]">
            {FAQ.heading}
          </h2>
          {/* COPY: draft */}
          <p className="max-w-[30ch] text-body text-text-2">{FAQ.ask}</p>
          <ContactButton />
        </div>
        <div className="flex flex-col border-t border-line lg:col-span-8">
          {FAQ.items.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-h4 font-display [&::-webkit-details-marker]:hidden">
                {/* COPY: draft */}
                {f.q}
                <span aria-hidden className="text-h3 text-text-2 transition-transform duration-(--duration-base) ease-set group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-[60ch] pb-6 text-body text-text-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
