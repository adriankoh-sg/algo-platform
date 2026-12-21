/** Primitives Definitions */
export type DecimalNumber = string; // string representation of a decimal number.
export type AccountUnits = string; // string representation of a quantity of an Account’s home currency.
export type Currency = string; // A string containing an ISO 4217 currency
export type Tag = { type: string; name: string }; // a tag associated with an entity
export type InstrumentName = string; // A string containing the base currency and quote currency delimited by a “_”.
export type InstrumentType = 'CURRENCY' | 'CFD' | 'METAL';
export type DateTime = string; // DateTime	A date and time value using either RFC3339 or UNIX time representation.
export type AcceptDatetimeFormat = 'UNIX' | 'RFC3339';
/** Can contain any combination of the characters “M” (midpoint candles) “B” (bid candles) and “A” (ask candles). */
export type PricingComponent = string;

/** Accounts */
export type AccountID = string; // “-“-delimited string with format “{siteID}-{divisionID}-{userID}-{accountNumber}”
/**
 * @FIXED	Once a guaranteed Stop Loss Order has been created it cannot be replaced or cancelled.
 * @REPLACEABLE	An existing guaranteed Stop Loss Order can only be replaced, not cancelled.
 * @CANCELABLE	Once a guaranteed Stop Loss Order has been created it can be either replaced or cancelled.
 * @PRICE_WIDEN_ONLY	An existing guaranteed Stop Loss Order can only be replaced to widen the gap from the current price, not cancelled.
 */
export type GuaranteedStopLossOrderMutability =
  'FIXED' | 'REPLACEABLE' | 'CANCELABLE' | 'PRICE_WIDEN_ONLY';
export type GuaranteedStopLossOrderParameters = {
  // The current guaranteed Stop Loss Order mutability setting of the Account when market is open.
  mutabilityMarketOpen: GuaranteedStopLossOrderMutability;
  // The current guaranteed Stop Loss Order mutability setting of the Account when market is halted.
  mutabilityMarketHalted: GuaranteedStopLossOrderMutability;
};
/**
 * @DISABLED	The Account is not permitted to create guaranteed Stop Loss Orders.
 * @ALLOWED	The Account is able, but not required to have guaranteed Stop Loss Orders for open Trades.
 * @REQUIRED	The Account is required to have guaranteed Stop Loss Orders for all open Trades.
 */
export type GuaranteedStopLossOrderMode = 'DISABLED' | 'ALLOWED' | 'REQUIRED';

export type TransactionID = string; // String representation of the numerical OANDA-assigned TransactionID
export type TradeID = string; // The string representation of the OANDA-assigned TradeID.

/**
 * @OPEN	The Trade is currently open
 * @CLOSED	The Trade has been fully closed
 * @CLOSE_WHEN_TRADEABLE	The Trade will be closed as soon as the trade�s instrument becomes tradeable
 */
export type TradeState = 'OPEN' | 'CLOSED' | 'CLOSE_WHEN_TRADEABLE';
export type ClientID = string; // A client-provided identifier, used by clients to refer to their Orders or Trades with an identifier that they have provided.
export type ClientTag = string; // A client-provided tag that can contain any data and may be assigned to their Orders or Trades. Tags are typically used to associate groups of Trades and/or Orders together.
export type ClientComment = string;

export type ClientExtensions = {
  id: ClientID;
  tag: ClientTag;
  comment: ClientComment;
};

export type OrderID = string; // The string representation of the OANDA-assigned OrderID.

export type TradeSummary = {
  id: TradeID;
  instrument: InstrumentName;
  // The execution price of the Trade.
  price: PriceValue;
  // The date/time when the Trade was opened.
  openTime: DateTime;
  state: TradeState;
  // The initial size of the Trade. Negative values indicate a short Trade,
  // and positive values indicate a long Trade.
  initialUnits: DecimalNumber;
  // The margin required at the time the Trade was created. Note, this is the
  // �pure� margin required, it is not the �effective� margin used that
  // factors in the trade risk if a GSLO is attached to the trade.
  initialMarginRequired: AccountUnits;
  // The number of units currently open for the Trade. This value is reduced
  // to 0.0 as the Trade is closed.
  currentUnits: DecimalNumber;
  // The total profit/loss realized on the closed portion of the Trade.
  realizedPL: AccountUnits;
  // The unrealized profit/loss on the open portion of the Trade.
  unrealizedPL: AccountUnits;
  // Margin currently used by the Trade.
  marginUsed: AccountUnits;
  // The average closing price of the Trade. Only present if the Trade has
  // been closed or reduced at least once.
  averageClosePrice: PriceValue;
  // The IDs of the Transactions that have closed portions of this Trade.
  closingTransactionIDs: TransactionID[];
  // The financing paid/collected for this Trade.
  financing: AccountUnits;
  // The dividend adjustment paid for this Trade.
  dividendAdjustment: AccountUnits;
  // The date/time when the Trade was fully closed. Only provided for Trades
  // whose state is CLOSED.
  closeTime: DateTime;
  // The client extensions of the Trade.
  clientExtensions: ClientExtensions;
  // ID of the Trade�s Take Profit Order, only provided if such an Order
  // exists.
  takeProfitOrderID: OrderID;
  // ID of the Trade�s Stop Loss Order, only provided if such an Order exists.
  stopLossOrderID: OrderID;
  // ID of the Trade�s Guaranteed Stop Loss Order, only provided if such an
  // Order exists.
  guaranteedStopLossOrderID: OrderID;
  // ID of the Trade�s Trailing Stop Loss Order, only provided if such an
  // Order exists.
  trailingStopLossOrderID: OrderID;
};

export type PositionSide = {
  // Number of units in the position (negative value indicates short position,
  // positive indicates long position).
  units: DecimalNumber;
  // Volume-weighted average of the underlying Trade open prices for the
  // Position.
  averagePrice: PriceValue;
  // List of the open Trade IDs which contribute to the open Position.
  tradeIDs: TradeID[];
  // Profit/loss realized by the PositionSide over the lifetime of the
  // Account.
  pl: AccountUnits;
  // The unrealized profit/loss of all open Trades that contribute to this
  // PositionSide.
  unrealizedPL: AccountUnits;
  // Profit/loss realized by the PositionSide since the Account’s resettablePL
  // was last reset by the client.
  resettablePL: AccountUnits;
  // The total amount of financing paid/collected for this PositionSide over
  // the lifetime of the Account.
  financing: AccountUnits;
  // The total amount of dividend adjustment paid for the PositionSide over
  // the lifetime of the Account.
  dividendAdjustment: AccountUnits;
  // The total amount of fees charged over the lifetime of the Account for the
  // execution of guaranteed Stop Loss Orders attached to Trades for this
  // PositionSide.
  guaranteedExecutionFees: AccountUnits;
};

export type Position = {
  // The Position’s Instrument.
  instrument: InstrumentName;
  // Profit/loss realized by the Position over the lifetime of the Account.
  pl: AccountUnits;
  // The unrealized profit/loss of all open Trades that contribute to this
  // Position.
  unrealizedPL: AccountUnits;
  // Margin currently used by the Position.
  marginUsed: AccountUnits;
  // Profit/loss realized by the Position since the Account’s resettablePL was
  // last reset by the client.
  resettablePL: AccountUnits;
  // The total amount of financing paid/collected for this instrument over the
  // lifetime of the Account.
  financing: AccountUnits;
  // The total amount of commission paid for this instrument over the lifetime
  // of the Account.
  commission: AccountUnits;
  // The total amount of dividend adjustment paid for this instrument over the
  // lifetime of the Account.
  dividendAdjustment: AccountUnits;
  // The total amount of fees charged over the lifetime of the Account for the
  // execution of guaranteed Stop Loss Orders for this instrument.
  guaranteedExecutionFees: AccountUnits;
  // The details of the long side of the Position.
  long: PositionSide;
  // The details of the short side of the Position.
  short: PositionSide;
};

/**
 * @PENDING	The Order is currently pending execution
 * @FILLED	The Order has been filled
 * @TRIGGERED	The Order has been triggered
 * @CANCELLED	The Order has been cancelled
 */
export type OrderState = 'PENDING' | 'FILLED' | 'TRIGGERED' | 'CANCELLED';

export type Order = {
  // The Order’s identifier, unique within the Order’s Account.
  id: OrderID;
  // The time when the Order was created.
  createTime: DateTime;
  // The current state of the Order.
  state: OrderState;
  // The client extensions of the Order. Do not set, modify, or delete
  // clientExtensions if your account is associated with MT4.
  clientExtensions: ClientExtensions;
};

export type Account = {
  id: AccountID;
  // Client-assigned alias for the Account. Only provided if the Account has an alias set
  alias: string;
  // The home currency of the Account
  currency: Currency;
  // ID of the user that created the Account.
  createdByUserID: number;
  // The date/time when the Account was created.
  createdTime: DateTime;
  // The current guaranteed Stop Loss Order settings of the Account. This
  // field will only be present if the guaranteedStopLossOrderMode is not
  // ‘DISABLED’.
  guaranteedStopLossOrderParameters: GuaranteedStopLossOrderParameters;
  // The current guaranteed Stop Loss Order mode of the Account.
  guaranteedStopLossOrderMode: GuaranteedStopLossOrderMode;
  // The date/time that the Account’s resettablePL was last reset.
  resettablePLTime: DateTime;
  // Client-provided margin rate override for the Account. The effective
  // margin rate of the Account is the lesser of this value and the OANDA
  // margin rate for the Account’s division. This value is only provided if a
  // margin rate override exists for the Account.
  marginRate: DecimalNumber;
  // The number of Trades currently open in the Account.
  openTradeCount: number;
  // The number of Positions currently open in the Account.
  openPositionCount: number;
  // The number of Orders currently pending in the Account.
  pendingOrderCount: number;
  // Flag indicating that the Account has hedging enabled.
  hedgingEnabled: boolean;
  // The total unrealized profit/loss for all Trades currently open in the
  // Account.
  unrealizedPL: AccountUnits;
  // The net asset value of the Account. Equal to Account balance +
  // unrealizedPL.
  NAV: AccountUnits;
  // Margin currently used for the Account.
  marginUsed: AccountUnits;
  // Margin available for Account currency.
  marginAvailable: AccountUnits;
  // The value of the Account’s open positions represented in the Account’s
  // home currency.
  positionValue: AccountUnits;
  // The Account’s margin closeout unrealized PL.
  marginCloseoutUnrealizedPL: AccountUnits;
  // The Account’s margin closeout NAV.
  marginCloseoutNAV: AccountUnits;
  // The Account’s margin closeout margin used.
  marginCloseoutMarginUsed: AccountUnits;
  // The Account’s margin closeout percentage. When this value is 1.0 or above
  // the Account is in a margin closeout situation.
  marginCloseoutPercent: DecimalNumber;
  // The value of the Account’s open positions as used for margin closeout
  // calculations represented in the Account’s home currency.
  marginCloseoutPositionValue: DecimalNumber;
  // The current WithdrawalLimit for the account which will be zero or a
  // positive value indicating how much can be withdrawn from the account.
  withdrawalLimit: AccountUnits;
  // The Account’s margin call margin used.
  marginCallMarginUsed: AccountUnits;
  // The Account’s margin call percentage. When this value is 1.0 or above the
  // Account is in a margin call situation.
  marginCallPercent: DecimalNumber;
  // The current balance of the account.
  balance: AccountUnits;
  // The total profit/loss realized over the lifetime of the Account.
  pl: AccountUnits;
  // The total realized profit/loss for the account since it was last reset by
  // the client.
  resettablePL: AccountUnits;
  // The total amount of financing paid/collected over the lifetime of the
  // account.
  financing: AccountUnits;
  // The total amount of commission paid over the lifetime of the Account.
  commission: AccountUnits;
  // The total amount of dividend adjustment paid over the lifetime of the
  // Account in the Account’s home currency.
  dividendAdjustment: AccountUnits;
  // The total amount of fees charged over the lifetime of the Account for the
  // execution of guaranteed Stop Loss Orders.
  guaranteedExecutionFees: AccountUnits;
  // The date/time when the Account entered a margin call state. Only provided
  // if the Account is in a margin call.
  marginCallEnterTime: DateTime;
  // The number of times that the Account’s current margin call was extended.
  marginCallExtensionCount: number;
  // The date/time of the Account’s last margin call extension.
  lastMarginCallExtensionTime: DateTime;
  // The ID of the last Transaction created for the Account.
  lastTransactionID: TransactionID;
  // The details of the Trades currently open in the Account.
  trades: TradeSummary[];
  // The details all Account Positions.
  positions: Position[];
  // The details of the Orders currently pending in the Account.
  orders: Order[];
};

/** Pricing Common */
export type PriceValue = string; // string representation of a Price for a Bucket.
export type PriceBucket = {
  //The Price offered by the PriceBucket
  price: PriceValue;
  //The amount of liquidity offered by the PriceBucket
  liquidity: number;
};

/** Pricing */
export type CandlestickGranularity =
  | 'S5'
  | 'S10'
  | 'S15'
  | 'S30'
  | 'M1'
  | 'M2'
  | 'M4'
  | 'M5'
  | 'M10'
  | 'M15'
  | 'M30'
  | 'H1'
  | 'H2'
  | 'H3'
  | 'H4'
  | 'H6'
  | 'H8'
  | 'H12'
  | 'D'
  | 'W'
  | 'M';

export type CandlestickData = {
  //The first (open) price in the time-range represented by the candlestick.
  o: PriceValue;
  //The highest price in the time-range represented by the candlestick.
  h: PriceValue;
  //The lowest price in the time-range represented by the candlestick.
  l: PriceValue;
  //The last (closing) price in the time-range represented by the
  //candlestick.
  c: PriceValue;
};

export type Candlestick = {
  //The start time of the candlestick
  time: DateTime;
  //The candlestick data based on bids. Only provided if bid-based candles
  //were requested.
  bid: CandlestickData;
  //The candlestick data based on asks. Only provided if ask-based candles
  //were requested.
  ask: CandlestickData;
  //The candlestick data based on midpoints. Only provided if midpoint-based
  //candles were requested.
  mid: CandlestickData;
  //The number of prices created during the time-range represented by the
  //candlestick.
  volume: number;
  //A flag indicating if the candlestick is complete. A complete candlestick
  //is one whose ending time is not in the future.
  complete: boolean;
};
