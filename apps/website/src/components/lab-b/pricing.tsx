"use client";

import { useState } from "react";

const MAXN = 20;

/**
 * The worked example with a sites slider (B3 slider style). As the count changes, that many site blocks stand in a
 * row, so "per site, everyone included" is something you see. The price is still unset in COPY.md, so the amount
 * shows as an empty slot rather than a guessed number.
 */
export function SitesSlider() {
  const [n, setN] = useState(5);
  const pct = ((n - 1) / (MAXN - 1)) * 100;
  const text = `${n} ${n === 1 ? "site" : "sites"}: EGP [${n === 1 ? "x" : `${n}x`}] a month, before VAT`;
  return (
    <div className="lb-sites">
      <p className="lb-sites-out" aria-hidden="true">
        <span className="k">
          For <b>{String(n).padStart(2, " ")}</b> {n === 1 ? "site" : "sites"}
        </span>
        <span className="v">
          EGP <span className="slotv">{n === 1 ? "x" : `${n} × x`}</span> a month, before VAT
        </span>
      </p>
      <div className="lb-sites-row" aria-hidden="true">
        {Array.from({ length: MAXN }, (_, i) => (
          <i key={i} data-on={i < n} />
        ))}
      </div>
      <div className="slider">
        <div className="rail">
          <div className="base" />
          <div className="fill" style={{ width: `${pct}%` }} />
          <input
            type="range"
            min={1}
            max={MAXN}
            step={1}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            aria-label="Number of sites"
            aria-valuetext={text}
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
