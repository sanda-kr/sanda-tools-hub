import assert from "node:assert/strict";
import { appPageUrl, localePath, LOCALES } from "../lib/site.ts";
const { chromium } = await import(process.env.PLAYWRIGHT_CORE || "playwright-core");
const browser = await chromium.launch({ channel: "chrome", headless: true });
const base = "http://localhost:" + (process.env.PORT || 4310) + "/sanda-tools-hub";
const tool = "/tools/earth-drill-simulator/";
const guide = "/alternatives/offline-digging-drill-game-no-forced-ads/";
const issues = [];
let pages = 0,
  runs = 0;
try {
  console.log("Chrome", browser.version());
  for (const width of [320, 1280, 390, 430])
    for (const locale of LOCALES) {
      const context = await browser.newContext({ viewport: { width, height: 940 } });
      const page = await context.newPage();
      const finish = width === 1280 && locale === "en";
      if (finish) await page.clock.install();
      page.setDefaultTimeout(6500);
      page.on("pageerror", (e) => issues.push(e.message));
      let offline = false;
      page.on("request", (r) => {
        if (offline || !r.url().startsWith(base) || !["GET", "HEAD"].includes(r.method()))
          issues.push([offline, r.method(), r.url()]);
      });
      const check = async () => {
        const overflow = await page.evaluate(() =>
          [
            document.documentElement,
            ...document.querySelectorAll(
              ".panel,.table-wrap,.tool-layout,.page-head,.cta,.btn,[data-rig], [data-rig] :is(button,dl,dd,strong)",
            ),
          ]
            .filter((e) => e.clientWidth && e.scrollWidth > e.clientWidth + 1)
            .map((e) => [e.className, e.scrollWidth, e.clientWidth]),
        );
        assert.deepEqual(overflow, [], page.url() + " " + width + " " + JSON.stringify(overflow));
      };
      const rig = page.locator("[data-rig]");
      const action = (name) => rig.locator('[data-action="' + name + '"]');
      const metric = async (name) => Number(await rig.getAttribute("data-" + name));
      const click = async (name) => action(name).click();
      for (const path of ["/apps/", guide, tool]) {
        console.log(width, locale, path);
        await page.goto(base + localePath(locale, path), { waitUntil: "networkidle" });
        assert.ok(await page.locator('a[href="' + appPageUrl(locale, "coredrill") + '"]').count());
        if (path !== tool)
          assert.ok(
            await page.locator('a[href="' + new URL(base).pathname + localePath(locale, tool) + '"]').count(),
          );
        await check();
        pages++;
      }
      assert.ok(
        await page
          .locator("[data-rig] button, #earth-distance")
          .evaluateAll(
            (controls) =>
              controls.length === 7 && controls.every((c) => c.offsetHeight >= 48 && c.offsetWidth >= 48),
          ),
      );
      await context.setOffline(true);
      offline = true;
      assert.equal(await metric("distance"), 0);
      await click("toggle");
      await click("boost");
      await page.waitForFunction(() => Number(document.querySelector("[data-rig]").dataset.heat) >= 14);
      await click("vent");
      assert.ok((await metric("heat")) < 14);
      await page.waitForFunction(() => Number(document.querySelector("[data-rig]").dataset.credits) >= 18);
      await click("toggle");
      const distance = await metric("distance");
      const credits = await metric("credits");
      assert.ok(distance > 50000);
      for (const name of ["drill", "engine", "cooler"]) {
        await click(name);
        assert.equal(await action(name).getAttribute("data-level"), "2");
      }
      assert.equal(await metric("credits"), credits - 18);
      const slider = page.locator("#earth-distance");
      for (const km of [0, 100, 3000, 6371, 12742]) {
        await slider.fill(String(km));
        assert.equal(await slider.inputValue(), String(km));
        assert.ok((await slider.getAttribute("aria-valuetext")).startsWith(km.toLocaleString("en-US") + " "));
      }
      assert.equal(await metric("distance"), distance);
      await check();
      await click("toggle");
      await page.waitForFunction(
        (d) => Number(document.querySelector("[data-rig]").dataset.distance) > d,
        distance,
      );
      await check();
      if (process.env.CAPTURE_DIR) {
        await rig.evaluate((el) => el.scrollIntoView({ block: "center" }));
        await rig.screenshot({ path: process.env.CAPTURE_DIR + "/rig-" + locale + "-" + width + ".png" });
      }
      if (width === 320) {
        await page.addStyleTag({ content: "html{font-size:125%}" });
        await check();
      }
      if (finish) {
        // Advance the page clock through the remaining auto-drill ticks.
        await page.clock.runFor(220_000);
        assert.equal(await metric("distance"), 12_742_000);
        assert.equal(await action("toggle").innerText(), "Play again");
        await check();
        await click("toggle");
        assert.equal(await metric("distance"), 0);
        assert.equal(await metric("credits"), 0);
      }
      runs++;
      await context.close();
    }
  assert.deepEqual(issues, []);
  console.log(
    pages + " page checks, " + runs + " offline runs, no overflow, script errors or gameplay requests",
  );
} finally {
  await browser.close();
}
