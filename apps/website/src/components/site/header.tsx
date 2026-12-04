import Link from "next/link";
import { Wordmark } from "@/components/brand/Logo";
import { ContactButton } from "./contact-button";
import { NAV } from "@/lib/copy";

// One left edge with the page (1120 container). On phones: the wordmark and the action only, no second row.
export function Header() {
  return (
    <header className="sticky top-0 z-(--z-header) border-b border-line bg-ground">
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-6 px-(--gutter) sm:h-18">
        <Link href="/" aria-label="Klarable home" className="inline-flex min-h-11 items-center text-text">
          <Wordmark ascender={24} />
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-3">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center px-2 text-ui-lg text-text-2 transition-colors duration-(--duration-quick) ease-set hover:text-text">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <Link href="/#faq" className="inline-flex min-h-11 items-center px-2 text-ui text-text-2 md:hidden">Questions</Link>
          <ContactButton size="sm" align="right" />
        </div>
      </div>
    </header>
  );
}
