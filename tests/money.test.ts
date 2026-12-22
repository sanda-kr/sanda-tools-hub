import { test } from "node:test";
import assert from "node:assert/strict";
import { balances, settle, totalSpent } from "../lib/calc/split.ts";
import { allocate, reviewBudget } from "../lib/calc/budget.ts";

test("split: balances sum to zero and remainder is deterministic", () => {
  const b = balances(["A", "B", "C"], [{ payer: "A", amount: 100, participants: ["A", "B", "C"] }]);
  assert.deepEqual(b, { A: 66, B: -33, C: -33 });
  assert.equal(Object.values(b).reduce((s, v) => s + v, 0), 0);
});

test("split: settle balances everyone in at most n-1 transfers", () => {
  const people = ["Ana", "Ben", "Chae", "Dan"];
  const payments = [
    { payer: "Ana", amount: 120000, participants: people },
    { payer: "Ben", amount: 40000, participants: people },
    { payer: "Chae", amount: 20000, participants: ["Chae", "Dan"] },
  ];
  const t = settle(people, payments);
  assert.ok(t.length <= people.length - 1);
  const net: Record<string, number> = balances(people, payments);
  for (const x of t) { net[x.from] += x.amount; net[x.to] -= x.amount; }
  assert.ok(Object.values(net).every(v => v === 0));
  assert.equal(totalSpent(payments), 180000);
});

test("split: one payer for everyone needs n-1 transfers to that payer", () => {
  const t = settle(["A", "B", "C"], [{ payer: "A", amount: 90, participants: ["A", "B", "C"] }]);
  assert.deepEqual(t, [{ from: "B", to: "A", amount: 30 }, { from: "C", to: "A", amount: 30 }]);
});

test("split: ignores invalid payments", () => {
  assert.deepEqual(settle(["A", "B"], [{ payer: "Z", amount: 10, participants: ["A"] }, { payer: "A", amount: -5, participants: ["B"] }]), []);
});

test("budget: 50/30/20 allocation adds up to income", () => {
  assert.deepEqual(allocate(3000), { needs: 1500, wants: 900, savings: 600 });
  const odd = allocate(2_345_679)!;
  assert.equal(odd.needs + odd.wants + odd.savings, 2_345_679);
  assert.equal(allocate(1000, { needs: 60, wants: 30, savings: 20 }), null);
});

test("budget: fixed costs over the needs budget are flagged", () => {
  const ok = reviewBudget(3000, [{ label: "rent", amount: 1000 }])!;
  assert.equal(ok.status, "ok");
  assert.equal(ok.needsLeft, 500);
  assert.equal(ok.dailyFlexible, Math.floor((900 + 500) / 30));
  const over = reviewBudget(3000, [{ label: "rent", amount: 1400 }, { label: "phone", amount: 200 }])!;
  assert.equal(over.status, "over");
  assert.equal(over.fixedShare, 53.3);
  assert.equal(reviewBudget(3000, [{ label: "rent", amount: 1400 }])!.status, "tight");
});
