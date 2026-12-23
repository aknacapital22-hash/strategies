// Minimum investment for each basket, worked out from its own stocks and never above ₹2 lakh.
//
// The smallest amount that buys at least one share of every stock at its target weight is the largest of
// (share price / weight) across the basket. A small cushion covers price moves and the calculator's cash buffer,
// then it is rounded up to the next ₹5,000 so it reads cleanly.
import results from "../engine/out/results.json";
import { MAX_MINIMUM_INVESTMENT } from "./pricing";
import type { Currency } from "./plain";

type Row = { symbol: string; weight: number; price: number | null };

export const MIN_CUSHION = 0.02; // 2% for price moves
export const MIN_STEP = 5000;

/** The exact amount needed to hold one share of every priced stock at its weight, before rounding. */
export function exactMinimum(rows: Row[]): number | null {
  const sum = rows.reduce((a, r) => a + r.weight, 0);
  const need = rows.filter((r) => r.price && r.weight > 0).map((r) => ((r.price as number) * sum) / r.weight);
  return need.length ? Math.max(...need) / (1 - MIN_CUSHION) : null;
}

export const roundUp = (n: number, step = MIN_STEP) => Math.ceil(n / step) * step;

/** "₹95K", "₹1.2L", "₹2L": a short label for cards and tables. */
export function shortLabel(n: number, cur: Currency = "INR"): string {
  if (cur === "USD") return `$${n.toLocaleString("en-US")}`;
  if (n >= 100000) return `₹${parseFloat((n / 100000).toFixed(2))}L`;
  return `₹${Math.round(n / 1000)}K`;
}

/** "₹1,20,000": the full amount for sentences. */
export const fullLabel = (n: number, cur: Currency = "INR") => (cur === "USD" ? `$${n.toLocaleString("en-US")}` : "₹" + n.toLocaleString("en-IN"));

/**
 * Baskets bought in a US account, in dollars, where shares can usually be bought in parts. The whole-share rule above
 * would call for far more than $1,000 (one US share at a 4% weight), so these have a stated minimum instead. It keeps
 * the smallest position (a stock at 5.3% to 10%) at about $53 to $100. Change it here.
 */
const FIXED_MINIMUMS: Record<string, { amount: number; currency: Currency }> = { "us-momentum-15": { amount: 1000, currency: "USD" }, "atlas-us": { amount: 1000, currency: "USD" }, "us-ai-semiconductors-10": { amount: 1000, currency: "USD" } };

/** The currency a basket is run and shown in. */
export const currencyOf = (slug: string): Currency => FIXED_MINIMUMS[slug]?.currency ?? "INR";

const table = Object.fromEntries(
  Object.entries(results as unknown as Record<string, { portfolio: Row[] }>).map(([slug, v]) => {
    const fixed = FIXED_MINIMUMS[slug]?.amount;
    const exact = fixed ?? exactMinimum(v.portfolio);
    const rounded = fixed ?? (exact === null ? MAX_MINIMUM_INVESTMENT : roundUp(exact as number));
    return [slug, { exact, rounded, amount: fixed ?? Math.min(rounded, MAX_MINIMUM_INVESTMENT), exceedsCap: fixed === undefined && rounded > MAX_MINIMUM_INVESTMENT }];
  }),
);

/** The minimum for a basket: its calculated amount, capped at ₹2 lakh. */
export const minimumFor = (slug: string): number => table[slug]?.amount ?? MAX_MINIMUM_INVESTMENT;

/** Baskets whose calculated minimum is above the cap. Should always be empty (a test checks it). */
export const overCap = () => Object.entries(table).filter(([, t]) => t.exceedsCap).map(([slug]) => slug);

export const allMinimums = () => Object.values(table).map((t) => t.amount);
