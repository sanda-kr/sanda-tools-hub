// The first three masses are flour, added water and starter. Extras only affect dough weight.
export function baking(masses: number[], hydration: number, value: number, anchor: number | null = null) {
  if (
    masses.length < 3 ||
    masses.some((m) => !(m >= 0 && m <= 1e7)) ||
    !(masses[0] > 0 && hydration > 0 && hydration <= 1000 && value > 0 && value <= 1e7)
  )
    return null;
  if (anchor !== null && !(masses[anchor] > 0)) return null;
  const factor = anchor === null ? value : value / masses[anchor];
  if (!(factor > 0 && factor <= 1e5)) return null;
  const scaled = masses.map((m) => m * factor);
  const [flour, water, starter] = scaled;
  const starterFlour = starter / (1 + hydration / 100);
  const totalFlour = flour + starterFlour;
  const totalWater = water + (starterFlour * hydration) / 100;
  return {
    factor,
    scaled,
    percent: scaled.map((n) => (n / totalFlour) * 100),
    totalFlour,
    totalWater,
    hydration: (100 * totalWater) / totalFlour,
    dough: scaled.reduce((a, b) => a + b, 0),
  };
}
