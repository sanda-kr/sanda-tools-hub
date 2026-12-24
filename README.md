# SANDA Free Tools (sanda-tools-hub)

Free browser calculators in English, Korean and Japanese that run with no sign-up. Each tool links to the related offline SANDA app on the corporate website.

Production: https://sanda-kr.github.io/sanda-tools-hub/ (GitHub Pages).

## What is here

- 45 tools × 3 languages (`/tools/[slug]/`, `/ko/tools/[slug]/`, `/ja/tools/[slug]/`). The calculation logic lives in `lib/calc/*.ts` and runs locally. Code 128, EAN-13 and QR use the bundled MIT-licensed @bwip-js/generic SVG encoder. See public/bwip-js-LICENSE.txt. URL host decoding uses the bundled MIT-licensed punycode.js (public/punycode-LICENSE.txt). Size references follow SANDA UnitCraft 6e21476.
- 35 offline-app comparison guides × 3 languages (`/alternatives/[slug]/`). They state only verified facts about SANDA apps and link plan examples to vendor and storefront sources. The corporate homepage uses Korean at the root, English under /en/ and Japanese under /ja/.
- Hub and 59-app directory pages per language, for 246 pages total. Every page has its own title, description, canonical, `hreflang` (`en`, `ko`, `ja`, `x-default`), OpenGraph and JSON-LD.
- `public/llms.txt` and `public/llms-full.txt` are generated from the same data by `scripts/gen-llms.ts`, which runs on `prebuild`. `app/robots.ts` explicitly allows AI crawlers. `app/sitemap.ts` lists every route with its alternates.

Content sources: `lib/tools.ts`, `lib/alternatives.ts`, `lib/apps.ts`, `lib/ui.ts`. App status text must stay honest: never describe a pre-release app as available in an app store.

## Commands (Node 24)

```sh
npm ci
npm test                                         # calculator unit tests
npm run typecheck                                # next typegen && tsc --noEmit
NEXT_PUBLIC_BASE_PATH=/sanda-tools-hub npm run build
NEXT_PUBLIC_BASE_PATH=/sanda-tools-hub npm run verify:static
npm run preview                                  # http://localhost:4310/sanda-tools-hub/
```

## Studio tools and browser checks

The prompter uses CuePrompt's reading units (source `a5f6e71`). Timing is approximate, especially for kanji. The calculator uses SunArc's NOAA equations (`d5b5691`), IANA city time zones and a user-supplied UTC offset for custom coordinates. The WAV editor accepts up to 32 MiB of 8–96 kHz mono or stereo 16-bit PCM (format 1). It writes a separate file without metadata. Playback speed only affects preview.

With the preview running, use `node scripts/verify-studio.mjs` in another terminal with Chrome and `playwright-core` available. Set `PLAYWRIGHT_CORE` to an absolute path to its `index.mjs` if it is installed elsewhere. The script checks all three tools and comparison guides in EN, KO and JA at 320, 390, 430 and 1280 px, disconnects after page load and compares a downloaded WAV with the expected samples.

## Earth drill simulator

Once loaded, the drill runs in the current tab without network access. Reloading resets the run. Its eight arcade stages are separate from the explorer's simplified four-layer model ([NASA Earth Facts](https://science.nasa.gov/earth/facts/)). The temperature and pressure curves are illustrative. The guide describes the separate CoreDrill pre-release build (`5e95866`, engine, Settings and commerce policy).

With the preview running, use `node scripts/verify-drill.mjs` with the Chrome and Playwright setup above. It checks the directory, comparison and simulator in all three languages at 320, 390, 430 and 1280 px. After load it disconnects the browser, rejects any gameplay request, exercises the controls and advances the clock in one run to verify breakthrough and replay. Set `CAPTURE_DIR` to an existing directory for optional screenshots.

## Deployment

The coordinator publishes the verified static export to the `gh-pages` branch.
