/** 90-minute sleep cycle timing. Times are minutes since midnight (0-1439). */
export const CYCLE_MIN = 90;

export function toMinutes(hhmm: string): number | null {
  const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm);
  if (!m || +m[1] > 23 || +m[2] > 59) return null;
  return +m[1] * 60 + +m[2];
}

export function toHHMM(minutes: number): string {
  const v = ((Math.round(minutes) % 1440) + 1440) % 1440;
  return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`;
}

export type SleepOption = { cycles: number; time: string; sleepMinutes: number };

/** Wake-up options when going to bed at `bed` and falling asleep after `latency` minutes. */
export function wakeTimes(bed: string, latency = 15, cycles = [6, 5, 4, 3]): SleepOption[] {
  const b = toMinutes(bed);
  if (b === null) return [];
  return cycles.map(c => ({ cycles: c, time: toHHMM(b + latency + c * CYCLE_MIN), sleepMinutes: c * CYCLE_MIN }));
}

/** Bedtimes that let you wake at `wake` at the end of a cycle. */
export function bedTimes(wake: string, latency = 15, cycles = [6, 5, 4, 3]): SleepOption[] {
  const w = toMinutes(wake);
  if (w === null) return [];
  return cycles.map(c => ({ cycles: c, time: toHHMM(w - latency - c * CYCLE_MIN), sleepMinutes: c * CYCLE_MIN }));
}
