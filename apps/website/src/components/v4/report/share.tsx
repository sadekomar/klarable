"use client";

// "Share this page" (COPY.md 5, CTA row): the phone's share sheet where there is one, otherwise the link is copied
// and the toast says "Link copied." for two seconds.
import { useEffect, useRef, useState } from "react";
import { COPY } from "./copy";
import styles from "./report.module.css";

export function ShareLink() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const share = async () => {
    const url = `${location.origin}${location.pathname}#daily-site-report`;
    const coarse = matchMedia("(pointer: coarse)").matches;
    if (coarse && typeof navigator.share === "function") {
      try {
        await navigator.share({ title: document.title, url });
        return;
      } catch (e) {
        if ((e as DOMException).name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // No clipboard (an insecure context or a denied permission): leave the address bar to the visitor.
    }
  };

  return (
    <span className={styles.shareWrap}>
      <button type="button" className={styles.textLink} onClick={share}>
        {COPY.cta.share}
      </button>
      <span className={styles.toast} role="status" data-on={copied || undefined}>
        {copied ? COPY.cta.copied : ""}
      </span>
    </span>
  );
}
