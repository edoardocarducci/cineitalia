---
id: TECH-DEPLOYMENT
type: technical
status: active
title: "Local development and delivery"
created: 2026-10-17
updated: 2026-10-17
tags: ["technical","deployment"]
related: []
source_paths: ["README.md","package.json","vite.config.ts","server.mjs","index.html","public/manifest.webmanifest"]
confidence: confirmed
---

# Local Development and Delivery

## README-provided commands

- Node.js 18+ / 20+ prerequisite as stated by README.
- npm install then npm start: build and run server on localhost:4173.
- npm run dev: Vite development server on localhost:5173.
- npm run scrape: regenerate national schedule JSON via scripts/scrape-italia.mjs.

## Observed config

Vite dev server configured at port 5173, host true. server.mjs defaults to 4173 and serves dist. index.html and public/manifest.webmanifest provide webpage and PWA metadata.

## Unverified

No production deployment platform, CI workflow, caching strategy, service-worker behavior, or live hosting status was established. No build or startup test was run.
