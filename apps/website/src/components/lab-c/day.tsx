"use client";

import { useEffect, useRef, useState } from "react";
import { ReportSheet } from "./report-sheet";
import { DAY_TIMES, DELAYS, ENGINEER, SENT, SITE, WEATHER, fmt, toMin, type SampleDate } from "./sample-day";

// Drag the day (DIRECTIONS B6 C3): one 2 px line down the steps' gutter, coral from 11:00 to 14:00, with a small
// Sky block riding its tip. The line runs on through the two evening steps, which ink in once the report is sent.
// On desktop the line is the control (one slider: the rider); drag the block, or tap a step time. On phones a
// native range slider is the one control, and it sticks with a compact phone above the steps, so every tap shows
// its effect. At 17:42 the PDF replaces the phone, at full height.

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

/** True under the phone breakpoint, where the range input is the control and the rider is only a picture. */
function useNarrow() {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 960px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return narrow;
}

export function Day({ date }: { date: SampleDate }) {
  const narrow = useNarrow();
  const [t, setT] = useState(START);
  const [ys, setYs] = useState<number[] | null>(null);
  const [drag, setDrag] = useState(false);
  const list = useRef<HTMLOListElement>(null);
  const line = useRef<HTMLDivElement>(null);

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
  const timeAt = (y: number) => {
    if (!ys) return t;
    if (y <= ys[0]!) return anchors[0]!;
    for (let i = 1; i < anchors.length; i++) {
      if (y <= ys[i]!) {
        const f = (y - ys[i - 1]!) / (ys[i]! - ys[i - 1]! || 1);
        return Math.round(anchors[i - 1]! + f * (anchors[i]! - anchors[i - 1]!));
      }
    }
    return anchors[4]!;
  };
  const top = ys ? ys[0]! : 0;
  const end = ys ? ys[4]! : 0;
  const last = ys ? ys[ys.length - 1]! : 0;
  const sent = t >= MAX;
  const tip = yAt(t);
  const c0 = yAt(toMin("11:00"));
  const c1 = yAt(toMin("14:00"));
  const at = DAY_TIMES.find((d) => toMin(d.t) === t);
  const valueText = at ? `${at.t}, ${at.name}` : fmt(t);
  const stepNow = [...STEPS.slice(0, 5)].reverse().find((s) => toMin(s.t!) <= t) ?? STEPS[0]!;

  const onKey = (e: React.KeyboardEvent<HTMLElement>) => {
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = Math.min(MAX, t + 5);
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = Math.max(MIN, t - 5);
    if (e.key === "PageDown") next = DETENTS.find((d) => d > t) ?? MAX;
    if (e.key === "PageUp") next = [...DETENTS].reverse().find((d) => d < t) ?? MIN;
    if (e.key === "Home") next = MIN;
    if (e.key === "End") next = MAX;
    if (next !== null) {
      e.preventDefault();
      setT(next);
    }
  };
  const onRangeKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // A horizontal slider: up and right go later.
    const map: Record<string, string> = { ArrowUp: "ArrowRight", ArrowDown: "ArrowLeft", PageUp: "PageDown", PageDown: "PageUp" };
    const k = map[e.key] ?? e.key;
    onKey({ ...e, key: k, preventDefault: () => e.preventDefault() } as React.KeyboardEvent<HTMLElement>);
  };

  const fromPointer = (clientY: number) => {
    const el = line.current;
    if (!el) return;
    const y = clientY - el.getBoundingClientRect().top;
    setT(snap(Math.max(MIN, Math.min(MAX, timeAt(y)))));
  };

  const pct = (m: number) => ((m - MIN) / (MAX - MIN)) * 100;

  return (
    <div className="lc-day">
      <div className="lc-day-side">
        {narrow && (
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
              aria-label="Time on site"
              type="range"
              min={MIN}
              max={MAX}
              step={1}
              value={t}
              aria-valuetext={valueText}
              onChange={(e) => setT(snap(Number(e.target.value)))}
              onKeyDown={onRangeKey}
            />
          </div>
        </div>
        )}
        <div className={`lc-dayside ${sent ? "is-sent" : ""}`}>
          <DayPhone t={t} date={date} />
          <div className="lc-daypdf" aria-hidden={!sent}>
            <ReportSheet date={date} seal={sent} className="lc-sheet-day lc-hide-md" />
            <ReportSheet date={date} seal={sent} crop className="lc-sheet-day lc-show-md" />
          </div>
        </div>
      </div>

      <div className="lc-line-wrap">
        <p className="lc-line-hint lc-hide-md">Drag the blue block down the day, or tap a time.</p>
        <div className="lc-line-box">
          <div
            ref={line}
            className={`lc-line ${drag ? "is-drag" : ""}`}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setDrag(true);
              fromPointer(e.clientY);
            }}
            onPointerMove={(e) => drag && fromPointer(e.clientY)}
            onPointerUp={() => setDrag(false)}
            onPointerCancel={() => setDrag(false)}
          >
            <span className="lc-line-base" style={{ top, height: Math.max(0, last - top) }} />
            <span className="lc-line-ink" style={{ top, height: Math.max(0, end - top), transform: `scaleY(${end > top ? (tip - top) / (end - top) : 0})` }} />
            <span className={`lc-line-ink lc-line-eve ${sent ? "is-on" : ""}`} style={{ top: end, height: Math.max(0, last - end) }} />
            {t > toMin("11:00") && <span className="lc-line-coral" style={{ top: c0, height: Math.max(0, Math.min(tip, c1) - c0) }} />}
            {ys?.map((y, i) => (
              <i key={i} className={`lc-line-tick ${i > 4 ? "is-eve" : ""} ${(i > 4 ? sent : anchors[i]! <= t) ? "on" : ""}`} style={{ top: y }} aria-hidden="true" />
            ))}
            {narrow ? (
              <span className={`lc-rider ${sent ? "is-home" : ""}`} style={{ transform: `translateY(${tip}px)` }} aria-hidden="true" />
            ) : (
              <span
                className={`lc-rider ${sent ? "is-home" : ""}`}
                style={{ transform: `translateY(${tip}px)` }}
                role="slider"
                tabIndex={0}
                aria-label="Time on site"
                aria-orientation="vertical"
                aria-valuemin={MIN}
                aria-valuemax={MAX}
                aria-valuenow={t}
                aria-valuetext={valueText}
                onKeyDown={onKey}
              />
            )}
          </div>
          <ol className="lc-steps" ref={list}>
            {STEPS.map((s, i) => {
              const m = s.t ? toMin(s.t) : MAX + 1;
              const done = s.t ? t >= m : t >= MAX;
              return (
                <li key={i} className={`${done ? "is-done" : ""} ${s.t && stepNow.t === s.t ? "is-now" : ""}`}>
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
    <div className="lc-phone lc-phone-day" role="img" aria-label={`Sample day at Tower B: the site engineer's phone at ${fmt(t)}${sent ? ", sent" : ""}.`}>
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
      </div>
    </div>
  );
}
