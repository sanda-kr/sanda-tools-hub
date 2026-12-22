// AHA adult chart and ESC/JSH home BP thresholds. Clinical assessment uses repeated readings.
export const veryHigh = (s: number, d: number) => s >= 180 || d >= 120;

export function pressure(s: number, d: number) {
  if (!(Number.isInteger(s) && Number.isInteger(d) && s > d && s <= 350 && d >= 20 && d <= 250)) return null;
  const above = (sys: number, dia: number) => s >= sys || d >= dia;
  const aha = above(140, 90) ? "stage2" : above(130, 80) ? "stage1" : s >= 120 ? "elevated" : "normal";
  const esc = above(135, 85) ? "hypertension" : above(120, 70) ? "elevated" : "nonElevated";
  const jsh = above(160, 100)
    ? "grade3"
    : above(145, 90)
      ? "grade2"
      : above(135, 85)
        ? "grade1"
        : above(125, 75)
          ? "elevated"
          : s >= 115
            ? "highNormal"
            : "normal";
  return { pp: s - d, map: d + (s - d) / 3, aha, esc, jsh, urgent: veryHigh(s, d) } as const;
}
