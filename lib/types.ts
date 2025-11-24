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

export interface AppInsightMetrics {
  totalUsers: number;
  activeUsers: number;
  totalSessions: number;
  avgSessionDuration: number;
  totalPageViews: number;
  bounceRate: number;
}

export interface FeatureUsage {
  feature: string;
  views: number;
  uniqueUsers: number;
  avgTimeSpent: number;
  conversionRate: number;
}

export interface ConversionFunnel {
  stage: string;
  users: number;
  conversionRate: number;
  dropoffRate: number;
}

export interface UserBehavior {
  timestamp: number;
  action: string;
  page: string;
  duration: number;
}

export interface TradingPairStats {
  pair: string;
  volume: number;
  trades: number;
  uniqueUsers: number;
  avgTradeSize: number;
}
