import { ThrownSqlError } from '@types';
import { randomBytes } from 'crypto';
import { promisify } from 'util';

const generateRandomString = (): string => Math.random().toString(36).slice(-8);
const generateCode = (): number => Math.floor(100000 + Math.random() * 900000);

const randomBytesAsync = promisify(randomBytes);

async function generateSecureLink() {
  const token = (await randomBytesAsync(32)).toString('hex');
  return token;
}

function minutesToSeconds(minutes: number): number {
  if (isNaN(minutes) || minutes < 0) {
    throw new Error('Invalid input: minutes must be a non-negative number.');
  }

  return minutes * 60;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const isSqlError = (error: any): error is ThrownSqlError => {
  error = error?.parent;
  return error && typeof error?.code === 'string' && typeof error?.sqlMessage === 'string';
};
export { generateRandomString, generateSecureLink, minutesToSeconds, generateCode, isSqlError };
