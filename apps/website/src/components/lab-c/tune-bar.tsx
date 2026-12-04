"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useId, useOptimistic, useRef, useState, useTransition } from "react";
import { OPTIONS, TUNE_KEYS, readTuneFrom, type TuneKey } from "./tune";

// The tuning toolbar: a small "Tune" pill at the bottom left that opens every taste call as a segmented control.
// A t* option is switched in place with history.replaceState: TuneRoot reads the URL through useSearchParams, so the
// page follows with no reload and no scroll jump, and the link stays shareable. ?confirm changes server-rendered
// copy, so it goes through router.replace({ scroll: false }), a soft refresh that keeps the page's state.
// "." toggles the panel, Esc closes it, and open or closed is remembered in localStorage.

type Call = { key: TuneKey | "confirm"; name: string; line: string; options: [value: string, label: string][] };

const CALLS: Call[] = [
  { key: "t1", name: "T1 Hero", line: "The PDF leads, or the block stands big beside it.", options: [["a", "Product"], ["b", "Block"]] },
  { key: "t5", name: "T5 Sent moment", line: "How big Send lands in Try it.", options: [["small", "Small"], ["middle", "Middle"], ["large", "Large"]] },
  { key: "t6", name: "T6 Record wall", line: "Laid bottom up as it scrolls in, or already built.", options: [["on", "Laid"], ["off", "Built"]] },
  { key: "t7", name: "T7 Headlines", line: "Plex Sans, Plex Serif, or a slab for the H1 and close.", options: [["sans", "Sans"], ["serif", "Serif"], ["slab", "Slab"]] },
  { key: "t8", name: "T8 Human art", line: "Plates only, the founders' hand, ink trade drawings, or both.", options: [["plate", "Plates"], ["a", "Hand"], ["b", "Ink"], ["c", "Both"]] },
  { key: "t10", name: "T10 Close", line: "The block falls asleep at the close, or isn't there.", options: [["on", "Asleep"], ["off", "None"]] },
  { key: "confirm", name: "Brackets", line: "Show lines still waiting on a founder fact (?confirm).", options: [["off", "Hidden"], ["on", "Shown"]] },
];

const LABS = [
  ["A", "https://lab-a.klarable.com/lab/a"],
  ["B", "https://lab-b.klarable.com/lab/b"],
  ["C", "https://lab-c.klarable.com/lab/c"],
] as const;

const STORE = "lab-c:tune-open";
const DEFAULT = Object.fromEntries(TUNE_KEYS.map((k) => [k, OPTIONS[k][0]])) as Record<TuneKey, string>;

const editable = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) && !(el instanceof HTMLInputElement && el.type === "radio");

export function TuneBar() {
  const id = useId();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const tune = readTuneFrom(params);
  const [confirm, setConfirm] = useOptimistic(params.has("confirm"));
  const [, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const pill = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const value = (k: Call["key"]) => (k === "confirm" ? (confirm ? "on" : "off") : tune[k]);
  const changed = TUNE_KEYS.filter((k) => tune[k] !== DEFAULT[k]).length + (confirm ? 1 : 0);

  const toggle = useCallback((next: boolean) => {
    setOpen(next);
    try {
      localStorage.setItem(STORE, next ? "1" : "0");
    } catch {
      // storage blocked (private window): the panel still works, it just isn't remembered
    }
  }, []);

  // Restore open or closed after hydration, so the server and first client render agree.
  useEffect(() => {
    let was = false;
    try {
      was = localStorage.getItem(STORE) === "1";
    } catch {
      // storage blocked: start closed
    }
    if (was) setOpen(true);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || editable(e.target)) return;
      if (e.key === ".") {
        e.preventDefault();
        toggle(!open);
      } else if (e.key === "Escape" && open && !document.querySelector("dialog[open]")) {
        const inside = panel.current?.contains(document.activeElement);
        toggle(false);
        if (inside) pill.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, toggle]);

  const write = (next: URLSearchParams, viaServer: boolean) => {
    const qs = next.toString().replace(/confirm=(&|$)/, "confirm$1");
    const url = `${pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
    if (viaServer) {
      startTransition(() => {
        setConfirm(next.has("confirm"));
        router.replace(url, { scroll: false });
      });
    } else {
      window.history.replaceState(null, "", url);
    }
  };

  const set = (k: Call["key"], v: string) => {
    const next = new URLSearchParams(window.location.search);
    if (k === "confirm") {
      if (v === "on") next.set("confirm", "");
      else next.delete("confirm");
      write(next, true);
      return;
    }
    if (v === DEFAULT[k]) next.delete(k);
    else next.set(k, v);
    write(next, false);
  };

  const reset = () => {
    const next = new URLSearchParams(window.location.search);
    const hadConfirm = next.has("confirm");
    for (const k of TUNE_KEYS) next.delete(k);
    next.delete("confirm");
    write(next, hadConfirm);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const dev = process.env.NODE_ENV !== "production";

  return (
    <div className="lt" data-open={open ? "" : undefined} data-dev={dev ? "" : undefined}>
      <div ref={panel} id={`${id}-panel`} className="lt-panel" role="dialog" aria-labelledby={`${id}-title`} inert={!open}>
        <div className="lt-head">
          <h2 id={`${id}-title`}>Taste calls</h2>
          <span className="lt-hint">
            <kbd>.</kbd> toggles
          </span>
          <button type="button" className="lt-x" aria-label="Close" onClick={() => toggle(false)}>
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="lt-list">
          {CALLS.map((c) => {
            const current = value(c.key);
            return (
              <div key={c.key} className="lt-call" role="radiogroup" aria-labelledby={`${id}-${c.key}`} aria-describedby={`${id}-${c.key}-line`}>
                <p className="lt-name" id={`${id}-${c.key}`}>
                  {c.name}
                </p>
                <p className="lt-line" id={`${id}-${c.key}-line`}>
                  {c.line}
                </p>
                <div className="lt-seg" style={{ ["--n" as string]: c.options.length }}>
                  {c.options.map(([v, label]) => (
                    <label key={v}>
                      <input type="radio" name={`${id}-${c.key}`} value={v} checked={current === v} onChange={() => set(c.key, v)} />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <div className="lt-foot">
          <button type="button" className="lt-btn" onClick={copy}>
            <span key={String(copied)} className="lt-swap">
              {copied ? "Copied" : "Copy link"}
            </span>
          </button>
          <button type="button" className="lt-btn" onClick={reset} disabled={changed === 0}>
            Reset
          </button>
          <nav className="lt-labs" aria-label="Labs">
            {LABS.map(([name, href]) => (
              <a key={name} href={href} aria-current={name === "C" ? "page" : undefined} aria-label={`Lab ${name}`}>
                {name}
              </a>
            ))}
          </nav>
        </div>
      </div>
      <button ref={pill} type="button" className="lt-pill" aria-expanded={open} aria-controls={`${id}-panel`} onClick={() => toggle(!open)}>
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path d="M2 4h10M2 10h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="5" cy="4" r="1.8" fill="var(--paper)" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="9" cy="10" r="1.8" fill="var(--paper)" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span>Tune</span>
        {changed > 0 && (
          <span className="lt-count" aria-label={`${changed} changed`}>
            {changed}
          </span>
        )}
      </button>
    </div>
  );
}
