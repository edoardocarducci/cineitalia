---
id: PROJECT
type: project
status: active
title: "CineItalia project overview"
created: 2026-10-17
updated: 2026-10-17
tags: ["project","cinema"]
related: ["PRODUCT-BRIEF","TECH-ARCHITECTURE","SCAN-20261017"]
source_paths: ["README.md"]
confidence: confirmed
---

# CineItalia

## Purpose

A React/PWA-oriented Italian cinema-programme explorer. The README describes author cinema, restorations, original-language screenings, cultural events and nationwide cinema coverage; its venue and screening counts are project claims, not independently verified here.

## Domain Context

Users browse by Italian region and city, cinema, film, event type and screening date. The repository contains bundled national/Torino schedules and a Node scraping pipeline.

## Stakeholders

Cinema-goers are the apparent primary audience (inferred); named owners, editors and operators are unknown.

## Success Criteria

From README: explore film programmes with combined filtering, cultural-interest ranking, mobile/PWA use and a live refresh path. From explicit user request: deep online-informed visual review and improvement without changing other functionality. A design implementation is not verified complete.

## Constraints

Respect existing business logic, API/data shapes, filtering behavior, navigation and local persistence during visual work. See [constraints](./requirements/constraints.md) and [design review](./technical/design-review.md).

## Evidence

- Source of product intent: repository README.md and current user request.
- Code observations: [architecture](./technical/architecture.md), [scan](./implementation/scans/scan-20261017.md).
