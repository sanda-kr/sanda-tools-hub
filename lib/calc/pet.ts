// MSD Veterinary Manual, maintenance multipliers for healthy adults.
export const factors = {
  dog: { low: 1.4, neutered: 1.6, intact: 1.8 },
  cat: { low: 1, neutered: 1.2, intact: 1.4 },
};
export function petFood(
  species: keyof typeof factors,
  kg: number,
  activity: keyof typeof factors.dog,
  kcalPerKg: number,
) {
  if (!(kg >= 0.5 && kg <= 150 && kcalPerKg >= 100 && kcalPerKg <= 10000)) return null;
  const rer = 70 * kg ** 0.75;
  const der = rer * factors[species][activity];
  return { rer, der, grams: (der * 1000) / kcalPerKg };
}
