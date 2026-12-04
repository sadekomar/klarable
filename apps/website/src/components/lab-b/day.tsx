"use client";

import { useRef, useState } from "react";
import { SAMPLE, hhmm } from "./sample-day";
import { Strip } from "./strip";

const MIN = 7 * 60;
const MAX = 18 * 60;
const SENT = 17 * 60 + 42;

// COPY.md 6 steps, verbatim, without the unconfirmed additions. Step 7 is the confirmed fallback line.
const STEPS: { t: number | null; time: string; text: string; aria: string }[] = [
  { t: 7 * 60 + 10, time: "07:10", text: "Eng. Hany opens today's report for Tower B on his own phone.", aria: "report opened" },
  { t: 10 * 60 + 20, time: "10:20", text: "People and equipment go in: 26 on site, by trade, and the tower crane.", aria: "people and equipment" },
  { t: 11 * 60, time: "11:00", text: "Wind stops the crane. He adds it with a photo, then or later in the day. At 14:00 the crane is working again.", aria: "crane stopped" },
  { t: 13 * 60 + 30, time: "13:30", text: "The MEP subcontractor's pressure test on the level 3 riser fails. He notes it with a photo.", aria: "pressure test failed" },
  { t: SENT, time: "17:42", text: "He sends it from site. His name and the send time are on it.", aria: "sent" },
  { t: MAX, time: "Evening", text: "By evening, you have one PDF per site. You choose who else gets it, by email.", aria: "read by you" },
  { t: null, time: "Month end", text: "Every report is kept by site and date.", aria: "" },
];
const DETENTS = [7 * 60 + 10, 10 * 60 + 20, 11 * 60, 13 * 60 + 30, 14 * 60, SENT, MAX];
const pct = (t: number) => ((t - MIN) / (MAX - MIN)) * 100;

function valueText(t: number) {
  const step = [...STEPS].reverse().find((s) => s.t !== null && s.t <= t && t - s.t < 8);
  if (t === 14 * 60) return "14:00, crane working again";
  return step ? `${hhmm(t)}, ${step.aria}` : hhmm(t);
}

export function DragTheDay({ dateShort }: { dateShort: string }) {
  const [t, setT] = useState(7 * 60 + 10);
  const stage = useRef<HTMLDivElement>(null);

  // On phones the phone sits above the list: bring it back into view when a step is chosen.
  const pick = (v: number) => {
    setT(v);
    if (window.matchMedia("(max-width: 1000px)").matches) {
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      stage.current?.scrollIntoView({ block: "center", behavior: smooth ? "smooth" : "auto" });
    }
  };
  const sent = t >= SENT;
  const activeIdx = STEPS.reduce((acc, s, i) => (s.t !== null && t >= s.t ? i : acc), 0);

  const onInput = (v: number) => {
    const near = DETENTS.find((d) => Math.abs(d - v) <= 8);
    setT(near ?? v);
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "PageUp" || e.key === "PageDown") {
      e.preventDefault();
      const next = e.key === "PageUp" ? DETENTS.find((d) => d > t) : [...DETENTS].reverse().find((d) => d < t);
      if (next !== undefined) setT(next);
    }
  };

  const crane = t >= 11 * 60 ? (t >= 14 * 60 ? "11:00 to 14:00" : "from 11:00, still stopped") : null;

  return (
    <div className="lb-day-grid">
      <ol className="lb-steps">
        {STEPS.map((s, i) => (
          <li key={s.time} data-on={i === activeIdx && s.t !== null} data-past={s.t !== null && t >= s.t}>
            {s.t !== null ? (
              <button type="button" className="press" onClick={() => pick(s.t!)} aria-label={`${s.time}. ${s.text} Show on the phone.`}>
                <span className="t">{s.time}</span>
                <span>{s.text}</span>
              </button>
            ) : (
              <div>
                <span className="t">{s.time}</span>
                <span>{s.text}</span>
              </div>
            )}
          </li>
        ))}
      </ol>

      <div className="lb-day-stage" ref={stage}>
        <div className="ph" role="img" aria-label={`Sample day at Tower B: the site engineer's phone at ${hhmm(Math.min(t, SENT))}.`}>
          <div className="ph-scr">
            <div className="ph-bar">
              <span>{hhmm(t)}</span>
              <span className="tag">Sample</span>
            </div>
            <div className="ph-head">
              <b>{SAMPLE.site}</b>
              <span>{dateShort}</span>
            </div>
            <dl className="lb-day-lines lb-day-report" data-sent={sent}>
              <div data-on={t >= 7 * 60 + 10}>
                <dt>Weather</dt>
                <dd>{t >= 11 * 60 ? SAMPLE.weather : "Clear."}</dd>
              </div>
              <div data-on={t >= 10 * 60 + 20}>
                <dt>Manpower</dt>
                <dd>
                  26 on site
                  <small>Steel fixers 8 · Carpenters 6 · Masons 7 · Labourers 5</small>
                </dd>
              </div>
              <div data-on={t >= 10 * 60 + 20}>
                <dt>Equipment</dt>
                <dd>Tower crane · Concrete pump</dd>
              </div>
              <div data-on={crane !== null}>
                <dt>Delays</dt>
                <dd>
                  Tower crane stopped by wind, {crane ?? "11:00 to 14:00"}
                  {t >= 13 * 60 + 30 ? <small>{SAMPLE.test}</small> : null}
                </dd>
              </div>
              <div data-on={t >= SENT - 1}>
                <dt>Work done</dt>
                <dd>
                  {SAMPLE.work[0]}
                  <small>{SAMPLE.work.slice(1).join(" · ")}</small>
                </dd>
              </div>
              <div data-on={t >= SENT - 1}>
                <dt>Tomorrow</dt>
                <dd>{SAMPLE.tomorrow}</dd>
              </div>
            </dl>
            <div className="lb-day-sent" data-on={sent} aria-hidden={!sent}>
              <b>Report sent. 17:42</b>
              <span className="note">{t >= MAX ? "By evening: one PDF per site." : "Sent by Eng. Hany"}</span>
            </div>
            <div className="lb-day-wall" aria-hidden="true">
              <Strip W={248} h={16} rows={1} today={6} mode="slot" sent={sent} lay={false} crew={false} />
            </div>
          </div>
        </div>

        <div className="slider">
          <div className="rail">
            <div className="base" />
            <div className="fill" style={{ width: `${pct(t)}%` }} />
            <div className="stop" style={{ left: `${pct(11 * 60)}%`, width: `${pct(14 * 60) - pct(11 * 60)}%` }} />
            {DETENTS.map((d) => (
              <span key={d} className="det" style={{ left: `${pct(d)}%` }} />
            ))}
            <input
              type="range"
              min={MIN}
              max={MAX}
              step={5}
              value={t}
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
