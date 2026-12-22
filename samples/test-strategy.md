# Sample: risk-based test strategy for an offline-first mobile app

*A shortened, generic version of the strategy I use. Names and data are illustrative.*

## 1. Scope
| In scope | Out of scope (stated, with reason) |
|---|---|
| Android staff app: tasks, shifts, notifications, chat, offline queue | iOS (no build yet) |
| Its REST API and the rules enforced on the server | Guest-facing app (not delivered) |
| Roles: attendant, supervisor, manager, F&B | Load tests above 50 users (no environment) |

## 2. Risks, ranked
| # | Risk | Impact | Likelihood | Test focus |
|---|---|---|---|---|
| R1 | Work captured offline is lost or saved wrong | High | High | Queue tests: airplane mode, long outages, app killed, reconnect, conflicts |
| R2 | A rule is enforced only in the UI | High | Medium | Every rule also tested by calling the API directly with a low-privilege role |
| R3 | The session expires mid-shift and the user is locked out | High | Medium | Idle > token lifetime, revoked sessions, stale CSRF/cookies |
| R4 | Wrong role can act | High | Low | Permission matrix: each action × each role |
| R5 | Confusing state shown to staff | Medium | High | Banners, empty states, raw errors, time zones, translations |
| R6 | Accessibility | Medium | Medium | Screen reader labels, contrast, touch targets |

## 3. Levels and techniques
- **API**: contract, status codes, state transitions, negative tests (Postman, then automated).
- **Mobile E2E**: happy paths and the R1/R3 scenarios on a real device (Appium).
- **Exploratory**: time-boxed sessions per risk, with charters, e.g. *"Explore the offline queue with network changes during a photo upload"*.
- **Techniques**: state-transition testing for task and shift statuses, equivalence classes and boundaries (shift duration limit, retry windows), a decision table for the permission matrix.

## 4. Test data
- Each test **creates its own data** through the API, tagged `[AUTO] <test-id> <date>`.
- Existing shared records are never reused, so tests do not break each other.

## 5. Entry / exit criteria
- **Entry**: build installed, release notes available, test accounts for each role.
- **Exit**: all R1–R3 scenarios run; no open High bug without an agreed decision; every fixed bug retested on the release build, with evidence.

## 6. Reporting
- Bugs: title = observed behaviour, severity, spec reference, steps, expected vs actual, evidence, **Front-end / Back-end** label, and a likely cause when known.
- A daily status note: done / blocked (and by what) / new High bugs.
- A traceability matrix: spec section → scenario → result → bug ID.
