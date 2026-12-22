export function reading(pages: number, minutes: number, total: number, current: number) {
  if (
    ![pages, total, current].every(Number.isInteger) ||
    !(
      minutes >= 0.1 &&
      minutes <= 100000 &&
      pages > 0 &&
      pages <= current &&
      current <= total &&
      total <= 1e6
    )
  )
    return null;
  return {
    speed: (pages * 60) / minutes,
    remaining: total - current,
    eta: Math.ceil(((total - current) * minutes) / pages),
    whole: Math.ceil((total * minutes) / pages),
  };
}
