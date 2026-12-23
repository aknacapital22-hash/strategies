import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { ORG_ID, breadcrumbs, faqPage, graph, pageMeta, webPage } from "@/lib/seo";
import { basketContact } from "@/lib/payment";
import { RESEARCH_LINE, RESEARCH_PATH } from "@/lib/research";
import { US_FAQS, US_NAME, US_PAGE_DESCRIPTION, US_PAGE_TITLE, US_PATH, US_SLUG } from "@/lib/usBasket";

export const metadata = pageMeta({ title: US_PAGE_TITLE, description: US_PAGE_DESCRIPTION, path: US_PATH });

const steps = [
  ["Open an account that offers US shares", "Use a broker or app that lets Indian residents buy US stocks. Your shares stay in your own account."],
  ["Send money abroad under LRS", "Your bank sends rupees as dollars under the RBI's Liberalised Remittance Scheme. Check the current limit, tax collected at source and fees."],
  ["Get the basket list", `Contact our business team for access to ${US_NAME}. We show every share and how much to put in each.`],
  ["Buy, then follow the updates", "The list is checked every 4 weeks. We tell you what to buy and sell. You place the orders yourself."],
];

export default function UsStocks() {
  const c = basketContact(US_NAME);
  return (
    <div className="wrap py-10 md:py-14">
      <JsonLd data={graph(
        { ...webPage("WebPage", US_PAGE_TITLE, US_PAGE_DESCRIPTION, US_PATH), about: { "@id": ORG_ID } },
        breadcrumbs(["US stocks", US_PATH]),
        faqPage(US_FAQS),
      )} />
      <div className="max-w-3xl">
        <p className="eyebrow">US stocks</p>
        <h1 className="h1 mt-4 !text-[clamp(1.75rem,3.4vw,2.5rem)]">US stocks for Indian investors</h1>
        <p className="lead mt-5">
          Want some of your money in US companies, but not sure which shares to buy? {US_NAME} is a ready-made list of 15 shares from the S&amp;P 500, picked by
          fixed rules and checked every 4 weeks. Results are shown in rupees.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={c.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primary !px-6 !py-3">Contact our business team on WhatsApp →</a>
          <a href={c.email} className="btn btn-ghost !px-6 !py-3">Email us</a>
          <Link href={`/strategies/${US_SLUG}`} className="btn btn-ghost !px-6 !py-3">See past results and risk</Link>
        </div>
      </div>

      <section className="mt-12 max-w-3xl" aria-labelledby="what">
        <h2 id="what" className="text-2xl font-extrabold">What is inside the basket</h2>
        <p className="mt-3 leading-relaxed text-pmuted">
          The S&amp;P 500 holds 500 of the largest US companies. Each time the list is checked, we rank them by how strongly and steadily their price has been
          rising over the past year, and hold the top 15 in equal parts. A share that is still ranking well stays, so we do not trade more than needed.
          You get the list, not a fund: you buy the shares yourself, in your own account.
        </p>
      </section>

      <section className="mt-12" aria-labelledby="how">
        <h2 id="how" className="text-2xl font-extrabold">How an Indian investor gets started</h2>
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
