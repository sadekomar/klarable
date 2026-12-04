"use client";

import { DialRoot, useDialKitController, type DialConfig } from "dialkit";
import "dialkit/styles.css";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { DEFAULT_TUNE, KNOBS, writeTune, type KnobKey, type Send, type Tune } from "./tune";
import { useTuneContext } from "./tune-root";

// The Tune panel, on Josh Puckett's DialKit: every taste call and a few design knobs, switched live. DialKit is the
// editor; the URL stays the record. On load the panel takes its values from the URL; each change goes to the page at
// once (TuneRoot's `live`) and into the URL with history.replaceState a beat later, defaults left out, so the link is
// shareable and a refresh keeps it. ?confirm changes server-rendered copy, so Brackets goes through router.replace
// ({ scroll: false }), a soft refresh that keeps the page's state. "." toggles the panel, Esc closes it, and open or
// closed is remembered in localStorage.

const LABS = {
  labA: "https://lab-a.klarable.com/lab/a",
  labB: "https://lab-b.klarable.com/lab/b",
  labC: "https://lab-c.klarable.com/lab/c",
} as const;

const STORE = "lab-c:tune-open";
const PANEL_ID = "lab-c-tune";

const knob = (k: KnobKey) => [...KNOBS[k]] as [number, number, number, number];
const select = (options: [value: string, label: string][], fallback: string) => ({
  type: "select" as const,
  options: options.map(([value, label]) => ({ value, label })),
  default: fallback,
});

function makeConfig(copied: boolean) {
  return {
    Hero: {
      "T1 lead": select([["a", "Product"], ["b", "Block"]], DEFAULT_TUNE.t1),
      "Block size": knob("hero"),
    },
    Moments: {
      "T5 sent": select([["small", "Small"], ["middle", "Middle"], ["large", "Large"]], DEFAULT_TUNE.t5),
      Send: { ...DEFAULT_TUNE.send } as Send,
      "Seal size": knob("seal"),
      "Seal tilt": knob("tilt"),
    },
    Wall: {
      "T6 laid in view": true as boolean,
      "T10 asleep at close": true as boolean,
      Unit: knob("block"),
      Joint: knob("joint"),
      Stagger: knob("stagger"),
      "Lay time": knob("lay"),
      "Lay again": { type: "action" as const },
    },
    "Type and art": {
      "T7 headlines": select([["sans", "Sans"], ["serif", "Serif"], ["slab", "Slab"]], DEFAULT_TUNE.t7),
      "T8 human art": select([["plate", "Plates"], ["a", "Hand"], ["b", "Ink"], ["c", "Both"]], DEFAULT_TUNE.t8),
      Brackets: false as boolean,
    },
    Share: {
      "Copy link": { type: "action" as const, label: copied ? "Copied" : "Copy link" },
      Reset: { type: "action" as const },
      labA: { type: "action" as const, label: "Lab A" },
      labB: { type: "action" as const, label: "Lab B" },
      labC: { type: "action" as const, label: "Lab C" },
    },
  } satisfies DialConfig;
}

type Values = ReturnType<typeof useDialKitController<ReturnType<typeof makeConfig>>>["values"];

function toTune(v: Values): Tune {
  return {
    t1: v.Hero["T1 lead"] as Tune["t1"],
    hero: v.Hero["Block size"],
    t5: v.Moments["T5 sent"] as Tune["t5"],
    send: v.Moments.Send as Send,
    seal: v.Moments["Seal size"],
    tilt: v.Moments["Seal tilt"],
    t6: v.Wall["T6 laid in view"] ? "on" : "off",
    t10: v.Wall["T10 asleep at close"] ? "on" : "off",
    block: v.Wall.Unit,
    joint: v.Wall.Joint,
    stagger: v.Wall.Stagger,
    lay: v.Wall["Lay time"],
    t7: v["Type and art"]["T7 headlines"] as Tune["t7"],
    t8: v["Type and art"]["T8 human art"] as Tune["t8"],
  };
}

function fromTune(t: Tune, confirm: boolean) {
  return {
    Hero: { "T1 lead": t.t1, "Block size": t.hero },
    Moments: { "T5 sent": t.t5, Send: t.send, "Seal size": t.seal, "Seal tilt": t.tilt },
    Wall: { "T6 laid in view": t.t6 === "on", "T10 asleep at close": t.t10 === "on", Unit: t.block, Joint: t.joint, Stagger: t.stagger, "Lay time": t.lay },
    "Type and art": { "T7 headlines": t.t7, "T8 human art": t.t8, Brackets: confirm },
  };
}

const editable = (el: EventTarget | null) => el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

export function TunePanel() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const { tune: pageTune, setLive, layAgain } = useTuneContext();
  const [copied, setCopied] = useState(false);
  const [ready, setReady] = useState(false);
  const [, startTransition] = useTransition();
  const config = useMemo(() => makeConfig(copied), [copied]);

  const urlFor = useCallback(
    (t: Tune, confirm: boolean) => {
      const base = new URLSearchParams(window.location.search);
      if (confirm) base.set("confirm", "");
      else base.delete("confirm");
      const qs = writeTune(t, base).toString().replace(/confirm=(&|$)/, "confirm$1");
      return `${pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
    },
    [pathname],
  );

  const onAction = (path: string) => {
    if (path === "Wall.Lay again") return layAgain();
    if (path === "Share.Reset") return dial.resetValues();
    if (path === "Share.Copy link") {
      navigator.clipboard.writeText(window.location.href).then(
        () => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        },
        () => setCopied(false),
      );
      return;
    }
    const lab = path.replace("Share.", "") as keyof typeof LABS;
    if (lab in LABS) window.location.assign(LABS[lab]);
  };

  const dial = useDialKitController("Tune", config, { id: PANEL_ID, onAction });

  // Take the URL's values once, after DialKit has registered the panel (its effect runs before this one).
  const initial = useRef({ tune: pageTune, confirm: params.has("confirm") });
  useEffect(() => {
    dial.setValues(fromTune(initial.current.tune, initial.current.confirm));
    setReady(true);
    let open = false;
    try {
      open = localStorage.getItem(STORE) === "1";
    } catch {
      // storage blocked (private window): start closed
    }
    dial.setOpen(open);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on mount
  }, []);

  const tune = useMemo(() => toTune(dial.values), [dial.values]);
  const confirm = dial.values["Type and art"].Brackets;

  // Panel -> page at once; panel -> URL a beat later (a slider drag would otherwise flood history.replaceState).
  const wrote = useRef({ confirm: initial.current.confirm });
  useEffect(() => {
    if (!ready) return;
    setLive(tune);
    if (confirm !== wrote.current.confirm) {
      wrote.current.confirm = confirm;
      const url = urlFor(tune, confirm);
      startTransition(() => router.replace(url, { scroll: false }));
      return;
    }
    const id = window.setTimeout(() => {
      const url = urlFor(tune, confirm);
      if (url !== `${window.location.pathname}${window.location.search}${window.location.hash}`) window.history.replaceState(null, "", url);
    }, 160);
    return () => window.clearTimeout(id);
  }, [ready, tune, confirm, setLive, urlFor, router]);

  // A new stagger or lay time lays the record wall again once the slider rests, so the change can be seen.
  const lay = `${tune.stagger}/${tune.lay}`;
  const laid = useRef(lay);
  useEffect(() => {
    if (!ready || laid.current === lay) return;
    const id = window.setTimeout(() => {
      laid.current = lay;
      layAgain();
    }, 400);
    return () => window.clearTimeout(id);
  }, [ready, lay, layAgain]);

  const remember = (open: boolean) => {
    try {
      localStorage.setItem(STORE, open ? "1" : "0");
    } catch {
      // storage blocked: the panel still works, it just isn't remembered
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || editable(e.target)) return;
      if (e.key === ".") {
        e.preventDefault();
        dial.setOpen(!dial.getOpen());
      } else if (e.key === "Escape" && dial.getOpen() && !document.querySelector("dialog[open]")) {
        dial.setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [dial]);

  return <DialRoot position="bottom-right" theme="light" versions="menu" defaultOpen={false} productionEnabled onOpenChange={remember} />;
}
