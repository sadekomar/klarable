import Link from "next/link";
import { PRICING } from "@/lib/copy";
import { ContactButton } from "@/components/site/contact-button";

// The pricing page around one of the three calculators. Everything but the calculator is shared, so the
// three options differ only where they are meant to.
export function PricingPage({ active, children }: { active: string; children: React.ReactNode }) {
  return (
    <>
      <nav aria-label="Pricing layout options (review only)" className="border-b border-line bg-ground-2">
        <ul className="mx-auto flex max-w-container-wide flex-wrap items-center gap-1 px-(--gutter) py-2 text-ui">
          <li className="me-2 text-text-3">Options for review:</li>
          {PRICING.options.map((o) => (
            <li key={o.href}>
              <Link
                href={o.href}
                aria-current={o.href === active ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full px-4 ${o.href === active ? "bg-action text-on-action" : "text-text-2 hover:text-text"}`}
              >
                {o.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-labelledby="pricing-title" className="pt-(--section-md) pb-12">
        <div className="mx-auto flex max-w-container-wide flex-col gap-6 px-(--gutter)">
          <h1 id="pricing-title" className="max-w-[18ch] font-display text-[clamp(2.5rem,1.6rem+3.4vw,4.75rem)] leading-[1.02] tracking-[-0.03em] text-balance">
            {PRICING.heading}
          </h1>
          <p className="flex flex-col gap-1">
            <span className="flex items-baseline gap-3">
              <span className="font-display text-[clamp(3.5rem,2.5rem+4vw,4.5rem)] leading-none tracking-[-0.03em] tabular-nums">{PRICING.headlinePrice}</span>
              <span className="text-ui text-text-2">{PRICING.headlineVat}</span>
            </span>
            <span className="text-lead text-text-2">{PRICING.headlineUnit}</span>
          </p>
          <p className="max-w-[60ch] text-lead text-text-2">{PRICING.lead}</p>
        </div>
      </section>

      <section aria-label={PRICING.calcHeading} className="pb-(--section-md)">
        <div className="mx-auto max-w-container-wide px-(--gutter)">{children}</div>
      </section>

      <section aria-labelledby="included-title" className="bg-ground-2 py-(--section-md)">
        <div className="mx-auto max-w-container-wide px-(--gutter)">
          <h2 id="included-title" className="font-display text-h1">{PRICING.includedHeading}</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRICING.included.map((f) => (
              <li key={f.title} className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-6">
                <h3 className="font-display text-h4">{f.title}</h3>
                <p className="text-ui text-text-2">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="rules-title" className="py-(--section-md)">
        <div className="mx-auto grid max-w-container-wide gap-10 px-(--gutter) lg:grid-cols-12 lg:gap-8">
          <h2 id="rules-title" className="font-display text-h1 lg:col-span-4">{PRICING.rulesHeading}</h2>
          <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {PRICING.rules.map((r) => (
              <div key={r.title} className="flex flex-col gap-2 border-t border-line pt-5">
                <dt className="text-h4 font-display">{r.title}</dt>
                <dd className="text-body text-text-2">{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="pricing-faq-title" className="bg-ground-2 py-(--section-md)">
        <div className="mx-auto grid max-w-container-wide gap-10 px-(--gutter) lg:grid-cols-12 lg:gap-8">
          <h2 id="pricing-faq-title" className="font-display text-h1 lg:col-span-4">Questions about price.</h2>
          <div className="flex flex-col border-t border-line lg:col-span-8">
            {PRICING.faq.map((f) => (
              <details key={f.q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-h4 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-h3 text-text-2 transition-transform duration-(--duration-base) ease-set group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-[60ch] pb-6 text-body text-text-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing-cta-title" className="py-(--section-md)">
        <div className="mx-auto flex max-w-container-wide flex-col items-center gap-5 px-(--gutter) text-center">
          <h2 id="pricing-cta-title" className="max-w-[22ch] font-display text-h1 text-balance">{PRICING.ctaHeading}</h2>
          <p className="max-w-[50ch] text-lead text-text-2">{PRICING.ctaBody}</p>
          <ContactButton topic="Klarable Field pricing" />
        </div>
      </section>
    </>
  );
}
