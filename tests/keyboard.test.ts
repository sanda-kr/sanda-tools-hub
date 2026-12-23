import test from "node:test";
import assert from "node:assert/strict";
import { switches, synthesize, typingSpeed, type SwitchId } from "../lib/calc/keyboard.ts";
import { appBySlug } from "../lib/apps.ts";
import { toolBySlug } from "../lib/tools.ts";
import { guideBySlug } from "../lib/alternatives.ts";

const ids = Object.keys(switches) as SwitchId[];
const energy = (a: Float32Array) => a.reduce((sum, x) => sum + x * x, 0);

test("all eight switch profiles produce distinct, bounded audio at common output rates", () => {
  assert.deepEqual(ids.map(id => switches[id].name), [
    "Creamy Thock", "Crisp Blue", "Tactile Brown", "Silent Red", "Heavy Black",
    "Topre 45g", "Vintage Typewriter", "Crystal Glass",
  ]);
  for (const rate of [44100, 48000]) {
    const sounds = ids.map(id => synthesize(id, rate));
    assert.equal(new Set(sounds.map(x => energy(x.slice(0, 500)))).size, 8);
    for (const x of sounds) {
      assert.ok(x.every(sample => Math.abs(sample) <= 1));
      assert.ok(energy(x) > 0);
      assert.ok(energy(x.slice(-100)) < .001);
    }
  }
});

test("Silent Red is quieter than Creamy Thock and glass has a longer decay", () => {
  const cream = synthesize("cream", 48000);
  assert.ok(energy(synthesize("red", 48000)) < energy(cream));
  assert.ok(energy(synthesize("glass", 48000).slice(4800)) > energy(cream.slice(4800)));
});

test("only Vintage Typewriter adds the delayed Enter bell", () => {
  for (const id of ids) {
    const normal = synthesize(id, 48000);
    const enter = synthesize(id, 48000, true);
    if (id !== "vintage") assert.deepEqual(enter, normal);
    else {
      assert.deepEqual(enter.slice(0, 2400), normal.slice(0, 2400));
      assert.ok(energy(enter.slice(14400)) > 0);
    }
  }
});

test("speed starts after one second, includes spaces and uses unrounded CPM", () => {
  for (const time of [-1, 0, 999, NaN, Infinity]) assert.deepEqual(typingSpeed("a", time), { wpm: 0, cpm: 0 });
  assert.deepEqual(typingSpeed("abc d", 30000), { wpm: 2, cpm: 10 });
  assert.deepEqual(typingSpeed("abc", 1000), { wpm: 36, cpm: 180 });
  assert.deepEqual(typingSpeed("ab", 16000), { wpm: 2, cpm: 8 });
  assert.deepEqual(typingSpeed("", 5000), { wpm: 0, cpm: 0 });
});

test("speed counts composed Korean and Japanese characters", () => {
  for (const input of ["한글 입력", "かなの入力", "한글 입력"]) {
    assert.deepEqual(typingSpeed(input, 60000), { wpm: 1, cpm: 5 });
  }
});

test("KeyThock links to the same live tool as the offline keyboard comparison", () => {
  const app = appBySlug("keythock");
  const guide = guideBySlug("sokey-wordboard-offline-mechanical-keyboard-alternative")!;
  assert.equal(app.identifier, "kr.sanda.keythock");
  assert.equal(guide.app, app.slug);
  assert.equal(guide.tool, app.tool);
  assert.deepEqual(toolBySlug(app.tool!)?.apps, [app.slug]);
});
