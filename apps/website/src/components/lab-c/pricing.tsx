"use client";

import { useState } from "react";
import { FACE } from "./wall";

// Pricing (COPY 9) with the sites stepper (DIRECTIONS B6 C7, styled like the B3 slider). The price is not set, so
// every figure stays a bracketed placeholder; the stepper only changes the site count in the worked example.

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

export function Pricing() {
  const [sites, setSites] = useState(5);
  const pct = ((sites - MIN) / (MAX - MIN)) * 100;
  return (
    <>
      <div className="lc-price">
        <div className="lc-price-figure">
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
          <p className="lc-price-founders">We price by site, the way contractors run their work. Bring the whole site team.</p>
        </div>
        <figure className="lc-price-drawing" aria-label="Two sample sites: Tower B sent reports this month and is billed; Villa 4 is paused, sent none, and is free.">
          <SiteCourse name="Tower B · sample" line="Reports sent this month. Billed." filled />
          <SiteCourse name="Villa 4 · sample · paused" line="No reports this month. Free." />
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

function SiteCourse({ name, line, filled = false }: { name: string; line: string; filled?: boolean }) {
  const u = 30;
  const h = u / 1.9;
  const j = 2.5;
  const n = 12;
  const w = n * u + (n - 1) * j;
  return (
    <div className="lc-sitecourse" aria-hidden="true">
      <p className="lc-mono">{name}</p>
      <svg width="100%" viewBox={`-1 -1 ${w + 2} ${h + 2}`} preserveAspectRatio="xMinYMid meet">
        {Array.from({ length: n }, (_, k) =>
          filled ? (
            <rect key={k} x={k * (u + j)} y={0} width={u} height={h} rx={1.5} fill={FACE} />
          ) : (
            <rect key={k} x={k * (u + j)} y={0} width={u} height={h} rx={1.5} fill="none" stroke="#a0a8b7" strokeDasharray="3 3" />
          ),
        )}
      </svg>
      <p className="lc-sitecourse-line">{line}</p>
    </div>
  );
}
