"use client";

import { DialRoot, useDialKitController, type DialConfig } from "dialkit";
import "dialkit/styles.css";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DEFAULT_STATE, FLAGS, KNOBS, clampKnob, sameState, type FlagDef, type FlagKey, type KnobDef, type KnobKey, type LabState } from "./flag-defs";
import { labHref, useLab } from "./flags";
import "./tune-panel.css";

// The Tune panel, on Josh Puckett's DialKit: every taste call and a few design numbers, in four folders, plus Copy
// link, Reset and the other labs. The lab's own state (flags.tsx) stays the source of truth: DialKit edits flow into
// it and on to the URL, and a state that changes elsewhere (Reset, a version from DialKit's menu) flows back.
// "." opens and closes it, Esc closes it; open or closed is remembered per browser. Collapsed under automation
// (Playwright, the mock scripts) the button is not drawn, so mocks show only the page.

const PANEL = "lab-a-tune";
const OPEN_KEY = "la-tune-open";
const LABS = [
  { name: "Lab A", href: "https://lab-a.klarable.com/lab/a" },
  { name: "Lab B", href: "https://lab-b.klarable.com/lab/b" },
  { name: "Lab C", href: "https://lab-c.klarable.com/lab/c" },
] as const;

type Item = { flag: FlagDef } | { knob: KnobDef };
const flag = (k: FlagKey): Item => ({ flag: FLAGS.find((f) => f.k === k)! });
const knob = (k: KnobKey): Item => ({ knob: KNOBS.find((d) => d.k === k)! });

// Folder, then its controls in order. Each control's key is its label (DialKit capitalises the first letter).
const LAYOUT: [folder: string, items: Item[]][] = [
  ["Hero", [flag("t1"), knob("course"), knob("leader"), knob("drop"), knob("lay")]],
  ["Moments", [flag("t5"), knob("sent"), flag("confirm"), flag("t10")]],
  ["Type and art", [flag("t7"), flag("t8"), flag("plate")]],
  ["Product preview", [knob("strip"), knob("pull"), knob("tilt")]],
];

/** An Off/On flag is drawn as DialKit's toggle: its "On" option is true. */
const onValue = (f: FlagDef) => (f.opts.length === 2 ? f.opts.find(([, label]) => label === "On")?.[0] : undefined);
const offValue = (f: FlagDef) => f.opts.find(([v]) => v !== onValue(f))![0];

function buildConfig(copyLabel: string): DialConfig {
  const cfg: DialConfig = {};
  for (const [folder, items] of LAYOUT) {
    const f: DialConfig = {};
    for (const it of items) {
      if ("knob" in it) {
        const d = it.knob;
        f[d.name] = [d.def, d.min, d.max, d.step];
      } else {
        const d = it.flag;
        f[d.name] = onValue(d) ? d.def === onValue(d) : { type: "select", options: d.opts.map(([value, label]) => ({ value, label })), default: d.def };
      }
    }
    cfg[folder] = f;
  }
  cfg["Copy link"] = { type: "action", label: copyLabel };
  cfg.Reset = { type: "action", label: "Reset to defaults" };
  cfg.Labs = { _collapsed: true, ...Object.fromEntries(LABS.map((l) => [l.name, { type: "action" as const }])) };
  return cfg;
}

type Nested = Record<string, Record<string, unknown> | undefined>;

/** The panel's values as the lab's state, or null while DialKit has not registered the panel yet. */
function fromDial(values: Nested): LabState | null {
  const flags = {} as LabState["flags"];
  const knobs = {} as LabState["knobs"];
  for (const [folder, items] of LAYOUT) {
    const f = values[folder];
    if (!f) return null;
    for (const it of items) {
      if ("knob" in it) {
        const v = f[it.knob.name];
        if (typeof v !== "number") return null;
        knobs[it.knob.k] = clampKnob(it.knob.k, v);
      } else {
        const d = it.flag;
        const v = f[d.name];
        const on = onValue(d);
        if (on) {
          if (typeof v !== "boolean") return null;
          flags[d.k] = v ? on : offValue(d);
        } else {
          if (typeof v !== "string") return null;
          flags[d.k] = v;
        }
      }
    }
  }
  return { flags, knobs };
}

function toDial({ flags, knobs }: LabState) {
  return Object.fromEntries(
    LAYOUT.map(([folder, items]) => [
      folder,
      Object.fromEntries(
        items.map((it) => ("knob" in it ? [it.knob.name, knobs[it.knob.k]] : [it.flag.name, onValue(it.flag) ? flags[it.flag.k] === onValue(it.flag) : flags[it.flag.k]])),
      ),
    ]),
  );
}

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

export function TunePanel() {
  const { state, commit } = useLab();
  const [copied, setCopied] = useState<"Copy link" | "Copied" | "Copy failed">("Copy link");
  const timer = useRef<number | undefined>(undefined);
  const stateRef = useRef(state);
  stateRef.current = state;

  const config = useMemo(() => buildConfig(copied), [copied]);

  const onAction = useCallback(
    async (path: string) => {
      if (path === "Reset") return commit(DEFAULT_STATE);
      if (path === "Copy link") {
        const ok = await copy(labHref(stateRef.current));
        setCopied(ok ? "Copied" : "Copy failed");
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopied("Copy link"), 1600);
        return;
      }
      const lab = LABS.find((l) => path === `Labs.${l.name}`);
      if (lab) window.location.assign(lab.href);
    },
    [commit],
  );

  const dial = useDialKitController("Lab A", config, { id: PANEL, onAction });
  const values = dial.values;
  const { setValues, getValues, setOpen, getOpen } = dial;

  // Both directions read DialKit's latest values with getValues(), not the values of this render: before the panel
  // registers, those are only the config's defaults, and acting on them would undo the URL's state.
  // Lab state to the panel: on mount (the URL's values) and whenever it changes outside DialKit, like Reset.
  useEffect(() => {
    const shown = fromDial(getValues() as unknown as Nested);
    if (!shown || !sameState(shown, state)) setValues(toDial(state) as Parameters<typeof setValues>[0]);
  }, [state, getValues, setValues]);

  // The panel to the lab state: every edit, and a version picked from DialKit's menu.
  useEffect(() => {
    const next = fromDial(getValues() as unknown as Nested);
    if (next && !sameState(next, stateRef.current)) commit(next);
  }, [values, getValues, commit]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Open state: remembered per browser; "." toggles, Esc closes.
  useEffect(() => {
    if (navigator.webdriver) document.documentElement.setAttribute("data-la-bot", "");
    try {
      if (window.localStorage.getItem(OPEN_KEY) === "1") setOpen(true);
    } catch {
      /* private mode: starts closed */
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || typing(e.target)) return;
      if (e.key === ".") {
        e.preventDefault();
        setOpen(!getOpen());
      } else if (e.key === "Escape" && getOpen()) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [getOpen, setOpen]);

  const onOpenChange = useCallback((open: boolean) => {
    try {
      window.localStorage.setItem(OPEN_KEY, open ? "1" : "0");
    } catch {
      /* remembered for this page only */
    }
  }, []);

  return <DialRoot position="bottom-right" theme="light" versions="menu" defaultOpen={false} productionEnabled onOpenChange={onOpenChange} />;
}
