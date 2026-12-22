/** Equal-tempered pitch math, instrument presets and tap tempo. */
export const A4_MIN = 415;
export const A4_MAX = 466;
export const BPM_MIN = 30;
export const BPM_MAX = 260;

const NOTE_INDEX: Record<string, number> = { C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4, F: 5, "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11 };

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** MIDI number for a scientific pitch name such as "A4", "E2" or "Eb3". */
export function midiOf(note: string): number {
  const m = /^([A-G](?:#|b)?)(-?\d)$/.exec(note);
  if (!m || NOTE_INDEX[m[1]] === undefined) throw new Error("Bad note " + note);
  return (Number(m[2]) + 1) * 12 + NOTE_INDEX[m[1]];
}

export function noteFrequency(note: string, a4 = 440): number {
  return clamp(a4, A4_MIN, A4_MAX) * Math.pow(2, (midiOf(note) - 69) / 12);
}

/** Cents between a frequency and a reference frequency. */
export function centsOff(freq: number, target: number): number {
  return 1200 * Math.log2(freq / target);
}

export const TUNINGS = {
  guitar: ["E2", "A2", "D3", "G3", "B3", "E4"],
  guitarDropD: ["D2", "A2", "D3", "G3", "B3", "E4"],
  guitarHalfDown: ["Eb2", "Ab2", "Db3", "Gb3", "Bb3", "Eb4"],
  bass: ["E1", "A1", "D2", "G2"],
  ukulele: ["G4", "C4", "E4", "A4"],
  violin: ["G3", "D4", "A4", "E5"],
} as const;
export type TuningKey = keyof typeof TUNINGS;

export function tuningFrequencies(key: TuningKey, a4 = 440) {
  return TUNINGS[key].map(note => ({ note, hz: Math.round(noteFrequency(note, a4) * 100) / 100 }));
}

/** Milliseconds between beats. */
export function beatInterval(bpm: number): number {
  return 60000 / clamp(bpm, BPM_MIN, BPM_MAX);
}

/** Tap tempo: keep taps after the last pause longer than `resetMs`, drop outlier intervals, average the rest. */
export function bpmFromTaps(taps: number[], resetMs = 2000): number | null {
  let start = 0;
  for (let i = 1; i < taps.length; i++) if (taps[i] - taps[i - 1] > resetMs) start = i;
  const recent = taps.slice(start).slice(-9);
  if (recent.length < 2) return null;
  const intervals = recent.slice(1).map((t, i) => t - recent[i]).filter(v => v > 0);
  if (!intervals.length) return null;
  const sorted = [...intervals].sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)];
  const kept = intervals.filter(v => Math.abs(v - median) <= median * 0.3);
  const avg = kept.reduce((s, v) => s + v, 0) / kept.length;
  return Math.round(clamp(60000 / avg, BPM_MIN, BPM_MAX));
}
