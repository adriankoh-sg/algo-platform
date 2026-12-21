import {
  ACCOUNTS_DETAILS_URL,
  ACCOUNTS_LIST_URL,
  API_HEADERS,
  API_VALID,
  OandaHttpError,
} from '@/routes/oanda/endpoints';
import { AccountDetailsResponse, AccountsListResponse } from './model';

export const accountsServices = {
  async listAccounts(): Promise<AccountsListResponse> {
    if (API_VALID) {
      throw new Error('OANDA configuration is missing');
    }

    const response = await fetch(`${ACCOUNTS_LIST_URL}`, {
      headers: API_HEADERS,
    });

    if (!response.ok) {
      throw new OandaHttpError(response.status);
    }

    return response.json();
  },
  async getDetails(): Promise<AccountDetailsResponse> {
    if (API_VALID) {
      throw new Error('OANDA configuration is missing');
    }

    const response = await fetch(`${ACCOUNTS_DETAILS_URL}`, {
      headers: API_HEADERS,
    });

    if (!response.ok) {
      throw new OandaHttpError(response.status);
    }

    return response.json();
  },
};
