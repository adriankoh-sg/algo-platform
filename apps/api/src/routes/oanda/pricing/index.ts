import { Elysia, t } from 'elysia';

export const pricingRoutes = new Elysia({ prefix: '/pricing' }).get(
  // http://localhost:3000/oanda/pricing/101-003-13298798-001
  '/:accountId',
  async ({ params, set }) => {
    const apiUrl = process.env.OANDA_API_URL;
    const apiKey = process.env.OANDA_API_KEY;

    if (!apiUrl || !apiKey) {
      set.status = 500;
      return { error: 'OANDA_API_URL or OANDA_API_KEY is not configured' };
    }

    const accountId = encodeURIComponent(params.accountId);
    const response = await fetch(`${apiUrl}/v3/accounts/${accountId}/pricing?instruments=EUR_USD`, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Accept-Datetime-Format': 'RFC3339',
      },
    });

    const body = await response.json().catch(() => null);

    if (!response.ok) {
      set.status = response.status;
      return body ?? { error: 'OANDA candles request failed' };
    }

    return body;
  },
);
