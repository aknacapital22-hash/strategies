// Guides for people investing in Indian shares from India. Each one leads to the Indian baskets.
// Educational, not investment advice. Tax rates and limits change: they are written "at the time of writing" and
// checked against the rules in December 2026. Re-check them before changing the wording, and keep back-test numbers out.
import type { Post } from "./blog";

const IN_CTA = {
  title: "See the Indian baskets",
  text: "Ready-made lists of Indian shares, with past results, the biggest falls and how often each list is updated. Past results are not a promise.",
  href: "/strategies",
  label: "See all baskets →",
  secondary: { href: "/start", label: "See what suits you" },
};

const D = "2026-12-25";

export const indiaPosts: Post[] = [
  {
    slug: "how-to-invest-in-the-indian-stock-market",
    title: "How to invest in the Indian stock market: a beginner's guide",
    description: "Open a demat account, choose how to invest, place your first order and know the costs. A plain guide to buying Indian shares for the first time, and the risks.",
    category: "Getting started",
    hub: "india",
    date: D,
    keywords: ["how to invest in the Indian stock market", "share market for beginners India", "how to buy shares in India", "start investing in India"],
    intro: "You do not need to be rich or an expert to buy Indian shares. You need a few documents, a demat account and a plan for what you will buy and when you will sell. Here is the whole path in order.",
    takeaways: [
      "You need a PAN card, a bank account and a demat and trading account with a broker.",
      "You can buy shares yourself, buy a fund, or follow a ready-made list of shares. Each has different costs and effort.",
      "Only invest money you will not need for several years, and keep an emergency fund aside first.",
    ],
    sections: [
      { h: "Step 1: Get your documents ready", p: [
        "You need a PAN card, an Aadhaar number linked to your mobile, a bank account in your name and a cancelled cheque or bank statement. Most brokers let you finish the whole process online with a video check.",
      ] },
      { h: "Step 2: Open a demat and trading account", p: [
        "A demat account holds your shares in electronic form. A trading account is how you place orders. Brokers usually open both together. Compare the account fee, the charge on each order and the yearly fee to keep the account.",
      ] },
      { h: "Step 3: Choose how you will invest", p: [
        "You can pick shares yourself, put money into a mutual fund or index fund, or follow a ready-made list of shares chosen by fixed rules. Picking yourself gives the most control and takes the most time and skill. A fund is the simplest. A ready-made list sits in between: you still buy the shares in your own account.",
      ] },
      { h: "Step 4: Decide how much and when", p: [
        "Keep money for emergencies in a bank first, enough for several months of costs. Invest only what you will not need for at least five years, because share prices can stay low for long stretches.",
        "Many people invest a fixed amount every month instead of waiting for the right day. Nobody can time the market reliably.",
      ] },
      { h: "Step 5: Place your first order", p: [
        "Choose the share, the number of shares and the type of order. A market order buys at the price available now. A limit order buys only at the price you set or better. Choose delivery, not intraday, if you want to hold the shares for months or years.",
      ] },
      { h: "What can go wrong", p: [
        "Prices fall as well as rise, and a single share can fall sharply on bad news. Spread your money over several shares or use a fund. Do not borrow to invest, and do not follow tips from people you cannot check.",
      ] },
    ],
    faq: [
      ["How much money do I need to start investing in shares in India?", "You can buy a single share, and some cost only a few hundred rupees. A basket of several shares needs more, and each basket page shows its starting amount."],
      ["Is the Indian stock market safe for beginners?", "No market is safe in the sense of guaranteed. Shares can lose value. You lower the risk by spreading money over many shares, investing for years, and not putting in money you may need soon."],
      ["How long should I stay invested?", "Think in years, not weeks. A common guide is at least five years for money in shares. The longer the period, the less a single bad year matters, though nothing is guaranteed."],
    ],
    related: ["how-to-open-a-demat-account", "start-investing-with-a-small-amount-in-india", "what-is-a-stock-basket"],
    cta: IN_CTA,
  },
  {
    slug: "start-investing-with-a-small-amount-in-india",
    title: "How to start investing in shares with a small amount in India",
    description: "You can start with a few thousand rupees. Compare buying single shares, an index fund SIP and a small basket, and see why fees matter more on small amounts.",
    category: "Getting started",
    hub: "india",
    date: D,
    keywords: ["invest small amount India", "start investing with 5000 rupees", "monthly investing India", "small investor shares"],
    intro: "A small amount is enough to begin, and starting early matters more than starting big. The real question is how to avoid fees and mistakes eating a small amount.",
    takeaways: [
      "Fixed charges weigh more on small amounts, so compare costs before you start.",
      "An index fund SIP is the simplest way to invest a small amount every month.",
      "A small amount in one share is risky. Spread it, or use a fund or a basket.",
    ],
    sections: [
      { h: "Costs matter more when the amount is small", p: [
        "A flat fee of ₹20 on an order of ₹2,000 is 1% of the money. The same fee on ₹2,00,000 is 0.01%. Check the account fee, the charge per order, and any plan or subscription price, and work out what share of your money they take in a year.",
      ] },
      { h: "Option 1: an index fund SIP", p: [
        "A SIP sends a fixed amount to a fund every month. An index fund holds the shares of a market list, such as the Nifty 50, so one purchase spreads your money over many companies. You can start with a small amount and you do not need to choose shares.",
      ] },
      { h: "Option 2: a few shares of your own", p: [
        "You can buy a few shares in your own demat account. With a small amount you can only hold a few, so one bad pick hurts. Choose companies you can explain in two sentences, and do not put everything in one.",
      ] },
      { h: "Option 3: a ready-made basket", p: [
        "A basket is a list of 10 to 15 shares chosen by fixed rules. Each basket page shows the amount you need to buy the whole list. A basket that is updated often means more orders, and each order has a charge, so ask what the updates will cost you.",
      ] },
      { h: "Build the habit first", p: [
        "Pick an amount you can keep paying in a bad month. A smaller amount you keep up for years usually beats a larger amount you stop after a fall.",
      ] },
    ],
    faq: [
      ["Can I start investing with ₹1,000 a month?", "Yes, with a mutual fund SIP many funds accept small monthly amounts. Buying single shares with that amount is harder because one share can cost more than that."],
      ["Is it better to invest a small amount in one share or many?", "Many. One share can fall a lot on a single piece of news. A fund or a list of several shares spreads the risk."],
      ["Do charges matter for small investors?", "Yes. Charges are a fixed cost, so they take a bigger share of a small amount. Compare them before you start."],
    ],
    related: ["how-to-invest-in-the-indian-stock-market", "sip-vs-lump-sum-investing", "hidden-costs-of-buying-and-selling-shares-in-india"],
    cta: IN_CTA,
  },
  {
    slug: "stock-baskets-vs-mutual-funds-vs-direct-stocks",
    title: "Stock baskets vs mutual funds vs buying shares yourself",
    description: "Three ways to own Indian shares compared: who holds the shares, who decides, what it costs, how it is taxed and how much work it takes. Pick what fits you.",
    category: "Getting started",
    hub: "india",
    date: D,
    keywords: ["stock basket vs mutual fund", "direct stocks vs mutual funds", "model portfolio vs mutual fund", "ready-made stock portfolio India"],
    intro: "There is no best way, only the way that fits your time, money and temper. Here is how the three common ways to own Indian shares differ, including where each is weaker.",
    takeaways: [
      "A mutual fund pools money and a manager decides. A basket is a list you buy yourself. Direct shares means you do everything.",
      "A basket in your own account means you pay tax on each sale. A fund usually defers your tax until you sell the fund.",
      "A fund is simplest. A basket gives you the list and the control. Direct shares takes the most skill and time.",
    ],
    sections: [
      { h: "Who holds the shares", p: [
        "In a mutual fund, the fund holds the shares and you hold units. With a basket or direct shares, the shares sit in your own demat account in your name.",
      ] },
      { h: "Who decides what to hold", p: [
        "A fund manager decides in an active fund. An index fund copies a market list. A basket follows written rules and shows you the list. With direct shares, you decide everything.",
      ] },
      { h: "What it costs", p: [
        "A fund charges a yearly percentage taken from the fund. A basket charges a plan price, and you also pay your broker on each order. Direct shares cost only the broker and government charges, but your time is the cost.",
      ] },
      { h: "How tax works", p: [
        "Inside a fund, the manager can buy and sell without you paying tax at that moment. With a basket or direct shares, each sale in your account can create tax for you. A basket that updates often can create more short-term gains, which are taxed at a higher rate than long-term gains. Look at the tax guide before you choose.",
      ] },
      { h: "How much work it is", p: [
        "A fund is the least work: you invest and wait. A basket asks you to place a few orders each time the list changes. Direct shares ask you to research, decide and watch.",
      ] },
      { h: "A simple way to choose", p: [
        "If you want to do as little as possible, a low-cost index fund is hard to beat. If you want to see exactly what you own and follow a fixed set of rules, a basket may suit you. If you enjoy research and have time, direct shares are possible, but most people do worse than the market when they pick on their own.",
      ] },
    ],
    faq: [
      ["Is a stock basket safer than a mutual fund?", "Not necessarily. A basket of 10 to 15 shares is usually more concentrated than a fund with many more holdings, so it can move more up or down. Check the biggest fall in the past results."],
      ["Do I need a demat account for a basket?", "Yes. You buy the shares yourself, so they are held in your own demat account."],
      ["Can I use both a fund and a basket?", "Yes. Many people keep a core index fund and use a smaller part of their money for a basket."],
    ],
    related: ["what-is-a-stock-basket", "model-portfolio-vs-pms-vs-mutual-fund", "capital-gains-tax-on-shares-in-india"],
    cta: IN_CTA,
  },
  {
    slug: "large-cap-mid-cap-small-cap-explained",
    title: "Large cap, mid cap and small cap shares explained",
    description: "What large cap, mid cap, small cap and micro cap mean in India, how SEBI ranks companies, and why smaller companies can rise more and fall more.",
    category: "Indian markets",
    hub: "india",
    date: D,
    keywords: ["large cap mid cap small cap", "market capitalisation meaning", "small cap vs large cap India", "microcap stocks India"],
    intro: "People talk about large caps and small caps all the time. The words only describe the size of a company, but size changes how a share behaves.",
    takeaways: [
      "Market cap is the share price multiplied by the number of shares. It is the market's value of the whole company.",
      "In India, the top 100 companies are large cap, the next 150 are mid cap and the rest are small cap.",
      "Smaller companies have often grown faster in good years and fallen harder in bad ones.",
    ],
    sections: [
      { h: "What market capitalisation means", p: [
        "Multiply the price of one share by the number of shares in existence. A company with 100 crore shares at ₹500 each has a market cap of ₹50,000 crore. It is the price the market puts on the whole company today, not what the company earns or owns.",
      ] },
      { h: "How India draws the lines", p: [
        "SEBI asks mutual funds to use a ranking. The 100 largest companies by market cap are large cap. Ranks 101 to 250 are mid cap. Everything from 251 onwards is small cap. The list is updated twice a year, so a company can move between groups. Below small cap, people use the word micro cap for the very smallest listed companies.",
      ] },
      { h: "How they usually behave", p: [
        "Large companies are well known, easy to buy and sell, and tend to move less. Mid and small companies have more room to grow, but fewer people follow them, and their prices can fall sharply when the market is scared.",
        "Very small companies can also be hard to sell, because few buyers are willing to pay your price at that moment.",
      ] },
      { h: "Why it matters when you choose", p: [
        "The same rules can behave very differently in a large cap list and a small cap list. Compare a basket with a list of companies of the same size, not with a different one. Look at how far each list fell at its worst, not only how much it grew.",
      ] },
    ],
    faq: [
      ["Are small cap shares better than large cap?", "Neither is better. Small caps have given higher growth in some periods and larger losses in others. The right mix depends on how much fall you can accept."],
      ["What is a mid cap share?", "A company ranked 101 to 250 by market value on Indian exchanges. It is smaller than the large caps and usually better known than small caps."],
      ["How often does the list of large caps change?", "SEBI's rules ask for an update twice a year, so some companies move up or down a group."],
    ],
    related: ["nifty-50-nifty-500-and-sensex-explained", "max-drawdown-explained", "how-many-stocks-should-you-own"],
    cta: IN_CTA,
  },
  {
    slug: "nifty-50-nifty-500-and-sensex-explained",
    title: "Nifty 50, Nifty 500 and Sensex explained: what each index shows",
    description: "What the Nifty 50, Nifty Next 50, Nifty 500 and Sensex measure, how many companies each holds, and which index to compare your investments with.",
    category: "Indian markets",
    hub: "india",
    date: D,
    keywords: ["Nifty 50 meaning", "Nifty 500 explained", "Sensex vs Nifty", "stock market index India", "benchmark index India"],
    intro: "An index is a list of shares used as a scoreboard for a market. Knowing which index is which helps you read the news, and judge whether your own investment really did well.",
    takeaways: [
      "The Nifty 50 holds 50 large companies on the NSE. The Sensex holds 30 on the BSE.",
      "The Nifty 500 covers the top 500 companies, so it shows the wider market including mid and small companies.",
      "Compare an investment with an index of the same kind of companies and the same dates.",
    ],
    sections: [
      { h: "Nifty 50 and Sensex", p: [
        "The Nifty 50 is the list of 50 large companies on the National Stock Exchange. The Sensex is the list of 30 large companies on the Bombay Stock Exchange. Both mostly move together because many of the same big companies are in both.",
      ] },
      { h: "Nifty Next 50, Midcap 150 and Smallcap 250", p: [
        "The Nifty Next 50 holds the 50 companies just below the Nifty 50, so the Nifty 50 and Next 50 together make the Nifty 100. The Nifty Midcap 150 and Nifty Smallcap 250 hold the next two layers of smaller companies.",
      ] },
      { h: "Nifty 500", p: [
        "The Nifty 500 is the Nifty 100 plus the Midcap 150 and Smallcap 250. It is a good picture of the broad Indian market, because it includes companies of all three sizes.",
      ] },
      { h: "Total return or price only?", p: [
        "A price index ignores dividends. A total return index adds the dividends back. Over many years the difference is large, so check which one you are comparing with.",
      ] },
      { h: "Which index should you compare with?", p: [
        "Pick one that matches what you hold. A list of small companies should be compared with a small-company index. A list from all sizes can be compared with the Nifty 500. Use the same start and end dates, and look at the biggest fall as well as the growth.",
      ] },
    ],
    faq: [
      ["What is the difference between Nifty and Sensex?", "They are two lists of large Indian companies. The Nifty 50 is run by the NSE and holds 50 companies. The Sensex is run by the BSE and holds 30."],
      ["Can I invest in the Nifty 50 directly?", "You cannot buy the index itself, but index funds and ETFs hold the same shares in the same proportions, so they follow it closely."],
      ["Is the Nifty 500 better than the Nifty 50?", "It is wider, not better. It includes mid and small companies, so it can grow more and fall more than the Nifty 50."],
    ],
    related: ["large-cap-mid-cap-small-cap-explained", "how-to-read-a-backtest", "nifty-50-vs-sp-500"],
    cta: IN_CTA,
  },
  {
    slug: "capital-gains-tax-on-shares-in-india",
    title: "Tax on shares in India: short-term and long-term gains explained",
    description: "How profits on Indian shares are taxed: the 12-month rule, short and long-term rates, the yearly exemption, dividends and losses.",
    category: "Tax",
    hub: "india",
    date: D,
    updated: D,
    keywords: ["capital gains tax on shares India", "LTCG on shares", "STCG on shares", "tax on stock market profit India", "STT on shares"],
    intro: "Profits from selling shares are taxed in India, and the rate depends on how long you held them. These are the rules at the time of writing, in December 2026. Rates change, so check the latest rules or ask a tax adviser before you file.",
    takeaways: [
      "Shares sold within 12 months give short-term gains, taxed at a flat 20%.",
      "Shares held longer than 12 months give long-term gains, taxed at 12.5% on the part above ₹1.25 lakh in a year.",
      "Each sale in your account can create tax, so a list that changes often can create more tax than a list that rarely changes.",
    ],
    sections: [
      { h: "The 12-month rule", p: [
        "For shares listed on an Indian exchange, selling within 12 months of buying gives a short-term gain. Selling after more than 12 months gives a long-term gain. The count runs for each purchase separately.",
      ] },
      { h: "The rates", p: [
        "At the time of writing, short-term gains on listed shares are taxed at 20%. Long-term gains are taxed at 12.5%, and the first ₹1.25 lakh of long-term gains in a financial year is not taxed. These rates apply when Securities Transaction Tax (STT) has been paid on the sale, which it is for normal sales through an exchange.",
      ] },
      { h: "Dividends", p: [
        "Dividends you receive are added to your income and taxed at your income tax slab rate.",
      ] },
      { h: "Losses", p: [
        "A short-term loss can be set off against short-term or long-term gains. A long-term loss can be set off only against long-term gains. Unused losses can be carried forward for eight years if you file your return on time.",
      ] },
      { h: "Why it matters for a rebalanced list", p: [
        "If you follow a list that sells shares every few weeks, many of your sales will be short-term and taxed at the higher rate. Ask how often a list changes and what tax that could mean for you, because tax reduces what you keep.",
      ] },
      { h: "Foreign shares are different", p: [
        "Shares of foreign companies, including US shares, are treated differently. See our guide on investing in US stocks from India for the holding period and reporting rules.",
      ] },
    ],
    faq: [
      ["How is profit from shares taxed in India?", "Short-term gains, from shares held 12 months or less, are taxed at 20%. Long-term gains are taxed at 12.5% above ₹1.25 lakh a year. These were the rates in December 2026."],
      ["Do I pay tax if I do not sell?", "Not on the price gain. You pay tax when you sell. Dividends are taxed in the year you receive them."],
      ["What is STT?", "Securities Transaction Tax is a small tax collected by the exchange on each purchase and sale of shares for delivery. Your broker adds it to the contract note."],
    ],
    related: ["hidden-costs-of-buying-and-selling-shares-in-india", "how-to-invest-in-us-stocks-from-india", "rebalancing-explained"],
    cta: IN_CTA,
  },
  {
    slug: "model-portfolio-vs-pms-vs-mutual-fund",
    title: "Model portfolio vs PMS vs mutual fund: what is the difference?",
    description: "A model portfolio is a list you follow. A PMS is a managed account. A mutual fund is a pool. See who holds your money, who trades and what each costs.",
    category: "Getting started",
    hub: "india",
    date: D,
    keywords: ["model portfolio meaning", "model portfolio vs PMS", "PMS vs mutual fund", "research analyst model portfolio"],
    intro: "These three get mixed up all the time, but they work very differently. The main questions are who holds your money, who places the trades, and who is responsible.",
    takeaways: [
      "In a model portfolio you place the trades yourself in your own account. In a PMS, the manager trades for you.",
      "A mutual fund pools many people's money. A PMS keeps your shares in your own name.",
      "A PMS has traditionally needed a high minimum. SEBI has been changing the rules, so check the current ones.",
    ],
    sections: [
      { h: "Model portfolio", p: [
        "A model portfolio is a list of shares and how much to put in each, published by a research provider. You see the list and you place the orders yourself in your own account. Nobody trades for you, and nobody holds your money.",
      ] },
      { h: "Portfolio management service (PMS)", p: [
        "In a PMS, a registered manager buys and sells shares for you, in an account in your name. You see each holding. A PMS has traditionally needed at least ₹50 lakh, and SEBI is changing some of the rules, so check what applies when you invest.",
      ] },
      { h: "Mutual fund", p: [
        "In a mutual fund, many investors pool their money in one scheme, and the fund holds the shares. You own units. You can start with a small amount, and the yearly charge is taken from the fund.",
      ] },
      { h: "Side by side", p: [
        "Who holds the shares: you (model portfolio), you (PMS), the fund (mutual fund). Who trades: you, the manager, the fund manager. Minimum: usually low, high, low. Control: most, some, least.",
      ] },
      { h: "Which fits you", p: [
        "If you want to see and control what you own and are happy to place orders, a model portfolio fits. If you want someone else to trade and have a large sum, a PMS exists. If you want the simplest route with a small amount, a mutual fund does that.",
      ] },
    ],
    faq: [
      ["Is a model portfolio the same as a PMS?", "No. In a model portfolio you place the trades yourself. In a PMS, the portfolio manager places them for you."],
      ["Who holds my shares in a model portfolio?", "You do, in your own demat account. The provider never holds your money or your shares."],
      ["Do you trade for me?", "No. We publish the lists and show what to buy and sell. You decide and place any orders yourself."],
    ],
    related: ["stock-baskets-vs-mutual-funds-vs-direct-stocks", "what-is-a-stock-basket", "check-sebi-registration-and-avoid-stock-tip-scams"],
    cta: IN_CTA,
  },
  {
    slug: "check-sebi-registration-and-avoid-stock-tip-scams",
    title: "Check a stock advisor's SEBI registration and avoid tip scams",
    description: "Anyone selling stock research or advice in India must be registered. Learn to check a SEBI number, spot WhatsApp and Telegram tip scams and what to do.",
    category: "Safety",
    hub: "india",
    date: D,
    updated: D,
    keywords: ["SEBI registered research analyst", "stock tip scam WhatsApp", "check SEBI registration", "fake stock advisor India", "Telegram stock tips"],
    intro: "Stock tips on WhatsApp and Telegram have cost many people their savings. A few checks, done in minutes, can protect you. These steps apply whether the offer comes from us or anyone else.",
    takeaways: [
      "Anyone who charges for stock research or advice in India must have a SEBI registration. Research analyst numbers start with INH. Investment adviser numbers start with INA.",
      "Check the number on SEBI's website, not on the message you were sent.",
      "A promise of fixed or guaranteed returns is a warning sign. Registered providers cannot promise returns.",
    ],
    sections: [
      { h: "Step 1: Ask for the registration number", p: [
        "A research analyst's number starts with INH, and an investment adviser's starts with INA. A registered provider shows the number on their website and in their messages.",
      ] },
      { h: "Step 2: Check it on SEBI's own website", p: [
        "SEBI keeps a public list of registered intermediaries on sebi.gov.in. Search the name and number there. Check that the name, the number and the status match, and that the provider is the same business you are speaking to. Never rely on a certificate image that was sent to you.",
      ] },
      { h: "Warning signs", p: [
        "Guaranteed or very high returns. Pressure to pay today. Groups you are added to without asking, full of members posting big profits. A person using the name of a real company or adviser. A request to send money to a personal account, or to a person instead of a business.",
      ] },
      { h: "Why registered does not mean right", p: [
        "A registration means the provider follows SEBI's rules. It does not mean every call will make money. Registered providers can still be wrong, and you can still lose money.",
      ] },
      { h: "What to do if you have been targeted", p: [
        "Do not send more money. Keep screenshots and payment records. Report the matter on SEBI's complaint site, SCORES, and to the National Cyber Crime Reporting Portal. Tell your bank quickly if you paid by UPI or transfer.",
      ] },
    ],
    faq: [
      ["How do I know if a stock tip provider is registered?", "Ask for the SEBI registration number and search for it on sebi.gov.in. If the name and number do not match, or you cannot find it, do not pay."],
      ["Are stock tips on Telegram legal?", "Offering paid stock tips without registration is not allowed in India. Free tips can still be part of a pump-and-dump scheme, so treat them with care."],
      ["Where can I see your registration?", "Our Research Analyst details page shows the registration of the analyst who provides our research."],
    ],
    related: ["model-portfolio-vs-pms-vs-mutual-fund", "what-to-do-when-the-stock-market-falls", "behavioural-mistakes-investors-make"],
    cta: {
      title: "See who provides our research",
      text: "The Research Analyst details page shows the registration of the analyst who provides the research behind our baskets, and where to complain.",
      href: "/research-analyst",
      label: "See Research Analyst details →",
      secondary: { href: "/strategies", label: "See all baskets" },
    },
  },
  {
    slug: "what-to-do-when-the-stock-market-falls",
    title: "What to do when the stock market falls: a calm checklist",
    description: "A market fall feels frightening. Learn how big falls have been, why selling at the bottom hurts, and a short checklist to follow before you touch your investments.",
    category: "Risk",
    hub: "india",
    date: D,
    keywords: ["stock market crash what to do", "market fall investors", "should I sell in a crash", "bear market India", "stay invested"],
    intro: "Every investor in shares will live through falls. How you act in them often matters more than the shares you chose. This checklist is for the day you are tempted to sell.",
    takeaways: [
      "Falls are normal. In March 2020 Indian shares fell by more than a third within weeks, and then recovered over the following months.",
      "Selling after a fall turns a paper loss into a real one, and most people miss the recovery.",
      "Decide what you will do in a fall before it happens, and write it down.",
    ],
    sections: [
      { h: "Falls are part of the deal", p: [
        "Share prices move down and up. Indian shares fell sharply in 2008 and again in early 2020. In both cases they recovered later, but not at the same speed for every share, and nobody knew the bottom while it was happening.",
      ] },
      { h: "Why selling at the bottom hurts", p: [
        "Prices tend to rise fastest just after the worst days. Someone who sells in fear often misses that rise and buys back at a higher price. After a 50% fall you need a 100% rise to get back, so staying in the market is what lets you recover.",
      ] },
      { h: "A checklist before you act", p: [
        "Ask: Do I need this money in the next year? Has anything changed about the companies I hold, or only their price? Is my list still following its rules? Did I know a fall this size was possible? If the answers are no, no, yes, yes, doing nothing is usually the best action.",
      ] },
      { h: "When it makes sense to act", p: [
        "If you need the money soon, you hold too much in one share, or you borrowed to invest, a fall is a sign that your plan was too risky. Fix the plan, but do it calmly, not on the worst day.",
      ] },
      { h: "Prepare before the next fall", p: [
        "Look at how far an investment fell at its worst in the past, and ask whether you could sit through it. If not, hold less of it. Keep an emergency fund so you are never forced to sell shares to pay bills.",
      ] },
    ],
    faq: [
      ["Should I sell everything when the market crashes?", "Selling after a fall locks in the loss and you may miss the recovery. If you need the money soon or cannot sleep, that is a sign you hold too much risk, and the plan should change calmly."],
      ["Should I invest more when the market falls?", "Some people add a fixed amount on a schedule, which avoids guessing. Never borrow to do it, and only invest money you will not need for years."],
      ["How long do market falls last?", "It varies a lot, from weeks to years. No one can tell in advance how long a fall will last."],
    ],
    related: ["max-drawdown-explained", "behavioural-mistakes-investors-make", "risk-tolerance-how-much-fall-can-you-handle"],
    cta: IN_CTA,
  },
  {
    slug: "is-momentum-investing-good-in-india",
    title: "Is momentum investing good in India? What the evidence shows",
    description: "Momentum picks shares that have been rising. See how it works in Indian markets, which indices track it, when it has failed and what to check before you use it.",
    category: "Strategies",
    hub: "india",
    date: D,
    keywords: ["momentum investing India", "momentum strategy Nifty", "momentum stocks India", "Nifty momentum index", "does momentum work in India"],
    intro: "Momentum means buying shares that have risen the most lately. It is one of the most studied ideas in investing, and it is used in India too. It also has a sharp downside that is worth knowing first.",
    takeaways: [
      "Momentum has worked on average in many countries over many decades, but not in every year.",
      "NSE publishes momentum indices, such as the Nifty200 Momentum 30, and some funds follow them.",
      "Momentum can fall hard when the market turns suddenly. Look at the biggest fall before you start.",
    ],
    sections: [
      { h: "The idea in one line", p: [
        "Shares that have risen strongly over the past several months have, on average, kept doing better than others for a while. Research by Jegadeesh and Titman in 1993 found this in US shares, and later studies found it in many other markets.",
      ] },
      { h: "Momentum in India", p: [
        "NSE publishes momentum indices that pick the strongest-rising shares from a larger list, such as the Nifty200 Momentum 30 and the Nifty Midcap150 Momentum 50. Mutual funds and ETFs follow some of them, so you can see how the idea has done in Indian prices.",
      ] },
      { h: "How a momentum list usually works", p: [
        "Rank shares by how much they rose over a set period, often leaving out the most recent weeks. Hold the top few in equal amounts. Check the list on fixed dates, and replace shares that no longer rank well.",
      ] },
      { h: "When momentum goes wrong", p: [
        "Momentum can fall sharply after a big market fall, when the shares that dropped most bounce back first. It can also lag when leadership changes often. Smaller companies add more ups and downs.",
      ] },
      { h: "Costs and tax", p: [
        "A momentum list changes more often than an index fund, so there are more orders, and more short-term gains. These reduce what you keep, so look at results after charges, and think about tax.",
      ] },
      { h: "What to check", p: [
        "Check that the test used the companies that were in the list at each past date, not only today's list. Check that costs are included. Compare with an index of similar companies and look at the biggest fall.",
      ] },
    ],
    faq: [
      ["Does momentum investing work in Indian stocks?", "In past data it has done well in some periods and badly in others. A back test is not a promise, and results depend on costs and the dates chosen."],
      ["Is a momentum strategy risky?", "Yes. It can fall sharply when markets reverse, and a list of 10 to 15 shares is more concentrated than an index fund."],
      ["How often does a momentum list change?", "It depends on the rules. Some check every few weeks, some every few months. More checks mean more orders and more charges."],
    ],
    related: ["momentum-investing-explained", "sp500-momentum-strategy", "how-to-read-a-backtest"],
    cta: IN_CTA,
  },
  {
    slug: "how-to-open-a-demat-account",
    title: "How to open a demat account in India: steps, documents and costs",
    description: "What a demat account is, the documents you need, how online opening works, the charges to compare and how to choose a broker. A step-by-step guide.",
    category: "Getting started",
    hub: "india",
    date: D,
    keywords: ["how to open a demat account", "demat account documents", "demat account charges", "best demat account India", "demat vs trading account"],
    intro: "A demat account is where your shares live. Opening one takes about a day online. Here is what you need and what to compare.",
    takeaways: [
      "A demat account holds shares electronically. A trading account places the orders. Brokers open both together.",
      "You need PAN, Aadhaar, a bank account and a signature.",
      "Compare the account fee, the charge per order and the yearly fee, not only the advertising.",
    ],
    sections: [
      { h: "What a demat account is", p: [
        "Shares in India are held in electronic form with a depository, NSDL or CDSL. Your demat account is your account with one of them, through a broker called a depository participant. Your shares sit in your name, not the broker's.",
      ] },
      { h: "Documents you need", p: [
        "PAN card, Aadhaar linked to your mobile, a bank account in your name, a cancelled cheque or recent bank statement, a photo, and a signature. Some brokers also ask for proof of income if you want to trade in futures and options.",
      ] },
      { h: "The online steps", p: [
        "Choose a broker, enter your mobile and PAN, complete the Aadhaar verification, upload documents, sign with an e-signature and complete a short video check. Accounts are often active within one or two working days.",
      ] },
      { h: "What to compare", p: [
        "Account opening fee. Yearly account fee. Charge per order, which can be a flat amount or a percentage. The fee when you sell shares, which depository participants charge for each company whose shares you sell. How good the app is, and how easy it is to get help.",
      ] },
      { h: "Keep it safe", p: [
        "Use a strong password and two-step login. Never share your OTP or your password. Check your holdings statement from the depository now and then. You get one by email each month if you have any activity.",
      ] },
    ],
    faq: [
      ["Is a demat account free?", "Some brokers do not charge to open one, but there can be a yearly fee and charges when you buy or sell. Always read the fee list."],
      ["Can I have more than one demat account?", "Yes. You can have more than one, with the same or different brokers."],
      ["Are my shares safe if the broker closes?", "Your shares are held with the depository in your name, so they are not the broker's property. You can move them to another broker."],
    ],
    related: ["how-to-invest-in-the-indian-stock-market", "hidden-costs-of-buying-and-selling-shares-in-india", "start-investing-with-a-small-amount-in-india"],
    cta: IN_CTA,
  },
  {
    slug: "hidden-costs-of-buying-and-selling-shares-in-india",
    title: "The costs of buying and selling shares in India, in plain words",
    description: "Brokerage, STT, exchange fees, GST, stamp duty and the depository fee: what each charge is, and how costs add up if you trade often.",
    category: "Costs",
    hub: "india",
    date: D,
    keywords: ["share trading charges India", "STT brokerage GST stamp duty", "cost of investing in shares", "demat charges", "hidden charges stock market"],
    intro: "Every order has more than one charge, and each is small. Together they matter, especially if a list changes often. Here is what you pay and why.",
    takeaways: [
      "On a delivery trade you pay brokerage, STT, exchange fees, GST, stamp duty and a depository fee when you sell.",
      "STT on delivery trades is 0.1% on both the buy and the sell, at the time of writing.",
      "The more often you trade, the more these add up. Ask how many orders a plan needs each year.",
    ],
    sections: [
      { h: "Brokerage", p: [
        "The fee your broker charges for each order. Some charge a flat amount, some a percentage, and some charge nothing for delivery trades. Always check what the broker earns from you elsewhere.",
      ] },
      { h: "Securities Transaction Tax (STT)", p: [
        "A tax the government collects on each trade. For shares bought and held in delivery, it is 0.1% on the buy and 0.1% on the sell at the time of writing.",
      ] },
      { h: "Exchange, SEBI and stamp charges", p: [
        "The exchange charges a very small fee on the value traded, SEBI collects a small turnover fee, and stamp duty applies to purchases. They are tiny per order, but not zero.",
      ] },
      { h: "GST", p: [
        "GST is charged on brokerage and some of the other fees, not on the value of the shares.",
      ] },
      { h: "Depository charge", p: [
        "When you sell shares from your demat account, the depository participant charges a small fixed fee for each company whose shares you sell that day.",
      ] },
      { h: "Price you get", p: [
        "A share you buy may cost a little more than the last price you saw, and a share you sell may fetch a little less. This gap is larger for small, rarely traded companies. It does not appear on your bill, but it is a real cost.",
      ] },
      { h: "Why trading often costs you", p: [
        "A list that changes every few weeks means more orders and more tax. A back test that leaves out costs looks better than real life. Always ask which charges were taken out of the past results.",
      ] },
    ],
    faq: [
      ["What is the total cost of buying shares in India?", "It depends on your broker and the value of the trade. Add brokerage, STT, exchange and SEBI fees, GST, stamp duty, and the depository fee when you sell."],
      ["Are delivery trades cheaper than intraday?", "Delivery trades can have no brokerage at some brokers, but the STT is higher. Intraday has lower STT but more orders."],
      ["Do the back-tested returns include these costs?", "Check each basket page. Ours state what is and is not taken out of the figures."],
    ],
    related: ["capital-gains-tax-on-shares-in-india", "how-to-read-a-backtest", "how-to-open-a-demat-account"],
    cta: IN_CTA,
  },
];
