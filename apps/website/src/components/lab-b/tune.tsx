"use client";

// The Tune panel, on Josh Puckett's DialKit: one control per taste call and a few design dials, in folders.
// DialKit holds the values while you tune; this file mirrors them both ways with the query (see live.tsx), so a
// switch changes the page at once, the link is the one to share, and a refresh keeps it. Calls write the URL at once;
// dials restyle .lb on every frame of a drag and write the URL when the drag rests. "." toggles the panel, Esc closes
// it, and it remembers open or closed.
import { DialRoot, DialStore, useDialKitController, type DialConfig } from "dialkit";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDials, useTaste, writeTaste } from "./live";
import { DIAL_KEYS, DIALS, snapDial, TASTE_DEFAULTS, TASTE_OPTIONS, type DialKey, type Dials, type Taste, type TasteKey } from "./taste";

const ID = "lab-b";
const STORE = "lb-tune-open";
const FOLDERS = ["Hero", "Moments", "Type and art"] as const;
type Folder = (typeof FOLDERS)[number];

// Labels come from the keys, and DialKit puts a space before each capital, so keys avoid runs of capitals.
const CALLS: { key: TasteKey; folder: Folder; label: string; names: Record<string, string> }[] = [
  { key: "t1", folder: "Hero", label: "T1 Lead", names: { a: "Product", b: "Character" } },
  { key: "t5", folder: "Moments", label: "T5 Sent moment", names: { small: "Small", middle: "Middle", large: "Large" } },
  { key: "t10", folder: "Moments", label: "T10 Sleeping block", names: {} }, // on or off: a DialKit toggle
  { key: "t7", folder: "Type and art", label: "T7 Headline", names: { a: "Sans", b: "Serif", c: "Slab" } },
  { key: "t8", folder: "Type and art", label: "T8 Human layer", names: { plate: "Plates", hand: "Hand", drawn: "Drawn", both: "Both" } },
  { key: "art", folder: "Type and art", label: "Hero art", names: { painting: "Painting", photo: "Photo", none: "None" } },
];
const KNOBS: { key: DialKey; folder: Folder; label: string }[] = [
  { key: "pdf", folder: "Hero", label: "Report size" },
  { key: "tilt", folder: "Hero", label: "Report tilt" },
  { key: "stage", folder: "Hero", label: "Stage height" },
  { key: "dry", folder: "Moments", label: "Ink drying ms" },
  { key: "seal", folder: "Moments", label: "Seal size" },
  { key: "pace", folder: "Moments", label: "Motion time" },
  { key: "paint", folder: "Type and art", label: "Art strength" },
  { key: "crop", folder: "Type and art", label: "Crop computer" },
  { key: "cropm", folder: "Type and art", label: "Crop phone" },
];
const LABS = [
  { id: "a", label: "A", href: "https://lab-a.klarable.com/lab/a" },
  { id: "b", label: "B, this lab", href: "https://lab-b.klarable.com/lab/b" },
  { id: "c", label: "C", href: "https://lab-c.klarable.com/lab/c" },
];

// DialKit's flat paths ("Hero.T1 Lead") for each param.
const CALL_PATH = Object.fromEntries(CALLS.map((c) => [c.key, `${c.folder}.${c.label}`])) as Record<TasteKey, string>;
const DIAL_PATH = Object.fromEntries(KNOBS.map((k) => [k.key, `${k.folder}.${k.label}`])) as Record<DialKey, string>;
const toPanel = (k: TasteKey, v: string) => (k === "t10" ? v === "on" : v);

/** The panel's config. Its starting values come from the URL, so registering the panel never rewrites the link. */
function buildConfig(t: Taste, d: Dials, copied: boolean, phone: boolean): DialConfig {
  // Link first, so Copy link sits under the header; then the calls and dials; the labs last.
  const config: DialConfig = {
    Link: { copy: { type: "action", label: copied ? "Copied" : "Copy link" }, reset: { type: "action", label: "Reset" } },
  };
  for (const f of FOLDERS) {
    // On a phone the folders start closed, so the open panel is a short list and the page stays in view.
    const folder: DialConfig = phone ? { _collapsed: true } : {};
    for (const c of CALLS.filter((c) => c.folder === f)) {
      const opts = TASTE_OPTIONS[c.key] as readonly string[];
      folder[c.label] =
        c.key === "t10" ? t.t10 === "on" : { type: "select", options: opts.map((o) => ({ value: o, label: c.names[o] ?? o })), default: t[c.key] };
    }
    for (const k of KNOBS.filter((k) => k.folder === f)) {
      const s = DIALS[k.key];
      folder[k.label] = [d[k.key], s.min, s.max, s.step];
    }
    config[f] = folder;
  }
  config.Labs = Object.fromEntries(LABS.map((l) => [l.id, { type: "action", label: l.label }]));
  return config;
}

/** What the panel holds, as URL params; null until the panel is registered. */
function fromPanel(flat: Record<string, unknown>): { taste: Taste; dials: Dials } | null {
  if (!(CALL_PATH.t1 in flat)) return null;
  const taste = {} as Record<TasteKey, string>;
  for (const c of CALLS) {
    const v = flat[CALL_PATH[c.key]];
    taste[c.key] = c.key === "t10" ? (v ? "on" : "off") : String(v);
  }
  const dials = {} as Dials;
  for (const k of DIAL_KEYS) dials[k] = snapDial(k, Number(flat[DIAL_PATH[k]]));
  return { taste: taste as Taste, dials };
}

const typing = (el: EventTarget | null) => el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;opacity:0;top:0;left:0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
}

function remember(open: boolean) {
  try {
    window.localStorage.setItem(STORE, open ? "1" : "0");
  } catch {
    // storage blocked: it starts closed next time
  }
}

export function Tune() {
  const taste = useTaste();
  const dials = useDials();
  const [start] = useState(() => ({ taste, dials, phone: typeof window !== "undefined" && window.matchMedia("(max-width: 760px)").matches }));
  const [copied, setCopied] = useState(false);
  const config = useMemo(() => buildConfig(start.taste, start.dials, copied, start.phone), [start, copied]);

  const onAction = useCallback((path: string) => {
    if (path === "Link.copy") {
      void copyText(window.location.href).then(() => setCopied(true));
    } else if (path === "Link.reset") {
      DialStore.updateValues(ID, {
        ...Object.fromEntries(CALLS.map((c) => [CALL_PATH[c.key], toPanel(c.key, TASTE_DEFAULTS[c.key])])),
        ...Object.fromEntries(DIAL_KEYS.map((k) => [DIAL_PATH[k], DIALS[k].v])),
      });
    } else {
      const lab = LABS.find((l) => path === `Labs.${l.id}`);
      if (lab) window.location.assign(lab.href);
    }
  }, []);

  const { values, setOpen, getOpen } = useDialKitController("Lab B", config, { id: ID, onAction });

  // Panel to URL. Calls go at once. Dials restyle .lb on every change and reach the URL once a drag rests,
  // because browsers throttle a page that rewrites its URL on every frame.
  const timer = useRef(0);
  useEffect(() => {
    const now = fromPanel(DialStore.getValues(ID));
    if (!now) return;
    const params = new URLSearchParams(window.location.search);
    const calls: Partial<Taste> = {};
    for (const c of CALLS) {
      if (now.taste[c.key] !== (params.get(c.key) ?? TASTE_DEFAULTS[c.key])) Object.assign(calls, { [c.key]: now.taste[c.key] });
    }
    if (Object.keys(calls).length) writeTaste(calls);

    const lb = document.querySelector<HTMLElement>(".lb");
    let moved = false;
    for (const k of DIAL_KEYS) {
      lb?.style.setProperty(DIALS[k].css, `${now.dials[k]}${DIALS[k].unit}`);
      const inUrl = params.has(k) ? snapDial(k, Number(params.get(k))) : DIALS[k].v;
      if (now.dials[k] !== inUrl) moved = true;
    }
    window.clearTimeout(timer.current);
    if (moved) timer.current = window.setTimeout(() => writeTaste(now.dials), 180);
  }, [values]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  // URL to panel, for a call the link changed from outside the panel. Dials are left alone: their URL trails a drag,
  // and pulling the slider back to it would fight the hand.
  useEffect(() => {
    const flat = DialStore.getValues(ID);
    if (!(CALL_PATH.t1 in flat)) return;
    const want: Record<string, string | boolean> = {};
    for (const c of CALLS) {
      const v = toPanel(c.key, taste[c.key]);
      if (flat[CALL_PATH[c.key]] !== v) want[CALL_PATH[c.key]] = v;
    }
    if (Object.keys(want).length) DialStore.updateValues(ID, want);
  }, [taste]);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(t);
  }, [copied]);

  // Open or closed survives a refresh (DialKit keeps it in memory only).
  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORE) === "1") setOpen(true);
    } catch {
      // storage blocked: it starts closed
    }
  }, [setOpen]);

  // "." toggles, Esc closes (unless a dialog, like the contact sheet, is open and takes the Esc itself).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || typing(e.target)) return;
      const open = getOpen() === true;
      if (e.key === ".") {
        e.preventDefault();
        setOpen(!open);
        remember(!open);
      } else if (e.key === "Escape" && open && !document.querySelector("dialog[open]")) {
        setOpen(false);
        remember(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [getOpen, setOpen]);

  // Phones: while you edit in Try it, its PDF peek sticks to the foot of the screen, with the phone's own Add button
  // just above it. Tuck the closed panel away until the peek lets go ("." still opens it). Attributes go on <html>,
  // because DialKit portals its panel to <body>.
  useEffect(() => {
    let raf = 0;
    const html = document.documentElement;
    const measure = () => {
      raf = 0;
      const vh = window.innerHeight;
      let tucked = false;
      for (const el of document.querySelectorAll<HTMLElement>(".lb-peek")) {
        const r = el.getBoundingClientRect();
        if (r.height && r.top < vh && r.bottom > vh - 120) tucked = true;
      }
      html.toggleAttribute("data-lb-tucked", tucked);
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    const mo = new MutationObserver(queue);
    mo.observe(document.querySelector(".lb") ?? document.body, { childList: true, subtree: true });
    if (process.env.NODE_ENV === "development") html.setAttribute("data-lb-dev", "");
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      mo.disconnect();
      html.removeAttribute("data-lb-tucked");
      html.removeAttribute("data-lb-dev");
    };
  }, []);

  return <DialRoot position="bottom-left" theme="light" defaultOpen={false} versions="menu" productionEnabled onOpenChange={remember} />;
}
