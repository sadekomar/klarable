"use client";

import { useEffect, useRef, useState } from "react";

// Every "Book a 30-minute demo" on the page is a plain mailto link with data-book. With JavaScript it opens this
// one dialog first, so nobody lands in a mail app without warning; without it, the link still works.

export const EMAIL = "contact@klarable.com";
export const BOOK_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent("Klarable Field demo")}&body=${encodeURIComponent("Company:\nNumber of sites:\nBest time for a call:\n")}`;

export function BookDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[data-book]");
      const dlg = ref.current;
      if (!a || !dlg || typeof dlg.showModal !== "function") return;
      e.preventDefault();
      setCopied(false);
      dlg.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <dialog
      ref={ref}
      className="lc-dialog"
      aria-labelledby="lc-book-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="lc-dialog-in">
        <button type="button" className="lc-dialog-x" aria-label="Close" onClick={() => ref.current?.close()}>
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
        <h2 id="lc-book-title" className="lc-h3">
          Book a 30-minute demo.
        </h2>
        <p className="lc-body">Email us your company name and how many sites you run. A founder replies the same working day to set a time, on a call or on WhatsApp.</p>
        <div className="lc-dialog-actions">
          <a href={BOOK_HREF} className="lc-btn lc-press">
            Email {EMAIL}
          </a>
          <button type="button" className="lc-btn lc-btn-ghost lc-press" onClick={copy}>
            <span key={String(copied)} className="lc-num">
              {copied ? "Copied" : "Copy the address"}
            </span>
          </button>
        </div>
      </div>
    </dialog>
  );
}
