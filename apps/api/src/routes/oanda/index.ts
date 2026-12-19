import { Elysia } from 'elysia';
import { accountRoutes } from './accounts';
import { pricingRoutes } from './pricing';

export const brokerRoutes = new Elysia({ prefix: '/broker' })
  .use(accountRoutes)
  .use(pricingRoutes);
