import raw from "./strategies.json";

// Model, back tested strategy data, rebuilt from the engine by engine/site_data.py.
export type PastTrade = { symbol: string; bought: string; sold: string; change: number; days: number };

export type Strategy = {
  slug: string;
  name: string;
  /** What the basket is run and shown in. Missing means rupees. */
  currency?: Currency;
  kind: string;
  risk: string;
  universe: string;
  /** False when past index members are not known: then no past result may be shown (the figures are empty). */
  tested: boolean;
  /** cagr, maxDd, growth, calendar, monthly, drawdowns and rolling are all before trading charges. */
  cagr: number;
  maxDd: number;
  /** The same test after estimated trading charges. Kept for checks; the website does not show it. null when not tested. */
  net: { cagr: number; maxDd: number; model: number } | null;
  minimum: string;
  /** Finished trades of the back test. The biggest gains are always shown with how many of all trades gained. */
  trades?: { count: number; gained: number; typical: number; best: PastTrade[] } | null;
  summary: string;
  backtest: string;
  growth?: { start: string; end: string; model: number; nifty: number };
  calendar: { year: string; note: string; ret: number }[];
  monthly: { y: number; m: number; r: number }[];
  drawdowns: { depth: number; when: string; days: string }[];
  rolling: { label: string; worst: number; median: number; best: number; positive: number | null; windows: number | null }[];
  holdings: { sym: string; weight: number | null; tag: string | null }[];
  sleeves: { name: string; weight: number }[];
  sectors: { name: string; weight: number }[];
  startDate: string;
  benchmark: { name: string; note: string; proxy: boolean; cagr: number; maxDd: number; growth: number; monthly: { y: number; m: number; r: number }[]; calendar: { year: string; ret: number }[] };
  rebalances: { count?: string; latest?: string; next?: string };
};

import { currencyOf, fullLabel, minimumFor, shortLabel } from "./minimum";
import type { Currency } from "./plain";
import { isOnSale } from "./offer";

// The source data lists its own minimum for each strategy. Here each basket's minimum is worked out from the
// prices and weights of its current stocks (capped at ₹2 lakh), in the field and in the sentence that quotes it.
/** The last day covered by the back tests. */
export const DATA_AS_OF = (raw as Strategy[])[0].growth!.end;

export const strategies = (raw as Strategy[]).map((s) => {
  const min = minimumFor(s.slug);
  const currency = currencyOf(s.slug);
  return {
    ...s,
    currency,
    minimum: shortLabel(min, currency),
    summary: s.summary.replace(/minimum about [₹$][0-9,]+( \(as of [^)]*\))?/, `minimum investment ${fullLabel(min, currency)}`),
  };
});

/** The baskets listed and sold. `strategies` also has the ones kept only for people who already have a plan. */
export const forSale = strategies.filter((s) => isOnSale(s.slug));

/** Lowest and highest minimum across the baskets on sale, for headings. */
export const minimumRange = () => {
  const all = forSale.filter((s) => s.currency !== "USD").map((s) => minimumFor(s.slug)); // rupee baskets only
  return { low: Math.min(...all), high: Math.max(...all) };
};

export { growthSeries } from "./growth";

export const pct = (n: number, d = 1) => `${n > 0 ? "+" : n < 0 ? "−" : ""}${Math.abs(n).toFixed(d)}%`;
