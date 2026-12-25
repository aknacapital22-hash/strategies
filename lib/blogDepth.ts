// Extra sections added to the end of articles: worked examples, checklists and common mistakes. They are kept apart from the
// articles so each article file stays short enough to read. blog.ts adds them to the article with the same slug.
// Examples use round numbers made up for teaching. They are not results of any basket. No currency symbol where it does not need one.
import type { Section } from "./blog";

export const extraSections: Record<string, Section[]> = {
  // ----- the first six articles -----
  "how-to-read-a-backtest": [
    { h: "A worked example", p: [
      "Two lists both show growth of 15% a year. List A covers twelve years and includes the falls of 2018 and 2020, with a biggest fall of 25%. List B covers six years of mostly rising prices, uses only the companies in the index today, and had a biggest fall of 45%.",
      "The headline is the same, but A is far more believable. It has seen a bad stretch. B skipped the companies that dropped out, and its short period says little about what happens when prices fall for a long time.",
    ] },
    { h: "Questions to ask any provider", p: [
      "Which dates does the test cover? Which companies were in the list on each past date? Which costs were taken out? When were the rules written, before or after the results were seen? Is there any record of real lists published in advance? Honest providers answer these plainly. If answers are vague, treat the numbers as an advertisement.",
    ] },
  ],
  "max-drawdown-explained": [
    { h: "A worked example", p: [
      "Money grows from 100 to 150, then falls to 90, then recovers to 120. The biggest fall is measured from the high of 150 to the low of 90: a drop of 40%. To get back to 150 from 90 you need a rise of about 67%, not 40%.",
    ] },
    { h: "Biggest fall versus a bad year", p: [
      "A year that ends down 10% can hide a drop of 30% in the middle of the year that partly recovered. The biggest fall looks at the whole path from peak to trough, so it shows the worst stretch, not just the year-end number. Check whether it was worked out from daily or monthly prices, because monthly prices can hide the deepest point.",
    ] },
    { h: "Comparing two lists", p: [
      "If two lists grew the same, the one with the smaller biggest fall was easier to hold. If one grew more but fell much further, ask whether you would really have stayed through the fall. A figure you cannot live with is not a good figure.",
    ] },
  ],
  "cagr-vs-average-returns": [
    { h: "The formula", p: [
      "CAGR = (final amount divided by starting amount) raised to the power of one over the number of years, minus one. If 100 became 200 in six years, the CAGR is about 12.2% a year, because 1.122 multiplied by itself six times is about 2.",
    ] },
    { h: "Why the average can mislead", p: [
      "Say a list rises 50% in one year and falls 50% the next. The average is 0%. But 100 rises to 150 and then falls to 75, a loss of 25%. The CAGR is about minus 13% a year. The more the returns jump around, the bigger the gap between the average and what you actually kept.",
    ] },
    { h: "What CAGR still hides", p: [
      "It says nothing about the path. Two lists can have the same CAGR, and one can have gone through a fall of 50% on the way. It also depends heavily on the start and end dates. Use CAGR together with the biggest fall and the year-by-year returns.",
    ] },
  ],
  "momentum-investing-explained": [
    { h: "A simple example", p: [
      "Rank 100 shares by how much each rose over the past twelve months, ignoring the most recent month, which tends to reverse. Hold the top 15 in equal amounts. Four weeks later, rank again. Keep any share that is still near the top, and swap those that have dropped down the ranking.",
    ] },
    { h: "Why people use it, and why it can hurt", p: [
      "It is simple, it can be written as rules, and it has worked on average in many markets for many years. But it tends to lag when the market turns sharply, it trades often, and a short list holds few companies. Read the biggest fall in the past results before you decide.",
    ] },
  ],
  "rebalancing-explained": [
    { h: "A worked example", p: [
      "You start with 50% in shares and 50% in a steady fund. Shares double while the fund stays flat, so you now hold about 67% in shares. Rebalancing sells some shares and buys the fund, taking you back to 50 and 50. You lock in part of the gain and cut the risk you drifted into.",
    ] },
    { h: "Calendar or threshold", p: [
      "Some lists rebalance on fixed dates, such as every four weeks or every quarter. Others rebalance only when an amount drifts past a set limit. Fixed dates are easier to follow. Limits can trade less. Either way, the rule should be written down before you start.",
    ] },
    { h: "Costs and tax", p: [
      "Each rebalance means sales, and sales can create tax and charges. A list that changes a lot may have higher short-term gains. Ask what share of the list changed in the past, because it affects what you keep.",
    ] },
  ],
  // ----- India -----
  "start-investing-with-a-small-amount-in-india": [
    { h: "A first-year plan", p: [
      "Month 1: build an emergency fund and open a demat account. Months 2 to 12: invest a fixed amount on the same date each month. Choose one broad fund or a small list of shares. At the end of the year, look at what you paid in charges and how much the value moved. Do not change plans because of a bad month.",
    ] },
    { h: "Mistakes to avoid", p: [
      "Borrowing to invest. Putting a small amount into a single share because of a tip. Choosing a plan with a high yearly price for a small amount. Checking the value every day. Stopping after the first fall.",
    ] },
  ],
  "large-cap-mid-cap-small-cap-explained": [
    { h: "Which size suits which goal", p: [
      "Money you may need in a few years usually belongs with steadier large companies or in funds that hold bonds. Money for ten years or more can take some mid and small companies, if you can live with large swings. The right mix depends on how much fall you can accept.",
    ] },
    { h: "How to check a company's size", p: [
      "Exchanges and AMFI publish the lists, and most broker apps show market cap on each share's page. Remember that the figure moves every day with the price, so a company near the line can change group.",
    ] },
  ],
  "nifty-50-nifty-500-and-sensex-explained": [
    { h: "How an index is worked out", p: [
      "Most Indian indices use free-float market value. That is the share price multiplied by the number of shares that the public can actually trade, leaving out shares held by promoters and the government. The index is reviewed twice a year, and companies can be added or removed.",
    ] },
    { h: "Reading the news", p: [
      "When a report says the Nifty fell 1% today, it means the weighted value of those 50 companies fell by that much. Because it is weighted, three or four very large companies can move it more than the other 46 combined.",
    ] },
  ],
  "capital-gains-tax-on-shares-in-india": [
    { h: "Two worked examples", p: [
      "You buy shares for 100,000 and sell after 14 months for 180,000. The gain of 80,000 is long-term and falls under the 1.25 lakh yearly exemption, so there is no capital gains tax on it, if you have no other long-term gains that year.",
      "You sell the same shares after 8 months for the same 180,000. The gain of 80,000 is short-term, taxed at 20%, which is 16,000, plus any surcharge and cess that apply to you.",
    ] },
    { h: "What to keep for your return", p: [
      "Your broker gives a profit and loss statement for each financial year. Keep it with your contract notes. Tax software and a tax adviser use it to fill in the capital gains schedule. Check that dividends and charges are shown correctly.",
    ] },
  ],
  "model-portfolio-vs-pms-vs-mutual-fund": [
    { h: "Questions to ask before choosing", p: [
      "Who holds my money and shares? Who places the trades? What do I pay, and how is it charged? What is the smallest amount I can start with? What happens if I want to leave? What is the biggest fall in the past results? Is the provider registered, and can I check it?",
    ] },
    { h: "A common mix-up", p: [
      "People hear 'portfolio' and think someone is managing their money. A model portfolio is information. You decide, and you carry out the trades. That gives you control, and it also means you carry the effort and the responsibility for acting on time.",
    ] },
  ],
  "check-sebi-registration-and-avoid-stock-tip-scams": [
    { h: "Messages that should make you stop", p: [
      "A stranger adds you to a group where everyone is posting screenshots of profits. A caller says a share will double in a month. A person says they are from a well-known firm but writes from a personal number. A website asks you to pay into a personal bank account or UPI ID. You are told the offer ends today.",
    ] },
    { h: "Check the business as well as the number", p: [
      "Look for a real address, a working support email and a website that has existed for some time. Search the exact name along with the word complaint or scam. A registered number belonging to one firm can be copied by a fraud using another name, so match the name, the number and the payment account.",
    ] },
  ],
  "what-to-do-when-the-stock-market-falls": [
    { h: "What past falls looked like", p: [
      "Indian shares fell by more than half from January 2008 to March 2009, and took until late 2010 to get back to their old high. In early 2020 they fell by more than a third in about five weeks, and regained their old high within the year. Neither was the same, and the next one will not be either.",
    ] },
    { h: "A plan to write down now", p: [
      "Write down how much of your money is in shares, what you will do if they fall by a third, and the date when you will look at the plan again. Put it somewhere you will see it. When a fall comes, read the plan before you act.",
    ] },
  ],
  "is-momentum-investing-good-in-india": [
    { h: "What to look for in a momentum list", p: [
      "A clear ranking rule in plain words. A set of companies that is large enough to be easy to trade. A limit on how much changes at each check, so costs stay under control. Past results after costs, with the biggest fall shown. An honest statement that momentum can lag, and by how much, in past data.",
    ] },
    { h: "Where it fits", p: [
      "Some people use momentum for a part of their money next to a broad index fund. That way, a long weak patch for momentum does not decide their whole result.",
    ] },
  ],
  "how-to-open-a-demat-account": [
    { h: "Common mistakes", p: [
      "Choosing only on the lowest account fee, and ignoring the cost of each order. Not reading the fee list for selling shares. Using a mobile number or email that someone else controls. Sharing the one-time password. Opening an account through a link in an unknown message.",
    ] },
    { h: "Moving shares between brokers", p: [
      "You can move shares from one demat account to another with a transfer instruction. There may be a small charge. The shares stay in your name, and the purchase date stays the same for tax.",
    ] },
  ],
  "hidden-costs-of-buying-and-selling-shares-in-india": [
    { h: "Why a list that changes often costs more", p: [
      "Suppose a list changes five of its fifteen shares at each update and is updated 26 times a year. That is about 260 orders a year, five sells and five buys each time. Even if each order costs little, the total, together with the tax on the sales, can take a noticeable share of the gains.",
    ] },
    { h: "How to find your own number", p: [
      "Download your contract notes. Add up brokerage, taxes and fees for a year, and divide by the average value you held. That percentage is your real yearly cost of investing.",
    ] },
  ],
  // ----- from abroad -----
  "how-to-invest-in-indian-stocks-from-the-us": [
    { h: "A short checklist", p: [
      "Decide how much India you want. Check whether a US-listed India ETF already gives it. Look at the fund's holdings, size and yearly fee on the fund company's own site. Think about the currency. Keep records for US tax. Talk to a tax adviser before you open any account in India.",
    ] },
  ],
  "how-nris-invest-in-indian-stocks": [
    { h: "A short checklist", p: [
      "Which account will I use, NRE or NRO? Does my bank offer PIS? Which brokers accept customers from my country? What are the charges for opening and holding the account? How do I send money back? How will my gains be taxed in India and where I live?",
    ] },
    { h: "Where to confirm the rules", p: [
      "The RBI and SEBI websites carry the official rules. Banks that serve NRIs publish guides. Because details are explained differently by different sources, always get the answer for your own case in writing.",
    ] },
  ],
  "india-etfs-for-us-investors": [
    { h: "How to compare two funds", p: [
      "Open each fund company's page. Look at the top ten holdings and their share of the fund. Look at the number of holdings and the biggest sectors. Compare the yearly fee, the assets in the fund and the gap between the buy and sell price. Then compare the past falls, not only the growth.",
    ] },
  ],
  "why-invest-in-india-for-diversification": [
    { h: "Questions to ask yourself", p: [
      "Why do I want India: growth, variety or both? What do I already own that is linked to India? Could I sit through a fall of a third or more? Do I understand the currency risk? Am I choosing because of recent news?",
    ] },
  ],
  "nifty-50-vs-sp-500": [
    { h: "Mistakes people make when comparing", p: [
      "Using different dates for the two. Comparing a price index with a total return index. Mixing rupees and dollars. Looking only at the best recent years. Ignoring the fact that the S&P 500 is ten times larger by count and holds a different mix of businesses.",
    ] },
  ],
  "rupee-dollar-currency-risk": [
    { h: "A short checklist", p: [
      "Know which currency your goals are in. Compare the cost of changing money at two or more providers. Do not plan around a view on the exchange rate. Look at your total exposure, for example if your job and your home are already tied to one currency.",
    ] },
    { h: "How our baskets show it", p: [
      "The US baskets are shown in US dollars, because the shares are bought in a US account. The Indian baskets are in rupees. If your own currency is different, your result also depends on the exchange rate.",
    ] },
  ],
  "indian-stock-market-basics-for-foreign-investors": [
    { h: "Common order types", p: [
      "A market order buys or sells at the best price available now. A limit order sets the price you will accept. Delivery orders keep the shares in your account. Intraday orders must be closed the same day, and are not for long-term investing.",
    ] },
    { h: "Official sources", p: [
      "The NSE and BSE publish trading hours, holiday lists and index details. SEBI publishes the rules for investors and for providers of research. The RBI publishes rules for foreign exchange. Use them to check anything you read here.",
    ] },
  ],
  // ----- US and global -----
  "what-is-the-sp-500": [
    { h: "A short history", p: [
      "The Dow Jones average began in 1896 with a handful of industrial companies. The S&P 500, in its present form, began in 1957, and was built on 500 companies weighted by their size. Index funds that copy it came later and are now among the most common ways to invest.",
    ] },
    { h: "Reading the headlines", p: [
      "When a report says the S&P 500 fell 2%, it means the combined value of those companies fell by about that much that day. A number like 5,000 is only a level. What matters is how it changed and over what period.",
    ] },
  ],
  "sp500-vs-nasdaq-100-vs-dow-jones": [
    { h: "In one glance", p: [
      "Dow: 30 companies, weighted by share price. S&P 500: about 500 companies, weighted by size, across all sectors. Nasdaq 100: 100 non-financial companies on one exchange, weighted by size, with a strong lean to technology.",
    ] },
    { h: "What to watch for", p: [
      "Reports often quote them as if they were the same. A day when the Nasdaq 100 rises 2% and the Dow rises 0.3% says more about what is in them than about the economy.",
    ] },
  ],
  "us-stock-market-hours-by-country": [
    { h: "Placing orders when you are asleep", p: [
      "Most brokers let you place an order outside hours, and it is sent when the market opens. Use limit orders, so a price jump overnight does not fill you at a price you did not expect. Check how your broker treats orders that are still open at the end of the day.",
    ] },
    { h: "Daylight saving, in practice", p: [
      "The US moves its clocks on the second Sunday of March and the first Sunday of November. India and the UAE do not change their clocks, so the gap shifts by an hour twice a year. Check the time on the day you plan to trade, especially in March and early November.",
    ] },
  ],
  "etf-vs-stocks-vs-stock-basket": [
    { h: "A sample way to combine them", p: [
      "Some investors keep a broad index ETF for most of their money, for example 70% to 90%, and put a smaller part in a rules-based basket or a few shares. If the smaller part does badly, the core still holds. This is an example, not a recommendation.",
    ] },
    { h: "Costs compared", p: [
      "An ETF charges a yearly percentage inside the fund. Single shares charge nothing each year, but each trade may cost something. A basket charges a plan price and has costs on each trade. What matters is the total for the amount you invest.",
    ] },
  ],
  "fractional-shares-explained": [
    { h: "An example", p: [
      "With $1,000 and a 10-share list, you put $100 into each share, whatever the share price. A single share costing $900 would otherwise take almost all of your money. With part shares, you hold all ten in the right proportion, and the next update only needs small adjustments.",
    ] },
    { h: "Risks and limits", p: [
      "Part shares do not change the risk of the share. A smaller account can also mean small orders, which can be more costly if the broker has a minimum fee. Keep a record of what you hold, in case you move to another broker.",
    ] },
  ],
  "us-estate-tax-for-non-us-investors": [
    { h: "An example of the exemption", p: [
      "A person from outside the US holds $150,000 of US shares and ETFs when they die. The exemption is $60,000, so $90,000 is above it. The tax is worked out on that part, on a sliding scale. A family could have to deal with US forms and tax even though everything happened in another country.",
    ] },
  ],
  "how-concentrated-is-the-sp-500": [
    { h: "How to check your own fund", p: [
      "Open the fund company's page. Look at the top ten holdings and the percentage they make up together. Look at the sector breakdown. Do the same for any other fund you hold, because many hold the same giants, and your total may be more concentrated than it looks.",
    ] },
  ],
  "how-to-choose-a-us-broker-from-abroad": [
    { h: "Table to fill in for each broker", p: [
      "Accepts residents of my country: yes or no. Regulator and protection scheme. Who holds the shares. Trading fee. Currency exchange cost. Fee to withdraw. Part shares on every share I need. W-8BEN handled. Support hours and channels.",
    ] },
    { h: "Red flags", p: [
      "No clear regulator. Promises of returns. A request to send money to a personal account. Pressure to deposit quickly. Fees that are not explained. If a broker's sales message is about profits, not about the account, walk away.",
    ] },
  ],
  "equal-weight-vs-market-cap-weight": [
    { h: "A worked example", p: [
      "Three shares are worth 600, 300 and 100 in total, so the market-cap weights are 60%, 30% and 10%. An equal-weight list holds one third of the money in each. If the smallest share doubles, the equal-weight list gains more, because it held more of it. If the largest one doubles, the market-cap list gains more.",
    ] },
    { h: "Why many baskets use equal amounts", p: [
      "With equal amounts, no single share can dominate the result, and the rules do not depend on how large a company is. The price of that choice is that the list must be brought back to equal on fixed dates, which means selling a little of what has risen and buying a little of what has lagged.",
    ] },
    { h: "What to check", p: [
      "Ask how often the amounts are reset, what that costs in orders and tax, and how the list did against an index of similar companies over the same dates. A list that is reset very often can look good before costs and ordinary after them.",
    ] },
  ],
  // ----- basics -----
  "what-is-a-stock-basket": [
    { h: "What an update looks like", p: [
      "On the update date you see a short note: these shares are leaving, these are joining, and here are the new amounts. You compare with what you hold, place the orders you choose, and keep the rest. Nothing is bought or sold for you.",
    ] },
    { h: "Questions to ask about any basket", p: [
      "How are the shares chosen? How often does the list change? What did the biggest fall look like? Which costs are taken out of the past results? What will updates cost me? Who is providing the research, and are they registered where I live?",
    ] },
  ],
  "diversification-explained": [
    { h: "A simple example", p: [
      "Two shares each swing about 20% a year, and they move independently. Putting half your money in each cuts the swings to about 14%, because the two do not move together. Add more independent holdings and it falls further, though never to zero, because market-wide moves hit everything.",
    ] },
  ],
  "how-many-stocks-should-you-own": [
    { h: "What one bad share does", p: [
      "In a list of 10 equal holdings, a share that falls 50% takes 5% off the total. In a list of 30, the same fall takes off about 1.7%. That is the main reason wider lists feel calmer. It is also why each share in a short list needs to be chosen with a clear rule.",
    ] },
  ],
  "volatility-explained": [
    { h: "A comparison", p: [
      "List A returned 10% a year with a volatility of 12%. List B returned 10% a year with a volatility of 25%. They grew the same, but B was much bumpier. A holder of B was far more likely to sell in a bad month.",
    ] },
    { h: "Time and volatility", p: [
      "Over a single month, prices can move a lot. Over ten years, the ups and downs matter less compared with the growth, though they never disappear. That is one reason longer holding periods are easier to bear.",
    ] },
  ],
  "sharpe-ratio-explained": [
    { h: "A worked comparison", p: [
      "List A returned 12% with a volatility of 15% when the safe rate was 6%. Its ratio is 6 divided by 15, which is 0.4. List B returned 10% with a volatility of 8%. Its ratio is 4 divided by 8, which is 0.5. B had less return, but it earned more per unit of risk.",
    ] },
    { h: "Sharpe ratio and the biggest fall", p: [
      "The ratio uses everyday swings. The biggest fall shows the single worst stretch. A list can have a good ratio and still have had a fall of 40%, so use both. If the two point in different directions, trust the one that tells you about the loss you could not bear.",
    ] },
  ],
  "beta-and-alpha-explained": [
    { h: "Where to find a beta", p: [
      "Fund fact sheets and many broker apps show a beta for each share or fund, worked out against a market list over the past few years. Check which list it was measured against and over what period, because the same share can have different betas against different lists.",
    ] },
    { h: "Common misuses", p: [
      "Quoting alpha for one good year. Using a market list that does not match what the fund holds, so the numbers are unfair. Ignoring costs. Treating a low beta as safe when it hides concentration in one sector.",
    ] },
  ],
  "asset-allocation-explained": [
    { h: "Three example splits", p: [
      "A steadier mix could be 40% shares, 50% bonds, 10% gold. A middle mix could be 60% shares, 30% bonds, 10% gold. A growth mix could be 80% shares, 10% bonds and 10% gold. These are examples to show how the mix changes the ride, not a recommendation. Look at the past biggest fall of each and ask which you could live with.",
    ] },
  ],
  "compounding-explained": [
    { h: "Starting early, an example", p: [
      "Take an assumed steady 8% a year. Person A invests 10,000 a year from age 25 to 35, ten years, and then stops. Person B invests 10,000 a year from 35 to 65, thirty years. At 65, A has about 1.46 million and B about 1.13 million, though A paid in a third as much. Real returns are not steady, but the lesson holds: time matters most.",
    ] },
  ],
  "sip-vs-lump-sum-investing": [
    { h: "Three questions to decide", p: [
      "Do I have the money now, or do I earn it monthly? If I invest it all today and it falls by a third next month, will I stay calm? Would spreading it over six months help me stay with my plan? If the answers are 'now', 'no' and 'yes', spreading may suit you.",
    ] },
  ],
  "risk-tolerance-how-much-fall-can-you-handle": [
    { h: "A yearly check-up", p: [
      "Once a year, ask: Has my income changed? Do I need the money sooner? Did I get nervous in the last fall? Is my emergency fund enough? If the answers have changed, change the plan on a calm day, not during a fall.",
    ] },
  ],
  "behavioural-mistakes-investors-make": [
    { h: "A rule sheet you can copy", p: [
      "I will invest a fixed amount on a fixed date. I will not buy a share because of a tip or a headline. I will look at my investments only on set dates. If a fall is larger than my plan expected, I will write down why before I sell. I will keep an emergency fund so I never have to sell in a fall.",
    ] },
  ],
  "value-growth-and-momentum-factors": [
    { h: "How they behave in a fall", p: [
      "In a sharp market fall, low volatility and quality have often fallen less. Momentum can fall hard if the market then bounces back. Value can lag for years and then catch up quickly. No factor protects in every fall.",
    ] },
    { h: "Combining factors", p: [
      "Some lists rank on two or three factors at once, for example strong price trend and steady profit. This can smooth the ride because the factors do not always lead at the same time. It also makes the rules more complex, so check that they are explained clearly.",
    ] },
  ],
};
