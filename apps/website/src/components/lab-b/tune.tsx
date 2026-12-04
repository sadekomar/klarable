"use client";

// The tuning toolbar: a small "Tune" pill at the bottom left that opens every taste call as a segmented control.
// A switch rewrites the query with history.replaceState (see live.tsx), so the page changes at once, the scroll stays
// where it is, and the link is the one to share. "." toggles it, Esc closes it, and it remembers open or closed.
import { useCallback, useEffect, useRef, useState } from "react";
import { useTaste, writeTaste } from "./live";
import { TASTE_DEFAULTS, TASTE_OPTIONS, type TasteKey } from "./taste";

const CALLS: { key: TasteKey; id: string; name: string; line: string; labels: Record<string, string> }[] = [
  { key: "t1", id: "T1", name: "Hero lead", line: "Whether the PDF or the block leads the hero.", labels: { a: "Product", b: "Character" } },
  { key: "t5", id: "T5", name: "Sent moment", line: "How big the moment after Send is in Try it.", labels: { small: "Small", middle: "Middle", large: "Large" } },
  { key: "t7", id: "T7", name: "Headline type", line: "The face of the H1 and the close.", labels: { a: "Sans", b: "Serif", c: "Slab" } },
  {
    key: "t8",
    id: "T8",
    name: "Human layer",
    line: "What is added to the two paintings.",
    labels: { plate: "Plates", hand: "Hand", drawn: "Drawn", both: "Both" },
  },
  { key: "t10", id: "T10", name: "Sleeping block", line: "The block beside the footer's last line.", labels: { on: "On", off: "Off" } },
  { key: "art", id: "Art", name: "Hero art", line: "What stands behind the hero PDF.", labels: { painting: "Painting", photo: "Photo", none: "None" } },
];

const LABS = [
  { id: "A", href: "https://lab-a.klarable.com/lab/a" },
  { id: "B", href: "https://lab-b.klarable.com/lab/b" },
  { id: "C", href: "https://lab-c.klarable.com/lab/c" },
];

const STORE = "lb-tune-open";
const DEV = process.env.NODE_ENV === "development";

const typing = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) && !(el instanceof HTMLInputElement && el.type === "radio");

export function Tune() {
  const taste = useTaste();
  const [open, setOpenState] = useState(false);
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const focusOnOpen = useRef(false);

  const setOpen = useCallback((next: boolean, byUser = true) => {
    focusOnOpen.current = next && byUser;
    setOpenState(next);
    try {
      window.localStorage.setItem(STORE, next ? "1" : "0");
    } catch {
      // storage blocked: it just starts closed next time
    }
  }, []);

  // Restore open or closed once, after hydration, so the server and first client paint agree.
  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORE) === "1") setOpenState(true);
    } catch {
      // storage blocked
    }
  }, []);

  // Opened by hand: put focus on the first call's chosen option, without scrolling the page.
  useEffect(() => {
    if (!open || !focusOnOpen.current) return;
    focusOnOpen.current = false;
    panelRef.current?.querySelector<HTMLInputElement>("input:checked")?.focus({ preventScroll: true });
  }, [open]);

  // "." toggles, Esc closes (unless a dialog, like the contact sheet, is open and takes the Esc itself).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "." && !typing(e.target)) {
        e.preventDefault();
        setOpen(!open);
      } else if (e.key === "Escape" && open && !document.querySelector("dialog[open]")) {
        const inside = rootRef.current?.contains(document.activeElement);
        setOpen(false);
        if (inside) pillRef.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  // Phones: while you edit in Try it, its PDF peek sticks to the foot of the screen, right over the pill's corner,
  // with the phone's own Add button just above it. Tuck the pill away until the peek lets go ("." still opens it).
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const vh = window.innerHeight;
      let tucked = false;
      for (const el of document.querySelectorAll<HTMLElement>(".lb-peek")) {
        const r = el.getBoundingClientRect();
        if (r.height && r.top < vh && r.bottom > vh - 120) tucked = true;
      }
      root.toggleAttribute("data-tucked", tucked);
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    const mo = new MutationObserver(queue);
    const lab = root.closest(".lb") ?? document.body;
    mo.observe(lab, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      mo.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;opacity:0;top:0;left:0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
  };

  const changed = CALLS.filter((c) => taste[c.key] !== TASTE_DEFAULTS[c.key]).length;

  return (
    <div ref={rootRef} className="tune" data-open={open} data-dev={DEV || undefined}>
      <button
        ref={pillRef}
        type="button"
        className="tune-pill"
        aria-expanded={open}
        aria-controls="tune-panel"
        aria-keyshortcuts="."
        onClick={() => setOpen(!open)}
      >
        <span className="tune-pill-in">
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M2 4h10M2 10h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="5" cy="4" r="1.9" fill="var(--tune-bg)" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="9.5" cy="10" r="1.9" fill="var(--tune-bg)" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          Tune
          {changed ? (
            <span className="tune-n" aria-label={`${changed} changed`}>
              {changed}
            </span>
          ) : null}
        </span>
      </button>

      <section ref={panelRef} id="tune-panel" className="tune-panel" aria-label="Taste calls" inert={!open}>
        <header className="tune-head">
          <div>
            <h2 className="tune-title">Taste calls</h2>
            <p className="tune-sub">
              Lab B<span className="tune-key"> · press <kbd>.</kbd> to toggle</span>
            </p>
          </div>
          <button type="button" className="tune-x" aria-label="Close" onClick={() => setOpen(false)}>
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div className="tune-body">
          {CALLS.map((c) => {
            const opts = TASTE_OPTIONS[c.key] as readonly string[];
            return (
              <fieldset key={c.key} className="tune-call">
                <legend className="tune-name">
                  <span className="tune-id">{c.id}</span> {c.name}
                </legend>
                <p className="tune-line">{c.line}</p>
                <div className="tune-seg" style={{ gridTemplateColumns: `repeat(${opts.length}, minmax(0, 1fr))` }}>
                  {opts.map((o) => (
                    <label key={o} className="tune-opt">
                      <input
                        type="radio"
                        name={`tune-${c.key}`}
                        value={o}
                        checked={taste[c.key] === o}
                        onChange={() => writeTaste({ [c.key]: o })}
                      />
                      <span>
                        {c.labels[o] ?? o}
                        {o === TASTE_DEFAULTS[c.key] ? (
                          <i className="tune-def" title="Build default">
                            <span className="sr">, build default</span>
                          </i>
                        ) : null}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            );
          })}
        </div>

        <footer className="tune-foot">
          <button type="button" className="tune-btn" onClick={copy} aria-live="polite">
            {copied ? "Copied" : "Copy link"}
          </button>
          <button type="button" className="tune-btn" onClick={() => writeTaste(null)} disabled={!changed}>
            Reset
          </button>
          <nav className="tune-labs" aria-label="Labs">
            {LABS.map((l) => (
              <a key={l.id} href={l.href} className="tune-lab" aria-current={l.id === "B" ? "page" : undefined}>
                {l.id}
              </a>
            ))}
          </nav>
        </footer>
      </section>
    </div>
  );
}
