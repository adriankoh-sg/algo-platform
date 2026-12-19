import { Elysia, t } from 'elysia';
import { OandaHttpError } from '@/routes/oanda/endpoints';
import { accountsServices } from './services';

const MODULE_NAME = 'accounts';
const SERVER_ERROR_MSG = { error: `Internal server error [${MODULE_NAME}].` };

export const accountRoutes = new Elysia({ prefix: `/${MODULE_NAME}` })
  // http://localhost:3011/broker/accounts/list
  .get(
    '/list',
    async ({ set }) => {
      try {
        return await accountsServices.listAccounts();
      } catch (error: unknown) {
        if (error instanceof OandaHttpError) {
          set.status = error.status;
        } else {
          set.status = 502;
        }

        return SERVER_ERROR_MSG;
      }
    },
    {
      response: t.Any(),
    },
  )
  // http://localhost:3011/broker/accounts/details
  .get('/details', async ({ set }) => {
    try {
      return await accountsServices.getDetails();
    } catch (error: unknown) {
      if (error instanceof OandaHttpError) {
        set.status = error.status;
      } else {
        set.status = 502;
      }

      return SERVER_ERROR_MSG;
    }
  });
