// apps/web/src/api.ts

import type { App } from '@algo/api/src/index';
import { treaty } from '@elysiajs/eden';

export const api = treaty<App>('http://localhost:3011');

// usage
export const checkHealth = async () => await api.health.get();
export const getAccountList = async () => await api.broker.accounts.list.get();
