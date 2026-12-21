import { clientParam } from '@/libs/db/constants';
import {
  API_HEADERS,
  API_VALID,
  GET_CANDLES_LATEST,
  GET_INSTRUMENTS_CANDLES,
  OandaHttpError,
} from '@/routes/oanda/endpoints';
import { InstrumentName } from '../models';
import { CandlestickResponse } from './models';

const { instrumentName, candlestickGranularity, pricingComponent } =
  clientParam;

export const pricingServices = {
  async candleLatest(): Promise<CandlestickResponse> {
    if (API_VALID) {
      throw new Error('OANDA configuration is missing');
    }

    const query = `/?candleSpecifications=${instrumentName}:${candlestickGranularity}:${pricingComponent}`;

    const response = await fetch(`${GET_CANDLES_LATEST}${query}`, {
      headers: API_HEADERS,
    });

    if (!response.ok) {
      throw new OandaHttpError(response.status);
    }

    return await response.json();
  },
  async candle(instrument: InstrumentName): Promise<CandlestickResponse> {
    if (API_VALID) {
      throw new Error('OANDA configuration is missing');
    }

    const apiUrl = GET_INSTRUMENTS_CANDLES.replace(':instrument', instrument);

    const query = `/?pricing=${pricingComponent}&granularity=${candlestickGranularity}`;

    const response = await fetch(`${apiUrl}${query}`, {
      headers: API_HEADERS,
    });

    if (!response.ok) {
      throw new OandaHttpError(response.status);
    }

    return await response.json();
  },
};
