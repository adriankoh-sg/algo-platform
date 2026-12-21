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

const BASE_API_V3 = `${API_URL}/v3/accounts`;

export const API_HEADERS = {
  Authorization: `Bearer ${API_KEY}`,
  Connection: 'Keep-Alive',
  'Accept-Datetime-Format': 'UNIX', // 'UNIX' or 'RFC3339'
  'Content-Type': 'application/json',
};

// accounts
export const ACCOUNTS_LIST_URL = `${BASE_API_V3}`;
export const ACCOUNTS_DETAILS_URL = `${BASE_API_V3}/${ACCOUNT_ID}`;

// pricing
export const GET_CANDLES_LATEST = `${BASE_API_V3}/${ACCOUNT_ID}/candles/latest`;
export const GET_PRICING = `${BASE_API_V3}/${ACCOUNT_ID}/pricing`;
export const GET_PRICING_STREAM = `${GET_PRICING}/stream`;
export const GET_INSTRUMENTS_CANDLES = `${BASE_API_V3}/${ACCOUNT_ID}/instruments/:instrument/candles`;
