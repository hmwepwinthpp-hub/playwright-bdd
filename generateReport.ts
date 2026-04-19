import * as reporter from 'cucumber-html-reporter';

reporter.generate({
  theme: 'bootstrap',
  jsonFile: './reports/cucumber-report.json',
  output: './reports/cucumber-report.html',
  reportSuiteAsScenarios: true,
  launchReport: true,
  metadata: {
    "Test Environment": "Playwright + Cucumber",
    "Browser": "Chromium",
    "Platform": process.platform,
    "Executed": "Local"
  }
});