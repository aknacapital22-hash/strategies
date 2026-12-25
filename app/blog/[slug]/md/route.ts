import { bySlug, postMarkdown, posts } from "@/lib/blog";
import { abs } from "@/lib/site";

// Each article as plain Markdown, linked from /llms.txt and from the article's own page for AI tools.
// Kept out of search results so it never competes with the real page.
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) return new Response("Not found", { status: 404 });
  return new Response(postMarkdown(p, abs(`/blog/${p.slug}`)), {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}
