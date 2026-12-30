# Phase 6: Execution Summary

| | |
|---|---|
| Date | 2026-12-30 |
| Site | https://www.saucedemo.com/ |
| Where | Windows 11, Node.js 22.18, headless, 4 workers |
| Scope | UI tests only. Phases 4 (API) and 5 (end-to-end) were skipped by project decision |
| Duration | About 2 minutes |
| **Result** | **Passed: no unexpected failures** |

## Results of the final run
| Browser | Total | Passed | Failed | Flaky | Skipped | Known bugs |
|---|---|---|---|---|---|---|
| Chromium | 55 | 50 | 0 | 0 | 0 | 5 |
| Firefox | 55 | 50 | 0 | 0 | 0 | 5 |
| WebKit | 55 | 50 | 0 | 0 | 0 | 5 |
| **All** | 165 | 150 | 0 | 0 | 0 | 15 |

"Known bugs" are five tests, run in three browsers, that are expected to fail until BUG-01 to BUG-05 are fixed.

## Exit criteria (test plan, section 7)
| Criterion | Status |
|---|---|
| All High-priority cases executed; passed or linked to a bug | Met |
| At least 95% of Medium cases executed | Met: all executed in Phase 2; TC-USE-03 failed (BUG-02) |
| No open Critical bug | Met: 0 Critical, 5 Major, 4 Minor, 1 Trivial |
| Matrix updated | Met |

## Assessment
Sign-in, cart, and purchase work as observed in Phase 1 in all three browsers. As a real shop, the five Major bugs should be reviewed before release, especially BUG-02 (no keyboard access to the cart), BUG-03 (empty orders), and BUG-05 (cart visible to the next user).

## Stability
- The first Phase 6 run had one flaky test, TC-NAV-03 in WebKit. Its trace showed the menu closing by itself. The menu helper was changed, and four menu and logout tests then passed 80 of 80 repeated WebKit runs without retries.
- The reason the site sometimes drops early input is still unknown (OBS-11), so an occasional flaky result is possible.

## Not covered
- API tests, and one test covering the whole journey from login to logout
- BUG-06 to BUG-10 and five Low-priority requirements: manual only
- Text inside the PDF receipt: manual only
- Session expiry, real mobile devices, screen readers

This is a snapshot. Every new run writes current numbers to `reports/summary.md`.
