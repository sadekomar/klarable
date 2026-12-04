"use client";

import { useState } from "react";
import { Seal } from "./parts";
import { DAY_TIMES, DELAY, ENGINEER, EQUIPMENT, ON_SITE, PHOTOS, SENT, TEST_FAIL, TOMORROW, WORK, hhmm } from "./sample-day";

// Sheet K-03, the day. A time slider from 06:30 to 17:42 drives the engineer's phone: each line appears when it
// was written. Detents at the day times (snap within 8 minutes), arrow keys step 5 minutes, Page keys jump.

const MIN = 6 * 60 + 30, MAX = 17 * 60 + 42;
const DETENTS: number[] = DAY_TIMES.map((d) => d.at);
const STEP_AT = [7 * 60 + 10, 10 * 60 + 20, 11 * 60, 13 * 60 + 30, 17 * 60 + 42];

function snap(v: number) {
  const d = DETENTS.find((x) => Math.abs(x - v) <= 8);
  return d ?? v;
}

function valueText(v: number) {
  const d = DAY_TIMES.find((x) => x.at === v);
  return d ? `${hhmm(v)}, ${d.label.toLowerCase()}` : hhmm(v);
}

export function DayStage({ steps, dateShort }: { steps: string[]; dateShort: string }) {
  const [t, setT] = useState(11 * 60);
  const active = STEP_AT.reduce((a, at, i) => (t >= at ? i : a), -1);
  const pct = (m: number) => ((m - MIN) / (MAX - MIN)) * 100;
  const sent = t >= MAX;
  const photos = sent ? PHOTOS : t >= TEST_FAIL.at ? 2 : t >= DELAY.from ? 1 : 0;

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "PageUp" || e.key === "PageDown") {
      e.preventDefault();
      const next = e.key === "PageUp" ? DETENTS.find((d) => d > t) ?? MAX : [...DETENTS].reverse().find((d) => d < t) ?? MIN;
      setT(next);
    }
  };

  return (
    <div className="la-day">
      <ol className="la-day-steps">
        {steps.map((s, i) => (
          <li key={i} data-on={i === active ? "" : undefined} data-past={i < active ? "" : undefined}>
            <button type="button" onClick={() => i < STEP_AT.length && setT(STEP_AT[i]!)} disabled={i >= STEP_AT.length} tabIndex={i >= STEP_AT.length ? -1 : 0}>
              <span className="la-day-n">{i + 1}</span>
              <span>{s}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="la-day-stage">
        <div className="la-phone" role="img" aria-label={`Sample day at Tower B: the site engineer's phone at ${valueText(t)}.`} data-nosnippet="">
          <div className="la-scr">
            <div className="la-pbar"><b>{hhmm(t)}</b><span>Sample</span></div>
            <div className="la-ph-h"><b>Tower B, New Cairo</b><span>{dateShort}</span></div>
            {t < STEP_AT[0]! ? (
              <p className="la-ph-empty">Today&apos;s report opens at {hhmm(STEP_AT[0]!)}.</p>
            ) : (
              <dl className="la-ph-rows">
                <div><dt>Weather</dt><dd key={t >= DELAY.from ? "w2" : "w1"}>{t >= DELAY.from ? `Clear; strong wind from ${hhmm(DELAY.from)}.` : "Clear."}</dd></div>
                <div data-empty={t < STEP_AT[1]! ? "" : undefined}><dt>Manpower</dt><dd key={String(t >= STEP_AT[1]!)}>{t >= STEP_AT[1]! ? `${ON_SITE} on site` : "Not filled in yet"}</dd></div>
                <div data-empty={t < STEP_AT[1]! ? "" : undefined}><dt>Equipment</dt><dd key={String(t >= STEP_AT[1]!)}>{t >= STEP_AT[1]! ? EQUIPMENT.join(" · ") : "Not filled in yet"}</dd></div>
                <div data-empty={t < DELAY.from ? "" : undefined}>
                  <dt>Delays</dt>
                  <dd key={t >= DELAY.to ? "d3" : t >= TEST_FAIL.at ? "d2" : t >= DELAY.from ? "d1" : "d0"}>
                    {t < DELAY.from ? "None" : t < DELAY.to ? <>Tower crane stopped by wind, from {hhmm(DELAY.from)}</> : <>Tower crane stopped by wind, {hhmm(DELAY.from)} to {hhmm(DELAY.to)}</>}
                    {t >= TEST_FAIL.at && <span>{hhmm(TEST_FAIL.at)} {TEST_FAIL.text}</span>}
                  </dd>
                </div>
                <div data-empty={!sent ? "" : undefined}><dt>Work done</dt><dd key={String(sent)}>{sent ? WORK[0] : "Not filled in yet"}{sent && <span>{WORK.slice(1).join(" · ")}</span>}</dd></div>
                <div data-empty={photos === 0 ? "" : undefined}><dt>Photos</dt><dd key={photos}>{photos}</dd></div>
                <div data-empty={!sent ? "" : undefined}><dt>Tomorrow</dt><dd key={String(sent)}>{sent ? `${TOMORROW.what}, ${hhmm(TOMORROW.at)}` : "Not filled in yet"}</dd></div>
              </dl>
            )}
            <div className="la-ph-send" data-sent={sent ? "" : undefined}>
              {sent ? <p>Report sent. {SENT}</p> : <span className="la-ph-btn">Send as {ENGINEER}</span>}
            </div>
            {sent && <Seal className="la-day-seal" />}
          </div>
        </div>

        <div className="la-slider">
          <input
            type="range" min={MIN} max={MAX} step={5} value={t}
            aria-label="Time of day on site"
            aria-valuetext={valueText(t)}
            onChange={(e) => setT(snap(Number(e.target.value)))}
            onKeyDown={onKey}
          />
          <div className="la-slider-rail" aria-hidden="true">
            <i className="la-slider-stop" style={{ left: `${pct(DELAY.from)}%`, width: `${pct(DELAY.to) - pct(DELAY.from)}%` }} />
            {DETENTS.map((d) => <b key={d} style={{ left: `${pct(d)}%` }} data-on={t >= d ? "" : undefined} />)}
          </div>
          <div className="la-slider-ends" aria-hidden="true"><span>06:30</span><span>Drag the day</span><span>{SENT}</span></div>
        </div>
      </div>
    </div>
  );
}
