"use client";

import { useEffect, useRef, useState } from "react";
import { INITIAL, Pdf, total, type ReportState, type RowKey } from "./pdf";
import { SAMPLE, hhmm } from "./sample-day";
import { Strip } from "./strip";

type Tab = "manpower" | "equipment" | "delays" | "photos";
const TABS: { id: Tab; label: string; row: RowKey }[] = [
  { id: "manpower", label: "Manpower", row: "Manpower" },
  { id: "equipment", label: "Equipment", row: "Equipment" },
  { id: "delays", label: "Delays", row: "Delays" },
  { id: "photos", label: "Photos", row: "Photos" },
];
const DAY_START = 7 * 60;
const DAY_END = 18 * 60;

function Stepper({ value, min, max, onChange, label, format = String }: {
  value: number; min: number; max: number; onChange: (v: number) => void; label: string; format?: (v: number) => string;
}) {
  return (
    <span className="step" role="group" aria-label={label}>
      <button type="button" aria-label={`Fewer: ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}>
        −
      </button>
      <output aria-live="polite">{format(value)}</output>
      <button type="button" aria-label={`More: ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        +
      </button>
    </span>
  );
}

/** Four small line drawings for the sample photos (code-drawn, no real photos exist yet). */
function PhotoArt({ i }: { i: number }) {
  const k = i % 4;
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="#7C8799" strokeWidth="1.2" strokeLinecap="round">
      {k === 0 ? (
        <>
          <path d="M6 30h28M6 25h28M6 20h20" />
          <path d="M14 30v-5M24 30v-5M10 25v-5M20 25v-5" />
        </>
      ) : k === 1 ? (
        <>
          <path d="M14 34V8M14 8h20M14 12l6-4M30 8v7" />
          <path d="M10 34h10" />
        </>
      ) : k === 2 ? (
        <>
          <path d="M20 6v28M15 6v28" />
          <circle cx="17.5" cy="20" r="4" />
        </>
      ) : (
        <>
          <path d="M6 14h28M6 14v4M34 14v4M10 18v14M30 18v14M20 18v14" />
        </>
      )}
    </svg>
  );
}

export function TryIt({ dateLong, dateShort, label }: { dateLong: string; dateShort: string; label: string }) {
  const [r, setR] = useState<ReportState>(INITIAL);
  const [tab, setTab] = useState<Tab | null>(null);
  const [wet, setWet] = useState<Partial<Record<RowKey, number>>>({});
  const [sent, setSent] = useState(false);
  const [live, setLive] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);

  // Restore a shared state from the hash once (#try-manpower ... #try-sent).
  useEffect(() => {
    const h = window.location.hash.replace("#try-", "");
    if (h === "sent") setSent(true);
    else if (TABS.some((t) => t.id === h)) setTab(h as Tab);
  }, []);

  const setHash = (h: string | null) => {
    const url = h ? `#try-${h}` : window.location.pathname + window.location.search;
    window.history.replaceState(null, "", url);
  };

  const open = (t: Tab | null) => {
    setTab(t);
    setHash(t);
  };

  const change = (row: RowKey, next: ReportState) => {
    setR(next);
    setWet((w) => ({ ...w, [row]: (w[row] ?? 0) + 1 }));
  };

  const send = () => {
    setTab(null);
    setSent(true);
    setHash("sent");
    setLive("Report sent at 17:42. The PDF beside it is what you get.");
  };

  const reset = () => {
    setR(INITIAL);
    setWet({});
    setTab(null);
    setSent(false);
    setHash(null);
    setLive("");
  };

  const lifted = tab ? TABS.find((t) => t.id === tab)!.row : null;
  const photoCount = r.photos.filter(Boolean).length;
  const eqCount = r.equipment.filter(Boolean).length;
  const tabIndex = tab ? TABS.findIndex((t) => t.id === tab) : -1;

  return (
    <>
      <div className="lb-try-box">
        <div className="ph">
          <div className="ph-scr">
            <div className="ph-bar">
              <span>{sent ? "17:42" : "17:41"}</span>
              <span className="tag">Sample</span>
            </div>
            <div className="ph-head">
              <b>{SAMPLE.site}</b>
              <span>{dateShort}</span>
            </div>

            {sent ? (
              <div className="ph-sent">
                <div className="tick" aria-hidden="true" />
                <b>Report sent. 17:42</b>
                <p className="note">Sample only. Nothing leaves this page.</p>
              </div>
            ) : (
              <>
                <div className="ph-tabs" role="tablist" aria-label="Report parts">
                  <span
                    className="pill"
                    aria-hidden="true"
                    style={{ transform: `translateX(${Math.max(0, tabIndex) * 100}%)`, opacity: tab ? 1 : 0 }}
                  />
                  {TABS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={tab === t.id}
                      aria-controls="lb-try-part"
                      onClick={() => open(tab === t.id ? null : t.id)}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                <div className="ph-body" id="lb-try-part" ref={bodyRef} role="tabpanel">
                  {tab === null ? (
                    <div className="ph-part" key="home">
                      <p className="cap">Filled in during the day. Change anything.</p>
                      <div className="ph-list">
                        {TABS.map((t) => (
                          <button key={t.id} type="button" className="press" onClick={() => open(t.id)}>
                            <span>{t.label}</span>
                            <span>
                              {t.id === "manpower"
                                ? `${total(r)} on site`
                                : t.id === "equipment"
                                  ? `${eqCount} of 2`
                                  : t.id === "delays"
                                    ? `${hhmm(r.delayFrom)} to ${hhmm(r.delayTo)}`
                                    : `${photoCount}`}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {tab === "manpower" ? (
                    <div className="ph-part" key="manpower">
                      <div className="ph-total">
                        Manpower <span>{total(r)} on site</span>
                      </div>
                      <div>
                        {SAMPLE.trades.map((t, i) => (
                          <div className="ph-row" key={t.key}>
                            <span>{t.label}</span>
                            <Stepper
                              label={t.label}
                              value={r.trades[i]!}
                              min={0}
                              max={30}
                              onChange={(v) => change("Manpower", { ...r, trades: r.trades.map((n, j) => (j === i ? v : n)) })}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {tab === "equipment" ? (
                    <div className="ph-part" key="equipment">
                      <div className="ph-total">Equipment on site</div>
                      <div>
                        {SAMPLE.equipment.map((name, i) => (
                          <div className="ph-row" key={name}>
                            <span>{name}</span>
                            <button
                              type="button"
                              role="switch"
                              className="sw"
                              aria-label={name}
                              aria-checked={r.equipment[i]}
                              onClick={() => change("Equipment", { ...r, equipment: r.equipment.map((b, j) => (j === i ? !b : b)) })}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {tab === "delays" ? (
                    <div className="ph-part" key="delays">
                      <div className="ph-total">{SAMPLE.delay.what}</div>
                      <div className="ruler" aria-hidden="true">
                        <div className="track" />
                        <div
                          className="span"
                          style={{
                            left: `${((r.delayFrom - DAY_START) / (DAY_END - DAY_START)) * 100}%`,
                            width: `${((r.delayTo - r.delayFrom) / (DAY_END - DAY_START)) * 100}%`,
                          }}
                        />
                        <div className="ticks">
                          <span style={{ left: 0 }}>07:00</span>
                          <span style={{ left: `${((r.delayFrom - DAY_START) / (DAY_END - DAY_START)) * 100}%`, color: "var(--ink)" }}>
                            {hhmm(r.delayFrom)}
                          </span>
                          <span style={{ right: 0 }}>18:00</span>
                        </div>
                      </div>
                      <div>
                        <div className="ph-row">
                          <span>From</span>
                          <Stepper
                            label="Delay starts"
                            value={r.delayFrom / 30}
                            min={DAY_START / 30}
                            max={r.delayTo / 30 - 1}
                            format={(v) => hhmm(v * 30)}
                            onChange={(v) => change("Delays", { ...r, delayFrom: v * 30 })}
                          />
                        </div>
                        <div className="ph-row">
                          <span>To</span>
                          <Stepper
                            label="Delay ends"
                            value={r.delayTo / 30}
                            min={r.delayFrom / 30 + 1}
                            max={DAY_END / 30}
                            format={(v) => hhmm(v * 30)}
                            onChange={(v) => change("Delays", { ...r, delayTo: v * 30 })}
                          />
                        </div>
                      </div>
                      <p className="cap">{SAMPLE.test}</p>
                    </div>
                  ) : null}

                  {tab === "photos" ? (
                    <div className="ph-part" key="photos">
                      <div className="ph-total">
                        Photos <span>{photoCount}</span>
                      </div>
                      <div className="ph-photos">
                        {r.photos.map((on, i) => (
                          <button
                            key={i}
                            type="button"
                            aria-pressed={on}
                            aria-label={`Photo ${i + 1}`}
                            onClick={() => change("Photos", { ...r, photos: r.photos.map((b, j) => (j === i ? !b : b)) })}
                          >
                            <PhotoArt i={i} />
                          </button>
                        ))}
                      </div>
                      <p className="cap">Tap a photo to leave it out.</p>
                    </div>
                  ) : null}
                </div>
              </>
            )}

            <div className="ph-foot">
              {sent ? (
                <button type="button" className="ph-btn quiet" onClick={reset}>
                  Start again
                </button>
              ) : tab ? (
                <button type="button" className="ph-btn ink" onClick={() => open(null)}>
                  Add to report
                </button>
              ) : (
                <>
                  <button type="button" className="ph-btn ink" onClick={send}>
                    Send as {SAMPLE.engineer}
                  </button>
                  <p className="note">Sample only. Nothing leaves this page.</p>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="lb-try-right">
          <Pdf dateLong={dateLong} dateShort={dateShort} label={label} state={r} lift={lifted} wet={wet} seal={sent ? "press" : null} />
          <div className="lb-try-strip">
            <Strip W={440} h={18} rows={1} today={7} mode="slot" sent={sent} lay={false} look={tab ? { x: -1, y: -0.4 } : { x: -0.2, y: -1 }} />
          </div>
        </div>
      </div>
      <p className="lb-after" data-on={sent}>
        Tonight, this PDF reaches you. One per site.
      </p>
      <p className="sr" aria-live="polite">
        {live}
      </p>
    </>
  );
}
