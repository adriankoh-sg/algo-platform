import { Elysia } from 'elysia';
import { accountRoutes } from './accounts';
import { pricingRoutes } from './pricing';

export const oandaRoutes = new Elysia({ prefix: '/oanda' }).use(accountRoutes).use(pricingRoutes);
