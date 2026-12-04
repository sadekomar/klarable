"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { FLAGS } from "./flag-defs";
import { useFlags } from "./flags";
import "./toolbar.css";

// The tuning toolbar: a small "Tune" pill at the bottom left that opens every taste call as a segmented control.
// "." toggles it, Esc closes it. Open or closed is remembered per browser. Collapsed under automation (Playwright,
// the mock scripts) the pill is not drawn, so mocks show only the page unless the panel was opened on purpose.

const LABS = [
  { id: "a", href: "https://lab-a.klarable.com/lab/a" },
  { id: "b", href: "https://lab-b.klarable.com/lab/b" },
  { id: "c", href: "https://lab-c.klarable.com/lab/c" },
] as const;
const CURRENT = "a";
const KEY = "la-toolbar-open";

// Open state: a tiny store over localStorage, so the server and the first client render agree (closed).
let openNow: boolean | null = null;
const subs = new Set<() => void>();
function readOpen() {
  if (openNow === null) {
    try {
      openNow = window.localStorage.getItem(KEY) === "1";
    } catch {
      openNow = false;
    }
  }
  return openNow;
}
function writeOpen(v: boolean) {
  openNow = v;
  try {
    window.localStorage.setItem(KEY, v ? "1" : "0");
  } catch {
    /* private mode: remembered for this page only */
  }
  subs.forEach((f) => f());
}
const subscribe = (f: () => void) => {
  subs.add(f);
  return () => subs.delete(f);
};
const noop = () => () => {};

function typing(t: EventTarget | null) {
  const el = t as HTMLElement | null;
  return !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
}

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;opacity:0;top:0;left:0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export function Toolbar() {
  const { flags, set, reset } = useFlags();
  const open = useSyncExternalStore(subscribe, readOpen, () => false);
  const bot = useSyncExternalStore(noop, () => navigator.webdriver === true, () => false);
  const [copied, setCopied] = useState<"" | "Copied" | "Copy failed">("");
  const pill = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const titleId = useId();
  const changed = FLAGS.filter((f) => flags[f.k] !== f.def).length;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "." && !typing(e.target)) {
        e.preventDefault();
        const next = !readOpen();
        writeOpen(next);
        if (next) requestAnimationFrame(() => panel.current?.focus({ preventScroll: true }));
      } else if (e.key === "Escape" && readOpen()) {
        const inside = panel.current?.contains(document.activeElement);
        writeOpen(false);
        if (inside) pill.current?.focus({ preventScroll: true });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggle = () => {
    const next = !open;
    writeOpen(next);
    if (next) requestAnimationFrame(() => panel.current?.focus({ preventScroll: true }));
  };
  const close = () => {
    writeOpen(false);
    pill.current?.focus({ preventScroll: true });
  };
  const onCopy = async () => {
    const ok = await copy(window.location.href);
    setCopied(ok ? "Copied" : "Copy failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(""), 1600);
  };

  return (
    <div className="la-tb" data-open={open ? "" : undefined} data-bot={bot ? "" : undefined}>
      <button
        ref={pill}
        type="button"
        className="la-tb-pill"
        aria-expanded={open}
        aria-controls="la-tb-panel"
        aria-keyshortcuts="."
        title="Tune the taste calls (.)"
        onClick={toggle}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2 4.5h7M13 4.5h1M2 11.5h1M7 11.5h7" />
          <circle cx="11" cy="4.5" r="1.75" />
          <circle cx="5" cy="11.5" r="1.75" />
        </svg>
        Tune
        {changed > 0 && <span className="la-tb-count" aria-label={`${changed} changed`}>{changed}</span>}
      </button>

      <div ref={panel} id="la-tb-panel" className="la-tb-panel" role="dialog" aria-modal="false" aria-labelledby={titleId} tabIndex={-1}>
        <div className="la-tb-head">
          <p id={titleId}>Taste calls <span>Lab A</span></p>
          <button type="button" className="la-tb-x" aria-label="Close" onClick={close}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
          </button>
        </div>
        <div className="la-tb-body">
          {FLAGS.map((f) => (
            <fieldset key={f.k} className="la-tb-row">
              <legend>
                <b>{f.name}</b>
                <code>?{f.k}</code>
              </legend>
              <p>{f.line}</p>
              <div className="la-tb-seg" style={{ ["--n" as string]: f.opts.length }}>
                {f.opts.map(([v, label]) => (
                  <label key={v}>
                    <input type="radio" name={`la-tb-${f.k}`} value={v} checked={flags[f.k] === v} onChange={() => set(f.k, v)} />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <div className="la-tb-foot">
          <button type="button" className="la-tb-btn" onClick={onCopy}>
            <span aria-live="polite">{copied || "Copy link"}</span>
          </button>
          <button type="button" className="la-tb-btn" onClick={reset} disabled={changed === 0}>Reset</button>
          <nav className="la-tb-labs" aria-label="Labs">
            {LABS.map((l) => (
              <a key={l.id} href={l.href} aria-label={`Lab ${l.id.toUpperCase()}`} aria-current={l.id === CURRENT ? "page" : undefined}>{l.id.toUpperCase()}</a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
