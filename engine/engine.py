"""Strategy engine: backtests the 15 strategies and emits latest portfolios.
Usage (cwd = app/):  python engine/engine.py          (portfolios only: engine/out/results.json)
                     python engine/site_data.py       (portfolios and the website figures)
Rules implemented (inferred from the reference strategy pages, calibrated on their published lists):
  universe -> price filter -> risk adjusted momentum composite -> top N equal weight
  -> fixed calendar rebalance -> optional debt/gold sleeves. Signal at close of day t,
  trades executed at the close of day t+1 (no look ahead).
Each basket checks every `wk` weeks and keeps a stock it holds while it still ranks within the top n + buffer.
At most SWAP_CAP stocks are replaced in one update, and an update trades only the stocks that change (see trade_changes).
A back test date chooses from the companies in the index on that date (lists.py); a new list from today's.
"""
import importlib.util, json, os
import numpy as np
import pandas as pd

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("core", os.path.join(HERE, "core.py"))
core = importlib.util.module_from_spec(spec); spec.loader.exec_module(core)
spec = importlib.util.spec_from_file_location("lists", os.path.join(HERE, "lists.py"))
lists = importlib.util.module_from_spec(spec); spec.loader.exec_module(lists)
spec = importlib.util.spec_from_file_location("trades", os.path.join(HERE, "trades.py"))
trade_log = importlib.util.module_from_spec(spec); spec.loader.exec_module(trade_log)

# Calibrated against the published Allcap lists (see calibrate.py).
SIGNAL = dict(lookbacks=(42, 84, 126, 252), skip=5, vol_mode="year")
EXEC_LAG = int(os.environ.get("EXEC_LAG", "1"))  # 1 = trade next close, 0 = trade the signal close
SWITCH = dict(lookbacks=(42, 84, 126, 252), skip=5, vol_mode="none")  # calibrated on published allocator lists
COST = 0.0032  # per rupee traded: 0.2% platform fee + ~0.12% STT, exchange, stamp, GST
DEBT_FALLBACK = 0.065  # annual accrual used before LIQUIDCASE listed

MAX_STOCKS = 15  # no basket may hold more than 15 stocks
# Rules to cut trading, found by testing on the back test (December 2026): the keep buffer is 10 wider, at most
# SWAP_CAP held stocks are replaced per update, and an update only sells the stocks that leave and buys the ones that
# join, instead of resetting every stock to equal weight. Together they cut the money traded by about 40%.
BUFFER_EXTRA = 10
SWAP_CAP = 4
S = lambda **k: {**k, "n": min(k["n"], MAX_STOCKS), "buffer": k["buffer"] + BUFFER_EXTRA, "cap": SWAP_CAP}
# wk: weeks between list checks. buffer: a stock already held stays while it ranks within n + buffer (the number below
# plus BUFFER_EXTRA). cap: the most stocks replaced in one update.
STRATEGIES = {
    "allcap": S(uni="total_market", maxp=5000, n=40, wk=8, buffer=30, w=(1, 0, 0), start="2022-11-25"),
    "midcap-smallcap": S(uni="total_market", maxp=2000, n=40, wk=4, buffer=30, w=(1, 0, 0), start="2021-11-19"),
    "microcap": S(uni="microcap250", maxp=5000, n=40, wk=8, buffer=30, w=(1, 0, 0), start="2022-11-25"),
    "large-midcap": S(uni="niftylargemidcap250", maxp=5000, n=30, wk=2, buffer=5, w=(1, 0, 0), start="2022-08-12"),
    "midcap": S(uni="niftymidcap150", maxp=5000, n=20, wk=2, buffer=5, w=(1, 0, 0), start="2021-11-19"),
    "focused-largecap-15": S(uni="nifty100", maxp=5000, n=15, wk=2, buffer=10, w=(1, 0, 0), start="2021-11-19"),
    "largecap-hybrid": S(uni="nifty100", maxp=5000, n=20, wk=2, buffer=10, w=(0.8, 0.2, 0), start="2021-11-19"),
    "largecap-multi-asset": S(uni="nifty100", maxp=5000, n=20, wk=2, buffer=10, w=(0.8, 0.1, 0.1), start="2021-11-19"),
    "large-mid-hybrid": S(uni="niftylargemidcap250", maxp=5000, n=40, wk=2, buffer=5, w=(0.8, 0.2, 0), start="2021-11-19"),
    "largemid-multi-asset": S(uni="niftylargemidcap250", maxp=5000, n=40, wk=2, buffer=5, w=(0.8, 0.1, 0.1), start="2021-11-19"),
    "allcap-multi-asset": S(uni="total_market", maxp=5000, n=40, wk=8, buffer=8, w=(0.8, 0.1, 0.1), start="2024-11-15"),
    "focused-alpha-5": S(uni="alpha50", maxp=10000, n=5, wk=8, buffer=15, w=(1, 0, 0), start="2021-11-19"),
    "energy-basket": S(uni="niftyenergy", maxp=20000, n=10, wk=6, buffer=10, w=(1, 0, 0), start="2021-11-19"),
    "healthcare-basket": S(uni="midsmall_healthcare", maxp=5000, n=10, wk=8, buffer=5, w=(1, 0, 0), start="2021-11-19"),
    "dynamic-asset-allocator": S(uni="total_market", maxp=5000, n=41, wk=8, buffer=30, w=None, start="2022-11-25"),
}
# The first list check under these rules. Every basket counts its weeks from this Monday, forwards and (in the back
# test) backwards. It was set as the first Monday after the rules changed, not picked for its past results.
# Until then each basket keeps the list already published, and the first new list starts from those holdings.
RULES_FROM = pd.Timestamp("2026-12-07")

adj, raw = core.load_prices()
scorer = core.Scorer(adj, **SIGNAL)
nifty = adj["^NSEI"].dropna()
broad = adj["^CRSLDX"].dropna()  # Nifty 500, the index the website compares with

# --- debt and gold proxies on the same index ---------------------------------
idx = adj.index
debt = adj["LIQUIDCASE.NS"].copy()
first = debt.first_valid_index()
daily = (1 + DEBT_FALLBACK) ** (1 / 252)
synth = pd.Series(index=idx, dtype=float)
synth.loc[idx < first] = np.nan
pre = idx[idx < first]
if len(pre):
    synth.loc[pre] = daily ** (np.arange(len(pre)) - len(pre)) * debt.loc[first]
debt = debt.fillna(synth)
adj = adj.copy()
adj["DEBT"] = debt
gold_col = "GOLDBEES.NS"
price_all = adj  # adjusted closes incl. DEBT


def sector_map():
    m = {}
    for f in os.listdir(os.path.join(HERE, "universe")):
        df = core.load_universe(f[:-4])
        for s, ind in zip(df["Symbol"], df["Industry"]):
            m[s + ".NS"] = ind
    return m


SECTORS = sector_map()


def published_phase(slug):
    p = os.path.join(HERE, "published", slug + ".csv")
    df = pd.read_csv(p)
    return pd.to_datetime(df["Date"]).max()


def rebalance_dates(slug, cfg):
    anchor = RULES_FROM
    step = pd.Timedelta(weeks=cfg["wk"])
    dates, d = [], anchor
    start = pd.Timestamp(cfg["start"])
    while d >= start - step:
        dates.append(d)
        d -= step
    dates = sorted(d for d in dates if d <= adj.index.max())
    nxt = anchor + step
    while nxt <= adj.index.max():
        dates.append(nxt)
        nxt += step
    return dates


HISTORY = lists.read_history()
LISTS_AS_OF = pd.Timestamp(lists.state()["newestChange"])


def list_on(name, date):
    """The companies of a list on a date. From the newest recorded change on, that is today's list; earlier dates use
    who was in the index then. A list with no history (healthcare) can only give today's: its back test is not shown."""
    if name in lists.LISTS and pd.Timestamp(date) < LISTS_AS_OF:
        return lists.members_on(HISTORY, lists.LISTS[name], date)
    return core.load_universe(name)["Symbol"].tolist()


def universe_symbols(cfg, date):
    if cfg["uni"] != "alpha50":
        return list_on(cfg["uni"], date)
    # Nifty Alpha 50 approximation: top 50 Jensen alpha vs Nifty 500 over 252d, from the large+mid 250
    base = [s + ".NS" for s in list_on("niftylargemidcap250", date)]
    i = adj.index.searchsorted(date, side="right") - 1
    win = adj.iloc[max(0, i - 252) : i + 1]
    r = win.pct_change(fill_method=None).iloc[1:]
    m = r["^CRSLDX"]
    out = {}
    for s in base:
        if s in r.columns and r[s].notna().sum() > 200:
            x = pd.concat([r[s], m], axis=1).dropna()
            beta = np.cov(x.iloc[:, 0], x.iloc[:, 1])[0, 1] / x.iloc[:, 1].var()
            out[s] = (x.iloc[:, 0].mean() - beta * x.iloc[:, 1].mean()) * 252
    top = sorted(out, key=out.get, reverse=True)[:50]
    return [t[:-3] for t in top]


def group_score(series, date):
    sc = core.Scorer(pd.DataFrame({"x": series}), **SWITCH)
    return sc.at(date)["x"]


def target_weights(slug, cfg, date, incumbents=()):
    """Returns {ticker: weight}, signal as of `date` close."""
    if cfg["w"] is None:  # dynamic asset allocator
        eq_sc = group_score(adj["^CRSLDX"], date)  # Nifty 500 as the equity proxy
        debt_sc = group_score(adj["DEBT"], date)
        gold_sc = group_score(adj[gold_col], date)
        a_eq = bool(eq_sc > debt_sc)  # 40% switch: equity or debt
        b_eq = bool(eq_sc > gold_sc)  # 25% switch: equity or gold
        eq_w = 0.35 + (0.40 if a_eq else 0) + (0.25 if b_eq else 0)
        w_debt = 0 if a_eq else 0.40
        w_gold = 0 if b_eq else 0.25
        eq_w, w_debt, w_gold = eq_w, w_debt, w_gold
    else:
        eq_w, w_debt, w_gold = cfg["w"]
    syms = universe_symbols(cfg, date)
    names = core.pick(scorer, raw, date, syms, cfg["maxp"], cfg["n"], incumbents, cfg.get("buffer", 0), cfg.get("cap"))
    wts = {t: eq_w / len(names) for t in names} if names and eq_w else {}
    if w_debt:
        wts["DEBT"] = w_debt
    if w_gold:
        wts[gold_col] = w_gold
    return wts


def trade_changes(old_val, wts, value):
    """Values to hold after an update that sells only the stocks that leave and buys the ones that join.
    Stocks that stay are left alone, so their weights drift. A stock is only reset to its share when it has grown past
    1.5 times or shrunk below half of it, and the debt and gold parts are reset when they are 5 points off their share."""
    is_stock = lambda k: k.endswith(".NS") and k != gold_col
    want = [k for k in wts if is_stock(k)]
    w_eq = sum(wts[k] for k in want)
    w_debt, w_gold = wts.get("DEBT", 0.0), wts.get(gold_col, 0.0)
    held = {k: x for k, x in old_val.items() if is_stock(k)}
    kept = {k: x for k, x in held.items() if k in want}
    freed = sum(x for k, x in held.items() if k not in want)
    joining = [k for k in want if k not in held]
    new = dict(kept)
    if joining and freed > 0:
        new.update({k: freed / len(joining) for k in joining})
    elif joining:  # nothing sold: fund the new stocks from the ones kept
        total = sum(kept.values())
        each = total / len(want) * 0.5
        new = {k: x * (1 - each * len(joining) / max(total, 1e-9)) for k, x in kept.items()}
        new.update({k: each for k in joining})
    elif freed > 0 and kept:  # a stock left and no one joined: spread the money over the rest
        total = sum(kept.values())
        new = {k: x * (1 + freed / total) for k, x in kept.items()}
    share = sum(new.values()) / max(len(new), 1)
    for k in kept:
        if new[k] > 1.5 * share or new[k] < 0.5 * share:
            new[k] = share
    debt_now, gold_now = old_val.get("DEBT", 0.0), old_val.get(gold_col, 0.0)
    if abs(debt_now / value - w_debt) > 0.05 or abs(gold_now / value - w_gold) > 0.05:
        scale = w_eq * value / max(sum(new.values()), 1e-9)
        new = {k: x * scale for k, x in new.items()}
        if w_debt:
            new["DEBT"] = w_debt * value
        if w_gold:
            new[gold_col] = w_gold * value
    else:
        if debt_now:
            new["DEBT"] = debt_now
        if gold_now:
            new[gold_col] = gold_now
    return new


def backtest(slug, cfg, cost_rate=COST):
    px = price_all.ffill()
    dates = rebalance_dates(slug, cfg)
    start = pd.Timestamp(cfg["start"])
    trade_days = px.index[px.index >= start]
    value = 1.0
    shares = {}
    nav = {}
    turnover_total = 0.0
    history = []
    pending = None
    # map each signal date to the next trading day (execution)
    exec_map = {}
    for d in dates:
        if d < start - pd.Timedelta(days=7):
            continue
        j = px.index.searchsorted(d, side="right") - 1 + EXEC_LAG  # EXEC_LAG=1: first trading day after d
        if j < len(px.index):
            exec_map[px.index[j]] = d
        elif d <= px.index.max():
            pending = d
    for t in trade_days:
        if shares:
            value = sum(sh * px.at[t, k] for k, sh in shares.items())
        if t in exec_map:
            sig = exec_map[t]
            wts = target_weights(slug, cfg, sig, [k for k in shares if k.endswith(".NS")])
            if wts:
                old_val = {k: sh * px.at[t, k] for k, sh in shares.items()}
                new_val = trade_changes(old_val, wts, value) if shares else {k: v * value for k, v in wts.items()}
                traded = sum(abs(new_val.get(k, 0) - old_val.get(k, 0)) for k in set(new_val) | set(old_val))
                traded = traded if shares else sum(new_val.values())
                cost = traded * cost_rate
                value -= cost
                turnover_total += traded / max(value, 1e-9)
                shares = {k: (v * (value / sum(new_val.values()))) / px.at[t, k] for k, v in new_val.items() if not np.isnan(px.at[t, k])}
                history.append(dict(signal=str(sig.date()), exec=str(t.date()), holdings=sorted(wts)))
        nav[t] = value
    nav = pd.Series(nav)
    held = [k for k in shares if k.endswith('.NS')]
    return nav, history, pending, turnover_total, held


def metrics(nav):
    yrs = (nav.index[-1] - nav.index[0]).days / 365.25
    cagr = (nav.iloc[-1] / nav.iloc[0]) ** (1 / yrs) - 1
    dd = nav / nav.cummax() - 1
    r = nav.pct_change().dropna()
    return dict(cagr=cagr * 100, maxDd=dd.min() * 100, vol=r.std() * np.sqrt(252) * 100,
                sharpe=(r.mean() * 252 - 0.065) / (r.std() * np.sqrt(252)))


RUNS = {}  # slug -> (daily values, number of rebalances) from the last run_all(), for site_data.py


def portfolio_rows(wts):
    """A list of weights as it is published: symbol, weight, sector and latest price."""
    port = [dict(symbol=k.replace(".NS", ""), weight=round(v * 100, 2),
                 sector=SECTORS.get(k, "Debt" if k == "DEBT" else "Gold" if k == gold_col else "Other"),
                 price=round(float(raw["LIQUIDCASE.NS" if k == "DEBT" else k].ffill().iloc[-1]), 2) if ("LIQUIDCASE.NS" if k == "DEBT" else k) in raw.columns else None)
            for k, v in sorted(wts.items(), key=lambda kv: -kv[1])]
    for p in port:
        if p["symbol"] == "DEBT":
            p["symbol"], p["sector"] = "LIQUIDCASE", "Debt"
        if p["symbol"] == "GOLDBEES":
            p["sector"] = "Gold"
    return port


TRADES = {}  # slug -> the finished trades the website shows, from the last run_all()


def run_all():
    results_path = os.path.join(HERE, "out", "results.json")
    published = json.load(open(results_path, encoding="utf8")) if os.path.exists(results_path) else {}
    pub_cagr = {s["slug"]: s["cagr"] for s in json.load(open(os.path.join(HERE, "..", "lib", "strategies.json"), encoding="utf8"))}
    out = {}
    for slug, cfg in STRATEGIES.items():
        nav, hist, pending, turn, held = backtest(slug, cfg)
        gross = backtest(slug, cfg, 0.0)[0]  # the same lists with no trading charges
        dates = rebalance_dates(slug, cfg)
        RUNS[slug] = (nav, len(hist), gross)
        m = metrics(nav)
        n50 = nifty[nifty.index >= nav.index[0]]
        bm = (n50.iloc[-1] / n50.iloc[0]) ** (365.25 / (n50.index[-1] - n50.index[0]).days) - 1
        monthly = nav.resample("ME").last()
        monthly_ret = monthly.pct_change().dropna() * 100
        cal = nav.resample("YE").last().pct_change() * 100
        first_year = nav.index[0].year
        cal.iloc[0] = (nav.resample("YE").last().iloc[0] / nav.iloc[0] - 1) * 100
        def eq(names):
            return {n.replace(".NS", "") for n in names if n.endswith(".NS")}

        def stock_names(rows):
            return {p["symbol"] for p in rows} - {"LIQUIDCASE", "GOLDBEES"}
        log, prev = [], None
        for h in hist:
            cur = eq(h["holdings"])
            if prev is not None:
                log.append({"signal": h["signal"], "exec": h["exec"], "status": "done", "in": sorted(cur - prev), "out": sorted(prev - cur), "size": len(cur)})
            prev = cur
        was = published.get(slug)
        if was is None:  # nothing published yet: the back test's own latest list
            last_sig = pending or pd.Timestamp(hist[-1]["signal"])
            wts = target_weights(slug, cfg, last_sig, held)
            if pending is not None and prev is not None:
                log.append({"signal": str(last_sig.date()), "exec": None, "status": "pending", "in": sorted(eq(wts) - prev), "out": sorted(prev - eq(wts)), "size": len(eq(wts))})
            port = portfolio_rows(wts)
            changes = log[-8:][::-1]  # newest first
        else:
            published_sig = pd.Timestamp(was["schedule"]["lastSignal"])
            due = [d for d in dates if d >= RULES_FROM and published_sig < d <= adj.index.max()]
            changes = []
            for c in was["changes"]:  # trades happen at the first session after a signal: fill that in once it has passed
                after = adj.index[adj.index > pd.Timestamp(c["signal"])]
                traded_now = c["status"] == "pending" and len(after)
                changes.append({**c, "status": "done", "exec": str(after[0].date())} if traded_now else dict(c))
            if due:
                last_sig = due[-1]
                # what is kept is what subscribers were given, while it still ranks well enough, not what the back test holds
                incumbents = [s + ".NS" for s in sorted(stock_names(was["portfolio"]))]
                port = portfolio_rows(target_weights(slug, cfg, last_sig, incumbents))
                after = adj.index[adj.index > last_sig]
                new_, old_ = stock_names(port), stock_names(was["portfolio"])
                changes.insert(0, {"signal": str(last_sig.date()), "exec": str(after[0].date()) if len(after) else None,
                                   "status": "done" if len(after) else "pending", "in": sorted(new_ - old_), "out": sorted(old_ - new_), "size": len(new_)})
            else:
                last_sig = published_sig
                port = [dict(p) for p in was["portfolio"]]
            changes = changes[:8]
        nxt = RULES_FROM
        while nxt <= last_sig or nxt <= adj.index.max():
            nxt += pd.Timedelta(weeks=cfg["wk"])
        schedule = dict(everyWeeks=cfg["wk"], lastSignal=str(last_sig.date()), next=str(nxt.date()))
        TRADES[slug] = trade_log.summary(hist, price_all.ffill(), adj.index.max(), hidden={p["symbol"] for p in port}) if lists.has_history(cfg["uni"]) else None
        pub_path = os.path.join(HERE, "published", slug + ".csv")
        pdf = pd.read_csv(pub_path)
        pl = pdf[pdf["Action"] == "REBALANCE"].iloc[0]
        pub_names = {s.strip() for s in pl["Details"].split(",")}
        mine = {p["symbol"] for p in port}
        out[slug] = dict(
            config=dict(universe=cfg["uni"], maxPrice=cfg["maxp"], holdings=cfg["n"], everyWeeks=cfg["wk"], keepBuffer=cfg["buffer"], swapCap=cfg["cap"], tradeChangesOnly=True, pastMembers=True, sleeves=cfg["w"], start=cfg["start"]),
            metrics={k: round(v, 2) for k, v in m.items()},
            benchmarkCagr=round(bm * 100, 2), publishedCagr=pub_cagr.get(slug),
            turnoverPerYear=round(turn / ((nav.index[-1] - nav.index[0]).days / 365.25) * 100, 0),
            calendar={str(y.year): round(float(v), 1) for y, v in cal.items() if not np.isnan(v)},
            monthly=[dict(y=d.year, m=d.month, r=round(float(v), 2)) for d, v in monthly_ret.items()],
            curve=[[str(d.date()), round(float(v) * 100, 2)] for d, v in nav.resample("W").last().items()],
            portfolioAsOf=str(last_sig.date()), portfolio=port,
            publishedLatestDate=str(pl["Date"]), overlapWithPublishedLatest=round(len(mine & pub_names) / max(1, len(pub_names - {"LIQUIDCASE", "GOLDBEES"})), 2),
            rebalances=len(hist), changes=changes, computed=log[-8:][::-1], schedule=schedule,
            metricsGross={k: round(v, 2) for k, v in metrics(gross).items()}, tested=lists.has_history(cfg["uni"]),
        )
        print(f"{slug:26s} mine CAGR {m['cagr']:6.1f}  published {pub_cagr.get(slug)}  maxDD {m['maxDd']:6.1f}  bench {bm*100:5.1f}  overlap-latest {out[slug]['overlapWithPublishedLatest']}")
    os.makedirs(os.path.join(HERE, "out"), exist_ok=True)
    json.dump(out, open(os.path.join(HERE, "out", "results.json"), "w", encoding="utf8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    run_all()
