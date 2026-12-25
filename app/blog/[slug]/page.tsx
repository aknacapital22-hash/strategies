import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Words from "@/components/Words";
import { posts, bySlug, readingMinutes, fmtDate, hubOf, hubPath, HUBS, relatedFor, AUTHOR } from "@/lib/blog";
import { ORG_ID, faqPage, pageMeta } from "@/lib/seo";
import { abs } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) return { title: "Article not found", robots: { index: false } };
  const base = pageMeta({ title: p.title, description: p.description, path: `/blog/${p.slug}`, ownImage: true, global: p.global });
  return {
    ...base,
    keywords: p.keywords,
    authors: [{ name: AUTHOR }],
    // The same article as plain text, for AI tools.
    alternates: { ...base.alternates, types: { "text/markdown": `/blog/${p.slug}/md` } },
    openGraph: { ...base.openGraph, type: "article", publishedTime: p.date, modifiedTime: p.updated ?? p.date, authors: [AUTHOR], section: p.category, tags: p.keywords },
  };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) notFound();
  const hub = hubOf(p);
  const related = relatedFor(p);
  const cta = p.cta ?? { title: "Put it into practice", text: "See what each basket would have done in the past, and how far it fell.", href: "/strategies", label: "See all baskets →" };
  const second = cta.secondary ?? (p.cta ? { href: "/strategies", label: "See all baskets" } : { href: "/start", label: "See what suits you" });
  const words = [p.intro, ...p.sections.flatMap((s) => s.p)].join(" ").split(/\s+/).length;

  return (
    <article className="wrap py-10 md:py-14">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BlogPosting", headline: p.title, description: p.description, keywords: p.keywords.join(", "),
            datePublished: p.date, dateModified: p.updated ?? p.date, mainEntityOfPage: abs(`/blog/${p.slug}`),
            url: abs(`/blog/${p.slug}`), inLanguage: p.global ? "en" : "en-IN", isAccessibleForFree: true, articleSection: p.category, wordCount: words,
            image: abs(`/blog/${p.slug}/opengraph-image`),
            author: { "@type": "Organization", name: AUTHOR, url: abs("/about") }, publisher: { "@id": ORG_ID },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
              { "@type": "ListItem", position: 2, name: "Blog", item: abs("/blog") },
              { "@type": "ListItem", position: 3, name: HUBS[hub].name, item: abs(hubPath(hub)) },
              { "@type": "ListItem", position: 4, name: p.title, item: abs(`/blog/${p.slug}`) },
            ],
          },
          ...(p.faq?.length ? [faqPage(p.faq)] : []),
        ],
      }} />
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-sm text-pmuted">
          <Link href="/blog" className="font-medium text-aink hover:underline">← Blog</Link>
          <span aria-hidden> · </span>
          <Link href={hubPath(hub)} className="font-medium text-aink hover:underline">{HUBS[hub].name}</Link>
        </nav>
        <span className="chip mt-6">{p.category}</span>
        <h1 className="h1 mt-4 !text-[clamp(1.9rem,4vw,2.9rem)]">{p.title}</h1>
        <p className="num mt-4 text-sm text-pmuted">
          By {AUTHOR} · <time dateTime={p.updated ?? p.date}>{p.updated ? "Updated " : ""}{fmtDate(p.updated ?? p.date)}</time> · {readingMinutes(p)} min read
        </p>
        <p className="lead mt-6">{p.intro}</p>

        {p.takeaways?.length ? (
          <aside className="card mt-6 p-5" aria-label="In short">
            <p className="text-sm font-bold uppercase tracking-wide text-aink">In short</p>
            <ul className="mt-3 grid gap-2 text-sm leading-relaxed">
              {p.takeaways.map((t) => <li key={t} className="flex gap-2"><span aria-hidden className="text-aink">•</span><span>{t}</span></li>)}
            </ul>
          </aside>
        ) : null}
        <Words className="mt-6" />

        {p.sections.map((s) => (
          <section key={s.h} className="mt-10">
            <h2 className="text-2xl font-bold">{s.h}</h2>
            {s.p.map((t, i) => <p key={i} className="mt-3 leading-relaxed text-pmuted">{t}</p>)}
          </section>
        ))}

        {p.faq?.length ? (
          <section className="mt-12" aria-labelledby="questions">
            <h2 id="questions" className="text-2xl font-bold">Questions people ask</h2>
            {p.faq.map(([q, a]) => (
              <div key={q} className="mt-5">
                <h3 className="font-semibold">{q}</h3>
                <p className="mt-1 leading-relaxed text-pmuted">{a}</p>
              </div>
            ))}
          </section>
        ) : null}

        <aside className="card mt-12 p-6">
          <p className="font-semibold">{cta.title}</p>
          <p className="mt-1 text-sm text-pmuted">{cta.text}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href={cta.href} className="btn btn-primary">{cta.label}</Link>
            <Link href={second.href} className="btn btn-ghost">{second.label}</Link>
          </div>
        </aside>

        <p className="mt-8 text-xs text-pmuted">
          Educational content only, not investment advice. Figures tested on past data (back tests) are not a promise of future returns. Investments in securities are subject to market risk. Tax and other rules change and depend on where you live, so check the current rules with your bank, broker or a tax adviser.
        </p>

        <h2 className="mt-14 text-xl font-semibold">Keep reading</h2>
        <ul className="mt-4 grid gap-3">
          {related.map((r) => (
            <li key={r.slug}><Link href={`/blog/${r.slug}`} className="card card-link block p-4 font-medium">{r.title}</Link></li>
          ))}
        </ul>
        <p className="mt-6 text-sm"><Link href={hubPath(hub)} className="font-medium text-aink hover:underline">All articles on {HUBS[hub].name.toLowerCase()} →</Link></p>
      </div>
    </article>
  );
}
