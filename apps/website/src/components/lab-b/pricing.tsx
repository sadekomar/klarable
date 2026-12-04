"use client";

import { useState } from "react";

/** The worked example with a sites slider (B3 slider style). The price is still a bracket in COPY.md, so it stays one. */
export function SitesSlider() {
  const [n, setN] = useState(5);
  const pct = ((n - 1) / 19) * 100;
  return (
    <div className="lb-sites">
      <p className="lb-sites-out" aria-hidden="true">
        For {n} {n === 1 ? "site" : "sites"}: EGP [{n === 1 ? "x" : `${n}x`}] a month, before VAT.
      </p>
      <div className="slider">
        <div className="rail">
          <div className="base" />
          <div className="fill" style={{ width: `${pct}%` }} />
          <input
            type="range"
            min={1}
            max={20}
            step={1}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            aria-label="Number of sites"
            aria-valuetext={`${n} ${n === 1 ? "site" : "sites"}: EGP [${n === 1 ? "x" : `${n}x`}] a month, before VAT`}
          />
        </div>
        <div className="scale" aria-hidden="true">
          <span style={{ left: 0 }}>1 site</span>
          <span style={{ left: "100%" }}>20 sites</span>
        </div>
      </div>
    </div>
  );
}
