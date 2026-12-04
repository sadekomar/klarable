"use client";

import { useState } from "react";
import { monthName, type WallDay } from "./sample-day";

// Pricing (COPY 9). The price is not set yet: with ?confirm the bracketed figure, the sites slider and the worked
// example show; without it the card says "Price on request" at body size and the billing rule leads, as a small
// sample invoice for the last full month on the record wall. Resume Villa 4 and its line and the total recount.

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
    <div className="lc-split lc-price">
      <dl className="lc-facts">
        {FACTS.map(([t, d]) => (
          <div key={t}>
            <dt>{t}</dt>
            <dd>{d}</dd>
          </div>
        ))}
      </dl>
      <div className="lc-card lc-price-card">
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
          <p className="lc-price-line">
            <b>Price on request</b>, per site, per month.
          </p>
        )}
        <figure className="lc-invoice">
          <div className="lc-invoice-head">
            <b>{name} bill</b>
            <span className="lc-mono">Sample sites</span>
          </div>
          <table>
            <tbody>
              <tr>
                <th scope="row">Tower B</th>
                <td>{n} reports sent</td>
                <td className="lc-mono">1 site</td>
              </tr>
              <tr className={villa ? "" : "is-off"}>
                <th scope="row">Villa 4</th>
                <td>{villa ? `${n} reports sent` : "Paused, no reports"}</td>
                <td className="lc-mono">
                  <span key={String(villa)} className="lc-num">
                    {villa ? "1 site" : "0"}
                  </span>
                </td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Billed</th>
                <td />
                <td className="lc-mono" aria-live="polite">
                  <span key={billed} className="lc-num">
                    {billed} {billed === 1 ? "site" : "sites"}
                  </span>
                </td>
              </tr>
            </tfoot>
          </table>
          <button type="button" className="lc-btn lc-btn-ghost lc-btn-xs lc-press" aria-pressed={villa} onClick={() => setVilla((v) => !v)}>
            {villa ? "Pause Villa 4" : "Resume Villa 4"}
          </button>
        </figure>
        <p className="lc-price-founders">We price by site, the way contractors run their work. Bring the whole site team.</p>
      </div>
    </div>
  );
}
