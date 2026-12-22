const equipment = {
  kg: { bar: 20, sizes: [25, 20, 15, 10, 5, 2.5, 1.25] },
  lb: { bar: 45, sizes: [45, 35, 25, 10, 5, 2.5] },
};
export function plates(unit: keyof typeof equipment, weight: number, reps: number) {
  const { bar, sizes } = equipment[unit];
  if (!(
    weight >= bar &&
    weight <= (unit === "kg" ? 600 : 1300) &&
    Number.isInteger(reps) &&
    reps >= 1 &&
    reps <= 10
  ))
    return null;
  let left = (weight - bar) / 2;
  const side: number[] = [];
  for (const size of sizes) {
    while (left >= size) {
      side.push(size);
      left -= size;
    }
  }
  const epley = reps === 1 ? weight : weight * (1 + reps / 30);
  const brzycki = (weight * 36) / (37 - reps);
  return { bar, side, loaded: bar + 2 * side.reduce((sum, p) => sum + p, 0), epley, brzycki };
}
