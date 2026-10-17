---
id: TECH-ARCHITECTURE
type: technical
status: active
title: "Architecture"
created: 2026-10-17
updated: 2026-10-17
tags: ["technical","architecture"]
related: ["MOD-001","MOD-002","API-001","DATA-001"]
source_paths: ["src/main.tsx","src/App.tsx","src/types.ts","server.mjs","scripts/scrape-italia.mjs"]
confidence: confirmed
---

# Architecture

## Observed boundaries

- React 18 and TypeScript single-page client, mounted at src/main.tsx; Vite 6 build and Tailwind CSS styling.
- src/App.tsx holds the four-tab UI (discover, authors, cinemas, saved), geographic selection, combined filters and memoized derivations, film modal and mobile state.
- Bundled national schedule JSON is imported as initial client state. The data model lives in src/types.ts.
- server.mjs serves dist static assets, GET /api/palinsesto and POST /api/refresh. The refresh handler invokes scripts/scrape-italia.mjs, which writes/derives programme data; scripts/scrape-torino.mjs is a second source scraper.
- Browser localStorage stores saved film IDs and followed directors (cineitalia_saved_movies; cineitalia_followed_directors). No external identity provider is evident in inspected source.

## Data flow

Bundled JSON → client state → geographic/filter useMemo projections → four tab presentations and film modal. Explicit refresh action → HTTP POST → scraper → server JSON summary; the client currently casts the returned summary as a complete PalinsestoData (risk documented separately).

## Boundaries of confidence

**Confirmed from source:** stack, routes, client storage keys, data types, current refresh response mismatch.

**Inferred:** scraper venue data may mix observed and derived scheduling records; no end-to-end browser/runtime verification was performed. See [data documentation](./data/palinsesto.md) and [alerts](../alerts/INDEX.md).

## Related

- [Codebase map](./codebase-map.md)
- [UI module](./modules/ui.md)
- [Live API](./api/live-endpoints.md)
