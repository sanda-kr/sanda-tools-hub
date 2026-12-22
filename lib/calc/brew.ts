export const recipes = {
  V60: { ratio: 16, targets: [0.15, 0.5, 0.75, 1] },
  AeroPress: { ratio: 12, targets: [0.25, 1] },
  Espresso: { ratio: 2, targets: [1] },
};
export type Method = keyof typeof recipes;
export function brew(method: Method, by: "coffee" | "liquid", amount: number, ratio: number) {
  if (!(amount > 0 && amount <= 100000 && ratio >= 1 && ratio <= 30)) return null;
  const coffee = by === "coffee" ? amount : amount / ratio;
  const liquid = by === "liquid" ? amount : amount * ratio;
  let previous = 0;
  const pours = recipes[method].targets.map((f) => {
    const total = liquid * f;
    const add = total - previous;
    previous = total;
    return { total, add };
  });
  return { coffee, liquid, pours };
}
