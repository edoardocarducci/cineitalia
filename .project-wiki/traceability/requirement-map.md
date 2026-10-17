# Requirement Traceability Map

Last updated: 2026-10-17

Only README/user-stated product intent is classified as requirements. Implementation observations do not prove acceptance.

| Requirement | Explicit source | Implementation observation | Open risk |
| --- | --- | --- | --- |
| [REQ-001](../requirements/functional/discovery.md#req-001) geographic hierarchy | README.md | [UI module](../technical/modules/ui.md), labeled selects and retained browser | Bounded browser proof; no user study |
| [REQ-002](../requirements/functional/discovery.md#req-002) cultural ranking | README.md | [Data model](../technical/data/palinsesto.md); unchanged ranking and initial-order check | Score calibration unverified |
| [REQ-003](../requirements/functional/discovery.md#req-003) combined filters | README.md | [Testing](../technical/testing.md), dataset-compared city/date/VO/reset flows | Not every combination tested |
| [REQ-004](../requirements/functional/discovery.md#req-004) mobile/PWA | README.md | [UI module](../technical/modules/ui.md), phone frame/navigation and matched PWA colors | No physical-device/install test |
| [REQ-005](../requirements/functional/discovery.md#req-005) live refresh | README.md | [API](../technical/api/live-endpoints.md), server.mjs unchanged | [Response mismatch](../alerts/ALERT-20261017-001.md) |
| [NFR-001](../requirements/non-functional/design.md#nfr-001) visual review | Current user request | [Design review](../technical/design-review.md), integrated design and inspected snapshots | No user study or accessibility certification |
| [CON-001](../requirements/constraints.md#con-001) preserve behavior | Current user request | [Testing](../technical/testing.md), source equality and 35/35 final assertions | Bounded proof; pre-existing alerts unchanged |

Intake-source evidence ledger is empty because no external documents were ingested into the wiki; URL design references are contextual research, not source-intake records.
