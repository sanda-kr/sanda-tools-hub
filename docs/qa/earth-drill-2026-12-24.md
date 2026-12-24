# Earth drill simulator review

2026-12-24 KST · gpt-6.3-astra (high) · `feat/tools-hub-45tools-coredrill-20261224`
Tested source `6a6901f441079343dd97eddf1a202dc2e37c4714` on base `92da417`. The companion app reference was CoreDrill `5e95866`.

## Scope

The browser game times one run through eight arcade stages. Auto-drill earns ore and credits. The player can trade heat for speed, vent heat, upgrade three parts, pause, reach the antipode and replay. The independent slider shows a simplified four-layer cross section ([NASA Earth Facts](https://science.nasa.gov/earth/facts/)). The comparison explains the pre-release app’s separate ore exchange and JSON saves. No browser run is transferred.

The widget uses an original SVG shaft, steel surfaces, amber thrust and blue cooling controls. It uses the hub’s installed lucide-react icons (ISC, package license in `node_modules/lucide-react/LICENSE`). No additional assets, dependencies or common mobile starter were added.

## Results

| Coverage | Evidence |
| --- | --- |
| Static export | Node 24.23.0, 189 passing tests, typecheck and production build passed with base path `/sanda-tools-hub`. 246 pages, 246 parsed JSON-LD blocks, 8,451 internal link checks, no failures. Existing 44 tools, 34 guides and 58 app entries unchanged. |
| Layout | Headless Chrome 159.0.8154.113 on macOS. EN, KO and JA at 320, 390, 430 and 1280 px. 36 directory, guide and tool checks without horizontal overflow. Also checked the running tool at 125% root font size at 320 px. |
| Offline controls | `scripts/verify-drill.mjs` ran 12 sessions with networking disabled after page load. Zero gameplay requests or page errors. Start, boost, vent, pause, buy all three upgrades, inspect five positions without moving the drill, resume. The EN desktop run advanced the browser clock through the finish and replayed from zero. |
| Accessibility | Seven game controls measured at least 48 × 48 CSS px. Fourteen text/background pairs measured at least 6.09:1. KO keyboard check at 320 px with reduced motion used Enter, Space, End and Home. SANDA Anti-Slop checker on the two new widget TSX files reported 0 floor failures and 0 advisories. |
| Links | Three localized corporate CoreDrill URLs returned HTTP 200 with localized titles and links to the simulator. |

The preview required an initial page load. Reloading clears progress. Native devices, OS font scaling, screen readers and the deployed hub were outside this review. The coordinator owns merge and publication.
