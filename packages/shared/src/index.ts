export interface Candle {
  instrument: string;
  timeframe: string;
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface TradeSignal {
  strategyId: string;
  instrument: string;
  side: 'BUY' | 'SELL' | 'HOLD';
  price: number;
  timestamp: string;
}
