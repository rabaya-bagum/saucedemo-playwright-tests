# Test Plan: Swag Labs (saucedemo.com)

| | |
|---|---|
| Version | 1.0 draft, 2026-12-30 |
| Status | Awaiting approval |
| Basis | [Analysis](01-analysis.md) |
| Tracking | [Traceability matrix](03-traceability-matrix.md) |

## 1. Objectives
- Show that a customer can sign in, find products, and buy them correctly.
- Show that invalid input and unauthorised access are handled.
- Build a reliable automated regression suite that runs on every pull request.

## 2. Scope
**In:** login, access control, navigation, sorting, product detail, cart, checkout, PDF receipt, Dynamic Catalog, basic accessibility and responsive checks.

**Out:** load and penetration testing (public site we do not own), real payments (none exist), content of external sites, native mobile apps.

## 3. Approach
| Level | Purpose | Phase |
|---|---|---|
| Manual | Learn behaviour, explore edge cases, confirm OBS-01 to OBS-10 | 2 |
| UI automation | Stable High-priority cases, then Medium | 3 |
| API | **Skipped** on 2026-12-30 by project decision | 4 |
| End-to-end | **Skipped** on 2026-12-30 by project decision | 5 |

Priority follows risk: access and purchase first, then cart and sorting, then Dynamic Catalog.

**Techniques:** equivalence partitioning (valid and invalid logins), boundary values (0, 1, 6 cart items), decision table (checkout required fields), state transition (cart and session), exploratory testing.

**Effect of skipping Phases 4 and 5**
- No API tests exist. Whether the site has its own API was only checked informally in Phase 1 (none seen).
- No single automated test covers login to logout with sorting and cart changes. TC-CHK-06 covers sign-in to a completed order; sorting, cart changes, and logout are tested separately.
- Phase 7 will run UI tests only, until API tests exist.

## 4. Environment
| Item | Choice |
|---|---|
| Site | https://www.saucedemo.com/ (the only environment) |
| Browsers | Chromium, Firefox, WebKit |
| Viewports | 1280x720; 375x667 for responsive checks |
| Local machine | Windows 11, Node.js 22.18 |
| CI | GitHub Actions, headless |

## 5. Test data
- Usernames as listed on the login page. The password is public demo data, but is still read from an environment variable to practise safe handling.
- Checkout: Jane / Doe / 12345, plus invalid sets per case.
- Every test starts with a new browser context, so no cleanup is needed.

## 6. Automation standards
- The site uses `data-test` attributes: set Playwright `testIdAttribute: 'data-test'`. Prefer roles, then test IDs.
- Web-first assertions; no fixed waits.
- Test titles include the test case ID, for traceability.
- A test for a confirmed defect uses `test.fail()` with the bug ID, so the suite reports when it is fixed.

## 7. Entry and exit criteria
**Entry:** site reachable, previous phase approved, test data ready.

**Exit:**
- All High-priority cases executed and 100% passed, or failures linked to a bug report
- At least 95% of Medium cases executed
- No open Critical bug without your decision
- Matrix updated

**Suspend** if the site is down or login fails for `standard_user`.

## 8. Defect management
| Severity | Meaning | Example |
|---|---|---|
| Critical | Purchase or login impossible | Finish does nothing for a normal user |
| Major | Wrong result, no reasonable workaround | Wrong total |
| Minor | Limited effect or workaround exists | Sort choice lost |
| Trivial | Cosmetic | Text alignment |

A report needs: ID, title, environment, steps, expected, actual, severity, priority, evidence, and reproduction rate. Reproduce at least twice as `standard_user` in a new session.

## 9. Deliverables
Analysis, test plan, matrix (1); test cases and bug reports (2); UI framework and tests (3); API findings and tests (4, skipped); end-to-end tests (5, skipped); reports (6); CI pipeline (7).

## 10. Roles
Claude: QA lead and mentor. You: QA engineer, reviewer, and approver of each phase.

Risks are listed in [Analysis, section 5](01-analysis.md#5-risks).
