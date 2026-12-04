"use client";

import { useEffect, useRef, useState } from "react";
import { Sheet } from "./parts";
import { onSite, useReport } from "./report";
import { CLINIC_SENT, OWNER_AT, OWNER_SITES, hhmm, type SampleDate } from "./sample-day";

// The owner's evening: the grey panel at 18:30 beside sheet K-05, a key plan of Greater Cairo and the Sokhna road,
// linked both ways (hover or focus a row and its site lights up on the plan, and the other way round). Tower B's
// row reads the shared report, so an edit made in K-02 is what the owner sees. Remind works only behind
// ?confirm=remind; without it the panel is a still with no button (B2, COPY 7).

type Key = (typeof OWNER_SITES)[number]["key"];

// Key plan geometry: about 5.5 px per km around central Cairo (north up). Sokhna is far off, so its road is broken.
const PLACES: Record<Key, { x: number; y: number; label: string; lx: number; ly: number; anchor?: "end" | "middle" }> = {
  tower: { x: 318, y: 166, label: "New Cairo", lx: 318, ly: 150, anchor: "middle" },
  villa: { x: 46, y: 150, label: "Sheikh Zayed", lx: 46, ly: 180, anchor: "middle" },
  warehouse: { x: 470, y: 318, label: "Sokhna", lx: 470, ly: 348, anchor: "middle" },
  office: { x: 318, y: 50, label: "Obour", lx: 346, ly: 59 },
  clinic: { x: 206, y: 206, label: "Maadi", lx: 232, ly: 215 },
};

const UW = 26, UH = 13.6;
function unit(x: number, y: number) {
  const rt = 2.6, rb = 1.1, l = x - UW / 2, t = y - UH / 2;
  return `M${l + rt} ${t}H${l + UW - rt}A${rt} ${rt} 0 0 1 ${l + UW} ${t + rt}V${t + UH - rb}A${rb} ${rb} 0 0 1 ${l + UW - rb} ${t + UH}H${l + rb}A${rb} ${rb} 0 0 1 ${l} ${t + UH - rb}V${t + rt}A${rt} ${rt} 0 0 1 ${l + rt} ${t}Z`;
}

function KeyPlan({ hot, setHot, state }: { hot: Key | null; setHot: (k: Key | null) => void; state: 0 | 1 | 2 }) {
  return (
    <svg className="la-kplan" viewBox="-24 0 560 370" role="img" aria-label="Key plan of Greater Cairo and the Sokhna road with the five sample sites. Sample company. Invented sites.">
      <g fill="none" stroke="#1D2B45" strokeLinecap="round">
        {/* The Nile, drawn as its two banks */}
        <path d="M176 370C182 330 186 300 184 262S178 214 182 176 190 120 184 84 172 30 170 0" strokeOpacity="0.55" strokeWidth="1" />
        <path d="M188 370C194 330 198 300 196 262S190 214 194 176 202 120 196 84 184 30 182 0" strokeOpacity="0.55" strokeWidth="1" />
        {/* Ring Road */}
        <path d="M128 150C126 112 150 90 192 88C238 86 270 106 274 146C278 186 252 214 204 216C160 218 130 194 128 150Z" strokeWidth="1.6" />
        {/* 26th of July corridor to Sheikh Zayed; Cairo to Ismailia road to Obour */}
        <path d="M128 148C100 146 80 150 60 150" strokeWidth="1.1" />
        <path d="M258 108C282 92 300 72 318 58M318 58L336 34" strokeWidth="1.1" />
        {/* Suez road, east past New Cairo */}
        <path d="M268 132C320 136 400 132 520 128" strokeWidth="1.1" strokeDasharray="7 3" />
        {/* New Cairo spur and the Sokhna road, broken for its length */}
        <path d="M272 162C290 164 304 166 318 166" strokeWidth="1.1" />
        <path d="M318 166C340 190 360 212 380 236M402 262C424 286 446 304 470 318" strokeWidth="1.1" />
        <path d="M376 252L396 240M384 260L404 248" strokeWidth="1.1" />
      </g>
      <text className="la-kp-t la-kp-faint" x="164" y="40" textAnchor="end">Nile</text>
      <text className="la-kp-t la-kp-faint" x="124" y="94" textAnchor="end">Ring Road</text>
      <text className="la-kp-t la-kp-faint" x="512" y="120" textAnchor="end">Suez road</text>
      <text className="la-kp-t la-kp-faint" x="404" y="232">Sokhna road,</text>
      <text className="la-kp-t la-kp-faint" x="404" y="246">not to scale</text>
      {OWNER_SITES.map((s) => {
        const p = PLACES[s.key];
        const sentNow = s.sent !== null || state === 2;
        const isSky = s.key === "clinic" && state === 2;
        return (
          <g key={s.key} className="la-kp-site" data-hot={hot === s.key ? "" : undefined} data-late={!sentNow ? "" : undefined} onMouseEnter={() => setHot(s.key)} onMouseLeave={() => setHot(null)}>
            <rect className="la-kp-ring" x={p.x - UW / 2 - 5} y={p.y - UH / 2 - 5} width={UW + 10} height={UH + 10} rx="5" fill="#fff" stroke="#1D2B45" strokeWidth="1.2" />
            <path className={`la-kp-b ${isSky ? "is-sky" : ""}`} d={unit(p.x, p.y)} fill={isSky ? "#7AB3E0" : sentNow ? "#CDC2B3" : "#fff"} stroke={sentNow ? "none" : "#E6775A"} strokeWidth="1.4" strokeDasharray={sentNow ? undefined : "3 2"} />
            <text className="la-kp-t la-kp-name" x={p.lx} y={p.ly} textAnchor={p.anchor ?? "start"}>{p.label}</text>
          </g>
        );
      })}
      {/* North arrow and scale bar */}
      <g stroke="#1D2B45" fill="none" strokeWidth="1">
        <path d="M24 352V322M24 322l-5 10h10z" fill="#1D2B45" />
        <path d="M48 352H103M48 348V356M75.5 349V355M103 348V356" />
        <path d="M48 352H75.5" strokeWidth="3" />
      </g>
      <text className="la-kp-t" x="20" y="314">N</text>
      <text className="la-kp-t" x="46" y="340">0</text>
      <text className="la-kp-t" x="92" y="340">10 km</text>
    </svg>
  );
}

export function OwnerPanel({ date, remind = false }: { date: SampleDate; remind?: boolean }) {
  const r = useReport();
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
      <div className="la-ocol">
        <div className="la-opanel" data-nosnippet="">
          {/* One line, always: the time swaps in place when the reminder lands, so nothing below moves. */}
          <div className="la-ohead">
            <span>{date.short} · <span className="la-otime" key={state === 2 ? "late" : "now"} data-new={state === 2 ? "" : undefined}>{hhmm(state === 2 ? CLINIC_SENT : OWNER_AT)}</span></span>
            <b>{sentCount} of 5 sites sent</b>
            <em>Sample</em>
          </div>
          <ul>
            {OWNER_SITES.map((s) => {
              const late = s.sent === null;
              const people = s.key === "tower" ? onSite(r) : s.people;
              const status = !late ? `Sent ${hhmm(s.sent)} · ${people} people` : state === 2 ? `Sent ${hhmm(CLINIC_SENT)} · ${people} people` : state === 1 ? `Reminded ${hhmm(OWNER_AT)}` : "Not sent yet";
              return (
                <li key={s.key} data-hot={hot === s.key ? "" : undefined} data-late={late && state < 2 ? "" : undefined} data-new={late && state === 2 ? "" : undefined} onMouseEnter={() => setHot(s.key)} onMouseLeave={() => setHot(null)} onFocus={() => setHot(s.key)} onBlur={() => setHot(null)} tabIndex={0}>
                  <b>{s.name}</b>
                  <span>{status}</span>
                  {late && remind && state === 0 && <button type="button" className="la-btn la-btn-sm la-btn-quiet" aria-label="Remind Clinic fit-out, Maadi" onClick={press}>Remind</button>}
                  {late && remind && state === 2 && <button type="button" className="la-btn la-btn-sm la-btn-quiet" onClick={reset}>Reset</button>}
                </li>
              );
            })}
          </ul>
        </div>
        {r.edited && <p className="la-onote">Tower B shows your edit from sheet K-02: {onSite(r)} people.</p>}
      </div>
      <Sheet sheet="K-05" drawing="Key plan" date={date} className="la-k05p" id="key-plan" zones={6}>
        <figure className="la-kfig">
          <KeyPlan hot={hot} setHot={setHot} state={state} />
          <figcaption>Sample company. Invented sites.</figcaption>
        </figure>
      </Sheet>
      <p className="sr-only" aria-live="polite">{live}</p>
    </div>
  );
}
