"""Adds startDate and benchmark (the Nifty 500 broad market index) to lib/strategies.json. Usage (cwd = app/): python engine/benchmarks.py"""
import json, os, numpy as np, pandas as pd
HERE = os.path.dirname(os.path.abspath(__file__)); P = os.path.join(HERE, "..", "lib", "strategies.json")
ix = pd.read_csv(os.path.join(HERE, "data", "indices.csv"), index_col=0, parse_dates=True)
# Every basket is shown against the same broad market index.
BROAD = ("Nifty 500", ["NIFTY500"], "Nifty 500 is a broad market index, so it is not the closest match for every basket. Its figures leave out dividends and have no charges taken off.")
MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
me = ix.groupby([ix.index.year, ix.index.month]).last()   # month-end (latest close for the current month)
ret = me.pct_change()
d = json.load(open(P, encoding="utf8"))
for e in d:
    if e.get("currency") == "USD":  # the US baskets have their own S&P 500 benchmark, set by us_basket.py
        continue
    label, comps, note = BROAD
    e["startDate"] = e["growth"]["start"]
    if not e["tested"]:  # nothing to compare with when the basket's own past results are not shown
        e["benchmark"] = dict(name=label, note="", proxy=False, cagr=0, maxDd=0, growth=0, monthly=[], calendar=[])
        continue
    mon = []
    for m in e["monthly"]:
        r = float(np.mean([ret.loc[(m["y"], m["m"]), c] for c in comps])) * 100
        mon.append(dict(y=m["y"], m=m["m"], r=round(r, 2)))
    g = np.cumprod([1 + m["r"] / 100 for m in mon]); g = np.insert(g, 0, 1.0) * 100
    yrs = len(mon) / 12
    dd = (g / np.maximum.accumulate(g) - 1).min() * 100
    cal = {}
    for m in mon: cal.setdefault(m["y"], []).append(1 + m["r"] / 100)
    e["benchmark"] = dict(name=label, note=note, proxy=bool(note), cagr=round(((g[-1] / 100) ** (1 / yrs) - 1) * 100, 2),
        maxDd=round(float(dd), 1), growth=round(float(g[-1]), 0), monthly=mon,
        calendar=[dict(year=str(y), ret=round((np.prod(v) - 1) * 100, 1)) for y, v in cal.items()])
    print(f'{e["slug"]:26s} from {e["startDate"]:12s} strat {e["cagr"]:6.2f}  {label}: {e["benchmark"]["cagr"]:6.2f} dd {e["benchmark"]["maxDd"]}')
json.dump(d, open(P, "w", encoding="utf8"), ensure_ascii=False, indent=2)
