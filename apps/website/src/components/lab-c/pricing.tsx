"use client";

import { useState } from "react";
import { monthName, type WallDay } from "./sample-day";
import { FACE } from "./wall";

// Pricing (COPY 9). The price is not set yet: with ?confirm the bracketed figure, the sites slider and the worked
// example show; without it the card says "Price on request" and the one billing rule is the toy instead. Two
// sample sites over the last full month on the record wall, one unit per working day (the same count as that
// month's course on the wall). Tap Villa 4 to resume or pause it, and its course fills or empties.

const FACTS = [
  ["What a site is", "One project location, like one building or one compound. Tell us how you split your work, and we will price it before the demo."],
  ["When a site is billed", "In any month when at least one report is sent from it. A paused or finished site costs nothing. Days with no report show as “No report sent” on the monthly record."],
  ["People", "No per-person fees. Engineers, foremen, PMs and owners all use it. Consultants and clients you share reports with never pay."],
  ["Tax", "In Egyptian pounds, before 14% VAT, with an e-invoice."],
  ["Term", "Monthly. No contract, no annual payment, no setup fee."],
  ["Paying", "Bank transfer or InstaPay."],
  ["Price hold", "Fixed for 12 months for our first companies."],
] as const;

const MIN = 1;
const MAX = 20;

type Month = { label: string; days: WallDay[] };

export function Pricing({ confirm, months }: { confirm: boolean; months: Month[] }) {
  const [sites, setSites] = useState(5);
  const [villa, setVilla] = useState(false);
  const pct = ((sites - MIN) / (MAX - MIN)) * 100;
  const full = months.length > 1 ? months[months.length - 2]! : months[0]!;
  const name = monthName(full.days[0]!.m);
  const n = full.days.length;
  const billed = villa ? 2 : 1;
  return (
    <>
      <div className={`lc-price ${confirm ? "" : "is-tbd"}`}>
        <div className="lc-price-figure">
          {confirm ? (
            <>
              <p className="lc-price-num">EGP [x]</p>
              <p className="lc-price-per">per site, per month</p>
              <div className="lc-slider lc-slider-sites">
                <label htmlFor="lc-sites" className="lc-slider-label">
                  <span>Sites</span>
                  <output className="lc-mono" htmlFor="lc-sites">
                    <span key={sites} className="lc-num">
                      {sites}
                    </span>
                  </output>
                </label>
                <div className="lc-slider-wrap">
                  <div className="lc-slider-track" aria-hidden="true">
                    <span className="lc-slider-fill" style={{ transform: `scaleX(${pct / 100})` }} />
                  </div>
                  <input
                    id="lc-sites"
                    type="range"
                    min={MIN}
                    max={MAX}
                    step={1}
                    value={sites}
                    aria-valuetext={`${sites} ${sites === 1 ? "site" : "sites"}`}
                    onChange={(e) => setSites(Number(e.target.value))}
                  />
                </div>
              </div>
              <p className="lc-price-example" aria-live="polite">
                For {sites} {sites === 1 ? "site" : "sites"}: EGP [{sites === 1 ? "" : sites}x] a month, before VAT.
              </p>
            </>
          ) : (
            <>
              <p className="lc-price-num lc-price-tbd">Price on request</p>
              <p className="lc-price-per">per site, per month</p>
            </>
          )}
          <p className="lc-price-founders">We price by site, the way contractors run their work. Bring the whole site team.</p>
        </div>
        <figure className="lc-price-drawing">
          <SiteCourse name="Tower B" n={n} on line={`Reports sent in ${name}. Billed.`} />
          <SiteCourse
            name="Villa 4"
            n={n}
            on={villa}
            line={villa ? `Reports sent in ${name}. Billed.` : `Paused. No reports in ${name}. Free.`}
            action={
              <button type="button" className="lc-btn lc-btn-ghost lc-btn-xs lc-press" aria-pressed={villa} onClick={() => setVilla((v) => !v)}>
                {villa ? "Pause Villa 4" : "Resume Villa 4"}
              </button>
            }
          />
          <figcaption className="lc-mono" aria-live="polite">
            Sample sites. Billed for {name}: {billed} of 2.
          </figcaption>
        </figure>
      </div>
      <dl className="lc-facts">
        {FACTS.map(([t, d]) => (
          <div key={t}>
            <dt>{t}</dt>
            <dd>{d}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

/** One site's month as a short wall: one unit per working day, two courses in running bond. */
function SiteCourse({ name, n, on, line, action }: { name: string; n: number; on: boolean; line: string; action?: React.ReactNode }) {
  const per = Math.ceil(n / 2);
  const u = 30;
  const h = u / 1.9;
  const j = 3;
  const w = per * u + (per - 1) * j + (u + j) / 2;
  const units = Array.from({ length: n }, (_, k) => {
    const r = k < per ? 1 : 0;
    const i = r === 1 ? k : k - per;
    return { x: i * (u + j) + (r === 1 ? (u + j) / 2 : 0), y: r * (h + j), k };
  });
  return (
    <div className={`lc-sitecourse ${on ? "is-on" : ""}`}>
      <div className="lc-sitecourse-head">
        <p>
          <b>{name}</b> <span className="lc-mono">sample</span>
        </p>
        {action}
      </div>
      <svg width="100%" viewBox={`-1 -1 ${w + 2} ${2 * h + j + 2}`} preserveAspectRatio="xMinYMid meet" aria-hidden="true">
        {units.map((p) => (
          <rect key={p.k} className="lc-su" x={p.x} y={p.y} width={u} height={h} rx={1.5} style={{ ["--k" as string]: p.k, ["--face" as string]: FACE }} />
        ))}
      </svg>
      <p className="lc-sitecourse-line">{line}</p>
    </div>
  );
}
