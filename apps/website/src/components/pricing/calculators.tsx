"use client";

import { useId, useState } from "react";
import NumberFlow from "@number-flow/react";
import { PRICING } from "@/lib/copy";
import { BANDS, DEFAULT_SITES, MAX_SITES, bandFor, bandLabel, fmt, quote } from "@/lib/pricing";

// Three ways to show the same graduated per-site price. Each is one control (the number of active sites)
// and the answer, updated as it changes. Totals come from lib/pricing.ts, never from the markup.
// Changing amounts roll digit by digit with NumberFlow; it stays still for anyone who asks for reduced motion.

const whole = { maximumFractionDigits: 0 } as const;
const cents = { minimumFractionDigits: 2, maximumFractionDigits: 2 } as const;

/** An amount that rolls to its new value. Formatted like fmt() and fmt2(), in en-US digits. */
function Num({ n, decimals = false }: { n: number; decimals?: boolean }) {
  return <NumberFlow value={n} locales="en-US" format={decimals ? cents : whole} willChange />;
}

const siteWord = (n: number) => (n === 1 ? "site" : "sites");
const countLabel = (n: number) => (n >= MAX_SITES ? `${MAX_SITES}+` : `${n}`);

function useSites() {
  const [sites, setSites] = useState(DEFAULT_SITES);
  const set = (n: number) => setSites(Math.min(MAX_SITES, Math.max(1, Math.round(n) || 1)));
  return [sites, set] as const;
}

/** − 5 sites + : big targets for a thumb, a real number field for a keyboard. */
function Stepper({ sites, set, id }: { sites: number; set: (n: number) => void; id: string }) {
  const btn =
    "k-press inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-border-input bg-surface text-h3 text-text transition-colors duration-(--duration-quick) ease-set hover:bg-ground-2 disabled:opacity-40 disabled:hover:bg-surface";
  return (
    <div className="flex items-center gap-3">
      <button type="button" className={btn} onClick={() => set(sites - 1)} disabled={sites <= 1} aria-label="One site fewer">
        −
      </button>
      <label htmlFor={id} className="flex items-baseline gap-2">
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={1}
          max={MAX_SITES}
          value={sites}
          onChange={(e) => set(Number(e.target.value))}
          className="w-[2.2ch] bg-transparent text-center font-display text-h1 tabular-nums [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
          aria-label={PRICING.sitesLabel}
        />
        <span className="text-lead text-text-2">
          {sites >= MAX_SITES ? "or more sites" : siteWord(sites)}
        </span>
      </label>
      <button type="button" className={btn} onClick={() => set(sites + 1)} disabled={sites >= MAX_SITES} aria-label="One site more">
        +
      </button>
    </div>
  );
}

function Money({ n, className = "" }: { n: number; className?: string }) {
  return (
    <bdi className={`whitespace-nowrap tabular-nums ${className}`}>
      <span className="me-[0.25em] text-[0.55em] font-medium tracking-normal text-text-2">EGP</span>
      <Num n={n} />
    </bdi>
  );
}

function Notes() {
  return (
    <div className="flex flex-col gap-1 text-ui text-text-2">
      <p>{PRICING.rule}</p>
      <p>{PRICING.vat}</p>
    </div>
  );
}

function FreeMonth() {
  return (
    <p className="text-ui-lg font-medium text-text">{PRICING.freeMonth}</p>
  );
}

const card = "rounded-xl border border-line bg-surface p-6 sm:p-8";

/* A · Slider: the range for a quick feel, the stepper for the exact count, the total as the answer. */
export function SliderCalculator() {
  const [sites, set] = useSites();
  const q = quote(sites);
  const id = useId();
  const pct = ((sites - 1) / (MAX_SITES - 1)) * 100;
  return (
    <div className={`${card} grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12`}>
      <div className="flex flex-col gap-6">
        <h2 className="font-display text-h3">{PRICING.calcHeading}</h2>
        <Stepper sites={sites} set={set} id={id} />
        <div className="flex flex-col gap-2">
          <input
            type="range"
            min={1}
            max={MAX_SITES}
            step={1}
            value={sites}
            onChange={(e) => set(Number(e.target.value))}
            aria-label={PRICING.sitesLabel}
            aria-valuetext={`${countLabel(sites)} ${siteWord(sites)}, EGP ${fmt(q.subtotal)} a month`}
            className="k-range w-full"
            style={{ "--k-fill": `${pct}%` } as React.CSSProperties}
          />
          <div className="relative mx-[14px] h-5 text-ui-sm text-text-3 tabular-nums" aria-hidden>
            {BANDS.map((b) => (
              <span key={b.from} className="absolute -translate-x-1/2" style={{ left: `${((b.from - 1) / (MAX_SITES - 1)) * 100}%` }}>
                {b.to === null ? `${b.from}+` : b.from}
              </span>
            ))}
          </div>
        </div>
        <dl className="flex flex-col border-t border-line text-ui">
          {BANDS.map((b) => (
            <div key={b.from} className="flex justify-between gap-4 border-b border-line py-2">
              <dt className="text-text-2">Sites {bandLabel(b)}</dt>
              <dd className="tabular-nums">EGP {fmt(b.rate)} each</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="flex flex-col justify-between gap-6 rounded-xl bg-ground-2 p-6">
        <div className="flex flex-col gap-2" aria-live="polite">
          <p className="text-ui text-text-2">Each month{sites >= MAX_SITES ? `, for ${MAX_SITES} sites` : ""}</p>
          <p className="font-display text-display leading-none">
            <Money n={q.subtotal} />
          </p>
          {sites >= MAX_SITES ? <p className="text-ui-lg text-text">{PRICING.bigSites}</p> : null}
          <p className="text-ui-lg text-text-2">
            <span className="font-medium text-text tabular-nums">EGP <Num n={q.perSite} /></span> {PRICING.perSite}
          </p>
        </div>
        <Notes />
        <FreeMonth />
      </div>
    </div>
  );
}

/* B · Staircase: the bands are the page. Each step fills with the sites that fall in it. */
export function StaircaseCalculator() {
  const [sites, set] = useSites();
  const q = quote(sites);
  const id = useId();
  return (
    <div className={`${card} flex flex-col gap-8`}>
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-4">
          <h2 className="font-display text-h3">{PRICING.calcHeading}</h2>
          <Stepper sites={sites} set={set} id={id} />
        </div>
        <div className="flex flex-col gap-1 sm:items-end" aria-live="polite">
          <p className="font-display text-h1 leading-none">
            <Money n={q.subtotal} />
          </p>
          <p className="text-ui text-text-2">
            a month · EGP <Num n={q.perSite} /> {PRICING.perSite}
          </p>
          {sites >= MAX_SITES ? <p className="text-ui text-text">{PRICING.bigSites}</p> : null}
        </div>
      </div>
      <ol className="flex flex-col gap-2" aria-label="Price per site by band">
        {BANDS.map((b, i) => {
          const line = q.lines.find((l) => l.band === b);
          const size = b.to === null ? 1 : b.to - b.from + 1;
          const filled = line?.sites ?? 0;
          const current = bandFor(sites) === b;
          return (
            <li
              key={b.from}
              style={{ marginInlineStart: `calc(${i} * clamp(0.5rem, 4vw, 3rem))` }}
              className={`grid grid-cols-[1fr_auto] items-center gap-4 rounded-xl sm:grid-cols-[7.5rem_1fr_auto] border p-4 transition-colors duration-(--duration-base) ease-set ${current ? "border-text bg-ground-2" : filled ? "border-line bg-surface" : "border-dashed border-line bg-surface text-text-3"}`}
            >
              <span className="text-ui-lg tabular-nums">
                {bandLabel(b)} <span className="text-text-2">{b.to === 1 ? "site" : "sites"}</span>
              </span>
              <span className="hidden flex-wrap gap-1 sm:flex" aria-hidden>
                {Array.from({ length: Math.min(size, 10) }, (_, k) => (
                  <span
                    key={k}
                    className={`h-6 w-4 rounded-xs transition-colors duration-(--duration-base) ease-set ${k < filled ? "bg-text" : "bg-ground-2"}`}
                  />
                ))}
              </span>
              <span className="text-end">
                <span className="block font-medium tabular-nums">EGP {fmt(b.rate)}</span>
                <span className="block text-ui-sm text-text-2 tabular-nums">
                  {filled ? (
                    <>
                      <Num n={filled} /> × {fmt(b.rate)} = <Num n={filled * b.rate} />
                    </>
                  ) : (
                    "per site"
                  )}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
      <div className="flex flex-col justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
        <Notes />
        <FreeMonth />
      </div>
    </div>
  );
}

/* C · Invoice: exactly what finance receives, line by line, VAT included. */
export function InvoiceCalculator() {
  const [sites, set] = useSites();
  const q = quote(sites);
  const id = useId();
  const t = PRICING.invoice;
  const row = "grid grid-cols-[1fr_auto] gap-4 py-2";
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-12">
      <div className="flex flex-col gap-6 lg:pt-8">
        <h2 className="font-display text-h3">{PRICING.calcHeading}</h2>
        <Stepper sites={sites} set={set} id={id} />
        <p className="max-w-[40ch] text-body text-text-2">{PRICING.autoDiscount}</p>
        <Notes />
      </div>
      <figure className="relative rounded-[2px] border border-line bg-surface p-6 text-ui shadow-md sm:p-8" aria-live="polite">
        <figcaption className="flex items-start justify-between gap-4 border-b border-line pb-4 ">
          <span className="flex flex-col">
            <span className="text-ui-lg font-medium text-text">Klarable Field</span>
            <span className="text-ui text-text-2">{t.title}</span>
          </span>
          <span className="text-ui-sm text-text-3">{t.preview}</span>
        </figcaption>
        <div className="divide-y divide-line">
          <div className="py-2">
            {q.lines.map((l) => (
              <div key={l.band.from} className={row}>
                <span className="text-text-2">
                  {t.sites} {l.sites === 1 ? l.band.from : `${l.band.from} to ${l.band.from + l.sites - 1}`}
                  <span className="ms-2 text-text-3">
                    {l.sites} × {fmt(l.band.rate)}
                  </span>
                </span>
                <span className="text-end tabular-nums"><Num n={l.amount} decimals /></span>
              </div>
            ))}
          </div>
          <div className="py-2">
            <div className={row}>
              <span className="text-text-2">{t.subtotal}</span>
              <span className="text-end tabular-nums"><Num n={q.subtotal} decimals /></span>
            </div>
            <div className={row}>
              <span className="text-text-2">{t.vat}</span>
              <span className="text-end tabular-nums"><Num n={q.vat} decimals /></span>
            </div>
          </div>
          <div className={`${row} items-baseline py-4 `}>
            <span className="text-ui-lg font-medium">{t.total}</span>
            <span className="text-end font-display text-h2 tabular-nums">EGP <Num n={q.total} decimals /></span>
          </div>
          <div className="flex flex-col gap-1 pt-4 ">
            <div className={`${row} rounded-lg bg-ground-2 px-3 text-text`}>
              <span className="font-medium">{t.firstMonth}</span>
              <span className="text-end font-medium">{t.firstMonthValue}</span>
            </div>
            <p className="px-3 text-ui-sm text-text-2">{t.users}</p>
          </div>
        </div>
      </figure>
    </div>
  );
}
