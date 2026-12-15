import { expect, Locator, Page } from '@playwright/test';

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
        this.employeeIdInput = page.getByText('Employee Id', { exact: true })
            .locator('xpath=../..')
            .getByRole('textbox');
        this.saveButton = page.getByRole('button', { name: 'Save' });
    }

    async navigateToAddEmployeePage() {
        await this.page.goto('/web/index.php/pim/addEmployee', {
            waitUntil: 'domcontentloaded'
        });
    }

    async navigateToEmployeeListPage() {
        await this.page.goto('/web/index.php/pim/viewEmployeeList', {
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

    async createEmployee(firstName: string, middleName: string, lastName: string): Promise<string> {
        await this.navigateToAddEmployeePage();
        await expect(this.page.getByRole('heading', { name: 'Add Employee' })).toBeVisible();
        await this.fillEmployeeDetails(firstName, middleName, lastName);
        await expect(this.employeeIdInput).toBeVisible();
        const employeeId = await this.getEmployeeId();
        await this.save();
        return employeeId;
    }

    async updateEmployeeDetails(firstName: string, lastName: string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.saveButton.first().click();
    }

    async searchEmployeeById(employeeId: string) {
        await this.employeeIdInput.fill(employeeId);
        await this.page.getByRole('button', { name: 'Search' }).click();
    }

    getEmployeeRowById(employeeId: string): Locator {
        return this.page.getByRole('row')
            .filter({ hasText: employeeId });
    }

    async deleteEmployeeById(employeeId: string) {
        await this.navigateToEmployeeListPage();
        await this.searchEmployeeById(employeeId);

        const employeeRow = this.getEmployeeRowById(employeeId);
        await expect(employeeRow).toBeVisible();

        const employeeCheckbox = employeeRow.getByRole('checkbox');
        await employeeCheckbox.check({ force: true });
        await expect(employeeCheckbox).toBeChecked();

        await this.page.getByRole('button', { name: 'Delete Selected' }).click();
        const confirmationDialog = this.page.getByRole('dialog');
        await expect(confirmationDialog).toBeVisible();
        await confirmationDialog.getByRole('button', { name: 'Yes, Delete' }).click();

        await expect(this.page.getByText(/Successfully Deleted/i)).toBeVisible();
        await expect(employeeRow).toHaveCount(0);
    }
}
