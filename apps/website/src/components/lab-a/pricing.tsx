"use client";

import { useState } from "react";

// Pricing's one control: a sites stepper in the DialKit style (B3). The price is not set yet, so the stepper drives
// the site count only and the worked example says "times the site price", never a made-up number or a bracket.
export function SitesStepper() {
  const [n, setN] = useState(5);
  return (
    <div className="la-sites">
      <div className="la-sites-top">
        <label htmlFor="la-sites">Sites</label>
        <output htmlFor="la-sites">{n}</output>
      </div>
      <div className="la-sites-track">
        <input id="la-sites" type="range" min={1} max={20} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} aria-valuetext={`${n} ${n === 1 ? "site" : "sites"}`} />
        <div className="la-sites-ticks" aria-hidden="true">{Array.from({ length: 20 }, (_, i) => <i key={i} data-on={i < n ? "" : undefined} />)}</div>
      </div>
      <p className="la-sites-ex">For {n} {n === 1 ? "site" : "sites"}: {n === 1 ? "the site price" : `${n} times the site price`} a month, before VAT.</p>
    </div>
  );
}
