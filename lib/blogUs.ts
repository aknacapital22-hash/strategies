// Guides on US stocks, written for readers in any country. Each one leads to the US baskets.
// Educational, not investment advice. Keep figures that change (rates, limits, back-test numbers) out of here unless
// they are checked first: the basket pages show the live numbers.
import type { Post } from "./blog";

const US_CTA = {
  title: "See the US baskets",
  text: "Three rules-based baskets of S&P 500 shares, with past results and biggest falls in US dollars. Contact our team for access.",
  href: "/us-stocks",
  label: "See US stock baskets →",
};

export const usPosts: Post[] = [
  {
    slug: "how-to-invest-in-us-stocks-from-outside-the-us",
    title: "How to invest in US stocks from outside the US: a step-by-step guide",
    description:
      "How investors in the UAE, UK, Europe, Singapore, India and elsewhere can buy US shares: choosing a broker, the W-8BEN form, dividend tax, estate tax, currency costs and part shares.",
    category: "US stocks",
    date: "2026-12-23",
    keywords: ["invest in US stocks from abroad", "buy US stocks from UAE", "non-resident US stocks", "W-8BEN", "international investors US stocks", "NRI US stocks"],
    intro:
      "US companies make up about half of the value of the world's listed shares, and many of the companies people talk about most, in AI, chips and software, are listed there. You do not need to live in the US to own them. Here is how it works, step by step, wherever you live.",
    sections: [
      { h: "Step 1: pick a broker that accepts people from your country", p: [
        "Many brokers open accounts for people who do not live in the US. Some are large global brokers; others are local apps that buy US shares through a partner. Check that the broker accepts residents of your country, is regulated where it operates, and keeps your shares in your name.",
        "You will usually need a passport, proof of address and your tax number at home. Opening an account is often done online in a day or two.",
      ] },
      { h: "Step 2: fill in the W-8BEN form", p: [
        "Non-US investors fill in a short form called W-8BEN, usually inside the broker's app. It tells the US you are not a US taxpayer.",
        "It matters for dividends. Without it, or if your country has no tax treaty with the US, the US normally keeps 30% of each dividend. With a treaty, the rate is often lower. The UAE, for example, has no income tax treaty with the US, while the UK and India do. Check the rate for your country.",
      ] },
      { h: "Step 3: move money and change it into dollars", p: [
        "US shares are bought in US dollars. Brokers charge for changing your money into dollars, sometimes through a wider exchange rate rather than a fee you can see. Compare this cost, as it can be larger than the trading fee.",
        "Your result in your own currency depends on the exchange rate too. If the dollar rises against your currency, it adds to your gain. If it falls, it takes away.",
      ] },
      { h: "Step 4: buy, using part shares if you need them", p: [
        "Many brokers let you buy part of a share, so you can own an expensive stock with a small amount. This is what makes a basket of 10 or 15 shares possible with around $1,000.",
        "Check the fee for each order. A basket that is updated every few weeks means a few small orders each time.",
      ] },
      { h: "Tax: what non-US investors should know", p: [
        "Gains from selling US shares are usually not taxed by the US for people who do not live there. They may be taxed in your home country.",
        "One rule surprises many people: US estate tax can apply to US shares held by non-US people when they die, above a low threshold ($60,000 under current rules). Some investors hold US shares through other structures for this reason. Ask a tax adviser in your country before you invest a large amount.",
      ] },
      { h: "Single shares, index funds or a rules-based basket?", p: [
        "An S&P 500 index fund is the simplest way to own the US market. Picking single shares yourself means choosing, checking and deciding when to sell.",
        "A rules-based basket sits in between: a short list of shares chosen by fixed rules, checked on fixed dates, with past results you can look at before you start. You still buy the shares yourself, in your own account.",
      ] },
    ],
    related: ["how-to-invest-in-us-stocks-from-india", "sp500-momentum-strategy", "how-to-invest-in-ai-and-semiconductor-stocks"],
    global: true,
    cta: US_CTA,
  },
  {
    slug: "how-to-invest-in-us-stocks-from-india",
    title: "How to invest in US stocks from India: LRS, taxes and the easy way to start",
    description:
      "A plain guide for Indian residents and NRIs: the RBI's LRS route, apps and brokers, TCS, how US shares are taxed in India, Schedule FA, and how to choose what to buy.",
    category: "US stocks",
    date: "2026-12-23",
    keywords: ["invest in US stocks from India", "LRS US stocks", "US stocks tax India", "Schedule FA", "NRI invest in US stocks", "buy Nvidia from India"],
    intro:
      "Indian investors can own shares of Nvidia, Microsoft or any other US company directly, in their own name. It takes a few more steps than buying Indian shares. Here is the route, the tax points to know, and a simple way to choose what to buy.",
    sections: [
      { h: "The route: the Liberalised Remittance Scheme (LRS)", p: [
        "Resident Indians can send up to $250,000 a year abroad under the RBI's Liberalised Remittance Scheme, and investing in foreign shares is allowed under it. Your bank sends the money, and you fill in a short form that says what it is for.",
        "Above a yearly amount, tax is collected at source (TCS) when you send money. It is not an extra tax: you can set it off against your income tax or claim it back. Check the current threshold with your bank.",
      ] },
      { h: "Where to buy", p: [
        "Some Indian apps let you buy US shares through a partner broker in the US. You can also open an account directly with a global broker that accepts Indian residents. Some platforms work through GIFT City in Gujarat.",
        "Compare three costs: the fee to send money, the exchange rate you get, and the fee for each order. Check also that the shares are held in your own name.",
      ] },
      { h: "If you are an NRI", p: [
        "If you live outside India, the LRS limit does not apply to money you earn and keep abroad. You can usually open an account with a broker in your country of residence and invest under its rules. Our guide for investors outside the US covers this.",
      ] },
      { h: "How US shares are taxed in India", p: [
        "Gains on foreign shares are taxed in India. Under current rules they count as long term only if you hold them for more than 24 months, and the rate differs for short and long term. Rules change, so check the latest with a tax adviser.",
        "The US keeps part of each dividend before you get it. Because India and the US have a tax treaty, you can usually claim credit for that tax in your Indian return, using Form 67.",
        "You must also list foreign shares in Schedule FA of your income tax return every year, even if you sold nothing. Missing it can bring a heavy penalty.",
      ] },
      { h: "What about Indian funds that buy US shares?", p: [
        "Some Indian mutual funds invest in US shares. They are easy to buy, but at times some have stopped taking new money because of limits on how much Indian funds may invest abroad. Their charges also add up over time.",
      ] },
      { h: "Choosing what to buy", p: [
        "Most people start with an S&P 500 index fund or a few famous names. Another way is a rules-based basket: a short list of S&P 500 shares picked by fixed rules and checked every few weeks, with past results in dollars you can look at first.",
      ] },
    ],
    related: ["how-to-invest-in-us-stocks-from-outside-the-us", "sp500-momentum-strategy", "how-to-invest-in-ai-and-semiconductor-stocks"],
    cta: US_CTA,
  },
  {
    slug: "sp500-momentum-strategy",
    title: "S&P 500 momentum strategy: how it works, when it fails, and how to use it",
    description:
      "Momentum investing in US stocks explained: what the research says, how an S&P 500 momentum portfolio picks shares, how often it trades, and the sharp falls to plan for.",
    category: "Strategies",
    date: "2026-12-23",
    keywords: ["S&P 500 momentum strategy", "momentum investing US stocks", "momentum factor", "momentum portfolio", "relative strength strategy", "US momentum stocks"],
    intro:
      "Momentum is one of the most studied ideas in investing: shares that have risen strongly over the past year have, on average, kept doing better than others for a while. An S&P 500 momentum strategy uses this idea to pick a short list of large US companies. Here is how it works, and where it can hurt.",
    sections: [
      { h: "What the research says", p: [
        "Academic work on momentum goes back to 1993, when Narasimhan Jegadeesh and Sheridan Titman showed that US shares that had risen most over the past 3 to 12 months tended to keep beating the others for some months. Later studies found the same pattern in many countries and many kinds of assets.",
        "Nobody is sure why it works. A common answer is that investors react slowly to good news, and then pile in late. Whatever the reason, it has not worked every year.",
      ] },
      { h: "How an S&P 500 momentum portfolio picks shares", p: [
        "Start with the companies in the S&P 500. Measure how much each share has risen over the past several months, often leaving out the last few weeks, which tend to reverse. Many rules also look at how steady the rise was, so a share that rose smoothly ranks above one that jumped once.",
        "Hold the top 10 to 30 shares in equal amounts. Check the list on fixed dates. A good rule keeps a share that is still ranking well, so the basket does not trade more than it needs to.",
      ] },
      { h: "Why not just buy an S&P 500 index fund?", p: [
        "An index fund is cheap and simple, and it is hard to beat over long periods. Its largest holdings are simply the biggest companies.",
        "A momentum basket aims to hold the shares that are rising most, whatever their size. It has done better than the index in many past periods, and worse in others. It also trades more, and it holds fewer shares, so its ups and downs are larger.",
      ] },
      { h: "When momentum fails", p: [
        "Momentum can fall hard when the market turns suddenly. The best-known case is 2009: after the crash, the shares that had fallen most bounced back fastest, and momentum portfolios trailed badly for months.",
        "It can also lag when the leaders change often. The answer is not to avoid momentum, but to size it right: use money you can leave for years, and look at the biggest fall in the past results before you start.",
      ] },
      { h: "How to judge a momentum strategy", p: [
        "Check that the test used the companies that were in the S&P 500 at each date, not only today's list, which would leave out companies that fell out of the index. Check that costs are included. Look at the biggest fall, the worst year, and how it did against the S&P 500 over the same dates.",
      ] },
    ],
    related: ["momentum-investing-explained", "how-to-read-a-backtest", "gold-and-treasury-bills-in-a-stock-portfolio"],
    global: true,
    cta: {
      title: "See US Momentum 15",
      text: "15 S&P 500 shares picked by momentum and checked every 4 weeks. Past results and biggest falls in US dollars.",
      href: "/strategies/us-momentum-15",
      label: "See US Momentum 15 →",
    },
  },
  {
    slug: "how-to-invest-in-ai-and-semiconductor-stocks",
    title: "How to invest in AI and semiconductor stocks without chasing hype",
    description:
      "Nvidia, AMD, Broadcom, Micron and the chip supply chain: the ways to invest in AI and semiconductor stocks, how risky they are, and how a rules-based basket picks among them.",
    category: "US stocks",
    date: "2026-12-23",
    keywords: ["how to invest in AI stocks", "semiconductor stocks", "AI chip stocks", "best AI stocks to buy", "Nvidia AMD Broadcom Micron", "semiconductor ETF alternative"],
    intro:
      "AI runs on chips. That has made semiconductor companies some of the most searched shares in the world. But chip shares are famous for big swings, and today's leader is not always next year's. Here is how the industry fits together, the ways to invest in it, and how to keep the risk in view.",
    sections: [
      { h: "The AI chip supply chain, in plain words", p: [
        "Chip designers make the processors that train and run AI models: Nvidia, AMD and Broadcom are the best known. Memory makers such as Micron supply the fast memory those processors need. Equipment makers such as Applied Materials, Lam Research and KLA sell the machines used to make chips.",
        "Around them sit the companies that build servers, storage and networking for data centres. All of these are US-listed, and many are in the S&P 500.",
      ] },
      { h: "Three ways to invest", p: [
        "Pick single shares yourself. This gives you the most control and the most risk: one bad result can cut a share's price sharply.",
        "Buy a semiconductor fund (an ETF). It spreads your money across many chip companies, but usually weights them by size, so the biggest few take a large share.",
        "Use a rules-based basket: a short list chosen from the chip industry by fixed rules, such as which shares have the strongest and steadiest rise, and checked on fixed dates. It moves money towards the parts of the industry that are doing best, and out of the ones that are not.",
      ] },
      { h: "How risky are chip shares?", p: [
        "Very. Chip demand rises and falls in cycles, and chip shares move together. Chip shares lost most of their value after the year 2000, and fell by more than a third in 2022 alone.",
        "A basket that holds only chip shares can fall by half or more at its worst. That is why it should be a part of a wider portfolio, with money you can leave for years.",
      ] },
      { h: "Why rules help in a hyped theme", p: [
        "In a popular theme, it is easy to buy after a big rise and sell after a fall, which is the opposite of what helps. Fixed rules decide in advance what to hold and when to check, so you do not have to guess.",
        "Rules do not remove the risk. They make it visible: you can see how the same rules did in past rises and falls before you start.",
      ] },
    ],
    related: ["how-to-invest-in-us-stocks-from-outside-the-us", "max-drawdown-explained", "sp500-momentum-strategy"],
    global: true,
    cta: {
      title: "See US AI & Semiconductors 10",
      text: "10 S&P 500 chip, chip equipment and AI hardware shares, picked by momentum every 4 weeks. Very high risk. Past results in US dollars.",
      href: "/strategies/us-ai-semiconductors-10",
      label: "See the AI & chips basket →",
    },
  },
  {
    slug: "gold-and-treasury-bills-in-a-stock-portfolio",
    title: "Adding gold and Treasury bills to a stock portfolio: smaller falls, and the cost",
    description:
      "Why some investors keep part of a US stock portfolio in Treasury bills and gold, how that has changed the biggest falls in the past, what it costs in strong years, and how to keep the mix in line.",
    category: "Risk",
    date: "2026-12-23",
    keywords: ["stocks gold and treasury bills", "diversified portfolio", "reduce portfolio drawdown", "gold in portfolio", "T-bills ETF", "multi-asset portfolio"],
    intro:
      "Shares grow the most over long periods, but they can fall by a third or more in a bad year. Many investors keep part of their money in things that tend to hold up better when shares fall. Two simple ones are short-term US Treasury bills and gold. Here is what they do, and what they cost.",
    sections: [
      { h: "What Treasury bills and gold are", p: [
        "Treasury bills are short loans to the US government, repaid within a year. Their price hardly moves, and they pay interest. A bill fund, such as SHV, holds many of them and can be bought like a share.",
        "Gold pays no interest, but people have long bought it when they are worried about markets, money or inflation. A gold fund, such as GLD, holds gold for you and can also be bought like a share.",
      ] },
      { h: "How they have behaved when shares fell", p: [
        "Bills held their value through the big stock market falls, because their price barely changes. In 2022, when both shares and long-term bonds fell, short-term bills still held their value.",
        "Gold has often risen or held steady in hard times, but not always, and it can have long flat or falling stretches of its own. The two together have smoothed the ride more than either alone.",
      ] },
      { h: "The cost: lower growth in strong years", p: [
        "Money in bills and gold is money not in shares. In years when shares rise strongly, a mixed portfolio grows less. The question is whether the smaller falls are worth that to you.",
        "For many people they are, because a smaller fall makes it easier to stay invested instead of selling at the bottom.",
      ] },
      { h: "Keeping the mix in line", p: [
        "If you choose a fixed mix, for example 80% shares, 10% bills and 10% gold, prices will pull it away from that over time. Putting it back on fixed dates (rebalancing) means trimming what rose and adding to what fell, by rule rather than by feel.",
      ] },
    ],
    related: ["max-drawdown-explained", "rebalancing-explained", "sp500-momentum-strategy"],
    global: true,
    cta: {
      title: "See Atlas US",
      text: "15 S&P 500 shares with 10% in Treasury bills and 10% in gold, kept in line every 4 weeks. Past results in US dollars.",
      href: "/strategies/atlas-us",
      label: "See Atlas US →",
    },
  },
];
