"use client";

import { spring } from "motion";
import { useSearchParams } from "next/navigation";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { readTuneFrom, tuneAttrs, type Send, type Tune } from "./tune";

// The taste calls and knobs are read from the live URL, so a link or a refresh shows the same page. The Tune panel
// (tune-panel.tsx) pushes each change here first (`live`), so the page follows a slider at once, and writes the URL
// just after. Every option's markup is on the page; CSS on the data-* attributes and the custom properties below
// shows the chosen one.

type Ctx = { tune: Tune; setLive: (t: Tune) => void; replay: number; layAgain: () => void };

const TuneContext = createContext<Ctx | null>(null);

export function useTuneContext(): Ctx {
  const ctx = useContext(TuneContext);
  if (!ctx) throw new Error("useTuneContext needs TuneRoot above it");
  return ctx;
}

export function useTune(): Tune {
  return useTuneContext().tune;
}

/** The Send motion as CSS: a duration, a timing function, and when what follows it starts (its visual end). */
function sendCss(s: Send): { dur: number; ease: string; at: number } {
  if (s.type === "easing") {
    const ms = Math.round(s.duration * 1000);
    return { dur: ms, ease: `cubic-bezier(${s.ease.join(", ")})`, at: ms };
  }
  const physics = s.stiffness !== undefined && s.visualDuration === undefined;
  const opts = physics
    ? { keyframes: [0, 1], stiffness: s.stiffness, damping: s.damping, mass: s.mass }
    : { keyframes: [0, 1], visualDuration: s.visualDuration ?? 0.3, bounce: s.bounce ?? 0.2 };
  const css = spring(opts).toString(); // "520ms linear(0, 0.02, ...)"
  const cut = css.indexOf(" ");
  const dur = Math.round(parseFloat(css.slice(0, cut)));
  return { dur, ease: css.slice(cut + 1), at: physics ? Math.round(dur * 0.6) : Math.round((s.visualDuration ?? 0.3) * 1000) };
}

function tuneStyle(t: Tune): React.CSSProperties {
  const send = sendCss(t.send);
  return {
    "--hb": `${t.hero}px`,
    "--wu": `${t.block}px`,
    "--wj": t.joint / 100,
    "--lay-step": `${t.stagger}ms`,
    "--lay-dur": `${t.lay}ms`,
    "--seal-k": t.seal / 100,
    "--seal-tilt": `${t.tilt}deg`,
    "--send-dur": `${send.dur}ms`,
    "--send-ease": send.ease,
    "--send-at": `${send.at}ms`,
  } as React.CSSProperties;
}

export function TuneRoot({ className, children }: { className: string; children: React.ReactNode }) {
  const params = useSearchParams();
  const fromUrl = useMemo(() => readTuneFrom(params), [params]);
  const [live, setLive] = useState<Tune | null>(null);
  const [replay, setReplay] = useState(0);
  const tune = live ?? fromUrl;
  const style = useMemo(() => tuneStyle(tune), [tune]);
  const layAgain = useCallback(() => setReplay((n) => n + 1), []);
  const ctx = useMemo<Ctx>(() => ({ tune, setLive, replay, layAgain }), [tune, replay, layAgain]);
  return (
    <TuneContext.Provider value={ctx}>
      <div data-lab="c" className={className} style={style} {...tuneAttrs(tune)}>
        {children}
      </div>
    </TuneContext.Provider>
  );
}
