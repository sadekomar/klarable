"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT } from "@/lib/copy";

// Every "Book a 30-minute demo" on /lab/a is a mailto link marked data-demo. With JavaScript it opens this dialog
// instead (COPY 13): a bare mailto is a dead end on a computer with no mail app and a jolt on a phone. A native
// <dialog>, so Esc, Close and a click on the backdrop close it, and focus goes back to the button.
export function DemoDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const on = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest<HTMLElement>("[data-demo]");
      if (!a) return;
      e.preventDefault();
      opener.current = a;
      setCopied(false);
      dialog.current?.showModal();
    };
    document.addEventListener("click", on);
    return () => document.removeEventListener("click", on);
  }, []);

  const close = () => dialog.current?.close();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
    } catch {
      /* the address is on screen either way */
    }
    setCopied(true);
  };

  return (
    <dialog
      ref={dialog}
      className="la-dialog"
      aria-labelledby="la-dialog-t"
      onClose={() => opener.current?.focus({ preventScroll: true })}
      onClick={(e) => e.target === dialog.current && close()}
    >
      <div className="la-dialog-in">
        <div className="la-dialog-head">
          <p id="la-dialog-t">Talk to Omar or Mohammed.</p>
          <button type="button" className="la-btn la-btn-sm la-btn-quiet" onClick={close}>Close</button>
        </div>
        <p className="la-dialog-l">30 minutes with a founder. Book it by email: we reply with times that suit you.</p>
        <ul>
          <li>
            <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Klarable Field demo")}&body=${encodeURIComponent("Hello, I would like a 30-minute demo of Klarable Field.")}`}>
              <b>Email to book a 30-minute demo</b>
              <span>{CONTACT.email}</span>
            </a>
          </li>
          <li>
            <button type="button" onClick={copy}>
              <b>{copied ? "Email copied." : "Copy the email address"}</b>
            </button>
          </li>
        </ul>
        <p className="la-dialog-n">{CONTACT.note}</p>
        <p className="sr-only" aria-live="polite">{copied ? "Email copied." : ""}</p>
      </div>
    </dialog>
  );
}
