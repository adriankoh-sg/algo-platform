import { Elysia, t } from 'elysia';
import { OandaHttpError } from '../endpoints';
import { pricingServices } from './services';

const MODULE_NAME = 'pricing';
const SERVER_ERROR_MSG = { error: `Internal server error [${MODULE_NAME}].` };

export const pricingRoutes = new Elysia({ prefix: '/pricing' })
  .get(
    // http://localhost:3011/broker/pricing/latestCandle
    '/latestCandle',
    async ({ set }) => {
      try {
        return await pricingServices.candleLatest();
      } catch (error: unknown) {
        if (error instanceof OandaHttpError) {
          set.status = error.status;
        } else {
          set.status = 502;
        }

        return SERVER_ERROR_MSG;
      }
    },
  )
  .get(
    // http://localhost:3011/broker/pricing/candle/{instrument}
    '/candle/:instrument',
    async ({ params: { instrument }, set }) => {
      try {
        return await pricingServices.candle(instrument);
      } catch (error: unknown) {
        if (error instanceof OandaHttpError) {
          set.status = error.status;
        } else {
          set.status = 502;
        }

        return SERVER_ERROR_MSG;
      }
    },
  );
