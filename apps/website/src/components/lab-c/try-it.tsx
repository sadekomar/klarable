"use client";

import { useEffect, useRef, useState } from "react";
import { AwakeBlock, STONE } from "./crew";
import { DEFAULT_VALUES, ReportSheet, total, type PartId, type PartState, type ReportValues } from "./report-sheet";
import { DELAYS, ENGINEER, EQUIPMENT, SENT, SITE, TRADES, fmt, toMin, type SampleDate } from "./sample-day";
import { SKY } from "./wall";

// Showpiece 1, the report course (DIRECTIONS B6 C2). Phone left, PDF right, a course of four slots along the
// PDF's foot. Tap a part: its block wakes above its slot and looks at the phone, the phone opens the part, the
// PDF row shows in wet ink. "Add to report" lowers the block, the lids close, it becomes a faceless unit. When
// the course is full, Send sets the four units into one Sky unit and presses the seal.

const PARTS: { id: PartId; label: string; clock: string }[] = [
  { id: "manpower", label: "Manpower", clock: "10:20" },
  { id: "equipment", label: "Equipment", clock: "10:21" },
  { id: "delays", label: "Delays", clock: "14:02" },
  { id: "photos", label: "Photos", clock: "17:30" },
];

const EMPTY: Record<PartId, PartState> = { manpower: "empty", equipment: "empty", delays: "empty", photos: "empty" };
type Phase = "filling" | "ready" | "sent";

export function TryIt({ date }: { date: SampleDate }) {
  const [active, setActive] = useState<PartId | null>("manpower");
  const [parts, setParts] = useState<Record<PartId, PartState>>({ ...EMPTY, manpower: "wet" });
  const [values, setValues] = useState<ReportValues>(DEFAULT_VALUES);
  const [ink, setInk] = useState<Partial<Record<PartId, number>>>({});
  const [phase, setPhase] = useState<Phase>("filling");
  const [announce, setAnnounce] = useState("");
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const open = (id: PartId) => {
    if (phase === "sent") return;
    if (timer.current) window.clearTimeout(timer.current);
    setActive(id);
    setPhase("filling");
    setParts((p) => ({ ...p, [id]: "wet" }));
    setInk((k) => ({ ...k, [id]: (k[id] ?? 0) + 1 }));
  };

  const change = (id: PartId, next: ReportValues) => {
    setValues(next);
    setParts((p) => ({ ...p, [id]: "wet" }));
    setInk((k) => ({ ...k, [id]: (k[id] ?? 0) + 1 }));
  };

  const add = () => {
    if (!active) return;
    const id = active;
    const next = { ...parts, [id]: "dry" as const };
    setParts(next);
    setActive(null);
    const label = PARTS.find((p) => p.id === id)!.label;
    setAnnounce(`${label} added to the report.`);
    const todo = PARTS.find((p) => next[p.id] !== "dry");
    timer.current = window.setTimeout(() => {
      if (todo) open(todo.id);
      else setPhase("ready");
    }, 620);
  };

  const send = () => {
    setPhase("sent");
    setActive(null);
    setAnnounce(`Report sent at ${SENT}. The PDF beside it is what you get.`);
  };

  const reset = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setValues(DEFAULT_VALUES);
    setParts({ ...EMPTY, manpower: "wet" });
    setInk({});
    setPhase("filling");
    setActive("manpower");
    setAnnounce("");
  };

  const sent = phase === "sent";
  const idx = active ? PARTS.findIndex((p) => p.id === active) : -1;
  const clock = sent ? SENT : phase === "ready" ? "17:41" : active ? PARTS[idx]!.clock : "17:40";

  return (
    <div className={`lc-stage ${sent ? "is-sent" : ""}`} data-phase={phase}>
      <div className="lc-stage-phone">
        <p className="lc-caption">Filled in during the day. Change anything.</p>
        <div className="lc-phone">
          <div className="lc-phone-bar">
            <span className="lc-mono">{clock}</span>
            <span className="lc-mono lc-phone-sample">Sample</span>
          </div>
          <div className="lc-phone-head">
            <b>{SITE}</b>
            <span className="lc-mono">{date.short}</span>
          </div>
          <div className="lc-seg" role="tablist" aria-label="Report parts">
            <span className="lc-seg-ind" style={{ transform: `translateX(${Math.max(0, idx) * 100}%)`, opacity: idx < 0 ? 0 : 1 }} aria-hidden="true" />
            {PARTS.map((p) => (
              <button
                key={p.id}
                role="tab"
                type="button"
                aria-selected={active === p.id}
                aria-controls="lc-try-panel"
                disabled={sent}
                className={parts[p.id] === "dry" ? "is-done" : ""}
                onClick={() => open(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="lc-phone-body" id="lc-try-panel" role="tabpanel" aria-live="off">
            {sent ? (
              <SentScreen onReset={reset} />
            ) : phase === "ready" || !active ? (
              <ReadyScreen parts={parts} ready={phase === "ready"} onSend={send} onOpen={open} />
            ) : (
              <div key={active} className="lc-screen">
                {active === "manpower" && <Manpower values={values} onChange={(v) => change("manpower", v)} />}
                {active === "equipment" && <Equipment values={values} onChange={(v) => change("equipment", v)} />}
                {active === "delays" && <Delays values={values} onChange={(v) => change("delays", v)} />}
                {active === "photos" && <Photos values={values} onChange={(v) => change("photos", v)} />}
                <button type="button" className="lc-btn lc-btn-block lc-press" onClick={add}>
                  Add to report
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="lc-stage-paper">
        <ReportSheet
          date={date}
          values={values}
          parts={parts}
          ink={ink}
          active={active}
          sent={sent}
          seal={sent}
          senderWet={sent}
          className="lc-sheet-try"
        />
        <div className="lc-course" aria-label="The report course" role="group">
          <span className="lc-course-sky" aria-hidden="true" style={{ background: SKY }} />
          {PARTS.map((p, i) => {
            const st = parts[p.id];
            const state = active === p.id ? "awake" : st === "dry" ? "laid" : "empty";
            return (
              <button
                key={p.id}
                type="button"
                className={`lc-slot is-${state}`}
                style={{ ["--i" as string]: i }}
                onClick={() => open(p.id)}
                disabled={sent}
                aria-label={`${p.label}: ${state === "laid" ? "in the report" : state === "awake" ? "being filled in" : "not filled in yet"}`}
              >
                <span className="lc-slot-ghost" aria-hidden="true" />
                <span className="lc-slot-unit" aria-hidden="true">
                  <span className="lc-slot-plain" style={{ background: STONE }} />
                  <span className="lc-slot-face">
                    <AwakeBlock width={84} look={-1} />
                  </span>
                  <span className="lc-slot-line" />
                </span>
                <span className="lc-slot-label lc-mono">{p.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="lc-after" aria-hidden={!sent}>
        Tonight, this PDF reaches you. One per site.
      </p>
      <p className="sr-only" role="status" aria-live="polite">
        {announce}
      </p>
    </div>
  );
}

function Stepper({ label, value, onChange, min = 0, max = 99, step = 1, format }: { label: string; value: number; onChange: (n: number) => void; min?: number; max?: number; step?: number; format?: (n: number) => string }) {
  const show = format ? format(value) : String(value);
  return (
    <div className="lc-stepper">
      <span className="lc-stepper-label">{label}</span>
      <div className="lc-stepper-ctl">
        <button type="button" className="lc-press" aria-label={`Fewer: ${label}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - step))}>
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
        <output className="lc-mono" aria-live="polite" aria-label={`${label}: ${show}`}>
          <span key={value} className="lc-num">{show}</span>
        </output>
        <button type="button" className="lc-press" aria-label={`More: ${label}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + step))}>
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8M6 2v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </div>
  );
}

function Manpower({ values, onChange }: { values: ReportValues; onChange: (v: ReportValues) => void }) {
  return (
    <>
      <div className="lc-screen-title">
        <span>Who was on site, by trade</span>
        <b className="lc-mono">{total(values)} on site</b>
      </div>
      <div className="lc-list">
        {TRADES.map((t) => (
          <Stepper key={t.id} label={t.label} value={values.trades[t.id] ?? 0} onChange={(n) => onChange({ ...values, trades: { ...values.trades, [t.id]: n } })} />
        ))}
      </div>
    </>
  );
}

function Equipment({ values, onChange }: { values: ReportValues; onChange: (v: ReportValues) => void }) {
  return (
    <>
      <div className="lc-screen-title">
        <span>Each machine on site</span>
      </div>
      <div className="lc-list">
        {EQUIPMENT.map((e) => {
          const on = values.equipment[e.id] ?? false;
          return (
            <label key={e.id} className="lc-toggle-row">
              <span>{e.label}</span>
              <input type="checkbox" role="switch" checked={on} onChange={() => onChange({ ...values, equipment: { ...values.equipment, [e.id]: !on } })} />
              <span className="lc-switch" aria-hidden="true" />
            </label>
          );
        })}
      </div>
    </>
  );
}

const DAY0 = toMin("07:00");
const DAY1 = toMin("18:00");

function Delays({ values, onChange }: { values: ReportValues; onChange: (v: ReportValues) => void }) {
  const from = toMin(values.delayFrom);
  const to = toMin(values.delayTo);
  const pct = (m: number) => ((m - DAY0) / (DAY1 - DAY0)) * 100;
  return (
    <>
      <div className="lc-screen-title">
        <span>What stopped work</span>
      </div>
      <div className="lc-field">Tower crane, wind</div>
      <div className="lc-list lc-list-2">
        <Stepper label="From" value={from} min={DAY0} max={to - 30} step={30} format={fmt} onChange={(n) => onChange({ ...values, delayFrom: fmt(n) })} />
        <Stepper label="To" value={to} min={from + 30} max={DAY1} step={30} format={fmt} onChange={(n) => onChange({ ...values, delayTo: fmt(n) })} />
      </div>
      <div className="lc-ruler" aria-hidden="true">
        <span className="lc-mono">07:00</span>
        <span className="lc-ruler-track">
          <span className="lc-ruler-span" style={{ left: `${pct(from)}%`, width: `${pct(to) - pct(from)}%` }} />
          <span className="lc-ruler-mark" style={{ left: `${pct(toMin("13:30"))}%` }} />
        </span>
        <span className="lc-mono">18:00</span>
      </div>
      <p className="lc-note">{DELAYS.test}</p>
    </>
  );
}

function Photos({ values, onChange }: { values: ReportValues; onChange: (v: ReportValues) => void }) {
  return (
    <>
      <div className="lc-screen-title">
        <span>Taken on site, inside the report</span>
        <b className="lc-mono">{values.photos}</b>
      </div>
      <div className="lc-photos">
        {Array.from({ length: 12 }, (_, i) => {
          const has = i < values.photos;
          return (
            <button
              key={i}
              type="button"
              className={`lc-photo lc-press ${has ? "has" : ""}`}
              aria-label={has ? `Remove photo ${i + 1}` : "Add a photo"}
              onClick={() => onChange({ ...values, photos: has ? values.photos - 1 : values.photos + 1 })}
              disabled={!has && i !== values.photos}
            >
              {has ? <PhotoGlyph i={i} /> : i === values.photos ? "+" : ""}
            </button>
          );
        })}
      </div>
    </>
  );
}

// Plain line glyphs for the sample photos: no stock, no generated images.
function PhotoGlyph({ i }: { i: number }) {
  const k = i % 4;
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      {k === 0 && <path d="M8 34V14h10v20M22 34V8h10v26M4 34h32" />}
      {k === 1 && <path d="M10 34V6M10 8h24M30 8v8M10 8l10 6M6 34h10" />}
      {k === 2 && <path d="M4 30h32M6 30v-6h8v6M15 30v-6h8v6M24 30v-6h8v6M10 24v-6h8v6M19 24v-6h8v6" />}
      {k === 3 && <path d="M8 34h24M14 34V14h12v20M14 22h12M20 6v8" />}
    </svg>
  );
}

function ReadyScreen({ parts, ready, onSend, onOpen }: { parts: Record<PartId, PartState>; ready: boolean; onSend: () => void; onOpen: (id: PartId) => void }) {
  return (
    <div className="lc-screen">
      <div className="lc-screen-title">
        <span>{ready ? "All four parts are in the report." : "Adding to the report"}</span>
      </div>
      <ul className="lc-checks">
        {PARTS.map((p) => (
          <li key={p.id}>
            <button type="button" onClick={() => onOpen(p.id)}>
              <span className={`lc-check ${parts[p.id] === "dry" ? "on" : ""}`} aria-hidden="true">
                <svg viewBox="0 0 12 12"><path d="M2.5 6.2l2.3 2.3 4.7-5" /></svg>
              </span>
              {p.label}
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="lc-btn lc-btn-block lc-press" disabled={!ready} onClick={onSend}>
        Send as {ENGINEER}
      </button>
      <p className="lc-fine">Sample only. Nothing leaves this page.</p>
    </div>
  );
}

function SentScreen({ onReset }: { onReset: () => void }) {
  return (
    <div className="lc-screen lc-sent">
      <span className="lc-sent-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      </span>
      <p className="lc-sent-title">Report sent. {SENT}</p>
      <button type="button" className="lc-btn lc-btn-ghost lc-btn-block lc-press" onClick={onReset}>
        Start again
      </button>
    </div>
  );
}
