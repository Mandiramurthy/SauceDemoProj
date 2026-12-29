
import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests',

    testMatch: '**/*.spec.ts',

    fullyParallel: true,

    reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }]
],

    use: {
        baseURL: 'https://www.saucedemo.com/',
        headless: true,
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure'
    }
});
