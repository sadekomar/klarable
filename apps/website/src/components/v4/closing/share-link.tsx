"use client";

// "Send this page to your PM or your business partner" (COPY.md 12). On a touch phone it opens the share sheet; on
// a computer it copies the page's address and says so ("Link copied.", COPY.md 13) in a small note right under
// the link that a screen reader hears. Without script, or if the clipboard refuses, it is an email with the address in it.
import { useEffect, useRef, useState, type MouseEvent } from "react";
import styles from "./close.module.css";

const SUBJECT = "Klarable Field";
const mailto = (href?: string) => `mailto:?subject=${encodeURIComponent(SUBJECT)}${href ? `&body=${encodeURIComponent(href)}` : ""}`;

export function ShareLink({ label, copied }: { label: string; copied: string }) {
  const [toast, setToast] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onClick = async (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const u = new URL(window.location.href);
    u.hash = "";
    const href = u.toString();
    if (matchMedia("(pointer: coarse)").matches && typeof navigator.share === "function") {
      try {
        await navigator.share({ title: document.title, url: href });
      } catch {
        /* the sheet was closed */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(href);
      setToast(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setToast(false), 2000);
    } catch {
      window.location.href = mailto(href);
    }
  };

  return (
    <span className={styles.shareWrap}>
      <a className={styles.link} href={mailto()} onClick={onClick} data-door="share">
        {label}
      </a>
      <span className={styles.toast} role="status" data-show={toast || undefined}>
        {toast ? copied : ""}
      </span>
    </span>
  );
}
