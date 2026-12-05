"use client";

// The site engineer's phone in Try it (INTERACTIVE.md 4.1 and 4.4). Ported in spirit from the live
// components/v2/try.tsx and mocks.tsx (PhoneFrame), rebuilt on the v4 tokens and the shared report store. Every
// control is a real button or switch; the course and the crew beside it only mirror what happens here. The phone
// never shows a time against an entry: the clock is the phone's own, the delay hours are what the engineer typed.
import { useId, type Ref } from "react";
import {
  PART_ORDER,
  Seal,
  Sketch,
  equipmentOn,
  lines,
  onSiteOf,
  photoCountOf,
  sampleDay,
  sketchName,
  testLine,
  weatherLine,
  windLine,
  type PartKey,
  type PartValues,
  type Report,
} from "../foundation";
import { COPY, PART_NAME } from "./copy";
import styles from "./phone.module.css";

const { trades, equipment, delays, dayRuler, site, work } = sampleDay;
const PHOTO_SLOTS = sampleDay.photos.count; // 11, as on the PDF
/** Photos drawn one by one on the phone; the rest are one "+6" tile. */
export const PHOTOS_SHOWN = 5;

export type PhoneProps = {
  report: Report;
  tab: PartKey;
  onTab: (p: PartKey) => void;
  clock: string;
  /** "Thu 3 Dec", from the server so server and client agree */
  dateShort: string;
  /** Add to report is live for this part (not added yet, or edited since) */
  canAdd: boolean;
  /** parts the course shows as laid (the tab marks mirror the course) */
  laid: Record<PartKey, boolean>;
  /** the part whose line is drying (55% to 100% ink over 900 ms after its unit lands) */
  drying: PartKey | null;
  /** which of the 11 photos are attached */
  picked: boolean[];
  onPick: (i: number) => void;
  onEdit: <K extends PartKey>(part: K, value: PartValues[K]) => void;
  onAdd: () => void;
  onSend: () => void;
  onReset: () => void;
  panelRef?: Ref<HTMLDivElement>;
  sentRef?: Ref<HTMLDivElement>;
};

export function Phone(p: PhoneProps) {
  const { report, tab, clock } = p;
  const allAdded = PART_ORDER.every((k) => report.parts[k].added);
  const label = `Sample day at Tower B: the site engineer's phone at ${clock}, ${report.sent ? "Sent" : PART_NAME[tab]}.`;

  return (
    <div className={styles.frame} role="group" aria-label={label}>
      <div className={styles.screen}>
        <div className={styles.status} aria-hidden="true">
          <span className={styles.clock}>{clock}</span>
          <span className={styles.island} />
          <span className={styles.sample}>{COPY.stage.sample}</span>
        </div>
        <div className={styles.appbar}>
          <b>{site}</b>
          <span>{p.dateShort}</span>
        </div>
        {report.sent ? <SentScreen report={report} onReset={p.onReset} sentRef={p.sentRef} /> : <Filling {...p} allAdded={allAdded} />}
      </div>
    </div>
  );
}

function Filling(p: PhoneProps & { allAdded: boolean }) {
  const { tab } = p;
  const base = useId();
  return (
    <>
      <div className={styles.tabs} role="tablist" aria-label="Parts of the report" data-tab={tab}>
        {PART_ORDER.map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            id={`${base}-${k}`}
            aria-selected={tab === k}
            aria-controls={`${base}-panel`}
            tabIndex={tab === k ? 0 : -1}
            className={styles.tab}
            onClick={() => p.onTab(k)}
            onKeyDown={(e) => {
              const i = PART_ORDER.indexOf(k);
              const next = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
              if (next === null) return;
              e.preventDefault();
              const to = PART_ORDER[(next + PART_ORDER.length) % PART_ORDER.length]!;
              p.onTab(to);
              document.getElementById(`${base}-${to}`)?.focus();
            }}
          >
            {PART_NAME[k]}
          </button>
        ))}
        <span className={styles.indicator} aria-hidden="true" />
      </div>

      <div className={styles.panel} role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-${tab}`} ref={p.panelRef} key={tab}>
        {tab === "manpower" && <Manpower {...p} />}
        {tab === "equipment" && <Equipment {...p} />}
        {tab === "delays" && <Delays {...p} />}
        {tab === "photos" && <Photos {...p} />}
      </div>

      <div className={styles.foot}>
        <button
          type="button"
          className={styles.add}
          aria-disabled={!p.canAdd}
          data-laid={(!p.canAdd && p.report.parts[tab].added) || undefined}
          onClick={() => p.canAdd && p.onAdd()}
        >
          {!p.canAdd && p.report.parts[tab].added && (
            <svg viewBox="0 0 14 14" aria-hidden="true" className={styles.check}>
              <path d="M2.5 7.4 5.6 10.3 11.5 3.8" />
            </svg>
          )}
          {COPY.stage.add}
        </button>
        <button
          type="button"
          className={styles.send}
          data-ready={p.allAdded || undefined}
          data-next={(!p.canAdd && p.report.parts[tab].added) || undefined}
          onClick={p.onSend}
        >
          {COPY.stage.send}
        </button>
        <p className={styles.under}>{COPY.stage.under}</p>
      </div>
    </>
  );
}

/** The part's one line, as the report will print it. Dries from 55% to full ink after its unit lands. */
function Line({ part, drying, children }: { part: PartKey; drying: PartKey | null; children: React.ReactNode }) {
  return (
    <p className={styles.line} data-drying={drying === part || undefined}>
      {children}
    </p>
  );
}

function Manpower({ report, onEdit, drying }: PhoneProps) {
  const counts = report.parts.manpower.value;
  const set = (i: number, d: number) => onEdit("manpower", counts.map((c, j) => (j === i ? Math.max(0, Math.min(40, c + d)) : c)));
  return (
    <>
      <Line part="manpower" drying={drying}>
        {onSiteOf(report)} on site
      </Line>
      <ul className={styles.rows}>
        {trades.map((t, i) => (
          <li key={t.key} className={styles.row}>
            <span>{t.label}</span>
            <span className={styles.stepper}>
              <button type="button" aria-label={`One fewer: ${t.label}`} onClick={() => set(i, -1)} disabled={counts[i] === 0}>
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2 6h8" />
                </svg>
              </button>
              <output aria-live="polite" aria-label={t.label}>
                {counts[i]}
              </output>
              <button type="button" aria-label={`One more: ${t.label}`} onClick={() => set(i, 1)} disabled={counts[i] === 40}>
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2 6h8M6 2v8" />
                </svg>
              </button>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

function Switch({ on, label, onChange, children }: { on: boolean; label: string; onChange: (v: boolean) => void; children: React.ReactNode }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} className={styles.switchRow} onClick={() => onChange(!on)}>
      <span className={styles.switchText}>{children}</span>
      <span className={styles.switch} aria-hidden="true">
        <i />
      </span>
    </button>
  );
}

function Equipment({ report, onEdit, drying }: PhoneProps) {
  const on = report.parts.equipment.value;
  const eq = equipmentOn(report);
  return (
    <>
      <Line part="equipment" drying={drying}>
        {eq.length ? eq.join(" · ") : "No machines on site"}
      </Line>
      <ul className={styles.rows}>
        {equipment.map((name, i) => (
          <li key={name}>
            <Switch on={on[i]!} label={name} onChange={(v) => onEdit("equipment", on.map((x, j) => (j === i ? v : x)))}>
              {name}
            </Switch>
          </li>
        ))}
      </ul>
      <Also term="Work done">
        {work.join(" · ")}
      </Also>
    </>
  );
}

/** A row of the report filled in earlier in the day, shown read-only under the part being edited. */
function Also({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className={styles.also}>
      <span>{term}</span>
      <p>{children}</p>
    </div>
  );
}

function Delays({ report, onEdit, drying }: PhoneProps) {
  const d = report.parts.delays.value;
  const span = dayRuler.to - dayRuler.from;
  const pct = (m: number) => `${((m - dayRuler.from) / span) * 100}%`;
  return (
    <>
      <Line part="delays" drying={drying}>
        {d.wind ? windLine(report) : testLine()}
      </Line>
      {d.wind && <p className={styles.sub}>{testLine()}</p>}
      <div className={styles.ruler} aria-hidden="true">
        <div className={styles.track}>
          {d.wind && <i style={{ left: pct(d.from), width: `${((d.to - d.from) / span) * 100}%` }} />}
          <b style={{ left: pct(delays.test.at) }} />
        </div>
        <div className={styles.ticks}>
          <span>07:00</span>
          <span>18:00</span>
        </div>
      </div>
      <ul className={styles.rows}>
        <li>
          <Switch on={d.wind} label={delays.wind.what} onChange={(v) => onEdit("delays", { ...d, wind: v })}>
            {delays.wind.what}
          </Switch>
        </li>
      </ul>
      <Also term="Weather">{weatherLine(report)}</Also>
    </>
  );
}

/** The day's photos are drawn, not shot (PAGE.md 10.2: the photo fragment drawing): five drawn one by one, the
 *  other six as one "+6" tile that attaches or drops them together. */
function Photos({ report, picked, onPick, drying }: PhoneProps) {
  const rest = PHOTO_SLOTS - PHOTOS_SHOWN;
  const restOn = picked.slice(PHOTOS_SHOWN).every(Boolean);
  return (
    <>
      <Line part="photos" drying={drying}>
        {photoCountOf(report)} {photoCountOf(report) === 1 ? "photo" : "photos"}
      </Line>
      <ul className={styles.grid}>
        {Array.from({ length: PHOTOS_SHOWN }, (_, i) => (
          <li key={i}>
            <button type="button" aria-pressed={picked[i]} aria-label={`Photo ${i + 1}: ${sketchName(i)}`} onClick={() => onPick(i)}>
              <Sketch n={i} className={styles.sketch} />
            </button>
          </li>
        ))}
        <li className={styles.more}>
          <button type="button" aria-pressed={restOn} aria-label={`${rest} more photos`} onClick={() => onPick(-1)}>
            <Sketch n={PHOTOS_SHOWN} className={styles.sketch} />
            <span>+{rest}</span>
          </button>
        </li>
      </ul>
    </>
  );
}

const SENT_ROWS = ["Weather", "Manpower", "Equipment", "Work done", "Delays", "Photos", "Tomorrow"] as const;

function SentScreen({ report, onReset, sentRef }: { report: Report; onReset: () => void; sentRef?: Ref<HTMLDivElement> }) {
  const ls = lines(report);
  return (
    <div className={styles.sent} ref={sentRef} tabIndex={-1}>
      <div className={styles.sentHead}>
        <p>{COPY.stage.sent}</p>
        <span className={styles.seal}>
          <Seal />
        </span>
      </div>
      <dl className={styles.sentRows}>
        {ls.map((l, i) =>
          i === 3 ? null : (
            <div key={SENT_ROWS[i]}>
              <dt>{SENT_ROWS[i]}</dt>
              <dd>{l.main}</dd>
            </div>
          ),
        )}
      </dl>
      <button type="button" className={styles.reset} onClick={onReset}>
        {COPY.stage.reset}
      </button>
    </div>
  );
}
