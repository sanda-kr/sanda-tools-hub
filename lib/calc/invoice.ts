export const currencies = ["USD", "EUR", "JPY", "KRW", "GBP"] as const;
export function invoice(
  currency: (typeof currencies)[number],
  amount: number,
  hours: number,
  discount: number,
  tax: number,
) {
  const scale = currency === "KRW" || currency === "JPY" ? 1 : 100;
  if (!(
    amount > 0 &&
    amount <= 1e10 &&
    hours >= 0.01 &&
    hours <= 100000 &&
    discount >= 0 &&
    discount <= 100 &&
    tax >= 0 &&
    tax <= 100
  ))
    return null;
  // Round half up at each invoice line in minor units. Limit percentages to basis points.
  const minor = Math.round(amount * scale);
  const bp = (percent: number) => Math.round(percent * 100);
  if (minor === 0 || minor / scale !== amount || bp(discount) / 100 !== discount || bp(tax) / 100 !== tax)
    return null;
  const fraction = (base: number, rate: number) => Number((BigInt(base) * BigInt(bp(rate)) + 5000n) / 10000n);
  const saving = fraction(minor, discount);
  const net = minor - saving;
  const vat = fraction(net, tax);
  return {
    saving: saving / scale,
    net: net / scale,
    vat: vat / scale,
    total: (net + vat) / scale,
    hourly: net / scale / hours,
  };
}
