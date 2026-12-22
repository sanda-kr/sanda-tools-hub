export type Drink = { time: string; mg: number; ml: number };

function minutes(time: string) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return NaN;
  return Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
}

// Each clock time denotes its most recent occurrence at or before bedtime.
export function caffeine(drinks: Drink[], bedtime: string, kg: number, activity = 0, heat = 0) {
  const end = minutes(bedtime);
  if (
    !drinks.length ||
    !Number.isFinite(end) ||
    !(kg >= 20 && kg <= 300) ||
    ![0, 300, 600].includes(activity) ||
    ![0, 200, 400].includes(heat)
  )
    return null;
  const doses = drinks.map((d) => ({ ...d, at: 1440 - ((end - minutes(d.time) + 1440) % 1440) }));
  if (doses.some((d) => !Number.isFinite(d.at) || !(d.mg >= 0 && d.mg <= 5000 && d.ml > 0 && d.ml <= 10000)))
    return null;
  const goal = Math.round(kg * 30 + activity + heat);
  const intake = doses.reduce((s, d) => s + d.ml, 0);
  // Include both sides of each jump so an intake never slopes backwards in time.
  const times = new Set(Array.from({ length: 97 }, (_, i) => 15 * i));
  doses.forEach((d) => times.add(d.at));
  const curve = [...times]
    .sort((a, b) => a - b)
    .flatMap((at) => {
      let before = 0,
        added = 0;
      for (const d of doses) {
        if (d.at === at) added += d.mg;
        else if (d.at < at) before += d.mg * 2 ** (-(at - d.at) / (5.7 * 60));
      }
      return added
        ? [
            { at, mg: before },
            { at, mg: before + added },
          ]
        : [{ at, mg: before }];
    });
  return { curve, remaining: curve.at(-1)!.mg, goal, intake, shortfall: Math.max(0, goal - intake) };
}
