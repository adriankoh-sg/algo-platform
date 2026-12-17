import { hostname } from 'node:os';
import { cors } from '@elysiajs/cors';
import { Elysia } from 'elysia';
import { db } from './db';
import { candles, trades } from './db/schema';

const machineName = hostname();

const app = new Elysia()
  .use(cors())
  .get('/health', () => ({
    status: 'ok',
    runtime: 'bun',
    timestamp: new Date().toISOString(),
    serverName: machineName,
  }))
  .get('/candles', async () => {
    return db.select().from(candles).limit(100);
  })
  .get('/trades', async () => {
    return db.select().from(trades).limit(100);
  })
  .listen(Number(process.env.API_PORT ?? 3011));

console.log(`🦊 Elysia API running at http://${app.server?.hostname}:${app.server?.port}`);

export type App = typeof app;
