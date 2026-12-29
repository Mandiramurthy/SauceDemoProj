
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    reporter: 'html',
    use: {
        baseURL: 'https://www.saucedemo.com',
        trace: 'on-first-retry',
        ...devices['Desktop Chrome'],
    },
});
