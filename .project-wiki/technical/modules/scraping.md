---
id: MOD-002
type: module
status: active
title: "Schedule scraper and aggregation"
created: 2026-10-17
updated: 2026-10-17
tags: ["technical","scraping"]
related: ["API-001","DATA-001","ALERT-20261017-002"]
source_paths: ["scripts/scrape-italia.mjs","scripts/scrape-torino.mjs","server.mjs"]
confidence: inferred
---

# Schedule Scraper and Aggregation

## Responsibility

scripts/scrape-italia.mjs generates or aggregates nationwide cinema programme data and is imported by server.mjs for live refresh; scripts/scrape-torino.mjs supplies a dedicated Torino extraction workflow.

## Main interfaces

runItaliaScraper() is invoked by POST /api/refresh; npm run scrape runs the national script. Venue definitions, film metadata, screenings and derived counts flow to the JSON schedule dataset.

## Uncertainty and risk

A prior source audit identified generated/hardcoded dates and inferred screening records in the scraper. This scan did not independently reconcile each record to venue calendars and does not claim the dataset is verified live. Refer to [data model](../data/palinsesto.md) and [alert](../../alerts/ALERT-20261017-002.md).

## Tests

No automated tests defined in package.json; no integration verification performed.
