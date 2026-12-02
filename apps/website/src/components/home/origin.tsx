import Link from "next/link";
import { ORIGIN } from "@/lib/copy";

// Who is behind it: the true origin (two working companies, unnamed) and the two founders.
export function Origin() {
  return (
    <section aria-labelledby="origin-title" className="py-(--section-md)">
      <div className="mx-auto max-w-container-wide px-(--gutter)">
        <div data-reveal className="flex max-w-3xl flex-col gap-5">
          {/* COPY: draft */}
          <h2 id="origin-title" className="font-display text-[clamp(2.25rem,1.5rem+3vw,4.25rem)] leading-[1.04] tracking-[-0.03em] text-balance">
            {ORIGIN.heading}
          </h2>
          <p className="max-w-[56ch] text-lead text-text-2">{ORIGIN.body}</p>
        </div>
        <ul className="mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
          {ORIGIN.founders.map((f) => (
            <li key={f.name} data-reveal className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-6 sm:p-8">
              {/* Placeholder: Omar supplies real photos (no stock, no AI). Until then the cards have none. */}
              <p className="font-display text-h3">{f.name}</p>
              <p className="text-ui-lg">{f.role}</p>
              <p className="text-body text-text-2">{f.text}</p>
            </li>
          ))}
        </ul>
        <Link href="/about" className="mt-8 inline-block text-ui-lg text-link underline underline-offset-4">
          {ORIGIN.more}
        </Link>
      </div>
    </section>
  );
}
