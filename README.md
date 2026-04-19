# PlaywrightWithBDD

A sample Playwright test automation project using Cucumber BDD with TypeScript.

## Project Overview

This repository integrates Playwright with Cucumber (`@cucumber/cucumber`) to define behavior-driven tests in `.feature` files and implement step definitions in TypeScript.

## Key Files

- `package.json` - project dependencies and npm scripts
- `playwright.config.ts` - Playwright configuration
- `cucumber.js` - Cucumber configuration
- `features/login.feature` - sample BDD feature file
- `src/page-objects/login-page.pom.ts` - page object model for login flows
- `src/steps/loginSteps.ts` - step definitions for the login feature
- `generateReport.ts` - script to create an HTML report from Cucumber JSON output
- `reports/cucumber-report.html` - generated HTML report output
- `reports/cucumber-report.json` - generated JSON report output

## Prerequisites

- Node.js 18+ installed
- npm available

## Setup

1. Install dependencies:

```bash
npm install
```

2. Install Playwright browsers if not already installed:

```bash
npx playwright install
```

## Available Commands

- Run Cucumber tests:

```bash
npm test
```

- Generate HTML report from JSON output:

```bash
npm run report
```

- Run tests and generate the report in sequence:

```bash
npm run test:report
```

## Notes

- Feature files are stored under `features/`.
- Step definitions are implemented in `src/steps/`.
- Page object models are stored under `src/page-objects/`.
- The report generation script expects Cucumber JSON output to exist in `reports/cucumber-report.json`.

## License

ISC
