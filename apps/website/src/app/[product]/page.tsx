import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductLockup } from "@/components/brand/Logo";
import { Icon } from "@/components/brand/Icon";
import { Button } from "@/components/site/button";
import { LiveBlock } from "@/components/crew/live-block";
import { ProductMock } from "@/components/mocks/product-mock";
import { ProductCards } from "@/components/home/product-cards";
import { Closing } from "@/components/home/closing";
import { Start } from "@/components/home/start";
import { CTA_LABEL, ctaHref } from "@/lib/copy";
import { PRODUCTS, product } from "@/lib/products";

// One page per product, so each has its own link to share: /field, /crm, /office.
export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ product: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[product]">): Promise<Metadata> {
  const p = product((await params).product);
  if (!p) return {};
  return { title: { absolute: `${p.name}: ${p.short.toLowerCase()}` }, description: p.summary };
}

export default async function ProductPage({ params }: PageProps<"/[product]">) {
  const p = product((await params).product);
  if (!p) notFound();
  return (
    <>
      <section aria-labelledby="product-title" className="py-(--section-sm)">
        <div className="mx-auto grid max-w-container-wide items-center gap-14 px-(--gutter) lg:grid-cols-12 lg:gap-8">
          <div className="flex min-w-0 flex-col gap-7 lg:col-span-6">
            <p className="text-text">
              <ProductLockup product={p.slug} ascender={34} />
            </p>
            {/* COPY: draft */}
            <h1 id="product-title" className="font-display text-[clamp(2.5rem,1.6rem+3.4vw,4.75rem)] leading-[1.02] tracking-[-0.03em] text-balance">
              {p.headline}
            </h1>
            <p className="max-w-[46ch] text-lead text-text-2">{p.summary}</p>
            <div className="flex flex-wrap gap-3">
              <Button href={ctaHref(p.name)}>{CTA_LABEL}</Button>
              <Button href="/#products" variant="secondary">
                All products
              </Button>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-6">
            <ProductMock slug={p.slug} />
          </div>
        </div>
      </section>

      <section aria-labelledby="features-title" className="bg-ground-2 py-(--section-md)">
        <div className="mx-auto max-w-container-wide px-(--gutter)">
          <h2 id="features-title" className="max-w-2xl font-display text-h1 text-balance">
            What {p.name} does.
          </h2>
          <p className="mt-4 max-w-[52ch] text-lead text-text-2">{p.who}</p>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.features.map((f) => (
              <li key={f.title} data-reveal className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-6">
                <span className="text-text">
                  <Icon name={f.icon} size={24} />
                </span>
                {/* COPY: draft */}
                <h3 className="text-h4 font-display">{f.title}</h3>
                <p className="text-ui text-text-2">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="deep-title" className="py-(--section-md)">
        <div className="mx-auto max-w-container-wide px-(--gutter)">
          <div data-reveal className="flex max-w-3xl flex-col gap-4">
            {/* COPY: draft */}
            <h2 id="deep-title" className="font-display text-h1 text-balance">
              {p.deep.heading}
            </h2>
            <p className="max-w-[56ch] text-lead text-text-2">{p.deep.body}</p>
          </div>
          {p.deep.steps ? (
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {p.deep.steps.map((s, i) => (
                <li key={s.title} data-reveal className="flex flex-col gap-3 border-t-2 border-text pt-5">
                  <span className="font-mono text-ui text-text-2 tabular-nums">{i + 1}</span>
                  <h3 className="text-h4 font-display">{s.title}</h3>
                  <p className="text-ui text-text-2">{s.text}</p>
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      </section>

      <section aria-label="The crew" className="bg-ground-2 py-(--section-md)">
        <div data-reveal className="mx-auto flex max-w-container flex-col items-center gap-5 px-(--gutter) text-center">
          <LiveBlock expression={p.crew.expression} className="h-auto w-56 sm:w-72" title={`Klarable crew block, ${p.crew.expression}`} />
          {/* COPY: draft */}
          <p className="max-w-[30ch] font-display text-h3 text-balance">{p.crew.caption}</p>
        </div>
      </section>

      <Start />

      <section aria-labelledby="more-title" className="pb-(--section-md)">
        <div className="mx-auto max-w-container-wide px-(--gutter)">
          <h2 id="more-title" className="font-display text-h2">
            Works with the rest of Klarable.
          </h2>
          <p className="mt-3 max-w-[60ch] text-lead text-text-2">{p.together}</p>
          <div className="mt-10">
            <ProductCards except={p.slug} />
          </div>
        </div>
      </section>

      <Closing heading={`See ${p.name} on a real working day.`} href={ctaHref(p.name)} />
    </>
  );
}
