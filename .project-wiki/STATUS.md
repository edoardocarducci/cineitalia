# Project Status

Last updated: 2026-12-22

## Current delivery

- Bug-fix and reliability pass applied across `vite.config.ts`, `server.mjs`, `src/App.tsx`, and `src/index.css` while preserving the warm-paper/ink/vermilion editorial design system and four-tab navigation.
- Fixed Windows junction production build error in `vite.config.ts` (`root` resolved via `fs.realpathSync`) and added dev `/api` proxy to `http://localhost:4173`.
- Hardened `server.mjs` with static path traversal protection (`403`/`400`), missing-build/file error handling, `Cache-Control: no-store` on `/api/*`, `inFlightRefresh` concurrency guard, full `data` payload on `POST /api/refresh`, and CORS restricted to `localhost`/loopback/private LAN origins (replacing wildcard `*`).
- Made Windows launchers (`launch-cineitalia.ps1`, `launch-cineitalia.vbs`, `launch-cinetorino.vbs`) portable via script-relative paths (`$PSScriptRoot` / `WScript.ScriptFullName`), automatic `npm run build` fallback when `dist/index.html` is absent, and `D:\Temp` log fallback.
- Refreshed bundled schedules via `npm run scrape` on 2026-12-22 (20 regions, 139 cities, 324 cinemas, 229 movies, 20,414 screenings covering `2026-12-22` to `2027-01-01`).
- Verification on 2026-12-22: `npx tsc --noEmit` (exit 0), `npm run build` (exit 0), live `server.mjs` check on port 4199 confirmed `GET /` (200), `GET /api/status` (200, `isStale: false`), `GET /api/palinsesto` (200, `Cache-Control: no-store`, 229 movies, 324 cinemas), localhost CORS allowed vs external origin blocked, and path traversal blocked (`403`).

## Project memory

Canonical schema 1.6.1 initialized and semantically populated. [Initial scan](./implementation/scans/scan-20261017.md) records the historical baseline; subsequent updates record the integrated editorial design, the 2026-12-16 bug-fix pass, and the 2026-12-22 release hardening pass.

## Open alerts and questions

- [ALERT-20261017-001](./alerts/ALERT-20261017-001.md) (refresh response mismatch): resolved in `server.mjs` and `src/App.tsx`.
- [ALERT-20261017-002](./alerts/ALERT-20261017-002.md) (screening provenance/fallback regional dates): still open; documented transparently in `README.md`.
- [OQ-001](./requirements/open-questions.md#oq-001), refresh contract: resolved in implementation.
- [OQ-002](./requirements/open-questions.md#oq-002), accessibility acceptance: partially resolved by keyboard/label/touch improvements; formal screen-reader/WCAG certification still unavailable.
- [OQ-003](./requirements/open-questions.md#oq-003), verified schedules for non-metropolitan venues: still open.

## Remaining limits

Browser E2E run on the updated UI, physical-device test, and formal WCAG/screen-reader certification remain pending. Bundled regional fallback schedule provenance (`ALERT-20261017-002`) remains open and is disclosed in `README.md`.
