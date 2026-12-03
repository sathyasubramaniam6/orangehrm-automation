import dotenv from 'dotenv';
import path from 'path';

const environment = process.env.ENV || 'qa';

const envPath = path.resolve(process.cwd(), `.env.${environment}`);

const result = dotenv.config({ path: envPath });

if (result.error) {
    throw new Error(`Unable to load environment file: ${envPath}`);
}

function getRequiredValue(key: string): string {
    const value = process.env[key];

    if (!value) {
        throw new Error(`Missing environment variable: ${key}`);
    }

    return value;
}

export const config = {
    baseUrl: getRequiredValue('BASE_URL'),
    username: getRequiredValue('ORANGEHRM_USERNAME'),
    password: getRequiredValue('PASSWORD'),
    environment
};

console.log(`Environment loaded: ${environment}`);
console.log(`Base URL: ${config.baseUrl}`);
