import { addDays, daysBetween, parseDate } from "./dates.ts";

/** Calendar-method period estimates. Reference only: not for contraception or diagnosis. */
export type CycleEstimate = {
  start: string;
  periodEnd: string;
  ovulation: string;
  fertileStart: string;
  fertileEnd: string;
};

export function predictCycles(lastStart: string, cycleLength: number, periodLength: number, count = 6): CycleEstimate[] {
  if (!parseDate(lastStart) || cycleLength < 21 || cycleLength > 45 || periodLength < 1 || periodLength > 10) return [];
  const out: CycleEstimate[] = [];
  for (let i = 1; i <= count; i++) {
    const start = addDays(lastStart, cycleLength * i);
    // Ovulation is commonly estimated ~14 days before the next period; the fertile window spans 5 days before to 1 day after.
    const ovulation = addDays(start, cycleLength - 14);
    out.push({
      start,
      periodEnd: addDays(start, periodLength - 1),
      ovulation,
      fertileStart: addDays(ovulation, -5),
      fertileEnd: addDays(ovulation, 1),
    });
  }
  return out;
}

/** Average cycle length (rounded) from a list of past start dates. */
export function averageCycleLength(starts: string[]): number | null {
  const sorted = starts.filter(s => parseDate(s)).sort();
  if (sorted.length < 2) return null;
  const gaps = sorted.slice(1).map((s, i) => daysBetween(sorted[i], s)).filter(g => g >= 15 && g <= 60);
  if (!gaps.length) return null;
  return Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length);
}

/** Next estimated start on or after `today`. */
export function nextStart(lastStart: string, cycleLength: number, today: string): string | null {
  if (!parseDate(lastStart) || !parseDate(today) || cycleLength < 21) return null;
  let start = lastStart;
  while (daysBetween(today, start) < 0) start = addDays(start, cycleLength);
  return start;
}
