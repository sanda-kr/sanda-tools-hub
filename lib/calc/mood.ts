import { addDays } from "./dates.ts";

export const activities = ["walk", "exercise", "sleep", "friends", "reading", "work"] as const;
export type Activity = (typeof activities)[number];
export type Entry = { day: string; mood: number; energy: number; tags: Activity[] };

// Rebuild from seven allowed dates, ignoring corrupted or stale session data.
export function week(entries: unknown, today: string) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));
  const valid = new Map<string, Entry>();
  const score = (n: number) => Number.isInteger(n) && n >= 1 && n <= 5;
  if (Array.isArray(entries))
    for (const e of entries) {
      if (
        e &&
        days.includes(e.day) &&
        score(e.mood) &&
        score(e.energy) &&
        Array.isArray(e.tags) &&
        e.tags.every((t: Activity) => activities.includes(t))
      ) {
        valid.set(e.day, { day: e.day, mood: e.mood, energy: e.energy, tags: [...new Set<Activity>(e.tags)] });
      }
    }
  const log = days.flatMap((day) => valid.get(day) ?? []);
  const mean = (rows: Entry[], key: "mood" | "energy") =>
    rows.length ? rows.reduce((n, e) => n + e[key], 0) / rows.length : null;
  const comparisons = activities.flatMap((tag) => {
    const withTag = log.filter((e) => e.tags.includes(tag));
    if (!withTag.length) return [];
    const without = log.filter((e) => !e.tags.includes(tag));
    return [{ tag, count: withTag.length, withMean: mean(withTag, "mood")!, withoutMean: mean(without, "mood") }];
  });
  return { days, log, mood: mean(log, "mood"), energy: mean(log, "energy"), comparisons };
}
