import { defineConfig, devices } from '@playwright/test';
import { config } from './config/environment';

export default defineConfig({
    testDir: './tests',

    fullyParallel: false,
    workers: 1,

    timeout: 60000,
    retries: 1,

    expect: {
        timeout: 10000
    },

    reporter: [
        ['list'],
        ['html', { outputFolder: 'reports/html', open: 'never' }]
    ],

    outputDir: 'reports/artifacts',

    use: {
        baseURL: config.baseUrl,
        browserName: 'chromium',
        headless: false,

        navigationTimeout: 60000,

        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',

        ...devices['Desktop Chrome']
    }
});
