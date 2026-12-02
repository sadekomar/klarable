import Link from "next/link";
import { Wordmark } from "@/components/brand/Logo";
import { Button } from "./button";
import { CTA_HREF, CTA_LABEL, NAV } from "@/lib/copy";

export function Header() {
  return (
    <header className="sticky top-0 z-(--z-header) border-b border-line bg-ground">
      <div className="mx-auto flex h-18 max-w-container-wide items-center justify-between gap-6 px-(--gutter)">
        {/* Clear space: the x-height (0.7 x ascender) on every side; the header height gives it. */}
        <Link href="/" aria-label="Klarable home" className="text-text">
          <Wordmark ascender={26} />
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-ui-lg text-text-2 transition-colors duration-(--duration-quick) ease-set hover:text-text"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {/* COPY: draft (CTA label) */}
        <Button href={CTA_HREF} className="h-10 px-4">
          {CTA_LABEL}
        </Button>
      </div>
      <nav aria-label="Main" className="border-t border-line md:hidden">
        <ul className="flex gap-6 overflow-x-auto px-(--gutter) py-2.5">
          {NAV.map((item) => (
            <li key={item.href} className="shrink-0">
              <Link href={item.href} className="text-ui-lg text-text-2 hover:text-text">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
