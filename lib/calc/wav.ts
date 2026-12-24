export type PCM = { rate: number; channels: number; samples: Int16Array };
export type Edit = { start: number; end: number; fadeIn: number; fadeOut: number; gain: number };
export const maxBytes = 32 * 1024 * 1024;

function tag(view: DataView, offset: number) {
  return String.fromCharCode(...new Uint8Array(view.buffer, offset, 4));
}

// Support RIFF chunks in either order, including padding after odd-sized metadata.
export function parseWav(buffer: ArrayBuffer): PCM {
  const v = new DataView(buffer);
  const bad = new Error("Expected a mono or stereo 16-bit PCM WAV");
  if (
    buffer.byteLength < 44 ||
    buffer.byteLength > maxBytes ||
    tag(v, 0) !== "RIFF" ||
    tag(v, 8) !== "WAVE"
  )
    throw bad;
  const limit = v.getUint32(4, true) + 8;
  if (limit > buffer.byteLength) throw bad;
  let rate = 0,
    channels = 0,
    start = 0,
    size = 0;
  for (let offset = 12; offset < limit;) {
    if (offset + 8 > limit) throw bad;
    const id = tag(v, offset),
      length = v.getUint32(offset + 4, true);
    offset += 8;
    if (offset + length > limit) throw bad;
    if (id === "fmt ") {
      if (rate || length < 16 || v.getUint16(offset, true) !== 1 || v.getUint16(offset + 14, true) !== 16)
        throw bad;
      channels = v.getUint16(offset + 2, true);
      rate = v.getUint32(offset + 4, true);
      if (
        (channels !== 1 && channels !== 2) ||
        rate < 8000 ||
        rate > 96000 ||
        v.getUint16(offset + 12, true) !== channels * 2 ||
        v.getUint32(offset + 8, true) !== rate * channels * 2
      )
        throw bad;
    }
    if (id === "data") {
      if (start) throw bad;
      start = offset;
      size = length;
    }
    offset += length + (length % 2);
  }
  if (!rate || !size || size % (channels * 2)) throw bad;
  const samples = new Int16Array(size / 2);
  for (let i = 0; i < samples.length; i++) samples[i] = v.getInt16(start + i * 2, true);
  return { rate, channels, samples };
}

export function encodeWav({ rate, channels, samples }: PCM) {
  const bytes = samples.byteLength,
    buffer = new ArrayBuffer(44 + bytes),
    v = new DataView(buffer);
  function write(index: number, tag: string) {
    for (const c of tag) v.setUint8(index++, c.charCodeAt(0));
  }
  write(0, "RIFF");
  v.setUint32(4, 36 + bytes, true);
  write(8, "WAVEfmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, channels, true);
  v.setUint32(24, rate, true);
  v.setUint32(28, rate * channels * 2, true);
  v.setUint16(32, channels * 2, true);
  v.setUint16(34, 16, true);
  write(36, "data");
  v.setUint32(40, bytes, true);
  for (let i = 0; i < samples.length; i++) v.setInt16(44 + i * 2, samples[i], true);
  return buffer;
}

// Trim boundaries are frame indices. The end is exclusive. Speed is audition-only.
export function trimWav(pcm: PCM, { start, end, fadeIn, fadeOut, gain }: Edit): PCM {
  const { channels, rate } = pcm;
  if (
    !Number.isInteger(start) ||
    !Number.isInteger(end) ||
    start < 0 ||
    end <= start ||
    end * channels > pcm.samples.length
  )
    throw new RangeError("Invalid selection");
  const samples = pcm.samples.slice(start * channels, end * channels);
  if (!gain && !fadeIn && !fadeOut) return { rate, channels, samples };
  const amp = 10 ** (gain / 20),
    attack = (rate * fadeIn) / 1000,
    release = (rate * fadeOut) / 1000;
  for (let f = 0; f < end - start; f++) {
    const scale =
      amp *
      (attack ? Math.min(1, f / attack) : 1) *
      (release ? Math.min(1, (end - start - 1 - f) / release) : 1);
    for (let c = 0; c < channels; c++) {
      const i = f * channels + c;
      samples[i] = Math.max(-32768, Math.min(32767, Math.round(samples[i] * scale)));
    }
  }
  return { rate, channels, samples };
}

// Pure test signal with a varying envelope so cuts are easy to identify.
export function demoTone(): PCM {
  const rate = 24000,
    samples = new Int16Array(6 * rate);
  for (let i = 0; i < samples.length; i++) {
    const t = i / rate;
    samples[i] = Math.round(
      4800 *
        Math.sin(2 * Math.PI * 400 * t) *
        Math.sin((Math.PI * t) / 6) *
        (0.65 + 0.35 * Math.sin(5 * t)),
    );
  }
  return { samples, rate, channels: 1 };
}
