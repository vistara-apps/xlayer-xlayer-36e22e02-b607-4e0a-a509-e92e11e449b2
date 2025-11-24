import { TokenInfo } from './types';

export const POPULAR_TOKENS: TokenInfo[] = [
  {
    address: '0x0000000000000000000000000000000000000000',
    symbol: 'OKB',
    name: 'OKB',
    decimals: 18,
  },
  {
    address: '0xe538905cf8410324e03a5a23c1c177a474d59b2b',
    symbol: 'USDT',
    name: 'Tether USD',
    decimals: 6,
  },
  {
    address: '0x74b7f16337b8972027f6196a17a631ac6de26d22',
    symbol: 'USDC',
    name: 'USD Coin',
    decimals: 6,
  },
  {
    address: '0x5a77f1443d16ee5761d310e38b62f77f726bc71c',
    symbol: 'WETH',
    name: 'Wrapped Ether',
    decimals: 18,
  },
];

export const DEFAULT_SLIPPAGE = 0.5;
export const DEFAULT_PRIORITY_FEE = 1;
export const MIN_SLIPPAGE = 0.1;
export const MAX_SLIPPAGE = 50;
export const MIN_PRIORITY_FEE = 0;
export const MAX_PRIORITY_FEE = 100;

export const EXPLORER_URL = 'https://www.okx.com/explorer/xlayer';
export const RPC_URL = 'https://rpc.xlayer.tech';
export const CHAIN_ID = 196;
