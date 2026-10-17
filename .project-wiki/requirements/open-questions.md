---
id: OPEN-QUESTIONS
type: note
status: active
title: "Open questions"
created: 2026-10-17
updated: 2026-10-17
tags: ["requirements","open-questions"]
related: ["ALERT-20261017-001","ALERT-20261017-002"]
source_paths: []
confidence: inferred
---

# Open Questions

Reconciled against the initially empty scaffold on 2026-10-17. None had a previous resolution history.

<a id="oq-001"></a>

## OQ-001 - Intended refresh rehydration contract

Status: open
Created: 2026-10-17
Updated: 2026-10-17
Related: [ALERT-20261017-001, API-001]
Source paths: [src/App.tsx, server.mjs]
Confidence: inferred

### Question

Should a successful POST /api/refresh return the full PalinsestoData, or should the client reload GET /api/palinsesto after receiving a summary?

### Current Context

The current client reads the refresh JSON as PalinsestoData, while the server returns only a success/counts/timestamp summary. This is an unmodified preexisting risk.

### Resolution

Pending owner/implementation decision; outside the visual redesign scope.

<a id="oq-002"></a>

## OQ-002 - Screen-reader and keyboard acceptance criteria

Status: partially-resolved
Created: 2026-10-17
Updated: 2026-10-17
Related: [NFR-001, TECH-DESIGN-REVIEW]
Source paths: [src/App.tsx]
Confidence: inferred

### Question

What measurable keyboard, focus, labeling, contrast, touch-target and mobile navigation criteria will be used for acceptance?

### Current Context

The integrated redesign uses semantic title/poster controls, input labels, pressed/current states, larger showtime text and touch targets, and dialog Escape/focus handling. Bounded keyboard and responsive browser checks passed; see [testing](../technical/testing.md).

### Resolution

Partially resolved on 2026-10-17: implemented and exercised keyboard/focus/label/mobile improvements. Remaining question: which screen-reader, contrast and formal accessibility acceptance criteria should be certified? No assistive-technology audit or comprehensive WCAG determination was performed.

<a id="oq-003"></a>

## OQ-003 - Schedule provenance and freshness

Status: open
Created: 2026-10-17
Updated: 2026-10-17
Related: [ALERT-20261017-002, DATA-001]
Source paths: [scripts/scrape-italia.mjs, src/data/italia-palinsesto.json]
Confidence: unknown

### Question

Which screenings are directly verified against venue calendars, which are derived/inferred and how should freshness or uncertainty be communicated?

### Current Context

The preexisting source audit flagged hardcoded/generated dates and inferred screening records; no end-to-end verification of live venue schedules occurred in this wiki scan.

### Resolution

Pending data provenance review; do not represent all bundled records as currently verified live showtimes.
