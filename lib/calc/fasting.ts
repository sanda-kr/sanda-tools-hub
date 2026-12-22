/** Intermittent fasting windows and drink hydration factors. General information, not medical advice. */
export const PROTOCOLS = {
  "14:10": 14,
  "16:8": 16,
  "18:6": 18,
  "20:4": 20,
  omad: 23,
} as const;
export type Protocol = keyof typeof PROTOCOLS;

/** Commonly cited phases of a fast, in hours since the last meal. */
export const PHASES = [
  { key: "digest", hours: 0 },
  { key: "stable", hours: 4 },
  { key: "switch", hours: 12 },
  { key: "ketosis", hours: 16 },
  { key: "deep", hours: 24 },
] as const;
export type PhaseKey = (typeof PHASES)[number]["key"];

export type FastWindow = {
  start: Date;
  end: Date;
  fastHours: number;
  eatingHours: number;
  /** End of the eating window that follows the fast. */
  eatingEnd: Date;
  milestones: { key: PhaseKey; at: Date }[];
};

const HOUR = 3_600_000;

export function fastingWindow(lastMeal: Date, protocol: Protocol): FastWindow {
  const fastHours = PROTOCOLS[protocol];
  const eatingHours = 24 - fastHours;
  const end = new Date(lastMeal.getTime() + fastHours * HOUR);
  return {
    start: lastMeal,
    end,
    fastHours,
    eatingHours,
    eatingEnd: new Date(end.getTime() + eatingHours * HOUR),
    milestones: PHASES.filter(p => p.hours > 0).map(p => ({ key: p.key, at: new Date(lastMeal.getTime() + p.hours * HOUR) })),
  };
}

/** Phase reached after `elapsedHours` of fasting. */
export function currentPhase(elapsedHours: number): PhaseKey {
  let phase: PhaseKey = "digest";
  for (const p of PHASES) if (elapsedHours >= p.hours) phase = p.key;
  return phase;
}

/** Progress of a fast from 0 to 1. */
export function fastProgress(win: FastWindow, now: Date): number {
  const total = win.end.getTime() - win.start.getTime();
  return Math.min(1, Math.max(0, (now.getTime() - win.start.getTime()) / total));
}

export const BEVERAGES = {
  water: { factor: 1, breaksFast: false },
  sparkling: { factor: 1, breaksFast: false },
  electrolyte: { factor: 1.05, breaksFast: false },
  herbal_tea: { factor: 0.95, breaksFast: false },
  green_tea: { factor: 0.9, breaksFast: false },
  black_coffee: { factor: 0.8, breaksFast: false },
  milk: { factor: 0.85, breaksFast: true },
  juice: { factor: 0.8, breaksFast: true },
  soda: { factor: 0.75, breaksFast: true },
} as const;
export type Beverage = keyof typeof BEVERAGES;

export type DrinkEntry = { beverage: Beverage; ml: number };

export function hydrationSummary(entries: DrinkEntry[]) {
  let raw = 0, effective = 0;
  const breakers: Beverage[] = [];
  for (const e of entries) {
    const ml = Math.max(0, e.ml);
    raw += ml;
    effective += ml * BEVERAGES[e.beverage].factor;
    if (BEVERAGES[e.beverage].breaksFast && ml > 0 && !breakers.includes(e.beverage)) breakers.push(e.beverage);
  }
  return { rawMl: Math.round(raw), effectiveMl: Math.round(effective), breaksFast: breakers.length > 0, breakers };
}

export const ACTIVITY_BONUS = { low: 0, moderate: 350, high: 700 } as const;
export type Activity = keyof typeof ACTIVITY_BONUS;

/** Rough daily fluid target: 33 ml per kg of body weight plus an activity allowance, rounded to 50 ml. */
export function dailyWaterGoal(weightKg: number, activity: Activity): number {
  if (!(weightKg > 0)) return 0;
  return Math.round((weightKg * 33 + ACTIVITY_BONUS[activity]) / 50) * 50;
}
