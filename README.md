# OrangeHRM Automation

Playwright end-to-end tests for OrangeHRM.

## Prerequisites

- Node.js (LTS recommended)
- npm
- Playwright Chromium browser

## Setup

Install dependencies and create the QA environment file:

```powershell
npm.cmd ci
Copy-Item .env.example .env.qa
```

Edit `.env.qa` and set `BASE_URL`, `ORANGEHRM_USERNAME`, and `PASSWORD` for your test environment. Keep credentials private; environment files are excluded from Git.

Install the Playwright browser if needed:

```powershell
npx.cmd playwright install chromium
```

## Run tests

In PowerShell, use `npm.cmd` if script execution blocks the `npm` command.

```powershell
npm.cmd test
```

Run the QA suite or selected test groups:

```powershell
npm.cmd run test:qa
npm.cmd run test:qa:smoke
npm.cmd run test:qa:employee
npm.cmd run test:qa:delete
```

## HTML report

The HTML report is generated in `reports/html` after a test run. Open it in your browser with:

```powershell
npm.cmd run report
```

This serves the report locally and opens it in your browser. You can also open `reports/html/index.html` directly.
