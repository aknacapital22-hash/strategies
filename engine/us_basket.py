"""The US baskets, built from one engine: US Momentum 15 (15 momentum stocks from the S&P 500) and Atlas US (the same
15 stocks at 80%, with 10% in a T-bill fund and 10% in a gold fund).

Usage (cwd = app/):  python engine/us_basket.py --fetch     download S&P 500 list and prices (needs internet)
                     python engine/us_basket.py             back test, then add/refresh the basket in
                                                            engine/out/results.json and lib/strategies.json
It reuses the same scoring and stock-picking rules as the other baskets (core.py). Differences, all deliberate:
  - everything is bought in a US account: stocks, SHV (iShares Short Treasury Bond ETF) and GLD (SPDR Gold), and
    everything is in US dollars: picks, the switch below, the basket's value, prices and the benchmark. The data
    file keeps rupee prices (as fetched) with the dollar rate beside them, and main() converts back;
  - Atlas US has a fixed mix: 80% stocks, 10% SHV, 10% GLD. The sleeves are put back to 10% when they drift 5 points off,
    as in the other multi asset baskets. (A momentum switch between the three was tested and was not better than this);
  - each past rebalance picks from the companies that were in the S&P 500 on that date (membership/us_intervals.csv,
    from github.com/fja05680/sp500). Companies later dropped or taken over are included if their prices can be
    downloaded; the share that cannot be priced is measured and printed (coverage), because those gaps are exactly the
    failures, which would still flatter the result;
  - trading charges are assumed at 0.1% of the amount traded (a US broker's spread and fees);
  - the benchmark is the SPY fund (S&P 500 with dividends) in dollars. There is no share price cap: US accounts can buy part shares;
  - US AI & Semiconductors 10 picks only from S&P 500 members whose GICS sub-industry is in THEME (today's classification
    applied to past dates: a company that was later moved in or out of these groups is a small source of bias).
"""
import importlib.util, io, json, os, sys
import numpy as np
import pandas as pd

HERE = os.path.dirname(os.path.abspath(__file__))
LIST = os.path.join(HERE, "universe_us", "sp500.csv")  # today's list (names and sectors)
INTERVALS = os.path.join(HERE, "membership", "us_intervals.csv")
INTERVALS_URL = "https://raw.githubusercontent.com/fja05680/sp500/master/S%26P%20500%20Ticker%20Intervals.csv"
PRICES = os.path.join(HERE, "data", "us_close.csv.gz")
RESULTS = os.path.join(HERE, "out", "results.json")
SITE = os.path.join(HERE, "..", "lib", "strategies.json")
START, DATA_START = "2021-11-19", "2020-06-01"
ANCHOR = pd.Timestamp("2026-12-07")  # same list-check Monday as the other baskets
SWITCH = dict(lookbacks=(42, 84, 126, 252), skip=5, vol_mode="none")  # as the Dynamic Asset Allocator, used when a variant has dynamic=True
WEEKS, N, BUFFER, CAP, MAX_PRICE, COST = 4, 15, 20, 4, 0, 0.001  # MAX_PRICE 0: no cap
SIGNAL = dict(lookbacks=(42, 84, 126, 252), skip=5, vol_mode="year")
# AI hardware: chips, chip equipment, and computer storage and hardware. Names are as GICS writes them on the S&P 500 list.
THEME = {"Semiconductors", "Semiconductor Materials & Equipment", "Technology Hardware, Storage & Peripherals"}
# not AI hardware, though GICS files them here: phones and PCs, printers, and solar panels
THEME_EXCLUDE = {"AAPL", "HPQ", "FSLR"}
SUMMARY = ("{name} is an AKNA Capital index that holds 15 stocks from the S&P 500, ranked by {rank}, {extra}rebalanced every 4 weeks. "
           "Model CAGR 0% (back tested, as of 1 Jan 2026), minimum about $1,000 (as of 1 Jan 2026), moderately high risk band. "
           "Bought in a US account and priced in US dollars.")
# weights are (stocks, T-bills SHV, gold GLD)
VARIANTS = [
    dict(slug="us-momentum-15", name="US Momentum 15", kind="Momentum", weights=(1.0, 0.0, 0.0), old=(), risk="High",
         universe="S&P 500, 15 stocks, every 4 weeks", summary=SUMMARY.format(name="US Momentum 15", rank="price momentum", extra="").replace("moderately high risk band", "high risk band")),
    dict(slug="atlas-us", name="Atlas US", kind="Multi asset", weights=(0.80, 0.10, 0.10), old=("us-multi-asset",), risk="Moderately High",
         universe="S&P 500, 15 stocks plus a T-bill fund and a gold fund, every 4 weeks",
         summary=SUMMARY.format(name="Atlas US", rank="momentum", extra="with 10% in a short-term US Treasury fund (SHV) and 10% in gold (GLD), ")),
    dict(slug="us-ai-semiconductors-10", name="US AI & Semiconductors 10", kind="Thematic", weights=(1.0, 0.0, 0.0), old=(), n=10, buffer=10,
         theme=THEME, risk="Very High", universe="S&P 500 chips and AI hardware, 10 stocks, every 4 weeks",
         summary=SUMMARY.format(name="US AI & Semiconductors 10", rank="price momentum", extra="").replace(
             "holds 15 stocks from the S&P 500,", "holds 10 stocks from the S&P 500's chip, chip equipment and computer hardware and storage companies,").replace(
             "moderately high risk band", "very high risk band")),
]
DEBT, GOLD, MARKET = "SHV", "GLD", "SPY"
SLEEVES = (DEBT, GOLD)
FX = "USDINR=X"


def load(name):
    spec = importlib.util.spec_from_file_location(name, os.path.join(HERE, name + ".py"))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    return m


def fetch():
    import yfinance as yf
    t = pd.read_html("https://en.wikipedia.org/wiki/List_of_S%26P_500_companies", storage_options={"User-Agent": "Mozilla/5.0"})[0]
    df = pd.DataFrame({"Company Name": t["Security"], "Industry": t["GICS Sector"], "SubIndustry": t["GICS Sub-Industry"], "Symbol": t["Symbol"].str.replace(".", "-", regex=False)})
    os.makedirs(os.path.dirname(LIST), exist_ok=True)
    df.to_csv(LIST, index=False)
    import urllib.request
    iv = pd.read_csv(io.BytesIO(urllib.request.urlopen(urllib.request.Request(INTERVALS_URL, headers={"User-Agent": "Mozilla/5.0"}), timeout=90).read()))
    iv["ticker"] = iv["ticker"].str.replace(".", "-", regex=False)
    iv.to_csv(INTERVALS, index=False)
    past = iv[iv["end_date"].isna() | (iv["end_date"] >= DATA_START)]["ticker"]
    tickers = sorted(set(df["Symbol"]) | set(past)) + [MARKET, DEBT, GOLD, FX]
    adj, raw = [], []
    for i in range(0, len(tickers), 100):
        d = yf.download(tickers[i:i + 100], start=DATA_START, auto_adjust=False, progress=False, threads=True)
        adj.append(d["Adj Close"]); raw.append(d["Close"])
    adj, raw = pd.concat(adj, axis=1).sort_index(), pd.concat(raw, axis=1).sort_index()
    fx = adj["USDINR=X"].ffill()
    cols = [c for c in adj.columns if c != FX]
    # stored in rupees (adjusted closes for returns, plain closes for share prices), with the dollar rate in its own column
    inr_adj, inr_raw = adj[cols].mul(fx, axis=0).dropna(axis=1, how="all"), raw[cols].mul(fx, axis=0)
    inr_adj[FX], inr_raw[FX] = fx, fx
    pd.concat({"adj": inr_adj, "raw": inr_raw}, axis=1).to_csv(PRICES)
    print("saved", len(cols), "of", len(tickers) - 1, "tickers to", PRICES)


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


def main(v):
    SLUG, NAME, WEIGHTS, OLD_SLUGS = v["slug"], v["name"], v["weights"], v["old"]
    n_, buffer_, THEME_, cap_ = v.get("n", N), v.get("buffer", BUFFER), v.get("theme"), v.get("cap", CAP)
    core, trades, sd = load("core"), load("trades"), load("site_data")
    p = pd.read_csv(PRICES, header=[0, 1], index_col=0, parse_dates=True)
    inr_adj, inr_raw = p["adj"].drop(columns=FX), p["raw"].drop(columns=FX)
    fx = p["adj"][FX].ffill()
    usd_adj, usd_raw = inr_adj.div(fx, axis=0), inr_raw.div(fx, axis=0)  # a US account sees dollar prices
    uni = pd.read_csv(LIST)
    sector = dict(zip(uni["Symbol"], uni["SubIndustry" if v.get("theme") else "Industry"]))  # a themed basket shows its sub-industries
    in_theme = set(uni.loc[uni["SubIndustry"].isin(THEME_) & ~uni["Symbol"].isin(THEME_EXCLUDE), "Symbol"]) if THEME_ else None
    iv = pd.read_csv(INTERVALS, parse_dates=["start_date", "end_date"])
    today_list = list(uni["Symbol"])
    cover = []
    scorer = core.Scorer(usd_adj.drop(columns=[c for c in (MARKET, DEBT, GOLD) if c in usd_adj.columns]), **SIGNAL)
    switch = core.Scorer(usd_adj[[MARKET, DEBT, GOLD]], **SWITCH) if v.get("dynamic") else None

    def weights_on(date):
        """(stocks, T-bills, gold): fixed, or set by the momentum switch of the Dynamic Asset Allocator (SPY against SHV and GLD)."""
        if switch is None:
            return WEIGHTS
        sc = switch.at(date)
        a, b = bool(sc[MARKET] > sc[DEBT]), bool(sc[MARKET] > sc[GOLD])
        return 0.35 + (0.40 if a else 0) + (0.25 if b else 0), 0 if a else 0.40, 0 if b else 0.25

    px = usd_adj.ffill()  # the basket is run and shown in dollars
    spx = usd_adj[MARKET].dropna()
    last = usd_adj.index.max()

    def target(date, held):
        members = members_on(iv, date, today_list)
        if in_theme is not None:
            members = [m for m in members if m in in_theme]
        cover.append(sum(1 for m in members if m in usd_adj.columns and usd_adj[m].loc[:date].notna().any()) / max(len(members), 1))
        names = core.pick(scorer, usd_raw, date, members, MAX_PRICE, n_, held, buffer_, cap_, suffix="")
        eq, debt, gold = weights_on(date)
        w = {k: eq / len(names) for k in names} if names else {}
        if debt: w[DEBT] = debt
        if gold: w[GOLD] = gold
        return names, w

    def run(cost):
        shares, value, nav, hist = {}, 1.0, {}, []
        days = px.index[px.index >= pd.Timestamp(START)]
        sig_for = {}
        for d in rebalance_dates(last):
            j = px.index.searchsorted(d, side="right")  # first trading day after the signal day
            if d >= pd.Timestamp(START) - pd.Timedelta(days=7) and j < len(px.index):
                sig_for[px.index[j]] = d
        for t in days:
            if shares:
                value = sum(sh * px.at[t, k] for k, sh in shares.items())
            if t in sig_for:
                names, wts = target(sig_for[t], [k for k in shares if k not in SLEEVES])
                if names:
                    old = {k: sh * px.at[t, k] for k, sh in shares.items()}
                    if not shares:
                        new = {k: v * value for k, v in wts.items()}
                    else:
                        stocks = reshape({k: v for k, v in old.items() if k not in SLEEVES}, {k: 1 for k in names}, value)
                        eq_w = sum(v for k, v in wts.items() if k not in SLEEVES)
                        off = any(abs(old.get(k, 0.0) / value - wts.get(k, 0.0)) > 0.05 for k in SLEEVES)
                        if off:  # the mix moved: stocks to their share, T-bills and gold to theirs
                            scale = eq_w * value / sum(stocks.values())
                            new = {k: v * scale for k, v in stocks.items()}
                            new.update({k: wts[k] * value for k in SLEEVES if wts.get(k)})
                        else:
                            new = {**stocks, **{k: old[k] for k in SLEEVES if k in old}}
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
    if os.environ.get("US_NAV_DUMP"):
        pd.DataFrame({"gross": gross, "net": net}).to_csv(os.environ["US_NAV_DUMP"])

    last_sig = pd.Timestamp(hist[-1]["signal"])
    names, wts = target(last_sig, hist[-2]["holdings"] if len(hist) > 1 else [])
    rawnow = usd_raw.ffill().iloc[-1]
    port = [dict(symbol=k, weight=round(v * 100, 2), sector="Debt" if k == DEBT else "Gold" if k == GOLD else sector.get(k, "Other"),
                 price=round(float(rawnow[k]), 2)) for k, v in sorted(wts.items(), key=lambda kv: -kv[1])]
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
    result = dict(
        config=dict(universe="sp500", maxPrice=MAX_PRICE, holdings=n_, everyWeeks=WEEKS, keepBuffer=buffer_, swapCap=cap_, tradeChangesOnly=True,
                    pastMembers=True, sleeves=list(WEIGHTS), start=START),
        metrics=_metrics(net), metricsGross=_metrics(gross), tested=True, benchmarkCagr=None, publishedCagr=None,
        turnoverPerYear=None, portfolioAsOf=str(last_sig.date()), portfolio=port, rebalances=len(hist),
        changes=log[-8:][::-1], computed=[{k: c[k] for k in ("signal", "status", "in", "out")} for c in log[-8:][::-1]], schedule=sched)
    results = json.load(open(RESULTS, encoding="utf8"))
    for gone in OLD_SLUGS:
        results.pop(gone, None)
    old = results.get(SLUG)
    if old and old["schedule"]["lastSignal"] == sched["lastSignal"]:  # same list already published: keep it, refresh prices only
        prices = {x["symbol"]: x["price"] for x in port}
        result["portfolio"] = [{**x, "price": prices.get(x["symbol"], x["price"])} for x in old["portfolio"]]
        result["changes"] = old["changes"]
    results[SLUG] = result
    json.dump(results, open(RESULTS, "w", encoding="utf8"), ensure_ascii=False, indent=1)

    site = [x for x in json.load(open(SITE, encoding="utf8")) if x["slug"] not in OLD_SLUGS]
    kept = next((e for e in site if e["slug"] == SLUG), {})
    template = {**dict(
        slug=SLUG, name=NAME, kind=v["kind"], risk=v.get("risk", "Moderately High"), currency="USD", universe=v["universe"], minimum="", trades=None,
        summary=v["summary"], backtest=""), **{k: kept[k] for k in ("name", "kind") if k in kept}}
    e = sd.entry(template, gross, len(hist), result, spx, net)
    e["currency"] = "USD"
    e["trades"] = trades.summary(hist, px, last, hidden={x["symbol"] for x in port})
    # benchmark: the S&P 500 fund (SPY, with dividends) in rupees, month-end to month-end, on the same months as the basket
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
        name="S&P 500 (SPY, in dollars)", proxy=True, cagr=round(((g[-1] / 100) ** (1 / yrs) - 1) * 100, 2),
        maxDd=round(float((g / np.maximum.accumulate(g) - 1).min() * 100), 1), growth=round(float(g[-1])), monthly=mon,
        calendar=[dict(year=str(y), ret=round((np.prod(v) - 1) * 100, 1)) for y, v in cal.items()],
        note="All figures are in US dollars. The S&P 500 figures are for a fund that follows it (SPY), include dividends, and have no charges taken off.")
    e["backtest"] = (f"{sd.minus(e['cagr'])}% a year since inception on {e['growth']['start']}, to {e['growth']['end']}, against "
                     f"{sd.minus(e['benchmark']['cagr'])}% for the {e['benchmark']['name']} over the same window. Deepest fall {sd.minus(result['metricsGross']['maxDd'])}%. "
                     "Not a promise of future returns.")
    site = [x for x in site if x["slug"] != SLUG] + [e]
    json.dump(site, open(SITE, "w", encoding="utf8"), ensure_ascii=False, indent=2)
    print(f"{SLUG}: CAGR {e['cagr']} (net {result['metrics']['cagr']}) maxDD {e['maxDd']} benchmark {e['benchmark']['cagr']} bench maxDD {e['benchmark']['maxDd']}")
    print("holdings", names)


def _metrics(nav):
    yrs = (nav.index[-1] - nav.index[0]).days / 365.25
    r = nav.pct_change().dropna()
    return {k: round(float(v), 2) for k, v in dict(
        cagr=((nav.iloc[-1] / nav.iloc[0]) ** (1 / yrs) - 1) * 100, maxDd=(nav / nav.cummax() - 1).min() * 100,
        vol=r.std() * np.sqrt(252) * 100, sharpe=(r.mean() * 252 - 0.065) / (r.std() * np.sqrt(252))).items()}


if __name__ == "__main__":
    if "--fetch" in sys.argv:
        fetch()
    else:
        for variant in VARIANTS:
            main(variant)
