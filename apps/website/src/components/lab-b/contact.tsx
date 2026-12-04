"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CONTACT, CTA_LABEL } from "@/lib/copy";

// Lab B copy of the site's contact button. Round 2: the button says "Book a 30-minute demo", so the dialog
// says first how the booking happens (email, a reply with times) instead of only offering an address.
// The page's main action opens a small modal with ways to reach a person, instead of a bare mailto that does
// nothing on a computer with no mail app. A native <dialog> so no section can clip it and it never sits off
// screen on a phone. Esc, Close or a click on the backdrop closes it; focus returns to the button.
export function Contact({
  topic = "Klarable",
  size = "md",
  onOpenChange,
  onCopied,
}: {
  topic?: string;
  size?: "sm" | "md";
  onOpenChange?: (open: boolean) => void;
  onCopied?: () => void;
  /** Kept for older call sites; the dialog is always centred. */
  align?: "center" | "right";
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const set = (v: boolean) => {
    setOpen(v);
    onOpenChange?.(v);
    if (!v) button.current?.focus({ preventScroll: true });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
    } catch {
      /* the address is shown in full either way */
    }
    setCopied(true);
    onCopied?.();
    setTimeout(() => setCopied(false), 2000);
  };

  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`${topic}: demo`)}`;
  const h = size === "sm" ? "h-11 px-4" : "h-11 px-5";
  const row = "flex min-h-11 w-full items-center rounded-lg px-3 text-left text-ui hover:bg-ground-2";

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => set(!open)}
        className={`k-press inline-flex items-center justify-center rounded-full bg-action text-ui-lg whitespace-nowrap text-on-action transition-colors duration-(--duration-quick) ease-set hover:bg-action-hover ${h}`}
      >
        {size === "sm" ? (
          <>
            <span className="sm:hidden">Book a demo</span>
            <span className="hidden sm:inline">{CTA_LABEL}</span>
          </>
        ) : (
          CTA_LABEL
        )}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClose={() => open && set(false)}
        onClick={(e) => e.target === dialog.current && set(false)}
        className="k-dialog m-auto w-[min(22rem,92vw)] rounded-2xl bg-surface p-0 text-left text-text backdrop:bg-[#1D2B45]/40"
      >
        <div className="p-3">
        <div className="flex items-start justify-between gap-3 px-3 pt-2">
          <p id={titleId} className="text-ui-lg font-medium">Talk to Omar or Mohammed.</p>
          <button type="button" onClick={() => set(false)} className="-mt-2 -mr-2 min-h-11 rounded-full px-3 text-ui text-text-2 hover:bg-ground-2">Close</button>
        </div>
        <p className="px-3 pb-3 text-[15px] leading-snug text-text-2">Email us and we reply within a working day with times for the call.</p>
        <p className="px-3 pb-2 text-ui-lg text-link select-all">{CONTACT.email}</p>
        <ul className="flex flex-col">
          {CONTACT.whatsapp ? (
            <li>
              <a href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hello, I want a 30-minute demo of Klarable Field.")}`} className={row}>
                WhatsApp us
              </a>
            </li>
          ) : null}
          <li>
            <a href={mailto} className={row}>Write an email</a>
          </li>
          <li>
            <button type="button" onClick={copy} className={row} aria-live="polite">
              {copied ? "Copied" : "Copy the email"}
            </button>
          </li>
        </ul>
        <p className="px-3 pt-1 pb-2 text-[14px] text-text-2">{CONTACT.note}</p>
        </div>
      </dialog>
    </>
  );
}
