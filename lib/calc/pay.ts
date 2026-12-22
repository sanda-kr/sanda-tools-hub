function minutes(time: string) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return NaN;
  return Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
}

export type Shift = {
  start: string;
  end: string;
  breakStart: string;
  breakMinutes: number;
  wage: number;
  premiums: boolean;
  scheduled: number;
  attended: boolean;
  regularLimit: number;
};

// One ordinary workday plus a separate weekly allowance, assuming a five-day comparator.
export function pay(s: Shift) {
  const start = minutes(s.start),
    end = minutes(s.end);
  const finish = end < start ? end + 1440 : end;
  const pause = s.breakMinutes ? minutes(s.breakStart) : start;
  const from = pause < start ? pause + 1440 : pause;
  const to = from + s.breakMinutes;
  if (
    ![start, end, pause, s.wage, s.scheduled, s.regularLimit].every(Number.isFinite) ||
    !Number.isInteger(s.breakMinutes) ||
    s.breakMinutes < 0 ||
    to > finish ||
    finish - start <= s.breakMinutes ||
    s.wage < 0 ||
    s.scheduled < 0 ||
    s.scheduled > 40 ||
    s.regularLimit < 0 ||
    s.regularLimit > 8
  )
    return null;
  const nightMinutes = (a: number, b: number) =>
    [0, 1440, 2880].reduce(
      (total, midnight) => total + Math.max(0, Math.min(b, midnight + 360) - Math.max(a, midnight - 120)),
      0,
    );
  const hours = (finish - start - s.breakMinutes) / 60;
  const night = (nightMinutes(start, finish) - nightMinutes(from, to)) / 60;
  const overtime = Math.max(0, hours - s.regularLimit);
  const base = hours * s.wage,
    premium = s.premiums ? s.wage * 0.5 : 0;
  const nightPay = night * premium,
    extraPay = overtime * premium;
  const weekly = s.attended && s.scheduled >= 15 ? (s.scheduled / 5) * s.wage : 0;
  return { hours, night, overtime, base, nightPay, extraPay, shift: base + nightPay + extraPay, weekly };
}
