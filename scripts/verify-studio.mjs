const { chromium } = await import(process.env.PLAYWRIGHT_CORE || "playwright-core");
import { parseWav, encodeWav, trimWav } from "../lib/calc/wav.ts";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--mute-audio"] });
console.log(browser.version());
const base = "http://localhost:" + (process.env.PORT || 4310) + "/sanda-tools-hub";
const cases = [
  ["teleprompter-online", "teleprompter-offline-free-alternative", "cueprompt"],
  ["golden-hour-calculator", "photopills-sun-seeker-offline-alternative", "sunarc"],
  ["audio-wav-trimmer", "voice-recorder-wav-trimmer-offline-alternative", "tapecut"],
];
const errors = [];
let count = 0;
try {
  for (const width of [320, 390, 430, 1280])
    for (const lang of ["", "/ko", "/ja"]) {
      const context = await browser.newContext({ viewport: { width, height: 920 }, acceptDownloads: true });
      const page = await context.newPage();
      page.setDefaultTimeout(4500);
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("request", (r) => {
        if (
          !["GET", "HEAD"].includes(r.method()) ||
          r.postDataBuffer() ||
          (!r.url().startsWith(base) && r.url().startsWith("http"))
        )
          errors.push(r.url());
      });
      const panel = page.locator(".panel").first();
      const range = panel.locator("input[type=range]");
      const click = async (index) => panel.locator("button").nth(index).click();
      const change = async (index, n) => {
        await range.nth(index).fill(String(n));
        assert.equal(await range.nth(index).inputValue(), String(n));
      };
      const check = async () => {
        const overflow = await page.evaluate(() =>
          [
            document.documentElement,
            ...document.querySelectorAll(
              ".panel,.table-wrap,.tool-layout,.local-tool,.tool-aside, .answers, .btn,.fields,.row,.page-head",
            ),
          ]
            .filter((el) => el.scrollWidth > el.clientWidth)
            .map((el) => [el.className, el.scrollWidth, el.clientWidth]),
        );
        assert.deepEqual(overflow, [], page.url() + " " + JSON.stringify(overflow));
      };
      for (const [tool, guide, app] of cases)
        for (const kind of ["tools", "alternatives"]) {
          const url = base + lang + "/" + kind + "/" + (kind === "tools" ? tool : guide) + "/";
          console.log(width, url);
          await page.goto(url, { waitUntil: "load" });
          await page.waitForFunction(() => document.readyState === "complete");
          await page.waitForTimeout(200);
          await check();
          assert.ok(
            await page
              .locator(
                'a[href="https://sanda-kr.github.io/homepage/' +
                  (lang === "/ko" ? "" : lang === "/ja" ? "ja/" : "en/") +
                  "apps/" +
                  app +
                  '/"]',
              )
              .count(),
          );
          await context.setOffline(true);
          if (kind === "alternatives") {
            await page.locator("summary").last().click();
            assert.ok(
              await page
                .locator("details")
                .last()
                .evaluate((d) => d.open),
            );
            assert.ok(await page.locator('a[href$="/tools/' + tool + '/"]').count());
          } else {
            if (tool.startsWith("tele")) {
              await panel.locator("textarea").fill("One two three four five six. 안녕하세요 きょう");
              await change(0, 60);
              await change(1, 44);
              assert.match(await panel.locator("output").textContent(), /00:13/);
              await panel.locator("input[type=checkbox]").check();
              await click(0);
              await panel.getByText("ON AIR", { exact: false }).waitFor();
              await page.waitForTimeout(200);
              const transform = () => panel.locator("div[style*=scaleX]").getAttribute("style");
              assert.match(await transform(), /translateY\(-[\d.]+%\) scaleX\(-1\)/);

              await click(0);
              await page.waitForTimeout(80);
              let saved = await transform();
              await page.waitForTimeout(120);
              assert.equal(await transform(), saved);
              await click(0);
              await page.waitForTimeout(150);
              assert.notEqual(await transform(), saved);
              await click(1);
              await panel.locator("textarea").fill("");
              assert.ok(await panel.locator("button").first().isDisabled());
            } else if (tool.startsWith("golden")) {
              const select = panel.locator("select");
              await panel.locator("input[type=date]").fill("2026-06-21");
              for (let i = 0; i < 8; i++) {
                await select.selectOption(String(i));
                assert.doesNotMatch(await panel.innerText(), /NaN|Infinity/);
              }
              assert.match(await panel.innerText(), /00:04 \(\+1\)/);
              await select.selectOption("2");
              assert.match(await panel.innerText(), /05:25/);
              await panel.locator("input[type=time]").fill("");
              assert.equal(await panel.locator(".stat").count(), 0);
              await panel.locator("input[type=time]").fill("12:00");

              await select.selectOption("-1");
              await check();
              const numbers = panel.locator("input[type=number]");
              for (const [i, v] of ["37.5665", "126.978", "9", "2"].entries()) await numbers.nth(i).fill(v);
              assert.match(await panel.innerText(), /05:11/);
              assert.match(await panel.innerText(), /0.569 m/);
              await panel.locator("input[type=time]").fill("00:01");
              assert.equal(await panel.locator(".stat b").last().textContent(), "—");
              await numbers.first().fill("95");
              assert.equal(await panel.locator(".answers").count(), 0);
            } else {
              await panel.locator("canvas").click({ position: { x: 35, y: 70 } });
              assert.ok(Number(await range.first().inputValue()) > 0);
              await click(1);
              await page.waitForTimeout(90);
              await click(1);
              const input = panel.locator("input[type=file]");
              const put = (buffer) =>
                input.setInputFiles({ name: "stereo.wav", mimeType: "audio/wav", buffer });
              await put(Buffer.from("broken"));
              await panel.locator("[role=alert]").waitFor();
              const pcm = {
                channels: 2,
                rate: 16000,
                samples: Int16Array.from({ length: 128000 }, (_, i) =>
                  Math.round(5000 * Math.sin(Math.floor(i / 2) / 8) * (i % 2 ? 1 : -1)),
                ),
              };
              await put(Buffer.from(encodeWav(pcm)));
              await panel.getByText(/16000 Hz/).waitFor();
              for (const [i, v] of [8000, 56000, 120, 240, -6, 1.5].entries()) await change(i, v);

              const label = await panel.locator("button").nth(1).innerText();
              await click(1);
              await page.waitForTimeout(100);
              assert.notEqual(await panel.locator("button").nth(1).innerText(), label);
              await click(1);
              const pending = page.waitForEvent("download");
              await click(2);
              const download = await pending;
              const bytes = await fs.readFile(await download.path());
              const exported = parseWav(
                bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
              );
              assert.deepEqual(
                exported,
                trimWav(pcm, { start: 8000, end: 56000, fadeIn: 120, fadeOut: 240, gain: -6 }),
              );
              await click(0);
              assert.match(await panel.innerText(), /24000 Hz/);
            }
          }
          await check();
          await context.setOffline(false);
          count++;
        }
      await context.close();
    }
  assert.deepEqual(errors, []);
  console.log({ count, errors });
} finally {
  await browser.close();
}
