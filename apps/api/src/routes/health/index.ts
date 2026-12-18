import { hostname } from 'node:os';
import { Elysia, t } from 'elysia';

export const healthRoutes = new Elysia({ prefix: '/health' }).get('/', () => {
  const machineName = hostname();

  return {
    status: 'ok',
    runtime: 'bun',
    timestamp: new Date().toISOString(),
    serverName: machineName,
  };
});
