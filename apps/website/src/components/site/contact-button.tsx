"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CONTACT, CTA_LABEL } from "@/lib/copy";

// "Book a walkthrough" opens a small panel with ways to reach a person, instead of a bare mailto that does
// nothing on a computer with no mail app. Esc or a click outside closes it and returns focus to the button.
export function ContactButton({
  topic = "Klarable",
  size = "md",
  onOpenChange,
  onCopied,
  align = "center",
}: {
  topic?: string;
  size?: "sm" | "md";
  onOpenChange?: (open: boolean) => void;
  onCopied?: () => void;
  align?: "center" | "right";
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  const set = (v: boolean) => {
    setOpen(v);
    onOpenChange?.(v);
    if (!v) button.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && set(false);
    const onDown = (e: PointerEvent) => !box.current?.contains(e.target as Node) && set(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- set is stable enough for this listener's lifetime
  }, [open]);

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

  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`${topic}: walkthrough`)}`;
  const h = size === "sm" ? "h-10 px-4" : "h-11 px-5";

  return (
    <div ref={box} className="relative inline-block text-left">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => set(!open)}
        className={`k-press inline-flex items-center justify-center rounded-full bg-action text-ui-lg whitespace-nowrap text-on-action transition-colors duration-(--duration-quick) ease-set hover:bg-action-hover ${h}`}
      >
        {/* COPY: draft (CTA label) */}
        {CTA_LABEL}
      </button>
      {open ? (
        <div
          id={id}
          role="dialog"
          aria-label="Talk to Omar or Mohammed"
          className={`animate-swap absolute top-full z-(--z-header) mt-2 w-[min(20rem,calc(100vw-2rem))] rounded-xl border border-line bg-surface p-2 shadow-lg ${align === "right" ? "right-0" : "left-1/2 -translate-x-1/2"}`}
        >
          {/* COPY: draft */}
          <p className="px-3 pt-2 text-ui-lg">Talk to Omar or Mohammed.</p>
          <p className="px-3 pb-2 text-ui-lg text-link select-all">{CONTACT.email}</p>
          <ul className="flex flex-col">
            {CONTACT.whatsapp ? (
              <li>
                <a href={`https://wa.me/${CONTACT.whatsapp}`} className="block rounded-lg px-3 py-2.5 text-ui hover:bg-ground-2">
                  WhatsApp us
                </a>
              </li>
            ) : null}
            <li>
              <button type="button" onClick={copy} className="w-full rounded-lg px-3 py-2.5 text-left text-ui hover:bg-ground-2" aria-live="polite">
                {copied ? "Copied" : "Copy the email"}
              </button>
            </li>
            <li>
              <a href={mailto} className="block rounded-lg px-3 py-2.5 text-ui hover:bg-ground-2">
                Write an email
              </a>
            </li>
          </ul>
          <p className="px-3 pt-1 pb-2 text-[14px] text-text-2">{CONTACT.note}</p>
        </div>
      ) : null}
    </div>
  );
}
