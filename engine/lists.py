"""Which companies were in each index, and when. And keeping today's lists up to date.

Three things are kept in the repository:
  engine/membership/official/    the last lists taken from niftyindices.com, with the date of each in state.json
  engine/universe/*.csv          today's lists: the official ones plus any change recorded since. New picks use these.
  engine/membership/history.csv  who was in each index on every past date. The back test uses this, so a test of 2022
                                 chooses from the companies in the index in 2022, not from today's winners.

Usage (cwd = app/):
  python engine/lists.py                 get the newest lists (the scheduled job runs this before every rebalance)
  python engine/lists.py --from FOLDER   use list files downloaded by hand from niftyindices.com (see MANUAL below)

A list is never replaced by the source's copy of it: only the changes the source records after the official list's date
are applied to the official list. So a gap in the source cannot drop a company from a newer official list.

The history comes from github.com/aditya-jha/nse-historical-membership (data under CC0), which is rebuilt by its author
from NSE Indices' change notices. It does not cover Nifty MidSmall Healthcare. If it cannot be read, or what it says
looks wrong, the saved lists are kept and a warning is printed: a run never switches to a doubtful list.
"""
import argparse, io, json, os, sys, urllib.request
from datetime import date

import pandas as pd

HERE = os.path.dirname(os.path.abspath(__file__))
UNIVERSE = os.path.join(HERE, "universe")
HISTORY = os.path.join(HERE, "membership", "history.csv")
STATE = os.path.join(HERE, "membership", "state.json")
OFFICIAL = os.path.join(HERE, "membership", "official")
REVIEWS = ((3, 31), (9, 30))  # about when the twice-yearly index reviews take effect
INDUSTRIES = os.path.join(HERE, "membership", "industries.csv")
SOURCE = "https://raw.githubusercontent.com/aditya-jha/nse-historical-membership/main/index_history/data/index_membership_history.csv"
KEEP_FROM = "2020-01-01"  # the back tests start in late 2021

# engine list -> the indices it is made of. NSE builds Total Market from the first two, and LargeMidcap 250 likewise.
LISTS = {
    "total_market": ["Nifty 500", "Nifty Microcap 250"],
    "nifty500": ["Nifty 500"],
    "niftylargemidcap250": ["Nifty 100", "Nifty Midcap 150"],
    "nifty100": ["Nifty 100"],
    "niftymidcap150": ["Nifty Midcap 150"],
    "microcap250": ["Nifty Microcap 250"],
    "niftyenergy": ["Nifty Energy"],
}
INDEXES = sorted({i for names in LISTS.values() for i in names})
SIZE = {"Nifty 500": (495, 505), "Nifty Microcap 250": (245, 256), "Nifty 100": (98, 104), "Nifty Midcap 150": (148, 153), "Nifty Energy": (25, 45)}
MAX_CHANGE = 0.20  # no ordinary index review replaces more of a list than this
STALE_WARN, STALE_STOP = 200, 300  # days without any change: indices are reviewed twice a year

# official file names on niftyindices.com, for --from
MANUAL = {
    "total_market": "ind_niftytotalmarket_list.csv", "nifty500": "ind_nifty500list.csv", "niftylargemidcap250": "ind_niftylargemidcap250list.csv",
    "nifty100": "ind_nifty100list.csv", "niftymidcap150": "ind_niftymidcap150list.csv", "microcap250": "ind_niftymicrocap250_list.csv",
    "niftyenergy": "ind_niftyenergylist.csv", "midsmall_healthcare": "ind_niftymidsmallhealthcare_list.csv",
}


def has_history(universe):
    """False for a list whose past members are not known, so its back test cannot be trusted."""
    return universe in LISTS or universe == "alpha50"  # alpha50 is worked out from the LargeMidcap list


def read_history(path=HISTORY):
    return pd.read_csv(path, parse_dates=["valid_from", "valid_to"])


def members_on(history, indexes, on):
    on = pd.Timestamp(on)
    m = history[history.index_name.isin(indexes) & (history.valid_from <= on) & (history.valid_to.isna() | (history.valid_to > on))]
    return sorted(s for s in set(m.symbol) if not s.startswith("DUMMY"))


def as_of(history, today):
    """The newest date on which anything is recorded as having changed."""
    dates = pd.concat([history.valid_from, history.valid_to]).dropna()
    return dates[dates <= pd.Timestamp(today)].max().date()


def state():
    return json.load(open(STATE, encoding="utf8")) if os.path.exists(STATE) else {}


def current(universe):
    df = pd.read_csv(os.path.join(UNIVERSE, universe + ".csv"))
    return sorted(s for s in df["Symbol"].astype(str).str.strip() if not s.startswith("DUMMY"))


def industries():
    """Company name and industry for every symbol seen so far."""
    known = {}
    files = [INDUSTRIES] if os.path.exists(INDUSTRIES) else []
    files += [os.path.join(UNIVERSE, f) for f in sorted(os.listdir(UNIVERSE)) if f.endswith(".csv")]
    for f in files:
        df = pd.read_csv(f)
        for _, r in df.iterrows():
            known[str(r["Symbol"]).strip()] = (r.get("Company Name"), r.get("Industry"))
    return known


def write_list(universe, symbols, known):
    rows = []
    for s in symbols:
        name, industry = known.get(s, (None, None))
        rows.append({"Company Name": name if isinstance(name, str) else s, "Industry": industry if isinstance(industry, str) else "Other", "Symbol": s})
    pd.DataFrame(rows).to_csv(os.path.join(UNIVERSE, universe + ".csv"), index=False, lineterminator="\n")


def problems_with(history, today):
    """Why this download must not be used."""
    bad = []
    if not {"index_name", "symbol", "valid_from", "valid_to"} <= set(history.columns):
        return ["the file does not have the expected columns"]
    if not history.symbol.astype(str).str.fullmatch(r"[A-Z0-9&\-]{1,20}").all():
        bad.append("some share symbols are not in the usual form")
    for index, (low, high) in SIZE.items():
        n = len(members_on(history, [index], today))
        if not low <= n <= high:
            bad.append(f"{index} has {n} companies today, expected {low} to {high}")
    for universe, names in LISTS.items():
        now, saved = set(members_on(history, names, today)), set(current(universe))
        changed = len(now ^ saved) / 2 / max(len(saved), 1)
        if changed > MAX_CHANGE:
            bad.append(f"{universe} would change by {changed:.0%} at once")
    age = (today - as_of(history, today)).days
    if age > STALE_STOP:
        bad.append(f"nothing has changed in it for {age} days")
    return bad


def extend_history(saved, fresh):
    """The saved history, plus only what the source records after the saved history's newest change.

    The source is rebuilt by its author now and then, and each rebuild can move the start date of a company that has
    been in an index for years. Taking its copy whole would change who was eligible on past dates, and so which stocks
    past rebalances picked: the back test of a published basket would shift under it. So the past stays as saved."""
    cutoff = pd.Timestamp(as_of(saved, date.today()))
    out = saved.copy()
    for i, row in out[out.valid_to.isna()].iterrows():  # a company the source now says has left, after the cutoff
        left = fresh[(fresh.index_name == row.index_name) & (fresh.symbol == row.symbol) & (fresh.valid_to > cutoff)].valid_to
        if len(left) and not (fresh[(fresh.index_name == row.index_name) & (fresh.symbol == row.symbol)].valid_to.isna()).any():
            out.loc[i, "valid_to"] = left.max()
    have = set(zip(out.index_name, out.symbol, out.valid_from))
    new = fresh[fresh.valid_from > cutoff]
    new = new[[k not in have for k in zip(new.index_name, new.symbol, new.valid_from)]]
    return pd.concat([out, new]).sort_values(["index_name", "symbol", "valid_from"]).reset_index(drop=True)


def warn(message):
    print(f"::warning title=Index lists::{message}" if os.environ.get("GITHUB_ACTIONS") else f"WARNING: {message}")


def update(today=None, text=None):
    """Takes the newest lists when they pass the checks. Returns True when something was saved."""
    today = today or date.today()
    try:
        if text is None:
            with urllib.request.urlopen(urllib.request.Request(SOURCE, headers={"User-Agent": "index-list-updater"}), timeout=60) as res:
                text = res.read(5_000_000).decode("utf8")
        fresh = pd.read_csv(io.StringIO(text), parse_dates=["valid_from", "valid_to"])
        bad = problems_with(fresh, today)
    except Exception as e:  # a failed download must not stop the rebalance: the saved lists still work
        bad, fresh = [f"it could not be read ({type(e).__name__}: {e})"], None
    if bad:
        warn("The newest lists were not used, the saved ones are kept: " + "; ".join(bad))
        return False
    newest = as_of(fresh, today)
    if (today - newest).days > STALE_WARN:
        warn(f"The newest change in the source is from {newest}. Check the lists on niftyindices.com.")
    keep = fresh[fresh.index_name.isin(INDEXES) & (fresh.valid_to.isna() | (fresh.valid_to >= KEEP_FROM))]
    keep = keep[~keep.symbol.str.startswith("DUMMY")].sort_values(["index_name", "symbol", "valid_from"])
    if os.path.exists(HISTORY):
        keep = extend_history(read_history(), keep)
    os.makedirs(os.path.dirname(HISTORY), exist_ok=True)
    keep[["index_name", "symbol", "valid_from", "valid_to"]].to_csv(HISTORY, index=False, date_format="%Y-%m-%d", lineterminator="\n")
    saved = state()
    known = industries()
    for universe, names in LISTS.items():
        base = saved["official"][universe]  # the date of the official list the changes are added to
        symbols = current_from(universe, keep, names, base, today)
        if symbols != current(universe):
            write_list(universe, symbols, known)
            print(f"{universe}: list updated, {len(symbols)} companies")
    remember(known)
    for message in overdue(saved["official"], newest, today):
        warn(message)
    json.dump({"source": SOURCE, "newestChange": str(newest), "official": saved["official"]}, open(STATE, "w", encoding="utf8"), indent=1)
    print(f"index lists checked: newest recorded change {newest}; official lists dated {min(saved['official'].values())} or later")
    return True


def official_symbols(universe):
    df = pd.read_csv(os.path.join(OFFICIAL, universe + ".csv"))
    return {s for s in df["Symbol"].astype(str).str.strip() if not s.startswith("DUMMY")}


def current_from(universe, history, names, base, today):
    """The official list, with the companies the source says joined or left after that list's date."""
    then, now = set(members_on(history, names, base)), set(members_on(history, names, today)) if str(today) > base else None
    listed = official_symbols(universe)
    if now is None:
        return sorted(listed)
    return sorted((listed - (then - now)) | (now - then))


def overdue(official, newest, today):
    """A reminder when an index review has passed that neither the official lists nor the source show."""
    latest = max(str(newest), min(official.values()))
    passed = [d for y in (today.year - 1, today.year) for m, day in REVIEWS if (d := date(y, m, day)) < today and (today - d).days >= 5]
    if passed and str(max(passed)) > latest:
        return [f"The index review of about {max(passed)} is not in the lists. Download the official lists from niftyindices.com "
                "and run: python engine/lists.py --from FOLDER"]
    return []


def remember(known):
    """Keeps names and industries of companies that have left, for pages that show them."""
    rows = [{"Symbol": s, "Company Name": n, "Industry": i} for s, (n, i) in sorted(known.items())]
    os.makedirs(os.path.dirname(INDUSTRIES), exist_ok=True)
    pd.DataFrame(rows).to_csv(INDUSTRIES, index=False, lineterminator="\n")


def import_folder(folder, today=None, on=None):
    """`on` is the date the files were downloaded, when that is not today."""
    today = today or date.today()
    known, saved, done = industries(), state(), []
    for universe, name in MANUAL.items():
        path = os.path.join(folder, name)
        if not os.path.exists(path):
            continue
        df = pd.read_csv(path)
        symbols = sorted(s for s in df["Symbol"].astype(str).str.strip() if not s.startswith("DUMMY"))
        if len(symbols) < 20:
            sys.exit(f"{name} has only {len(symbols)} companies. Nothing more was imported.")
        for _, r in df.iterrows():
            known[str(r["Symbol"]).strip()] = (r.get("Company Name"), r.get("Industry"))
        write_list(universe, symbols, known)
        os.makedirs(OFFICIAL, exist_ok=True)
        df.to_csv(os.path.join(OFFICIAL, universe + ".csv"), index=False)
        saved.setdefault("official", {})[universe] = str(on or today)
        done.append(universe)
    if not done:
        sys.exit("No list files found. Expected names such as: " + ", ".join(MANUAL.values()))
    remember(known)
    json.dump(saved, open(STATE, "w", encoding="utf8"), indent=1)
    print("imported: " + ", ".join(done))


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--from", dest="folder")
    ap.add_argument("--dated", help="the day the files were downloaded (YYYY-MM-DD), if not today")
    args = ap.parse_args()
    import_folder(args.folder, on=args.dated) if args.folder else update()
