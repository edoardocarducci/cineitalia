---
id: CONSTRAINTS
type: note
status: active
title: "Product constraints"
created: 2026-10-17
updated: 2026-10-17
tags: ["requirements","constraints"]
related: ["NFR-001"]
source_paths: []
confidence: confirmed
---

# Constraints

<a id="con-001"></a>

## CON-001 - Visual changes must preserve functional contracts

Status: active
Tags: [design, scope, regression]
Related: [NFR-001]
Confidence: confirmed

### Statement

The user's design review/improvement request explicitly excludes changes to other functionality. Preserve the existing filtering, data contracts, API endpoints, persistence keys, navigation and interactions while changing the presentation layer. No application code may be changed as part of this wiki-scanning task.

### Acceptance Notes

Future visual changes need comparison against existing behavior and browser/keyboard verification; neither an implementation nor tests are asserted here.

### Source

- Current user request: deep design review and visual improvements, researched online, do not touch other functionality.
