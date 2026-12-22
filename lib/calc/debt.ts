export type Loan = { balance: number; apr: number; minimum: number };
const cents = (n: number) => Math.round(n * 100 + 1e-7);

export function debt(loans: Loan[], extra: number) {
  if (
    !loans.length ||
    !(extra >= 0 && extra <= 1e10) ||
    loans.some(
      (l) =>
        !(
          l.balance >= 0.01 &&
          l.balance <= 1e10 &&
          l.apr >= 0 &&
          l.apr <= 100 &&
          l.minimum >= 0.01 &&
          l.minimum <= 1e10
        ),
    )
  )
    return null;
  // A single constant budget includes minimums even after the associated loan is paid.
  const budget = loans.reduce((s, l) => s + cents(l.minimum), cents(extra));
  function simulate(method: "snowball" | "avalanche") {
    const balances = loans.map((l) => cents(l.balance));
    const paid = loans.map(() => 0);
    let interest = 0;
    for (let month = 1; month <= 1200; month++) {
      let available = budget;
      const active = balances.map((_, i) => i).filter((i) => balances[i] > 0);
      active.sort((a, b) =>
        method === "snowball"
          ? balances[a] - balances[b] || loans[b].apr - loans[a].apr
          : loans[b].apr - loans[a].apr || balances[a] - balances[b],
      );
      function pay(i: number, limit: number) {
        const payment = Math.min(balances[i], limit);
        balances[i] -= payment;
        available -= payment;
        if (!balances[i]) paid[i] = month;
      }
      for (const i of active) {
        const charge = Math.round((balances[i] * loans[i].apr) / 1200 + 1e-8);
        interest += charge;
        if (!Number.isSafeInteger(interest)) return null;
        balances[i] += charge;
        pay(i, cents(loans[i].minimum));
      }
      // Unused minimums and any excess on a payoff roll forward in the same month.
      for (const i of active) if (available > 0) pay(i, available);
      if (balances.every((v) => v === 0)) return { months: month, interest: interest / 100, paid };
    }
    return null;
  }
  const snowball = simulate("snowball"),
    avalanche = simulate("avalanche");
  if (!snowball || !avalanche) return null;
  return {
    snowball,
    avalanche,
    budget: budget / 100,
    difference: Math.round((snowball.interest - avalanche.interest) * 100) / 100,
  };
}
