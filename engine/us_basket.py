"""The one US basket: US Momentum 15, 15 momentum stocks from the S&P 500, in rupees.

Usage (cwd = app/):  python engine/us_basket.py --fetch     download S&P 500 list and prices (needs internet)
                     python engine/us_basket.py             back test, then add/refresh the basket in
                                                            engine/out/results.json and lib/strategies.json
It reuses the same scoring and stock-picking rules as the other baskets (core.py). Differences, all deliberate:
  - prices are US dollar prices converted to rupees at each day's USDINR rate, so returns include the currency;
  - each past rebalance picks from the companies that were in the S&P 500 on that date (membership/us_intervals.csv,
    from github.com/fja05680/sp500). Companies later dropped or taken over are included if their prices can be
    downloaded; the share that cannot be priced is measured and printed (coverage), because those gaps are exactly the
    failures, which would still flatter the result;
  - trading charges are assumed at 0.5% of the rupees traded (brokerage, currency conversion margin, fees);
  - the benchmark is the S&P 500 in rupees; shares dearer than MAX_PRICE rupees are skipped to keep the minimum
    investment under the site's cap (shares are assumed to be bought whole).
"""
import importlib.util, io, json, os, sys
import numpy as np
import pandas as pd

HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "us-momentum-15"
LIST = os.path.join(HERE, "universe_us", "sp500.csv")  # today's list (names and sectors)
INTERVALS = os.path.join(HERE, "membership", "us_intervals.csv")
INTERVALS_URL = "https://raw.githubusercontent.com/fja05680/sp500/master/S%26P%20500%20Ticker%20Intervals.csv"
PRICES = os.path.join(HERE, "data", "us_close.csv.gz")
RESULTS = os.path.join(HERE, "out", "results.json")
SITE = os.path.join(HERE, "..", "lib", "strategies.json")
START, DATA_START = "2021-11-19", "2020-06-01"
ANCHOR = pd.Timestamp("2026-12-07")  # same list-check Monday as the other baskets
WEEKS, N, BUFFER, CAP, MAX_PRICE, COST = 4, 15, 20, 4, 12000, 0.005
SIGNAL = dict(lookbacks=(42, 84, 126, 252), skip=5, vol_mode="year")


def load(name):
    spec = importlib.util.spec_from_file_location(name, os.path.join(HERE, name + ".py"))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    return m


def fetch():
    import yfinance as yf
    t = pd.read_html("https://en.wikipedia.org/wiki/List_of_S%26P_500_companies", storage_options={"User-Agent": "Mozilla/5.0"})[0]
    df = pd.DataFrame({"Company Name": t["Security"], "Industry": t["GICS Sector"], "Symbol": t["Symbol"].str.replace(".", "-", regex=False)})
    os.makedirs(os.path.dirname(LIST), exist_ok=True)
    df.to_csv(LIST, index=False)
    import urllib.request
    iv = pd.read_csv(io.BytesIO(urllib.request.urlopen(urllib.request.Request(INTERVALS_URL, headers={"User-Agent": "Mozilla/5.0"}), timeout=90).read()))
    iv["ticker"] = iv["ticker"].str.replace(".", "-", regex=False)
    iv.to_csv(INTERVALS, index=False)
    past = iv[iv["end_date"].isna() | (iv["end_date"] >= DATA_START)]["ticker"]
    tickers = sorted(set(df["Symbol"]) | set(past)) + ["^GSPC", "USDINR=X"]
    adj, raw = [], []
    for i in range(0, len(tickers), 100):
        d = yf.download(tickers[i:i + 100], start=DATA_START, auto_adjust=False, progress=False, threads=True)
        adj.append(d["Adj Close"]); raw.append(d["Close"])
    adj, raw = pd.concat(adj, axis=1).sort_index(), pd.concat(raw, axis=1).sort_index()
    fx = adj["USDINR=X"].ffill()
    cols = [c for c in adj.columns if c != "USDINR=X"]
    # stored in rupees: adjusted closes for returns, plain closes for share prices
    pd.concat({"adj": adj[cols].mul(fx, axis=0).dropna(axis=1, how="all"), "raw": raw[cols].mul(fx, axis=0)}, axis=1).to_csv(PRICES)
    print("saved", len(cols), "of", len(tickers) - 2, "tickers to", PRICES)


def members_on(iv, date, today_list):
    """Who was in the S&P 500 on `date`. After the dataset's last recorded date, today's list."""
    if pd.Timestamp(date) >= iv["end_date"].dropna().max():
        return list(today_list)
    d = pd.Timestamp(date)
    m = iv[(iv["start_date"] <= d) & (iv["end_date"].isna() | (iv["end_date"] > d))]
    return sorted(set(m["ticker"]))


def rebalance_dates(last):
    step, d, out = pd.Timedelta(weeks=WEEKS), ANCHOR, []
    while d >= pd.Timestamp(START) - step:
        out.append(d); d -= step
    out = sorted(out)
    nxt = ANCHOR + step
    while nxt <= last:
        out.append(nxt); nxt += step
    return out


def reshape(old, wts, value):
    """Sell only the stocks that leave and buy the ones that join, as the other baskets do (see engine.trade_changes)."""
    held = {k: v for k, v in old.items()}
    kept = {k: v for k, v in held.items() if k in wts}
    freed = sum(v for k, v in held.items() if k not in wts)
    joining = [k for k in wts if k not in held]
    new = dict(kept)
    if joining and freed > 0:
        new.update({k: freed / len(joining) for k in joining})
    elif joining:
        each = sum(kept.values()) / len(wts) * 0.5
        tot = sum(kept.values())
        new = {k: v * (1 - each * len(joining) / tot) for k, v in kept.items()}
        new.update({k: each for k in joining})
    elif freed > 0 and kept:
        tot = sum(kept.values())
        new = {k: v * (1 + freed / tot) for k, v in kept.items()}
    share = sum(new.values()) / len(new)
    for k in kept:
        if new[k] > 1.5 * share or new[k] < 0.5 * share:
            new[k] = share
    return new


def main():
    core, trades, sd = load("core"), load("trades"), load("site_data")
    p = pd.read_csv(PRICES, header=[0, 1], index_col=0, parse_dates=True)
    adj, raw = p["adj"].dropna(axis=1, how="all"), p["raw"]
    spx = adj["^GSPC"].dropna()
    adj, raw = adj.drop(columns="^GSPC"), raw.drop(columns="^GSPC")
    uni = pd.read_csv(LIST)
    sector = dict(zip(uni["Symbol"], uni["Industry"]))
    iv = pd.read_csv(INTERVALS, parse_dates=["start_date", "end_date"])
    today_list = list(uni["Symbol"])
    sector.update({k: v for k, v in sector.items()})
    cover = []
    scorer = core.Scorer(adj, **SIGNAL)
    px = adj.ffill()
    last = adj.index.max()

    def choose(date, held):
        members = members_on(iv, date, today_list)
        have = [m for m in members if m in adj.columns and adj[m].loc[:date].notna().any()]
        cover.append(len(have) / max(len(members), 1))
        return core.pick(scorer, raw, date, members, MAX_PRICE, N, held, BUFFER, CAP, suffix="")

    def run(cost):
        shares, value, nav, hist = {}, 1.0, {}, []
        days = px.index[px.index >= pd.Timestamp(START)]
        sig_for = {}
        for d in rebalance_dates(last):
            j = px.index.searchsorted(d, side="right")  # first trading day after the signal day
            if d >= pd.Timestamp(START) - pd.Timedelta(days=7) and j < len(px.index):
                sig_for[px.index[j]] = d
        pending = None
        for t in days:
            if shares:
                value = sum(sh * px.at[t, k] for k, sh in shares.items())
            if t in sig_for:
                names = choose(sig_for[t], list(shares))
                if names:
                    old = {k: sh * px.at[t, k] for k, sh in shares.items()}
                    new = reshape(old, {k: 1 / len(names) for k in names}, value) if shares else {k: value / len(names) for k in names}
                    traded = sum(abs(new.get(k, 0) - old.get(k, 0)) for k in set(new) | set(old)) if shares else value
                    value -= traded * cost
                    scale = value / sum(new.values())
                    shares = {k: v * scale / px.at[t, k] for k, v in new.items()}
                    hist.append(dict(signal=str(sig_for[t].date()), exec=str(t.date()), holdings=sorted(names)))
            nav[t] = value
        return pd.Series(nav), hist

    net, hist = run(COST)
    cover_net = list(cover)
    cover.clear()
    gross, _ = run(0.0)
    miss = 1 - float(np.mean(cover_net))
    print(f"price coverage of the index members at each rebalance: mean {np.mean(cover_net):.1%}, lowest {np.min(cover_net):.1%}")

    last_sig = pd.Timestamp(hist[-1]["signal"])
    names = choose(last_sig, hist[-2]["holdings"] if len(hist) > 1 else [])
    port = [dict(symbol=k, weight=round(100 / len(names), 2), sector=sector.get(k, "Other"),
                 price=round(float(raw[k].ffill().iloc[-1]), 2)) for k in names]
    log, prev = [], None
    for h in hist:
        cur = set(h["holdings"])
        if prev is not None:
            log.append({"signal": h["signal"], "exec": h["exec"], "status": "done", "in": sorted(cur - prev), "out": sorted(prev - cur), "size": len(cur)})
        prev = cur
    nxt = ANCHOR
    while nxt <= last_sig or nxt <= last:
        nxt += pd.Timedelta(weeks=WEEKS)
    sched = dict(everyWeeks=WEEKS, lastSignal=str(last_sig.date()), next=str(nxt.date()))
    metrics = lambda n: {k: round(v, 2) for k, v in load("engine_metrics").metrics(n).items()} if False else _metrics(n)
    result = dict(
        config=dict(universe="sp500", maxPrice=MAX_PRICE, holdings=N, everyWeeks=WEEKS, keepBuffer=BUFFER, swapCap=CAP, tradeChangesOnly=True,
                    pastMembers=True, sleeves=[1, 0, 0], start=START),
        metrics=_metrics(net), metricsGross=_metrics(gross), tested=True, benchmarkCagr=None, publishedCagr=None,
        turnoverPerYear=None, portfolioAsOf=str(last_sig.date()), portfolio=port, rebalances=len(hist),
        changes=log[-8:][::-1], computed=[{k: c[k] for k in ("signal", "status", "in", "out")} for c in log[-8:][::-1]], schedule=sched)
    results = json.load(open(RESULTS, encoding="utf8"))
    old = results.get(SLUG)
    if old and old["schedule"]["lastSignal"] == sched["lastSignal"]:  # same list already published: keep it, refresh prices only
        result["portfolio"], result["changes"] = old["portfolio"], old["changes"]
        prices = {x["symbol"]: x["price"] for x in port}
        result["portfolio"] = [{**x, "price": prices.get(x["symbol"], x["price"])} for x in old["portfolio"]]
    results[SLUG] = result
    json.dump(results, open(RESULTS, "w", encoding="utf8"), ensure_ascii=False, indent=1)

    site = json.load(open(SITE, encoding="utf8"))
    template = next((e for e in site if e["slug"] == SLUG), dict(
        slug=SLUG, name="US Momentum 15", kind="Momentum", risk="Moderately High",
        universe="S&P 500, 15 stocks, every 4 weeks", minimum="", trades=None,
        summary="US Momentum 15 is an AKNA Capital index that holds 15 stocks from the S&P 500, ranked by price momentum, rebalanced every 4 weeks. "
                "Model CAGR 0% (back tested, as of 1 Jan 2026), minimum about ₹1,00,000 (as of 1 Jan 2026), moderately high risk band. "
                "US shares, priced in rupees, so the dollar rate also moves your result.",
        backtest=""))
    e = sd.entry(template, gross, len(hist), result, spx, net)
    e["trades"] = trades.summary(hist, px, last, hidden={x["symbol"] for x in port})
    # benchmark: S&P 500 in rupees, month-end to month-end, on the same months as the basket
    me = spx.resample("ME").last()
    ret = me.pct_change()
    mon = [dict(y=m["y"], m=m["m"], r=round(float(ret.loc[pd.Timestamp(year=m["y"], month=m["m"], day=1) + pd.offsets.MonthEnd(0)]) * 100, 2)) for m in e["monthly"]]
    g = np.insert(np.cumprod([1 + m["r"] / 100 for m in mon]), 0, 1.0) * 100
    yrs = len(mon) / 12
    cal = {}
    for m in mon:
        cal.setdefault(m["y"], []).append(1 + m["r"] / 100)
    e["startDate"] = e["growth"]["start"]
    e["benchmark"] = dict(
        name="S&P 500 (in rupees)", proxy=True, cagr=round(((g[-1] / 100) ** (1 / yrs) - 1) * 100, 2),
        maxDd=round(float((g / np.maximum.accumulate(g) - 1).min() * 100), 1), growth=round(float(g[-1])), monthly=mon,
        calendar=[dict(year=str(y), ret=round((np.prod(v) - 1) * 100, 1)) for y, v in cal.items()],
        note="Prices are in rupees, so the dollar rate is included. The S&P 500 figures leave out dividends and have no charges taken off.")
    e["backtest"] = (f"{sd.minus(e['cagr'])}% a year since inception on {e['growth']['start']}, to {e['growth']['end']}, against "
                     f"{sd.minus(e['benchmark']['cagr'])}% for the {e['benchmark']['name']} over the same window. Deepest fall {sd.minus(result['metricsGross']['maxDd'])}%. "
                     "Not a promise of future returns.")
    site = [x for x in site if x["slug"] != SLUG] + [e]
    json.dump(site, open(SITE, "w", encoding="utf8"), ensure_ascii=False, indent=2)
    print(f"{SLUG}: CAGR {e['cagr']} (net {result['metrics']['cagr']}) maxDD {e['maxDd']} benchmark {e['benchmark']['cagr']} holdings {names}")


def _metrics(nav):
    yrs = (nav.index[-1] - nav.index[0]).days / 365.25
    r = nav.pct_change().dropna()
    return {k: round(float(v), 2) for k, v in dict(
        cagr=((nav.iloc[-1] / nav.iloc[0]) ** (1 / yrs) - 1) * 100, maxDd=(nav / nav.cummax() - 1).min() * 100,
        vol=r.std() * np.sqrt(252) * 100, sharpe=(r.mean() * 252 - 0.065) / (r.std() * np.sqrt(252))).items()}


if __name__ == "__main__":
    fetch() if "--fetch" in sys.argv else main()
