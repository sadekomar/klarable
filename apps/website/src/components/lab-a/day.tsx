"use client";

import { useState } from "react";
import { Seal } from "./parts";
import { equipOn, onSite, photoCount, tomorrowLine, useReport, workOn, type Report } from "./report";
import { ENGINEER, SENT, TEST_FAIL, hhmm, type SunDay } from "./sample-day";

// Sheet K-03, the day. Tower B in elevation, north side, looking south, under the real sun for New Cairo on the
// sample date (NOAA equations, computed at build). Drag 06:30 to 17:42: the sun moves on its arc, the frame and
// crane shadows skew across the ground, the jib slews free and turns coral while the wind stops it (11:00 to
// 14:00), the level 3 riser gets its mark at 13:30, and after sunset the sky is hatched and two site lights come
// on. The engineer's phone beside it shows each report line when it was written.

const MIN = 6 * 60 + 30, MAX = 17 * 60 + 42;
const OPEN = 7 * 60 + 10, PEOPLE = 10 * 60 + 20;
const TICKS = [OPEN, 11 * 60, TEST_FAIL.at, MAX];

type Moment = { at: number; key: string; text: string };

/** The day's moments, built from the shared report so an edit in K-02 (people on site, the wind's hours) shows
 *  here too. The slider rests only on these times, so the caption and the weather box always agree. */
function moments(r: Report): Moment[] {
  const eq = equipOn(r);
  const machines = eq.includes("Tower crane") ? "the tower crane" : eq.length ? "the concrete pump" : "no machines";
  const out: Moment[] = [
    { at: MIN, key: "site", text: "06:30. The site opens." },
    { at: OPEN, key: "open", text: `${hhmm(OPEN)}. ${ENGINEER} opens today's report for Tower B on his own phone.` },
    { at: PEOPLE, key: "people", text: `${hhmm(PEOPLE)}. People and equipment go in: ${onSite(r)} on site, by trade, and ${machines}.` },
    { at: TEST_FAIL.at, key: "test", text: `${hhmm(TEST_FAIL.at)}. The MEP subcontractor's pressure test on the level 3 riser fails. He notes it with a photo.` },
    { at: MAX, key: "sent", text: `${hhmm(MAX)}. He sends it from site. His name and the send time are on it.` },
  ];
  if (r.wind) out.push({ at: r.delayFrom, key: "wind", text: `${hhmm(r.delayFrom)}. Wind stops the crane. He logs it with a photo. At ${hhmm(r.delayTo)} the crane works again.` });
  return out.sort((x, y) => x.at - y.at || (x.key === "wind" ? -1 : 1));
}

const nearest = (v: number, at: number[]) => at.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));

// Drawing geometry (viewBox 760 x 426, from y -64). Ground at y 290; the band below it takes the shadows.
const GY = 290, LV = 26, BX = 260, BW = 220, BH = 8 * LV, MX = 560, MT = 34;
const sunX = (az: number) => 30 + ((az - 110) / 140) * 700;
const sunY = (el: number) => GY - el * 7.8;

function Elevation({ t, sun, stop }: { t: number; sun: SunDay; stop: { from: number; to: number } | null }) {
  const p = sun.points.reduce((a, b) => (Math.abs(b.at - t) < Math.abs(a.at - t) ? b : a));
  const up = p.el > 0;
  const dark = t >= sun.set;
  const stopped = !!stop && t >= stop.from && t < stop.to;
  const failed = t >= TEST_FAIL.at;
  // Shadow vector on the ground: away from the sun, x true scale (west is right), depth foreshortened.
  const L = up ? 1 / Math.tan((Math.max(p.el, 2) * Math.PI) / 180) : 0;
  const dx = Math.sin((p.az * Math.PI) / 180) * L, dy = -Math.cos((p.az * Math.PI) / 180) * L * 0.25;
  const arc = sun.points.filter((q) => q.el > -1).map((q) => `${sunX(q.az).toFixed(1)},${sunY(q.el).toFixed(1)}`).join(" ");
  const cols = [BX, BX + BW / 3, BX + (2 * BW) / 3, BX + BW];

  return (
    <svg className="la-elev" viewBox="0 -64 760 426" role="img" aria-label={`Tower B in elevation at ${hhmm(t)}: ${up ? "sun up" : "after sunset"}${stopped ? ", tower crane stopped by wind" : ""}${failed ? ", level 3 riser test failed at 13:30" : ""}.`}>
      <defs>
        <pattern id="la-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V9" stroke="#1D2B45" strokeWidth="0.8" /></pattern>
        <linearGradient id="la-warm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4C46A" stopOpacity="0.55" /><stop offset="1" stopColor="#F4C46A" stopOpacity="0" /></linearGradient>
        <pattern id="la-block" width="14" height="6.5" patternUnits="userSpaceOnUse"><path d="M0 6.5H14M7 0V3.25M0 3.25H14M14 3.25V6.5" stroke="#1D2B45" strokeOpacity="0.22" strokeWidth="0.8" fill="none" /></pattern>
        <clipPath id="la-sky"><rect x="0" y="-64" width="760" height={GY + 64} /></clipPath>
        <clipPath id="la-band"><rect x="0" y={GY} width="760" height="44" /></clipPath>
      </defs>

      {/* Sky after sunset: a light ink hatch over the sky only, never the ground. */}
      <rect className="la-el-dusk" data-on={dark ? "" : undefined} x="10" y="-64" width="740" height={GY + 64 - 1} fill="url(#la-hatch)" />

      {/* Sun path and sun */}
      <g clipPath="url(#la-sky)">
        <polyline points={arc} fill="none" stroke="#1D2B45" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 4" />
        <g className="la-el-sun" transform={`translate(${sunX(p.az).toFixed(1)} ${sunY(p.el).toFixed(1)})`} opacity={up ? 1 : 0}>
          {Array.from({ length: 8 }, (_, k) => <path key={k} d="M0 -13V-17" transform={`rotate(${k * 45})`} stroke="#1D2B45" strokeWidth="1.2" />)}
          <circle r="9" fill="#fff" stroke="#1D2B45" strokeWidth="1.2" />
        </g>
      </g>

      {/* Shadows on the ground */}
      <g clipPath="url(#la-band)" opacity={up ? 1 : 0} className="la-el-shadows">
        <path d={`M0 0H${BW}V1H0Z`} transform={`matrix(1 0 ${(dx * BH).toFixed(1)} ${(dy * BH).toFixed(1)} ${BX} ${GY})`} fill="#1D2B45" fillOpacity="0.12" />
        <path d="M0 0H8V1H0Z" transform={`matrix(1 0 ${(dx * (GY - MT)).toFixed(1)} ${(dy * (GY - MT)).toFixed(1)} ${MX - 4} ${GY})`} fill="#1D2B45" fillOpacity="0.12" />
      </g>

      {/* Ground */}
      <path d={`M10 ${GY}H750`} stroke="#1D2B45" strokeWidth="1.5" />
      <path d={`M10 ${GY + 44}H750`} stroke="#1D2B45" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="1 3" />

      {/* Tower B: frame to level 8, blockwork to level 7, formwork on level 8 */}
      <rect x={BX} y={GY - BH} width={BW} height={BH} fill="#fff" />
      <rect x={BX} y={GY - 7 * LV} width={BW} height={7 * LV} fill="url(#la-block)" />
      {Array.from({ length: 13 }, (_, k) => <path key={k} d={`M${BX + 10 + k * 16.5} ${GY - 8 * LV + 3}V${GY - 7 * LV - 1}`} stroke="#1D2B45" strokeWidth="0.8" strokeOpacity="0.7" />)}
      <path d={`M${BX - 6} ${GY - 8 * LV}H${BX + BW + 6}`} stroke="#1D2B45" strokeWidth="2" strokeDasharray="5 3" />
      {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${BX - 4} ${GY - k * LV}H${BX + BW + 4}`} stroke="#1D2B45" strokeWidth={k === 0 ? 0 : 1.6} />)}
      {cols.map((x) => <path key={x} d={`M${x} ${GY}V${GY - 8 * LV}`} stroke="#1D2B45" strokeWidth="1.6" />)}

      {/* Riser at level 3, on the west side */}
      <path d={`M${BX + 12} ${GY}V${GY - 4 * LV}M${BX + 16} ${GY}V${GY - 4 * LV}`} stroke="#1D2B45" strokeWidth="1" />
      <g className="la-el-mark" data-on={failed ? "" : undefined}>
        <circle cx={BX + 14} cy={GY - 2.5 * LV} r="10" fill="#fff" stroke="#1D2B45" strokeWidth="1.4" />
        <path d={`M${BX + 10} ${GY - 2.5 * LV - 4}l8 8m0 -8l-8 8`} stroke="#1D2B45" strokeWidth="1.4" />
        <path d={`M${BX + 4} ${GY - 2.5 * LV}H200`} stroke="#1D2B45" strokeWidth="1" />
        <circle cx="200" cy={GY - 2.5 * LV} r="2" fill="#1D2B45" />
      </g>

      {/* Gate */}
      <g stroke="#1D2B45" strokeWidth="1.2" fill="none">
        <path d={`M120 ${GY}V${GY - 30}M182 ${GY}V${GY - 30}`} />
        <path d={`M122 ${GY - 26}H151V${GY - 2}H122ZM151 ${GY - 26}H180V${GY - 2}H151Z`} strokeWidth="0.9" />
        <path d={`M122 ${GY - 2}L151 ${GY - 26}M151 ${GY - 2}L180 ${GY - 26}`} strokeWidth="0.6" />
      </g>

      {/* Site lights: after sunset the lamp heads warm up and throw a soft cone onto the ground. */}
      {[40, 668].map((x) => (
        <g key={x} className="la-el-light" data-on={dark ? "" : undefined}>
          <path className="la-el-glow" d={`M${x - 12} ${GY - 51}L${x - 34} ${GY}H${x + 16}L${x - 6} ${GY - 51}Z`} fill="url(#la-warm)" />
          <path d={`M${x} ${GY}V${GY - 54}M${x} ${GY - 54}h-7`} stroke="#1D2B45" strokeWidth="1.2" />
          <rect className="la-el-lamp" x={x - 13} y={GY - 56} width="8" height="5" rx="1" />
        </g>
      ))}

      {/* Tower crane: mast, then the slewing part (jib, counter-jib, pendants, hook) */}
      <g stroke="#1D2B45" fill="none">
        <path d={`M${MX - 5} ${GY}V${MT + 12}M${MX + 5} ${GY}V${MT + 12}`} strokeWidth="1.3" />
        <path d={Array.from({ length: 20 }, (_, k) => `M${MX - 5} ${GY - k * 12.2}L${MX + 5} ${GY - (k + 1) * 12.2}`).join("")} strokeWidth="0.7" />
        <rect x={MX - 9} y={GY - 4} width="18" height="4" fill="#1D2B45" />
      </g>
      <g className="la-el-jib" data-stopped={stopped ? "" : undefined} style={{ transformOrigin: `${MX}px ${MT}px` }}>
        <path d={`M${MX} ${MT - 22}L${MX - 7} ${MT}M${MX} ${MT - 22}L${MX + 7} ${MT}M${MX} ${MT - 22}L250 ${MT}M${MX} ${MT - 22}L650 ${MT}`} strokeWidth="0.8" />
        <path d={`M250 ${MT}H650M250 ${MT + 7}H${MX - 8}M250 ${MT}V${MT + 7}`} strokeWidth="1.4" />
        <path d={Array.from({ length: 19 }, (_, k) => `M${252 + k * 16} ${MT + 7}L${260 + k * 16} ${MT}`).join("")} strokeWidth="0.6" />
        <rect x="628" y={MT} width="20" height="14" strokeWidth="1.2" />
        <path d={`M330 ${MT + 7}V${GY - 8 * LV - 14}M325 ${GY - 8 * LV - 14}h10`} strokeWidth="0.9" />
      </g>
      <rect x={MX - 9} y={MT} width="18" height="13" fill="#fff" stroke="#1D2B45" strokeWidth="1.2" />

      {/* Scale bar */}
      <g className="la-el-scale" stroke="#1D2B45" fill="none" strokeWidth="1">
        <path d="M640 352H727M640 348V356M683.5 349V355M727 348V356" />
        <path d="M640 352H683.5" strokeWidth="3" />
      </g>
      <text className="la-el-t" x="640" y="344">0</text>
      <text className="la-el-t" x="672" y="344">5</text>
      <text className="la-el-t" x="716" y="344">10 m</text>
    </svg>
  );
}

export function DayStage({ dateShort, sun }: { dateShort: string; sun: SunDay }) {
  const r = useReport();
  const [t, setT] = useState(11 * 60);
  const ms = moments(r);
  const stops = ms.map((m) => m.at);
  const stop = r.wind ? { from: r.delayFrom, to: r.delayTo } : null;
  const now = ms.reduce<Moment>((a, m) => (t >= m.at ? m : a), ms[0]!);
  const pct = (m: number) => ((m - MIN) / (MAX - MIN)) * 100;
  const sent = t >= MAX;
  const opened = t >= OPEN, people = t >= PEOPLE;
  const windIn = !!stop && t >= stop.from;
  const failed = t >= TEST_FAIL.at;
  const stopped = !!stop && t >= stop.from && t < stop.to;
  const photos = sent ? photoCount(r) : (windIn ? 1 : 0) + (failed ? 1 : 0);
  const p = sun.points.reduce((a, b) => (Math.abs(b.at - t) < Math.abs(a.at - t) ? b : a));
  const eq = equipOn(r), wk = workOn(r);
  const windLine = stop ? (t >= stop.to ? `Tower crane stopped by wind, ${hhmm(stop.from)} to ${hhmm(stop.to)}` : `Tower crane stopped by wind, from ${hhmm(stop.from)}`) : "";
  const delays = [windIn ? windLine : "", failed ? `${hhmm(TEST_FAIL.at)} ${TEST_FAIL.text}` : ""].filter(Boolean);

  // The newest line on the engineer's phone, and how many of the report's seven parts hold something.
  const latest = sent ? { key: "sent", label: "Tomorrow", text: tomorrowLine(r) }
    : now.key === "test" || (now.key === "wind" && failed) ? { key: "test", label: "Delays", text: `${hhmm(TEST_FAIL.at)} ${TEST_FAIL.text}` }
    : now.key === "wind" ? { key: "wind", label: "Delays", text: windLine }
    : now.key === "people" ? { key: "people", label: "Manpower", text: `${onSite(r)} on site${eq.length ? `, ${eq.join(" and ").toLowerCase()}` : ""}` }
    : now.key === "open" ? { key: "open", label: "Weather", text: "Clear." }
    : { key: "none", label: "Not open yet", text: `Opens at ${hhmm(OPEN)}` };
  const filled = sent ? 7 : (opened ? 1 : 0) + (people ? 2 : 0) + (delays.length ? 1 : 0) + (photos ? 1 : 0);

  // Keys move from moment to moment; a pointer drags freely and settles on the nearest moment when let go.
  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const fwd = ["ArrowRight", "ArrowUp", "PageUp"].includes(e.key), back = ["ArrowLeft", "ArrowDown", "PageDown"].includes(e.key);
    if (fwd || back || e.key === "Home" || e.key === "End") {
      e.preventDefault();
      if (e.key === "Home") setT(MIN);
      else if (e.key === "End") setT(MAX);
      else setT(fwd ? stops.find((d) => d > t) ?? MAX : [...stops].reverse().find((d) => d < t) ?? MIN);
    }
  };
  const settle = () => setT((v) => nearest(v, stops));

  return (
    <div className="la-day">
      <div className="la-day-draw">
        <div className="la-elev-box">
          <Elevation t={t} sun={sun} stop={stop} />
          <p className="la-el-riser" data-on={failed ? "" : undefined} aria-hidden="true">{hhmm(TEST_FAIL.at)} Test failed,<br />level 3 riser</p>
          <dl className="la-wbox" aria-label="Weather box">
            <div><dt>Time</dt><dd>{hhmm(t)}</dd></div>
            <div>
              <dt>Weather</dt>
              <dd>{stopped ? <>Strong wind<svg className="la-wind" data-on="" viewBox="0 0 24 12" aria-hidden="true"><path d="M1 6h20M16 1.5L21.5 6 16 10.5M3 6l-2-3M7 6l-2-3" /></svg></> : stop && t >= stop.to ? `Wind eased ${hhmm(stop.to)}` : "Clear"}</dd>
            </div>
            <div><dt>Sun</dt><dd>{t < sun.rise ? `Rises ${hhmm(sun.rise)}` : t >= sun.set ? "Below horizon" : `${Math.max(1, Math.round(p.el))}° up`}</dd></div>
            <div><dt>Sunset</dt><dd>{hhmm(sun.set)}</dd></div>
          </dl>
        </div>

        <p className="la-day-cap" aria-live="polite">{now.text}</p>

        <div className="la-slider">
          <input
            type="range" min={MIN} max={MAX} step={1} value={t}
            aria-label="Time of day on site"
            aria-valuetext={`${hhmm(t)}. ${now.text.replace(/^\d\d:\d\d\. /, "")}`}
            onChange={(e) => setT(Number(e.target.value))}
            onPointerUp={settle}
            onTouchEnd={settle}
            onKeyDown={onKey}
          />
          <div className="la-slider-rail" aria-hidden="true">
            {stop && <i className="la-slider-stop" style={{ left: `${pct(stop.from)}%`, width: `${pct(stop.to) - pct(stop.from)}%` }} />}
            {stops.filter((d) => d > MIN).map((d) => <b key={d} style={{ left: `${pct(d)}%` }} data-on={t >= d ? "" : undefined} />)}
          </div>
          <div className="la-slider-ticks" aria-hidden="true">
            {TICKS.map((d) => <span key={d} style={{ left: `${pct(d)}%` }} data-end={d === MAX ? "" : undefined}>{hhmm(d)}</span>)}
          </div>
        </div>

        {/* Phones: the report sits below the fold, so the line just written is pinned under the slider. */}
        <div className="la-day-strip" aria-hidden="true" data-sent={sent ? "" : undefined}>
          <span className="la-ds-time">{hhmm(t)}</span>
          <p key={latest.key}><b>{latest.label}</b>{latest.text}</p>
          <span className="la-ds-state">{sent ? `Sent ${SENT}` : `${filled} of 7 filled in`}</span>
        </div>
        <p className="la-el-src">Sun for New Cairo (30.03 N, 31.47 E) on {dateShort}, from NOAA&apos;s solar position equations with standard refraction: up {hhmm(sun.rise)}, down {hhmm(sun.set)}.</p>
      </div>

      <div className="la-phone" role="img" aria-label={`Sample day at Tower B: the site engineer's phone at ${hhmm(t)}. ${filled} of 7 parts filled in${sent ? `, sent at ${SENT}` : ""}.`} data-nosnippet="">
        <div className="la-scr">
          <div className="la-pbar"><b>{hhmm(t)}</b><span>Sample</span></div>
          <div className="la-ph-h">
            <div><b>Tower B, New Cairo</b><span>{dateShort}</span></div>
            {sent && <Seal className="la-day-seal" />}
          </div>
          <dl className="la-ph-rows" data-open={opened ? "" : undefined}>
            <div data-empty={!opened ? "" : undefined}><dt>Weather</dt><dd key={windIn ? "w2" : opened ? "w1" : "w0"}>{!opened ? `Opens at ${hhmm(OPEN)}` : windIn ? `Clear; strong wind from ${hhmm(stop!.from)}.` : "Clear."}</dd></div>
            <div data-empty={!people ? "" : undefined}><dt>Manpower</dt><dd key={String(people)}>{people ? `${onSite(r)} on site` : "Not filled in yet"}</dd></div>
            <div data-empty={!people ? "" : undefined}><dt>Equipment</dt><dd key={String(people)}>{people ? (eq.length ? eq.join(" · ") : "No machines on site") : "Not filled in yet"}</dd></div>
            <div data-empty={!delays.length ? "" : undefined} className="la-ph-tall">
              <dt>Delays</dt>
              <dd key={delays.join("|") || "d0"}>
                {delays.length ? delays[0] : "Not filled in yet"}
                {delays[1] && <span>{delays[1]}</span>}
              </dd>
            </div>
            <div data-empty={!sent ? "" : undefined}><dt>Work done</dt><dd key={String(sent)}>{sent ? (wk[0] ?? "Nothing recorded") : "Not filled in yet"}{sent && wk.length > 1 && <span>{wk.slice(1).join(" · ")}</span>}</dd></div>
            <div data-empty={photos === 0 ? "" : undefined}><dt>Photos</dt><dd key={photos}>{photos ? photos : "Not filled in yet"}</dd></div>
            <div data-empty={!sent ? "" : undefined}><dt>Tomorrow</dt><dd key={String(sent)}>{sent ? tomorrowLine(r) : "Not filled in yet"}</dd></div>
          </dl>
          <div className="la-ph-send" data-sent={sent ? "" : undefined}>
            {sent ? <p>Report sent. {SENT}</p> : <span className="la-ph-btn">Send as {ENGINEER}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
