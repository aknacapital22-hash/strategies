"""Download daily prices for every symbol in today's lists, and for past index members the back test needs.
Usage: python -I engine/fetch_data.py
Writes engine/data/close_adj.csv.gz (dividend/split adjusted) and close_raw.csv.gz (for price filters).
"""
import glob, os, sys
import pandas as pd
import yfinance as yf

ROOT = os.path.dirname(os.path.abspath(__file__))
START = "2020-06-01"

syms = set()
for f in glob.glob(os.path.join(ROOT, "universe", "*.csv")):
    df = pd.read_csv(f)
    syms |= set(df["Symbol"].astype(str).str.strip())
# companies that have left an index since the back tests began: without their prices the test would only see winners
syms |= set(pd.read_csv(os.path.join(ROOT, "membership", "history.csv"))["symbol"].astype(str).str.strip())
tickers = sorted(s + ".NS" for s in syms) + ["LIQUIDCASE.NS", "GOLDBEES.NS", "^NSEI", "^CRSLDX"]
print(len(tickers), "tickers")

adj, raw = [], []
CH = 100
for i in range(0, len(tickers), CH):
    chunk = tickers[i : i + CH]
    d = yf.download(chunk, start=START, auto_adjust=False, progress=False, threads=True)
    adj.append(d["Adj Close"])
    raw.append(d["Close"])
    print("chunk", i // CH + 1, "ok")

adj = pd.concat(adj, axis=1).sort_index()
raw = pd.concat(raw, axis=1).sort_index()
adj = adj.dropna(axis=1, how="all")
# A batch download now and then drops a stock that is still trading (ATGL in Dec 2026). One missing index member
# reshuffles the rankings, and the safety check then blocks the run. So ask again for each missing one, on its own.
for attempt in range(2):
    missing = sorted(set(tickers) - set(adj.columns))
    if not missing:
        break
    got_adj, got_raw = [], []
    for t in missing:
        d = yf.download(t, start=START, auto_adjust=False, progress=False, threads=False)
        if d is None or d.empty or d["Adj Close"].dropna(how="all").empty:
            continue
        a, r = d["Adj Close"], d["Close"]
        got_adj.append(a.rename(columns={a.columns[0]: t}) if isinstance(a, pd.DataFrame) else a.rename(t))
        got_raw.append(r.rename(columns={r.columns[0]: t}) if isinstance(r, pd.DataFrame) else r.rename(t))
    if got_adj:
        print("retry", attempt + 1, "found", len(got_adj), "of", len(missing), "missing tickers")
        adj = pd.concat([adj] + got_adj, axis=1).sort_index()
        raw = pd.concat([raw] + got_raw, axis=1).sort_index()
    else:
        break  # the rest are delisted or renamed, not a passing failure
raw = raw[adj.columns]
missing = sorted(set(tickers) - set(adj.columns))
print("no data for", len(missing), "tickers:", missing[:40])
adj.to_csv(os.path.join(ROOT, "data", "close_adj.csv.gz"))
raw.to_csv(os.path.join(ROOT, "data", "close_raw.csv.gz"))
print(adj.shape, adj.index.min().date(), adj.index.max().date())
