import { addDays, addMonths, daysBetween, parseDate } from "./dates.ts";

/**
 * Statutory active-duty periods in months for Korean conscripts (Military Service Act, periods in effect since 2020-2021).
 * Early-discharge adjustments, leave and personal circumstances are not included.
 */
export const BRANCH_MONTHS = { army: 18, navy: 20, airforce: 21, marines: 18, social: 21 } as const;
export type Branch = keyof typeof BRANCH_MONTHS;

export type ServiceStatus = {
  enlist: string;
  discharge: string;
  totalDays: number;
  servedDays: number;
  remainingDays: number;
  /** 0-100 with one decimal. */
  percent: number;
  /** Date when service reaches each quarter milestone. */
  milestones: { percent: number; date: string }[];
};

/** Discharge date = enlistment date + service months - 1 day (the day before the same calendar date). */
export function dischargeDate(enlist: string, branch: Branch): string {
  return addDays(addMonths(enlist, BRANCH_MONTHS[branch]), -1);
}

export function serviceStatus(enlist: string, branch: Branch, today: string): ServiceStatus | null {
  if (!parseDate(enlist) || !parseDate(today)) return null;
  const discharge = dischargeDate(enlist, branch);
  const totalDays = daysBetween(enlist, discharge) + 1;
  // Enlistment day counts as day 1 of service.
  const servedDays = Math.min(totalDays, Math.max(0, daysBetween(enlist, today) + 1));
  const percent = Math.floor((servedDays / totalDays) * 1000) / 10;
  return {
    enlist,
    discharge,
    totalDays,
    servedDays,
    remainingDays: Math.max(0, daysBetween(today, discharge)),
    percent,
    milestones: [25, 50, 75].map(p => ({ percent: p, date: addDays(enlist, Math.ceil((totalDays * p) / 100) - 1) })),
  };
}
