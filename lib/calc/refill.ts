import { addDays, daysBetween } from "./dates.ts";

export type RefillInput = {
  /** Units on hand today (tablets, capsules, ml...). */
  stock: number;
  /** How many times a day the dose is taken. */
  dosesPerDay: number;
  /** Units per dose. */
  unitsPerDose: number;
  /** Days of safety margin before running out. */
  bufferDays: number;
  /** Today as YYYY-MM-DD. Today's doses are assumed not yet taken. */
  today: string;
};

export type RefillPlan = {
  dailyUse: number;
  /** Full days the stock covers, today included. */
  daysCovered: number;
  /** Last day with a full day's supply. */
  lastFullDay: string;
  /** First day without enough for the full daily dose. */
  runOutDate: string;
  /** Recommended day to reorder (never before today). */
  refillBy: string;
  /** Units left over after the last full day. */
  leftover: number;
  status: "ok" | "soon" | "now";
};

export function refillPlan(input: RefillInput): RefillPlan | null {
  const { stock, dosesPerDay, unitsPerDose, bufferDays, today } = input;
  if (!(stock >= 0) || !(dosesPerDay > 0) || !(unitsPerDose > 0) || !(bufferDays >= 0)) return null;
  const dailyUse = dosesPerDay * unitsPerDose;
  // Small epsilon keeps 30 / (3 * 0.1) style floating division from losing a day.
  const daysCovered = Math.floor(stock / dailyUse + 1e-9);
  const runOutDate = addDays(today, daysCovered);
  const lastFullDay = addDays(today, daysCovered - 1);
  let refillBy = addDays(runOutDate, -bufferDays);
  if (daysBetween(today, refillBy) < 0) refillBy = today;
  const untilRefill = daysBetween(today, refillBy);
  const status = untilRefill <= 0 ? "now" : untilRefill <= 7 ? "soon" : "ok";
  const leftover = Math.round((stock - daysCovered * dailyUse) * 100) / 100;
  return { dailyUse, daysCovered, lastFullDay, runOutDate, refillBy, leftover, status };
}

/** Units needed to cover `days` more days. */
export function unitsForDays(days: number, dosesPerDay: number, unitsPerDose: number): number {
  return Math.ceil(days * dosesPerDay * unitsPerDose);
}
