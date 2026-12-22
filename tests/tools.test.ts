import { test } from "node:test";
import assert from "node:assert/strict";
import { noteFrequency, centsOff, tuningFrequencies, bpmFromTaps, beatInterval, midiOf } from "../lib/calc/tuning.ts";
import { buildChecklist, itemCount } from "../lib/calc/packing.ts";
import { dischargeDate, serviceStatus } from "../lib/calc/military.ts";
import { safeExposureHours, noiseDose, riskLevel, loudnessRatio, SOUNDS } from "../lib/calc/decibel.ts";
import { addMonths } from "../lib/calc/dates.ts";

const near = (a: number, b: number, eps = 0.01) => assert.ok(Math.abs(a - b) < eps, `${a} ≈ ${b}`);

test("tuning: equal temperament frequencies at A4 = 440 Hz", () => {
  assert.equal(midiOf("A4"), 69);
  near(noteFrequency("A4"), 440);
  near(noteFrequency("E2"), 82.41);
  near(noteFrequency("C4"), 261.63);
  near(noteFrequency("Eb3"), 155.56);
});

test("tuning: A4 calibration is clamped to 415-466 Hz", () => {
  near(noteFrequency("A4", 432), 432);
  near(noteFrequency("A4", 400), 415);
  near(noteFrequency("A4", 500), 466);
  near(centsOff(442, 440), 7.85);
});

test("tuning: instrument presets", () => {
  assert.deepEqual(tuningFrequencies("ukulele").map(s => s.note), ["G4", "C4", "E4", "A4"]);
  assert.equal(tuningFrequencies("bass")[0].hz, 41.2);
  assert.equal(tuningFrequencies("violin")[3].hz, 659.26);
  assert.equal(tuningFrequencies("guitarDropD")[0].note, "D2");
});

test("tuning: tap tempo ignores outliers and resets after a pause", () => {
  assert.equal(bpmFromTaps([0, 500, 1000, 1500, 2000]), 120);
  assert.equal(bpmFromTaps([0, 500, 1000, 1900, 2400]), 120);
  assert.equal(bpmFromTaps([0, 500, 6000, 6600, 7200]), 100);
  assert.equal(bpmFromTaps([0]), null);
  assert.equal(beatInterval(120), 500);
  assert.equal(beatInterval(1000), 60000 / 260);
});

test("packing: clothing quantity follows days and laundry", () => {
  const long = buildChecklist({ days: 10, climate: "mild", activities: [], laundry: false });
  const clothes = (g: typeof long) => Object.fromEntries(g.find(x => x.id === "clothes")!.items.map(i => [i.id, i.qty]));
  assert.equal(clothes(long).tops, 10);
  assert.equal(clothes(long).underwear, 11);
  const washed = buildChecklist({ days: 10, climate: "mild", activities: [], laundry: true });
  assert.equal(clothes(washed).tops, 4);
  assert.ok(washed.find(g => g.id === "toiletries")!.items.some(i => i.id === "detergent"));
});

test("packing: climate and activities add items without duplicates", () => {
  const g = buildChecklist({ days: 5, climate: "cold", activities: ["hiking", "business"], laundry: false });
  const ids = g.flatMap(x => x.items.map(i => i.id));
  for (const id of ["coat", "thermal", "hiking-shoes", "laptop", "formal"]) assert.ok(ids.includes(id), id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(!ids.includes("sunscreen"));
  assert.equal(itemCount(g), ids.length);
});

test("military: discharge date per branch", () => {
  assert.equal(dischargeDate("2026-01-05", "army"), "2027-07-04");
  assert.equal(dischargeDate("2026-01-05", "navy"), "2027-09-04");
  assert.equal(dischargeDate("2026-01-05", "airforce"), "2027-10-04");
  assert.equal(dischargeDate("2026-01-05", "marines"), "2027-07-04");
  assert.equal(dischargeDate("2026-01-05", "social"), "2027-10-04");
  assert.equal(addMonths("2026-01-31", 1), "2026-02-28");
});

test("military: progress, D-day and milestones", () => {
  const s = serviceStatus("2026-01-05", "army", "2026-12-22")!;
  assert.equal(s.totalDays, 546);
  assert.equal(s.servedDays, 352);
  assert.equal(s.remainingDays, 194);
  assert.equal(s.percent, 64.4);
  assert.equal(s.milestones[1].date, "2026-10-04");
  const before = serviceStatus("2027-01-05", "army", "2026-12-22")!;
  assert.equal(before.servedDays, 0);
  assert.equal(before.percent, 0);
});

test("decibel: NIOSH exposure limits halve every 3 dB", () => {
  assert.equal(safeExposureHours(85), 8);
  assert.equal(safeExposureHours(88), 4);
  near(safeExposureHours(100), 0.25);
  assert.equal(safeExposureHours(60), Infinity);
  assert.equal(noiseDose(85, 4), 50);
  assert.equal(noiseDose(91, 4), 200);
});

test("decibel: risk bands, loudness ratio and sorted references", () => {
  assert.equal(riskLevel(40), "quiet");
  assert.equal(riskLevel(70), "moderate");
  assert.equal(riskLevel(85), "loud");
  assert.equal(riskLevel(110), "danger");
  assert.equal(loudnessRatio(80, 70), 2);
  assert.deepEqual([...SOUNDS].sort((a, b) => a.db - b.db), SOUNDS);
});
