import { parseDate, daysBetween } from "./dates.ts";
export function examPlan(start: string, exam: string, cards: number) {
  if (!parseDate(start) || !parseDate(exam) || !Number.isInteger(cards) || cards < 1 || cards > 1_000_000)
    return null;
  const days = daysBetween(start, exam);
  if (days <= 0 || days > 3650) return null;
  const daily = Math.ceil(cards / days);
  // SM-2 with grade 4 on every attempt. Ease stays at 2.5.
  const reviews = Array<number>(days).fill(0);
  for (let day = 0; day < days; day++) {
    const cohort = Math.min(daily, cards - day * daily);
    if (cohort <= 0) break;
    let interval = 1;
    for (let due = day + 1; due < days; due += interval) {
      reviews[due] += cohort;
      interval = interval === 1 ? 6 : Math.ceil(interval * 2.5);
    }
  }
  const total = reviews.reduce((a, b) => a + b, 0);
  return { days, daily, total, average: total / days, peak: Math.max(...reviews) };
}
