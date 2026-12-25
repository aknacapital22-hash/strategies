import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { HUBS, hubPath, inHub, readingMinutes, fmtDate, type Hub } from "@/lib/blog";
import { ORG_ID, SITE_ID, breadcrumbs, graph, pageMeta } from "@/lib/seo";
import { abs } from "@/lib/site";

/** The search and sharing details for a topic page. */
export const topicMeta = (hub: Hub) => pageMeta({ title: HUBS[hub].title, description: HUBS[hub].description, path: hubPath(hub), global: hub !== "india" });

/** One topic page: all articles on a subject. There is one real page per topic, so any other address is a true 404. */
export default function BlogTopic({ hub }: { hub: Hub }) {
  const h = HUBS[hub];
  const list = inHub(hub);
  return (
    <div className="wrap py-10 md:py-14">
      <JsonLd data={graph(
        {
          "@type": "CollectionPage", "@id": abs(`${hubPath(hub)}#page`), url: abs(hubPath(hub)), name: h.title, description: h.description,
          inLanguage: hub === "india" ? "en-IN" : "en", isPartOf: { "@id": SITE_ID }, publisher: { "@id": ORG_ID },
        },
        breadcrumbs(["Blog", "/blog"], [h.name, hubPath(hub)]),
        {
          "@type": "ItemList", name: h.name,
          itemListElement: list.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/blog/${p.slug}`), name: p.title })),
        },
      )} />
      <nav aria-label="Breadcrumb" className="text-sm"><Link href="/blog" className="font-medium text-aink hover:underline">← All articles</Link></nav>
      <p className="eyebrow mt-6">Topic</p>
      <h1 className="h1 mt-4 max-w-3xl !text-[clamp(1.75rem,3.4vw,2.5rem)]">{h.name}</h1>
      <p className="lead mt-4 max-w-3xl">{h.intro}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={h.cta.href} className="btn btn-primary">{h.cta.label}</Link>
        {h.cta.secondary ? <Link href={h.cta.secondary.href} className="btn btn-ghost">{h.cta.secondary.label}</Link> : null}
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="card card-link flex flex-col p-6">
            <span className="chip w-fit">{p.category}</span>
            <h2 className="mt-4 text-xl font-semibold">{p.title}</h2>
            <p className="mt-2 flex-1 text-sm text-pmuted">{p.description}</p>
            <p className="num mt-5 text-xs text-pmuted"><time dateTime={p.date}>{fmtDate(p.date)}</time> · {readingMinutes(p)} min read</p>
          </Link>
        ))}
      </div>
      <p className="mt-10 max-w-3xl text-xs leading-relaxed text-pmuted">Educational only, not investment advice. Past results are not a promise of future returns. Investments in securities are subject to market risk.</p>
    </div>
  );
}
