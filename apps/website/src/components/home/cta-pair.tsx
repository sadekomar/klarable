import Link from "next/link";
import { ContactButton } from "@/components/site/contact-button";

// The action again, Aave-style, at the end of a long section: book, or read how it starts.
export function CtaPair() {
  return (
    <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
      <ContactButton topic="Klarable Field" />
      {/* COPY: draft */}
      <Link
        href="/#start"
        className="k-press inline-flex h-11 items-center rounded-full border border-border-input bg-surface px-5 text-ui-lg transition-colors duration-(--duration-quick) ease-set hover:bg-ground-2"
      >
        See how it starts
      </Link>
    </div>
  );
}
