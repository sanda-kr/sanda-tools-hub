import { test } from "node:test";
import assert from "node:assert/strict";
import { fastingWindow, currentPhase, fastProgress, hydrationSummary, dailyWaterGoal } from "../lib/calc/fasting.ts";
import { refillPlan, unitsForDays } from "../lib/calc/refill.ts";
import { wakeTimes, bedTimes, toMinutes, toHHMM } from "../lib/calc/sleep.ts";
import { predictCycles, averageCycleLength, nextStart } from "../lib/calc/cycle.ts";

const H = 3_600_000;

test("fasting: 16:8 window ends 16 h after the last meal and eating window lasts 8 h", () => {
  const meal = new Date("2026-12-22T20:00:00Z");
  const w = fastingWindow(meal, "16:8");
  assert.equal(w.end.getTime() - meal.getTime(), 16 * H);
  assert.equal(w.eatingEnd.getTime() - w.end.getTime(), 8 * H);
  assert.deepEqual(w.milestones.map(m => m.key), ["stable", "switch", "ketosis", "deep"]);
});

test("fasting: 18:6 and OMAD protocol lengths", () => {
  const meal = new Date("2026-12-22T19:00:00Z");
  assert.equal(fastingWindow(meal, "18:6").fastHours, 18);
  const omad = fastingWindow(meal, "omad");
  assert.equal(omad.fastHours, 23);
  assert.equal(omad.eatingHours, 1);
});

test("fasting: phase and progress", () => {
  assert.equal(currentPhase(2), "digest");
  assert.equal(currentPhase(13), "switch");
  assert.equal(currentPhase(16), "ketosis");
  const meal = new Date("2026-12-22T00:00:00Z");
  const w = fastingWindow(meal, "16:8");
  assert.equal(fastProgress(w, new Date(meal.getTime() + 8 * H)), 0.5);
  assert.equal(fastProgress(w, new Date(meal.getTime() + 30 * H)), 1);
});

test("fasting: drink hydration factors and fast-breaking drinks", () => {
  const s = hydrationSummary([{ beverage: "water", ml: 500 }, { beverage: "black_coffee", ml: 250 }, { beverage: "electrolyte", ml: 200 }]);
  assert.equal(s.rawMl, 950);
  assert.equal(s.effectiveMl, 500 + 200 + 210);
  assert.equal(s.breaksFast, false);
  const m = hydrationSummary([{ beverage: "milk", ml: 200 }, { beverage: "juice", ml: 100 }]);
  assert.equal(m.breaksFast, true);
  assert.deepEqual(m.breakers, ["milk", "juice"]);
});

test("fasting: daily water goal scales with weight and activity", () => {
  assert.equal(dailyWaterGoal(60, "low"), 2000);
  assert.equal(dailyWaterGoal(70, "high"), 3000);
  assert.equal(dailyWaterGoal(0, "low"), 0);
});

test("refill: 60 tablets twice a day lasts 30 days", () => {
  const p = refillPlan({ stock: 60, dosesPerDay: 2, unitsPerDose: 1, bufferDays: 7, today: "2026-12-22" })!;
  assert.equal(p.daysCovered, 30);
  assert.equal(p.lastFullDay, "2027-01-20");
  assert.equal(p.runOutDate, "2027-01-21");
  assert.equal(p.refillBy, "2027-01-14");
  assert.equal(p.status, "ok");
});

test("refill: partial day leftover and refill clamped to today", () => {
  const p = refillPlan({ stock: 7, dosesPerDay: 3, unitsPerDose: 1, bufferDays: 5, today: "2026-12-22" })!;
  assert.equal(p.daysCovered, 2);
  assert.equal(p.leftover, 1);
  assert.equal(p.refillBy, "2026-12-22");
  assert.equal(p.status, "now");
});

test("refill: invalid input returns null and units for days rounds up", () => {
  assert.equal(refillPlan({ stock: 10, dosesPerDay: 0, unitsPerDose: 1, bufferDays: 0, today: "2026-12-22" }), null);
  assert.equal(unitsForDays(30, 2, 0.5), 30);
  assert.equal(unitsForDays(10, 3, 1.5), 45);
});

test("sleep: wake times after a 23:00 bedtime", () => {
  const w = wakeTimes("23:00", 15);
  assert.deepEqual(w.map(o => o.time), ["08:15", "06:45", "05:15", "03:45"]);
  assert.equal(w[0].sleepMinutes, 540);
});

test("sleep: bedtimes for a 07:00 wake-up wrap around midnight", () => {
  assert.deepEqual(bedTimes("07:00", 15).map(o => o.time), ["21:45", "23:15", "00:45", "02:15"]);
  assert.equal(toMinutes("24:00"), null);
  assert.equal(toHHMM(-30), "23:30");
});

test("cycle: next starts every cycleLength days with fertile window", () => {
  const c = predictCycles("2026-12-01", 28, 5, 3);
  assert.deepEqual(c.map(x => x.start), ["2026-12-29", "2027-01-26", "2027-02-23"]);
  assert.equal(c[0].periodEnd, "2027-01-02");
  assert.equal(c[0].ovulation, "2027-01-12");
  assert.equal(c[0].fertileStart, "2027-01-07");
  assert.equal(c[0].fertileEnd, "2027-01-13");
});

test("cycle: average length, next start and invalid ranges", () => {
  assert.equal(averageCycleLength(["2026-10-01", "2026-10-30", "2026-11-28"]), 29);
  assert.equal(nextStart("2026-11-01", 30, "2026-12-22"), "2026-12-31");
  assert.deepEqual(predictCycles("2026-12-01", 15, 5), []);
});
