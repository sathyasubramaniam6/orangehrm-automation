# OrangeHRM Automation

Playwright end-to-end tests for OrangeHRM.

## Application under test

The suite targets the OrangeHRM web application. The current QA target is the hosted demo at `https://opensource-demo.orangehrmlive.com`; set `BASE_URL` in the selected environment file to use another authorized test instance. The tests cover authentication and role validation, plus PIM employee creation, update, listing, and deletion.

Employee scenarios create and modify records, so use a dedicated QA or staging account and do not point the suite at production data.

## Prerequisites

- Node.js (LTS recommended)
- npm
- Playwright Chromium browser

## Setup

Install dependencies and create the QA environment file (these commands work across platforms):

```sh
npm ci
node -e "require('node:fs').copyFileSync('.env.example', '.env.qa')"
```

Edit `.env.qa` and set `BASE_URL`, `ORANGEHRM_USERNAME`, and `PASSWORD` for your test environment. Keep credentials private; environment files are excluded from Git.

Install the Playwright browser if needed:

```sh
npm exec -- playwright install chromium
```

## Run tests

The npm scripts below are platform-independent:

```sh
npm test
```

Run the QA suite or selected test groups:

```sh
npm run test:qa
npm run test:qa:smoke
npm run test:qa:employee
npm run test:qa:delete
```

On Windows PowerShell, if the execution policy blocks `npm.ps1`, use `npm.cmd` in place of `npm` (for example, `npm.cmd run test:qa`).

## Framework design

- **Page Object Model:** `LoginPage` and `EmployeePage` own page locators and reusable user actions. Tests compose these actions and keep scenario-specific outcome assertions.
- **Shared fixtures:** tests import `test` and `expect` from `tests/fixtures.ts`. The `authenticatedPage` fixture logs in before a test, and `employeePage` provides an `EmployeePage` bound to that authenticated browser page.
- **Test data:** employee scenario templates and unique-name generation are centralized in `test-data/employeeData.ts`.
- **Environment configuration:** `ENV` selects `.env.<environment>` and defaults to `qa`. `BASE_URL`, `ORANGEHRM_USERNAME`, and `PASSWORD` are required; missing values fail configuration loading rather than silently falling back.

## Flaky-test management and framework stability

- Tests run serially with one worker to reduce conflicts when scenarios modify employee records.
- Employee CRUD tests use timestamp-based names to avoid collisions. Add and update scenarios remove created employees in `finally` blocks; the delete scenario removes its employee as part of the test.
- Playwright locator assertions auto-wait for expected UI state. Test, navigation, and assertion timeouts are configured centrally in `playwright.config.ts`.
- Local runs are headed with one retry; CI runs headless with two retries. Retries help surface intermittent failures but should not replace investigating reproducible failures.
- On failure, screenshots and video are retained, and a trace is recorded on the first retry. Review these alongside the HTML report under `reports/html`.

## HTML report

The HTML report is generated in `reports/html` after a test run. Open it in your browser with:

```sh
npm run report
```

This serves the report locally and opens it in your browser. You can also open `reports/html/index.html` directly.

## Allure report

Playwright runs write Allure results to `reports/artifacts/allure-results`. Generate and open the Allure HTML report after running tests:

```sh
npm run allure:generate
npm run allure:open
```

The generated report is saved to `reports/allure-report`. Allure results live under Playwright's `outputDir`, so each new test run starts with a clean results directory.

## CI reports and execution evidence

The [Playwright GitHub Actions workflow](./.github/workflows/playwright.yml) runs on pushes and pull requests across branches. It creates `.env.qa` and injects `ENV=qa`, `BASE_URL`, `ORANGEHRM_USERNAME`, and `PASSWORD` into the Playwright test process. Configure the three credentials/target values as repository secrets; runs without them stop with an explicit configuration error. GitHub does not expose repository secrets to workflows triggered by forked pull requests.

After each run, the workflow uploads the Playwright HTML report (`playwright-report`), the generated Allure report (`allure-report`), and Playwright diagnostics plus raw Allure results (`playwright-test-artifacts`). Artifacts are retained for 30 days and are available in the workflow run's **Artifacts** section in GitHub Actions. Reports are generated per run rather than committed as samples, so they reflect the actual execution.
