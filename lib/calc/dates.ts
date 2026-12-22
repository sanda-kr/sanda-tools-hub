/** Date-only helpers on "YYYY-MM-DD" strings, computed in UTC so DST never shifts a day. */
const DAY = 86_400_000;

export function parseDate(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return d.getUTCMonth() === +m[2] - 1 ? d : null;
}

export function formatDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function addDays(value: string, days: number): string {
  const d = parseDate(value);
  if (!d) throw new Error("Invalid date " + value);
  return formatDate(new Date(d.getTime() + days * DAY));
}

/** Adds calendar months, clamping to the last day of the target month (Jan 31 + 1 month = Feb 28/29). */
export function addMonths(value: string, months: number): string {
  const d = parseDate(value);
  if (!d) throw new Error("Invalid date " + value);
  const y = d.getUTCFullYear(), m = d.getUTCMonth() + months, day = d.getUTCDate();
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return formatDate(new Date(Date.UTC(y, m, Math.min(day, last))));
}

/** Whole days from a to b (b - a). */
export function daysBetween(a: string, b: string): number {
  const x = parseDate(a), y = parseDate(b);
  if (!x || !y) throw new Error("Invalid date");
  return Math.round((y.getTime() - x.getTime()) / DAY);
}

/** Today's local calendar date as "YYYY-MM-DD". */
export function todayLocal(now = new Date()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}
