// Words for the US baskets, used on their basket pages, on /us-stocks and in the US guides, so they always say the same thing.
// No data import, so any page can use this.
//
// The US baskets are for investors anywhere, not only in India. Tax and remittance rules change: keep the wording general,
// and never quote a rate here unless it is checked first.

export const US_PATH = "/us-stocks";

type UsBasket = { name: string; title: string; description: string; what: string; keywords: string[]; guides: string[] };

/** The US baskets by slug. All are bought in a US brokerage account and shown in dollars; access is by contact only. */
export const US_BASKETS: Record<string, UsBasket> = {
  "us-momentum-15": {
    name: "US Momentum 15",
    title: "US Momentum 15: S&P 500 Momentum Strategy Portfolio",
    description:
      "US Momentum 15 is a rules-based model portfolio of 15 S&P 500 stocks picked by price momentum and checked every 4 weeks. For investors worldwide. Back-tested returns in US dollars. Contact us for access.",
    what: "It holds 15 shares from the S&P 500, which holds 500 of the largest US companies, ranked by how strongly and steadily their price has been rising. Shares only: no funds. The list is checked every 4 weeks.",
    keywords: ["S&P 500 momentum strategy", "US momentum stocks", "momentum portfolio", "US stock model portfolio", "systematic US equity strategy"],
    guides: ["sp500-momentum-strategy", "how-to-invest-in-us-stocks-from-outside-the-us", "momentum-investing-explained"],
  },
  "us-ai-semiconductors-10": {
    name: "US AI & Semiconductors 10",
    title: "AI & Semiconductor Stocks Portfolio: 10 US Chip Stocks by Momentum",
    description:
      "US AI & Semiconductors 10 is a rules-based model portfolio of 10 S&P 500 chip, chip equipment and AI hardware stocks picked by momentum and checked every 4 weeks. Very high risk. Back-tested returns in US dollars. Contact us for access.",
    what: "It holds 10 shares at a time, chosen by price momentum from S&P 500 companies that make chips, chip equipment, and computer storage and servers. The pool includes well-known names such as Nvidia, AMD, Micron and Broadcom, but the basket holds only the 10 with the strongest momentum at each 4-week check, so it will not always hold all of them. Shares only, all in one theme.",
    keywords: ["AI stocks portfolio", "semiconductor stocks", "best way to invest in AI stocks", "chip stocks basket", "Nvidia AMD Broadcom Micron"],
    guides: ["how-to-invest-in-ai-and-semiconductor-stocks", "how-to-invest-in-us-stocks-from-outside-the-us", "max-drawdown-explained"],
  },
  "atlas-us": {
    name: "Atlas US",
    title: "Atlas US: S&P 500 Stocks with T-Bills and Gold, a Lower-Fall Portfolio",
    description:
      "Atlas US is a rules-based model portfolio of 15 S&P 500 stocks plus US Treasury bills and gold, with 10% in each of the two funds, checked every 4 weeks. For investors worldwide. Back-tested returns in US dollars. Contact us for access.",
    what: "It holds 15 shares from the S&P 500, which holds 500 of the largest US companies, ranked by how strongly and steadily their price has been rising. It also holds a short-term US Treasury bill fund (SHV) and a gold fund (GLD). The mix is fixed: 80% in shares, 10% in bills and 10% in gold, put back in line at each 4-week check.",
    keywords: ["stocks gold and treasury bills portfolio", "diversified US portfolio", "S&P 500 with gold", "lower drawdown portfolio", "multi-asset model portfolio"],
    guides: ["gold-and-treasury-bills-in-a-stock-portfolio", "sp500-momentum-strategy", "how-to-invest-in-us-stocks-from-outside-the-us"],
  },
};

export const US_SLUGS = Object.keys(US_BASKETS);
export const isUsBasket = (slug: string) => slug in US_BASKETS;
export const US_NAMES = US_SLUGS.map((s) => US_BASKETS[s].name);

export const US_PAGE_TITLE = "US Stock Portfolios for Global Investors: S&P 500 and AI Chip Stocks";
export const US_PAGE_DESCRIPTION =
  "Rules-based US stock model portfolios for investors in any country: S&P 500 momentum, AI and semiconductor stocks, and stocks with T-bills and gold. How to invest in US stocks from India, the UAE, the UK, Singapore or anywhere, with back-tested returns in dollars and the risks.";
export const US_KEYWORDS = [
  "invest in US stocks",
  "US stocks for international investors",
  "invest in US stocks from India",
  "invest in US stocks from UAE",
  "NRI invest in US stocks",
  "S&P 500 momentum strategy",
  "AI and semiconductor stocks",
  "US stock model portfolio",
  "rules-based investing",
];

/** The articles that go with the US baskets, by blog slug. */
export const US_GUIDES = [
  "how-to-invest-in-us-stocks-from-outside-the-us",
  "how-to-invest-in-us-stocks-from-india",
  "sp500-momentum-strategy",
  "how-to-invest-in-ai-and-semiconductor-stocks",
  "gold-and-treasury-bills-in-a-stock-portfolio",
];

const COMMON: [string, string][] = [
  [
    "Is it a fund or an ETF?",
    "No. It is a list of shares (and, for Atlas US, two funds), picked by fixed rules. You buy them yourself, in your own brokerage account. We do not hold your money or your shares.",
  ],
  [
    "How do I get access to a basket?",
    "Contact our business team on WhatsApp or by email. We will tell you how access works and what you need to get started, wherever you live.",
  ],
  [
    "How much money do I need to start?",
    "Each page shows a starting amount in US dollars (about $1,000). It assumes your platform lets you buy part of a share, so please check that before you start.",
  ],
  [
    "How are the past returns shown?",
    "In US dollars, as the baskets are bought in a US account. They come from testing the rules on old prices, not from real money, and are compared with the S&P 500 (the SPY fund, with dividends) in dollars over the same dates. If your home currency is not the dollar, your own result also depends on the exchange rate. They are not a promise of future returns.",
  ],
  [
    "What are the risks of US stocks?",
    "Share prices fall as well as rise, and a basket of 10 or 15 shares is more concentrated than an index fund. Momentum picks can turn quickly. If your home currency is not the dollar, the exchange rate can help or hurt. You can lose money.",
  ],
  [
    "How is the gain taxed?",
    "It depends on where you live. Most countries tax their residents on gains and dividends from foreign shares, and the US may take tax from dividends first. The rules and rates change, so please ask a tax adviser in your country.",
  ],
];

const GLOBAL: [string, string] = [
  "Can I invest in US stocks if I do not live in the US?",
  "Yes, in most countries. Many brokers let people outside the US open an account and buy US shares, often for a small amount and with part shares. Non-US investors usually fill in a form called W-8BEN, which can lower the tax the US takes from dividends when your country has a tax treaty with the US. Our US baskets work in any such account.",
];

const WHO: [string, string] = [
  "Do you work with clients outside India?",
  "Yes. Our US baskets are for investors in many countries, including India, the UAE and the rest of the Gulf, the UK, Europe, Singapore and the US. Whether you can use our research can depend on the rules where you live, so contact us and we will tell you.",
];

const LRS: [string, string] = [
  "Can Indian residents buy US stocks?",
  "Yes. Resident individuals can send money abroad for investing under the RBI's Liberalised Remittance Scheme (LRS), which has a yearly limit per person. You then buy through a broker or app that offers US shares. Limits, tax collected at source and fees can change, so check the current rules with your bank or broker.",
];

const NRI: [string, string] = [
  "I am an NRI. How do I invest?",
  "If you live outside India, India's LRS limit does not apply to money you earn and hold abroad. You can usually open an account with a broker in your country of residence and buy US shares from there, under that country's rules.",
];

const WHY_FUNDS: [string, string] = [
  "Why add Treasury bills and gold?",
  "They have tended to hold up better when shares fall, which made the deepest fall smaller in our test. The mix can still lose money, and a test on old prices does not promise future results.",
];

const RISK_AI: [string, string] = [
  "Is the AI and semiconductors basket riskier than the others?",
  "Yes. All 10 shares are in one theme, so they tend to rise and fall together. In our test on old prices it fell by more than half at its worst, and it can swing a lot from year to year. It suits money you can leave alone for years.",
];

/** Questions and answers for one US basket's page. */
export const usFaqs = (slug: string): [string, string][] => {
  const b = US_BASKETS[slug];
  return [
    [`What is the ${b.name} basket?`, `It is a ready-made basket for a US brokerage account. ${b.what}`],
    GLOBAL,
    ...(slug === "atlas-us" ? [WHY_FUNDS] : []),
    ...(slug === "us-ai-semiconductors-10" ? [RISK_AI] : []),
    WHO,
    LRS,
    NRI,
    ...COMMON,
  ];
};

/** Questions and answers for the /us-stocks page, which covers every US basket. */
export const US_FAQS: [string, string][] = [
  GLOBAL,
  WHO,
  ["What are your US baskets?", `${US_SLUGS.length} ready-made baskets for a US brokerage account. ${US_SLUGS.map((s) => `${US_BASKETS[s].name}: ${US_BASKETS[s].what}`).join(" ")}`],
  LRS,
  NRI,
  RISK_AI,
  WHY_FUNDS,
  ...COMMON,
];
