# Playwright E2E Tests

[![Playwright Tests](https://github.com/ElvinBaxsh/playwright-e2e-tests/actions/workflows/playwright.yml/badge.svg)](https://github.com/ElvinBaxsh/playwright-e2e-tests/actions/workflows/playwright.yml)

UI and API test automation with **Playwright** and **TypeScript**.

- **UI tests:** [Sauce Demo](https://www.saucedemo.com), an e-commerce demo store, on Chromium, Firefox and WebKit (Safari engine)
- **API tests:** [Automation Exercise](https://automationexercise.com/api_list) public REST API

The same scenarios are also automated with [Cypress](https://github.com/ElvinBaxsh/cypress-e2e-tests) and [Selenium + BrowserStack](https://github.com/ElvinBaxsh/selenium-browserstack-tests).

## What is covered

| Area | Scenarios |
|---|---|
| Login | valid login, locked out user, wrong password, required fields, protected page without login, logout |
| Products | product count, sort by name and price, product details page |
| Cart | add and remove products, cart badge, cart content, cart kept after reload |
| Checkout | full order flow, total = items + tax, required field validation |
| API | product and brand lists, product search, unsupported methods (405), missing parameters (400), unknown user (404) |

**30 test cases** in total (22 UI, 8 API); each UI case runs on 3 browsers, 74 runs in all.

## Approach

- **Page Object Model:** locators and actions live in `pages/`, tests only describe behaviour
- **Custom fixtures:** page objects and a ready logged-in session are injected into tests (`fixtures/test.ts`)
- **Data-driven tests:** validation cases are generated from data tables
- **Stable locators:** `data-test` attributes via `getByTestId`
- **On failure:** screenshot, video and trace are saved for debugging
- **Allure Report:** results are grouped by epic (Web UI / API), feature and severity; smoke tests are tagged `@smoke` and marked critical
- **Quality gate:** the build fails if any test fails, the success rate drops below 100% or fewer than 30 tests run (`allurerc.mjs`)
- **CI:** GitHub Actions runs every browser in parallel on each push, pull request and once a week; results from all jobs are merged into one Allure report, checked by the quality gate and kept as a build artifact together with the HTML reports

## Run locally

```bash
npm install
npx playwright install
npm test              # all tests
npm run test:ui       # UI tests on 3 browsers
npm run test:api      # API tests only
npm run test:smoke    # critical smoke tests only
npm run test:headed   # watch the browser
npm run report        # open the HTML report
npm run allure:generate && npm run allure:open   # build and open the Allure report
npm run quality-gate  # check results against the quality gate
```

## Tech stack

Playwright · TypeScript · Node.js · Allure Report · GitHub Actions
