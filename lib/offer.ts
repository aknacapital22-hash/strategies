// Which baskets are sold. No data import, so pages, the database layer and browser code can all use it.
//
// A basket that is no longer sold is not listed and cannot be bought or renewed. The engine still runs it, and people
// who already have a plan keep its list, its updates and its emails until the plan ends.

/**
 * Stopped in December 2026. After trading charges, four were less than 3 points a year ahead of Nifty 500 in the back
 * test (all four were behind it). Healthcare has no past result that can be shown.
 */
export const RETIRED: ReadonlySet<string> = new Set(["focused-alpha-5", "focused-largecap-15", "largecap-hybrid", "largecap-multi-asset", "healthcare-basket"]);

export const isOnSale = (slug: string) => !RETIRED.has(slug);

/** Baskets with no listed plan price. People contact the business team (WhatsApp or email) to get access. */
export const CONTACT_ONLY: ReadonlySet<string> = new Set(["us-momentum-15", "atlas-us", "us-ai-semiconductors-10"]);
export const isContactOnly = (slug: string) => CONTACT_ONLY.has(slug);

/** Must stay beside the past results: showing only the baskets that did well would otherwise mislead. */
export const SELECTION_NOTE = `These are the baskets we sell now. In December 2026 we stopped selling ${RETIRED.size} others: four did not do well enough compared with Nifty 500 in our test, and one had no past results we could show. Because past results helped decide which baskets stay, the ones shown here look better as a group than a fair picture of our rules.`;

export const RETIRED_NOTE = "We no longer sell this basket to new people, and plans for it cannot be renewed. If you have a plan, your list and update emails continue until it ends.";
