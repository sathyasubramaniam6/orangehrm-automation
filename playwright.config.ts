import { defineConfig, devices } from '@playwright/test';
import { config } from './config/environment';

export default defineConfig({
    testDir: './tests',

    fullyParallel: false,
    workers: 1,

    timeout: 60000,
    retries: process.env.CI ? 2 : 1,

    expect: {
        timeout: 10000
    },

    reporter: [
        ['list'],
        ['html', { outputFolder: 'reports/html', open: 'never' }],
        [
            'allure-playwright',
            {
                resultsDir: 'reports/artifacts/allure-results',
                environmentInfo: {
                    test_environment: config.environment,
                    node_version: process.version
                }
            }
        ]
    ],

    outputDir: 'reports/artifacts',

    use: {
        baseURL: config.baseUrl,
        browserName: 'chromium',
        headless: Boolean(process.env.CI),

        navigationTimeout: 60000,

        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',

        ...devices['Desktop Chrome']
    }
});
