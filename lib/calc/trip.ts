const mpgPerKmL = 3.785411784 / 1.609344;
export const fuelUnits = ["km/L", "MPG (US)", "L/100 km"] as const;

export function trip(
  unit: (typeof fuelUnits)[number],
  economy: number,
  distance: number,
  litrePrice: number,
  kmKwh: number,
  kwhPrice: number,
) {
  if (
    ![economy, distance, litrePrice, kmKwh, kwhPrice].every((x) => Number.isFinite(x) && x >= 0) ||
    !economy ||
    !kmKwh
  )
    return null;
  const kmL = unit === "km/L" ? economy : unit === "MPG (US)" ? economy / mpgPerKmL : 100 / economy;
  const litres = distance / kmL,
    kwh = distance / kmKwh;
  const fuel = litres * litrePrice,
    ev = kwh * kwhPrice;
  return { kmL, mpg: kmL * mpgPerKmL, per100: 100 / kmL, litres, kwh, fuel, ev, difference: fuel - ev };
}
