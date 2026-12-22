export const patterns = { box: [4, 4, 4, 4], relax: [4, 7, 8, 0], resonance: [5.5, 0, 5.5, 0] };
export function breathPhase(mode: keyof typeof patterns, seconds: number) {
  if (seconds < 0 || !Number.isFinite(seconds)) throw new RangeError("Expected non-negative finite seconds");
  const durations = patterns[mode];
  const length = durations.reduce((a, b) => a + b, 0);
  const cycle = Math.floor(seconds / length);
  let elapsed = seconds % length;
  for (const [phase, duration] of durations.entries()) {
    if (elapsed < duration) {
      const progress = elapsed / duration;
      return {
        cycle,
        phase,
        remaining: duration - elapsed,
        expansion: [progress, 1, 1 - progress, 0][phase],
      };
    }
    elapsed -= duration;
  }
  throw new RangeError("Expected non-negative finite seconds");
}
