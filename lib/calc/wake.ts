export function wakeWindow(months: number, wake: string) {
  if (!Number.isInteger(months) || months < 0 || months > 24 || !/^([01]\d|2[0-3]):[0-5]\d$/.test(wake))
    return null;
  // Cleveland Clinic infant ranges, then Taking Cara Babies toddler ranges.
  const [low, high] =
    months < 1
      ? [30, 60]
      : months < 3
        ? [60, 120]
        : months < 5
          ? [75, 150]
          : months < 7
            ? [120, 240]
            : months < 10
              ? [150, 270]
              : months < 12
                ? [180, 360]
                : months < 14
                  ? [180, 240]
                  : [240, 360];
  const [h, m] = wake.split(":").map(Number);
  const start = h * 60 + m;
  return { low, high, earliest: start + low, latest: start + high };
}
