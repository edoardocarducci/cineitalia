---
id: TECH-TESTING
type: technical
status: active
title: "Testing"
created: 2026-10-17
updated: 2026-10-17
tags: ["technical","testing"]
related: ["NFR-001","OQ-002","CON-001"]
source_paths: ["package.json","src/App.tsx","src/index.css"]
confidence: confirmed
---

# Testing

## Repeatable project commands

- `npm ci --no-audit --no-fund`: installed the existing lockfile, without dependency manifest changes.
- `npm run build`: passed on the integrated project, 2026-10-17. Vite reports the existing large-chunk warning; the bundled schedule remains unchanged.
- `./node_modules/.bin/tsc --noEmit`: passed separately. Vite build alone is not a TypeScript typecheck.
- No project test script or permanent browser-test dependency was added.

## Final integrated-project verification — 2026-10-17

A host-run one-off Playwright/installed Chromium check against the actual project on localhost:5185 passed **35/35 assertions**, with no JavaScript page errors. This is bounded regression evidence, not a comprehensive test suite or accessibility certification.

- Initial film titles/order compared with the bundled data and existing interest sorting.
- Combined Piemonte/Torino/date/original-language results compared with the dataset; reset restores original results.
- Selected original-language filter remains visible when advanced controls are collapsed.
- Four tabs, cinema search result count, cinema-to-programme navigation, save/reload/unsave and original localStorage key checked.
- Detail dialog contains every screening of the selected film; outbound booking URLs/target/rel match the dataset. Escape/focus return and Tab wrapping checked.
- 320px, 390px, 768px and desktop-forced phone mode: inner/root overflow checks, screenshot inspection, complete dialog screening counts and dialog width checks. Phone programme jump and bottom navigation checked.
- Desktop and phone screenshots were independently inspected. Remote posters may remain pending while loading; explicit failure/missing-image fallbacks exist. Fonts and posters still depend on external services.

Earlier isolated-worktree checks additionally exercised time-slot and quick-filter toggles, advanced select options, follow/unfollow, geography browsing and both phone URL forms. Final acceptance rests on inspected source, snapshots and the host's integrated-project check rather than those earlier claims alone.

## Preservation evidence

Compared against the untouched initial snapshot: application state, filter/sort computations, persistence effects, handlers and refresh implementation are text-identical after newline normalization. Spotlight-selection logic is unchanged. Data files, types, server, scrapers, package manifests and lockfile are byte-identical. Presentation code and dialog keyboard management changed; month text on showtime chips now displays the record's actual month.

## Not validated

No scrapers, refresh POST, live booking navigation, real venue-schedule validation, physical-device testing or screen-reader audit was performed. Followed-director persistence has the same source contract; not every combination was re-executed in the final browser run. See [open questions](../requirements/open-questions.md) and [design review](./design-review.md).
