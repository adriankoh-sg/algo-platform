import {
  integer,
  numeric,
  pgTable,
  primaryKey,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const candles = pgTable(
  'candles',
  {
    instrument: text('instrument').notNull(),
    timeframe: text('timeframe').notNull(),
    timestamp: timestamp('timestamp', { withTimezone: true }).notNull(),
    open: numeric('open', { precision: 18, scale: 8 }).notNull(),
    high: numeric('high', { precision: 18, scale: 8 }).notNull(),
    low: numeric('low', { precision: 18, scale: 8 }).notNull(),
    close: numeric('close', { precision: 18, scale: 8 }).notNull(),
    volume: integer('volume').notNull(),
  },
  (table) => [
    primaryKey({
      columns: [table.instrument, table.timeframe, table.timestamp],
    }),
  ],
);

export const trades = pgTable('trades', {
  id: serial('id').primaryKey(),
  strategyId: text('strategy_id').notNull(),
  instrument: text('instrument').notNull(),
  side: text('side').notNull(),
  entryPrice: numeric('entry_price', { precision: 18, scale: 8 }).notNull(),
  stopLoss: numeric('stop_loss', { precision: 18, scale: 8 }),
  takeProfit: numeric('take_profit', { precision: 18, scale: 8 }),
  status: text('status').notNull().default('OPEN'),
  pnl: numeric('pnl', { precision: 18, scale: 8 }),
  openedAt: timestamp('opened_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
  closedAt: timestamp('closed_at', { withTimezone: true }),
});
