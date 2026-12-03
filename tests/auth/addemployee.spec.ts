import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { config } from '../../config/environment';

test.describe('OrangeHRM Employee Management @employee', () => {
    test('Verify employee can be added', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const uniqueSuffix = Date.now();
        const firstName = `John${uniqueSuffix}`;
        const lastName = 'Doe';

        await loginPage.navigateToLoginPage();
        await loginPage.login(config.username, config.password);

        await expect(page).toHaveURL(/dashboard/);

        await page.getByRole('link', { name: 'PIM' }).click();
        await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();

        await page.getByRole('button', { name: 'Add' }).click();
        await expect(page.getByRole('heading', { name: 'Add Employee' })).toBeVisible();

        await page.locator('input[name="firstName"]').fill(firstName);
        await page.locator('input[name="middleName"]').fill('QA');
        await page.locator('input[name="lastName"]').fill(lastName);

        await page.getByRole('button', { name: 'Save' }).click();

        await expect(page.getByText('Successfully Saved')).toBeVisible({ timeout: 15000 });
        await expect(page.locator('input[name="firstName"]')).toHaveValue(firstName);
        await expect(page.locator('input[name="lastName"]')).toHaveValue(lastName);
    });
});
