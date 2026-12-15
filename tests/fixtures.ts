import { expect, Page, test as base } from '@playwright/test';
import { EmployeePage } from '../pages/EmployeePage';
import { LoginPage } from '../pages/LoginPage';
import { config } from '../config/environment';

type Fixtures = {
    authenticatedPage: Page;
    employeePage: EmployeePage;
};

export const test = base.extend<Fixtures>({
    authenticatedPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage();
        await loginPage.login(config.username, config.password);
        await expect(page).toHaveURL(/dashboard/);

        await use(page);
    },
    employeePage: async ({ authenticatedPage }, use) => {
        await use(new EmployeePage(authenticatedPage));
    }
});

export { expect };
