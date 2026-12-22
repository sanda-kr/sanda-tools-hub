export type Subscription = { amount: number; months: number; rate: number; cancel: boolean };

export function monthlyCost({ amount, rate, months }: Subscription) {
  return (amount * rate) / months;
}

export function burn(plans: Subscription[]) {
  let monthly = 0,
    saved = 0;
  for (const plan of plans) {
    const { amount, months, rate, cancel } = plan;
    if (![amount, months, rate].every(Number.isFinite) || amount < 0 || rate <= 0 || months <= 0) return null;
    const portion = monthlyCost(plan);
    monthly += portion;
    if (cancel) saved += portion;
  }
  return { monthly, annual: monthly * 12, fiveYears: monthly * 60, saved, remaining: monthly - saved };
}
