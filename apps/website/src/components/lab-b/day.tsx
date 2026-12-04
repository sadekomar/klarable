"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { SAMPLE, hhmm } from "./sample-day";
import { Strip } from "./strip";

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

type Ghost = { top: number; left: number; width: number; dx: number; dy: number; s: number; n: number };

/** The report lines as the phone shows them at time t. Rendered in the phone and, at 17:42, in the shrinking card. */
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

export function DragTheDay({ dateShort }: { dateShort: string }) {
  const [t, setT] = useState(7 * 60 + 10);
  const [ghost, setGhost] = useState<Ghost | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const report = useRef<HTMLDListElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const pointer = useRef(false);
  const sent = t >= SENT;

  // At 17:42 a copy of the report leaves the phone and scales down into today's Sky unit in the wall under it
  // (FLIP, not a morph). The phone keeps the report, now marked sent.
  useLayoutEffect(() => {
    if (!sent) {
      setGhost(null);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const st = stage.current?.getBoundingClientRect();
    const rr = report.current?.getBoundingClientRect();
    const br = wallRef.current?.querySelector(".today")?.getBoundingClientRect();
    if (!st || !rr || !br) return;
    setGhost((g) => ({
      top: rr.top - st.top,
      left: rr.left - st.left,
      width: rr.width,
      dx: br.left + br.width / 2 - (rr.left + rr.width / 2),
      dy: br.top + br.height / 2 - (rr.top + rr.height / 2),
      s: br.width / rr.width,
      n: (g?.n ?? 0) + 1,
    }));
  }, [sent]);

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
    <div className="lb-day-grid" ref={root}>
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
            <dl className="lb-day-lines lb-day-report" ref={report}>
              <Lines t={t} />
            </dl>
            <p className="lb-day-sentline" data-on={sent}>
              {sent ? `Sent by ${SAMPLE.engineer}, ${SAMPLE.sent}` : "Not sent yet"}
            </p>
          </div>
        </div>

        <div className="lb-day-wall" ref={wallRef} aria-hidden="true">
          <Strip W={300} h={16} rows={2} today={6} mode="slot" sent={sent} look={{ x: 0, y: -1 }} fluid />
          <span className="cap">{sent ? `Today, sent ${SAMPLE.sent}` : "Today, not sent yet"}</span>
        </div>

        <div className="slider">
          <div className="rail">
            <div className="base" />
            <div className="fill" style={{ width: `${pct(t)}%` }} />
            <div className="stop" style={{ left: `${pct(11 * 60)}%`, width: `${pct(14 * 60) - pct(11 * 60)}%` }} />
            {DETENTS.filter((d) => d < MAX).map((d) => (
              <span key={d} className="det" style={{ left: `${pct(d)}%` }} />
            ))}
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

        {ghost ? (
          <dl
            key={ghost.n}
            className="lb-day-lines lb-day-ghost"
            aria-hidden="true"
            style={
              {
                top: ghost.top,
                left: ghost.left,
                width: ghost.width,
                "--dx": `${ghost.dx}px`,
                "--dy": `${ghost.dy}px`,
                "--s": ghost.s,
              } as React.CSSProperties
            }
          >
            <Lines t={SENT} />
          </dl>
        ) : null}
      </div>
    </div>
  );
}
