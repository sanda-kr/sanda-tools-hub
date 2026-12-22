export const grams = { g: 1, oz: 28.349523125, lb: 453.59237 };
export type Gear = {
  weight: number;
  unit: keyof typeof grams;
  qty: number;
  kind: "base" | "worn" | "consumable";
};
export function pack(items: Gear[]) {
  const totals = { base: 0, worn: 0, consumable: 0 };
  if (!items.length) return null;
  for (const i of items) {
    if (!(i.weight > 0 && i.weight <= 1e6 && Number.isInteger(i.qty) && i.qty > 0 && i.qty <= 10000))
      return null;
    totals[i.kind] += i.qty * i.weight * grams[i.unit];
  }
  const { base, worn, consumable } = totals;
  // PackGram uses metric cutoffs, applied to unrounded base weight.
  return {
    ...totals,
    pack: base + consumable,
    all: base + worn + consumable,
    grade: base < 2300 ? "SUL" : base < 4500 ? "UL" : base < 9000 ? "light" : "standard",
  } as const;
}
