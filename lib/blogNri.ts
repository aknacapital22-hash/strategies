// Guides for readers outside India who want Indian shares: NRIs, US investors and others.
// Educational, not investment advice. The rules for people who live abroad differ by country and change often, so these
// guides say what is generally true and send the reader to their bank, broker or a tax adviser for the rest.
// Keep rates, fees and fund costs out of here unless they are checked first.
import type { Post } from "./blog";

const FROM_ABROAD_CTA = {
  title: "Want Indian shares? See the Indian baskets",
  text: "Ready-made lists of Indian shares with past results, biggest falls and update dates. They are bought through an Indian demat account. If you live abroad, contact us and we will tell you whether they can work for you.",
  href: "/strategies",
  label: "See the Indian baskets →",
  secondary: { href: "/contact", label: "Contact us" },
};

const D = "2026-12-25";

export const nriPosts: Post[] = [
  {
    slug: "how-to-invest-in-indian-stocks-from-the-us",
    title: "How to invest in Indian stocks from the US: every route explained",
    description: "US residents can reach Indian stocks through US-listed India ETFs, ADRs and, for some, accounts in India. Compare routes, limits and US tax points.",
    category: "Invest in India",
    hub: "india",
    global: true,
    date: D,
    keywords: ["invest in Indian stocks from the US", "buy Indian stocks from USA", "India ETF US investors", "invest in India as an American", "how to buy Nifty from US"],
    intro: "India is one of the world's largest stock markets, and many people in the US want a piece of it. There are four routes. Some take five minutes in your normal brokerage app. Others take paperwork and are not open to everyone.",
    takeaways: [
      "The easiest route is a US-listed India ETF, bought in dollars in an ordinary US brokerage account.",
      "A few large Indian companies are listed in the US as ADRs. They give only a narrow slice of India.",
      "Direct buying of Indian shares and Indian mutual funds can be hard for people who live in the US, so check the rules first.",
    ],
    sections: [
      { h: "Route 1: a US-listed India ETF", p: [
        "Several exchange-traded funds listed in the US hold Indian shares. You buy them in dollars through any US broker, like any other ETF. Some hold large and mid-size companies, some track the Nifty 50, some focus on small companies or on companies that earn the most profit. Our guide to India ETFs for US investors compares them.",
      ] },
      { h: "Route 2: Indian companies listed in the US", p: [
        "A small number of large Indian companies, such as Infosys, HDFC Bank and ICICI Bank, have shares listed in the US as ADRs. They trade in dollars. They are simple, but they cover only a few companies, mostly in banking and technology.",
      ] },
      { h: "Route 3: a direct account in India", p: [
        "Buying Indian shares directly means an account with an Indian broker. For Indian citizens living abroad (NRIs), the route is well set out, though some brokers do not take people from the US or Canada. For other foreign individuals, the rules have been changing. Reports in 2026 describe an easier direct route for individuals, with limits on how much of a company one person or all such people together can own. Confirm the current rules with RBI, SEBI and a broker that accepts your country before you rely on it.",
      ] },
      { h: "Route 4: Indian mutual funds", p: [
        "Many Indian fund houses do not accept investors from the US and Canada, because of the cost of US tax reporting. For US taxpayers, funds based outside the US are also usually treated under harsh tax rules called PFIC rules. Speak to a US tax adviser before you buy any non-US fund.",
      ] },
      { h: "Tax and reporting points for US residents", p: [
        "If you hold accounts or investments abroad, you may need to report them to the US tax authorities, for example with an FBAR when the total in foreign accounts goes above $10,000, and Form 8938 in some cases. Gains on foreign investments can be taxed by both countries, and a tax treaty may let you claim credit. Rules depend on your own situation.",
      ] },
      { h: "How much should India be of your portfolio?", p: [
        "That is a personal choice with no right answer. India is one market with its own risks: a currency that has weakened against the dollar over long periods, and shares that can fall hard in global sell-offs. Many people keep it as one part of a wider portfolio.",
      ] },
    ],
    faq: [
      ["Can a US citizen invest in Indian stocks?", "Yes. The simplest way is a US-listed India ETF or an Indian company's ADR through a US broker. Buying directly in India is harder and depends on your situation and the broker's policy."],
      ["What is the best India ETF for US investors?", "There is no single best. Funds differ in what they hold, cost and size. Compare what each holds, the yearly fee and how easily it trades."],
      ["Do I pay Indian tax on a US-listed India ETF?", "You normally pay US tax on the fund's gains and dividends, since you hold a US-listed fund. Check with a tax adviser for your own case."],
    ],
    related: ["india-etfs-for-us-investors", "how-nris-invest-in-indian-stocks", "why-invest-in-india-for-diversification"],
    cta: FROM_ABROAD_CTA,
  },
  {
    slug: "how-nris-invest-in-indian-stocks",
    title: "How NRIs invest in Indian stocks: accounts, rules and tax",
    description: "NRE, NRO and PIS accounts explained in plain words, how an NRI buys Indian shares, why US and Canada NRIs face extra checks, and the tax points to ask about.",
    category: "Invest in India",
    hub: "india",
    global: true,
    date: D,
    updated: D,
    keywords: ["NRI invest in Indian stocks", "NRE NRO PIS account", "NRI demat account", "NRI share market India", "FATCA NRI mutual funds"],
    intro: "An Indian citizen who lives abroad can invest in Indian shares, but the account setup is different from the one a resident uses. Sources and banks explain parts of it differently, so use this guide to know the questions, then confirm the details with your bank.",
    takeaways: [
      "You need an NRI bank account (NRE or NRO), and a demat and trading account that is set up for NRIs.",
      "The RBI's Portfolio Investment Scheme (PIS) is the permission under which most NRIs buy shares on the exchange.",
      "If you live in the US or Canada, some brokers and fund houses will not take you. Ask before you start.",
    ],
    sections: [
      { h: "Who counts as an NRI", p: [
        "An NRI is an Indian citizen who lives outside India. Overseas Citizens of India (OCI) cardholders are generally treated like NRIs for investing. Rules can be different for other foreign nationals.",
      ] },
      { h: "NRE and NRO accounts", p: [
        "An NRE account holds money you bring in from abroad. The money can usually be sent back out. An NRO account holds income you earn in India, such as rent or dividends, and sending it abroad has limits and checks. Which account you use for share purchases affects how easily you can send the money back.",
      ] },
      { h: "PIS and non-PIS", p: [
        "Under the Portfolio Investment Scheme, a designated bank tracks your share purchases and sales against limits set by the RBI. Many NRIs open a PIS account for buying and selling on the exchange. Brokers and banks explain the NRO side differently, so ask your bank which account type applies to you and whether it allows PIS.",
      ] },
      { h: "Extra checks for US and Canada", p: [
        "FATCA, a US law, makes it costly for Indian institutions to take customers who live in the US. Some brokers and many fund houses decline NRIs from the US and Canada, or allow only some products. Ask each one in writing before you open an account or send money.",
        "For US taxpayers, Indian mutual funds are usually treated under harsh PFIC tax rules. A US tax adviser can tell you what applies.",
      ] },
      { h: "Tax points to ask about", p: [
        "Gains on Indian shares are taxed in India, and tax can be taken at the source when you sell. You may also need to report the income in the country where you live, and a tax treaty may let you claim credit for tax paid in India. Rates and exemptions differ for NRIs and residents, so ask a tax adviser who knows both countries.",
      ] },
      { h: "Following a ready-made list from abroad", p: [
        "A list of shares you buy yourself works the same way once your account is set up. You see what to buy and sell, and you place the orders. Check the cost of each order and of moving money, because both repeat every time the list changes.",
      ] },
    ],
    faq: [
      ["Can NRIs buy Indian stocks?", "Yes, through an account set up for NRIs and, usually, under the RBI's Portfolio Investment Scheme. The exact setup depends on your bank and broker."],
      ["Which is better for investing, NRE or NRO?", "NRE money can usually be sent back abroad more easily, while NRO money comes from Indian income and has limits. Ask your bank which applies to you."],
      ["Why do some Indian brokers reject NRIs from the US?", "US law (FATCA) adds reporting cost for Indian institutions, so some decline customers who live in the US or Canada. Others accept them for some products only."],
    ],
    related: ["how-to-invest-in-indian-stocks-from-the-us", "rupee-dollar-currency-risk", "indian-stock-market-basics-for-foreign-investors"],
    cta: FROM_ABROAD_CTA,
  },
  {
    slug: "india-etfs-for-us-investors",
    title: "India ETFs for US investors: INDA, INDY, EPI and SMIN compared",
    description: "How the main US-listed India ETFs differ: what each holds, large versus small companies, how it picks shares, and the risks of owning India through a US fund.",
    category: "Invest in India",
    hub: "india",
    global: true,
    date: D,
    keywords: ["India ETF", "INDA ETF", "best India ETF", "India ETF US investors", "EPI INDY SMIN"],
    intro: "An India ETF is the quickest way for a US investor to own Indian shares. You buy it in dollars like any US-listed fund. The funds are not the same, so here is what separates them.",
    takeaways: [
      "INDA holds large and mid-size Indian companies. INDY follows the Nifty 50. EPI picks by earnings. SMIN holds small companies.",
      "The fee, the size of the fund and how easily it trades are worth checking on the fund's own page.",
      "All of them carry India risk, currency risk and the risk of a fall in a single market.",
    ],
    sections: [
      { h: "INDA: the broad one", p: [
        "The iShares MSCI India ETF holds a large number of Indian companies, mostly large and mid-size. It is one of the biggest and most traded India funds, and its biggest holdings are banks and big industrial and technology names. It is weighted by company size.",
      ] },
      { h: "INDY: the Nifty 50", p: [
        "The iShares India 50 ETF follows the Nifty 50, the list of 50 large companies on the National Stock Exchange of India. It is more concentrated in the biggest companies than INDA.",
      ] },
      { h: "EPI: weighted by profit", p: [
        "The WisdomTree India Earnings Fund picks Indian companies and gives the largest weights to those that earn the most profit, instead of those with the largest market value. This can tilt it away from the most expensive companies.",
      ] },
      { h: "SMIN: small companies", p: [
        "The iShares MSCI India Small-Cap ETF holds many smaller Indian companies. These can grow fast, but they swing more than large ones, and they are harder to sell in a sell-off.",
      ] },
      { h: "What to check before you buy", p: [
        "Look at the yearly fee, the amount of money in the fund, how closely it trades to the value of its holdings, its top holdings and how they are chosen. Fees differ between websites and change over time, so use the fund company's own page.",
      ] },
      { h: "The risks that come with it", p: [
        "India's market can fall hard when global investors sell emerging markets. The rupee has weakened against the dollar over long periods, which reduces what a dollar investor earns. A fund is also one layer between you and the shares, and you pay for it.",
      ] },
      { h: "A fund or a list of shares", p: [
        "A fund gives you hundreds of companies in one purchase. A list of 10 to 15 shares chosen by fixed rules is more concentrated, and you buy it through an Indian account. They are different tools for different jobs.",
      ] },
    ],
    faq: [
      ["Which India ETF is the biggest?", "INDA is among the largest and most traded US-listed India funds. Check the fund company's site for the current size."],
      ["Are India ETFs good for diversification?", "They add a market with different sectors and a different currency. They also carry emerging-market risk and can fall together with other markets in a global sell-off."],
      ["Is an India ETF the same as buying the Nifty 50?", "Only INDY follows the Nifty 50 closely. Others follow different lists, so their holdings and results differ."],
    ],
    related: ["how-to-invest-in-indian-stocks-from-the-us", "nifty-50-vs-sp-500", "etf-vs-stocks-vs-stock-basket"],
    cta: FROM_ABROAD_CTA,
  },
  {
    slug: "why-invest-in-india-for-diversification",
    title: "Why invest in India? Growth, diversification and the risks",
    description: "The case for adding Indian shares to a global portfolio, how India differs from the US market, and the risks of currency, concentration and sharp falls.",
    category: "Invest in India",
    hub: "india",
    global: true,
    date: D,
    keywords: ["why invest in India", "India stock market outlook", "India diversification portfolio", "India vs emerging markets", "invest in India stocks"],
    intro: "Investors outside India often ask whether it belongs in a global portfolio. It has a young population, a growing economy and a stock market that is among the biggest in the world. It also has risks that are easy to underrate. Here are both sides.",
    takeaways: [
      "India's sector mix differs from the US, so it can add variety to a portfolio, but markets still tend to fall together in a crisis.",
      "A fast-growing economy does not always mean fast-growing share prices. Prices already reflect many hopes.",
      "Currency, concentration in a few sectors and sharp falls are the main risks.",
    ],
    sections: [
      { h: "The case for", p: [
        "India has a large and young population, and a middle class that is growing. Many Indian companies sell directly to those buyers. The market is also deep, with thousands of listed companies and a strong set of rules from SEBI.",
        "Its biggest sectors, such as banks and consumer, energy and technology services, differ from the US, where large technology companies matter more. A mix can spread risk over different drivers.",
      ] },
      { h: "The case against, or at least the care needed", p: [
        "A growing economy does not make shares cheap. If investors already expect fast growth, the price may already include it. Studies of many countries have not found a simple link between growth and share returns.",
        "Large Indian companies are concentrated in a few sectors. And when global investors become afraid, emerging markets like India can fall faster than developed ones.",
      ] },
      { h: "Currency", p: [
        "If you invest in dollars, you also hold the rupee. The rupee has tended to lose value against the dollar over long periods, which takes away part of what you earn in dollars. The reverse is also possible for a shorter time.",
      ] },
      { h: "Does India move with the US?", p: [
        "Over longer periods the two markets are correlated but not identical. In a worldwide scare they often fall together. Do not expect India to protect you when US shares fall.",
      ] },
      { h: "How much?", p: [
        "There is no right share. A common approach is to keep India as one part of a global mix and decide the size by how much fall you can accept. Past results do not tell you what next year will do.",
      ] },
    ],
    faq: [
      ["Is India a good place to invest?", "It has strong growth potential and real risks. Whether it fits depends on your goals, your time horizon and how much fall you can accept."],
      ["Is India riskier than the US market?", "Usually its shares swing more, partly because it is an emerging market with a currency that moves against the dollar."],
      ["How can I invest in India from another country?", "Options include US-listed India ETFs, Indian company ADRs, and, for NRIs and some foreign investors, accounts in India. See our guides for each route."],
    ],
    related: ["how-to-invest-in-indian-stocks-from-the-us", "nifty-50-vs-sp-500", "rupee-dollar-currency-risk"],
    cta: FROM_ABROAD_CTA,
  },
  {
    slug: "nifty-50-vs-sp-500",
    title: "Nifty 50 vs S&P 500: how India and the US stock markets differ",
    description: "Nifty 50 versus S&P 500: how many companies, what sectors, how they are weighted and why returns depend on the dates and the currency you measure in.",
    category: "Invest in India",
    hub: "india",
    global: true,
    date: D,
    keywords: ["Nifty 50 vs S&P 500", "India vs US stock market", "Nifty vs S&P returns", "Sensex vs S&P 500", "compare Indian and US indices"],
    intro: "People compare these two lists all the time, usually to decide which market to invest in. They are built differently, and a fair comparison needs the same dates and the same currency.",
    takeaways: [
      "The Nifty 50 holds 50 large Indian companies. The S&P 500 holds 500 large US companies.",
      "Which did better depends on the years you pick and whether you measure in rupees or dollars.",
      "The US index is heavier in technology. The Indian index is heavier in banks, and also holds energy, technology services and consumer companies.",
    ],
    sections: [
      { h: "Size and structure", p: [
        "The Nifty 50 holds 50 companies on the National Stock Exchange. The S&P 500 holds about 500 of the largest US companies, chosen by a committee. Both are weighted by company size, adjusted for the shares freely available to the public.",
      ] },
      { h: "Sector mix", p: [
        "In the S&P 500, technology and related companies make up the largest part. In the Nifty 50, banks and other financial companies are the biggest part, with energy, technology services and consumer companies after. The mix changes over time.",
      ] },
      { h: "Concentration", p: [
        "A handful of very large companies have recently made up a big share of the S&P 500. The Nifty 50 is also concentrated in its largest names. A fund that tracks either one is less diversified than the number of holdings suggests.",
      ] },
      { h: "Returns depend on dates and currency", p: [
        "Over some periods the US index has done better. Over others, India has. The numbers also change depending on whether you count in rupees or dollars, and whether dividends are added back. Be careful with any chart that does not state its dates, currency and whether it is a total return.",
      ] },
      { h: "How to compare fairly", p: [
        "Use the same start and end date. Use total return indices, which include dividends. Use one currency. Look at the biggest fall in each, not only the growth.",
      ] },
    ],
    faq: [
      ["Which is better, the Nifty 50 or the S&P 500?", "Neither is better in all periods. The answer depends on the dates, the currency and what you want. Many investors hold both."],
      ["Is the Nifty 50 like the S&P 500?", "Both are lists of large companies, but the Nifty 50 is much smaller, and the two hold different kinds of businesses."],
      ["Can I invest in both?", "Yes. Many investors hold a US fund and an India fund, or use baskets for each market."],
    ],
    related: ["nifty-50-nifty-500-and-sensex-explained", "what-is-the-sp-500", "why-invest-in-india-for-diversification"],
    cta: FROM_ABROAD_CTA,
  },
  {
    slug: "rupee-dollar-currency-risk",
    title: "Rupee and dollar: how currency changes your investment returns",
    description: "Investing across India and the US means holding two currencies. See how the rupee-dollar rate adds to or cuts your returns, with examples.",
    category: "Risk",
    hub: "india",
    global: true,
    date: D,
    keywords: ["currency risk investing", "rupee dollar investment returns", "USD INR impact on returns", "exchange rate risk", "invest abroad currency"],
    intro: "When you invest in another country, you hold its currency as well as its shares. The exchange rate can add to your return or take from it, and sometimes it matters as much as the shares do.",
    takeaways: [
      "Your return in your own currency is the share return combined with the change in the exchange rate.",
      "If the rupee weakens against the dollar, US investments gain for Indian investors. Indian investments lose for dollar investors.",
      "Over long periods the rupee has tended to weaken against the dollar, but not in a straight line.",
    ],
    sections: [
      { h: "A simple example", p: [
        "Say an Indian investor puts ₹83,000 into US shares when $1 costs ₹83. That buys $1,000 of shares. The shares rise 10% to $1,100. If $1 now costs ₹88, the holding is worth ₹96,800, a rise of about 16.6%. The shares gave 10% and the currency added the rest.",
        "If the rupee had strengthened to ₹78 per dollar, the same holding would be worth ₹85,800, a rise of about 3.4%, even though the shares rose 10%.",
      ] },
      { h: "From the other side", p: [
        "A US investor who holds Indian shares faces the reverse. If the rupee weakens, each rupee of Indian profit buys fewer dollars. A 10% rise in Indian shares can turn into a smaller gain in dollars.",
      ] },
      { h: "Why the rupee has tended to weaken", p: [
        "Higher inflation in India than in the US tends to lower the value of the rupee over time. It does not fall in a straight line, and some years the rupee has strengthened.",
      ] },
      { h: "What you can do", p: [
        "You can accept currency as part of the plan, which many long-term investors do. You can spread money across currencies. Hedging costs money and is usually done by funds, not by individuals. Do not make a plan that depends on a currency view.",
      ] },
      { h: "Costs of changing money", p: [
        "Banks and brokers charge for changing money, often in the exchange rate they offer. This can be larger than the visible fee. Compare it before you move a large amount.",
      ] },
    ],
    faq: [
      ["Does the rupee falling help Indians who own US stocks?", "Yes, it raises the rupee value of dollar assets. It can also reverse when the rupee strengthens."],
      ["Should I hedge currency risk?", "Hedging has a cost and is hard for individuals. Many long-term investors accept the currency risk as part of investing abroad."],
      ["Do US investors in India lose from a weak rupee?", "A weaker rupee reduces dollar returns on Indian shares, all else equal."],
    ],
    related: ["how-to-invest-in-us-stocks-from-india", "why-invest-in-india-for-diversification", "how-nris-invest-in-indian-stocks"],
    cta: FROM_ABROAD_CTA,
  },
  {
    slug: "indian-stock-market-basics-for-foreign-investors",
    title: "Indian stock market for foreigners: hours, rules and basics",
    description: "NSE and BSE trading hours in US, UK and UAE time, T+1 settlement, price limits, regulators and main indices: basics before investing from abroad.",
    category: "Invest in India",
    hub: "india",
    global: true,
    date: D,
    keywords: ["Indian stock market hours", "NSE trading hours US time", "how does Indian stock market work", "SEBI RBI foreign investors", "T+1 settlement India"],
    intro: "If you are new to Indian markets, a few facts help: when they trade, how fast trades settle, who makes the rules and which indices people mention in the news.",
    takeaways: [
      "The NSE and BSE trade Monday to Friday from 9:15 am to 3:30 pm India time (IST), which is 5 hours 30 minutes ahead of UTC.",
      "Trades settle the next working day (T+1).",
      "SEBI regulates the markets. The RBI controls money flows and foreign exchange.",
    ],
    sections: [
      { h: "Trading hours in your time zone", p: [
        "Indian time is UTC plus 5 hours 30 minutes, with no daylight saving. In US Eastern time, the market opens at 10:45 pm the night before in winter and 11:45 pm in summer, and closes at 5:00 am in winter and 6:00 am in summer. For the UK, it is 3:45 am to 10:00 am in winter and 4:45 am to 11:00 am in summer. For the UAE, it is 7:45 am to 2:00 pm all year.",
      ] },
      { h: "Exchanges and indices", p: [
        "There are two big exchanges: the National Stock Exchange (NSE) and the Bombay Stock Exchange (BSE). The Nifty 50 belongs to the NSE and the Sensex to the BSE. The same company is usually traded on both.",
      ] },
      { h: "Settlement and price limits", p: [
        "Shares bought are delivered to your account on the next working day (T+1). Exchanges also set limits on how far a share can move in one day, so when a share reaches its limit, trading in it can pause or stop for the rest of the day.",
      ] },
      { h: "Who makes the rules", p: [
        "SEBI, the Securities and Exchange Board of India, is the market regulator. The Reserve Bank of India controls foreign exchange and how money moves in and out of the country.",
      ] },
      { h: "Holidays and closures", p: [
        "Indian exchanges close on public holidays that differ from US ones, such as Diwali. The exchanges publish their holiday list a year ahead.",
      ] },
      { h: "Costs and tax", p: [
        "Buying and selling shares carries charges and tax. For a summary, see our guides on the costs of trading and on tax on shares in India.",
      ] },
    ],
    faq: [
      ["What time does the Indian stock market open in US time?", "At 10:45 pm US Eastern the evening before in winter, and 11:45 pm in summer, when daylight saving applies in the US."],
      ["Does the Indian stock market trade on weekends?", "No. The exchanges are closed on Saturday and Sunday and on public holidays."],
      ["What is GIFT Nifty?", "It is a Nifty futures contract traded in India's GIFT City for much of the day, and people watch it as a sign of how Indian shares may open."],
    ],
    related: ["how-nris-invest-in-indian-stocks", "nifty-50-nifty-500-and-sensex-explained", "us-stock-market-hours-by-country"],
    cta: FROM_ABROAD_CTA,
  },
];
