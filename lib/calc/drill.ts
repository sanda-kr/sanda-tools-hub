// Distances in metres, simulation time in 100 ms ticks.
export const CENTER = 6_371_000;
export const FINISH = 2 * CENTER;
export const TICK_MS = 100;
export const MAX_LEVEL = 5;
export const parts = ["drill", "engine", "cooler"] as const;
export type Part = (typeof parts)[number];

// Arcade checkpoints, separate from the symmetric Earth cross-section below.
export const stages = [0, 50_000, 300_000, 1_000_000, 2_900_000, 5_100_000, 9_842_000, 12_692_000];
export function stageAt(distance: number) {
  return Math.max(
    0,
    stages.findLastIndex((start) => start <= distance),
  );
}

export function explore(distance: number) {
  const depth = Math.max(0, Math.min(distance, FINISH - distance));
  const fraction = depth / CENTER;
  // Approximate continental section. Temperature and pressure are game curves.
  return {
    depth,
    layer: depth < 30_000 ? 0 : depth < 2_900_000 ? 1 : depth < 5_150_000 ? 2 : 3,
    temperature: Math.round(15 + 5385 * fraction),
    pressure: Math.round(3600 * fraction ** 1.3) / 10,
  };
}

export const initial = {
  distance: 0,
  ticks: 0,
  running: false,
  heat: 0,
  boost: 0,
  vent: 0,
  ore: 0,
  credits: 0,
  drill: 1,
  engine: 1,
  cooler: 1,
};
export type Rig = typeof initial;
export type Action = "toggle" | "tick" | "boost" | "vent" | "replay" | Part;
export const price = (level: number) => 6 * 3 ** (level - 1);
export function speed(rig: Rig) {
  const base = Math.min(40_000, 2000 + rig.ticks * 750);
  return base * (1 + (rig.engine - 1) * 0.5) * (rig.heat >= 90 ? 0.5 : rig.boost ? 3 : 1);
}

export function play(rig: Rig, action: Action): Rig {
  if (rig.distance === FINISH) return action === "replay" ? initial : rig;
  switch (action) {
    case "replay":
      return rig;
    case "toggle":
      return { ...rig, running: !rig.running };
    case "boost":
      return !rig.running || rig.boost || rig.heat >= 90 ? rig : { ...rig, boost: 20 };
    case "vent":
      return !rig.running || rig.vent || !rig.heat
        ? rig
        : { ...rig, heat: Math.max(0, rig.heat - 60), vent: 40 };
    case "tick": {
      if (!rig.running) return rig;
      const distance = Math.min(FINISH, rig.distance + speed(rig) / 10);
      const ore = (Math.floor(distance / 12_000) - Math.floor(rig.distance / 12_000)) * rig.drill;
      const delta = rig.boost ? 2.4 / rig.cooler : -0.6 * rig.cooler;
      const running = distance < FINISH;
      return {
        ...rig,
        running,
        distance,
        ticks: rig.ticks + 1,
        heat: Math.max(0, Math.min(100, rig.heat + delta)),
        boost: running ? Math.max(0, rig.boost - 1) : 0,
        vent: running ? Math.max(0, rig.vent - 1) : 0,
        ore: rig.ore + ore,
        credits: rig.credits + 3 * ore,
      };
    }
    default: {
      const cost = price(rig[action]);
      return rig[action] >= MAX_LEVEL || rig.credits < cost
        ? rig
        : { ...rig, [action]: rig[action] + 1, credits: rig.credits - cost };
    }
  }
}
