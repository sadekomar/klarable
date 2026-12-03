import Link from "next/link";
import { Wordmark } from "@/components/brand/Logo";
import { CONTACT, MARKET_LINE, NAV } from "@/lib/copy";

const PRODUCTS = [
  { label: "Klarable Field", href: "/field" },
  { label: "Klarable CRM", href: "/crm" },
  { label: "Klarable Office", href: "/office" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-ground">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-(--gutter) py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Link href="/" aria-label="Klarable home" className="w-fit text-text">
            <Wordmark ascender={22} />
          </Link>
          <p className="text-[16px] text-text-2">Cairo, Egypt. {MARKET_LINE}</p>
        </div>
        {[
          { title: "Products", items: PRODUCTS },
          { title: "Company", items: [...NAV.filter((n) => n.href === "/about").map((n) => ({ label: n.label, href: n.href })), { label: "Questions", href: "/#faq" }] },
        ].map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="text-[16px] font-medium text-text">{col.title}</p>
            <ul className="mt-3 flex flex-col">
              {col.items.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="inline-flex min-h-11 items-center text-[16px] text-text-2 hover:text-text">{i.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <p className="text-[16px] font-medium text-text">Talk to us</p>
          <a href={`mailto:${CONTACT.email}`} className="mt-3 inline-flex min-h-11 items-center text-[16px] text-text-2 hover:text-text">{CONTACT.email}</a>
        </div>
      </div>
      {/* The legal line (© 2026 and the registered company name) goes here once the company is registered. */}
    </footer>
  );
}
