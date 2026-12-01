import type { Strategy } from "@/lib/strategies";
import { dateIN } from "@/lib/pricing";
import { pct } from "@/lib/strategies";

/** The biggest gains of the back test. The note under them, saying what they are and are not, must stay with them. */
export default function PastTrades({ trades }: { trades: NonNullable<Strategy["trades"]> }) {
  return (
    <section id="trades" className="scroll-mt-32 pt-14" data-trades>
      <h2 className="h2 !text-[clamp(1.5rem,2.8vw,2rem)]">🚀 Biggest winners</h2>
      <ol className="mt-5 grid gap-4 md:grid-cols-3">
        {trades.best.map((t) => (
          <li key={`${t.symbol}-${t.bought}`} className="card p-5">
            <p className="font-bold">{t.symbol}</p>
            <p className="num up mt-2 text-4xl font-extrabold">{pct(t.change, 0)}</p>
            <p className="num mt-2 text-xs text-pmuted">{dateIN(t.bought)} to {dateIN(t.sold)} · {t.days} days</p>
          </li>
        ))}
      </ol>
      <p className="mt-3 max-w-3xl text-xs leading-relaxed text-pmuted">
        Not real trades: no money was used. Each figure is one share&apos;s price change before charges and tax, from when the test added it to when it removed
        it. It is not the basket&apos;s return, as each share was only part of the basket. These are unusual results, and many trades lost money. We name only
        trades that ended at least 90 days ago, and no share in the list now. A few with unusual one day price jumps are left out.
      </p>
    </section>
  );
}
