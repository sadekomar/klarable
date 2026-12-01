import Link from "next/link";
import { Wordmark } from "@/components/brand/Logo";
import { BUILT_ONE_DAY, CTA_HREF, CTA_LABEL, MARKET_LINE, NAV } from "@/lib/copy";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ground-2">
      <div className="mx-auto grid max-w-container-wide gap-12 px-(--gutter) py-(--section-sm) md:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-5">
          <Link href="/" aria-label="Klarable home" className="w-fit text-text">
            <Wordmark ascender={22} />
          </Link>
          <p className="text-h4 font-display">{BUILT_ONE_DAY}</p>
          <p className="text-ui text-text-2">{MARKET_LINE}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-3 text-ui-lg sm:grid-cols-[auto_auto]">
          <ul className="flex flex-col gap-3">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-text-2 hover:text-text">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex flex-col gap-3">
            <li>
              {/* COPY: draft (CTA label) */}
              <Link href={CTA_HREF} className="text-text-2 hover:text-text">
                {CTA_LABEL}
              </Link>
            </li>
            <li>
              <Link href="/credits" className="text-text-2 hover:text-text">
                Photo credits
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="mx-auto flex max-w-container-wide flex-wrap items-center justify-between gap-4 border-t border-line px-(--gutter) py-6">
        {/* Placeholder: the legal line needs Klarable's registered company name (approved-copy.md). */}
        <p className="k-placeholder px-3 py-1 text-caption">
          Legal line placeholder: © 2026 and the registered company name, for Omar
        </p>
        <p className="text-caption text-text-2">English only. Light only.</p>
      </div>
    </footer>
  );
}
