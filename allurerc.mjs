import { defineConfig } from 'allure';

export default defineConfig({
  name: 'Playwright E2E Tests',
  output: './allure-report',
  qualityGate: {
    rules: [
      {
        maxFailures: 0,
        minTestsCount: 30,
        successRate: 1,
      },
    ],
  },
});
