/** Everyday sound levels and exposure guidance. Values are typical A-weighted levels, not measurements. */
export type SoundRef = { id: string; db: number };

export const SOUNDS: SoundRef[] = [
  { id: "breathing", db: 10 },
  { id: "whisper", db: 30 },
  { id: "library", db: 40 },
  { id: "fridge", db: 45 },
  { id: "conversation", db: 60 },
  { id: "vacuum", db: 70 },
  { id: "traffic", db: 85 },
  { id: "motorcycle", db: 95 },
  { id: "headphonesMax", db: 100 },
  { id: "concert", db: 110 },
  { id: "siren", db: 120 },
];

/**
 * NIOSH recommended exposure limit: 85 dBA for 8 hours with a 3 dB exchange rate.
 * Returns permissible hours per day (Infinity below 70 dB, where no limit is usually applied).
 */
export function safeExposureHours(db: number): number {
  if (db < 70) return Infinity;
  return 8 / Math.pow(2, (db - 85) / 3);
}

/** Daily noise dose in percent for a level and duration (100% = the NIOSH daily limit). */
export function noiseDose(db: number, hours: number): number {
  const limit = safeExposureHours(db);
  if (!isFinite(limit)) return 0;
  return Math.round((hours / limit) * 1000) / 10;
}

export type Risk = "quiet" | "moderate" | "loud" | "danger";
export function riskLevel(db: number): Risk {
  if (db < 55) return "quiet";
  if (db < 80) return "moderate";
  if (db < 95) return "loud";
  return "danger";
}

/** Each +10 dB is perceived as roughly twice as loud; returns the loudness ratio between two levels. */
export function loudnessRatio(a: number, b: number): number {
  return Math.pow(2, (a - b) / 10);
}

/** Korean apartment floor-impact noise limits (1-minute Leq, dB), rules revised in January 2023. */
export const KR_FLOOR_NOISE = { dayLeq: 39, nightLeq: 34, dayMax: 57, nightMax: 52 } as const;
