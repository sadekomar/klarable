"use client";

import { useEffect, useRef, useState } from "react";
import { AwakeBlock } from "./crew";
import { DEFAULT_VALUES, ReportSheet, total, type PartId, type PartState, type ReportValues } from "./report-sheet";
import { ENGINEER, EQUIPMENT, SENT, SITE, TRADES, fmt, toMin, type SampleDate } from "./sample-day";

// Showpiece 1, the report course (DIRECTIONS B6 C2). Phone left, PDF right, a short course of four slots under
// the PDF. Each part is its own step on the phone. The part being filled is awake above its slot and looks at the
// phone; "Add to report" lowers it, the lids close, it is laid (a darker, set face). Send slides the four laid
// units together into one Sky unit at block proportions in the first slot, leaves the rest of the course empty
// (today is the last unit laid), then presses the seal at the top right of the PDF. On phones the phone comes
// first and a short PDF strip with the course docks under it, so every Add shows its effect in the same view.

const PARTS: { id: PartId; label: string; clock: string; title: string }[] = [
  { id: "manpower", label: "Manpower", clock: "10:20", title: "Who was on site, by trade" },
  { id: "equipment", label: "Equipment", clock: "10:20", title: "Each machine on site" },
  { id: "delays", label: "Delays", clock: "14:05", title: "What stopped work" },
  { id: "photos", label: "Photos", clock: "17:30", title: "Taken on site, inside the report" },
];

const EMPTY: Record<PartId, PartState> = { manpower: "empty", equipment: "empty", delays: "empty", photos: "empty" };
// The sample starts as the hero's PDF: change nothing, press Add four times and Send, and you get that report.
const START: ReportValues = DEFAULT_VALUES;
type Phase = "filling" | "review" | "sent";

export function TryIt({ date }: { date: SampleDate }) {
  const [active, setActive] = useState<PartId | null>("manpower");
  const [parts, setParts] = useState<Record<PartId, PartState>>({ ...EMPTY, manpower: "wet" });
  const [values, setValues] = useState<ReportValues>(START);
  const [ink, setInk] = useState<Partial<Record<PartId, number>>>({});
  const [phase, setPhase] = useState<Phase>("filling");
  const [announce, setAnnounce] = useState("");
  const [taps, setTaps] = useState(0);
  const paper = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  const open = (id: PartId) => {
    if (phase === "sent") return;
    setActive(id);
    setPhase("filling");
    setParts((p) => ({ ...p, [id]: p[id] === "dry" ? "dry" : "wet" }));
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
    const todo = PARTS.find((p) => next[p.id] !== "dry");
    if (todo) next[todo.id] = "wet";
    setParts(next);
    setInk((k) => ({ ...k, [id]: (k[id] ?? 0) + 1 }));
    setTaps((n) => n + 1);
    const label = PARTS.find((p) => p.id === id)!.label;
    if (todo) {
      setActive(todo.id);
      setAnnounce(`${label} added to the report. Next: ${todo.label}.`);
    } else {
      setActive(null);
      setPhase("review");
      setAnnounce(`${label} added to the report. All four parts are in. Send is ready.`);
    }
  };

  const send = () => {
    setPhase("sent");
    setActive(null);
    setTaps((n) => n + 1);
    setAnnounce(`Report sent at ${SENT}. The PDF beside it is what you get.`);
  };

  const reset = () => {
    setValues(START);
    setParts({ ...EMPTY, manpower: "wet" });
    setInk({});
    setPhase("filling");
    setActive("manpower");
    setAnnounce("");
  };

  // On phones the strip and the course dock under the phone. After Add or Send, keep the whole stage in view if
  // it fits, otherwise the bottom of the strip and the course.
  useEffect(() => {
    if (!taps) return;
    const el = paper.current;
    const st = stage.current;
    if (!el || !st || !window.matchMedia("(max-width: 960px)").matches) return;
    const head = 64;
    const room = window.innerHeight - head;
    const s = st.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    let dy = 0;
    if (s.height <= room) {
      if (s.top < head || s.bottom > window.innerHeight) dy = s.top - head;
    } else if (r.bottom > window.innerHeight) dy = r.bottom - window.innerHeight + 12;
    if (Math.abs(dy) > 4) {
      const smooth = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
      window.scrollBy({ top: dy, behavior: smooth ? "smooth" : "auto" });
    }
  }, [taps]);

  const sent = phase === "sent";
  const left = PARTS.filter((p) => parts[p.id] !== "dry").length;
  const idx = active ? PARTS.findIndex((p) => p.id === active) : -1;
  const clock = sent ? SENT : active ? PARTS[idx]!.clock : "17:41";

  return (
    <div ref={stage} className={`lc-stage ${sent ? "is-sent" : ""}`} data-phase={phase}>
      <div className="lc-stage-phone">
        <div className="lc-phone lc-phone-try">
          <div className="lc-phone-bar">
            <span className="lc-mono">
              <span key={clock} className="lc-num">
                {clock}
              </span>
            </span>
            <span className="lc-mono lc-phone-sample">Sample</span>
          </div>
          <div className="lc-phone-head">
            <b>{SITE}</b>
            <span className="lc-mono">{date.short}</span>
          </div>
          <div className="lc-seg" role="tablist" aria-label="Report parts">
            <span className="lc-seg-ind" style={{ transform: `translateX(${Math.max(0, idx) * 100}%)`, opacity: idx < 0 ? 0 : 1 }} aria-hidden="true" />
            {PARTS.map((p, i) => (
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
                <span className="lc-seg-n lc-mono" aria-hidden="true">
                  {parts[p.id] === "dry" ? (
                    <svg viewBox="0 0 12 12">
                      <path d="M2.5 6.2l2.3 2.3 4.7-5" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </span>
                <span className="lc-seg-l">{p.label}</span>
              </button>
            ))}
          </div>
          <div className="lc-phone-body" id="lc-try-panel" role="tabpanel" aria-live="off">
            {sent ? (
              <SentScreen values={values} onReset={reset} />
            ) : phase === "review" || !active ? (
              <ReviewScreen values={values} onOpen={open} />
            ) : (
              <div key={active} className="lc-screen">
                <div className="lc-screen-title">
                  <span>{PARTS[idx]!.title}</span>
                  {active === "manpower" && <b className="lc-mono">{total(values)} on site</b>}
                  {active === "photos" && <b className="lc-mono">{values.photos}</b>}
                </div>
                {active === "manpower" && <Manpower values={values} onChange={(v) => change("manpower", v)} />}
                {active === "equipment" && <Equipment values={values} onChange={(v) => change("equipment", v)} />}
                {active === "delays" && <Delays values={values} onChange={(v) => change("delays", v)} />}
                {active === "photos" && <Photos values={values} onChange={(v) => change("photos", v)} />}
                <button type="button" className="lc-btn lc-btn-block lc-press lc-add" onClick={add}>
                  Add to report
                </button>
              </div>
            )}
          </div>
          {!sent && (
            <div className="lc-phone-send">
              <button type="button" className={`lc-btn lc-btn-block lc-press ${phase === "review" ? "" : "lc-btn-ghost"}`} disabled={phase !== "review"} onClick={send}>
                Send as {ENGINEER}
              </button>
              <p className="lc-fine">{left === 0 ? "Sample only. Nothing leaves this page." : `${left} ${left === 1 ? "part" : "parts"} to go`}</p>
            </div>
          )}
        </div>
      </div>

      <div className="lc-stage-paper" ref={paper}>
        <ReportSheet date={date} values={values} parts={parts} ink={ink} active={active} sent={sent} seal={sent} senderWet={sent} className="lc-sheet-try lc-hide-md" />
        <ReportSheet date={date} values={values} parts={parts} ink={ink} active={active} sent={sent} seal={sent} senderWet={sent} crop strip className="lc-sheet-strip lc-show-md" />
        <ReportCourse parts={parts} active={active} sent={sent} onOpen={open} />
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {announce}
      </p>
    </div>
  );
}

/**
 * The course under the PDF: the four parts, one slot each, and one course under it in running bond. A laid part
 * has a darker, set face, so the course shows progress. After Send the four slide into the first slot and set as
 * one Sky unit, the size of every other block: today's report. The slots after it stay empty.
 */
function ReportCourse({ parts, active, sent, onOpen }: { parts: Record<PartId, PartState>; active: PartId | null; sent: boolean; onOpen: (id: PartId) => void }) {
  return (
    <div className="lc-course" role="group" aria-label="The report course">
      <div className="lc-course-row lc-course-top">
        {PARTS.map((p, i) => {
          const st = parts[p.id];
          const state = active === p.id ? "awake" : st === "dry" ? "laid" : "empty";
          return (
            <button
              key={p.id}
              type="button"
              className={`lc-slot is-${state}`}
              style={{ ["--k" as string]: i }}
              onClick={() => onOpen(p.id)}
              disabled={sent}
              aria-label={`${p.label}: ${state === "laid" ? "in the report" : state === "awake" ? "being filled in" : "not filled in yet"}`}
            >
              <span className="lc-slot-ghost" aria-hidden="true" />
              <span className="lc-slot-unit" aria-hidden="true">
                <span className="lc-slot-plain" />
                <span className="lc-slot-face">
                  <AwakeBlock width={92} look={-1} />
                </span>
              </span>
            </button>
          );
        })}
        <span className="lc-course-sky" aria-hidden="true" />
      </div>
      <div className="lc-course-row lc-course-off" aria-hidden="true">
        <span className="lc-cu lc-cu-half" />
        <span className="lc-cu" />
        <span className="lc-cu" />
        <span className="lc-cu" />
        <span className="lc-cu lc-cu-half" />
      </div>
      <div className="lc-course-foot">
        <div className="lc-course-labels lc-mono" aria-hidden="true">
          {PARTS.map((p) => (
            <span key={p.id} className={active === p.id ? "is-on" : parts[p.id] === "dry" ? "is-done" : ""}>
              {p.label}
            </span>
          ))}
        </div>
        <p className="lc-after" aria-hidden={!sent}>
          Tonight, this PDF reaches you. One per site.
        </p>
      </div>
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
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2 6h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
        <output className="lc-mono" aria-live="polite" aria-label={`${label}: ${show}`}>
          <span key={value} className="lc-num">
            {show}
          </span>
        </output>
        <button type="button" className="lc-press" aria-label={`More: ${label}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + step))}>
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2 6h8M6 2v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function Manpower({ values, onChange }: { values: ReportValues; onChange: (v: ReportValues) => void }) {
  return (
    <div className="lc-list">
      {TRADES.map((t) => (
        <Stepper key={t.id} label={t.label} value={values.trades[t.id] ?? 0} onChange={(n) => onChange({ ...values, trades: { ...values.trades, [t.id]: n } })} />
      ))}
    </div>
  );
}

function Equipment({ values, onChange }: { values: ReportValues; onChange: (v: ReportValues) => void }) {
  return (
    <>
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
      <p className="lc-hint">Switch off a machine that was not on site today.</p>
    </>
  );
}

const DAY0 = toMin("07:00");
const DAY1 = toMin("18:00");

function Delays({ values, onChange }: { values: ReportValues; onChange: (v: ReportValues) => void }) {
  const from = toMin(values.delayFrom);
  const to = toMin(values.delayTo);
  const pct = (m: number) => ((m - DAY0) / (DAY1 - DAY0)) * 100;
  if (!values.delay)
    return (
      <>
        <button type="button" className="lc-suggest lc-press" onClick={() => onChange({ ...values, delay: true })}>
          <span className="lc-suggest-plus" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12">
              <path d="M2 6h8M6 2v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
          <span className="lc-suggest-text">
            <b>Tower crane, wind</b>
            <small>Add the delay, from when to when</small>
          </span>
        </button>
        <p className="lc-hint">The failed pressure test at 13:30 stays in the report.</p>
      </>
    );
  return (
    <div className="lc-screen-in">
      <div className="lc-field">
        <span>Tower crane, wind</span>
        <button type="button" className="lc-field-x" aria-label="Remove the delay" onClick={() => onChange({ ...values, delay: false })}>
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
            <path d="M2 2l6 6M8 2l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div className="lc-list lc-list-2">
        <Stepper label="From" value={from} min={DAY0} max={to - 30} step={30} format={fmt} onChange={(n) => onChange({ ...values, delayFrom: fmt(n) })} />
        <Stepper label="To" value={to} min={from + 30} max={DAY1} step={30} format={fmt} onChange={(n) => onChange({ ...values, delayTo: fmt(n) })} />
      </div>
      <div className="lc-ruler" aria-hidden="true">
        <span className="lc-mono">07:00</span>
        <span className="lc-ruler-track">
          <span className="lc-ruler-span" style={{ left: `${pct(from)}%`, width: `${pct(to) - pct(from)}%` }} />
        </span>
        <span className="lc-mono">18:00</span>
      </div>
      <p className="lc-hint">Also in the report: 13:30, MEP pressure test failed.</p>
    </div>
  );
}

function Photos({ values, onChange }: { values: ReportValues; onChange: (v: ReportValues) => void }) {
  return (
    <>
      <div className="lc-photos">
        {Array.from({ length: 12 }, (_, i) => {
          const has = i < values.photos;
          const next = i === values.photos;
          return (
            <button
              key={i}
              type="button"
              className={`lc-photo lc-press ${has ? "has" : ""} ${next ? "is-next" : ""}`}
              aria-label={has ? `Remove photo ${i + 1}` : "Add a photo"}
              onClick={() => onChange({ ...values, photos: has ? values.photos - 1 : values.photos + 1 })}
              disabled={!has && !next}
            >
              {has ? <PhotoGlyph i={i} /> : next ? "+" : ""}
            </button>
          );
        })}
      </div>
      <p className="lc-hint">Tap a photo to take it out, or + to add one.</p>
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

function ReviewScreen({ values, onOpen }: { values: ReportValues; onOpen: (id: PartId) => void }) {
  const machines = EQUIPMENT.filter((e) => values.equipment[e.id]).length;
  const line: Record<PartId, string> = {
    manpower: `${total(values)} on site`,
    equipment: machines === 1 ? "1 machine" : `${machines} machines`,
    delays: values.delay ? "2" : "1",
    photos: String(values.photos),
  };
  return (
    <div className="lc-screen">
      <div className="lc-screen-title">
        <span>All four parts are in the report.</span>
      </div>
      <ul className="lc-checks">
        {PARTS.map((p) => (
          <li key={p.id}>
            <button type="button" onClick={() => onOpen(p.id)}>
              <span className="lc-check on" aria-hidden="true">
                <svg viewBox="0 0 12 12">
                  <path d="M2.5 6.2l2.3 2.3 4.7-5" />
                </svg>
              </span>
              <span>{p.label}</span>
              <span className="lc-mono lc-checks-v">{line[p.id]}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SentScreen({ values, onReset }: { values: ReportValues; onReset: () => void }) {
  const machines = EQUIPMENT.filter((e) => values.equipment[e.id]).length;
  const rows: [string, string][] = [
    ["Manpower", `${total(values)} on site`],
    ["Equipment", machines === 1 ? "1 machine" : `${machines} machines`],
    ["Delays", values.delay ? "2" : "1"],
    ["Photos", String(values.photos)],
  ];
  return (
    <div className="lc-screen lc-sent">
      {/* ?t5=large only: a big mark above the title. Hidden at the other sizes. */}
      <span className="lc-sent-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="24" height="24">
          <path d="M6 12.5 l4 4 L18 8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="lc-mono">{SENT}</span>
      </span>
      <p className="lc-sent-title">Report sent.</p>
      <dl className="lc-sent-rows">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd className="lc-mono">{v}</dd>
          </div>
        ))}
      </dl>
      <button type="button" className="lc-btn lc-btn-ghost lc-btn-block lc-press" onClick={onReset}>
        Start again
      </button>
    </div>
  );
}
