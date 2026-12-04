"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { INITIAL, Pdf, PhotoArt, total, type ReportState, type RowKey } from "./pdf";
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

export function TryIt({
  dateLong,
  dateShort,
  label,
  moment = "middle",
}: {
  dateLong: string;
  dateShort: string;
  label: string;
  /** T5: how big the Sent moment is. small: the seal and the phone only, nothing moves the page. middle: the
   * PDF is brought into view and the evening line shows. large: also a Sky ring on the PDF and a large line above it. */
  moment?: "small" | "middle" | "large";
}) {
  // `r` is the report the PDF shows. A change in an open part shows in wet ink until the part is closed.
  // Round 3: every way out of a part keeps the change (Add to report, another tab, Send); only Start again puts the
  // sample back. Nothing a visitor typed is ever dropped without a word.
  const [r, setR] = useState<ReportState>(INITIAL);
  const pdfRef = useRef<HTMLDivElement>(null);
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
    // the change is kept, and its wet ink dries
    setPending(null);
    setTab(t);
    setHash(t);
  };

  const add = () => {
    setPending(null); // the wet ink dries
    setTab(null);
    setHash(null);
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
    // The seal must land on screen. On phones the PDF sits under the phone: bring it up. On a desktop, if the
    // PDF's head has scrolled above the header, scroll gently until it shows.
    if (moment === "small") return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = pdfRef.current;
    if (!el) return;
    if (window.matchMedia("(max-width: 1000px)").matches) {
      el.scrollIntoView({ block: "center", behavior: smooth ? "smooth" : "auto" });
    } else {
      const top = el.getBoundingClientRect().top;
      if (top < 88) window.scrollBy({ top: top - 104, behavior: smooth ? "smooth" : "auto" });
    }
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

  return (
    <>
      <div className="lb-try-box" data-sent={sent} data-t5={moment}>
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
                <p className="ph-sent-h">
                  <span className="tick" aria-hidden="true" />
                  <b>Report sent. 17:42</b>
                </p>
                <p className="note">Sent by {SAMPLE.engineer}. This is what went:</p>
                <div className="ph-list ph-list-sent">
                  {TABS.map((t) => (
                    <div key={t.id}>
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
                    </div>
                  ))}
                </div>
                <div className="ph-file" aria-hidden="true">
                  <span className="pdfi">PDF</span>
                  <span className="tx">
                    <b>Daily site report, Tower B</b>
                    <span>{dateShort}, sent {SAMPLE.sent}</span>
                  </span>
                </div>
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
                <button type="button" className="ph-btn ink" onClick={add}>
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

        {/* Phones: while a part is open, its PDF row shows right under the phone (sticky to the screen's foot),
            so the change and the report are on screen together. */}
        {lifted ? (
          <div className="lb-peek" aria-hidden="true">
            <span className="mono">In the PDF</span>
            <Pdf dateLong={dateLong} dateShort={dateShort} label={label} state={r} lift={lifted} wet={wet} sent={false} className="peek" />
          </div>
        ) : null}

        <div className="lb-try-right" ref={pdfRef}>
          {moment === "large" ? (
            <p className="lb-sent-big" data-on={sent} aria-hidden="true">
              Report sent. <span className="mono">{SAMPLE.sent}</span>
            </p>
          ) : null}
          <Pdf dateLong={dateLong} dateShort={dateShort} label={label} state={r} lift={lifted} wet={wet} sent={sent} seal={sent ? "press" : null} />
          <div className="lb-try-wall" aria-hidden="true">
            <Strip W={380} h={16} rows={2} today={7} mode="slot" sent={sent} look={look} fluid />
            <span className="cap">{sent ? `Today, sent ${SAMPLE.sent}` : "Today, not sent yet"}</span>
          </div>
        </div>
      </div>
      <p className="lb-after" data-on={sent && moment !== "small"}>
        Tonight, this PDF reaches you. One per site.
      </p>
      <p className="sr" aria-live="polite">
        {live}
      </p>
    </>
  );
}
