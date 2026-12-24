import test from "node:test";
import assert from "node:assert/strict";
import { clock, units, readSeconds } from "../lib/calc/prompt.ts";
import { solarDay, shadow, sunPosition } from "../lib/calc/solar.ts";
import { demoTone, encodeWav, parseWav, trimWav } from "../lib/calc/wav.ts";
import { APPS } from "../lib/apps.ts";
import { toolBySlug } from "../lib/tools.ts";
import { GUIDES } from "../lib/alternatives.ts";

test("the three studio apps link back through translated guides and tools", () => {
  for (const name of ["cueprompt", "sunarc", "tapecut"]) {
    const app = APPS.find((a) => a.slug === name)!;
    assert.equal(app.identifier, "kr.sanda." + name);
    const guide = GUIDES.find((g) => g.app === name)!;
    const tool = toolBySlug(app.tool!)!;
    assert.equal(guide.tool, tool.slug);
    assert.deepEqual(tool.apps, [name]);
    assert.ok(Object.values(guide.sources!).every((url) => url.startsWith("https://")));
    for (const lang of ["en", "ko", "ja"] as const) {
      assert.ok(guide.title[lang] && tool.title[lang] && app.summary[lang]);
      assert.match(app.status[lang], /pre-release|출시 준비|準備中/i);
    }
  }
});
test("the script counts words, contractions, numbers and mixed scripts", () => {
  assert.equal(units("We’ll re-read 42. 안녕 東京"), 7);
  assert.equal(units("안녕하세요".normalize("NFD")), 5);
  assert.equal(units("きょう キャット コーヒー"), 9);
  assert.equal(units("... — 🌄"), 0);
});
test("reading time uses fractional seconds and rounds the display up", () => {
  assert.equal(readSeconds(300, 150), 120);
  assert.equal(clock(readSeconds(1, 150)), "00:01");
  assert.equal(clock(readSeconds(0, 150)), "00:00");
  assert.equal(clock(readSeconds(599, 600)), "01:00");
});

const seoul = { lat: 37.5665, lng: 126.978 };
const solstice = "2026-06-21";
test("Seoul solstice sun crosses the specified morning and evening thresholds", () => {
  const d = solarDay(seoul, solstice, "Asia/Seoul")!;
  assert.equal(d.time(d.am.crossing), "05:11");
  assert.equal(d.time(d.noon), "12:34");
  assert.equal(d.time(d.pm.crossing), "19:57");
  assert.ok(Math.abs(d.daylight - 886) <= 1);
  assert.ok(Math.abs(sunPosition(d.noon, seoul).azimuth - 180) < 0.01);
  for (const [side, sign] of [
    [d.am, 1],
    [d.pm, -1],
  ] as const) {
    const alt = (ms: number) => sunPosition(ms, seoul).altitude;
    assert.ok(Math.abs(alt(side.crossing!) + 0.833) < 0.001);
    const [a, b] = side.golden!;
    assert.ok(a < b && Math.abs(alt(b) - alt(a) - 10 * sign) < 0.001);
    const [c, e] = side.blue!;
    assert.ok(c < e && Math.abs(alt(e) - alt(c) - 2 * sign) < 0.001);
  }
});
test("city presets account for DST, skipped hours and empty time fields", () => {
  const ny = { lat: 40.7128, lng: -74.006 };
  const zone = "America/New_York";
  const summer = solarDay(ny, solstice, zone)!;
  assert.equal(summer.offset, -4);
  assert.equal(solarDay(ny, "2026-01-01", zone)!.offset, -5);
  assert.deepEqual(summer.at(720), solarDay(ny, solstice, -4)!.at(720));
  assert.equal(solarDay(ny, "2026-03-08", zone)!.at(150), null);
  assert.equal(summer.at(NaN), null);
});
test("Iceland sunset retains the next-day marker and missing blue hour", () => {
  const d = solarDay({ lat: 64.1466, lng: -21.9426 }, solstice, "Atlantic/Reykjavik")!;
  assert.equal(d.time(d.pm.crossing), "00:04 (+1)");
  assert.equal(d.pm.blue, null);
});
test("polar day and night have no invented crossings", () => {
  for (const [lat, minutes] of [
    [80, 1440],
    [-80, 0],
  ]) {
    const d = solarDay({ lat, lng: 0 }, solstice, 0)!;
    assert.equal(d.daylight, minutes);
    assert.equal(d.am.crossing, null);
    assert.equal(d.pm.crossing, null);
  }
});
test("invalid coordinates, dates and offsets yield no calculation", () => {
  for (const lat of [NaN, 91, -91]) assert.equal(solarDay({ lat, lng: 0 }, solstice, 0), null);
  assert.equal(solarDay({ lat: 0, lng: 181 }, solstice, 0), null);
  assert.equal(solarDay(seoul, "2026-02-29", 9), null);
  assert.equal(solarDay(seoul, solstice, 15), null);
});
test("shadows use a vertical subject on level ground above the horizon", () => {
  assert.ok(Math.abs(shadow(2, 45)! - 2) < 1e-8);
  assert.ok(Math.abs(shadow(1, 30)! - Math.sqrt(3)) < 1e-8);
  assert.equal(shadow(1, 0), null);
  assert.equal(shadow(1, -1), null);
  assert.equal(shadow(-1, 20), null);
});

const pcm = { rate: 8000, channels: 2, samples: Int16Array.of(1, -1, 100, -100, 32767, -32768, 9, -9) };
const edit = { start: 1, end: 3, gain: 0, fadeIn: 0, fadeOut: 0 };
test("demo tone is six seconds of nonzero mono PCM that round trips exactly", () => {
  const demo = demoTone();
  assert.equal(demo.samples.length, 6 * demo.rate);
  assert.ok(demo.samples.some((x) => x !== 0));
  assert.deepEqual(parseWav(encodeWav(demo)), demo);
});
test("frame-aligned stereo trim preserves sample order, extremes and source data", () => {
  const clip = trimWav(pcm, edit);
  assert.deepEqual([...clip.samples], [100, -100, 32767, -32768]);
  assert.deepEqual(parseWav(encodeWav(clip)), clip);
  assert.equal(pcm.samples.length, 8);
  assert.throws(() => trimWav(pcm, { ...edit, start: 3 }));
  assert.throws(() => trimWav(pcm, { ...edit, end: 5 }));
});
test("linear fades start and end at silence, gain clips instead of wrapping", () => {
  const data = { rate: 8000, channels: 1, samples: new Int16Array(24).fill(1000) };
  const faded = trimWav(data, { ...edit, start: 0, end: 24, fadeIn: 1, fadeOut: 1 });
  assert.deepEqual(
    [0, 4, 8, 15, 19, 23].map((i) => faded.samples[i]),
    [0, 500, 1000, 1000, 500, 0],
  );
  assert.deepEqual([...trimWav(pcm, { ...edit, gain: 6 }).samples], [200, -200, 32767, -32768]);
});
test("reader skips unknown metadata with RIFF padding", () => {
  const raw = new Uint8Array(encodeWav(pcm)),
    extra = new Uint8Array(raw.length + 10);
  extra.set(raw.slice(0, 36));
  extra.set([74, 85, 78, 75, 1, 0, 0, 0, 42, 0], 36);
  extra.set(raw.slice(36), 46);
  new DataView(extra.buffer).setUint32(4, extra.length - 8, true);
  assert.deepEqual(parseWav(extra.buffer), pcm);
});
test("malformed, truncated, compressed and non-16-bit WAVs are rejected", () => {
  assert.throws(() => parseWav(new ArrayBuffer(0)));
  assert.throws(() => parseWav(encodeWav(pcm).slice(0, -1)));
  for (const [offset, value] of [
    [0, 0],
    [20, 3],
    [22, 6],
    [32, 1],
    [34, 24],
    [40, 15],
    [40, 255],
  ]) {
    const bytes = encodeWav(pcm);
    new DataView(bytes).setUint8(offset, value);
    assert.throws(() => parseWav(bytes));
  }
});
