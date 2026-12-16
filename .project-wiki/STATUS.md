# Project Status

Last updated: 2026-12-16

## Current delivery

- Bug-fix and reliability pass applied across `vite.config.ts`, `server.mjs`, `src/App.tsx`, and `src/index.css` while preserving the warm-paper/ink/vermilion editorial design system and four-tab navigation.
- Fixed Windows junction production build error in `vite.config.ts` (`root` resolved via `fs.realpathSync`) and added dev `/api` proxy to `http://localhost:4173`.
- Hardened `server.mjs` with static path traversal protection (`403`/`400`), missing-build/file error handling, `Cache-Control: no-store` on `/api/*`, `inFlightRefresh` concurrency guard, and full `data` payload on `POST /api/refresh`.
- Fixed `src/App.tsx` runtime and UX bugs: dynamic `Oggi` / `Domani` / year-aware date formatting (replacing hardcoded October 2026 `DATE_LABELS`), `handleLiveRefresh` payload validation + fallback + dismissible status banner, auto-reset of stale dependent filters on territory change, neighborhood (`Quartiere / zona`) filter selector, filter-consistent `spotlightMovies`, filtered `V.O.S.` and `isRestored` matching, accurate `savedMovies` and `filteredCinemas` counts/empty states, safe external URL guards on booking/cinema/trailer links, modal scroll lock, modal schedule filter toggle (`Filtri attivi` vs `Tutti in Italia`), normalized co-director follow toggling, and top scroll reset on tab change.
- Verification after code edits: `.\node_modules\.bin\tsc --noEmit` passed (exit 0), `npm run build` passed (exit 0), and live `server.mjs` checks on port 4199 verified `GET /` (200), `GET /mobile` (200), `GET /api/palinsesto` (200, `Cache-Control: no-store`, 152 movies, 319 cinemas), traversal blocks (`403`), and malformed URI (`400`).

## Project memory

Canonical schema 1.6.1 initialized and semantically populated. [Initial scan](./implementation/scans/scan-20261017.md) records the historical baseline; subsequent updates record the integrated editorial design and the 2026-12-16 bug-fix pass.

## Open alerts and questions

- [ALERT-20261017-001](./alerts/ALERT-20261017-001.md) (refresh response mismatch): resolved in `server.mjs` and `src/App.tsx` (`POST /api/refresh` live execution remains unverified against external sites).
- [ALERT-20261017-002](./alerts/ALERT-20261017-002.md) (screening provenance/generated dates): still open.
- [OQ-001](./requirements/open-questions.md#oq-001), refresh contract: resolved in implementation by returning `data` alongside summary fields and validating/falling back on the client (wiki question record pending sync).
- [OQ-002](./requirements/open-questions.md#oq-002), accessibility acceptance: partially resolved by keyboard/label/touch improvements and browser checks; screen-reader/contrast certification still unavailable.
- [OQ-003](./requirements/open-questions.md#oq-003), verified schedules: still open.

## Remaining limits

No live scraping (`POST /api/refresh` or `npm run scrape`), browser E2E run on the updated UI, physical-device test, or formal WCAG/screen-reader certification was executed in this pass. Security review of `Access-Control-Allow-Origin: *` and bundled dataset provenance (`ALERT-20261017-002`) remain open.
