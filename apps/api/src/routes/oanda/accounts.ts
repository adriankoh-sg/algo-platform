import { Elysia, t } from 'elysia';
import { OandaService } from './oanda.service';

export const accountRoutes = new Elysia({ prefix: '/accounts' })
  // http://localhost:3000/oanda/accounts/
  .get(
    '/',
    async ({ set }) => {
      try {
        return await OandaService.listAccounts();
      } catch (error) {
        set.status = 502;
        return { error: 'Unable to retrieve OANDA accounts' };
      }
    },
    {
      response: t.Any(),
    },
  )
  // http://localhost:3000/oanda/accounts/101-003-13298798-001
  .get('/:accountId', async ({ params, set }) => {
    const apiUrl = process.env.OANDA_API_URL;
    const apiKey = process.env.OANDA_API_KEY;

    if (!apiUrl || !apiKey) {
      set.status = 500;
      return { error: 'OANDA_API_URL or OANDA_API_KEY is not configured' };
    }

    const accountId = encodeURIComponent(params.accountId);
    const response = await fetch(`${apiUrl}/v3/accounts/${accountId}`, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Accept-Datetime-Format': 'RFC3339',
      },
    });

    const body = await response.json().catch(() => null);

    if (!response.ok) {
      set.status = response.status;
      return body ?? { error: 'OANDA account request failed' };
    }

    return body;
  });
