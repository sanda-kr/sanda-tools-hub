import type { Locale } from "./site.ts";

const TAG: Record<Locale, string> = { en: "en-US", ko: "ko-KR", ja: "ja-JP" };

/** Prefix for plain <a> links to static files (next/link adds basePath itself). */
export function withBase(path: string): string {
  return (process.env.NEXT_PUBLIC_BASE_PATH || "") + path;
}

/** "YYYY-MM-DD" -> localized date with weekday, interpreted in UTC to avoid day shifts. */
export function fmtDate(locale: Locale, value: string, weekday = true): string {
  const d = new Date(value + "T00:00:00Z");
  if (Number.isNaN(d.getTime())) return value;
  return new Intl.DateTimeFormat(TAG[locale], { year: "numeric", month: "short", day: "numeric", weekday: weekday ? "short" : undefined, timeZone: "UTC" }).format(d);
}

export function fmtDateTime(locale: Locale, d: Date): string {
  return new Intl.DateTimeFormat(TAG[locale], { month: "short", day: "numeric", weekday: "short", hour: "numeric", minute: "2-digit" }).format(d);
}

export function fmtTime(locale: Locale, hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const d = new Date(Date.UTC(2000, 0, 1, h, m));
  return new Intl.DateTimeFormat(TAG[locale], { hour: "numeric", minute: "2-digit", timeZone: "UTC" }).format(d);
}

export function fmtNum(locale: Locale, n: number, digits = 0): string {
  return new Intl.NumberFormat(TAG[locale], { maximumFractionDigits: digits, minimumFractionDigits: 0 }).format(n);
}

/** Value for <input type="datetime-local"> from a Date in local time. */
export function toLocalInput(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}
