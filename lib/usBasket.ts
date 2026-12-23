// Words for the US stock basket, used on its basket page and on /us-stocks, so the two always say the same thing.
// No data import, so any page can use this.
//
// Tax and remittance rules change. Keep the wording general, and never quote a rate here unless it is checked first.

export const US_SLUG = "us-momentum-15";
export const US_NAME = "US Momentum 15";
export const US_PATH = "/us-stocks";

export const US_BASKET_TITLE = "US Momentum 15: S&P 500 Stock Basket for Indian Investors";
export const US_BASKET_DESCRIPTION =
  "US Momentum 15 is a ready-made basket of 15 S&P 500 stocks picked by fixed momentum rules, with the list checked every 4 weeks. Returns shown in rupees. Contact us for access.";

export const US_PAGE_TITLE = "US Stocks for Indian Investors: S&P 500 Basket";
export const US_PAGE_DESCRIPTION =
  "How Indian investors can invest in US stocks, and a ready-made rules-based basket of 15 S&P 500 shares. Back-tested returns in rupees, risks, and how to get access.";

export const US_FAQS: [string, string][] = [
  [
    "Can Indian investors buy US stocks?",
    "Yes. Resident individuals can send money abroad for investing under the RBI's Liberalised Remittance Scheme (LRS), which has a yearly limit per person. You then buy through a broker or app that offers US shares. Limits, tax collected at source and fees can change, so check the current rules with your bank or broker.",
  ],
  [
    "What is the US Momentum 15 basket?",
    "It is a ready-made list of 15 shares from the S&P 500, which holds 500 of the largest US companies. We rank the shares by how strongly and steadily their price has been rising, and hold the top 15. The list is checked every 4 weeks.",
  ],
  [
    "Is it a fund or an ETF?",
    "No. It is a list of shares picked by fixed rules. You buy the shares yourself, in your own account. We do not hold your money or your shares.",
  ],
  [
    "How do I get access to the basket?",
    "Contact our business team on WhatsApp or by email. We will tell you how access works and what you need to get started.",
  ],
  [
    "How much money do I need to start?",
    "The page shows a starting amount in rupees, worked out from today's share prices so you can buy at least one share of each stock. Some platforms let you buy part of a share, which can lower what you need.",
  ],
  [
    "How are the past returns shown?",
    "In rupees, so the move in the dollar against the rupee is part of the result. They come from testing the rules on old prices, not from real money, and are compared with the S&P 500 in rupees over the same dates. They are not a promise of future returns.",
  ],
  [
    "What are the risks of US stocks?",
    "Share prices fall as well as rise, and a basket of 15 shares is more concentrated than an index fund. Momentum picks can turn quickly. The rupee can move against the dollar, which can help or hurt. You can lose money.",
  ],
  [
    "How is the gain taxed?",
    "Gains and dividends from foreign shares are generally taxed in India, and US dividends may have tax taken in the US first. The rates depend on how long you hold and on rules that change, so please ask a tax adviser about your own case.",
  ],
];
