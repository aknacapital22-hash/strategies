import Link from "next/link";
import type { ReactNode } from "react";
import { SparkSvg } from "./Sparkline";
import NextRebalance from "./NextRebalance";
import { NOT_SHOWN, baseLabel, duration, kindWord, money, riskWord, type Currency } from "@/lib/plain";

/** Only the fields a card shows, so the full strategy data never ships to the browser. */
export type CardData = { slug: string; name: string; currency: Currency; kind: string; risk: string; about: string; minimum: string; spark: string; tested: boolean; value: number; start: string; end: string; bmName: string; bmValue: number; every: string; nextIso: string; weeks: number };

/** One basket, told the simple way: what ₹1 lakh (or $1,000 for US baskets) would have become, next to the index over the same time. */
export default function BasketCard({ s, extra, level = "h3" }: { s: CardData; extra?: ReactNode; level?: "h2" | "h3" }) {
  const Title = level;
  return (
    <Link href={`/strategies/${s.slug}`} className="card card-link flex flex-col p-5" data-card={s.slug}>
      <span className="chip w-fit">{kindWord(s.kind)}</span>
      <Title className="mt-3 text-xl font-bold">{s.name}</Title>
      <p className="mt-1 text-sm text-pmuted">{s.about}</p>

      {s.tested ? (
        <>
          <div className="mt-4 rounded-xl bg-[var(--gain-ink)]/10 p-4">
            <p className="text-xs text-pmuted">{baseLabel(s.currency)} would have become</p>
            <p className="text-xs text-pmuted">Figures don&apos;t include fee</p>
            <p className="num up mt-1 text-3xl font-extrabold">{money(s.value, s.currency)}</p>
            <p className="text-xs text-pmuted">in {duration(s.start, s.end)}</p>
            <p className="num mt-2 border-t border-pline pt-2 text-xs text-pmuted">{s.bmName} gave: {money(s.bmValue, s.currency)}</p>
          </div>
          <div className="mt-3"><SparkSvg line={s.spark} /></div>
        </>
      ) : (
        <div className="mt-4 rounded-xl bg-page3 p-4" data-not-shown>
          <p className="text-sm font-bold">Past results not shown yet</p>
          <p className="mt-1 text-xs text-pmuted">{NOT_SHOWN}</p>
        </div>
      )}

      <dl className="num mt-3 grid grid-cols-2 gap-2 border-t border-pline pt-3 text-sm">
        <div><dt className="text-xs text-pmuted">Risk</dt><dd className="font-bold">{riskWord(s.risk)}</dd></div>
        <div><dt className="text-xs text-pmuted">Start with just</dt><dd className="font-bold">{s.minimum}</dd></div>
        {s.every && <div className="col-span-2" data-rebalance><dt className="text-xs text-pmuted">Rebalanced</dt><dd className="font-bold">{s.every}<span className="font-normal text-pmuted"> · next on </span><NextRebalance iso={s.nextIso} weeks={s.weeks} /></dd></div>}
      </dl>
      {extra}
      <span className="mt-auto pt-4"><span className="btn btn-primary w-full">See what&apos;s inside →</span></span>
    </Link>
  );
}
