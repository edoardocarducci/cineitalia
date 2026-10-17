---
id: TECH-CODEBASE-MAP
type: technical
status: active
title: "Codebase map"
created: 2026-10-17
updated: 2026-10-17
tags: ["technical","codebase"]
related: ["TECH-ARCHITECTURE","MOD-001","MOD-002","API-001","DATA-001"]
source_paths: ["README.md","package.json","src/","scripts/","server.mjs"]
confidence: confirmed
---

# Codebase Map

## Project entrypoints

| Path | Role |
| --- | --- |
| README.md | Stated product capabilities and local startup instructions |
| package.json | npm run dev (Vite:5173), npm start (build then Node server:4173), npm run build, npm run scrape; no test script |
| index.html, public/manifest.webmanifest | Browser page and PWA metadata |
| src/main.tsx | React root and stylesheet import |
| src/App.tsx | Single large UI module: navigation, filters, favorites, film modal and refresh action |
| src/types.ts | Cinema, Screening, Movie, CityInfo, RegionInfo and PalinsestoData interfaces |
| src/index.css, tailwind.config.js | Semantic editorial components, responsive/phone styling and shared visual tokens |
| src/data/italia-palinsesto.json | National bundled dataset; deliberately not ingested in full |
| src/data/torino-palinsesto.json | Torino dataset/fallback; deliberately not ingested in full |
| server.mjs | Static host and two API routes |
| scripts/scrape-italia.mjs | Nationwide aggregation/scraping |
| scripts/scrape-torino.mjs | Torino-specific scraping |
| vite.config.ts | Vite dev host/port |

## Important routes

- [Architecture](./architecture.md); [UI module](./modules/ui.md); [scraper module](./modules/scraping.md)
- [API contracts](./api/live-endpoints.md); [data types](./data/palinsesto.md)
- [Design audit](./design-review.md)

## Scope and exclusions

Source inspection used the skill wiki_scope.py list/read/search helper. Large JSON datasets and generated lockfiles were not imported wholesale. No code was modified or built by this wiki scan.

## Test commands

package.json has no test script. Final integrated-project `npm run build` and `./node_modules/.bin/tsc --noEmit` passed; a separate one-off browser harness checked core flows. See [Testing](./testing.md) for evidence and limits.
