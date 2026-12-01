import type { Strategy } from "@/lib/strategies";
import { dateIN } from "@/lib/pricing";
import { pct } from "@/lib/strategies";

/** The biggest gains of the test, always with how many of all the trades gained, so they are not read as usual. */
export default function PastTrades({ trades }: { trades: NonNullable<Strategy["trades"]> }) {
  const share = Math.round((trades.gained / trades.count) * 100);
  return (
    <section id="trades" className="scroll-mt-32 pt-14" data-trades>
      <h2 className="h2 !text-[clamp(1.5rem,2.8vw,2rem)]">🚀 Biggest winners in the test</h2>
      <p className="num mt-2 max-w-3xl text-pmuted" data-trade-count>
        These are the {trades.best.length} biggest gains we can name. <b className="text-ptext">Out of {trades.count} finished share trades, {trades.gained} gained ({share}%)</b>;
        the rest did not. The middle trade {trades.typical >= 0 ? "gained" : "lost"} {Math.abs(trades.typical).toFixed(1)}%.
      </p>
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
