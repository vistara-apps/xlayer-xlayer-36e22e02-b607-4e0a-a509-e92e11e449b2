export interface TradingStrategy {
  strategyId: string;
  userId: string;
  tokenInAddress: string;
  tokenOutAddress: string;
  amount: string;
  slippage: number;
  priorityFeeGwei: number;
  takeProfitPct: number;
  stopLossPct: number;
  isActive: boolean;
  creationTimestamp: number;
  lastExecutionTimestamp?: number;
}

export interface TradeLog {
  logId: string;
  strategyId: string;
  transactionHash: string;
  timestamp: number;
  eventType: 'BUY' | 'SELL' | 'TAKE_PROFIT' | 'STOP_LOSS';
  amountIn: string;
  amountOut: string;
  priceAtExecution: string;
  gasUsedOKB: string;
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
}

export interface PriceAlert {
  alertId: string;
  userId: string;
  tokenAddress: string;
  targetPrice: string;
  direction: 'ABOVE' | 'BELOW';
  triggered: boolean;
}

export interface UserConfiguration {
  walletAddress: string;
  telegramChatId?: string;
  email?: string;
}

export interface TokenInfo {
  address: string;
  symbol: string;
  name: string;
  decimals: number;
  logoURI?: string;
}
