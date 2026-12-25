import Link from "next/link";
import { breadcrumbs, graph, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Words from "@/components/Words";
import { sorted, inHub, HUBS, HUB_KEYS, hubPath, readingMinutes, fmtDate } from "@/lib/blog";
import { SITE_NAME, abs } from "@/lib/site";

export const metadata = pageMeta({
  title: "Investing Blog: Indian Stocks, US Stocks, NRIs, Tax and Risk",
  description: "Plain-English guides on investing in Indian and US stocks from anywhere: demat accounts, tax, NRI rules, the S&P 500, momentum, risk and how stock baskets work.",
  path: "/blog",
  global: true,
});

export default function Blog() {
  const list = sorted();
  return (
    <div className="wrap py-10 md:py-14">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Blog", name: `${SITE_NAME} Blog`, url: abs("/blog"),
        blogPost: list.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: abs(`/blog/${p.slug}`), datePublished: p.date })),
      }} />
      <JsonLd data={graph(breadcrumbs(["Blog", "/blog"]))} />
      <p className="eyebrow">Blog</p>
      <h1 className="h1 mt-4 max-w-3xl !text-[clamp(1.75rem,3.4vw,2.5rem)]">Articles on investing</h1>
      <p className="lead mt-4 max-w-3xl">Guides on investing in Indian shares and in US stocks, from anywhere, and on how to judge a list of shares chosen by fixed rules. Educational only, not investment advice.</p>
      <Words className="mt-6" />

      <nav aria-label="Topics" className="mt-8 grid gap-4 md:grid-cols-3">
        {HUB_KEYS.map((h) => (
          <Link key={h} href={hubPath(h)} className="card card-link p-5">
            <p className="font-bold">{HUBS[h].name}</p>
            <p className="mt-1 text-sm text-pmuted">{HUBS[h].intro}</p>
            <p className="mt-3 text-sm font-semibold text-aink">{inHub(h).length} articles →</p>
          </Link>
        ))}
      </nav>

      {HUB_KEYS.map((h) => (
        <section key={h} className="mt-14" aria-labelledby={`t-${h}`}>
          <h2 id={`t-${h}`} className="text-2xl font-extrabold"><Link href={hubPath(h)} className="hover:underline">{HUBS[h].name}</Link></h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {inHub(h).map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="card card-link flex flex-col p-6">
                <span className="chip w-fit">{p.category}</span>
                <h3 className="mt-4 text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm text-pmuted">{p.description}</p>
                <p className="num mt-5 text-xs text-pmuted"><time dateTime={p.date}>{fmtDate(p.date)}</time> · {readingMinutes(p)} min read</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
