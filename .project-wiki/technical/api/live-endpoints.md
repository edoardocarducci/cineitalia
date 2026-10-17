---
id: API-001
type: api
status: active
title: "Schedule HTTP endpoints"
created: 2026-10-17
updated: 2026-10-17
tags: ["technical","api"]
related: ["ALERT-20261017-001","TECH-ARCHITECTURE","REQ-005"]
source_paths: ["server.mjs","src/App.tsx","src/types.ts"]
confidence: confirmed
---

# Schedule HTTP Endpoints

## Purpose

The Node HTTP server hosts built assets and exposes a schedule fetch endpoint plus a scraper-triggering refresh endpoint.

## Endpoints and observed contracts

| Method | Path | Response observed in server.mjs |
| --- | --- | --- |
| GET | /api/palinsesto | Raw JSON file contents from national schedule if present, else Torino fallback; a city=torino query only selects Torino when the national file is absent |
| POST | /api/refresh | On success: success boolean, moviesCount, cinemasCount, citiesCount, lastUpdated. On failure: HTTP 500 and error text |
| OPTIONS | Any | HTTP 204 with CORS headers |

Static assets are served from dist, with index.html fallback. Server uses process.env.PORT or 4173.

## Authentication, CORS and errors

The inspected server has no authentication/authorization middleware and sets Access-Control-Allow-Origin: *; this is an observation, not a security assurance. GET reads files synchronously without a dedicated error handler. Refresh catches thrown errors and returns HTTP 500 JSON.

## Known contract divergence

src/App.tsx handleLiveRefresh uses POST /api/refresh, casts its response JSON to PalinsestoData and calls setData; server.mjs returns only a summary, not regions/cities/cinemas/movies. This is a pre-existing potential runtime break, not repaired by this scan or the visual-design request. See [ALERT-20261017-001](../../alerts/ALERT-20261017-001.md).

## Source

- server.mjs; src/App.tsx; src/types.ts
