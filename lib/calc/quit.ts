import { addDays, addMonths, daysBetween, formatDate, parseDate } from "./dates.ts";

export function quitSavings(cost: number, minutes: number, start: string, today: string) {
  const date = parseDate(start);
  if (!date || formatDate(date) !== start) return null;
  if (
    ![cost, minutes].every(Number.isFinite) ||
    cost < 0 ||
    cost > Number.MAX_SAFE_INTEGER ||
    !Number.isInteger(minutes) ||
    minutes < 0 ||
    minutes > 1440 ||
    !parseDate(today) ||
    start > today
  )
    return null;
  const elapsed = daysBetween(start, today);
  const total = (days: number) => ({ days, money: days * cost, minutes: days * minutes });
  const milestones = [
    ...[1, 3, 7, 14].map((n) => addDays(start, n)),
    ...[1, 3, 6, 12, 24, 60].map((n) => addMonths(start, n)),
  ].map((date) => ({ date, reached: date <= today, ...total(daysBetween(start, date)) }));
  return {
    current: total(elapsed),
    projections: [2, 4, 7, 9].map((i) => milestones[i]),
    milestones,
  };
}
