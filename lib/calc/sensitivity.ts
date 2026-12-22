// Horizontal hip-fire presets from FrameLab. Fortnite uses percentage points.
const yaw = {
  Valorant: 0.07,
  CS2: 0.022,
  "Apex Legends": 0.022,
  "Overwatch 2": 0.0066,
  Fortnite: 0.005555,
  "Rainbow Six Siege": 0.0057296,
  "Call of Duty": 0.0066,
  "Halo Infinite": 0.0225,
  "Team Fortress 2": 0.022,
};
export type Game = keyof typeof yaw | "PUBG PC";
export const games: Game[] = [...(Object.keys(yaw) as (keyof typeof yaw)[]), "PUBG PC"];
export function sensitivity(
  from: Game,
  to: Game,
  dpi: number,
  unit: "sens" | "cm" | "edpi",
  value: number,
  fov = 90,
) {
  if (!(dpi >= 1 && dpi <= 1e6 && value > 0 && value <= 1e8)) return null;
  if ([from, to].includes("PUBG PC") && !(fov >= 80 && fov <= 103)) return null;
  const s = unit === "edpi" ? value / dpi : value;
  const rate =
    unit === "cm"
      ? 914.4 / (value * dpi)
      : from === "PUBG PC"
        ? 0.00005555 * fov * 10 ** (s / 50)
        : yaw[from] * s;
  const convert = (game: Game) =>
    game === "PUBG PC" ? 50 * Math.log10(rate / (0.00005555 * fov)) : rate / yaw[game];
  const source = convert(from),
    target = convert(to),
    cm = 914.4 / (dpi * rate);
  const valid = (game: Game, n: number) =>
    Number.isFinite(n) && n > 0 && (game !== "PUBG PC" || (n >= 1 - 1e-9 && n <= 100 + 1e-9));
  if (!valid(from, source) || !valid(to, target) || !Number.isFinite(cm)) return null;
  return { source, target, edpi: source * dpi, targetEdpi: target * dpi, cm };
}
