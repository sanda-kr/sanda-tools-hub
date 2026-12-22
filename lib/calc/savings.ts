// Evenly spread weekly spending across 365 days. Contributions arrive at day-end.
export function savings(cost: number, weekly: number, days: number, annual: number) {
  if (
    ![cost, weekly, days, annual].every(Number.isFinite) ||
    cost < 0 ||
    weekly < 0 ||
    !Number.isInteger(days) ||
    days < 1 ||
    days > 36500 ||
    annual <= -100 ||
    annual > 100
  )
    return null;
  const daily = (cost * weekly) / 7;
  const principal = daily * days;
  const logRate = Math.log1p(annual / 100) / 365;
  const balance = logRate ? (daily * Math.expm1(logRate * days)) / Math.expm1(logRate) : principal;
  return { principal, balance, growth: balance - principal };
}
