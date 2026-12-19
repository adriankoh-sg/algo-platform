import { cors } from '@elysiajs/cors';
import { Elysia } from 'elysia';
import { healthRoutes } from '@/routes/health';
import { brokerRoutes } from '@/routes/oanda';

const app = new Elysia()
  .use(cors())
  .use(healthRoutes)
  .use(brokerRoutes)
  .listen(Number(process.env.API_PORT ?? 3011));

console.log(
  `🦊 Elysia API running at http://${app.server?.hostname}:${app.server?.port}`,
);

export type App = typeof app;
