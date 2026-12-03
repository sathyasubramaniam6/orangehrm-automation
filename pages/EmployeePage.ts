import { Locator, Page } from '@playwright/test';

export class EmployeePage {
    readonly page: Page;
    readonly firstNameInput: Locator;
    readonly middleNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly employeeIdInput: Locator;
    readonly saveButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.locator('input[name="firstName"]');
        this.middleNameInput = page.locator('input[name="middleName"]');
        this.lastNameInput = page.locator('input[name="lastName"]');
        this.employeeIdInput = page.locator('.oxd-input-group')
            .filter({ hasText: 'Employee Id' })
            .locator('input');
        this.saveButton = page.getByRole('button', { name: 'Save' });
    }

    async navigateToAddEmployeePage() {
        await this.page.goto('/web/index.php/pim/addEmployee', {
            waitUntil: 'domcontentloaded'
        });
    }

    async fillEmployeeDetails(firstName: string, middleName: string, lastName: string) {
        await this.firstNameInput.fill(firstName);
        await this.middleNameInput.fill(middleName);
        await this.lastNameInput.fill(lastName);
    }

    async getEmployeeId() {
        return await this.employeeIdInput.inputValue();
    }

    async save() {
        await this.saveButton.click();
    }
}
