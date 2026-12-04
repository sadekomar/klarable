"use client";

import { useEffect, useRef, useState } from "react";
import { DAY_TIMES, DELAYS, ENGINEER, SENT, SITE, WEATHER, fmt, toMin, type SampleDate } from "./sample-day";

// Drag the day (DIRECTIONS B6 C3): one 2 px line down the steps' gutter, coral from 11:00 to 14:00, with a small
// Sky block riding its tip. The slider moves the rider and the phone. Nothing is pinned to the page.

const STEPS: { t?: string; text: string }[] = [
  { t: "07:10", text: `${ENGINEER} opens today's report for Tower B on his own phone.` },
  { t: "10:20", text: "People and equipment go in: 26 on site, by trade, and the tower crane." },
  { t: "11:00", text: "Wind stops the crane. He adds it with a photo, then or later in the day. At 14:00 the crane is working again." },
  { t: "13:30", text: "The MEP subcontractor's pressure test on the level 3 riser fails. He notes it with a photo." },
  { t: "17:42", text: "He sends it from site. His name and the send time are on it." },
  { text: "By evening, you have one PDF per site. You choose who else gets it, by email." },
  { text: "Every report is kept by site and date." },
];

const MIN = toMin("07:10");
const MAX = toMin(SENT);
const DETENTS = DAY_TIMES.map((d) => toMin(d.t));
const START = toMin("13:30");

const snap = (v: number) => {
  const d = DETENTS.find((x) => Math.abs(x - v) <= 8);
  return d ?? v;
};

export function Day({ date }: { date: SampleDate }) {
  const [t, setT] = useState(START);
  const [ys, setYs] = useState<number[] | null>(null);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    const measure = () => {
      const marks = Array.from(ol.querySelectorAll<HTMLElement>("[data-mark]"));
      const top = ol.getBoundingClientRect().top;
      setYs(marks.map((m) => m.getBoundingClientRect().top - top));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(ol);
    return () => ro.disconnect();
  }, []);

  const anchors = STEPS.slice(0, 5).map((s) => toMin(s.t!));
  const yAt = (m: number) => {
    if (!ys) return 0;
    if (m <= anchors[0]!) return ys[0]!;
    for (let i = 1; i < anchors.length; i++) {
      if (m <= anchors[i]!) {
        const f = (m - anchors[i - 1]!) / (anchors[i]! - anchors[i - 1]!);
        return ys[i - 1]! + f * (ys[i]! - ys[i - 1]!);
      }
    }
    return ys[4]!;
  };
  const top = ys ? ys[0]! : 0;
  const end = ys ? ys[ys.length - 1]! : 0;
  const tip = yAt(t);
  const c0 = yAt(toMin("11:00"));
  const c1 = yAt(toMin("14:00"));
  const at = DAY_TIMES.find((d) => toMin(d.t) === t);
  const valueText = at ? `${at.t}, ${at.name}` : fmt(t);

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") next = Math.min(MAX, t + 5);
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = Math.max(MIN, t - 5);
    if (e.key === "PageUp") next = DETENTS.find((d) => d > t) ?? MAX;
    if (e.key === "PageDown") next = [...DETENTS].reverse().find((d) => d < t) ?? MIN;
    if (e.key === "Home") next = MIN;
    if (e.key === "End") next = MAX;
    if (next !== null) {
      e.preventDefault();
      setT(next);
    }
  };

  const pct = (m: number) => ((m - MIN) / (MAX - MIN)) * 100;

  return (
    <div className="lc-day">
      <div className="lc-day-side">
        <div className="lc-slider">
          <label htmlFor="lc-time" className="lc-slider-label">
            <span>Time on site</span>
            <output className="lc-mono" htmlFor="lc-time">
              {fmt(t)}
            </output>
          </label>
          <div className="lc-slider-wrap">
            <div className="lc-slider-track" aria-hidden="true">
              <span className="lc-slider-fill" style={{ transform: `scaleX(${pct(t) / 100})` }} />
              {t > toMin("11:00") && <span className="lc-slider-coral" style={{ left: `${pct(toMin("11:00"))}%`, width: `${pct(Math.min(t, toMin("14:00"))) - pct(toMin("11:00"))}%` }} />}
              {DETENTS.map((d) => (
                <i key={d} style={{ left: `${pct(d)}%` }} className={d <= t ? "on" : ""} />
              ))}
            </div>
            <input
              id="lc-time"
              type="range"
              min={MIN}
              max={MAX}
              step={1}
              value={t}
              aria-valuetext={valueText}
              onChange={(e) => setT(snap(Number(e.target.value)))}
              onKeyDown={onKey}
            />
          </div>
          <div className="lc-slider-ticks lc-mono" aria-hidden="true">
            <span>07:10</span>
            <span>17:42</span>
          </div>
        </div>
        <DayPhone t={t} date={date} />
      </div>

      <div className="lc-line-wrap">
        <div className="lc-line" aria-hidden="true">
          <span className="lc-line-base" style={{ top, height: Math.max(0, end - top) }} />
          <span className="lc-line-ink" style={{ top, height: Math.max(0, end - top), transform: `scaleY(${end > top ? (tip - top) / (end - top) : 0})` }} />
          {t > toMin("11:00") && <span className="lc-line-coral" style={{ top: c0, height: Math.max(0, Math.min(tip, c1) - c0) }} />}
          <span className={`lc-rider ${t >= MAX ? "is-home" : ""}`} style={{ transform: `translateY(${tip}px)` }} />
        </div>
        <ol className="lc-steps" ref={list}>
          {STEPS.map((s, i) => {
            const m = s.t ? toMin(s.t) : MAX + 1;
            const done = s.t ? t >= m : t >= MAX;
            return (
              <li key={i} className={done ? "is-done" : ""}>
                <span data-mark className="lc-step-mark" aria-hidden="true" />
                {s.t && (
                  <button type="button" className="lc-mono lc-step-time" onClick={() => setT(m)} aria-label={`Go to ${s.t}`}>
                    {s.t}
                  </button>
                )}
                <p>
                  {s.t && <span className="sr-only">{s.t}. </span>}
                  {s.text}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function DayPhone({ t, date }: { t: number; date: SampleDate }) {
  const sent = t >= MAX;
  const wind = t >= toMin("11:00");
  const people = t >= toMin("10:20");
  const crane = t >= toMin("14:00");
  const test = t >= toMin("13:30");
  return (
    <div className="lc-phone lc-phone-day" role="img" aria-label={`Sample day at Tower B: the site engineer's phone at ${fmt(t)}.`}>
      <div className="lc-phone-bar">
        <span className="lc-mono">{fmt(t)}</span>
        <span className="lc-mono lc-phone-sample">Sample</span>
      </div>
      <div className="lc-phone-head">
        <b>{SITE}</b>
        <span className="lc-mono">{date.short}</span>
      </div>
      <div className="lc-dayphone-body">
      <dl className="lc-dayrows">
        <div className="is-in">
          <dt>Weather</dt>
          <dd>{wind ? WEATHER : "Clear."}</dd>
        </div>
        <div className={people ? "is-in" : ""}>
          <dt>Manpower</dt>
          <dd>{people ? "26 on site" : ""}</dd>
        </div>
        <div className={people ? "is-in" : ""}>
          <dt>Equipment</dt>
          <dd>
            {people && (
              <span>
                <span className={wind && !crane ? "lc-coral-text" : ""}>{wind && !crane ? "Tower crane, stopped" : "Tower crane"}</span> · Concrete pump
              </span>
            )}
          </dd>
        </div>
        <div className={wind ? "is-in" : ""}>
          <dt>Delays</dt>
          <dd>
            {wind && (
              <span className={crane ? "" : "lc-coral-text"}>
                {DELAYS.crane.what}
                {crane ? ", 11:00 to 14:00" : ", from 11:00"}
              </span>
            )}
            {test && <small>{DELAYS.test}</small>}
          </dd>
        </div>
      </dl>
      <div className={`lc-dayphone-sent ${sent ? "is-in" : ""}`}>
        <span className="lc-sent-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </span>
        <p className="lc-sent-title">Report sent. {SENT}</p>
      </div>
      </div>
    </div>
  );
}
