export type EmployeeTestData = {
    firstName: string;
    middleName: string;
    lastName: string;
};

export const employeeTestData = {
    add: {
        firstName: 'John',
        middleName: 'QA',
        lastName: 'Doe'
    },
    update: {
        original: {
            firstName: 'Update',
            middleName: '',
            lastName: 'Employee'
        },
        updated: {
            firstName: 'Updated',
            middleName: '',
            lastName: 'Person'
        }
    },
    delete: {
        firstName: 'Delete',
        middleName: '',
        lastName: 'Employee'
    }
};

export function createUniqueEmployeeData(
    data: EmployeeTestData,
    suffix = Date.now()
): EmployeeTestData {
    return {
        ...data,
        firstName: `${data.firstName}${suffix}`
    };
}
