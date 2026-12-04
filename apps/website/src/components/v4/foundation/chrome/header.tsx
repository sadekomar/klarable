"use client";

// The v4 header (PAGE.md 5.0, COPY.md 3): fixed, opaque, a 1 px bottom line. Desktop: wordmark, links, "Book a
// 30-minute demo". Phone: wordmark, "Book a demo", Menu (becomes Close) with a grey answer line under each link.
// No crew, no wall. The button is the live ContactButton (the chooser dialog).
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { Wordmark } from "@/components/brand/Logo";
import { ContactButton } from "@/components/site/contact-button";
import { EMAIL, HOME, NAV } from "./copy";
import styles from "./chrome.module.css";

export function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => matchMedia("(min-width: 768px)").matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className={styles.header} data-open={open || undefined}>
      <div className={styles.bar}>
        <Link href={HOME} aria-label="Klarable home" className={styles.home}>
          <Wordmark ascender={22} aria-hidden="true" />
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.actions}>
          <ContactButton size="sm" />
          <button type="button" className={styles.menuButton} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen((o) => !o)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <nav id={menuId} aria-label="Menu" className={styles.menu} hidden={!open}>
        <ul>
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} onClick={() => setOpen(false)}>
                <span>{n.label}</span>
                {n.answer && <small>{n.answer}</small>}
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${EMAIL}`}>
              <span>{EMAIL}</span>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
