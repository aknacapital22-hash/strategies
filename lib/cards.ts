// Server side: turns a strategy into the few fields a basket card shows.
import type { CardData } from "@/components/BasketCard";
import type { Strategy } from "./strategies";
import { sparkPath } from "./growth";
import { aboutBasket } from "./plain";
import { scheduleFor } from "./engine";

export const cardData = (s: Strategy): CardData => {
  const sch = scheduleFor(s.slug);
  return {
  slug: s.slug, name: s.name, currency: s.currency ?? "INR", kind: s.kind, risk: s.risk, about: aboutBasket(s.slug), minimum: s.minimum, spark: sparkPath(s.monthly),
  tested: s.tested, value: s.growth!.model, start: s.growth!.start, end: s.growth!.end, bmName: s.benchmark.name, bmValue: s.benchmark.growth,
  every: sch ? (sch.everyWeeks === 1 ? "every week" : `every ${sch.everyWeeks} weeks`) : "", nextIso: sch?.next ?? "", weeks: sch?.everyWeeks ?? 0,
  };
};
