import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DATA_AS_OF, forSale, strategies, pct } from "@/lib/strategies";
import { SELECTION_NOTE, isOnSale } from "@/lib/offer";
import { NOT_SHOWN, PAST_LISTS_NOTE, PAST_NOTE, RULES_NOTE, aboutBasket, duration, howOften, kindWord, baseLabel, money, riskWord } from "@/lib/plain";
import OpenOnJump from "@/components/OpenOnJump";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, faqPage, graph, isoDate, pageMeta, webPage } from "@/lib/seo";
import Words from "@/components/Words";
import SectionNav from "@/components/SectionNav";
import { BannerView, BarView, HeroView } from "@/components/BasketCta";
import { BasketProvider, BasketSlot } from "@/components/BasketSlots";
import { NOTIFY_LINE, dateIN } from "@/lib/pricing";
import { engine, scheduleFor } from "@/lib/engine";
import Curve from "@/components/Curve";
import NextRebalance from "@/components/NextRebalance";
import PastTrades from "@/components/PastTrades";
import { Locked } from "@/components/HoldingsGate";
import { FallBars, RiskMeter, RollingRange, YearBars } from "@/components/Bars";
import { US_BASKETS, US_PATH, isUsBasket, usFaqs } from "@/lib/usBasket";
import { bySlug } from "@/lib/blog";
import type { ReactNode } from "react";

export function generateStaticParams() {
  return forSale.map((s) => ({ slug: s.slug }));
}

/** Search title, description and address for one basket. */
function seoFor(s: (typeof strategies)[number]) {
  const us = US_BASKETS[s.slug];
  if (us) return { title: us.title, description: us.description, path: `/strategies/${s.slug}`, global: true, keywords: us.keywords };
  const kind = /basket$/i.test(s.name) ? s.name : `${s.name} Stock Basket`;
  return {
    title: `${kind}: Past Returns and Risk`,
    description: s.tested
      ? `${s.name}: ${aboutBasket(s.slug)} Back-tested growth, biggest falls and risk. Past data, not a promise.`
      : `${s.name}: ${aboutBasket(s.slug)} Risk level, starting amount and how the list is checked.`,
    path: `/strategies/${s.slug}`,
  };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = strategies.find((x) => x.slug === slug);
  if (!s || !isOnSale(s.slug)) return { title: "Basket not found", robots: { index: false } };
  return pageMeta({ ...seoFor(s), ownImage: true });
}

/** The page is built once, for visitors. A signed-in person's buttons and holdings are fetched by BasketProvider. */
const VISITOR = { kind: "none" } as const;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const tone = (n: number) => (n < 0 ? "down" : "up");

// Heat-map cell tint: colour intensity scales with the size of the move; the sign is still printed in the cell.
const heat = (r: number) => {
  const a = Math.min(0.5, Math.abs(r) / 20 + 0.06);
  return { background: `color-mix(in srgb, ${r < 0 ? "var(--loss-ink)" : "var(--gain-ink)"} ${Math.round(a * 100)}%, transparent)` };
};

const tabs = [
  ["trades", "Trades"],
  ["performance", "Growth"],
  ["numbers", "Numbers"],
  ["risk", "Risk"],
  ["holdings", "Inside"],
];

/** A "see more" box: closed until someone wants it, with everything inside. */
function More({ id, title, hint, children }: { id: string; title: string; hint: string; children: ReactNode }) {
  return (
    <details id={id} className="card mt-6 scroll-mt-32 p-5 md:p-6">
      <summary className="flex items-center justify-between gap-4">
        <span><span className="block text-lg font-bold">{title}</span><span className="mt-1 block text-sm text-pmuted">{hint}</span></span>
        <span className="plus grid h-9 w-9 shrink-0 place-items-center rounded-full border border-pline text-xl text-pmuted transition-transform" aria-hidden>+</span>
      </summary>
      <div className="mt-6 border-t border-pline pt-6">{children}</div>
    </details>
  );
}

// Cache Components: reading params must sit under a Suspense boundary. The slug set is fully known from
// generateStaticParams, so every real page is still prerendered; unknown slugs are rejected with a 404 in proxy.ts.
export default function StrategyPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="wrap min-h-[100svh] py-20 text-pmuted" aria-busy>Loading strategy…</div>}>
      <StrategyContent params={params} />
    </Suspense>
  );
}

async function StrategyContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = strategies.find((x) => x.slug === slug);
  if (!s || !isOnSale(s.slug)) notFound();
  const sched = scheduleFor(s.slug); // dates only, no stock names

  const years = [...new Set(s.monthly.map((m) => m.y))];
  const cell = (y: number, m: number) => s.monthly.find((x) => x.y === y && x.m === m)?.r;
  const grown = s.growth!;
  const model = grown.model;
  const nifty = s.benchmark.growth; // the comparison index, which the panel names
  const time = duration(grown.start, grown.end);
  const cur = s.currency ?? "INR";
  const top = Math.max(model, nifty);
  const facts: [string, string, string][] = [
    ["◎", "Risk", riskWord(s.risk)],
    [cur === "USD" ? "$" : "₹", "Start with just", s.minimum],
    ["↻", "List is checked", howOften(s.universe)],
    ["▣", "What is inside", kindWord(s.kind)],
  ];
  const others = forSale.filter((x) => x.slug !== s.slug && x.kind === s.kind && (x.currency ?? "INR") === cur).slice(0, 3);
  const seo = seoFor(s);

  return (
    <BasketProvider slug={s.slug}>
    <div>
      <JsonLd data={graph(
        { ...webPage("WebPage", seo.title, seo.description, seo.path, "global" in seo), dateModified: isoDate(DATA_AS_OF) },
        breadcrumbs(["All baskets", "/strategies"], [s.name, seo.path]),
        ...(isUsBasket(s.slug) ? [faqPage(usFaqs(s.slug))] : []),
      )} />
      <div className="wrap pt-8 md:pt-12">
        <Link href="/strategies" className="text-sm font-medium text-aink hover:underline">← All baskets</Link>
        <div className="mt-5 grid items-start gap-6 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip">{kindWord(s.kind)}</span>
            </div>
            <h1 className="h1 mt-4 !text-[clamp(2rem,4.2vw,3rem)]">{s.name}</h1>
            <p className="lead mt-3 max-w-xl">{aboutBasket(s.slug)} We pick them by fixed rules. You buy them in your own share app.</p>
          </div>

          <div className="lg:col-start-1 lg:row-start-2 max-lg:order-last">
            {sched && (
              <p className="num text-sm text-pmuted" data-schedule>
                The list is checked {howOften(s.universe)} · next on <b className="text-ptext"><NextRebalance iso={sched.next} weeks={sched.everyWeeks} /></b>
                <span className="mt-1 block text-xs">{NOTIFY_LINE}</span>
              </p>
            )}

            <div className="mt-6 grid grid-cols-2 gap-3">
              {facts.map(([ic, k, v]) => (
                <div key={k} className="card flex items-center gap-3 p-4">
                  <span className="tile tile-sm !h-9 !w-9" aria-hidden>{ic}</span>
                  <div className="min-w-0"><p className="text-xs text-pmuted">{k}</p><p className="num text-base font-extrabold leading-tight">{v}</p></div>
                </div>
              ))}
            </div>

            {/* The placeholder offers nothing, so a subscriber never sees "Subscribe" flash up while their plan loads. */}
            <div className="mt-6">
              <BasketSlot name="hero" anon={<HeroView slug={s.slug} state={VISITOR} name={s.name} />} pending={<div className="h-[4.75rem]" aria-busy />} />
            </div>
          </div>

          <div className="hero-bg relative overflow-hidden rounded-2xl p-5 md:p-7 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="grid-lines absolute inset-0" aria-hidden />
            {s.tested ? (
              <div className="relative">
                <p className="text-sm text-teal-100/90">{baseLabel(cur)} in this basket would have become</p>
                <p className="text-xs text-teal-100/70">Figures don&apos;t include fee</p>
                <p className="num gold mt-1 text-5xl font-extrabold">{money(model, cur)}</p>
                <p className="mt-1 text-sm text-teal-100/90">in {time} ({grown.start} to {grown.end})</p>
                <ul className="mt-6 space-y-4">
                  {([[s.name, model, "bg-[#fcd34d]"], [`Market (${s.benchmark.name}), same time`, nifty, "bg-white/60"]] as const).map(([label, v, tone]) => (
                    <li key={label} className="text-sm">
                      <div className="flex justify-between gap-3 text-white"><span>{label}</span><b className="num">{money(v, cur)}</b></div>
                      <div className="mt-1.5 h-3 rounded-full bg-white/15" aria-hidden><div className={`h-3 rounded-full ${tone}`} style={{ width: `${(v / top) * 100}%` }} /></div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="relative" data-not-shown>
                <p className="gold text-2xl font-extrabold">Past results not shown yet</p>
                <p className="mt-3 text-sm leading-relaxed text-white">{NOT_SHOWN}</p>
                <p className="mt-4 rounded-xl bg-white/10 p-3 text-xs leading-relaxed text-white">Share prices go up and down, and you can lose money. <Link href="/risk" className="font-semibold underline underline-offset-2">See the risks</Link></p>
              </div>
            )}
          </div>
        </div>
      </div>

      <OpenOnJump />
      <SectionNav items={(s.tested ? tabs.filter(([id]) => id !== "trades" || s.trades) : tabs.filter(([id]) => id === "holdings")) as unknown as [string, string][]} action={<BasketSlot name="bar" anon={<BarView slug={s.slug} state={VISITOR} name={s.name} />} pending={null} />} />

      <div className="wrap pb-16">
        {s.tested && (
        <>
        {s.trades && <PastTrades trades={s.trades} />}

        <section id="performance" className="scroll-mt-32 pt-14">
          <h2 className="h2 !text-[clamp(1.5rem,2.8vw,2rem)]">How {baseLabel(cur)} grew</h2>
          <p className="mt-2 max-w-3xl text-pmuted">Touch the chart to see the amount in any month. Figures don&apos;t include fee.</p>
          <div className="mt-6"><Curve s={{ name: s.name, slug: s.slug, growth: s.growth, monthly: s.monthly, benchmark: s.benchmark, currency: cur }} /></div>

          <p className="mt-10 font-semibold">Want every detail? Tap a box below.</p>
          <More id="numbers" title="All the numbers" hint="Every year and every month">
            <p className="max-w-3xl text-sm text-pmuted">Tested on old prices from {grown.start} to {grown.end}. Not a promise of future growth. {PAST_LISTS_NOTE}</p>

            <h3 className="mt-8 text-xl font-semibold">{s.name} against {s.benchmark.name}</h3>
            <p className="mt-2 max-w-3xl text-sm text-pmuted">Same dates for both, from {s.startDate}.{s.benchmark.note ? ` ${s.benchmark.note}` : ""}</p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-pline">
              <table className="num w-full min-w-[520px] text-sm">
                <caption className="sr-only">Basket compared with its index</caption>
                <thead>
                  <tr className="text-left text-pmuted">
                    <th scope="col" className="p-3 font-medium">Measure</th>
                    <th scope="col" className="p-3 font-medium">{s.name}</th>
                    <th scope="col" className="p-3 font-medium">{s.benchmark.name}</th>
                  </tr>
                </thead>
                <tbody>
                  {([
                    ["Growth each year (average)", s.cagr, s.benchmark.cagr],
                    ["Biggest fall", s.maxDd, s.benchmark.maxDd],
                  ] as const).map(([k, basket, index]) => (
                    <tr key={k} className="border-t border-pline">
                      <th scope="row" className="p-3 text-left font-medium">{k}</th>
                      <td className={`p-3 font-semibold ${tone(basket)}`}>{pct(basket, 1)}</td>
                      <td className={`p-3 ${tone(index)}`}>{pct(index, 1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-10 text-xl font-semibold">Growth in each year</h3>
            <div className="mt-4"><YearBars name={s.name} bmName={s.benchmark.name} rows={s.calendar.map((c) => ({ label: `${c.year}${c.note ? " *" : ""}`, a: c.ret, b: s.benchmark.calendar.find((x) => x.year === c.year)?.ret ?? 0 }))} /></div>
            {s.calendar.some((c) => c.note) && <p className="mt-2 text-xs text-pmuted">* part year: {s.calendar.filter((c) => c.note).map((c) => `${c.year} ${c.note}`).join(", ")}.</p>}

            <h3 className="mt-10 text-xl font-semibold">Growth in each month (%)</h3>
            <div className="mt-4 overflow-x-auto rounded-xl border border-pline">
              <table className="num w-full min-w-[760px] border-separate border-spacing-1 p-2 text-center text-xs">
                <caption className="sr-only">Monthly past-data returns by year</caption>
                <thead>
                  <tr className="text-pmuted">
                    <th className="p-2 text-left font-medium">Year</th>
                    {MONTHS.map((m) => <th key={m} className="p-2 font-medium">{m}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {years.map((y) => (
                    <tr key={y}>
                      <th scope="row" className="p-2 text-left font-semibold">{y}</th>
                      {MONTHS.map((_, i) => {
                        const r = cell(y, i + 1);
                        return (
                          <td key={i} className="rounded-md p-2 font-medium" style={r === undefined ? undefined : heat(r)}>
                            {r === undefined ? "" : r.toFixed(1)}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </More>
        </section>

        <More id="risk" title="Good to know: when it fell" hint="Please read before you put in money">
          <p className="max-w-3xl text-sm text-pmuted">Share prices go up and down. These were the hardest times in our test. A future fall can be bigger.</p>
          <div className="mt-5 max-w-md rounded-xl bg-[#0f766e] p-4 text-white">
            <p className="mb-2 text-xs text-teal-100/90">Risk level</p>
            <RiskMeter risk={s.risk} />
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold">Biggest falls</h3>
              <p className="mt-1 text-xs text-pmuted">From a high point to the lowest point after it.</p>
              <div className="mt-4"><FallBars rows={s.drawdowns} /></div>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Does the start day matter?</h3>
              <p className="mt-1 text-xs text-pmuted">We checked every possible start day. Here are the worst, middle and best results.</p>
              <div className="mt-4"><RollingRange rows={s.rolling} /></div>
            </div>
          </div>
        </More>

        </>
        )}

        <Words className="mt-6" />

        <section id="holdings" className="scroll-mt-32 pt-16">
          <h2 className="h2 !text-[clamp(1.5rem,2.8vw,2rem)]">What is inside the basket today</h2>
          <div className="mt-4">
            <BasketSlot
              name="holdings"
              pending={<div className="card h-56" aria-busy />}
              anon={<Locked slug={s.slug} name={s.name} loggedIn={false} returnTo={`/strategies/${s.slug}#holdings`} state={VISITOR} count={engine[s.slug]?.portfolio.length ?? 0} next={sched?.next} />}
            />
          </div>
        </section>

        {isUsBasket(s.slug) && (
          <section id="faq" className="scroll-mt-32 pt-16">
            <h2 className="h2 !text-[clamp(1.5rem,2.8vw,2rem)]">Investing in US stocks: common questions</h2>
            <div className="mt-5 max-w-3xl divide-y divide-[var(--page-line)] rounded-2xl border border-pline">
              {usFaqs(s.slug).map(([q, a]) => (
                <details key={q} className="p-4"><summary className="font-semibold">{q}</summary><p className="mt-2 text-sm leading-relaxed text-pmuted">{a}</p></details>
              ))}
            </div>
            <h3 className="mt-8 text-lg font-semibold">Guides</h3>
            <ul className="mt-3 grid max-w-3xl gap-2 text-sm">
              <li><Link href={US_PATH} className="font-medium text-aink hover:underline">US stock portfolios for investors worldwide</Link></li>
              {US_BASKETS[s.slug].guides.map(bySlug).filter((g) => g !== undefined).map((g) => (
                <li key={g.slug}><Link href={`/blog/${g.slug}`} className="font-medium text-aink hover:underline">{g.title}</Link></li>
              ))}
            </ul>
          </section>
        )}

        {others.length > 0 && (
          <section className="pt-16">
            <h2 className="text-xl font-semibold">Similar baskets</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {others.map((o) => (
                <Link key={o.slug} href={`/strategies/${o.slug}`} className="card card-link p-5">
                  <h3 className="font-semibold">{o.name}</h3>
                  {o.net ? (
                    <>
                      <p className="mt-2 text-xs text-pmuted">{baseLabel(o.currency)} would have become</p>
                      <p className="num up text-xl font-bold">{money(o.growth!.model, o.currency)}</p>
                      <p className="text-xs text-pmuted">in {duration(o.growth!.start, o.growth!.end)}, tested on past data</p>
                    </>
                  ) : (
                    <p className="mt-2 text-xs text-pmuted">Past results not shown yet</p>
                  )}
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="hero-bg relative mt-16 overflow-hidden rounded-2xl p-7 md:p-10">
          <div className="grid-lines absolute inset-0" aria-hidden />
          <div className="relative flex flex-wrap items-center justify-between gap-5">
            <BasketSlot name="banner" anon={<BannerView slug={s.slug} name={s.name} state={VISITOR} />} pending={<div className="h-16" aria-busy />} />
          </div>
        </div>

        <details className="mt-14 text-xs text-pmuted">
          <summary className="flex w-fit items-center gap-2 font-medium text-ptext">Important disclosures <span className="plus inline-block transition-transform" aria-hidden>+</span></summary>
          <p className="mt-3 max-w-3xl leading-relaxed">
            All past numbers come from a test on old prices, up to {DATA_AS_OF}. They do not promise future growth. {PAST_LISTS_NOTE} {RULES_NOTE} {SELECTION_NOTE}
          </p>
        </details>
      </div>
    </div>
    </BasketProvider>
  );
}
