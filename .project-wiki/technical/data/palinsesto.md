---
id: DATA-001
type: data
status: active
title: "Programme data model"
created: 2026-10-17
updated: 2026-10-17
tags: ["technical","data"]
related: ["ALERT-20261017-002","OQ-003"]
source_paths: ["src/types.ts","src/App.tsx","src/data/italia-palinsesto.json","src/data/torino-palinsesto.json","scripts/scrape-italia.mjs"]
confidence: inferred
---

# Programme Data Model

## Typed structure

src/types.ts declares PalinsestoData: scope, optional lastUpdated/updatedAt, stats (cities, cinemas, movies, screenings, directors, VO count), regions, cities, cinemas and movies. Movie contains editorial metadata, interestScore, posterUrl, categories/genres and screenings. Screening includes cinema/city/date/time, hall, language/restoration/guest markers, event and bookingUrl. Cinema contains region, city, address, optional provincial/capital status and isEssai.

## Storage and access

The client statically imports src/data/italia-palinsesto.json. The HTTP server can read national data or a Torino fallback. Live refresh triggers the national scraper; this scan did not parse the large JSON datasets wholesale.

## Provenance, freshness and limitations

- The README's nationwide coverage and screening counts are descriptive product claims.
- A prior source review flagged hardcoded/generated schedule dates and inferred screening records; not all fields can be treated as verified venue listings.
- src/App.tsx contains fixed labels for a sequence of October 2026 dates, which could become stale. It includes a generic formatting fallback for other dates.
- No per-screening source provenance or live freshness guarantee was verified.

Do not present the data as an independently confirmed live programme. See [ALERT-20261017-002](../../alerts/ALERT-20261017-002.md) and [OQ-003](../../requirements/open-questions.md#oq-003).
