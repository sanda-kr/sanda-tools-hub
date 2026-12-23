// Constant effective annual return, compounded monthly. Deposits arrive at month-end.
export function projectFire(net: number, saving: number, annual: number, spending: number, withdrawal: number) {
  if (
    ![net, saving, annual, spending, withdrawal].every(Number.isFinite) ||
    Math.max(Math.abs(net), saving, spending) > Number.MAX_SAFE_INTEGER ||
    saving < 0 ||
    spending <= 0 ||
    annual <= -100 ||
    annual > 100 ||
    withdrawal < 3.5 ||
    withdrawal > 4.5
  )
    return null;
  const target = (spending * 1200) / withdrawal;
  const progress = (net / target) * 100;
  if (!Number.isFinite(progress)) return null;
  const factor = Math.pow(1 + annual / 100, 1 / 12);
  const points = [{ month: 0, value: net }];
  let balance = net;
  let months: number | null = net >= target ? 0 : null;
  for (let month = 1; month <= 1200 && months === null; month++) {
    balance = balance * factor + saving;
    if (balance >= target - target * 1e-12) months = month;
    if (month % 12 === 0 || months !== null) points.push({ month, value: balance });
  }
  return { target, progress, months, points };
}
