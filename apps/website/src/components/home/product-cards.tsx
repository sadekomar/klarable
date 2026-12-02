import Link from "next/link";
import { ProductLockup } from "@/components/brand/Logo";
import { PRODUCTS, type ProductSlug } from "@/lib/products";

/** One card per product, each linking to its own page. `except` leaves out the current product. */
export function ProductCards({ except }: { except?: ProductSlug }) {
  const list = PRODUCTS.filter((p) => p.slug !== except);
  return (
    <ul className={`grid gap-4 ${list.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {list.map((p) => (
        <li key={p.slug}>
          <Link
            href={`/${p.slug}`}
            className="k-press group flex h-full flex-col gap-5 rounded-2xl border border-line bg-surface p-6 transition-colors duration-(--duration-base) ease-set hover:bg-ground-2 sm:p-8"
          >
            <span className="text-text">
              <ProductLockup product={p.slug} ascender={28} className="h-[22px] w-auto sm:h-auto" />
            </span>
            <span className="text-h4 font-display">{p.headline}</span>
            <span className="text-ui text-text-2">{p.summary}</span>
            <span className="mt-auto pt-2 text-ui-lg text-link underline underline-offset-4">
              See {p.name}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
