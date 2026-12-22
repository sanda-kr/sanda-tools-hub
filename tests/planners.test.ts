import { test } from "node:test";
import assert from "node:assert/strict";
import { wakeWindow } from "../lib/calc/wake.ts";
import { petFood } from "../lib/calc/pet.ts";
import { breathPhase } from "../lib/calc/breath.ts";
import { macros } from "../lib/calc/macros.ts";
import { plates } from "../lib/calc/plates.ts";
import { examPlan } from "../lib/calc/exam.ts";
import { invoice, currencies } from "../lib/calc/invoice.ts";
import { pressure } from "../lib/calc/pressure.ts";
import { watering } from "../lib/calc/plant.ts";
import { reading } from "../lib/calc/reading.ts";

test("newborn window crosses midnight", () =>
  assert.deepEqual(wakeWindow(0, "23:15"), { low: 30, high: 60, earliest: 1425, latest: 1455 }));
test("six months from eight", () => assert.equal(wakeWindow(6, "08:00")?.earliest, 600));
test("24 months included", () => assert.equal(wakeWindow(24, "10:00")?.latest, 960));
test("invalid age and time", () => {
  for (const m of [-1, 3.5, 25, NaN]) assert.equal(wakeWindow(m, "08:00"), null);
  assert.equal(wakeWindow(4, "24:01"), null);
});
test("dog maintenance and label units", () =>
  assert.deepEqual(petFood("dog", 16, "neutered", 4000), { rer: 560, der: 896, grams: 224 }));
test("cat maintenance factor", () => assert.equal(petFood("cat", 1, "neutered", 3000)?.grams, 28));
test("dog and cat activity factors differ", () => {
  assert.equal(petFood("dog", 1, "intact", 3500)?.der, 126);
  assert.equal(petFood("cat", 1, "low", 3500)?.der, 70);
});
test("no zero feeding inputs", () => {
  assert.equal(petFood("cat", 0, "low", 3800), null);
  assert.equal(petFood("dog", 20, "low", 0), null);
});
test("box phase transitions", () =>
  assert.deepEqual(
    [0, 4, 8, 12, 16].map((s) => breathPhase("box", s).phase),
    [0, 1, 2, 3, 0],
  ));
test("4-7-8 has no trailing rest", () => {
  assert.equal(breathPhase("relax", 11).remaining, 8);
  assert.equal(breathPhase("relax", 19).cycle, 1);
});
test("resonance skips both holds", () => {
  assert.equal(breathPhase("resonance", 5.5).phase, 2);
  assert.equal(breathPhase("resonance", 11).phase, 0);
});
test("breath expansion reverses on exhale", () =>
  assert.equal(breathPhase("resonance", 8.25).expansion, 0.5));
test("Mifflin male maintenance", () => {
  const m = macros("male", 30, 80, 180, "sedentary", "maintain")!;
  assert.equal(m.bmr, 1780);
  assert.equal(m.tdee, 2136);
  assert.equal(m.plan?.protein, 128);
});
test("Mifflin female and macro energy", () => {
  const m = macros("female", 30, 65, 170, "moderate", "maintain")!;
  assert.equal(m.bmr, 1402);
  const { carbs, fat, protein, kcal } = m.plan!;
  assert.ok(Math.abs(carbs * 4 + fat * 9 + protein * 4 - kcal) <= 2);
});
test("loss and gain offsets", () =>
  assert.deepEqual(
    (["lose", "gain"] as const).map((g) => macros("male", 30, 80, 180, "sedentary", g)?.plan?.kcal),
    [1736, 2436],
  ));
test("suppress low targets and reject minors", () => {
  assert.equal(macros("female", 77, 45, 150, "sedentary", "lose")?.plan, null);
  assert.equal(macros("male", 17, 70, 170, "light", "gain"), null);
});
test("metric bar symmetry", () => {
  const p = plates("kg", 100, 5)!;
  assert.deepEqual(p.side, [25, 15]);
  assert.equal(p.loaded, 100);
  assert.equal(p.brzycki, 112.5);
  assert.ok(Math.abs(p.epley - 116.6667) < 0.001);
});
test("pound plate pairs", () => assert.deepEqual(plates("lb", 225, 3)?.side, [45, 45]));
test("bar alone and single rep", () =>
  assert.deepEqual(plates("lb", 45, 1), { bar: 45, side: [], loaded: 45, epley: 45, brzycki: 45 }));
test("inexact load rounds down only for plates", () => {
  const p = plates("kg", 99, 1)!;
  assert.equal(p.loaded, 97.5);
  assert.equal(p.epley, 99);
});
test("underweight bar or excessive reps", () => {
  assert.equal(plates("kg", 19, 1), null);
  assert.equal(plates("lb", 225, 11), null);
});
test("exam tomorrow excludes all reviews", () =>
  assert.deepEqual(examPlan("2026-12-31", "2027-01-01", 10), {
    days: 1,
    daily: 10,
    total: 0,
    average: 0,
    peak: 0,
  }));
test("partial final study group across leap day", () =>
  assert.deepEqual(examPlan("2028-02-28", "2028-03-02", 5), {
    days: 3,
    daily: 2,
    total: 4,
    average: 4 / 3,
    peak: 2,
  }));
test("SM-2 offsets are cumulative (1,7,22)", () =>
  assert.deepEqual(
    [7, 8, 23].map((n) => examPlan("2026-01-01", "2026-01-" + String(n + 1).padStart(2, "0"), 1)?.total),
    [1, 2, 3],
  ));
test("bad dates and inverted schedule", () => {
  assert.equal(examPlan("2027-02-29", "2027-03-10", 1), null);
  assert.equal(examPlan("2027-01-02", "2027-01-01", 5), null);
});
test("discount before VAT and tax-exclusive hourly", () => {
  for (const currency of currencies)
    assert.deepEqual(invoice(currency, 1000, 10, 10, 20), {
      saving: 100,
      net: 900,
      vat: 180,
      total: 1080,
      hourly: 90,
    });
});
test("round in yen and cents", () => {
  assert.equal(invoice("JPY", 105, 2, 0, 10)?.total, 116);
  assert.equal(invoice("USD", 1.05, 1, 0, 10)?.total, 1.16);
});
test("100 percent discount", () => assert.equal(invoice("GBP", 18, 1, 100, 20)?.total, 0));
test("invalid currency precision, hours and rates", () => {
  assert.equal(invoice("KRW", 1.5, 2, 0, 0), null);
  assert.equal(invoice("EUR", 10, 0, 0, 5), null);
  assert.equal(invoice("EUR", 10, 1, 101, 0), null);
});
test("pulse pressure and MAP", () => {
  const r = pressure(120, 75)!;
  assert.equal(r.pp, 45);
  assert.equal(r.map, 90);
});
test("AHA uses the higher component", () => {
  assert.equal(pressure(119, 80)?.aha, "stage1");
  assert.equal(pressure(120, 79)?.aha, "elevated");
  assert.equal(pressure(135, 90)?.aha, "stage2");
});
test("ESC home thresholds", () =>
  assert.deepEqual(
    [69, 70, 84, 85].map((d) => pressure(119, d)?.esc),
    ["nonElevated", "elevated", "elevated", "hypertension"],
  ));
test("JSH home systolic cutoffs", () =>
  assert.deepEqual(
    [114, 115, 125, 135, 145, 160].map((s) => pressure(s, 70)?.jsh),
    ["normal", "highNormal", "elevated", "grade1", "grade2", "grade3"],
  ));
test("JSH home diastolic cutoffs", () =>
  assert.deepEqual(
    [74, 75, 85, 90, 100].map((d) => pressure(110, d)?.jsh),
    ["normal", "elevated", "grade1", "grade2", "grade3"],
  ));
test("very high pressure alert on either number", () => {
  assert.equal(pressure(180, 85)?.urgent, true);
  assert.equal(pressure(170, 120)?.urgent, true);
  assert.equal(pressure(179, 119)?.urgent, false);
});
test("invalid BP pairs", () => {
  assert.equal(pressure(90, 90), null);
  assert.equal(pressure(NaN, 80), null);
});
test("terracotta dries sooner in summer", () =>
  assert.equal(watering("pothos", "summer", "terracotta", "2026-07-01")?.days, 5));
test("plastic winter interval over new year", () =>
  assert.deepEqual(watering("monstera", "winter", "plastic", "2026-12-25"), {
    base: 10,
    days: 16,
    next: "2027-01-10",
  }));
test("ceramic spring keeps initial interval", () =>
  assert.equal(watering("fern", "spring", "ceramic", "2026-03-01")?.days, 4));
test("invalid watering date", () =>
  assert.equal(watering("cactus", "autumn", "plastic", "2026-09-31"), null));
test("reading pace and two ETAs", () =>
  assert.deepEqual(reading(25, 30, 350, 100), { speed: 50, remaining: 250, eta: 300, whole: 420 }));
test("finished book has zero remaining", () => assert.equal(reading(30, 20, 120, 120)?.eta, 0));
test("round partial minute up", () => assert.equal(reading(15, 10, 16, 15)?.eta, 1));
test("reject impossible reading progress", () => {
  assert.equal(reading(10, 20, 50, 5), null);
  assert.equal(reading(1, 0, 100, 20), null);
  assert.equal(reading(2, 1, 2, 3), null);
});
test("invalid breathing times", () => {
  for (const s of [-1, NaN, Infinity]) assert.throws(() => breathPhase("box", s), RangeError);
});
