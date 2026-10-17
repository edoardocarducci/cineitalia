---
id: REQ-TOPIC-20261017-001
type: requirements-topic
status: active
title: "README functional scope"
created: 2026-10-17
updated: 2026-10-17
tags: ["requirements","functional"]
related: ["PRODUCT-BRIEF","TECH-CODEBASE-MAP","API-001"]
source_paths: ["README.md"]
confidence: confirmed
---

# README Functional Scope

Scope: explicit feature intent stated in README.md; not a claim that all current behavior is correct.

<a id="req-001"></a>

## REQ-001 - Hierarchical geographic discovery

Status: active
Tags: [geography, discovery]
Related: [REQ-003]
Confidence: confirmed

### Statement

Allow region-first browsing of all Italian regions and subsequent city/province/municipality selection, with regional and provincial capital distinctions.

### Rationale

The README identifies geography as the primary national navigation model.

### Acceptance Notes

Preserve the hierarchical selection and filtering semantics during a visual redesign.

<a id="req-002"></a>

## REQ-002 - Cultural relevance highlighting

Status: active
Tags: [ranking, editorial]
Related: [REQ-003]
Confidence: confirmed

### Statement

Highlight films using a 0–100 cultural interest score, including restored works, retrospectives, original-language screenings, guest events and festival awards, as described in README.

### Rationale

The documented proposition prioritizes film culture rather than only popularity.

### Acceptance Notes

Keep the existing score's meaning and visual access; its underlying reliability is not independently validated.

<a id="req-003"></a>

## REQ-003 - Combinable discovery filters

Status: active
Tags: [filtering, discovery]
Related: [REQ-001, REQ-002]
Confidence: confirmed

### Statement

Support combinable day/time, interesting/VO/restored/guest-event, author, genre/category, cinema and sort controls listed in README.

### Rationale

Users need to narrow a wide national programme.

### Acceptance Notes

A new date-first layout or advanced disclosure must preserve filter combinations and results.

<a id="req-004"></a>

## REQ-004 - Desktop and mobile PWA mode

Status: active
Tags: [mobile, pwa]
Related: [NFR-001]
Confidence: confirmed

### Statement

Provide responsive desktop and mobile-app modes, including an explicit ?mobile=1 URL option, bottom navigation and PWA installation support as described in README.

### Rationale

The project intends desktop and mobile access.

### Acceptance Notes

Do not remove the opt-in mobile mode or the PWA manifest during visual work.

<a id="req-005"></a>

## REQ-005 - Refresh available through the UI

Status: active
Tags: [scraping, api]
Related: [ALERT-20261017-001]
Confidence: confirmed

### Statement

Offer the README-described Live Italia interface action using POST /api/refresh and the nationwide Node scraper.

### Rationale

The README claims interface-driven schedule updates.

### Acceptance Notes

This is **documented intent**, not proof the runtime refresh currently works. See [refresh contract risk](../../alerts/ALERT-20261017-001.md).

## Routing

- [Requirements index](../INDEX.md)
- [Evidence map](../../traceability/requirement-map.md)
