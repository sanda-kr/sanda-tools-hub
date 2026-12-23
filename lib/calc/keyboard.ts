// A switch is a short, pitched case impact plus a filtered noise transient.
// Frequencies and decay constants are illustrative, not hardware measurements.
export const switches = {
  cream: { name: "Creamy Thock", hz: 192, decay: .032, noise: .17, cutoff: 1350, gain: .72 },
  blue: { name: "Crisp Blue", hz: 790, decay: .012, noise: .75, cutoff: 7800, gain: .61 },
  brown: { name: "Tactile Brown", hz: 382, decay: .019, noise: .39, cutoff: 3600, gain: .60 },
  red: { name: "Silent Red", hz: 243, decay: .010, noise: .12, cutoff: 820, gain: .24 },
  black: { name: "Heavy Black", hz: 126, decay: .043, noise: .32, cutoff: 2150, gain: .81 },
  topre: { name: "Topre 45g", hz: 282, decay: .026, noise: .25, cutoff: 1120, gain: .64 },
  vintage: { name: "Vintage Typewriter", hz: 628, decay: .025, noise: .87, cutoff: 6900, gain: .70 },
  glass: { name: "Crystal Glass", hz: 1328, decay: .078, noise: .09, cutoff: 4600, gain: .48 },
};
export type SwitchId = keyof typeof switches;

export function synthesize(id: SwitchId, rate: number, bell = false) {
  const p = switches[id];
  const ring = id === "vintage" && bell;
  const samples = new Float32Array(Math.ceil(rate * (ring ? 1.1 : p.decay * 7 + .04)));
  const alpha = 1 - Math.exp(-2 * Math.PI * p.cutoff / rate);
  let seed = 1234;
  const tone = (hz: number, time: number) => Math.sin(2 * Math.PI * hz * time);

  function impact(delay: number, pitch: number, level: number) {
    let filtered = 0;
    const offset = Math.round(delay * rate);
    for (let i = 0; i < rate * p.decay * 7; i++) {
      const t = i / rate;
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      filtered += alpha * (seed / 2147483648 - 1 - filtered);
      const f = p.hz * pitch;
      const body = tone(f, t + .001 * (1 - Math.exp(-t * 320))) + .37 * tone(f * 2.57, t);
      samples[offset + i] += level * p.gain * Math.min(1, t * 2500) *
        (.53 * body * Math.exp(-t / p.decay) + p.noise * filtered * Math.exp(-t * 165));
    }
  }

  impact(0, 1, .8);
  if (id === "blue") impact(.009, 2.1, .58);
  if (id === "brown") impact(.015, .7, .42);
  if (id === "topre") impact(.021, .62, .63);
  if (id === "vintage") impact(.031, .49, .76);
  if (ring) {
    const offset = Math.round(.055 * rate);
    for (let i = offset; i < samples.length; i++) {
      const t = (i - offset) / rate;
      samples[i] += .25 * (tone(1760, t) + .48 * tone(2783, t)) * Math.exp(-t * 6);
    }
  }
  return samples;
}

// Count characters left in the field, including spaces. A standard word is five characters.
export function typingSpeed(text: string, elapsedMs: number) {
  if (elapsedMs < 1000 || !Number.isFinite(elapsedMs)) return { wpm: 0, cpm: 0 };
  const perMinute = Array.from(text.normalize()).length * 60000 / elapsedMs;
  return { wpm: Math.round(perMinute / 5), cpm: Math.round(perMinute) };
}
