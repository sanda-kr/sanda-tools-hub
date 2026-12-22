export const activityFactors = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very: 1.9 };
const goals = { lose: [-400, 2], maintain: [0, 1.6], gain: [300, 1.8] };
export function macros(
  sex: "female" | "male",
  age: number,
  kg: number,
  cm: number,
  activity: keyof typeof activityFactors,
  goal: keyof typeof goals,
) {
  if (!(Number.isInteger(age) && age >= 19 && age <= 78 && kg >= 35 && kg <= 300 && cm >= 130 && cm <= 230))
    return null;
  const bmr = 10 * kg + 6.25 * cm - 5 * age + (sex === "male" ? 5 : -161);
  const tdee = bmr * activityFactors[activity];
  const [offset, perKg] = goals[goal];
  const kcal = Math.round(tdee + offset);
  // Suppress very low estimates instead of turning a product floor into a prescription.
  const fat = Math.round((kcal * 0.25) / 9);
  const protein = Math.round(kg * perKg);
  const carbs = Math.round((kcal - fat * 9 - protein * 4) / 4);
  const plan = kcal < (sex === "male" ? 1500 : 1200) || carbs < 0 ? null : { kcal, fat, protein, carbs };
  return { bmr: Math.round(bmr), tdee: Math.round(tdee), plan };
}
