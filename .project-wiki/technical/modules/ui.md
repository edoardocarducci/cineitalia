---
id: MOD-001
type: module
status: active
title: "React programme UI"
created: 2026-10-17
updated: 2026-10-17
tags: ["technical","ui"]
related: ["NFR-001","TECH-DESIGN-REVIEW","ALERT-20261017-001","TECH-TESTING"]
source_paths: ["src/App.tsx","src/main.tsx","src/index.css","tailwind.config.js","index.html","public/manifest.webmanifest","public/favicon.svg"]
confidence: confirmed
---

# React Programme UI

## Responsibility and preserved contracts

`src/App.tsx` implements discover, authors, cinemas and saved tabs, geographic hierarchy, date/time/topic filtering, sorting, film detail, refresh and favorites. State, filtering, persistence and API handlers remain unchanged from the initial snapshot. The application imports `PalinsestoData` and the bundled national JSON; derived results use `useMemo`.

Local storage keys remain `cineitalia_saved_movies` and `cineitalia_followed_directors`. Phone opt-in remains `?mobile=1` or `/mobile`; its 460px frame and dialog adapt independently of viewport size.

## Integrated editorial presentation

- Warm paper/ink/vermilion CSS tokens; Barlow Condensed display and DM Sans body fonts with local fallbacks. Semantic CSS classes replace repeated dashboard-card utilities.
- Compact labeled region/city selects preserve all options and resets. Native disclosure retains city/province search, capitals and all-municipality browsing.
- Date strip remains visible; time/quick/advanced filters and sort live in a native disclosure, with active selections summarized outside it.
- Three genuine-poster spotlight entries form a horizontal rail on smaller screens. Film rows prioritize title, director, venue and tabular showtimes; the detail view still lists all screenings.
- Shared directory/agenda styling, semantic film-title/poster buttons, named icon controls, pressed/current states, touch targets and focus-visible treatment. Dialog adds Escape handling, Tab wrapping and focus return; this is not a complete assistive-technology audit.
- Phone navigation appears only once, retains Agenda count and safe-area padding. A programme anchor skips the introductory controls. Broken/missing posters have explicit text fallbacks.
- PWA background/theme colors and favicon match the visual system; no routes or installation features changed.

## Remaining risks and evidence

The [refresh contract alert](../../alerts/ALERT-20261017-001.md) and [screening-provenance alert](../../alerts/ALERT-20261017-002.md) are pre-existing and unmodified. Spotlight fallback and global metadata contextualization were deliberately left unchanged. See [design review](../design-review.md) for rationale and [testing](../testing.md) for the bounded final build/browser verification and limitations.
