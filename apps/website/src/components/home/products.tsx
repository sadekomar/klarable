import Link from "next/link";
import { ProductLockup } from "@/components/brand/Logo";
import { ProductMock } from "@/components/mocks/product-mock";
import { PRODUCTS_SECTION } from "@/lib/copy";
import { PRODUCTS } from "@/lib/products";

// The three products, each with its example screen and a link to its own page.
export function Products() {
  return (
    <section id="products" aria-labelledby="products-title" className="scroll-mt-20 py-(--section-lg)">
      <div className="mx-auto max-w-container-wide px-(--gutter)">
        <div data-reveal className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
          {/* COPY: draft */}
          <h2 id="products-title" className="font-display text-[clamp(2.5rem,1.6rem+3.6vw,5rem)] leading-[1.02] tracking-[-0.03em] text-balance">
            {PRODUCTS_SECTION.heading}
          </h2>
          <p className="max-w-[56ch] text-lead text-text-2">{PRODUCTS_SECTION.lead}</p>
          <p className="text-ui text-text-2">{PRODUCTS_SECTION.example}</p>
        </div>
        <div className="mt-16 flex flex-col gap-6">
          {PRODUCTS.map((p, i) => (
            <article
              key={p.slug}
              data-reveal
              className={`grid items-center gap-10 overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-10 lg:gap-12 ${i % 2 ? "lg:grid-cols-[7fr_5fr]" : "lg:grid-cols-[5fr_7fr]"}`}
            >
              <div className={`flex min-w-0 flex-col gap-6 ${i % 2 ? "lg:order-2" : ""}`}>
                <h3 className="text-text">
                  <ProductLockup product={p.slug} ascender={32} />
                </h3>
                {/* COPY: draft */}
                <p className="max-w-[24ch] font-display text-h3 text-balance">{p.headline}</p>
                <p className="max-w-[48ch] text-body text-text-2">{p.summary}</p>
                <Link
                  href={`/${p.slug}`}
                  className="k-press inline-flex h-11 w-fit items-center rounded-full bg-action px-5 text-ui-lg text-on-action transition-colors duration-(--duration-quick) ease-set hover:bg-action-hover"
                >
                  See {p.name}
                </Link>
              </div>
              <div className="min-w-0 rounded-xl bg-ground-2 p-4 sm:p-8">
                <ProductMock slug={p.slug} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
