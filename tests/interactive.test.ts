import test from "node:test";
import assert from "node:assert/strict";
import { caffeine } from "../lib/calc/caffeine.ts";
import { brew } from "../lib/calc/brew.ts";
import { pack, type Gear } from "../lib/calc/pack.ts";
import { debt } from "../lib/calc/debt.ts";
import { billing } from "../lib/calc/billing.ts";
import { baking } from "../lib/calc/baking.ts";
import { inspectLink } from "../lib/calc/links.ts";
import { games, sensitivity } from "../lib/calc/sensitivity.ts";
import { APPS } from "../lib/apps.ts";
import { TOOLS } from "../lib/tools.ts";
import { GUIDES } from "../lib/alternatives.ts";
import { appPageUrl } from "../lib/site.ts";

const near = (n: number, expected: number) => assert.ok(Math.abs(n - expected) < 1e-7, n + " != " + expected);
const drink = { time: "18:18", mg: 120, ml: 300 };
test("caffeine halves in 342 minutes across midnight", () =>
  near(caffeine([drink], "00:00", 60)!.remaining, 60));
test("caffeine superposes two doses including one at bedtime", () => {
  const r = caffeine([drink, { ...drink, time: "00:00", mg: 40 }], "00:00", 60)!;
  near(r.remaining, 100);
  assert.deepEqual(r.curve.slice(-2), [
    { at: 1440, mg: 60 },
    { at: 1440, mg: 100 },
  ]);
});
test("a simultaneous pair produces a single vertical jump", () => {
  const r = caffeine([drink, drink], "00:00", 60)!;
  assert.deepEqual(
    r.curve.filter((p) => p.at === 1098).map((p) => p.mg),
    [0, 240],
  );
});
test("hydration counts water with no caffeine and both adjustments", () => {
  const r = caffeine([{ ...drink, mg: 0 }], "22:00", 60, 300, 400)!;
  assert.deepEqual([r.goal, r.shortfall, r.intake, r.remaining], [2500, 2200, 300, 0]);
});
test("hydration goal cannot leave a negative shortfall", () =>
  assert.equal(caffeine([{ ...drink, ml: 2000 }], "20:00", 60)!.shortfall, 0));
test("invalid drink times, weight and dose fail closed", () => {
  for (const time of ["", "24:00", "11:60"]) assert.equal(caffeine([{ ...drink, time }], "22:00", 70), null);
  assert.equal(caffeine([drink], "23:00", NaN), null);
  assert.equal(caffeine([{ ...drink, mg: -1 }], "23:00", 70), null);
});

test("V60 pours add up to target liquid", () => {
  const r = brew("V60", "coffee", 18, 16)!;
  assert.equal(r.liquid, 288);
  assert.equal(r.pours.at(-1)?.total, 288);
  near(
    r.pours.reduce((s, p) => s + p.add, 0),
    288,
  );
});
test("AeroPress reverse calculation", () => assert.equal(brew("AeroPress", "liquid", 240, 12)?.coffee, 20));
test("espresso recipe has a single shot yield", () =>
  assert.deepEqual(brew("Espresso", "coffee", 18, 2)?.pours, [{ total: 36, add: 36 }]));
test("coffee rejects a zero ratio or empty dose", () => {
  assert.equal(brew("V60", "liquid", 100, 0), null);
  assert.equal(brew("V60", "coffee", NaN, 15), null);
});

const gear: Gear = { weight: 1000, unit: "g", kind: "base", qty: 1 };
test("pack weight excludes worn items and base excludes food", () => {
  const r = pack([gear, { ...gear, kind: "worn", weight: 600 }, { ...gear, kind: "consumable", qty: 2 }])!;
  assert.deepEqual([r.base, r.pack, r.all, r.grade], [1000, 3000, 3600, "SUL"]);
});
test("16 oz equals 1 lb", () =>
  near(pack([{ ...gear, weight: 16, unit: "oz" }])!.base, pack([{ ...gear, weight: 1, unit: "lb" }])!.base));
test("PackGram uses unrounded metric grade boundaries", () => {
  assert.deepEqual(
    [2299, 2300, 4499.99, 4500, 8999, 9000].map((weight) => pack([{ ...gear, weight }])!.grade),
    ["SUL", "UL", "UL", "light", "light", "standard"],
  );
});
test("pack quantities must be positive integers", () => assert.equal(pack([{ ...gear, qty: 1.5 }]), null));

const loan = { balance: 100, apr: 0, minimum: 25 };
test("zero interest loan ends exactly on the fourth payment", () =>
  assert.deepEqual(debt([loan], 0)?.snowball, { months: 4, interest: 0, paid: [4] }));
test("loan interest is posted before the first payment", () =>
  assert.equal(debt([{ ...loan, apr: 12 }], 76)?.avalanche.interest, 1));
test("unused minimum rolls to the second balance in the same month", () => {
  const r = debt(
    [
      { ...loan, balance: 10 },
      { ...loan, balance: 90 },
    ],
    0,
  )!;
  assert.deepEqual(r.snowball.paid, [1, 2]);
  assert.equal(r.budget, 50);
});
test("prioritizing high APR reduces cost on a known pair", () => {
  const r = debt(
    [
      { balance: 50, apr: 0, minimum: 10 },
      { balance: 100, apr: 12, minimum: 10 },
    ],
    40,
  )!;
  // Snowball interest by month: 1.00 + 0.91 + 0.32. Avalanche: 1.00 + 0.51 + 0.02.
  assert.deepEqual(r.snowball, { months: 3, interest: 2.23, paid: [1, 3] });
  assert.deepEqual(r.avalanche, { months: 3, interest: 1.53, paid: [3, 3] });
  near(r.difference, 0.70);
});
test("identical loan priorities give zero savings", () =>
  assert.equal(debt([loan, { ...loan, balance: 250 }], 15)?.difference, 0));
test("non-amortizing debt does not return a false payoff", () =>
  assert.equal(debt([{ balance: 1000, minimum: 10, apr: 12 }], 0), null));
test("debt rejects empty and invalid entries", () => {
  assert.equal(debt([], 10), null);
  assert.equal(debt([loan, { ...loan, apr: -1 }], 0), null);
});

const entry = { minutes: 7, breaks: 0, rate: 60, multiplier: 1 };
test("time rounds up at all four supported increments", () =>
  assert.deepEqual(
    [1, 5, 6, 15].map((n) => billing([entry], n)?.billed),
    [7, 10, 12, 15],
  ));
test("breaks come before rounding and exact boundaries stay fixed", () =>
  assert.equal(billing([{ ...entry, breaks: 1 }], 6)?.billed, 6));
test("separate 7-minute sessions are rounded individually", () =>
  assert.equal(billing([entry, entry], 6)?.billed, 24));
test("multiply overtime and sum mixed hourly rates", () =>
  assert.equal(billing([entry, { ...entry, rate: 120, multiplier: 1.5 }], 6)?.total, 48));
test("whole-unit currencies round each line before summing", () =>
  assert.equal(
    billing(
      [
        { ...entry, rate: 63 },
        { ...entry, rate: 63 },
      ],
      15,
      0,
    )?.total,
    32,
  ));
test("bill a fractional minute up to the next minute", () =>
  assert.equal(billing([{ ...entry, minutes: 7.01 }], 1)?.billed, 8));
test("reject breaks longer than elapsed time", () =>
  assert.equal(billing([{ ...entry, breaks: 8 }], 15), null));

const dough = [500, 350, 100, 10];
test("a 100% starter contributes equal water and flour", () => {
  const r = baking(dough, 100, 1)!;
  assert.equal(r.totalFlour, 550);
  assert.equal(r.totalWater, 400);
  near(r.hydration, (400 / 550) * 100);
  near(r.percent[3], (10 / 550) * 100);
});
test("a stiff starter changes true hydration", () =>
  near(baking([500, 350, 150], 50, 1)!.hydration, (400 / 600) * 100));
test("scale from flour on hand", () => {
  const r = baking(dough, 100, 350, 0)!;
  near(r.factor, 0.7);
  near(r.dough, 672);
});
test("doubling keeps baker percentages fixed", () =>
  assert.deepEqual(baking(dough, 100, 2)?.percent, baking(dough, 100, 1)?.percent));
test("no starter reduces to ordinary hydration", () => near(baking([500, 350, 0], 100, 2)!.hydration, 70));
test("cannot scale from a zero anchor", () => assert.equal(baking([500, 350, 0], 100, 5, 2), null));

test("mixed Cyrillic and Latin are flagged in Unicode or ASCII", () => {
  for (const host of ["аpple.example", "xn--pple-43d.example"]) {
    const r = inspectLink("https://" + host)!;
    assert.equal(r.unicode, "аpple.example");
    assert.equal(r.ascii, "xn--pple-43d.example");
    assert.ok(r.flags.lookalike);
  }
});
test("internationalized hostname alone is distinct from mixed scripts", () => {
  const r = inspectLink("https://例え.テスト/")!;
  assert.ok(r.flags.idn);
  assert.equal(r.flags.lookalike, false);
});
test("strip encoded, duplicate and mixed case tracker names, keep raw query bytes", () => {
  const r = inspectLink(
    "https://example.org/p?%75tm_medium=a&x=a%20b&FBCLID=A&fbclid=b&x=+&keep#utm_source",
  )!;
  assert.equal(r.clean, "https://example.org/p?x=a%20b&x=+&keep#utm_source");
  assert.equal(r.removed.length, 3);
});
test("more than 60 supported tracker keys are removed", () => {
  const keys =
    "fbclid gclid dclid gbraid wbraid msclkid twclid ttclid yclid igshid igsh mid mc_cid mc_eid si ref ref_src ref_url spm srsltid gad_source gad_campaignid gclsrc _gl _ga _gac _gid _hsenc _hsmi __hstc __hssc __hsfp hsctatracking mkt_tok vero_id vero_conv _branch_match_id _branch_referrer action_object_map action_type_map action_ref_map cmpid campaign_id ad_id adgroupid adset_id adid clickid affiliate_id aff_id affiliateid partner_id rb_clickid epik irclickid scid s_cid ncid mbid wickedid oly_anon_id oly_enc_id".split(
      " ",
    );
  assert.ok(new Set(keys).size > 60);
  assert.equal(inspectLink("https://example.org/?" + keys.join("=1&") + "=1")?.clean, "https://example.org/");
});
test("embedded credentials disappear and the real address remains visible", () => {
  const r = inspectLink("http://name:pass@127.0.0.1:8080/")!;
  assert.ok(r.flags.user && r.flags.ip && r.flags.port && r.flags.http);
  assert.equal(r.clean, "http://127.0.0.1:8080/");
});
test("reject executable, relative and malformed links", () => {
  for (const input of [
    "javascript:alert(1)",
    "data:text/plain,x",
    "/test",
    "https://",
    "https:///path",
    "https://a b",
  ])
    assert.equal(inspectLink(input), null);
});

test("same eDPI does not imply identical yaw", () => {
  const r = sensitivity("Valorant", "CS2", 800, "sens", 0.35)!;
  near(r.edpi, 280);
  near(r.target, (0.35 * 0.07) / 0.022);
  near(r.cm, 914.4 / (280 * 0.07));
});
test("all ten games round trip through cm/360", () => {
  assert.equal(new Set(games).size, 10);
  for (const game of games) {
    const s = game === "PUBG PC" ? 50 : 2;
    const r = sensitivity(game, "CS2", 800, "sens", s)!;
    near(sensitivity("CS2", game, 800, "cm", r.cm)!.target, s);
    near(sensitivity(game, "CS2", 800, "edpi", r.edpi)!.cm, r.cm);
  }
});
test("doubling DPI halves turn distance", () =>
  near(
    sensitivity("CS2", "Fortnite", 800, "sens", 1)!.cm,
    2 * sensitivity("CS2", "Fortnite", 1600, "sens", 1)!.cm,
  ));
test("PUBG honors FOV and sensitivity bounds", () => {
  assert.equal(sensitivity("PUBG PC", "CS2", 800, "sens", 101), null);
  assert.equal(sensitivity("CS2", "PUBG PC", 800, "sens", 1, 79), null);
  assert.ok(sensitivity("PUBG PC", "CS2", 800, "sens", 100, 103));
});
test("reject zero DPI and invalid sensitivity", () => {
  assert.equal(sensitivity("CS2", "Valorant", 0, "sens", 1), null);
  assert.equal(sensitivity("CS2", "Valorant", 800, "cm", NaN), null);
});
test("hub has 50 unique apps, 36 unique calculators and 26 unique guides", () => {
  assert.deepEqual(
    [APPS, TOOLS, GUIDES].map((items) => new Set(items.map((i) => i.slug)).size),
    [50, 36, 26],
  );
  for (const app of APPS) {
    if (app.tool) assert.ok(TOOLS.some((t) => t.slug === app.tool));
    for (const lang of ["ko", "ja", "en"] as const)
      assert.equal(
        appPageUrl(lang, app.slug),
        "https://sanda-kr.github.io/homepage/" + (lang === "ko" ? "" : lang + "/") + "apps/" + app.slug + "/",
      );
  }
});
