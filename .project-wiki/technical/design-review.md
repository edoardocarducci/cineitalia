---
id: TECH-DESIGN-REVIEW
type: technical
status: active
title: "Editorial UI design review and research directions"
created: 2026-10-17
updated: 2026-10-17
tags: ["technical","design","audit"]
related: ["NFR-001","CON-001","MOD-001","SCAN-20261017"]
source_paths: ["src/App.tsx","src/index.css","tailwind.config.js","README.md"]
confidence: inferred
---

# Editorial UI Design Review — Baseline and Direction

**Scope:** source-based baseline audit, official-site information-architecture research and subsequently integrated visual changes. The user requested a deep online-informed visual improvement with all other behavior preserved. Final desktop/mobile screenshots and bounded browser checks were independently reviewed; this is not user research, live-schedule validation or an accessibility certification.

## Original presentation issues (prioritized)

| Priority | Baseline issue | Evidence and user impact |
| --- | --- | --- |
| P0 | Geography and many filters precede the results | The discover tab places region/city controls and numerous filter blocks before the programme. This imposes upfront scanning and delays access to showtimes, especially on small screens (source inspection: src/App.tsx). |
| P0 | Screening times lack an editorial first-glance hierarchy | Movie cards group screenings by cinema, with visual emphasis also on score and numerous metadata badges. Date, time, cinema and booking action need a clearer programme-reading order; proposed design hypothesis, not usability-tested. |
| P1 | Dark dashboard treatment and repeated surfaces | src/index.css declares a near-black canvas; App.tsx repeats amber, gradient, rounded dark cards and badges. The effect appears visually busy in source markup (no pixel measurements). |
| P1 | Tiny type, labels and keyboard interaction gaps | Tailwind text-[10px]/text-[11px] recurs; clickable non-button elements and icon affordances may have incomplete keyboard/accessible labeling. This is a source-based risk, not a WCAG compliance determination. |
| P1 | Overlapping mobile navigation patterns | The header tab navigation and a fixed small-screen bottom nav both exist, while an explicit mobile-mode toggle also affects layout. Avoid navigation duplication and verify with real viewports before acceptance. |

## Researched programme-pattern evidence

All three official sites were reviewed as **extracted text**, not screenshot or measured design exemplars. Interpret these as information-architecture patterns only:

- [KINO Rotterdam](https://kinorotterdam.nl/): prominent film imagery and short editorial framing; explicit labels for classic programming and formats. Takeaway: put titles/posters and programme semantics ahead of decorative counters.
- [Cinema Massimo Torino](https://www.cinemamassimotorino.it/): differentiates first-run and repertory cinema and links a dedicated [calendar](https://www.cinemamassimotorino.it/calendario/). Takeaway: distinguish programme categories and keep calendar/day access obvious.
- [BFI Southbank](https://www.bfi.org.uk/bfi-southbank): separates film programme from visit/planning information. Takeaway: visually distinguish screening discovery from location/venue logistics.

These references do not establish precise colors, typography or measured layout spacing.

## Selected visual direction (subsequently implemented)

- **Palette:** warm paper background, ink-colored text and one vermilion accent for selected states, key links and booking emphasis; color should not be the sole state cue.
- **Typography:** condensed editorial display for film/programme headlines, readable body for filtering, venue and showtime information; avoid tiny text for essential controls.
- **Layout:** rule-based printed-programme composition rather than repeated floating dashboard tiles; give authentic poster assets prominence when URLs are supplied and robust fallbacks when unavailable.
- **Flow:** make date the first temporal decision, place results near the top, compress region/city into a compact understandable control, and move less common filters into progressive disclosure without changing filtering semantics.
- **Screenings:** prioritize title → date/time → cinema → location/booking, clarify original language/restoration/special-event markers without badge overload; do not alter schedule data or ranking logic.
- **Consistency:** apply the same editorial language across discover, authors, cinemas and saved views, film modal, header and mobile navigation.

## Preservation and acceptance boundary

Presentation-only: preserve the current four tabs, geographic hierarchy, combined filters, sort semantics, film modal, poster URLs, saved localStorage keys, explicit mobile mode, PWA surfaces, server routes and response/data schemas. Do not silently repair the pre-existing [refresh response mismatch](../alerts/ALERT-20261017-001.md) or [unverified date/screening provenance](../alerts/ALERT-20261017-002.md) under the banner of visual work.

## Integrated result and verification

The editorial system is now integrated across all four tabs, film rows, dialog, filters and mobile navigation. Region/city selects replace the upfront chip wall while preserving searchable browsing in a disclosure. Date selection stays visible, advanced controls are collapsible, and active choices remain readable when closed. Genuine posters and showtime links receive stronger hierarchy; scores are subordinate text instead of glowing badges.

Final inspection found the phone preamble still too tall and long-title wrapping fragile. Integration shortened the masthead/headline, placed region/city side by side, added a direct programme anchor and explicit long-title wrapping. Spotlight remains fully reachable as a horizontal strip rather than stacking three teasers. Displaying the record's month replaces the hardcoded `/10` chip suffix; date-label computation and schedule content are unchanged.

Build, separate TypeScript checking and 35/35 host-run integrated-project browser assertions passed. Application state/filter/sort/persistence/API source was compared with the initial snapshot; server, scrapers, types, data and dependency manifests are byte-identical. See [testing](./testing.md) for scope and exclusions. These checks do not resolve the two pre-existing API/data alerts, global spotlight fallback/contextualization or full screen-reader acceptance.

## Related

- [Current scan](../implementation/scans/scan-20261017.md)
- [User visual-quality requirement](../requirements/non-functional/design.md#nfr-001)
- [UI module](./modules/ui.md)
