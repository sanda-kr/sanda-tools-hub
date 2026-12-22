import { addDays, parseDate } from "./dates.ts";
const base = { fern: 4, pothos: 7, monstera: 10, succulent: 14, cactus: 21 };
const seasons = { spring: 1, summer: 0.8, autumn: 1.05, winter: 1.4 };
const pots = { terracotta: 0.85, ceramic: 1, plastic: 1.15 };
export function watering(
  plant: keyof typeof base,
  season: keyof typeof seasons,
  pot: keyof typeof pots,
  last: string,
) {
  if (!parseDate(last) || last > "9999-11-20") return null;
  const days = Math.max(2, Math.round(base[plant] * seasons[season] * pots[pot]));
  return { base: base[plant], days, next: addDays(last, days) };
}
