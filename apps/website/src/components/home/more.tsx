import { ProductCards } from "./product-cards";

// The rest of Klarable, kept small: Field is what's on sale first.
export function More() {
  return (
    <section aria-labelledby="more-title" className="pb-(--section-md)">
      <div className="mx-auto max-w-container-wide px-(--gutter)">
        {/* COPY: draft */}
        <h2 id="more-title" className="font-display text-h1">
          Also from Klarable.
        </h2>
        <p className="mt-3 max-w-[56ch] text-lead text-text-2">
          For the sales team and the technical office. They share the same projects, clients and people as Klarable Field.
        </p>
        <div className="mt-10">
          <ProductCards except="field" />
        </div>
      </div>
    </section>
  );
}
