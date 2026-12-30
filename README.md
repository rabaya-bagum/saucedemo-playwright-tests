# Swag Labs test automation

[![Tests](https://github.com/rabaya-bagum/saucedemo-playwright-tests/actions/workflows/tests.yml/badge.svg)](https://github.com/rabaya-bagum/saucedemo-playwright-tests/actions/workflows/tests.yml) | [Latest reports](https://rabaya-bagum.github.io/saucedemo-playwright-tests/)

Playwright Test and TypeScript tests for https://www.saucedemo.com/, a public practice site.

## Set up
Needs Node.js 22 or later.

```
npm ci
npx playwright install
copy .env.example .env
```
Then set `SAUCE_PASSWORD` in `.env`. The password is shown on the site's login page.

## Run
| Command | What it does |
|---|---|
| `npm test` | All tests in Chromium, Firefox, and WebKit |
| `npm run test:chromium` | One browser (also `test:firefox`, `test:webkit`) |
| `npm run test:high` | High-priority tests only |
| `npm run test:ui` | Playwright's interactive mode, best for learning and debugging |
| `npm run report` | Open the last Playwright HTML report |
| `npm run report:allure` | Build the Allure report from the last run |
| `npm run report:allure:open` | Open the Allure report |
| `npm run lint` / `npm run typecheck` | Code checks |

Browser windows are shown locally and hidden in CI. Set `HEADLESS=true` in `.env` to hide them locally.

## Structure
| Folder | Contents |
|---|---|
| `src/pages` | Page objects: locators and actions, no assertions |
| `src/fixtures` | Test setup, such as `shop` (already signed in) and `startCheckout` |
| `src/data` | Users, products, customer |
| `src/reporters` | Execution summary reporter |
| `src/utils` | Environment settings, price formatting |
| `tests/ui` | Tests, titled with their test case ID |
| `docs` | Analysis, test plan, matrix, manual cases, bug reports |

## Reports
Every run replaces the previous results.

| Output | Best for |
|---|---|
| `reports/summary.md` | Quick result: passed, failed, flaky, skipped, and known bugs per browser |
| `playwright-report/` | Investigating a failure: steps, screenshot, video, trace |
| `allure-report/` | Sharing results: charts and grouping by suite |

A failed attempt keeps its video and trace, and usually a screenshot. To replay one: `npx playwright show-trace <path to trace.zip>`.

Allure shows known bugs as passed; use the summary to see them separately.

**Traces and reports record everything typed, including passwords.** That is harmless here because the password is public. On a real project, use throwaway test accounts and restrict who can open the reports.

## Continuous integration
`.github/workflows/tests.yml` runs lint, type checks, and the UI tests in all three browsers:

| When | Publishes the reports page |
|---|---|
| Every pull request | No; download the `reports` file from the workflow run |
| Every push to `main` | Yes |
| Nightly at 06:17 UTC | Yes |
| By hand, from the Actions tab | Yes, when run on `main` |

- The password comes from the GitHub Secret `SAUCE_PASSWORD`. GitHub does not give secrets to pull requests from forks, so those runs fail with a "Missing SAUCE_PASSWORD" message.
- At most four tests run at once within a workflow run, because the site belongs to someone else.
- GitHub pauses nightly runs in a public repository after 60 days without activity.
- There are no API tests yet (Phase 4 was skipped).

## Known bugs
`tests/ui/known-bugs.spec.ts` describes correct behaviour and is **expected to fail** until each bug is fixed. The list output marks these with a cross, but they count as passed. If a bug is fixed, the run fails with "Expected to fail, but passed": remove `test.fail()` from that test.

## Stability
The site occasionally drops a click or typing made just after a page appears, or shuts the menu by itself (OBS-11 in `docs/01-analysis.md`; cause unknown). Menu actions and `fillFields()` repeat until they have worked, for 10 to 15 seconds at most. Any other test gets one retry, and a test that passes only on retry is reported as **flaky**. Look into a test that is often flaky; do not ignore it.
