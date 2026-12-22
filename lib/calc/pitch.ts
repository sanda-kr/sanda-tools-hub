export const pitchUnits = ["°", "%", "1:N", "x:12"] as const;
export function pitch(unit: (typeof pitchUnits)[number], value: number, run: number) {
  if (
    !Number.isFinite(value) ||
    !Number.isFinite(run) ||
    run <= 0 ||
    value < 0 ||
    (unit === "°" && value >= 90) ||
    (unit === "1:N" && !value)
  )
    return null;
  const grade =
    unit === "°"
      ? Math.tan((value * Math.PI) / 180)
      : unit === "%"
        ? value / 100
        : unit === "1:N"
          ? 1 / value
          : value / 12;
  const rise = run * grade;
  return {
    degrees: (Math.atan(grade) * 180) / Math.PI,
    percent: grade * 100,
    ratio: grade ? 1 / grade : null,
    roof: grade * 12,
    rise,
    length: Math.hypot(run, rise),
  };
}
