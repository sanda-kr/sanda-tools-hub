/** 50/30/20 style monthly budget. Amounts are integers in the user's currency. */
export type Ratio = { needs: number; wants: number; savings: number };
export const RULE_50_30_20: Ratio = { needs: 50, wants: 30, savings: 20 };

export type Allocation = { needs: number; wants: number; savings: number };

/** Splits income by percentages; any rounding remainder goes to savings so the parts always add up. */
export function allocate(income: number, ratio: Ratio = RULE_50_30_20): Allocation | null {
  const total = ratio.needs + ratio.wants + ratio.savings;
  if (!(income > 0) || total !== 100 || ratio.needs < 0 || ratio.wants < 0 || ratio.savings < 0) return null;
  const inc = Math.round(income);
  const needs = Math.floor((inc * ratio.needs) / 100);
  const wants = Math.floor((inc * ratio.wants) / 100);
  return { needs, wants, savings: inc - needs - wants };
}

export type FixedCost = { label: string; amount: number };

export type BudgetReview = {
  allocation: Allocation;
  fixedTotal: number;
  /** Share of income taken by fixed costs, 0-100 with one decimal. */
  fixedShare: number;
  /** Needs budget left after fixed costs (negative = over). */
  needsLeft: number;
  /** Daily flexible spending for a 30-day month: (wants + max(needsLeft, 0)) / 30. */
  dailyFlexible: number;
  status: "ok" | "tight" | "over";
};

export function reviewBudget(income: number, fixed: FixedCost[], ratio: Ratio = RULE_50_30_20): BudgetReview | null {
  const allocation = allocate(income, ratio);
  if (!allocation) return null;
  const fixedTotal = fixed.reduce((s, f) => s + (f.amount > 0 ? Math.round(f.amount) : 0), 0);
  const needsLeft = allocation.needs - fixedTotal;
  const fixedShare = Math.round((fixedTotal / Math.round(income)) * 1000) / 10;
  const status = needsLeft < 0 ? "over" : needsLeft < allocation.needs * 0.1 ? "tight" : "ok";
  return {
    allocation,
    fixedTotal,
    fixedShare,
    needsLeft,
    dailyFlexible: Math.floor((allocation.wants + Math.max(needsLeft, 0)) / 30),
    status,
  };
}
