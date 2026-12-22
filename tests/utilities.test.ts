import test from "node:test";
import assert from "node:assert/strict";
import { trip } from "../lib/calc/trip.ts";
import { savings } from "../lib/calc/savings.ts";
import { encode, completeEAN, formats } from "../lib/calc/codes.ts";
import { interval } from "../lib/calc/interval.ts";
import { burn } from "../lib/calc/burn.ts";
import { TABLES, equivalents, checkout } from "../lib/calc/shopping.ts";
import { pitch } from "../lib/calc/pitch.ts";
import { pay, type Shift } from "../lib/calc/pay.ts";

function close(actual: number, expected: number) {
  assert.ok(Math.abs(actual - expected) < 1e-7, `${actual} != ${expected}`);
}

test("US gallon and mile conversion", () => {
  const r = trip("MPG (US)", 30, 100, 2, 5, 0.3)!;
  close(r.kmL, (30 * 1.609344) / 3.785411784);
  close(r.mpg, 30);
});
test("same route compares fuel and charging", () => {
  const r = trip("L/100 km", 8, 250, 2, 5, 0.3)!;
  assert.equal(r.litres, 20);
  assert.equal(r.kwh, 50);
  assert.equal(r.difference, 25);
});
test("zero consumption denominator is invalid", () => {
  assert.equal(trip("km/L", 0, 1, 2, 5, 1), null);
  assert.equal(trip("km/L", 10, 1, 2, 0, 1), null);
});
test("zero return leaves all contributions intact", () => {
  assert.deepEqual(savings(5, 3, 14, 0), { principal: 30, balance: 30, growth: 0 });
});
test("interest starts after each deposit", () => {
  close(savings(1, 7, 2, 10)!.balance, 1 + 1.1 ** (1 / 365));
});
test("negative returns and invalid periods", () => {
  assert.ok(savings(1, 7, 365, -12)!.growth < 0);
  assert.equal(savings(1, 7, 1.5, 10), null);
  assert.equal(savings(1, 7, 10, -100), null);
});

test("EAN-13 computes check digit and retains leading zeroes", () => {
  assert.equal(completeEAN("400638133393"), "4006381333931");
  assert.equal(completeEAN("000000000000"), "0000000000000");
});
test("EAN-13 validates supplied digit and rejects non-digits", () => {
  assert.equal(completeEAN("4006381333931"), "4006381333931");
  assert.equal(encode("EAN-13", "4006381333932"), null);
  assert.equal(completeEAN("40063813339x"), null);
});
for (const f of formats)
  test(f + " returns a standalone vector with no external resources", () => {
    const input = f === "QR" ? "한글 日本語 <script>" : f === "EAN-13" ? "400638133393" : "AB-12 34";
    const { svg } = encode(f, input)!;
    assert.match(svg, /^<svg viewBox=/);
    assert.match(svg, /<path /);
    assert.doesNotMatch(svg, /href=|<script|<image|<foreignObject/);
  });
test("Code 128 rejects unsupported Unicode without truncation", () => {
  assert.equal(encode("Code 128", "123한"), null);
  assert.equal(encode("Code 128", "1".repeat(81)), null);
});

const routine = { work: 20, rest: 10, rounds: 8 };
test("Tabata countdown is three seconds at 17 seconds", () => {
  assert.equal(interval(routine, 17)!.remaining, 3);
  assert.equal(interval(routine, 19.99)!.remaining, 1);
});
test("Tabata goes directly to the correct phase after a delayed tick", () => {
  assert.equal(interval(routine, 20)!.phase, "rest");
  assert.equal(interval(routine, 152)!.round, 6);
  assert.equal(interval(routine, 152)!.remaining, 18);
});
test("final rest is part of four minutes", () => {
  assert.equal(interval(routine, 239)!.phase, "rest");
  assert.deepEqual(interval(routine, 240), { phase: "done", remaining: 0, round: 8, total: 240, left: 0 });
});
test("zero rest and fractional rounds", () => {
  assert.equal(interval({ ...routine, rest: 0 }, 20)!.round, 2);
  assert.equal(interval({ ...routine, rounds: 1.5 }, 1), null);
});

test("mix billing periods and exchange rates", () => {
  assert.deepEqual(
    burn([
      { amount: 120, months: 12, rate: 2, cancel: true },
      { amount: 15, months: 3, rate: 1, cancel: false },
    ]),
    { monthly: 25, annual: 300, fiveYears: 1500, saved: 20, remaining: 5 },
  );
});
test("reject missing or zero FX", () => {
  for (const rate of [0, NaN]) assert.equal(burn([{ amount: 1, months: 1, rate, cancel: false }]), null);
});
test("removing every plan clears the projection", () => assert.equal(burn([])!.fiveYears, 0));

test("all six shoe systems match one row", () => {
  assert.deepEqual(equivalents(TABLES[0], "KR", "270"), [["9", "8", "42.5", "27", "270", "27"]]);
});
test("overlapping clothing labels preserve all matches", () => {
  assert.equal(equivalents(TABLES[4], "KR", "55").length, 2);
});
test("inclusive and exclusive VAT give the same tip on net", () => {
  close(checkout(110, 10, 15, true)!.total, 125);
  assert.equal(checkout(100, 10, 15, false)!.total, 125);
  assert.equal(checkout(-1, 10, 15, false), null);
});
test("100 percent grade is 45 degrees", () => close(pitch("%", 100, 1)!.degrees, 45));
test("roof pitch and ramp ratio agree", () => {
  const r = pitch("x:12", 6, 4)!;
  assert.deepEqual(r, pitch("1:N", 2, 4));
  close(r.rise, 2);
  close(r.length, Math.sqrt(20));
});
test("flat and vertical edge cases", () => {
  assert.equal(pitch("°", 0, 1)!.ratio, null);
  assert.equal(pitch("°", 90, 1), null);
  assert.equal(pitch("1:N", 0, 1), null);
});

const shift: Shift = {
  start: "21:00",
  end: "07:00",
  breakStart: "01:00",
  breakMinutes: 60,
  wage: 12000,
  scheduled: 40,
  premiums: true,
  attended: true,
  regularLimit: 8,
};
test("overnight shift excludes unpaid break and separates weekly pay", () => {
  assert.deepEqual(pay(shift), {
    hours: 9,
    night: 7,
    overtime: 1,
    base: 108000,
    nightPay: 42000,
    extraPay: 6000,
    shift: 156000,
    weekly: 96000,
  });
});
test("night break partially overlaps at 22:00", () => {
  assert.equal(pay({ ...shift, breakStart: "21:30" })!.night, 7.5);
});
test("early morning and late night on the same day", () => {
  assert.equal(pay({ ...shift, start: "05:00", end: "23:00", breakMinutes: 0 })!.night, 2);
});
test("premium switch leaves weekly pay independent", () => {
  const r = pay({ ...shift, premiums: false, scheduled: 15 })!;
  assert.equal(r.shift, r.base);
  assert.equal(r.weekly, 36000);
});
test("short schedule or missed attendance excludes weekly rest pay", () => {
  assert.equal(pay({ ...shift, scheduled: 14.99 })!.weekly, 0);
  assert.equal(pay({ ...shift, attended: false })!.weekly, 0);
});
test("short contract can stack night and overtime premiums", () => {
  assert.equal(pay({ ...shift, start: "22:00", end: "03:00", breakMinutes: 0, regularLimit: 4 })!.shift, 96000);
});
test("invalid times and misplaced breaks", () => {
  assert.equal(pay({ ...shift, start: "25:00" }), null);
  assert.equal(pay({ ...shift, end: shift.start }), null);
  assert.equal(pay({ ...shift, breakStart: "06:30" }), null);
});
