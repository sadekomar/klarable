"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { AwakeBlock, PdfPage1, SKETCH_NAMES, Sketch } from "./parts";
import { START, lines, onSite, setReport, useReport, type Report } from "./report";
import { ENGINEER, EQUIPMENT, SENT, SITE, TEST_FAIL, TRADES, WORK, hhmm, type SampleDate } from "./sample-day";

// Sheet K-02, "The report, taken apart." The PDF cut into its seven strips, numbered, so the strips are the index:
// pick one and it slides out, with one callout pinned beside it and one real control. A course of seven slots at
// the foot, with today's light blue block outlined at its end. Put it back drops the strips into the page; Send
// closes the course into the one light blue block and presses the seal. Edits go to the shared report, so the
// evening PDF (K-04) and the owner's panel (K-05) further down show them. Hash states #try-weather to #try-send.

const PARTS = [
  { key: "weather", name: "Weather", term: "Site, date and weather", desc: "Recorded by the engineer: the weather, and any wind, rain or heat that stopped work, from when to when." },
  { key: "manpower", name: "Manpower", term: "Manpower", desc: "Who was on site, by trade." },
  { key: "equipment", name: "Equipment", term: "Equipment", desc: "Each machine on site and its hours." },
  { key: "work", name: "Work done", term: "Work done", desc: "Progress on each item, like 120 m² of blockwork on level 7." },
  { key: "delays", name: "Delays", term: "Delays", desc: "What stopped or slowed work, from when to when, and why." },
  { key: "photos", name: "Photos", term: "Photos", desc: "Taken on site, inside the report." },
  { key: "tomorrow", name: "Tomorrow", term: "Tomorrow's plan", desc: "What the site does next." },
] as const;

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const NONE = PARTS.map(() => false);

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

export function TakenApart({ date, t5 = "middle" }: { date: SampleDate; t5?: "small" | "middle" | "large" }) {
  const r = useReport();
  const [step, setStep] = useState(0);
  // Only the strips the reader actually opened count as laid; skipping ahead lays nothing.
  const [visited, setVisited] = useState<boolean[]>(() => NONE.map((_, k) => k === 0));
  const [mode, setMode] = useState<"apart" | "together">("apart");
  const [sent, setSent] = useState(false);
  const [wet, setWet] = useState(-1);
  const [live, setLive] = useState("");
  const wetTimer = useRef<number | undefined>(undefined);
  const root = useRef<HTMLDivElement>(null);

  const visit = (i: number) => setVisited((v) => v.map((x, k) => x || k === i));

  const go = useCallback((i: number) => {
    setStep(i);
    setVisited((v) => v.map((x, k) => x || k === i));
    setMode("apart");
    setSent(false);
    history.replaceState(null, "", `#try-${PARTS[i]!.key}`);
  }, []);

  // Restore a shared state from the hash after hydration, and follow the hero's leaders when they change it.
  useEffect(() => {
    const apply = (scroll: boolean) => {
      const h = location.hash.replace("#try-", "");
      const i = PARTS.findIndex((p) => p.key === h);
      if (i < 0 && h !== "send") return;
      if (i >= 0) { setStep(i); setVisited((v) => v.map((x, k) => x || k === i)); setMode("apart"); setSent(false); }
      else { setStep(6); setVisited(NONE.map(() => true)); setMode("together"); setSent(true); }
      if (scroll) root.current?.closest(".la-sheet")?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    };
    queueMicrotask(() => apply(location.hash.startsWith("#try-")));
    const on = () => apply(true);
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  // Where each strip lands when put back: the row's offset on the assembled page, measured, not typed in.
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => {
      const pdf = el.querySelector<HTMLElement>(".la-ta-pdf");
      if (!pdf) return;
      const top = pdf.getBoundingClientRect().top;
      el.querySelectorAll<HTMLElement>(".la-ta-pdf .la-pr").forEach((row, k) => {
        const slab = el.querySelectorAll<HTMLElement>(".la-slab-wrap")[k];
        slab?.style.setProperty("--py", `${Math.round(row.getBoundingClientRect().top - top)}px`);
      });
    };
    measure();
    void document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const edit = (patch: Partial<Report>) => {
    setReport((x) => ({ ...x, ...patch, edited: true }));
    setWet(step);
    window.clearTimeout(wetTimer.current);
    wetTimer.current = window.setTimeout(() => setWet(-1), 40);
  };

  const send = () => {
    setMode("together");
    setSent(true);
    setVisited(NONE.map(() => true));
    setLive(`Report sent at ${SENT}. The PDF beside it is what you get tonight.`);
    history.replaceState(null, "", "#try-send");
    // On a phone the button sits under the page: bring the pressed seal into view.
    if (matchMedia("(max-width: 760px)").matches) {
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() => root.current?.querySelector(".la-ta-pdf")?.scrollIntoView({ block: "start", behavior: still ? "auto" : "smooth" }));
    }
  };

  const reset = () => {
    setReport(START); setStep(0); setVisited(NONE.map((_, k) => k === 0)); setMode("apart"); setSent(false); setLive("");
    history.replaceState(null, "", location.pathname + location.search);
  };

  const L = lines(r);
  const total = onSite(r);
  const p = PARTS[step]!;
  const together = mode === "together";
  const slabText = (i: number) => (i === 5 ? `${L[5]!.main} ${L[5]!.main === "1" ? "photo" : "photos"}, taken on site` : L[i]!.main);

  const control = (() => {
    switch (p.key) {
      case "weather":
        return (
          <div className="la-ctl">
            <Toggle on={r.wind} onChange={(v) => edit({ wind: v })}>Strong wind</Toggle>
            {r.wind && <Stepper label="From" value={r.windFrom} min={7 * 60} max={r.delayTo - 30} step={30} format={hhmm} onChange={(v) => edit({ windFrom: v, delayFrom: v })} />}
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
        return r.wind ? (
          <div className="la-ctl">
            <Stepper label="From" value={r.delayFrom} min={7 * 60} max={r.delayTo - 30} step={30} format={hhmm} onChange={(v) => edit({ delayFrom: v, windFrom: v })} />
            <Stepper label="To" value={r.delayTo} min={r.delayFrom + 30} max={17 * 60} step={30} format={hhmm} onChange={(v) => edit({ delayTo: v })} />
            <Ruler from={r.delayFrom} to={r.delayTo} />
          </div>
        ) : (
          <div className="la-ctl">
            <p className="la-ctl-note">No wind today, so the crane did not stop. The failed test stays.</p>
            <button type="button" className="la-btn la-btn-sm la-btn-quiet la-btn-start" onClick={() => edit({ wind: true })}>Put the wind back</button>
          </div>
        );
      case "photos":
        return (
          <div className="la-ctl">
            <div className="la-thumbs">
              {r.photos.map((on, i) => (
                <button key={i} type="button" aria-pressed={on} aria-label={`Photo ${i + 1}, ${SKETCH_NAMES[i % SKETCH_NAMES.length]}`} title={SKETCH_NAMES[i % SKETCH_NAMES.length]} onClick={() => edit({ photos: r.photos.map((c, k) => (k === i ? !c : c)) })}>
                  <span className="la-thumb-img"><Sketch n={i} /></span>
                  <span className="la-thumb-n">{i + 1}</span>
                </button>
              ))}
            </div>
            <p className="la-ctl-note">Tap a photo to leave it out.</p>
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
    <div className="la-callout" key={p.key}>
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

  const pdfLabel = `Sample daily report for ${SITE}, assembled from your changes: ${L[1]!.main}, ${L[4]!.main}${sent ? `, sent by ${ENGINEER} at ${SENT}` : ""}.`;

  return (
    <div className="la-ta" ref={root} data-mode={mode} data-sent={sent ? "" : undefined} data-t5={t5} style={{ ["--i" as string]: step }}>
      <div className="la-ta-stack">
        <ol className="la-slabs" data-nosnippet="" aria-label="Parts of a daily site report" aria-hidden={together}>
          {PARTS.map((x, i) => (
            <li key={x.key} className="la-slab-wrap" style={{ ["--k" as string]: i }}>
              <button
                type="button"
                className="la-slab"
                data-state={i === step ? "active" : visited[i] ? "laid" : "open"}
                aria-current={i === step && !together ? "step" : undefined}
                onClick={() => go(i)}
                tabIndex={together ? -1 : 0}
                aria-label={`${i + 1}. ${x.name}: ${slabText(i)}`}
              >
                <span className="la-sn" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="la-sl">{x.name}</span>
                <span className={`la-sv ${wet === i ? "is-wet" : ""}`}>
                  {slabText(i)}
                  {L[i]!.sub && <small>{L[i]!.sub}</small>}
                </span>
              </button>
              {i === step && !together && <div className="la-callout-m">{callout}</div>}
            </li>
          ))}
        </ol>
        <i className="la-elbow" aria-hidden="true" />
        <div className="la-ta-pdf" aria-hidden={!together}>
          <PdfPage1 date={date} lines={L} seal={sent} sealSize="lg" label={pdfLabel} />
        </div>
        <div className="la-side">
          {!together && <div className="la-callout-d">{callout}</div>}
          {together && !sent && (
            <div className="la-sentnote">
              <p className="la-sent-t">This is the PDF from the top of the page, built from {r.edited ? "your changes" : "the sample"}.</p>
              <button type="button" className="la-btn la-btn-sm" onClick={send}>Send as {ENGINEER}</button>
            </div>
          )}
          {sent && (
            <div className="la-sentnote is-sent">
              <div className="la-sc" aria-hidden="true">
                {PARTS.map((x, k) => <i key={x.key} className="la-sc-u" style={{ ["--k" as string]: k }} />)}
                <i className="la-sc-sky" />
                <AwakeBlock width={84} className="la-sc-awake" look={-1} />
                {t5 === "large" && <i className="la-burst">{Array.from({ length: 5 }, (_, k) => <b key={k} style={{ ["--a" as string]: `${-160 + k * 35}deg` }} />)}</i>}
              </div>
              <p className="la-sent-t">Report sent. {SENT}</p>
              <p className="la-sent-s">Tonight, this PDF reaches you. One per site.</p>
              <button type="button" className="la-btn la-btn-sm la-btn-quiet" onClick={reset}>Start again</button>
            </div>
          )}
        </div>
      </div>

      <div className="la-ta-foot">
        <div className="la-ta-course" aria-hidden="true">
          {PARTS.map((x, i) => (
            <i key={x.key} className={`la-cu ${visited[i] && (i !== step || together) ? "is-laid" : ""} ${i === step && !together ? "is-now" : ""}`} />
          ))}
          <i className="la-cu is-target" />
          <AwakeBlock width={40} className="la-ta-awake" look={0.6} style={{ ["--slot" as string]: together ? 7 : step }} />
        </div>
        <div className="la-ta-actions">
          {!sent && (
            <button type="button" className="la-btn la-btn-sm la-btn-quiet" onClick={() => { if (!together) visit(step); setMode((m) => (m === "apart" ? "together" : "apart")); }}>
              {together ? "Take it apart" : "Put it back"}
            </button>
          )}
          <p className="la-ta-sample">Sample only. Nothing leaves this page.</p>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{live}</p>
    </div>
  );
}
