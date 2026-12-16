"use client";

import { useSyncExternalStore } from "react";

const DAY = 86400000;
const fmt = (ms: number) => new Date(ms).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** The date shown is the one the engine gave. If that day has already passed (a late run, or a page kept open), it moves
 *  forward by whole check periods until it is today or later, so a card never shows a date in the past. */
function rolled(iso: string, weeks: number) {
  const step = Math.max(1, weeks) * 7 * DAY;
  const today = Math.floor((Date.now() + 5.5 * 3600000) / DAY) * DAY; // today's date in India, as a UTC midnight
  let d = Date.parse(`${iso}T00:00:00Z`);
  if (Number.isNaN(d)) return iso;
  if (d < today) d += Math.ceil((today - d) / step) * step;
  return fmt(d);
}

const noop = () => () => {};

export default function NextRebalance({ iso, weeks }: { iso: string; weeks: number }) {
  const text = useSyncExternalStore(noop, () => rolled(iso, weeks), () => fmt(Date.parse(`${iso}T00:00:00Z`)));
  return <span suppressHydrationWarning>{text}</span>;
}
