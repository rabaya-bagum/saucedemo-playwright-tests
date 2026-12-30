import { existsSync } from 'node:fs';
import path from 'node:path';

const envFile = path.resolve(__dirname, '../../.env');
// Real environment variables (for example GitHub Secrets) win over the file.
if (existsSync(envFile)) process.loadEnvFile(envFile);

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}. Copy .env.example to .env and set it.`);
  return value;
}

export const env = {
  baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
  isCI: Boolean(process.env.CI),
  headless: Boolean(process.env.CI) || process.env.HEADLESS === 'true',
  get password() {
    return required('SAUCE_PASSWORD');
  },
};
