# Code Traceability Map

Last updated: 2026-10-17

| Wiki record | Repository source paths | What to open |
| --- | --- | --- |
| [Architecture](../technical/architecture.md) | src/main.tsx, src/App.tsx, server.mjs, scripts/ | System flow, boundaries |
| [UI module](../technical/modules/ui.md) | src/App.tsx, src/index.css, tailwind.config.js | Four-tab UI, state, filters, storage and modal |
| [Design review](../technical/design-review.md) | src/App.tsx, src/index.css, index.html, tailwind.config.js, public/favicon.svg, public/manifest.webmanifest | Baseline, research, integrated visual system and preservation boundary |
| [Data schema](../technical/data/palinsesto.md) | src/types.ts, src/data/italia-palinsesto.json, src/data/torino-palinsesto.json | Types, provenance and date risks |
| [Live API](../technical/api/live-endpoints.md) | server.mjs, src/App.tsx | Contract mismatch and endpoint behavior |
| [Scraper module](../technical/modules/scraping.md) | scripts/scrape-italia.mjs, scripts/scrape-torino.mjs | Aggregation and uncertainty |
| [Testing](../technical/testing.md) | package.json, src/App.tsx, src/index.css | Build/typecheck, final browser assertions, source-preservation evidence and coverage gaps |
| [Deployment](../technical/deployment.md) | README.md, package.json, vite.config.ts | Local startup and build roles |
| [Initial scan](../implementation/scans/scan-20261017.md) | README.md, src/, scripts/, server.mjs | Confirmed/inferred/unknown findings |

This semantic map routes to current evidence; it is not independent proof of live schedules or exhaustive regression coverage.
