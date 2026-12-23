# SANDA Free Tools (sanda-tools-hub)

Free browser calculators in English, Korean and Japanese that run with no sign-up. Each tool links to the related offline SANDA app on the corporate website.

Production: https://sanda-kr.github.io/sanda-tools-hub/ (GitHub Pages).

## What is here

- 41 tools × 3 languages (`/tools/[slug]/`, `/ko/tools/[slug]/`, `/ja/tools/[slug]/`). The calculation logic lives in `lib/calc/*.ts` and runs locally. Code 128, EAN-13 and QR use the bundled MIT-licensed @bwip-js/generic SVG encoder. See public/bwip-js-LICENSE.txt. URL host decoding uses the bundled MIT-licensed punycode.js (public/punycode-LICENSE.txt). Size references follow SANDA UnitCraft 6e21476.
- 31 offline-app comparison guides × 3 languages (`/alternatives/[slug]/`). They state only verified facts about SANDA apps and link plan examples to vendor and storefront sources. The corporate homepage uses Korean at the root, English under /en/ and Japanese under /ja/.
- Hub and 55-app directory pages per language, for 222 pages total. Every page has its own title, description, canonical, `hreflang` (`en`, `ko`, `ja`, `x-default`), OpenGraph and JSON-LD.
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

## Deployment

The coordinator publishes the verified static export to the `gh-pages` branch.
