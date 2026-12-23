import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { ORG_ID, breadcrumbs, faqPage, graph, pageMeta, webPage } from "@/lib/seo";
import { basketContact } from "@/lib/payment";
import { RESEARCH_LINE, RESEARCH_PATH } from "@/lib/research";
import { US_BASKETS, US_FAQS, US_GUIDES, US_KEYWORDS, US_NAMES, US_PAGE_DESCRIPTION, US_PAGE_TITLE, US_PATH, US_SLUGS } from "@/lib/usBasket";
import { bySlug } from "@/lib/blog";
import { abs } from "@/lib/site";

export const metadata = pageMeta({ title: US_PAGE_TITLE, description: US_PAGE_DESCRIPTION, path: US_PATH, global: true, keywords: US_KEYWORDS });

const steps = [
  ["Open an account that offers US shares", "Use any broker or app, in your own country, that lets you buy US stocks, ideally with part shares. Your shares stay in your own account."],
  ["Fill in the W-8BEN form and add dollars", "If you do not live in the US, the broker will ask for a W-8BEN form. Then move money in and change it into dollars. From India, your bank sends it under the RBI's LRS."],
  ["Get the basket list", "Contact our business team for access to a US basket. We show every share and how much to put in each."],
  ["Buy, then follow the updates", "The list is checked every 4 weeks. We tell you what to buy and sell. You place the orders yourself."],
];

const regions: [string, string][] = [
  ["India", "Send money under the RBI's Liberalised Remittance Scheme, then buy through an app or broker that offers US shares."],
  ["UAE and the Gulf", "Open an account with a broker that accepts residents. There is no US tax treaty with the UAE, so US dividend tax is usually 30%."],
  ["UK and Europe", "Many local and global brokers offer US shares. Tax treaties usually lower the US tax on dividends after a W-8BEN form."],
  ["Singapore and Asia", "Most large brokers here offer US shares with part shares. Check the currency exchange cost, which can be larger than the trading fee."],
  ["NRIs anywhere", "If you live outside India, invest from your country of residence, under its rules. India's LRS limit does not apply to money you hold abroad."],
  ["United States", "Any US broker works. The baskets are made for a US account, so nothing else is needed."],
];

export default function UsStocks() {
  const c = basketContact(US_NAMES.join(" or "));
  return (
    <div className="wrap py-10 md:py-14">
      <JsonLd data={graph(
        { ...webPage("WebPage", US_PAGE_TITLE, US_PAGE_DESCRIPTION, US_PATH, true), about: { "@id": ORG_ID } },
        breadcrumbs(["US stocks", US_PATH]),
        faqPage(US_FAQS),
        {
          "@type": "ItemList", name: "US stock baskets", itemListElement: US_SLUGS.map((slug, i) => ({
            "@type": "ListItem", position: i + 1, url: abs(`/strategies/${slug}`), name: US_BASKETS[slug].name,
          })),
        },
        {
          "@type": "Service", name: "Rules-based US stock model portfolios", serviceType: "Investment research", provider: { "@id": ORG_ID },
          areaServed: "Worldwide", audience: { "@type": "Audience", audienceType: "Investors in any country who want US stocks" },
          description: US_PAGE_DESCRIPTION, url: abs(US_PATH),
        },
      )} />
      <div className="max-w-3xl">
        <p className="eyebrow">US stocks</p>
        <h1 className="h1 mt-4 !text-[clamp(1.75rem,3.4vw,2.5rem)]">US stock portfolios for investors anywhere in the world</h1>
        <p className="lead mt-5">
          Want some of your money in US companies, but not sure which shares to buy? We have three ready-made baskets of shares from the S&amp;P 500, picked by
          fixed rules and checked every 4 weeks: an S&amp;P 500 momentum basket, one with US Treasury bills and gold for smaller falls, and one for AI and
          semiconductor stocks. Results are in US dollars, and you buy the shares in your own brokerage account, from India, the UAE, the UK, Singapore or anywhere else.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={c.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primary !px-6 !py-3">Contact our business team on WhatsApp →</a>
          <a href={c.email} className="btn btn-ghost !px-6 !py-3">Email us</a>
        </div>
      </div>

      <section className="mt-12" aria-labelledby="baskets">
        <h2 id="baskets" className="text-2xl font-extrabold">Our US baskets</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {US_SLUGS.map((slug) => (
            <Link key={slug} href={`/strategies/${slug}`} className="card card-link p-6">
              <h3 className="text-xl font-bold">{US_BASKETS[slug].name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-pmuted">{US_BASKETS[slug].what}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-aink">See past results and risk →</span>
            </Link>
          ))}
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-pmuted">
          Each time the list is checked, a share that is still ranking well stays, so we do not trade more than needed. You get the list, not a fund: you buy
          the shares (and, for Atlas US, the two funds) yourself, in your own account.
        </p>
      </section>

      <section className="mt-12" aria-labelledby="how">
        <h2 id="how" className="text-2xl font-extrabold">How to get started, from any country</h2>
        <ol className="mt-5 grid gap-4 md:grid-cols-2">
          {steps.map(([t, d], i) => (
            <li key={t} className="card p-6">
              <span className="tile" aria-hidden>{i + 1}</span>
              <h3 className="mt-4 font-bold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-pmuted">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12" aria-labelledby="where">
        <h2 id="where" className="text-2xl font-extrabold">Investing in US stocks from where you live</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {regions.map(([t, d]) => (
            <div key={t} className="card p-6">
              <h3 className="font-bold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-pmuted">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-pmuted">Rules and tax rates change and depend on your own case. Check with your broker or a tax adviser where you live.</p>
      </section>

      <section className="mt-12" aria-labelledby="guides">
        <h2 id="guides" className="text-2xl font-extrabold">Guides</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {US_GUIDES.map(bySlug).filter((g) => g !== undefined).map((g) => (
            <Link key={g.slug} href={`/blog/${g.slug}`} className="card card-link p-6">
              <h3 className="font-bold">{g.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-pmuted">{g.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="faq">
        <h2 id="faq" className="text-2xl font-extrabold">Common questions</h2>
        <div className="mt-5 divide-y divide-[var(--page-line)] rounded-2xl border border-pline">
          {US_FAQS.map(([q, a]) => (
            <details key={q} className="p-4"><summary className="font-semibold">{q}</summary><p className="mt-2 text-sm leading-relaxed text-pmuted">{a}</p></details>
          ))}
        </div>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/strategies" className="btn btn-ghost">See all baskets</Link>
        <Link href="/risk" className="btn btn-ghost">Read about the risks</Link>
      </div>

      <p className="mt-10 max-w-3xl border-t border-pline pt-4 text-xs leading-relaxed text-pmuted">
        {RESEARCH_LINE} <Link href={RESEARCH_PATH} className="underline">Research Analyst details</Link>. Nothing here is advice made for you personally. Growth figures come from
        testing on past data and are not a promise of future returns. Investments in securities are subject to market risk, and you can lose money. Remittance and tax rules
        change, so check the current rules with your bank, broker or a tax adviser.
      </p>
    </div>
  );
}
