export const API_URL = process.env.OANDA_API_URL;
export const API_KEY = process.env.OANDA_API_KEY;
export const ACCOUNT_ID = process.env.OANDA_ACCOUNT_ID;

export const API_VALID = !API_URL || !API_KEY;

// All endpoint error handling object
export class OandaHttpError extends Error {
  constructor(public readonly status: number) {
    super(`OANDA returned ${status}`);
    this.name = 'OandaHttpError';
  }
}

// accounts
export const ACCOUNTS_LIST_URL = `${API_URL}/v3/accounts`;
export const ACCOUNTS_DETAILS_URL = `${API_URL}/v3/accounts/${ACCOUNT_ID}`;
