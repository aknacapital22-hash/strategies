// Shared search and sharing metadata, plus schema.org builders.
import type { Metadata } from "next";
import { SITE_NAME, abs } from "./site";

export const HOME_TITLE = "15Stocks by AKNA Capital: Stock Baskets for India and US Stocks";
export const HOME_DESCRIPTION =
  "Rules-based stock baskets for investors in India, and US stock baskets for investors in any country. See what to buy and sell, check past returns and risks, and place orders in your own account.";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** True when the route folder has its own opengraph-image file, which Next adds by itself. */
  ownImage?: boolean;
  /** True for pages meant for readers in any country (the US baskets and their guides), not only India. */
  global?: boolean;
  keywords?: string[];
};

// Next merges metadata shallowly: a page that sets openGraph replaces the layout's whole object, and a page that
// does not set it shows the home page's title and URL. So every public page sets the complete object here.
export function pageMeta({ title, description, path, ownImage, global, keywords }: PageMeta): Metadata {
  const images = ownImage ? {} : { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE_NAME}: systematic investing for wealth creation` }] };
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      type: "website", siteName: SITE_NAME, url: path, title, description, ...images,
      ...(global ? { locale: "en_US", alternateLocale: ["en_IN", "en_GB"] } : { locale: "en_IN" }),
    },
    twitter: { card: "summary_large_image", title, description, ...images },
  };
}

export const ORG_ID = abs("/#org");
export const SITE_ID = abs("/#site");

/** A breadcrumb trail. Home is added for you. */
export const breadcrumbs = (...trail: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: ([["Home", "/"], ...trail] as [string, string][]).map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

/** inLanguage is plain "en" for pages meant for readers in any country. */
export const webPage = (type: string, name: string, description: string, path: string, global = false) => ({
  "@type": type, "@id": abs(`${path}#page`), url: abs(path), name, description, inLanguage: global ? "en" : "en-IN",
  isPartOf: { "@id": SITE_ID }, publisher: { "@id": ORG_ID },
});

export const faqPage = (items: [string, string][]) => ({
  "@type": "FAQPage",
  mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

/** "23 Nov 2026" (the engine's date format) as "2026-11-23". */
export const isoDate = (d: string) => new Date(`${d} UTC`).toISOString().slice(0, 10);
