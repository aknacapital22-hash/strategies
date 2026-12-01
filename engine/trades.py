"""The finished trades of a back test: bought when a share joined the list, sold when it left.

The website shows the biggest gains, always with how many of all the trades gained and how the middle one did, so
the winners are not mistaken for usual results. Lists are what subscribers pay for, so a trade is only shown once it ended some time ago, and
never for a share that is in the basket's published list now.
"""
import pandas as pd

SHOW = 3  # gains shown
MIN_AGE_DAYS = 90
# a one day move this large is usually a demerger or a data fault, not a gain or loss somebody could have had
JUMP_UP, JUMP_DOWN = 0.5, -0.4
NOT_SHARES = ("DEBT", "GOLDBEES.NS")


def finished(history, prices):
    """Every share that joined the list and later left it. `history` is the back test's list at each trade day."""
    open_, done = {}, []
    for h in history:
        day = pd.Timestamp(h["exec"])
        now = {s for s in h["holdings"] if s not in NOT_SHARES}
        for s in sorted(set(open_) - now):
            bought = open_.pop(s)
            path = prices.loc[bought:day, s]
            moves = path.pct_change(fill_method=None)
            if len(path) < 2 or pd.isna(path.iloc[0]) or ((moves > JUMP_UP) | (moves < JUMP_DOWN)).any():
                continue
            done.append(dict(symbol=s.replace(".NS", ""), bought=bought, sold=day, change=float(path.iloc[-1] / path.iloc[0] - 1) * 100))
        for s in now - set(open_):
            open_[s] = day
    return done


def summary(history, prices, today, hidden=()):
    """What the website shows. `hidden` are the symbols in the published list, which must not be named."""
    done = finished(history, prices)
    if len(done) < 4 * SHOW:  # too few to say anything fair
        return None
    old_enough = [t for t in done if (pd.Timestamp(today) - t["sold"]).days >= MIN_AGE_DAYS and t["symbol"] not in hidden]
    best = [t for t in sorted(old_enough, key=lambda t: -t["change"]) if t["change"] > 0][:SHOW]
    if len(best) < SHOW:
        return None

    def row(t):
        return dict(symbol=t["symbol"], bought=str(t["bought"].date()), sold=str(t["sold"].date()), change=round(t["change"], 1),
                    days=int((t["sold"] - t["bought"]).days))
    changes = pd.Series([t["change"] for t in done])
    # the counts cover every finished trade, including the recent ones that are not named
    return dict(count=len(done), gained=int((changes > 0).sum()), typical=round(float(changes.median()), 1),
                best=[row(t) for t in best])
