export type Entry = { minutes: number; breaks: number; rate: number; multiplier: number };
export function billing(entries: Entry[], increment: number, digits = 2) {
  if (!entries.length || ![1, 5, 6, 15].includes(increment) || ![0, 2].includes(digits)) return null;
  let actual = 0,
    billed = 0,
    minor = 0;
  const lines = [];
  for (const e of entries) {
    if (!(
      e.minutes > 0 &&
      e.minutes <= 1440 &&
      e.breaks >= 0 &&
      e.breaks < e.minutes &&
      e.rate > 0 &&
      e.rate <= 1e9 &&
      e.multiplier >= 1 &&
      e.multiplier <= 10
    ))
      return null;
    const net = Math.round((e.minutes - e.breaks) * 60000);
    if (net <= 0) return null;
    const rounded = Math.ceil(net / (60000 * increment)) * increment;
    const amount = Math.round((rounded * e.rate * e.multiplier * 10 ** digits) / 60 + 1e-8);
    actual += net / 60000;
    billed += rounded;
    minor += amount;
    lines.push({ minutes: rounded, amount: amount / 10 ** digits });
  }
  return { actual, billed, total: minor / 10 ** digits, lines };
}
