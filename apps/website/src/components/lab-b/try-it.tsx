"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AwakeBlock } from "./crew";
import { INITIAL, Pdf, Seal, SenderLine, total, type ReportState, type RowKey } from "./pdf";
import { SAMPLE, hhmm } from "./sample-day";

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
    <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="#7C8799" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
      {k === 0 ? (
        // blockwork
        <>
          <path d="M6 30h28M6 25h28M6 20h20" />
          <path d="M14 30v-5M24 30v-5M10 25v-5M20 25v-5" />
        </>
      ) : k === 1 ? (
        // tower crane: lattice mast, jib, counter-jib with its weight, apex ties, trolley and hook block
        <>
          <path d="M17 35V9M21 35V9M17 35l4-4-4-4 4-4-4-4 4-4-4-4" />
          <path d="M19 4v5M8 9h29M8 12h29M8 9v3M37 9v3" />
          <path d="M19 4L8 9M19 4l18 5" />
          <path d="M9 12h5v3H9z" />
          <path d="M30 12v9" />
          <path d="M28.5 21h3v2.5h-3z" />
          <path d="M14 35h10" />
        </>
      ) : k === 2 ? (
        // riser with a valve
        <>
          <path d="M20 6v28M15 6v28" />
          <circle cx="17.5" cy="20" r="4" />
        </>
      ) : (
        // slab formwork on props
        <path d="M6 14h28M6 14v4M34 14v4M10 18v14M30 18v14M20 18v14" />
      )}
    </svg>
  );
}

/** A small Sky unit glyph: the shape a sent report takes on the wall. */
function UnitGlyph({ w = 44 }: { w?: number }) {
  return (
    <svg width={w} height={w / 1.9} viewBox="0 0 38 20" aria-hidden="true">
      <path d="M4 0H34A4 4 0 0 1 38 4V18.4A1.6 1.6 0 0 1 36.4 20H1.6A1.6 1.6 0 0 1 0 18.4V4A4 4 0 0 1 4 0Z" fill="var(--sky)" />
    </svg>
  );
}

/** The single block under the PDF: awake above an empty slot until Send, then lowered and set as today's Sky unit. */
function SendBlock({ sent, look, w = 60, cap = false }: { sent: boolean; look: { x: number; y: number }; w?: number; cap?: boolean }) {
  const h = w / 1.9;
  return (
    <div className="lb-sendwrap" aria-hidden="true">
      <div className="lb-sendblock" data-sent={sent} style={{ width: w, height: h * 2.1 }}>
        <span className="slot" style={{ height: h }} />
        <span className="unit" style={{ height: h }}>
          <UnitGlyph w={w} />
        </span>
        <AwakeBlock width={w} look={look} className="who" />
      </div>
      {cap ? <span className="cap">{sent ? `Today, sent ${SAMPLE.sent}` : "Today, not sent yet"}</span> : null}
    </div>
  );
}

export function TryIt({ dateLong, dateShort, label }: { dateLong: string; dateShort: string; label: string }) {
  const [r, setR] = useState<ReportState>(INITIAL);
  const [tab, setTab] = useState<Tab | null>(null);
  const [pending, setPending] = useState<RowKey | null>(null);
  const [sent, setSent] = useState(false);
  const [live, setLive] = useState("");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);

  // Restore a shared state from the hash once (#try-manpower ... #try-sent).
  useEffect(() => {
    const h = window.location.hash.replace("#try-", "");
    if (h === "sent") setSent(true);
    else if (TABS.some((t) => t.id === h)) setTab(h as Tab);
  }, []);

  // Tell the record wall below whether this reader sent the sample.
  useEffect(() => {
    try {
      window.sessionStorage.setItem("lb-sent", sent ? "1" : "0");
    } catch {
      // storage blocked: the wall keeps its default caption
    }
    window.dispatchEvent(new CustomEvent("lb:sent", { detail: sent }));
  }, [sent]);

  const tabIndex = tab ? TABS.findIndex((t) => t.id === tab) : -1;

  // The sliding pill follows the chosen tab's real width.
  useLayoutEffect(() => {
    const measure = () => {
      const el = tabIndex >= 0 ? tabRefs.current[tabIndex] : null;
      setPill(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [tabIndex, sent]);

  const setHash = (h: string | null) => {
    const url = h ? `#try-${h}` : window.location.pathname + window.location.search;
    window.history.replaceState(null, "", url);
  };

  const open = (t: Tab | null) => {
    setPending(null); // leaving a part sets its change: the wet ink dries
    setTab(t);
    setHash(t);
  };

  const change = (row: RowKey, next: ReportState) => {
    setR(next);
    setPending(row);
  };

  const send = () => {
    setPending(null);
    setTab(null);
    setSent(true);
    setHash("sent");
    setLive("Report sent at 17:42. The PDF beside it is what you get.");
  };

  const reset = () => {
    setR(INITIAL);
    setPending(null);
    setTab(null);
    setSent(false);
    setHash(null);
    setLive("");
  };

  const lifted = tab ? TABS.find((t) => t.id === tab)!.row : null;
  const photoCount = r.photos.filter(Boolean).length;
  const eqCount = r.equipment.filter(Boolean).length;
  const wet = pending ? [pending] : [];
  const look = tab ? { x: 1, y: -0.6 } : sent ? { x: 0, y: 0 } : { x: 0.3, y: -1 };

  // The phone-width crop under the phone: the row being changed, then the sender line and the seal.
  const miniRow: RowKey = lifted ?? pending ?? "Manpower";
  const miniValue =
    miniRow === "Manpower"
      ? `${total(r)} on site`
      : miniRow === "Equipment"
        ? SAMPLE.equipment.filter((_, i) => r.equipment[i]).join(" · ") || "None on site"
        : miniRow === "Delays"
          ? `${SAMPLE.delay.what}, ${hhmm(r.delayFrom)} to ${hhmm(r.delayTo)}`
          : `${photoCount} photos`;

  return (
    <>
      <div className="lb-try-box" data-sent={sent}>
        <div className="ph lb-try-ph">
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
                <UnitGlyph w={52} />
                <b>Report sent. 17:42</b>
                <p className="note">Sent by {SAMPLE.engineer}</p>
              </div>
            ) : (
              <>
                <div className="ph-tabs" role="tablist" aria-label="Report parts">
                  <span
                    className="pill"
                    aria-hidden="true"
                    style={{ transform: `translateX(${pill?.x ?? 0}px)`, width: pill?.w ?? 0, opacity: pill ? 1 : 0 }}
                  />
                  {TABS.map((t, i) => (
                    <button
                      key={t.id}
                      ref={(el) => {
                        tabRefs.current[i] = el;
                      }}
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
                <div className="ph-body" id="lb-try-part" role="tabpanel">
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

        {/* Phones only: the change lands here, right under the thumb. */}
        <div className="lb-try-mini" aria-hidden="true">
          <div className="pdf crop">
            <div className="psite">
              <b>{SAMPLE.site}</b>
              <SenderLine sent={sent} />
              {sent ? <Seal press="press" /> : null}
            </div>
            <dl className="prows">
              <div className="pr" data-wet={pending === miniRow}>
                <dt>{miniRow}</dt>
                <dd key={miniRow}>{miniValue}</dd>
              </div>
            </dl>
          </div>
          <SendBlock sent={sent} look={look} w={52} />
        </div>

        <div className="lb-try-right">
          <Pdf dateLong={dateLong} dateShort={dateShort} label={label} state={r} lift={lifted} wet={wet} sent={sent} seal={sent ? "press" : null} />
          <SendBlock sent={sent} look={look} cap />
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
