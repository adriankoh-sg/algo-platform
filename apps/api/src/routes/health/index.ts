import { hostname } from 'node:os';
import { Elysia } from 'elysia';

export const healthRoutes = new Elysia({ prefix: '/health' }).get('/', () => {
  const machineName = hostname();

  console.info('...heartbeat...');

  return {
    status: 'ok',
    runtime: 'bun',
    timestamp: new Date().toISOString(),
    serverName: machineName,
  };
});
