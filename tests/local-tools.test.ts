import test from "node:test";
import assert from "node:assert/strict";
import { buildUri, example, parseUri, totp } from "../lib/calc/totp.ts";
import { quitSavings } from "../lib/calc/quit.ts";
import { week } from "../lib/calc/mood.ts";
import { projectFire } from "../lib/calc/fire.ts";

test("RFC 6238 Appendix B at 59 seconds with 20, 32 and 64 byte test keys", async () => {
  const token = { ...example, digits: 8 as const };
  assert.equal(await totp(token, 59), "94287082");
  assert.equal(
    await totp({ ...token, algorithm: "SHA256", secret: example.secret + "GEZDGNBVGY3TQOJQGEZA====" }, 59),
    "46119246",
  );
  assert.equal(
    await totp({ ...token, algorithm: "SHA512", secret: example.secret.repeat(3) + "GEZDGNA=" }, 59),
    "90693936",
  );
  assert.equal(await totp(token, 1111111109), "07081804");
  assert.equal(await totp(token, 20000000000), "65353130");
});

test("six digits roll over exactly at the 30s boundary", async () => {
  assert.equal(await totp(example, 29), "755224");
  assert.equal(await totp(example, 30), "287082");
  assert.equal(await totp({ ...example, secret: "INVALID!" }, 30), null);
});

test("otpauth round trips escaped issuer, account, options and unpadded Base32", () => {
  const token = {
    ...example,
    issuer: "회사 & Co",
    account: "日本/+@example.test",
    algorithm: "SHA512" as const,
    digits: 8 as const,
  };
  assert.deepEqual(parseUri(buildUri(token)!), token);
  const uri = "otpauth://totp/Test%3Aalice?secret=MY======";
  assert.equal(
    buildUri(parseUri(uri)!),
    "otpauth://totp/Test:alice?secret=MY&issuer=Test&algorithm=SHA1&digits=6&period=30",
  );
});

test("reject mismatched, ambiguous, malformed and unsupported URI fields", () => {
  const uri = "otpauth://totp/Test:alice?secret=MY";
  for (const extra of ["&period=60", "&algorithm=MD5", "&digits=7", "&issuer=Bad", "&secret=MY", "=", "1"])
    assert.equal(parseUri(uri + extra), null);
  for (const bad of [
    "otpauth://hotp/test?secret=MY",
    "https://totp/test?secret=MY",
    "otpauth://totp/%ZZ?secret=MY",
    "otpauth://totp/demo?secret=MZ",
  ])
    assert.equal(parseUri(bad), null);
});

test("quit dates use calendar months and include leap days", () => {
  const plan = quitSavings(2.5, 15, "2024-01-31", "2024-02-07")!;
  assert.deepEqual(plan.current, { days: 7, money: 17.5, minutes: 105 });
  assert.deepEqual(
    plan.projections.map((p) => p.days),
    [7, 29, 366, 1827],
  );
  assert.equal(plan.milestones.length, 10);
  assert.equal(plan.milestones.filter((m) => m.reached).length, 3);
});

test("quit starts at zero and rejects future, impossible dates and invalid minutes", () => {
  const day = "2026-03-01";
  assert.equal(quitSavings(0, 0, day, day)?.current.days, 0);
  assert.equal(quitSavings(3, 10, "2026-03-02", day), null);
  assert.equal(quitSavings(3, 10, "2026-02-29", day), null);
  assert.equal(quitSavings(3, 1441, day, day), null);
  assert.equal(quitSavings(-1, 10, day, day), null);
});

test("mood retains one entry per day in the local seven-day window", () => {
  const e = { day: "2026-01-01", mood: 2, energy: 5, tags: ["walk"] };
  const w = week(
    [
      e,
      { ...e, day: "2025-12-25" },
      { ...e, day: "2026-01-02" },
      { ...e, day: "2025-12-26", tags: [], energy: 1 },
      { ...e, mood: 5 },
    ],
    e.day,
  );
  assert.equal(w.days.length, 7);
  assert.equal(w.log.length, 2);
  assert.equal(w.mood, 3.5);
  assert.equal(w.energy, 3);
  assert.deepEqual(w.comparisons, [{ tag: "walk", count: 1, withMean: 5, withoutMean: 2 }]);
});

test("mood skips malformed storage and missing days instead of counting zero", () => {
  const day = "2026-01-01",
    e = { day, mood: 1, energy: 3, tags: ["walk"] };
  assert.equal(week(null, day).mood, null);
  const w = week([e, null, { ...e, mood: 6 }, { ...e, tags: ["bad"] }], day);
  assert.equal(w.mood, 1);
  assert.equal(w.comparisons[0].withoutMean, null);
});

test("FIRE 4% target, progress and month-end deposits at zero return", () => {
  const plan = projectFire(300000, 2000, 0, 2000, 4)!;
  assert.equal(plan.target, 600000);
  assert.equal(plan.progress, 50);
  assert.equal(plan.months, 150);
  assert.deepEqual(plan.points.at(-1), { month: 150, value: 600000 });
});

test("FIRE annual effective returns compound monthly", () => {
  const plan = projectFire(100000, 0, 20, 400, 4)!;
  assert.equal(plan.months, 12);
  assert.ok(Math.abs(plan.points[1].value - 120000) < 1e-6);
  assert.equal(projectFire(120000, 0, 0, 400, 4)?.months, 0);
});

test("FIRE supports negative net worth, capped horizon and rejects invalid assumptions", () => {
  assert.equal(projectFire(-100, 100, 0, 1, 4)?.months, 4);
  assert.equal(projectFire(10000, 0, -5, 2000, 3.5)?.months, null);
  assert.equal(projectFire(0, 1, 1, 0, 4), null);
  assert.equal(projectFire(0, 1, 1, 2000, 4.51), null);
  assert.equal(projectFire(0, 1, -100, 2000, 4.5), null);
});
