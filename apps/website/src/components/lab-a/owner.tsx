"use client";

import { useEffect, useRef, useState } from "react";
import { CLINIC_SENT, OWNER_AT, OWNER_SITES, hhmm, type SampleDate } from "./sample-day";

// The owner's evening: the grey panel at 18:30 beside a key plan of Greater Cairo and the Sokhna road, linked
// both ways (hover or focus a row and its block gets an ink outline, and the other way round). Remind works only
// behind ?confirm=remind; without it the panel is a still with no button (B2, COPY 7).

type Key = (typeof OWNER_SITES)[number]["key"];
const PLACES: Record<Key, { x: number; y: number; label: string; lx: number; ly: number; anchor?: "end" | "middle" }> = {
  tower: { x: 314, y: 160, label: "New Cairo", lx: 314, ly: 152, anchor: "middle" },
  villa: { x: -6, y: 122, label: "Sheikh Zayed", lx: -34, ly: 114 },
  warehouse: { x: 318, y: 278, label: "Sokhna", lx: 314, ly: 296, anchor: "end" },
  office: { x: 284, y: 40, label: "Obour", lx: 294, ly: 32, anchor: "middle" },
  clinic: { x: 176, y: 196, label: "Maadi", lx: 176, ly: 190, anchor: "middle" },
};

function KeyPlan({ hot, setHot, state }: { hot: Key | null; setHot: (k: Key | null) => void; state: 0 | 1 | 2 }) {
  return (
    <svg className="la-kplan" viewBox="-40 0 400 310" role="img" aria-label="Key plan of Greater Cairo and the Sokhna road with the five sample sites. Sample company. Invented sites.">
      <g fill="none" stroke="#1D2B45">
        {/* Nile, faint */}
        <path d="M150 0C146 40 156 80 150 120S140 200 146 250 150 300 148 310" strokeOpacity="0.28" strokeWidth="1" />
        {/* Ring Road */}
        <path d="M62 140C60 86 108 54 168 54C232 56 272 92 270 140C268 192 226 228 166 228C106 228 64 194 62 140Z" strokeWidth="1.5" />
        {/* Spurs to the outer towns */}
        <path d="M62 128L5 126M244 74L284 52M270 150L303 162" strokeWidth="1" />
        {/* Sokhna road with a break mark */}
        <path d="M312 172L316 214M320 230L326 268" strokeWidth="1" />
        <path d="M309 224L325 216M311 232L327 224" strokeWidth="1" />
      </g>
      <text className="la-kp-t la-kp-faint" x="156" y="16">Nile</text>
      <text className="la-kp-t la-kp-faint" x="196" y="88" textAnchor="middle">Ring Road</text>
      {OWNER_SITES.map((s) => {
        const p = PLACES[s.key];
        const sentNow = s.sent !== null || state === 2;
        const isSky = s.key === "clinic" && state === 2;
        return (
          <g key={s.key} className="la-kp-site" data-hot={hot === s.key ? "" : undefined} onMouseEnter={() => setHot(s.key)} onMouseLeave={() => setHot(null)}>
            <text className="la-kp-t" x={p.lx} y={p.ly} textAnchor={p.anchor ?? "start"}>{p.label}</text>
            <rect className={`la-kp-b ${isSky ? "is-sky" : ""}`} x={p.x - 11} y={p.y} width="22" height="11.6" rx="2" fill={isSky ? "#7AB3E0" : sentNow ? "#CDC2B3" : "#fff"} stroke="#1D2B45" strokeWidth={sentNow ? 0 : 1} strokeDasharray={sentNow ? undefined : "2.5 2"} />
            <rect className="la-kp-ring" x={p.x - 15} y={p.y - 4} width="30" height="19.6" rx="4" fill="none" stroke="#1D2B45" strokeWidth="1.2" />
          </g>
        );
      })}
      {/* North arrow and scale bar */}
      <g stroke="#1D2B45" fill="none" strokeWidth="1">
        <path d="M-16 290V258M-16 258l-5 10h10z" fill="#1D2B45" />
        <path d="M12 292H72M12 288V296M42 289V295M72 288V296" />
        <path d="M12 292H42" strokeWidth="3" />
      </g>
      <text className="la-kp-t" x="-19" y="252">N</text>
      <text className="la-kp-t" x="12" y="282">0</text>
      <text className="la-kp-t" x="60" y="282">10 km</text>
    </svg>
  );
}

export function OwnerPanel({ date, remind = false }: { date: SampleDate; remind?: boolean }) {
  const [hot, setHot] = useState<Key | null>(null);
  const [state, setState] = useState<0 | 1 | 2>(0);
  const [live, setLive] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const press = () => {
    setState(1);
    setLive("Reminder sent to Clinic fit-out, Maadi.");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setTimeout(() => {
      setState(2);
      setLive(`Clinic fit-out, Maadi sent its report at ${hhmm(CLINIC_SENT)}. 5 of 5 sites sent.`);
    }, still ? 0 : 1400);
  };
  const reset = () => { window.clearTimeout(timer.current); setState(0); setLive(""); };
  const sentCount = OWNER_SITES.filter((s) => s.sent !== null).length + (state === 2 ? 1 : 0);

  return (
    <div className="la-owner">
      <div className="la-opanel" data-nosnippet="">
        <div className="la-ohead">
          <span>{date.weekday} {date.day} {date.long.split(" ")[2]} · {state === 2 ? <><span className="la-ojump">22 minutes later</span> {hhmm(CLINIC_SENT)}</> : hhmm(OWNER_AT)}</span>
          <b>{sentCount} of 5 sites sent</b>
          <em>Sample</em>
        </div>
        <ul>
          {OWNER_SITES.map((s) => {
            const late = s.sent === null;
            const status = !late ? `Sent ${hhmm(s.sent)} · ${s.people} people` : state === 2 ? `Sent ${hhmm(CLINIC_SENT)} · ${s.people} people` : state === 1 ? `Reminded ${hhmm(OWNER_AT)}` : "Not sent yet";
            return (
              <li key={s.key} data-hot={hot === s.key ? "" : undefined} data-late={late && state < 2 ? "" : undefined} data-new={late && state === 2 ? "" : undefined} onMouseEnter={() => setHot(s.key)} onMouseLeave={() => setHot(null)} onFocus={() => setHot(s.key)} onBlur={() => setHot(null)} tabIndex={0}>
                <b>{s.name}</b>
                <span>{status}</span>
                {late && remind && state === 0 && <button type="button" className="la-btn la-btn-sm la-btn-quiet" aria-label="Remind Clinic fit-out, Maadi" onClick={press}>Remind</button>}
              </li>
            );
          })}
        </ul>
      </div>
      <figure className="la-kfig">
        <KeyPlan hot={hot} setHot={setHot} state={state} />
        <figcaption>Sample company. Invented sites.</figcaption>
      </figure>
      {remind && (
        <div className="la-ohint">
          {state === 0 ? <p>Try it: press Remind.</p> : <button type="button" className="la-tl" onClick={reset}>Reset sample</button>}
        </div>
      )}
      <p className="sr-only" aria-live="polite">{live}</p>
    </div>
  );
}
