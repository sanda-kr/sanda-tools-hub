import test from "node:test";
import assert from "node:assert/strict";
import {
  CENTER,
  FINISH,
  MAX_LEVEL,
  explore,
  initial,
  parts,
  play,
  price,
  speed,
  stageAt,
  stages,
  type Rig,
} from "../lib/calc/drill.ts";
import { APPS } from "../lib/apps.ts";
import { TOOLS } from "../lib/tools.ts";
import { GUIDES } from "../lib/alternatives.ts";

const active = play(initial, "toggle");
function run(state: Rig, ticks: number) {
  for (let i = 0; i < ticks; i++) state = play(state, "tick");
  return state;
}

test("CoreDrill app, game and comparison refer to one another", () => {
  const app = APPS.find((a) => a.slug === "coredrill");
  const tool = TOOLS.find((t) => t.slug === "earth-drill-simulator");
  const guide = GUIDES.find((g) => g.slug === "offline-digging-drill-game-no-forced-ads");
  assert.equal(app?.identifier, "kr.sanda.coredrill");
  assert.equal(app?.tool, tool?.slug);
  assert.deepEqual(tool?.apps, ["coredrill"]);
  assert.equal(guide?.app, app?.slug);
  assert.equal(guide?.tool, tool?.slug);
  assert.deepEqual([TOOLS.length, GUIDES.length, APPS.length], [45, 35, 59]);
});

test("eight arcade zones change at their boundaries", () => {
  assert.equal(stages.length, 8);
  stages.forEach((start, i) => {
    assert.equal(stageAt(start), i);
    if (i) assert.equal(stageAt(start - 1), i - 1);
  });
  assert.equal(stageAt(6_371_000), 5);
  assert.equal(stageAt(12_742_000), 7);
});

test("the Earth cross section mirrors both hemispheres, with peak readings at the center", () => {
  assert.deepEqual(explore(0), { layer: 0, depth: 0, temperature: 15, pressure: 0 });
  assert.deepEqual(explore(CENTER), { layer: 3, depth: 6_371_000, temperature: 5400, pressure: 360 });
  const depths = [0, 29_999, 30_000, 2_899_999, 2_900_000, 5_149_999, 5_150_000, CENTER];
  assert.deepEqual(
    depths.map((d) => explore(d).layer),
    [0, 0, 1, 1, 2, 2, 3, 3],
  );
  for (const d of depths) assert.deepEqual(explore(d), explore(FINISH - d));
});

test("overdrive lasts two seconds, cannot stack, and freezes with pause", () => {
  const burst = play(active, "boost");
  assert.equal(run(burst, 20).distance, run(active, 20).distance * 3);
  assert.equal(run(burst, 20).boost, 0);
  const mid = run(burst, 8);
  assert.equal(play(mid, "boost"), mid);
  const paused = play(mid, "toggle");
  assert.equal(run(paused, 50), paused);
  assert.deepEqual(play(paused, "toggle"), mid);
});

test("overheating throttles, venting restores speed and has a four second cooldown", () => {
  const hot = run(play(run(play(active, "boost"), 20), "boost"), 20);
  assert.ok(hot.heat >= 90);
  assert.equal(speed(hot), speed({ ...hot, heat: 0 }) / 2);
  assert.equal(play(hot, "boost"), hot);
  const cold = play(hot, "vent");
  assert.equal(cold.heat, hot.heat - 60);
  assert.equal(speed(cold), speed(hot) * 2);
  assert.equal(play(cold, "vent"), cold);
  assert.equal(run(cold, 40).vent, 0);
});

test("upgrades spend credits once, enforce caps and improve distinct rig stats", () => {
  const rich = run(active, 100);
  assert.equal(rich.ore, Math.floor(rich.distance / 12000));
  assert.equal(rich.credits, rich.ore * 3);
  for (const part of parts) {
    assert.equal(play(initial, part), initial);
    const capped = { ...rich, [part]: MAX_LEVEL, credits: 10000 };
    assert.equal(play(capped, part), capped);
    assert.equal(play(rich, part).credits, rich.credits - price(1));
  }
  assert.equal(speed(play(rich, "engine")), 1.5 * speed(rich));
  assert.equal(run(play(rich, "drill"), 3).ore, rich.ore + 2);
  assert.ok(run(play(play(rich, "cooler"), "boost"), 10).heat < run(play(rich, "boost"), 10).heat);
});

test("an unassisted run reaches every stage, stops exactly at the antipode and can restart", () => {
  let state = active;
  const seen = new Set<number>();
  for (let i = 0; i < 4000 && state.running; i++) {
    seen.add(stageAt(state.distance));
    state = play(state, "tick");
  }
  assert.equal(seen.size, 8);
  assert.equal(state.distance, FINISH);
  assert.equal(state.running, false);
  assert.equal(play(state, "toggle"), state);
  assert.equal(play(state, "replay"), initial);
});
