// Concept guides for readers in any country: risk, diversification, compounding and how baskets work.
// Amounts are plain numbers with no currency, so the same article is right for rupee and dollar readers.
// Educational, not investment advice. Keep back-test figures and live rates out of here.
import type { Post } from "./blog";

const LEARN_CTA = {
  title: "See it in a real basket",
  text: "Every basket page shows past results, the biggest fall and how often the list changes: in rupees for the Indian baskets and in dollars for the US baskets. Past results are not a promise.",
  href: "/strategies",
  label: "See Indian baskets →",
  secondary: { href: "/us-stocks", label: "See US baskets" },
};

const D = "2026-12-25";

export const learnPosts: Post[] = [
  {
    slug: "what-is-a-stock-basket",
    title: "What is a stock basket? Ready-made share lists explained",
    description: "A stock basket is a short list of shares chosen by fixed rules, which you buy in your own account. See how it works and what to check first.",
    category: "Basics",
    hub: "learn",
    global: true,
    date: D,
    keywords: ["what is a stock basket", "stock basket meaning", "basket of stocks", "ready-made stock portfolio", "model portfolio explained", "rules-based stock list"],
    intro: "A stock basket is a ready-made list of shares, usually 10 to 15, chosen by written rules and checked on fixed dates. You buy the shares yourself, in your own account. Nobody holds your money.",
    takeaways: [
      "A basket is a list, not a fund. The shares sit in your own account, in your name.",
      "Fixed rules choose the shares and say when the list changes, so the choice does not depend on a mood or an opinion.",
      "Past results show how the rules behaved, not what comes next. Check the biggest fall, the costs and how often the list changes.",
    ],
    sections: [
      { h: "What is in a basket", p: [
        "A basket holds a small number of shares, and sometimes a bond or gold fund alongside them. Each basket has a purpose, for example large companies, smaller companies, a single sector or a mix with a fund that tends to hold up when shares fall.",
      ] },
      { h: "How the shares are chosen", p: [
        "The rules say which group of companies to look at, how to rank them, how many to hold and how much goes into each. The rules might rank by how strongly a price has been rising, by profit, by how steady the price is, or a mix. The same rules on the same information give the same list for everyone.",
      ] },
      { h: "How a basket is updated", p: [
        "On fixed dates the rules are run again with the latest prices. Shares that no longer rank well leave, new ones come in and the amounts are set again. You see what to buy and sell, and you place the orders.",
      ] },
      { h: "How it differs from a fund", p: [
        "A fund pools many people's money, and the fund holds the shares. In a basket, each person holds their own shares. You can see every holding, and you pay your own broker and any tax on each sale.",
      ] },
      { h: "Who it may suit", p: [
        "It may suit people who want to see what they own, are willing to place a few orders when the list changes, and understand a short list can fall more than an index fund. It does not suit people who want everything done for them, or who cannot accept a large fall.",
      ] },
      { h: "What to check before you start", p: [
        "Read the rules in plain words. Look at the biggest fall in the past results, not only the growth. Check which costs are taken out. Check how often the list changes and what that means for charges and tax. Compare with an index of similar companies over the same dates.",
      ] },
    ],
    faq: [
      ["Is a stock basket the same as an ETF?", "No. An ETF is a fund that you buy as one unit. A basket is a list of separate shares you buy yourself."],
      ["Who holds the shares in a basket?", "You do, in your own brokerage or demat account. We never hold your money or your shares."],
      ["Can I lose money in a basket?", "Yes. Share prices fall as well as rise, and a short list can fall more than a wide index fund."],
    ],
    related: ["stock-baskets-vs-mutual-funds-vs-direct-stocks", "etf-vs-stocks-vs-stock-basket", "what-is-quant-investing"],
    cta: LEARN_CTA,
  },
  {
    slug: "diversification-explained",
    title: "Diversification explained: how spreading money lowers risk",
    description: "Diversification means not putting all your money in one place. Learn how it works across companies, sectors, countries and asset types, and where it stops helping.",
    category: "Risk",
    hub: "learn",
    global: true,
    date: D,
    keywords: ["diversification explained", "what is diversification", "how to diversify a portfolio", "correlation investing", "don't put all eggs in one basket"],
    intro: "Diversification means spreading your money so that one bad event cannot ruin everything. It does not stop losses, but it makes a single disaster much less likely.",
    takeaways: [
      "Different holdings should not all fall for the same reason.",
      "You can diversify across companies, sectors, countries and asset types such as shares, bonds and gold.",
      "In a crisis many things fall together, so diversification reduces risk but never removes it.",
    ],
    sections: [
      { h: "The idea", p: [
        "If you hold one share, its news is your news. If you hold fifteen in different industries, a problem in one affects only a part of your money. Risk that belongs to one company is the kind you can mostly spread away.",
      ] },
      { h: "Ways to spread", p: [
        "Across companies, so no single one matters too much. Across sectors, so one industry's trouble does not hit everything. Across countries, which also spreads currency. Across asset types, because shares, bonds and gold respond differently to the same events.",
      ] },
      { h: "Correlation, in simple words", p: [
        "Correlation says how often two things move together. Two shares in the same industry may rise and fall almost together. A share and a short-term bond often do not. Diversification works best when you combine things that do not move in step.",
      ] },
      { h: "Where it stops helping", p: [
        "In a market panic, correlations often rise, and many shares fall together. Market-wide risk cannot be spread away within shares. Holding things that behave differently, such as bonds or gold, can soften it, at the cost of lower growth in strong years.",
      ] },
      { h: "Too much of a good thing", p: [
        "Beyond a point, adding more holdings adds little. A very long list can end up copying an index while costing more. The aim is to be spread enough that no single holding can hurt you badly.",
      ] },
    ],
    faq: [
      ["Does diversification guarantee I will not lose money?", "No. It lowers the chance that one problem ruins your portfolio, but a falling market can still cause losses."],
      ["Is an index fund diversified?", "Across many companies, yes. It still holds only one asset type and often one country."],
      ["How many shares do I need to be diversified?", "See our guide on how many stocks to own. It depends on what you hold and how much risk you accept."],
    ],
    related: ["how-many-stocks-should-you-own", "asset-allocation-explained", "how-concentrated-is-the-sp-500"],
    cta: LEARN_CTA,
  },
  {
    slug: "how-many-stocks-should-you-own",
    title: "How many stocks should you own? Concentration versus spreading",
    description: "Ten, fifteen, thirty or a whole index? What research says about the number of shares, and the trade-off between spreading risk and focus.",
    category: "Risk",
    hub: "learn",
    global: true,
    date: D,
    keywords: ["how many stocks to own", "number of stocks in a portfolio", "concentrated portfolio", "10 stocks vs 30 stocks", "diversified portfolio size"],
    intro: "There is no right number, but there is a pattern. The first few shares cut risk quickly. After a point, each new share adds little.",
    takeaways: [
      "Studies going back to the 1960s found that most company-specific risk is spread away with roughly 20 to 40 shares from different sectors.",
      "A list of 10 to 15 is more concentrated, so it will move more than a wide index.",
      "A short list can be easier to follow, and each share matters more, for good or bad.",
    ],
    sections: [
      { h: "What research found", p: [
        "Early studies found that adding shares cuts the risk quickly at first and then flattens out. By roughly 20 to 40 shares from different industries, most of the risk of any single company has been spread away. What is left is market risk, which you cannot remove by adding more shares.",
      ] },
      { h: "What a short list means", p: [
        "A basket of 10 to 15 shares will not follow the market as closely as a wide fund. It can do better in some periods and worse in others. Each share is a big part of the result, so one bad holding is felt.",
      ] },
      { h: "The reasons for fewer shares", p: [
        "Each holding is one you can understand. You can see everything you own. A short list lets the rules put money only into the strongest ideas. Fewer holdings also means fewer orders to place.",
      ] },
      { h: "The reasons for more", p: [
        "Lower swings, less dependence on any one company, and a result closer to the market. That is why index funds hold hundreds.",
      ] },
      { h: "How to choose", p: [
        "Look at the biggest fall in past results for each choice and ask if you could hold through it. If a short list's fall would make you sell, a wider list, or a smaller share of your money in it, suits you better. Many investors use a wide fund as the core and a short list for part of their money.",
      ] },
    ],
    faq: [
      ["Is 10 stocks enough to be diversified?", "It spreads the risk of single companies, but it is more concentrated than a wide fund, especially if the shares are in related industries."],
      ["Is it bad to own too many stocks?", "Beyond a few dozen, extra holdings add little. A very long list can cost more and still behave like the market."],
      ["Should I own more stocks if I am a beginner?", "A wide fund is a simple way to spread risk while you learn."],
    ],
    related: ["diversification-explained", "etf-vs-stocks-vs-stock-basket", "what-is-a-stock-basket"],
    cta: LEARN_CTA,
  },
  {
    slug: "volatility-explained",
    title: "Volatility explained: what standard deviation says about risk",
    description: "Volatility measures how much an investment's price jumps around. Learn what the percentage means, how it differs from the biggest fall and how to use it.",
    category: "Risk",
    hub: "learn",
    global: true,
    date: D,
    keywords: ["volatility explained", "standard deviation investing", "what is volatility in stocks", "annualised volatility", "risk measure"],
    intro: "Volatility is the most common number used for risk. It measures how widely returns spread around their average. It is useful, but it is not the same as the chance of losing money.",
    takeaways: [
      "A volatility of 20% a year means returns often land within about 20 percentage points either side of the average.",
      "It counts up moves as well as down moves, so it is only a rough measure of risk.",
      "Use it with the biggest fall, which shows how bad the worst period was.",
    ],
    sections: [
      { h: "What it is", p: [
        "Volatility is the standard deviation of returns, usually shown as a yearly percentage. If a fund has an average return of 10% and a volatility of 15%, then in about two years out of three, its return falls between minus 5% and plus 25%. This is a rule of thumb, because real returns do not follow a perfect pattern.",
      ] },
      { h: "Why investors use it", p: [
        "It gives one number for how bumpy a ride has been, and lets you compare two choices. A list with a higher number has swung more.",
      ] },
      { h: "What it misses", p: [
        "It treats a sharp rise like a sharp fall. It cannot tell you how large the worst loss was, or how long it lasted. And it can look calm for years before a sudden fall.",
      ] },
      { h: "Volatility and the biggest fall", p: [
        "The biggest fall (max drawdown) shows the worst drop from a high to a later low. Volatility shows the usual size of the swings. Look at both: one tells you about everyday risk and the other about the worst case so far.",
      ] },
      { h: "How to use it", p: [
        "Compare lists of similar companies over the same dates. If one has similar growth with lower volatility, it was a smoother ride. Do not expect the past number to hold, especially after a quiet period.",
      ] },
    ],
    faq: [
      ["Is high volatility bad?", "It means bigger swings, which are harder to live through. Whether it is a problem depends on your time horizon and how you react to falls."],
      ["What is a normal volatility for shares?", "Wide stock indices have often had yearly volatility in the teens. Single shares and smaller companies are usually higher."],
      ["Is volatility the same as risk?", "It is one measure. The chance of a permanent loss and the size of the worst fall matter too."],
    ],
    related: ["max-drawdown-explained", "sharpe-ratio-explained", "beta-and-alpha-explained"],
    cta: LEARN_CTA,
  },
  {
    slug: "sharpe-ratio-explained",
    title: "Sharpe ratio explained: return per unit of risk, and its limits",
    description: "The Sharpe ratio divides the return above a safe rate by the volatility. See the formula, a worked example, what counts as good and when it misleads.",
    category: "Risk",
    hub: "learn",
    global: true,
    date: D,
    keywords: ["Sharpe ratio explained", "what is a good Sharpe ratio", "risk adjusted return", "Sharpe ratio formula", "compare investments risk"],
    intro: "Two investments can earn the same return with very different swings. The Sharpe ratio tries to show which one paid you better for the risk you took.",
    takeaways: [
      "Sharpe ratio = (return minus the return on a safe deposit) divided by volatility.",
      "A higher number means more return for each unit of ups and downs.",
      "It can mislead for lists with sudden big falls, because it only looks at everyday swings.",
    ],
    sections: [
      { h: "The formula", p: [
        "Take the yearly return, subtract what a safe choice, such as a short-term government bill, paid, and divide by the volatility. If a list returned 12%, the safe rate was 6%, and volatility was 15%, the Sharpe ratio is 6 divided by 15, which is 0.4.",
      ] },
      { h: "How to read it", p: [
        "Compare two choices measured over the same dates. The higher one gave more return for the swings. Below 0.5 is often seen as weak, around 1 as good, and above that as very good, but these are loose guides.",
      ] },
      { h: "What it hides", p: [
        "It treats up swings and down swings alike. It assumes returns are spread evenly around the average, but rare sudden falls matter more than the ratio shows. A list that earns small gains for years and then falls hard can look excellent until it does.",
      ] },
      { h: "How to use it well", p: [
        "Use it to compare similar lists, not different asset types. Check it over a long period with both rising and falling markets. Look at the biggest fall beside it.",
      ] },
    ],
    faq: [
      ["What is a good Sharpe ratio?", "Around 1 is often called good, but it depends on the period and the kind of investment. Compare like with like."],
      ["Can the Sharpe ratio be negative?", "Yes, if the return was lower than the safe rate."],
      ["Does a high Sharpe ratio mean low risk?", "No. It means more return for the swings seen in the past. A sudden fall can still happen."],
    ],
    related: ["volatility-explained", "max-drawdown-explained", "how-to-read-a-backtest"],
    cta: LEARN_CTA,
  },
  {
    slug: "beta-and-alpha-explained",
    title: "Beta and alpha explained: market risk and skill in plain words",
    description: "Beta shows how much an investment moves with the market. Alpha is the extra return after allowing for that. See what each means and why alpha is hard to find.",
    category: "Risk",
    hub: "learn",
    global: true,
    date: D,
    keywords: ["beta and alpha explained", "what is beta in stocks", "what is alpha in investing", "beta meaning", "market risk vs skill"],
    intro: "Fund reports often use these two Greek letters. They separate the part of a result that came from the market from the part that did not.",
    takeaways: [
      "Beta of 1 means the investment tends to move with the market. 1.3 means about 30% more. 0.7 means about 30% less.",
      "Alpha is the extra return left after allowing for beta.",
      "Alpha is hard to find and hard to keep, especially after costs.",
    ],
    sections: [
      { h: "Beta", p: [
        "Beta compares the swings of an investment with those of a market list. A beta of 1.3 means that when the market rises 10%, this investment has tended to rise about 13%, and when the market falls 10%, it has tended to fall about 13%.",
      ] },
      { h: "Alpha", p: [
        "If a list's beta was 1.3 and the market rose 10%, you would expect about 13%. If it returned 15%, the extra 2% is alpha. It is what is left after you remove the effect of market moves.",
      ] },
      { h: "Why beta is not the whole story", p: [
        "Beta is worked out from past data and can change. It also covers only moves that go with the market, not company-specific risk or a sudden fall in one sector.",
      ] },
      { h: "Why alpha is rare", p: [
        "Many funds that seemed to produce alpha lost it after costs, or in the next period. Alpha from a repeatable rule is more believable than alpha from one lucky year, so test over long periods and many market conditions.",
      ] },
      { h: "How to use them", p: [
        "Use beta to know how much of a market fall to expect. Use alpha with care: ask over what dates, against which market list, and after which costs.",
      ] },
    ],
    faq: [
      ["Is a high beta good?", "It means bigger swings in both directions. It is good in rising markets and painful in falling ones."],
      ["Can alpha be negative?", "Yes. It means the investment earned less than its market risk would suggest."],
      ["Do index funds have alpha?", "They aim for a beta near 1 and an alpha close to zero, minus costs."],
    ],
    related: ["volatility-explained", "sharpe-ratio-explained", "value-growth-and-momentum-factors"],
    cta: LEARN_CTA,
  },
  {
    slug: "asset-allocation-explained",
    title: "Asset allocation explained: shares, bonds and gold",
    description: "Asset allocation is the split of your money between shares, bonds, gold and cash. See why it drives most of your ups and downs and how to choose a split.",
    category: "Basics",
    hub: "learn",
    global: true,
    date: D,
    keywords: ["asset allocation explained", "how to split investments", "stocks bonds gold allocation", "portfolio allocation", "asset allocation by risk"],
    intro: "Before you choose which shares to hold, you choose how much to put in shares at all. That choice often decides most of how bumpy the journey is.",
    takeaways: [
      "Shares have grown the most over long periods and have fallen the most. Bonds and cash are steadier and grow less.",
      "A mix with some bonds or gold usually has smaller falls.",
      "Pick the split first. Then keep it by rebalancing on fixed dates.",
    ],
    sections: [
      { h: "The main building blocks", p: [
        "Shares own parts of companies. Bonds, and bond funds, lend money to governments or companies and pay interest. Gold has no income, and has often held up when markets worry. Cash is the safest and grows the least.",
      ] },
      { h: "Why the split matters", p: [
        "A portfolio of 90% shares and one of 50% shares will have very different falls in a bad year, whichever shares you choose. Most of the difference in the ride comes from the split.",
      ] },
      { h: "How to choose", p: [
        "Think of when you need the money, how much fall you could live with, and what else you own. Money needed within a few years belongs in steadier choices. Money for decades can take more share risk. There is no formula that fits everyone.",
      ] },
      { h: "A mixed basket", p: [
        "Some baskets hold a fixed amount in a debt or gold fund beside the shares. The fixed amount is put back in line on set dates, so a share that has risen a lot is trimmed. It lowers the biggest fall in past data, but costs some growth in strong years.",
      ] },
      { h: "Keeping the split", p: [
        "Prices will pull the mix away from your plan. Rebalancing means resetting it on fixed dates. It forces you to trim what rose and add to what fell.",
      ] },
    ],
    faq: [
      ["What is a good mix of shares and bonds?", "There is no single answer. It depends on your time horizon, goals and how much fall you can accept."],
      ["Should I hold gold?", "Some investors hold a small part for variety. It pays no income and can go through long flat periods."],
      ["How often should I rebalance?", "Many people do it once or twice a year, or on fixed dates, to avoid reacting to news."],
    ],
    related: ["diversification-explained", "gold-and-treasury-bills-in-a-stock-portfolio", "rebalancing-explained"],
    cta: LEARN_CTA,
  },
  {
    slug: "compounding-explained",
    title: "Compounding explained: why time and costs matter so much",
    description: "Compounding means earning returns on your earlier returns. See worked examples over 10, 20 and 30 years, the rule of 72 and the effect of costs.",
    category: "Basics",
    hub: "learn",
    global: true,
    date: D,
    keywords: ["compounding explained", "compound interest investing", "rule of 72", "power of compounding", "how fees affect returns"],
    intro: "Compounding is the reason starting early works. The numbers below are examples, not forecasts: real returns are not steady, and they can be negative.",
    takeaways: [
      "At 10% a year, 100,000 grows to about 259,000 in 10 years, 673,000 in 20 years and 1,745,000 in 30 years.",
      "The rule of 72: divide 72 by the yearly rate to guess the years to double.",
      "A 1% higher yearly cost can leave you with roughly a quarter less after 30 years.",
    ],
    sections: [
      { h: "What it is", p: [
        "If you earn a return and leave it invested, next year you earn a return on the bigger amount. The growth builds on itself, slowly at first and then faster.",
      ] },
      { h: "A worked example", p: [
        "Take 100,000 at an assumed 10% a year. After 10 years it is about 259,000. After 20 years, about 673,000. After 30 years, about 1,745,000. Most of the growth comes in the later years.",
      ] },
      { h: "The rule of 72", p: [
        "Divide 72 by the yearly rate to guess how many years it takes to double. At 10% it is about 7 years, and at 8% about 9 years.",
      ] },
      { h: "What costs do", p: [
        "If the same money earns 9% instead of 10% because of higher costs, 100,000 grows to about 1,327,000 over 30 years instead of 1,745,000. A one percentage point difference in cost leaves you with almost a quarter less.",
      ] },
      { h: "What real life adds", p: [
        "Returns come in bumps, and some years are negative. Falls hurt the compounding, because a smaller amount grows from then on. That is why the biggest fall matters, and why staying invested through a fall matters.",
      ] },
    ],
    faq: [
      ["How does compounding work in the stock market?", "Gains stay invested and later gains build on them. Share prices do not rise evenly, so the path is bumpy."],
      ["Is 10% a normal return?", "It is an example. Actual returns vary a lot by period and are not guaranteed."],
      ["Why do fees matter so much?", "They are taken every year from a growing amount, and their effect compounds as well."],
    ],
    related: ["cagr-vs-average-returns", "sip-vs-lump-sum-investing", "max-drawdown-explained"],
    cta: LEARN_CTA,
  },
  {
    slug: "sip-vs-lump-sum-investing",
    title: "SIP or lump sum: investing monthly versus all at once",
    description: "Should you invest a fixed amount every month or everything at once? See what research found, the case for each and how to choose.",
    category: "Getting started",
    hub: "learn",
    global: true,
    date: D,
    keywords: ["SIP vs lump sum", "dollar cost averaging vs lump sum", "monthly investing vs lump sum", "is SIP better than lump sum", "when to invest a lump sum"],
    intro: "If you have a lump sum, do you invest it today or spread it over months? If you earn a salary, you invest monthly by default. The research is clear on one thing and silent on another.",
    takeaways: [
      "A well-known study of US, UK and Australian data found lump-sum investing ahead in about two out of three periods, because markets tend to rise more often than they fall.",
      "Spreading the money lowers the chance of investing everything just before a fall, and eases regret.",
      "For monthly income, regular investing is simply the natural way, and it builds the habit.",
    ],
    sections: [
      { h: "What each means", p: [
        "A SIP, or dollar-cost averaging, puts in a fixed amount at regular times. A lump sum puts in everything at once.",
      ] },
      { h: "The case for a lump sum", p: [
        "Money in the market has longer to grow. Since markets rise more often than they fall, a lump sum has come out ahead more often in the data.",
      ] },
      { h: "The case for spreading", p: [
        "If a big fall comes right after you invest, you suffer on the whole amount. Spreading means some of your money buys at lower prices after a fall. It also makes it easier to stay calm and keep going.",
      ] },
      { h: "A middle way", p: [
        "Some people invest half now and the rest over several months. Pick a plan, write it down and stick to it. Switching between plans based on how the market feels is the real mistake.",
      ] },
      { h: "For a basket", p: [
        "A basket needs an amount for the whole list. If you add money in steps, think about whether each step buys every share in the list, and what the broker charges for small orders.",
      ] },
    ],
    faq: [
      ["Is SIP better than lump sum?", "Not always. A lump sum has done better more often in past data, while SIPs reduce the risk of bad timing and are easier to stick with."],
      ["Does a SIP protect me from market falls?", "It lowers the effect of investing everything at a peak. It does not protect against falls."],
      ["Can I do a SIP into a basket?", "You can add money on a schedule, but check how orders and charges work for small amounts."],
    ],
    related: ["start-investing-with-a-small-amount-in-india", "compounding-explained", "behavioural-mistakes-investors-make"],
    cta: LEARN_CTA,
  },
  {
    slug: "risk-tolerance-how-much-fall-can-you-handle",
    title: "Risk tolerance: how much of a fall can you really handle?",
    description: "Risk tolerance is how much loss you can accept without selling in panic. Ability versus willingness, and a simple test using real past falls.",
    category: "Risk",
    hub: "learn",
    global: true,
    date: D,
    keywords: ["risk tolerance", "how to find your risk tolerance", "risk profile investing", "how much risk should I take", "can I handle a market crash"],
    intro: "Everyone says they can handle risk when markets are rising. The test comes when a fall arrives. Here is a way to find out before it does.",
    takeaways: [
      "Ability to take risk depends on your money and time. Willingness depends on how you feel when you lose.",
      "A past fall tells you what an investment has done. Picture your own money falling by that much.",
      "If you would sell in a panic, choose a smaller risk. The best portfolio is one you can keep.",
    ],
    sections: [
      { h: "Ability and willingness", p: [
        "Ability is about your situation: your income, your savings, and when you need the money. Willingness is about your feelings. You can have the ability, with money you will not need for decades, and still lack the willingness to watch it fall by half.",
      ] },
      { h: "A simple test", p: [
        "Take the biggest fall from a past test, for example 40%. Take an amount you plan to invest, say 100,000. Imagine seeing it at 60,000 for a year or two. What would you do? Ignore it, add more, or sell? Be honest, and pick the amount you could live with.",
      ] },
      { h: "Questions to ask yourself", p: [
        "Do I have an emergency fund? Could I be forced to sell, for example if I lose my job? Have I ever sold in a fall before? How often will I check the value? Do I understand the worst past fall for this choice?",
      ] },
      { h: "Using the answer", p: [
        "If a short list of shares would be too bumpy, hold a smaller part of your money in it, mix in a fund or bonds, or choose a calmer basket. Revisit the answer when your life changes.",
      ] },
      { h: "Risk is not only price swings", p: [
        "There is also the risk of not growing your money enough over decades. The aim is a level you can keep up, not zero risk.",
      ] },
    ],
    faq: [
      ["How do I know my risk tolerance?", "Look at past falls of the investment, picture your own money falling by that much, and think about how you have acted in past falls."],
      ["Can my risk tolerance change?", "Yes. It changes with age, income, family and experience of real falls."],
      ["Are online risk quizzes accurate?", "They are a starting point. Your behaviour in a real fall is the true test."],
    ],
    related: ["max-drawdown-explained", "what-to-do-when-the-stock-market-falls", "behavioural-mistakes-investors-make"],
    cta: LEARN_CTA,
  },
  {
    slug: "behavioural-mistakes-investors-make",
    title: "Seven investing mistakes that come from our own behaviour",
    description: "Loss aversion, herd behaviour and overconfidence make investors sell low and buy high. See seven common habits and simple rules that protect you.",
    category: "Risk",
    hub: "learn",
    global: true,
    date: D,
    keywords: ["investing mistakes", "behavioural finance", "loss aversion", "FOMO investing", "why investors lose money", "emotional investing"],
    intro: "The biggest losses for most investors come from their own reactions, not from bad shares. Knowing the habits helps, and fixed rules help more.",
    takeaways: [
      "Fear and excitement push people to sell after falls and buy after rises.",
      "Writing your plan down in advance reduces the chance of acting on feeling.",
      "Checking prices less often and investing automatically both help.",
    ],
    sections: [
      { h: "1. Loss aversion", p: [
        "Research by Kahneman and Tversky found that a loss hurts about twice as much as an equal gain pleases. That pushes people to sell in a fall to stop the pain, or to hold a loser to avoid admitting the loss.",
      ] },
      { h: "2. Herd behaviour and FOMO", p: [
        "When everyone is buying, it feels safe to join. Buying a share because it has jumped, and everyone is talking about it, often means buying near the top.",
      ] },
      { h: "3. Recency bias", p: [
        "We assume what happened lately will keep happening. After three strong years, a fall feels impossible, and after a fall, a recovery feels impossible.",
      ] },
      { h: "4. Overconfidence", p: [
        "Most people think they are better than average at picking shares. Many trade too often, and their costs and mistakes lower their results.",
      ] },
      { h: "5. Anchoring", p: [
        "Holding a share until it gets back to the price you paid, as if the market cared what you paid.",
      ] },
      { h: "6. Checking too often", p: [
        "The more often you look, the more small falls you see, and the more likely you are to act on noise.",
      ] },
      { h: "7. Following tips", p: [
        "Tips from social media or friends skip the work of checking. See our guide on how to check a stock advisor.",
      ] },
      { h: "Simple protections", p: [
        "A written plan with what you will buy, when you will check it and what would make you sell. Automatic monthly investing. A rules-based list that decides for you. Looking only at set dates. And an emergency fund, so a fall never forces you to sell.",
      ] },
    ],
    faq: [
      ["Why do investors buy high and sell low?", "Because fear after a fall and excitement after a rise push them to act on feeling instead of a plan."],
      ["How can I stop emotional investing?", "Write a plan, automate your investing, check less often and use fixed rules for when to change."],
      ["Do rules remove emotion completely?", "No, but they reduce the chance that you act on a mood, if you follow them."],
    ],
    related: ["what-to-do-when-the-stock-market-falls", "risk-tolerance-how-much-fall-can-you-handle", "what-is-quant-investing"],
    cta: LEARN_CTA,
  },
  {
    slug: "value-growth-and-momentum-factors",
    title: "Investing factors explained: value, growth, momentum, quality",
    description: "Factors are traits of shares linked to returns: value, size, momentum, quality, low volatility. What each means, the research and its limits.",
    category: "Strategies",
    hub: "learn",
    global: true,
    date: D,
    keywords: ["investing factors explained", "value vs growth vs momentum", "factor investing", "quality factor investing", "low volatility factor", "smart beta"],
    intro: "Researchers have spent decades looking for traits that separate better shares from worse ones. A handful keep appearing. Rules-based lists are often built on one or a mix of them.",
    takeaways: [
      "Value, size, momentum, quality and low volatility are the best known factors.",
      "Each has worked over long periods and each has gone through long bad spells.",
      "Mixing factors can smooth the ride, but nothing here is guaranteed.",
    ],
    sections: [
      { h: "Value", p: [
        "Shares that look cheap compared with what the company earns or owns. Eugene Fama and Kenneth French showed in 1992 that such shares have tended to beat others over long periods. Cheap shares can also be cheap for a good reason, and value can lag for years.",
      ] },
      { h: "Growth", p: [
        "Companies whose profits are growing fast. Investors pay a high price for expected growth, and the share falls if growth disappoints.",
      ] },
      { h: "Size", p: [
        "Smaller companies have tended to return more than large ones over long periods, with more risk, and they are harder to trade.",
      ] },
      { h: "Momentum", p: [
        "Shares that have risen most in the past several months have tended to keep rising for a while. Jegadeesh and Titman showed this in 1993. It can fall hard when markets turn.",
      ] },
      { h: "Quality", p: [
        "Companies with steady profit, strong margins and little debt. They have tended to hold up better in falls, and can lag in sharp rebounds.",
      ] },
      { h: "Low volatility", p: [
        "Shares that swing less than average. They have often had smaller falls with returns close to the market, but they can be expensive when everyone wants safety.",
      ] },
      { h: "How a rules-based list uses them", p: [
        "A list can rank shares on one factor, or combine a few. Written rules show which one is used and how. Always read the rules and the biggest fall in past results.",
      ] },
    ],
    faq: [
      ["Which factor is best?", "None is best in every period. Each has had good and bad stretches."],
      ["Is factor investing the same as smart beta?", "Smart beta is the name for funds that follow a factor or a mix of factors."],
      ["Do factors still work?", "Past patterns do not guarantee future ones. Check costs, and look at how each performed in both good and bad markets."],
    ],
    related: ["momentum-investing-explained", "what-is-quant-investing", "beta-and-alpha-explained"],
    cta: LEARN_CTA,
  },
];
