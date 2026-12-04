"use client";

import { useRef, useState } from "react";
import { SAMPLE, hhmm } from "./sample-day";

const MIN = 7 * 60;
const MAX = 18 * 60;
const SENT = 17 * 60 + 42;
const WORK = 16 * 60;
const PLAN = 17 * 60 + 30;

// COPY.md 6 steps, verbatim, without the unconfirmed additions. Step 7 is the confirmed fallback line.
const STEPS: { t: number | null; time: string; text: string }[] = [
  { t: 7 * 60 + 10, time: "07:10", text: "Eng. Hany opens today's report for Tower B on his own phone." },
  { t: 10 * 60 + 20, time: "10:20", text: "People and equipment go in: 26 on site, by trade, and the tower crane." },
  { t: 11 * 60, time: "11:00", text: "Wind stops the crane. He adds it with a photo, then or later in the day. At 14:00 the crane is working again." },
  { t: 13 * 60 + 30, time: "13:30", text: "The MEP subcontractor's pressure test on the level 3 riser fails. He notes it with a photo." },
  { t: SENT, time: "17:42", text: "He sends it from site. His name and the send time are on it." },
  { t: MAX, time: "Evening", text: "By evening, you have one PDF per site. You choose who else gets it, by email." },
  { t: null, time: "Month end", text: "Every report is kept by site and date." },
];

// Everything that happens on the sample day, for the readout under the slider: always the time plus the latest event.
const EVENTS: { t: number; what: string }[] = [
  { t: 7 * 60 + 10, what: "report opened" },
  { t: 10 * 60 + 20, what: "people and equipment in" },
  { t: 11 * 60, what: "crane stopped by wind" },
  { t: 13 * 60 + 30, what: "pressure test failed" },
  { t: 14 * 60, what: "crane working again" },
  { t: WORK, what: "work done written in" },
  { t: PLAN, what: "tomorrow's plan written in" },
  { t: SENT, what: "report sent" },
  { t: MAX, what: "you read it" },
];
const DETENTS = EVENTS.map((e) => e.t);
const pct = (t: number) => ((t - MIN) / (MAX - MIN)) * 100;

function valueText(t: number) {
  const e = [...EVENTS].reverse().find((x) => x.t <= t);
  return `${hhmm(t)}, ${e ? e.what : "report not opened yet"}`;
}

/** The report lines as the engineer's phone shows them at time t. */
function Lines({ t }: { t: number }) {
  const crane = t >= 11 * 60 ? (t >= 14 * 60 ? "11:00 to 14:00" : "from 11:00, still stopped") : null;
  const row = (on: boolean, k: string, v: React.ReactNode) => (
    <div data-on={on} data-k={k}>
      <dt>{k}</dt>
      <dd>{on ? v : <i className="blank" />}</dd>
    </div>
  );
  return (
    <>
      {row(t >= 7 * 60 + 10, "Weather", t >= 11 * 60 ? SAMPLE.weather : "Clear.")}
      {row(
        t >= 10 * 60 + 20,
        "Manpower",
        <>
          26 on site
          <small>Steel fixers 8 · Carpenters 6 · Masons 7 · Labourers 5</small>
        </>,
      )}
      {row(t >= 10 * 60 + 20, "Equipment", "Tower crane · Concrete pump")}
      {row(
        crane !== null,
        "Delays",
        <>
          Tower crane stopped by wind, {crane}
          {t >= 13 * 60 + 30 ? <small>{SAMPLE.test}</small> : null}
        </>,
      )}
      {row(t >= WORK, "Work done", SAMPLE.work.join(" · "))}
      {row(t >= PLAN, "Tomorrow", SAMPLE.tomorrow)}
    </>
  );
}

/**
 * The evening (round 3): at 18:00 the phone is yours, not the engineer's. Your inbox holds one PDF per site; Tower B's
 * is the one you have just watched being written. The two other sites are faded and marked as samples.
 */
function Inbox({ dateShort }: { dateShort: string }) {
  return (
    <div className="lb-inbox">
      <p className="lb-inbox-h">
        <b>Your inbox</b>
        <span>{dateShort}</span>
      </p>
      <ul>
        <li data-new="true">
          <span className="pdfi" aria-hidden="true">
            PDF
          </span>
          <span className="tx">
            <b>Daily site report, Tower B</b>
            <span>Sent by {SAMPLE.engineer}, {SAMPLE.sent}</span>
          </span>
        </li>
        <li>
          <span className="pdfi" aria-hidden="true">
            PDF
          </span>
          <span className="tx">
            <b>Daily site report, Villa compound</b>
            <span>Sample site, sent 17:15</span>
          </span>
        </li>
        <li>
          <span className="pdfi" aria-hidden="true">
            PDF
          </span>
          <span className="tx">
            <b>Daily site report, Warehouse</b>
            <span>Sample site, sent 16:58</span>
          </span>
        </li>
      </ul>
    </div>
  );
}

export function DragTheDay({ dateShort, hand = false }: { dateShort: string; hand?: boolean }) {
  const [t, setT] = useState(7 * 60 + 10);
  const stage = useRef<HTMLDivElement>(null);
  const pointer = useRef(false);
  const sent = t >= SENT;
  const evening = t >= MAX;

  // On phones the phone sits above the list: bring it back into view when a step is chosen.
  const pick = (v: number) => {
    setT(v);
    if (window.matchMedia("(max-width: 1000px)").matches) {
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      stage.current?.scrollIntoView({ block: "start", behavior: smooth ? "smooth" : "auto" });
    }
  };
  const activeIdx = STEPS.reduce((acc, s, i) => (s.t !== null && t >= s.t ? i : acc), 0);

  // Detents catch the thumb only when it is dragged; arrow keys move freely in 5-minute steps.
  const onInput = (v: number) => {
    const near = pointer.current ? DETENTS.find((d) => Math.abs(d - v) <= 8) : undefined;
    setT(near ?? v);
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    pointer.current = false;
    if (e.key === "PageUp" || e.key === "PageDown") {
      e.preventDefault();
      const next = e.key === "PageUp" ? DETENTS.find((d) => d > t) : [...DETENTS].reverse().find((d) => d < t);
      if (next !== undefined) setT(next);
    }
  };

  return (
    <div className="lb-day-grid">
      <ol className="lb-steps">
        {STEPS.map((s, i) => (
          <li key={s.time} data-on={i === activeIdx && s.t !== null} data-past={s.t !== null && t >= s.t}>
            {s.t !== null ? (
              <button type="button" className="press" onClick={() => pick(s.t!)} aria-label={`${s.time}. ${s.text} Show on the phone.`}>
                <span className="t">{s.time}</span>
                <span>
                  {s.text}
                  {hand && s.t === SENT ? (
                    // COPY.md 6: the one handwritten note, beside step 5 (T8).
                    <span className="lb-hand-note" aria-hidden="true">
                      sent from site
                    </span>
                  ) : null}
                </span>
              </button>
            ) : (
              <a href="#record" className="press">
                <span className="t">{s.time}</span>
                <span>{s.text}</span>
              </a>
            )}
          </li>
        ))}
      </ol>

      <div className="lb-day-stage" ref={stage}>
        <div
          className="ph"
          role="img"
          aria-label={
            evening
              ? "Sample evening: your inbox, with one daily site report PDF per site, Tower B's sent by Eng. Hany at 17:42."
              : `Sample day at Tower B: the site engineer's phone at ${hhmm(t)}.`
          }
        >
          <div className="ph-scr" data-evening={evening}>
            <div className="ph-bar">
              <span>{hhmm(t)}</span>
              <span className="tag">Sample</span>
            </div>
            {evening ? (
              <Inbox dateShort={dateShort} />
            ) : (
              <>
                <div className="ph-head">
                  <b>{SAMPLE.site}</b>
                  <span>{dateShort}</span>
                </div>
                <dl className="lb-day-lines lb-day-report">
                  <Lines t={t} />
                </dl>
                <p className="lb-day-sentline" data-on={sent}>
                  {sent ? `Sent by ${SAMPLE.engineer}, ${SAMPLE.sent}` : "Not sent yet"}
                </p>
              </>
            )}
          </div>
        </div>

        <div className="slider">
          <div className="rail">
            <div className="base" />
            <div className="fill" style={{ width: `${pct(t)}%` }} />
            <div className="stop" style={{ left: `${pct(11 * 60)}%`, width: `${pct(14 * 60) - pct(11 * 60)}%` }} />
            {/* Ticks for the day's events; 17:30 shares its place with the send, which is a Sky dot of its own. */}
            {DETENTS.filter((d) => d < SENT && d !== PLAN).map((d) => (
              <span key={d} className="det" style={{ left: `${pct(d)}%` }} />
            ))}
            <span className="det-sent" style={{ left: `${pct(SENT)}%` }} />
            <input
              type="range"
              min={MIN}
              max={MAX}
              step={5}
              value={t}
              onPointerDown={() => {
                pointer.current = true;
              }}
              onPointerUp={() => {
                pointer.current = false;
              }}
              onPointerCancel={() => {
                pointer.current = false;
              }}
              onChange={(e) => onInput(Number(e.target.value))}
              onKeyDown={onKey}
              aria-label="Time of day on the sample site"
              aria-valuetext={valueText(t)}
            />
          </div>
          <div className="scale" aria-hidden="true">
            {[MIN, 11 * 60, 14 * 60, MAX].map((m) => (
              <span key={m} style={{ left: `${pct(m)}%` }}>
                {hhmm(m)}
              </span>
            ))}
          </div>
          <p className="now" aria-hidden="true">
            {valueText(t)}
          </p>
        </div>

      </div>
    </div>
  );
}
