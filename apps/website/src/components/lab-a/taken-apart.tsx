"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AwakeBlock, Seal } from "./parts";
import { COMPANY, DELAY, ENGINEER, EQUIPMENT, PHOTOS, SENT, SITE, TEST_FAIL, TOMORROW, TRADES, WORK, hhmm } from "./sample-day";

// Sheet K-02, "The report, taken apart." The PDF drawn exploded as seven slabs, an index, a scrubber, a callout
// per part with one real control, and a course of seven slots at the foot. Put it back assembles the PDF;
// Send sets the laid parts into today's Sky unit and presses the seal. Hash states #try-weather to #try-send.

const PARTS = [
  { key: "weather", name: "Weather", term: "Site, date and weather", desc: "Recorded by the engineer: the weather, and any wind, rain or heat that stopped work, from when to when." },
  { key: "manpower", name: "Manpower", term: "Manpower", desc: "Who was on site, by trade." },
  { key: "equipment", name: "Equipment", term: "Equipment", desc: "Each machine on site and its hours." },
  { key: "work", name: "Work done", term: "Work done", desc: "Progress on each item, like 120 m² of blockwork on level 7." },
  { key: "delays", name: "Delays", term: "Delays", desc: "What stopped or slowed work, from when to when, and why." },
  { key: "photos", name: "Photos", term: "Photos", desc: "Taken on site, inside the report." },
  { key: "tomorrow", name: "Tomorrow", term: "Tomorrow's plan", desc: "What the site does next." },
] as const;

type Report = {
  wind: boolean; windFrom: number;
  trades: number[];
  equip: boolean[];
  work: boolean[];
  delayFrom: number; delayTo: number;
  photos: boolean[];
  pourAt: number; pump: boolean;
};

const START: Report = {
  wind: true, windFrom: 11 * 60,
  trades: TRADES.map((t) => t.count),
  equip: EQUIPMENT.map(() => true),
  work: WORK.map(() => true),
  delayFrom: DELAY.from, delayTo: DELAY.to,
  photos: Array.from({ length: PHOTOS }, () => true),
  pourAt: TOMORROW.at, pump: true,
};

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

function lines(r: Report): { main: string; sub?: string }[] {
  const total = r.trades.reduce((a, b) => a + b, 0);
  const eq = EQUIPMENT.filter((_, i) => r.equip[i]);
  const wk = WORK.filter((_, i) => r.work[i]);
  const ph = r.photos.filter(Boolean).length;
  return [
    { main: r.wind ? `Clear; strong wind from ${hhmm(r.windFrom)}.` : "Clear." },
    { main: `${total} on site`, sub: TRADES.map((t, i) => `${t.label} ${r.trades[i]}`).join(" · ") },
    { main: eq.length ? eq.join(" · ") : "No machines on site" },
    { main: wk.length ? wk[0]! : "Nothing recorded yet", sub: wk.length > 1 ? wk.slice(1).map(lower).join(" · ") : undefined },
    { main: `${DELAY.what}, ${hhmm(r.delayFrom)} to ${hhmm(r.delayTo)}`, sub: `${hhmm(TEST_FAIL.at)} ${TEST_FAIL.text}` },
    { main: `${ph} ${ph === 1 ? "photo" : "photos"}, taken on site` },
    { main: `${TOMORROW.what}, ${hhmm(r.pourAt)}.${r.pump ? ` ${TOMORROW.pump}` : ""}` },
  ];
}

function Stepper({ label, value, onChange, min, max, step = 1, format = String }: { label: string; value: number; onChange: (v: number) => void; min: number; max: number; step?: number; format?: (v: number) => string }) {
  return (
    <div className="la-stepper" role="group" aria-label={label}>
      <span className="la-stepper-l">{label}</span>
      <button type="button" aria-label={`Less ${lower(label)}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - step))}>
        <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8" /></svg>
      </button>
      <output aria-live="polite">{format(value)}</output>
      <button type="button" aria-label={`More ${lower(label)}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + step))}>
        <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8M6 2v8" /></svg>
      </button>
    </div>
  );
}

function Toggle({ on, onChange, children }: { on: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <button type="button" className="la-toggle" aria-pressed={on} onClick={() => onChange(!on)}>
      <i aria-hidden="true" />
      {children}
    </button>
  );
}

function Ruler({ from, to }: { from: number; to: number }) {
  const a = 7 * 60, b = 18 * 60, pct = (m: number) => ((m - a) / (b - a)) * 100;
  return (
    <div className="la-ruler">
      <span>07:00</span>
      <div className="la-ruler-track">
        <i style={{ left: `${pct(from)}%`, width: `${pct(to) - pct(from)}%` }} />
        <b style={{ left: `${pct(TEST_FAIL.at)}%` }} title={`${hhmm(TEST_FAIL.at)} test failed`} />
      </div>
      <span>18:00</span>
    </div>
  );
}

export function TakenApart() {
  const [r, setR] = useState<Report>(START);
  const [step, setStep] = useState(0);
  const [seen, setSeen] = useState(1); // parts visited so far; earlier parts are laid
  const [mode, setMode] = useState<"apart" | "together">("apart");
  const [sent, setSent] = useState(false);
  const [wet, setWet] = useState(-1);
  const [live, setLive] = useState("");
  const wetTimer = useRef<number | undefined>(undefined);

  const go = useCallback((i: number) => {
    setStep(i);
    setSeen((s) => Math.max(s, i + 1));
    setMode("apart");
    history.replaceState(null, "", `#try-${PARTS[i]!.key}`);
  }, []);

  useEffect(() => {
    const h = location.hash.replace("#try-", "");
    const i = PARTS.findIndex((p) => p.key === h);
    // Restore a shared state from the hash once, after hydration.
    if (i >= 0) queueMicrotask(() => { setStep(i); setSeen(i + 1); });
    else if (h === "send") queueMicrotask(() => { setStep(6); setSeen(7); setMode("together"); setSent(true); });
  }, []);

  const edit = (patch: Partial<Report>) => {
    setR((x) => ({ ...x, ...patch }));
    setWet(step);
    window.clearTimeout(wetTimer.current);
    wetTimer.current = window.setTimeout(() => setWet(-1), 40);
  };

  const send = () => {
    setMode("together");
    setSent(true);
    setLive(`Report sent at ${SENT}. The PDF beside it is what you get.`);
    history.replaceState(null, "", "#try-send");
  };

  const reset = () => {
    setR(START); setStep(0); setSeen(1); setMode("apart"); setSent(false); setLive("");
    history.replaceState(null, "", location.pathname + location.search);
  };

  const L = lines(r);
  const total = r.trades.reduce((a, b) => a + b, 0);
  const p = PARTS[step]!;
  const allSeen = seen >= 7;

  const control = (() => {
    switch (p.key) {
      case "weather":
        return (
          <div className="la-ctl">
            <Toggle on={r.wind} onChange={(v) => edit({ wind: v })}>Strong wind</Toggle>
            {r.wind && <Stepper label="From" value={r.windFrom} min={6 * 60} max={17 * 60} step={30} format={hhmm} onChange={(v) => edit({ windFrom: v })} />}
          </div>
        );
      case "manpower":
        return (
          <div className="la-ctl">
            {TRADES.map((t, i) => (
              <Stepper key={t.key} label={t.label} value={r.trades[i]!} min={0} max={40} onChange={(v) => edit({ trades: r.trades.map((c, k) => (k === i ? v : c)) })} />
            ))}
            <p className="la-ctl-total"><span>Total</span><b>{total} on site</b></p>
          </div>
        );
      case "equipment":
        return (
          <div className="la-ctl">
            {EQUIPMENT.map((e, i) => (
              <Toggle key={e} on={r.equip[i]!} onChange={(v) => edit({ equip: r.equip.map((c, k) => (k === i ? v : c)) })}>{e}</Toggle>
            ))}
          </div>
        );
      case "work":
        return (
          <div className="la-ctl">
            {WORK.map((w, i) => (
              <Toggle key={w} on={r.work[i]!} onChange={(v) => edit({ work: r.work.map((c, k) => (k === i ? v : c)) })}>{w}</Toggle>
            ))}
          </div>
        );
      case "delays":
        return (
          <div className="la-ctl">
            <Stepper label="From" value={r.delayFrom} min={7 * 60} max={r.delayTo - 30} step={30} format={hhmm} onChange={(v) => edit({ delayFrom: v })} />
            <Stepper label="To" value={r.delayTo} min={r.delayFrom + 30} max={18 * 60} step={30} format={hhmm} onChange={(v) => edit({ delayTo: v })} />
            <Ruler from={r.delayFrom} to={r.delayTo} />
            <p className="la-ctl-cap">Tower crane, {hhmm(r.delayFrom)} to {hhmm(r.delayTo)}</p>
          </div>
        );
      case "photos":
        return (
          <div className="la-ctl">
            <div className="la-thumbs">
              {r.photos.map((on, i) => (
                <button key={i} type="button" aria-pressed={on} aria-label={`Photo ${i + 1}`} onClick={() => edit({ photos: r.photos.map((c, k) => (k === i ? !c : c)) })}>
                  <span>{i + 1}</span>
                </button>
              ))}
            </div>
            <p className="la-ctl-cap">Tap a photo to leave it out.</p>
          </div>
        );
      case "tomorrow":
        return (
          <div className="la-ctl">
            <Stepper label="Pour at" value={r.pourAt} min={6 * 60} max={9 * 60} step={30} format={hhmm} onChange={(v) => edit({ pourAt: v })} />
            <Toggle on={r.pump} onChange={(v) => edit({ pump: v })}>Pump booked</Toggle>
          </div>
        );
    }
  })();

  const callout = (
    <div className="la-callout" key={p.key} style={{ ["--i" as string]: step }} data-low={step >= 4 ? "" : undefined}>
      <p className="la-ck">Part {step + 1} of 7</p>
      <p className="la-ct">{p.term}</p>
      <p className="la-cd">{p.desc}</p>
      {control}
      <div className="la-cnext">
        {step < 6 ? (
          <button type="button" className="la-btn la-btn-sm la-btn-quiet" onClick={() => go(step + 1)}>
            Next: {PARTS[step + 1]!.name}
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8M7 3l3 3-3 3" /></svg>
          </button>
        ) : (
          <button type="button" className="la-btn la-btn-sm" onClick={send}>Send as {ENGINEER}</button>
        )}
      </div>
    </div>
  );

  return (
    <div className="la-ta" data-mode={mode} data-sent={sent ? "" : undefined}>
      <div className="la-ta-grid">
        <ol className="la-ta-index" aria-label="Parts of a daily site report">
          {PARTS.map((x, i) => (
            <li key={x.key}>
              <button type="button" aria-current={i === step && !sent ? "step" : undefined} data-done={i < seen ? "" : undefined} onClick={() => go(i)}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {x.name}
                <svg className="la-try" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8M7 3l3 3-3 3" /></svg>
              </button>
            </li>
          ))}
        </ol>

        <div className="la-ta-stack">
          <div className="la-ta-paper" aria-hidden="true" />
          <div className="la-ta-phead" aria-hidden={mode !== "together"}>
            <div className="la-phead"><div><span className="la-pco">{COMPANY}</span><b className="la-ptitle">Daily site report</b></div></div>
            <div className="la-ta-psite"><b>{SITE}</b><span>Sent by {ENGINEER}, {SENT}</span></div>
          </div>
          <ul className="la-slabs" data-nosnippet="">
            {PARTS.map((x, i) => (
              <li key={x.key} className="la-slab-wrap" style={{ ["--i" as string]: i }}>
                <button
                  type="button"
                  className="la-slab"
                  data-state={sent ? "laid" : i === step ? "active" : i < seen ? "laid" : "open"}
                  onClick={() => go(i)}
                  aria-label={`${x.name}: ${L[i]!.main}`}
                >
                  <span className="la-sl">{x.name}</span>
                  <span className={`la-sv ${wet === i ? "is-wet" : ""}`}>
                    {L[i]!.main}
                    {L[i]!.sub && <small>{L[i]!.sub}</small>}
                  </span>
                </button>
                {i === step && !sent && <div className="la-callout-m">{callout}</div>}
              </li>
            ))}
          </ul>
          <div className="la-ta-pfoot" aria-hidden="true"><span>Sent by {ENGINEER}, {SENT}</span><span>Page 1 of 3</span></div>
          {sent && <Seal className="la-ta-seal" />}
          {!sent && <div className="la-callout-d">{callout}</div>}
          {sent && (
            <div className="la-sentnote">
              <div className="la-sent-row"><p className="la-sent-big">Report sent. {SENT}</p><Seal className="la-seal-m" /></div>
              <button type="button" className="la-tl" onClick={reset}>Start again</button>
            </div>
          )}
        </div>
      </div>

      <div className="la-ta-foot">
        <div className="la-scrub">
          <input
            type="range" min={0} max={6} step={1} value={step}
            aria-label="Part of the report"
            aria-valuetext={`${PARTS[step]!.name}, part ${step + 1} of 7`}
            onChange={(e) => go(Number(e.target.value))}
            disabled={sent}
          />
          <div className="la-scrub-ticks" aria-hidden="true">
            {PARTS.map((x, i) => <span key={x.key} style={{ ["--k" as string]: i }} data-on={i === step ? "" : undefined}>{x.name}</span>)}
          </div>
        </div>

        <div className="la-ta-row">
          <div className="la-ta-course" aria-hidden="true">
            <i className="la-cu is-old" />
            <i className="la-cu is-old" />
            <div className="la-cu-run">
              {PARTS.map((x, i) => (
                <i key={x.key} className={`la-cu ${i < seen && i !== step ? "is-laid" : ""} ${i === step ? "is-now" : ""}`} />
              ))}
              <i className="la-cu is-sky" />
              <AwakeBlock width={40} className="la-ta-awake" closed={false} look={sent ? -1 : 0.6} style={{ ["--slot" as string]: sent ? 1 : step }} />
            </div>
          </div>
          <div className="la-ta-actions">
            {!sent && (
              <button type="button" className="la-tl la-dk" onClick={() => setMode((m) => (m === "apart" ? "together" : "apart"))}>
                {mode === "apart" ? "Put it back" : "Take it apart"}
              </button>
            )}
            {allSeen && !sent && <button type="button" className="la-btn la-btn-sm" onClick={send}>Send as {ENGINEER}</button>}
            {!allSeen && <p className="la-mono">Filled in during the day. Change anything.</p>}
          </div>
        </div>
        <p className="la-mono la-ta-sample">Sample only. Nothing leaves this page.</p>
      </div>
      <p className="la-ta-tonight" data-show={sent ? "" : undefined}>Tonight, this PDF reaches you. One per site.</p>
      <p className="sr-only" aria-live="polite">{live}</p>
    </div>
  );
}
