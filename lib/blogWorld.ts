// Guides on US stocks and funds for readers in any country. Each one leads to the US baskets.
// Educational, not investment advice. Tax rates for non-US investors depend on the country and change: only the US
// statutory rates and a few well-known treaty facts are given, with a pointer to a tax adviser. No fund fees or index weights.
import type { Post } from "./blog";

const US_CTA = {
  title: "See the US baskets",
  text: "Three rules-based baskets of S&P 500 shares, with past results and biggest falls in US dollars. Contact our team for access.",
  href: "/us-stocks",
  label: "See US stock baskets →",
  secondary: { href: "/strategies", label: "See all baskets" },
};

const D = "2026-12-25";

export const worldPosts: Post[] = [
  {
    slug: "what-is-the-sp-500",
    title: "What is the S&P 500? How it works and how to invest",
    description: "The S&P 500 holds about 500 of the largest US companies. Learn how companies get in, how the index is weighted, what moves it and the ways to invest in it.",
    category: "US stocks",
    hub: "us",
    global: true,
    date: D,
    keywords: ["what is the S&P 500", "S&P 500 explained", "how to invest in the S&P 500", "S&P 500 index fund", "S&P 500 companies"],
    intro: "The S&P 500 is the most followed measure of the US stock market. When people say the market went up, they usually mean this index. It is worth knowing what is inside it.",
    takeaways: [
      "It holds about 500 of the largest US companies and covers roughly 80% of the value of the US stock market.",
      "It is weighted by company size, so the biggest companies move it the most.",
      "You cannot buy the index itself, but index funds and ETFs hold the same shares.",
    ],
    sections: [
      { h: "What it is", p: [
        "The S&P 500 is a list of about 500 large companies listed in the US. S&P Dow Jones Indices runs it. It is used as a scoreboard for the market and as the list that many index funds copy.",
      ] },
      { h: "How a company gets in", p: [
        "A committee decides. A company must be large enough, listed in the US, easy to trade, and have made profit recently. Companies can be added and removed, so the list changes over time, and companies that shrink or are bought leave.",
      ] },
      { h: "How it is weighted", p: [
        "Each company's weight is its market value, adjusted for the shares the public can trade. A company that is worth ten times more has ten times the weight. So a small number of very large companies can move the index a lot.",
      ] },
      { h: "Price index or total return", p: [
        "The headline number counts price changes only. A total return version adds the dividends back and grows faster over long periods. Check which one a chart shows.",
      ] },
      { h: "Ways to invest", p: [
        "Buy an index fund or an ETF that copies it, which is the cheapest and simplest way. Buy a few of the shares yourself. Or follow a list built from the S&P 500 using rules, for example by choosing shares with the strongest price trend.",
      ] },
      { h: "What it does not tell you", p: [
        "It is only the US, and only large companies. It has fallen by more than a third in bad years, such as 2008 and early 2020. It can also stay below an old high for years.",
      ] },
    ],
    faq: [
      ["Can I buy the S&P 500 directly?", "No. You buy an index fund or ETF that holds the same companies. They follow it closely, minus a small fee."],
      ["How many companies are in the S&P 500?", "About 500. The number can be slightly higher, because a few companies have more than one class of shares."],
      ["Is the S&P 500 safe?", "It is spread over many companies, but it can still fall sharply in a bad market. Nothing about it is guaranteed."],
    ],
    related: ["sp500-vs-nasdaq-100-vs-dow-jones", "how-concentrated-is-the-sp-500", "sp500-momentum-strategy"],
    cta: US_CTA,
  },
  {
    slug: "sp500-vs-nasdaq-100-vs-dow-jones",
    title: "S&P 500 vs Nasdaq 100 vs Dow Jones: what is the difference?",
    description: "Three famous US indices compared: how many companies each holds, how they are weighted, how much technology they hold and which one tracks the whole market best.",
    category: "US stocks",
    hub: "us",
    global: true,
    date: D,
    keywords: ["S&P 500 vs Nasdaq 100", "Dow Jones vs S&P 500", "difference between Nasdaq and S&P 500", "US stock indices compared"],
    intro: "News reports mention all three. They are not the same list and not the same weighting, and the difference matters when you pick a fund.",
    takeaways: [
      "The Dow holds 30 companies and is weighted by share price. The S&P 500 holds about 500 and the Nasdaq 100 holds 100, both weighted by size.",
      "The Nasdaq 100 has more technology and no large financial companies. The S&P 500 is the widest of the three.",
      "A bigger list is not always less risky if the largest few companies dominate it.",
    ],
    sections: [
      { h: "Dow Jones Industrial Average", p: [
        "The Dow is 30 large US companies, picked by a committee. It is weighted by share price, not company size, so a share with a high price moves it more than a bigger company with a lower price. This makes it less useful as a picture of the market.",
      ] },
      { h: "S&P 500", p: [
        "About 500 large companies across all sectors, weighted by size. It is the most common choice to track the US market.",
      ] },
      { h: "Nasdaq 100", p: [
        "The 100 largest non-financial companies listed on the Nasdaq exchange. It leans strongly to technology and related companies, and it holds no banks or insurers. It has grown faster in many recent years and has fallen harder in others, such as 2022.",
      ] },
      { h: "Overlap", p: [
        "Many of the biggest companies are in both the S&P 500 and the Nasdaq 100, so owning both does not give much extra variety.",
      ] },
      { h: "How to choose", p: [
        "For the broad market, the S&P 500 is the usual start. If you want more technology, the Nasdaq 100 does that, with larger swings. The Dow is better as a headline than as an investment list.",
      ] },
    ],
    faq: [
      ["Is the Nasdaq 100 riskier than the S&P 500?", "Usually, because it has fewer companies and more technology. It has had larger falls in some years."],
      ["Why is the Dow weighted by price?", "It dates back to 1896, when a simple average of prices was easy to calculate. The method stayed."],
      ["Which US index is best?", "It depends on what you want. The S&P 500 is the usual broad choice. None is best in every period."],
    ],
    related: ["what-is-the-sp-500", "how-concentrated-is-the-sp-500", "equal-weight-vs-market-cap-weight"],
    cta: US_CTA,
  },
  {
    slug: "us-stock-market-hours-by-country",
    title: "US stock market hours in India, UAE, UK and Singapore time",
    description: "NYSE and Nasdaq trade 9:30 am to 4:00 pm New York time. See that in India, UAE, UK and Singapore time, winter and summer, plus holidays.",
    category: "US stocks",
    hub: "us",
    global: true,
    date: D,
    keywords: ["US stock market hours in India", "NYSE timing IST", "US market open time UAE", "US stock market time Singapore", "NYSE hours UK time"],
    intro: "US shares trade while much of the world is asleep. Here are the hours in the main time zones, and why they shift twice a year.",
    takeaways: [
      "The regular US session is 9:30 am to 4:00 pm New York time, Monday to Friday.",
      "India: 8:00 pm to 2:30 am in winter, and 7:00 pm to 1:30 am in summer.",
      "The gap changes when clocks change in the US in March and in November, and for a few weeks when the US and Europe change on different dates.",
    ],
    sections: [
      { h: "Regular hours", p: [
        "The New York Stock Exchange and the Nasdaq are open from 9:30 am to 4:00 pm New York time, Monday to Friday. Many brokers also offer trading before the open, from about 4:00 am, and after the close, until about 8:00 pm, with thinner trading and wider price gaps.",
      ] },
      { h: "India (IST, UTC+5:30)", p: [
        "While US clocks are on standard time, from early November to mid March: 8:00 pm to 2:30 am. During US summer time, from mid March to early November: 7:00 pm to 1:30 am.",
      ] },
      { h: "United Arab Emirates (UTC+4)", p: [
        "Standard time in the US: 6:30 pm to 1:00 am. US summer time: 5:30 pm to 12:00 midnight.",
      ] },
      { h: "United Kingdom", p: [
        "Normally 2:30 pm to 9:00 pm UK time. For about three weeks in March, and again for a week or so around the end of October and the start of November, the US and the UK change their clocks on different dates, and the session is an hour earlier, 1:30 pm to 8:00 pm.",
      ] },
      { h: "Singapore (UTC+8)", p: [
        "US standard time: 10:30 pm to 5:00 am. US summer time: 9:30 pm to 4:00 am.",
      ] },
      { h: "Holidays", p: [
        "US exchanges close on US public holidays, such as Thanksgiving, Christmas and the Fourth of July, and close early, at 1:00 pm New York time, on a few days such as the day after Thanksgiving. The exchanges publish the calendar.",
      ] },
      { h: "Does it matter for a list that changes every few weeks?", p: [
        "Not much. You can place orders at any time your broker allows, and many accept orders for the next session, so you do not have to stay up. Check how your broker handles orders placed outside hours.",
      ] },
    ],
    faq: [
      ["What time does the US stock market open in India?", "At 7:00 pm IST during US summer time and 8:00 pm IST during US standard time."],
      ["Can I trade US stocks any time?", "Only during the regular session and extended hours. Outside them, orders wait for the next session."],
      ["Does the US market close for lunch?", "No. The regular session runs without a break."],
    ],
    related: ["how-to-invest-in-us-stocks-from-outside-the-us", "how-to-choose-a-us-broker-from-abroad", "indian-stock-market-basics-for-foreign-investors"],
    cta: US_CTA,
  },
  {
    slug: "etf-vs-stocks-vs-stock-basket",
    title: "ETF vs individual stocks vs a rules-based basket: which fits you?",
    description: "How an ETF, a handful of stocks you pick yourself and a rules-based basket differ in cost, risk, tax and effort, with the weak points of each laid out.",
    category: "Getting started",
    hub: "us",
    global: true,
    date: D,
    keywords: ["ETF vs stocks", "should I buy ETFs or individual stocks", "stock basket vs ETF", "model portfolio vs ETF", "index fund vs stock picking"],
    intro: "These are the three common ways to own shares. They are not rivals, and many people use more than one. The point is to know what each is good at.",
    takeaways: [
      "An ETF spreads money across many companies in one purchase, at low cost.",
      "Single stocks give the most control and the most risk.",
      "A rules-based basket is a short list chosen by fixed rules. You buy it yourself, and it is more concentrated than an ETF.",
    ],
    sections: [
      { h: "ETFs", p: [
        "An exchange-traded fund holds many shares and trades like one share. A fund that copies an index is cheap and wide, and it needs almost no decisions. Its weakness is that you get the whole index, good and bad, and it can fall with the market.",
      ] },
      { h: "Individual stocks", p: [
        "You choose each company. If you choose well, you can do better than an index. If not, you can do much worse. Studies of private investors show most who pick their own shares trail the market after costs and mistakes. A few shares also move far more than an index.",
      ] },
      { h: "A rules-based basket", p: [
        "A basket is 10 to 15 shares chosen by written rules and checked on fixed dates. You can see what you own and why, and the past results show how the rules did. It has fewer holdings than an ETF, so it swings more, and it trades more, so costs and tax are higher.",
      ] },
      { h: "Cost and tax", p: [
        "An index ETF has the lowest yearly cost. Single stocks have trading costs only when you trade. A basket that changes every few weeks means more orders, and more taxable sales.",
      ] },
      { h: "A simple way to think", p: [
        "Use an ETF for the core of your money. Use single stocks or a basket for a smaller part, if you want to try something more specific and can accept a larger fall.",
      ] },
    ],
    faq: [
      ["Are ETFs safer than single stocks?", "Usually, because they spread your money over many companies. They are still subject to market falls."],
      ["Can a basket beat an ETF?", "In some periods, yes, and in others, no. Past results show how rules behaved, and are not a promise."],
      ["Do I need a lot of money for a basket?", "Each basket page shows its starting amount, and many brokers allow part shares, which lowers it."],
    ],
    related: ["what-is-a-stock-basket", "how-many-stocks-should-you-own", "india-etfs-for-us-investors"],
    cta: US_CTA,
  },
  {
    slug: "fractional-shares-explained",
    title: "Fractional shares explained: owning part of a share",
    description: "Fractional shares let you buy part of an expensive stock with a small amount. See how they work, what brokers allow, and the limits on moving and selling them.",
    category: "US stocks",
    hub: "us",
    global: true,
    date: D,
    keywords: ["fractional shares", "buy part of a share", "fractional shares US stocks", "invest $100 in expensive stock", "fractional investing"],
    intro: "A single share of some US companies costs hundreds or thousands of dollars. Fractional shares let you buy a slice of one for any amount you choose.",
    takeaways: [
      "You buy a dollar amount, and the broker gives you that part of a share.",
      "They make small baskets and monthly investing practical.",
      "Check what your broker allows: some limit order types, trading hours or transfers.",
    ],
    sections: [
      { h: "How they work", p: [
        "If a share costs $500 and you invest $100, you own 0.2 of a share. Your slice rises and falls in line with the share, and you get a matching part of any dividend.",
      ] },
      { h: "Why they matter for a basket", p: [
        "A basket of 15 shares with one-share purchases could need many thousands of dollars. With part shares you can hold all 15 for around $1,000, with each share in the intended proportion.",
      ] },
      { h: "The catches", p: [
        "Some brokers allow fractional orders only for certain shares, only as market orders, or only in set trading windows. Some do not let you move a fractional holding to another broker, so it may be sold when you leave. Voting rights may be limited.",
      ] },
      { h: "What to ask before you start", p: [
        "Does the broker offer part shares on every share in the list? Is there a minimum amount per order? What happens to part shares if you want to move? Is there a fee per order, and how much does it cost on small orders?",
      ] },
    ],
    faq: [
      ["Do fractional shares pay dividends?", "Yes, in proportion to the part you own."],
      ["Can I sell part of a fractional share?", "You can sell all or part of your holding, depending on the broker."],
      ["Can I move fractional shares to another broker?", "Often not. Many brokers sell them first, so check before you start."],
    ],
    related: ["how-to-choose-a-us-broker-from-abroad", "etf-vs-stocks-vs-stock-basket", "how-to-invest-in-us-stocks-from-outside-the-us"],
    cta: US_CTA,
  },
  {
    slug: "us-dividend-tax-for-non-us-investors",
    title: "US dividend tax for non-US investors: W-8BEN and treaty rates",
    description: "How the US taxes dividends paid to people abroad: what a W-8BEN form does, why 30% is the default, how treaties reduce it, and Irish-domiciled ETFs.",
    category: "Tax",
    hub: "us",
    global: true,
    date: D,
    updated: D,
    keywords: ["US dividend withholding tax non-resident", "W-8BEN", "30% withholding tax US stocks", "US tax treaty dividends", "dividend tax foreign investors"],
    intro: "If you live outside the US and own US shares, the US takes some tax from each dividend before it reaches you. How much depends on a form and on your country. This guide explains the main points. Rates and treaties change, so check them for your own case.",
    takeaways: [
      "The standard US withholding rate on dividends paid to non-residents is 30%.",
      "A W-8BEN form tells your broker you are a non-US person and lets a lower treaty rate apply, if your country has a treaty.",
      "Countries with no treaty, such as the UAE and Singapore, usually pay the full 30%.",
    ],
    sections: [
      { h: "The default rule", p: [
        "When a US company pays a dividend to someone who is not a US person, the US requires the payer to withhold tax. The standard rate is 30%. Your broker takes it before crediting you.",
      ] },
      { h: "What W-8BEN does", p: [
        "A W-8BEN is a form you give your broker that says who you are, where you live for tax, and which treaty you claim. Without it, you may face the full 30% or other problems. It must be renewed every few years.",
      ] },
      { h: "Treaty rates", p: [
        "Many countries have a tax treaty with the US that lowers the rate on dividends. For example, the UK and many European countries are often at 15%, and India at 25% for most share dividends. The UAE and Singapore have no comprehensive income tax treaty with the US, so the 30% usually applies. Look up your country's current rate.",
      ] },
      { h: "Credit in your home country", p: [
        "Your home country may let you claim the US tax as a credit against its own tax on the same dividend, up to a limit. Keep your broker's tax statements.",
      ] },
      { h: "Funds based outside the US", p: [
        "Some Europeans buy US shares through funds based in Ireland, which can get a lower treaty rate at the fund level. Many European and UK retail investors cannot buy US-listed ETFs at all because of local product rules, and use these funds instead.",
      ] },
      { h: "Gains are different", p: [
        "Profit from selling US shares is generally not taxed by the US for non-residents, though your home country may tax it. This is separate from dividends.",
      ] },
      { h: "Ask a tax adviser", p: [
        "Rules differ by country and by your own case. This is general information and not tax advice.",
      ] },
    ],
    faq: [
      ["How much tax do non-US investors pay on US dividends?", "30% unless a tax treaty and a W-8BEN reduce it. Rates under treaties vary by country."],
      ["Do I pay US tax on capital gains as a non-resident?", "Generally no, for US shares held as an investment. Your home country may tax them."],
      ["Do I need a W-8BEN?", "Almost every broker asks non-US residents for one. Without it, withholding can be at the full rate."],
    ],
    related: ["us-estate-tax-for-non-us-investors", "how-to-invest-in-us-stocks-from-outside-the-us", "how-to-choose-a-us-broker-from-abroad"],
    cta: US_CTA,
  },
  {
    slug: "us-estate-tax-for-non-us-investors",
    title: "US estate tax for non-US investors: the $60,000 rule explained",
    description: "Non-US investors who own US shares can face US estate tax above a low threshold when they die. See what counts, how to reduce the risk and why to ask a tax adviser.",
    category: "Tax",
    hub: "us",
    global: true,
    date: D,
    updated: D,
    keywords: ["US estate tax non-resident", "US estate tax foreigners", "estate tax US stocks $60,000", "US situs assets", "US ETFs estate tax non-US"],
    intro: "Most people who buy US shares from abroad never hear about this until it is too late. US estate tax can apply to US shares owned by people who die as non-residents, above a low amount. It is worth knowing about before you build a large US portfolio.",
    takeaways: [
      "For non-US residents, the tax-free amount on US assets is only $60,000, under current rules.",
      "Above that, estate tax rates can be high, up to 40%.",
      "A few countries have treaties that help. Some investors hold US exposure through structures that are not US assets.",
    ],
    sections: [
      { h: "What the rule says", p: [
        "A person who is not a US resident or citizen can have US estate tax charged on the value of their US assets when they die. The exemption for non-residents is $60,000, much lower than for Americans.",
      ] },
      { h: "What counts as a US asset", p: [
        "Shares of US companies and US-listed funds count, even if you hold them through a broker in your own country. Shares of a non-US fund that holds US stocks are generally not treated the same way, though the details matter.",
      ] },
      { h: "Rates", p: [
        "Above the exemption, the tax is charged on a sliding scale that rises to 40% on the top part of the estate. A relatively modest US portfolio can be affected.",
      ] },
      { h: "Treaties", p: [
        "A small number of countries have estate tax treaties with the US that raise the exemption or give credits. Many countries, including India, do not. Check whether yours does.",
      ] },
      { h: "What investors do", p: [
        "Some keep US holdings under the exemption, some use non-US funds, some hold US shares through a company or trust set up with advice. Each has costs and trade-offs.",
      ] },
      { h: "Talk to an adviser", p: [
        "This is a general warning, not tax advice. The right answer depends on your country, your family and the size of the portfolio.",
      ] },
    ],
    faq: [
      ["Does US estate tax apply to me if I buy US stocks from India?", "It can, because the shares count as US assets. The exemption for non-residents is low. Speak to a tax adviser."],
      ["Do US ETFs count as US assets for estate tax?", "Yes, a US-listed ETF is usually a US asset."],
      ["How can I reduce the risk?", "Options include keeping the value low, using non-US funds or other structures. Each has trade-offs, so ask an adviser."],
    ],
    related: ["us-dividend-tax-for-non-us-investors", "how-to-invest-in-us-stocks-from-outside-the-us", "how-to-invest-in-us-stocks-from-india"],
    cta: US_CTA,
  },
  {
    slug: "how-concentrated-is-the-sp-500",
    title: "How concentrated is the S&P 500? The few-giants risk",
    description: "A few very large companies make up a big share of the S&P 500. See why it matters, and how an equal-weight or rules-based list differs.",
    category: "Risk",
    hub: "us",
    global: true,
    date: D,
    keywords: ["S&P 500 concentration", "top 10 stocks S&P 500 weight", "Magnificent Seven risk", "index fund concentration risk", "is the S&P 500 diversified"],
    intro: "An S&P 500 fund holds about 500 companies, so it looks very diversified. But a few giants make up a large part of its value, so what happens to them matters more than what happens to the other 490.",
    takeaways: [
      "The index is weighted by size, so the largest companies have the biggest effect.",
      "In recent years the 10 largest have made up roughly a third or more of the index. Check a fund company's page for today's figure.",
      "That means an S&P 500 fund is more tied to a few technology giants than the number 500 suggests.",
    ],
    sections: [
      { h: "How weights work", p: [
        "Each company's weight is its market value divided by the total. When a few companies grow much faster than the rest, their weight rises, and the index becomes more dependent on them, without anyone making a decision.",
      ] },
      { h: "Why it matters", p: [
        "If the top ten are doing well, the index does well. If they fall together, the whole index falls, even if most of the other companies are steady. Many of the largest companies are in the same industry and are linked to the same themes.",
      ] },
      { h: "It has happened before", p: [
        "Markets have been this concentrated before, and the leaders were later replaced. Being large does not stop a company from falling behind.",
      ] },
      { h: "Ways to reduce concentration", p: [
        "Use an equal-weight fund, which gives each company the same weight. Add other markets or other kinds of companies. Or hold a rules-based list that chooses by a different measure, such as price trend, so the weight is not set by size alone.",
      ] },
      { h: "No free lunch", p: [
        "A different weighting changes the risks, it does not remove them. An equal-weight fund has more small and mid-size companies, and it trades more. A rules-based list holds fewer companies and can fall far more than the index.",
      ] },
    ],
    faq: [
      ["Is the S&P 500 too concentrated?", "That is a matter of view. It is more concentrated than the number of holdings suggests. Whether it fits you depends on your goals."],
      ["What is the alternative to a market-cap index?", "Equal-weight funds, factor funds, and rules-based baskets are some alternatives. Each has different risks."],
      ["Does owning an S&P 500 fund diversify me across the world?", "No. It holds only large US companies."],
    ],
    related: ["equal-weight-vs-market-cap-weight", "what-is-the-sp-500", "diversification-explained"],
    cta: US_CTA,
  },
  {
    slug: "how-to-choose-a-us-broker-from-abroad",
    title: "How to choose a broker for US stocks if you live outside the US",
    description: "What to check before opening an account for US shares from another country: regulation, custody, fees, currency costs, part shares and tax forms.",
    category: "US stocks",
    hub: "us",
    global: true,
    date: D,
    keywords: ["best broker for US stocks non-US residents", "buy US stocks from abroad broker", "broker for international investors", "how to choose a broker US stocks"],
    intro: "A broker is where your shares live and how you reach the US market. A weak choice can cost you more than a bad share. This checklist works anywhere, and we do not recommend any one broker.",
    takeaways: [
      "Check that the broker accepts customers from your country and is regulated where it operates.",
      "Find out who actually holds your shares, and whether they are in your name.",
      "Add up every cost: trading fee, currency exchange, inactivity fee, withdrawal fee and the cost of part shares.",
    ],
    sections: [
      { h: "1. Is it regulated, and where?", p: [
        "Look for regulation in a major market, such as the US (SEC and FINRA), the UK or Singapore, or your own regulator for local apps. A US broker is normally covered by SIPC, which protects against the broker failing, up to set limits. It does not protect against market losses.",
      ] },
      { h: "2. Who holds your shares?", p: [
        "A global broker may hold shares in your name at a US custodian. A local app may buy US shares through a partner and hold them for you in a pooled account. Both can be fine, but you should know which one you are using.",
      ] },
      { h: "3. Fees you can see and ones you cannot", p: [
        "Trading commission, inactivity fees, withdrawal fees, data fees. And the currency exchange rate when you add or take out money, which is often the biggest cost and is not shown as a fee.",
      ] },
      { h: "4. Part shares and order types", p: [
        "If you want a basket of 10 to 15 shares from a small amount, you need part shares on every share in the list. Check which order types are allowed, and the trading windows.",
      ] },
      { h: "5. Tax forms and reports", p: [
        "A broker should handle the W-8BEN form and give you a year-end statement that you can use for your home country's tax return.",
      ] },
      { h: "6. Money in and out", p: [
        "How do you send money? Bank transfer, card, local payment? How long does it take, and what does it cost? Can you withdraw back to your own bank account, in your own currency?",
      ] },
      { h: "7. Support", p: [
        "Try the help line before you put in money. When something goes wrong with a transfer, good support is worth a lot.",
      ] },
    ],
    faq: [
      ["Which is the best broker for US stocks outside the US?", "It depends on your country and what you value. Compare the points above for two or three brokers that accept you."],
      ["Is my money safe with an online broker?", "Check regulation and protection schemes. They protect against a broker's failure, not against falls in the market."],
      ["Can I use my local broker for US stocks?", "Many local brokers and apps offer US shares through a partner. Check the costs and who holds the shares."],
    ],
    related: ["how-to-invest-in-us-stocks-from-outside-the-us", "fractional-shares-explained", "us-dividend-tax-for-non-us-investors"],
    cta: US_CTA,
  },
  {
    slug: "equal-weight-vs-market-cap-weight",
    title: "Equal weight vs market-cap weight explained",
    description: "A market-cap portfolio gives big companies big weights. An equal-weight one gives every share the same amount. See how each behaves and what it costs.",
    category: "Strategies",
    hub: "us",
    global: true,
    date: D,
    keywords: ["equal weight vs market cap weight", "equal weight S&P 500", "equal weighted portfolio", "portfolio weighting methods", "cap weighted index"],
    intro: "Once you choose which shares to hold, you must decide how much goes into each. The two common answers give very different portfolios.",
    takeaways: [
      "Market-cap weighting puts more money in bigger companies. Equal weighting puts the same amount in every share.",
      "Equal weighting holds relatively more smaller companies, and needs more trading to stay equal.",
      "Neither wins in every period.",
    ],
    sections: [
      { h: "Market-cap weighting", p: [
        "Each company's share of the portfolio is its share of the total market value. It needs no trading as prices move, because the weights move on their own. It also means the biggest companies dominate.",
      ] },
      { h: "Equal weighting", p: [
        "Each share gets the same amount, for example 1/15 of the money in a 15-share list. When prices move, you trim what rose and add to what fell on set dates to bring them back to equal.",
      ] },
      { h: "How they behave", p: [
        "Equal weighting does better when smaller companies in the list outperform, and worse when a few giants lead. Market-cap weighting does the opposite. Equal weighting has more trading, so more costs and tax.",
      ] },
      { h: "Which do baskets use", p: [
        "Many rules-based baskets use equal amounts, so no single share decides the result. Each share is checked on fixed dates and amounts are set again.",
      ] },
    ],
    faq: [
      ["Is equal weight better than market-cap weight?", "Not in every period. Results depend on whether large or smaller companies lead."],
      ["Does equal weight cost more?", "Usually yes, because it trades more to stay equal."],
      ["Is equal weight more diversified?", "It is less concentrated in the largest companies, but it is not safer in a falling market."],
    ],
    related: ["how-concentrated-is-the-sp-500", "rebalancing-explained", "what-is-the-sp-500"],
    cta: US_CTA,
  },
];
