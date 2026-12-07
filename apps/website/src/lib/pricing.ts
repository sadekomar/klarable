// Klarable Field pricing: per active site per month, in EGP before 14% VAT, everyone on the site included.
// Graduated bands, like tax brackets: each site is charged at the rate of the band it falls in, so adding a
// site never lowers the total. CONFIRM: the band rates below 3,499 are a draft for Omar and Mohammed.

export const VAT_RATE = 0.14;
export const BASE_RATE = 3499;
/** The calculator's largest count; past it we talk, but the 20+ rate stays published. */
export const MAX_SITES = 20;
export const DEFAULT_SITES = 5;

export type Band = { from: number; to: number | null; rate: number };

export const BANDS: Band[] = [
  { from: 1, to: 4, rate: 3499 },
  { from: 5, to: 9, rate: 2999 },
  { from: 10, to: 19, rate: 2499 },
  { from: 20, to: null, rate: 1999 },
];

export type Line = { band: Band; sites: number; amount: number };

export type Quote = {
  sites: number;
  lines: Line[];
  subtotal: number;
  vat: number;
  total: number;
  perSite: number;
  /** Against paying the 3,499 base rate for every site. */
  saving: number;
};

export function quote(sites: number): Quote {
  const n = Math.max(1, Math.floor(sites));
  const lines: Line[] = [];
  for (const band of BANDS) {
    const top = band.to ?? Infinity;
    const count = Math.max(0, Math.min(n, top) - band.from + 1);
    if (count > 0) lines.push({ band, sites: count, amount: count * band.rate });
  }
  const subtotal = lines.reduce((s, l) => s + l.amount, 0);
  const vat = Math.round(subtotal * VAT_RATE * 100) / 100;
  return {
    sites: n,
    lines,
    subtotal,
    vat,
    total: subtotal + vat,
    perSite: Math.round(subtotal / n),
    saving: n * BASE_RATE - subtotal,
  };
}

/** The band a site count reaches. */
export function bandFor(sites: number): Band {
  return [...BANDS].reverse().find((b) => sites >= b.from) ?? (BANDS[0] as Band);
}

export function bandLabel(b: Band): string {
  return b.to === null ? `${b.from}+` : b.from === b.to ? `${b.from}` : `${b.from} to ${b.to}`;
}

const egp = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const egp2 = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** 25,992 */
export const fmt = (n: number) => egp.format(n);
/** 3,638.88 */
export const fmt2 = (n: number) => egp2.format(n);
