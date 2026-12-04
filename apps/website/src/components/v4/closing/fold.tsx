"use client";

// <Folds>: a list whose rows are <details> on phones and plain open rows on desktop (PAGE.md 7, item 4). Every
// word is in the server HTML either way, so crawlers and assistants read all of it. Desktop shows each row open
// through `::details-content` in CSS, so nothing moves at hydration; where a browser lacks that selector, this
// component opens the rows on desktop instead. On desktop the summaries are not toggles.
import { useEffect, useRef, type ReactNode } from "react";
import { PHONE_QUERY } from "../foundation";
import styles from "./fold.module.css";

export function Folds({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const phone = matchMedia(PHONE_QUERY);
    const supported = typeof CSS !== "undefined" && CSS.supports("selector(::details-content)");
    const rows = () => Array.from(root.querySelectorAll<HTMLDetailsElement>("details[data-fold]"));
    // Remember which rows the phone reader had open (the first is open by default where asked).
    const phoneOpen = new Map(rows().map((d) => [d, d.open]));
    const apply = () => {
      root.dataset.mode = phone.matches ? "phone" : "desktop";
      if (supported) return;
      for (const d of rows()) d.open = phone.matches ? (phoneOpen.get(d) ?? false) : true;
    };
    const onToggle = (e: Event) => {
      const d = e.target as HTMLDetailsElement;
      if (phone.matches) phoneOpen.set(d, d.open);
    };
    // Desktop: a summary is a heading, not a toggle.
    const onClick = (e: MouseEvent) => {
      if (phone.matches) return;
      if ((e.target as Element).closest("summary")) e.preventDefault();
    };
    apply();
    phone.addEventListener("change", apply);
    root.addEventListener("toggle", onToggle, true);
    root.addEventListener("click", onClick);
    return () => {
      phone.removeEventListener("change", apply);
      root.removeEventListener("toggle", onToggle, true);
      root.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div ref={ref} className={`${styles.folds} ${className}`}>
      {children}
    </div>
  );
}

/** One row. `summary` is the term (or the question); the body is the text. */
export function Fold({
  summary,
  children,
  id,
  open = false,
  className = "",
  summaryClassName = "",
}: {
  summary: ReactNode;
  children: ReactNode;
  id?: string;
  open?: boolean;
  className?: string;
  summaryClassName?: string;
}) {
  return (
    <details data-fold="" id={id} open={open || undefined} className={`${styles.fold} ${className}`}>
      <summary className={`${styles.summary} ${summaryClassName}`}>
        <span className={styles.summaryText}>{summary}</span>
        <span className={styles.chev} aria-hidden="true" />
      </summary>
      <div className={styles.body}>{children}</div>
    </details>
  );
}
