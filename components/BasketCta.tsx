// The buttons for one basket on its strategy page, chosen by where the visitor stands with it.
import { RETIRED_NOTE, isContactOnly, isOnSale } from "@/lib/offer";
import { basketContact } from "@/lib/payment";
import Link from "next/link";
import { PER_DAY, PRICE_LINE, dateIN } from "@/lib/pricing";
import { payHref, type BasketState } from "@/lib/subscription";

type Action = { href: string; label: string };

/**
 * A jump within this page ("#holdings") is a plain anchor: next/link added the hash a second time on the next click
 * and stopped scrolling. Anything else is a normal Link.
 */
function Go({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  const plain = href.startsWith("#") || /^(https?:|mailto:)/.test(href);
  const external = /^https?:/.test(href);
  return plain ? <a href={href} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a> : <Link href={href} className={className}>{children}</Link>;
}

/** The main thing to do next, and sometimes a second. */
export function basketActions(slug: string, s: BasketState, name = slug): { main: Action; other?: Action } {
  const holdings = { href: "#holdings", label: "View holdings" };
  const subscribe = `/subscribe/${slug}`;
  if (isContactOnly(slug) && s.kind !== "active") {
    const c = basketContact(name);
    return { main: { href: c.whatsapp, label: "Contact our business team on WhatsApp" }, other: { href: c.email, label: "Email us" } };
  }
  if (s.kind === "active") {
    if (s.request) return { main: holdings, other: { href: payHref(slug, s.request.id), label: "Renewal status" } };
    if (s.canRenew) return { main: holdings, other: { href: subscribe, label: "Renew" } };
    return { main: holdings, other: { href: "#rebalance", label: "Rebalance" } };
  }
  if (s.kind === "pending") return { main: { href: payHref(s.request.slug, s.request.id), label: "Payment status" } };
  if (!isOnSale(slug)) return { main: { href: "/strategies", label: "See our baskets" } };
  if (s.kind === "expired") return { main: { href: subscribe, label: "Renew" } };
  return { main: { href: subscribe, label: "See what's inside" } };
}

export function basketNote(s: BasketState, slug: string): string {
  if (!isOnSale(slug) && s.kind !== "pending") return s.kind === "active" ? `Your plan is on till ${dateIN(s.until)}. ${RETIRED_NOTE}` : RETIRED_NOTE;
  if (s.kind === "active") {
    if (s.viaAll) return `Your plan is on till ${dateIN(s.until)}.`;
    if (s.request) return `Subscribed, active until ${dateIN(s.until)}. Your renewal is waiting for approval.`;
    if (s.canRenew) return `Your plan ends on ${dateIN(s.until)}. Renewing adds time on top of the days you have left.`;
    return `You are subscribed. Active until ${dateIN(s.until)}.`;
  }
  if (s.kind === "pending") return "Your request is waiting for us to confirm the payment.";
  if (s.kind === "expired") return `Your plan ended on ${dateIN(s.until)}.`;
  if (isContactOnly(slug)) return "Contact our business team on WhatsApp or email to get access to this basket. Past growth does not promise future growth.";
  return `${PRICE_LINE}. Yearly is about ${PER_DAY} a day. No auto-payment. Past growth does not promise future growth.`;
}

/** Under the title: buttons and a line saying where you stand. */
export function HeroView({ slug, state, name }: { slug: string; state: BasketState; name?: string }) {
  const { main, other } = basketActions(slug, state, name);
  return (
    <div data-basket-state={state.kind}>
      <div className="flex flex-wrap items-center gap-3">
        <Go href={main.href} className="btn btn-primary !px-6 !py-3">{main.label} →</Go>
        {other && <Go href={other.href} className="btn btn-ghost !px-6 !py-3">{other.label}</Go>}
        {state.kind !== "active" && isOnSale(slug) && !isContactOnly(slug) && <a href="#performance" className="btn btn-ghost !px-6 !py-3">See how it grew</a>}
      </div>
      <p className="mt-2 text-xs text-pmuted">{basketNote(state, slug)}</p>
    </div>
  );
}

/** The button that stays in the sticky section bar. */
export function BarView({ slug, state, name }: { slug: string; state: BasketState; name?: string }) {
  const { main } = basketActions(slug, state, name);
  const label = isContactOnly(slug) && state.kind !== "active" ? "Contact us" : state.kind === "none" && isOnSale(slug) ? "Get it" : main.label;
  return <Go href={main.href} className="btn btn-primary !min-h-11 !py-2 whitespace-nowrap">{label}</Go>;
}

/** The banner near the bottom of the page. */
export function BannerView({ slug, name, state }: { slug: string; name: string; state: BasketState }) {
  const { main, other } = basketActions(slug, state, name);
  return (
    <>
      <div>
        <h2 className="h2 !text-white">{state.kind === "active" ? `You are subscribed to ${name}` : isOnSale(slug) ? `Curious what ${name} has right now?` : `${name} is no longer sold`}</h2>
        <p className="mt-2 text-sm text-teal-100/90">{state.kind === "none" && isOnSale(slug) ? (isContactOnly(slug) ? "Contact our business team on WhatsApp or email to get access to this basket and see every share, how much to put in each, and how many to buy." : `See every share, how much to put in each, and how many to buy. About ${PER_DAY} a day on the yearly plan.`) : basketNote(state, slug)}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Go href={main.href} className="btn btn-light">{main.label}</Go>
        {other && <Go href={other.href} className="btn btn-outline-light">{other.label}</Go>}
        {state.kind === "none" && isOnSale(slug) && !isContactOnly(slug) && <Link href="/start" className="btn btn-outline-light">Not sure? Answer 3 questions</Link>}
      </div>
    </>
  );
}
