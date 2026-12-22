/** Group expense settlement in minor currency units (cents, won...). */
export type Payment = { payer: string; amount: number; participants: string[] };
export type Transfer = { from: string; to: string; amount: number };

/** Net balance per person: positive = should receive, negative = should pay. Amounts are rounded to integers. */
export function balances(people: string[], payments: Payment[]): Record<string, number> {
  const bal: Record<string, number> = Object.fromEntries(people.map(p => [p, 0]));
  for (const pay of payments) {
    const amount = Math.round(pay.amount);
    const parts = pay.participants.filter(p => p in bal);
    if (!(amount > 0) || !parts.length || !(pay.payer in bal)) continue;
    const share = Math.floor(amount / parts.length);
    let remainder = amount - share * parts.length;
    bal[pay.payer] += amount;
    // Deterministic remainder: the first participants each owe one extra unit.
    for (const p of parts) {
      bal[p] -= share + (remainder > 0 ? 1 : 0);
      if (remainder > 0) remainder--;
    }
  }
  return bal;
}

/**
 * Greedy settlement: repeatedly match the largest debtor with the largest creditor.
 * Produces at most n-1 transfers and always balances every person to zero.
 */
export function settle(people: string[], payments: Payment[]): Transfer[] {
  const bal = balances(people, payments);
  const creditors = people.filter(p => bal[p] > 0).map(p => ({ p, v: bal[p] }));
  const debtors = people.filter(p => bal[p] < 0).map(p => ({ p, v: -bal[p] }));
  const transfers: Transfer[] = [];
  while (creditors.length && debtors.length) {
    creditors.sort((a, b) => b.v - a.v);
    debtors.sort((a, b) => b.v - a.v);
    const c = creditors[0], d = debtors[0];
    const amount = Math.min(c.v, d.v);
    transfers.push({ from: d.p, to: c.p, amount });
    c.v -= amount;
    d.v -= amount;
    if (c.v === 0) creditors.shift();
    if (d.v === 0) debtors.shift();
  }
  return transfers;
}

export function totalSpent(payments: Payment[]): number {
  return payments.reduce((s, p) => s + (p.amount > 0 ? Math.round(p.amount) : 0), 0);
}
